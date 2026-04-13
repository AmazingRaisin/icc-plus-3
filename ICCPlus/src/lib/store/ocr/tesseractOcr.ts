export type OcrProgress = {
    status: string;
    progress: number;
};

export type OcrProgressCallback = (info: OcrProgress) => void;

import { OCRClient, createOCREngine, type OCREngine } from 'tesseract-wasm';

function resolveOcrAssetUrl(relativePath: string): string {
    const cleaned = relativePath.replace(/^\/+/, '');
    const base = import.meta.env.BASE_URL || '/';

    if (typeof window !== 'undefined' && typeof window.location !== 'undefined') {
        return new URL(cleaned, new URL(base, window.location.href)).href;
    }

    return `${base.replace(/\/?$/, '/')}${cleaned}`;
}

const WORKER_URL = resolveOcrAssetUrl('ocr/tesseract/tesseract-worker.js');

const LOCAL_ENG_MODEL_URL = resolveOcrAssetUrl('ocr/tessdata/eng.traineddata');
const LOCAL_WASM_URL = resolveOcrAssetUrl('ocr/tesseract/tesseract-core.wasm');

type OcrRuntime = {
    loadModel: (model: string | ArrayBuffer) => Promise<void>;
    loadImage: (image: ImageBitmap | ImageData) => Promise<void>;
    getText: (onProgress?: (progress: number) => void) => Promise<string>;
    clearImage: () => Promise<void>;
    destroy: () => Promise<void>;
};

let runtimePromise: Promise<OcrRuntime> | null = null;
let modelReadyPromise: Promise<void> | null = null;
let offlineWasmBinary: ArrayBuffer | null = null;
let offlineModelBinary: ArrayBuffer | null = null;

function getOfflineBootstrapValue(key: string): string {
    if (typeof window === 'undefined') return '';
    const value = (window as any)[key];
    return typeof value === 'string' ? value : '';
}

function decodeBase64ToArrayBuffer(value: string): ArrayBuffer {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
}

function decodeBase64ToString(value: string): string {
    return atob(value);
}

function isFileProtocol(): boolean {
    if (typeof window === 'undefined' || typeof window.location === 'undefined') return false;
    return window.location.protocol === 'file:';
}

async function getWasmBinaryForClient(): Promise<ArrayBuffer | undefined> {
    if (offlineWasmBinary) return offlineWasmBinary;
    const inlineBase64 = getOfflineBootstrapValue('__ICC_OFFLINE_OCR_WASM_BASE64');
    if (inlineBase64) {
        offlineWasmBinary = decodeBase64ToArrayBuffer(inlineBase64);
        return offlineWasmBinary;
    }

    // Hosted mode fallback (http/https).
    try {
        const response = await fetch(LOCAL_WASM_URL);
        if (!response.ok) return undefined;
        return await response.arrayBuffer();
    } catch (_error) {
        return undefined;
    }
}

async function fetchArrayBuffer(url: string): Promise<ArrayBuffer> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch binary: ${url} (${response.status})`);
    }
    return await response.arrayBuffer();
}

async function getModelBinaryForClient(): Promise<ArrayBuffer | undefined> {
    if (offlineModelBinary) return offlineModelBinary;
    const inlineBase64 = getOfflineBootstrapValue('__ICC_OFFLINE_OCR_ENG_MODEL_BASE64');
    if (inlineBase64) {
        offlineModelBinary = decodeBase64ToArrayBuffer(inlineBase64);
        return offlineModelBinary;
    }
    return undefined;
}

function wrapClient(client: OCRClient, workerBlobUrl: string | null): OcrRuntime {
    return {
        loadModel: async (model: string | ArrayBuffer) => {
            await client.loadModel(model);
        },
        loadImage: async (image: ImageBitmap | ImageData) => {
            await client.loadImage(image);
        },
        getText: async (onProgress?: (progress: number) => void) => {
            const text = await client.getText(onProgress);
            return typeof text === 'string' ? text : '';
        },
        clearImage: async () => {
            await client.clearImage();
        },
        destroy: async () => {
            await client.destroy();
            if (workerBlobUrl) {
                URL.revokeObjectURL(workerBlobUrl);
            }
        },
    };
}

function wrapEngine(engine: OCREngine): OcrRuntime {
    return {
        loadModel: async (model: string | ArrayBuffer) => {
            let buffer = model;
            if (typeof buffer === 'string') {
                buffer = await fetchArrayBuffer(buffer);
            }
            engine.loadModel(buffer);
        },
        loadImage: async (image: ImageBitmap | ImageData) => {
            engine.loadImage(image);
        },
        getText: async (onProgress?: (progress: number) => void) => {
            const text = engine.getText(onProgress);
            return typeof text === 'string' ? text : '';
        },
        clearImage: async () => {
            engine.clearImage();
        },
        destroy: async () => {
            engine.destroy();
        },
    };
}

async function createRuntime(): Promise<OcrRuntime> {
    const inlineWorkerBase64 = getOfflineBootstrapValue('__ICC_OFFLINE_OCR_WORKER_BASE64');
    const wasmBinary = await getWasmBinaryForClient();
    const forceMainThread = isFileProtocol();

    if (forceMainThread) {
        if (!wasmBinary) {
            throw new Error('Offline OCR wasm binary is missing. Rebuild offline bundle so OCR assets are embedded.');
        }
        const engine = await createOCREngine({ wasmBinary });
        return wrapEngine(engine);
    }

    let workerBlobUrl: string | null = null;
    const workerURL = (() => {
        if (!inlineWorkerBase64) return WORKER_URL;
        const scriptText = decodeBase64ToString(inlineWorkerBase64);
        const blob = new Blob([scriptText], { type: 'text/javascript' });
        workerBlobUrl = URL.createObjectURL(blob);
        return workerBlobUrl;
    })();

    const client = new OCRClient({
        workerURL,
        wasmBinary,
    });
    return wrapClient(client, workerBlobUrl);
}

async function getRuntime(): Promise<OcrRuntime> {
    if (!runtimePromise) {
        runtimePromise = createRuntime().catch((error) => {
            runtimePromise = null;
            throw error;
        });
    }
    return await runtimePromise;
}

async function ensureEnglishModel(runtime: OcrRuntime): Promise<void> {
    if (!modelReadyPromise) {
        modelReadyPromise = (async () => {
            const modelBinary = await getModelBinaryForClient();
            if (modelBinary) {
                await runtime.loadModel(modelBinary);
                return;
            }

            if (isFileProtocol()) {
                throw new Error('Offline OCR English model is missing. Rebuild offline bundle so OCR model is embedded.');
            }
            await runtime.loadModel(LOCAL_ENG_MODEL_URL);
        })().catch((error: unknown) => {
            modelReadyPromise = null;
            throw new Error(`Failed to load English OCR model at ${LOCAL_ENG_MODEL_URL}: ${String(error)}`);
        });
    }
    await modelReadyPromise;
}

async function imageFromString(src: string): Promise<ImageData | ImageBitmap> {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const node = new Image();
        node.onload = () => resolve(node);
        node.onerror = () => reject(new Error('Failed to decode image source for OCR.'));
        node.src = src;
    });

    if (typeof createImageBitmap === 'function') {
        try {
            return await createImageBitmap(image);
        } catch (_error) {
            // Fall back to ImageData.
        }
    }

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, image.naturalWidth || image.width);
    canvas.height = Math.max(1, image.naturalHeight || image.height);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Failed to create canvas context for OCR image conversion.');
    ctx.drawImage(image, 0, 0);
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

async function imageFromCanvas(canvas: HTMLCanvasElement): Promise<ImageData | ImageBitmap> {
    if (typeof createImageBitmap === 'function') {
        try {
            return await createImageBitmap(canvas);
        } catch (_error) {
            // Fall back to ImageData.
        }
    }
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Failed to create canvas context for OCR.');
    return ctx.getImageData(0, 0, Math.max(1, canvas.width), Math.max(1, canvas.height));
}

async function toOcrImage(image: HTMLCanvasElement | string): Promise<ImageData | ImageBitmap> {
    if (typeof image === 'string') return await imageFromString(image);
    return await imageFromCanvas(image);
}

export async function recognizeEnglishText(image: HTMLCanvasElement | string, onProgress?: OcrProgressCallback): Promise<string> {
    const runtime = await getRuntime();
    await ensureEnglishModel(runtime);

    onProgress?.({ status: 'loading-image', progress: 0 });
    const ocrImage = await toOcrImage(image);
    await runtime.loadImage(ocrImage);

    onProgress?.({ status: 'recognizing', progress: 0 });
    try {
        const text = await runtime.getText((progress: number) => {
            const clamped = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
            onProgress?.({ status: 'recognizing', progress: clamped });
        });
        onProgress?.({ status: 'done', progress: 1 });
        return typeof text === 'string' ? text : '';
    } finally {
        try {
            await runtime.clearImage();
        } catch (_error) {
            // Ignore cleanup errors.
        }
    }
}

export async function terminateOcrWorker(): Promise<void> {
    if (!runtimePromise) return;
    const runtime = await runtimePromise;
    await runtime.destroy();
    runtimePromise = null;
    modelReadyPromise = null;
}

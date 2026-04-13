declare module 'tesseract-wasm' {
    export type OCRClientInit = {
        createWorker?: (url: string) => Worker;
        wasmBinary?: Uint8Array | ArrayBuffer;
        workerURL?: string;
    };

    export class OCRClient {
        constructor(init?: OCRClientInit);
        destroy(): Promise<void>;
        loadModel(model: string | ArrayBuffer): Promise<void>;
        loadImage(image: ImageBitmap | ImageData): Promise<void>;
        clearImage(): Promise<void>;
        getText(onProgress?: (progress: number) => void): Promise<string>;
    }

    export function supportsFastBuild(): boolean;
}

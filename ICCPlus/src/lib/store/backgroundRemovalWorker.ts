import * as ort from 'onnxruntime-web';
import ortWasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.jsep.wasm?url';

type BackgroundRemovalWorkerRequest = {
    id: number;
    modelBuffer: ArrayBuffer;
    inputBuffer: ArrayBuffer;
    inputDims: [number, number, number, number];
};

type BackgroundRemovalWorkerSuccess = {
    id: number;
    maskBuffer: ArrayBuffer;
    maskWidth: number;
    maskHeight: number;
};

type BackgroundRemovalWorkerFailure = {
    id: number;
    error: string;
};

const workerScope = self as DedicatedWorkerGlobalScope;
let ortConfigured = false;

function configureOrt() {
    if (ortConfigured) return;
    // Keep memory pressure lower for large models.
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.proxy = false;
    ort.env.wasm.wasmPaths = { wasm: ortWasmUrl };

    ortConfigured = true;
}

function extractMaskFromOutput(outputTensor: ort.Tensor) {
    const dims = (outputTensor.dims || []).map((value) => Number(value));
    const raw = outputTensor.data as ArrayLike<number>;
    const source = raw instanceof Float32Array ? raw : Float32Array.from(raw);

    if (dims.length === 4) {
        const height = Math.max(1, dims[2] || 1);
        const width = Math.max(1, dims[3] || 1);
        const plane = height * width;
        const mask = new Float32Array(plane);
        for (let i = 0; i < plane; i += 1) {
            mask[i] = source[i];
        }
        return { mask, width, height };
    }

    if (dims.length === 3) {
        const a = Math.max(1, dims[0] || 1);
        const b = Math.max(1, dims[1] || 1);
        const c = Math.max(1, dims[2] || 1);

        if (a <= 4 && b > 4 && c > 4) {
            // CHW
            const plane = b * c;
            const mask = new Float32Array(plane);
            for (let i = 0; i < plane; i += 1) {
                mask[i] = source[i];
            }
            return { mask, width: c, height: b };
        }

        if (c <= 4 && a > 4 && b > 4) {
            // HWC
            const channels = c;
            const plane = a * b;
            const mask = new Float32Array(plane);
            for (let i = 0; i < plane; i += 1) {
                mask[i] = source[i * channels];
            }
            return { mask, width: b, height: a };
        }
    }

    if (dims.length === 2) {
        const height = Math.max(1, dims[0] || 1);
        const width = Math.max(1, dims[1] || 1);
        const plane = height * width;
        const mask = new Float32Array(plane);
        for (let i = 0; i < plane; i += 1) {
            mask[i] = source[i];
        }
        return { mask, width, height };
    }

    if (dims.length === 1) {
        const size = Math.max(1, Math.floor(Math.sqrt(Math.max(1, dims[0] || 1))));
        const plane = size * size;
        const mask = new Float32Array(plane);
        for (let i = 0; i < plane; i += 1) {
            mask[i] = source[i];
        }
        return { mask, width: size, height: size };
    }

    throw new Error('Unexpected BEN2 output tensor dimensions.');
}

function disposeOrtTensorSafe(tensor: unknown) {
    try {
        (tensor as { dispose?: () => void } | null | undefined)?.dispose?.();
    } catch (_error) {
        // no-op
    }
}

async function releaseOrtSessionSafe(session: ort.InferenceSession | null) {
    if (!session) return;
    try {
        const maybeRelease = session as ort.InferenceSession & { release?: () => Promise<void> | void };
        await maybeRelease.release?.();
    } catch (_error) {
        // no-op
    }
}

workerScope.onmessage = async (event: MessageEvent<BackgroundRemovalWorkerRequest>) => {
    const request = event.data;
    if (!request || typeof request.id !== 'number') return;

    let session: ort.InferenceSession | null = null;
    let inputTensor: ort.Tensor | null = null;
    let outputs: Record<string, ort.Tensor> | null = null;

    try {
        configureOrt();
        const optionSets: ort.InferenceSession.SessionOptions[] = [
            { executionProviders: ['webgpu', 'wasm'] },
            { executionProviders: ['wasm'] }
        ];
        let lastCreateError: unknown = null;
        for (const options of optionSets) {
            try {
                session = await ort.InferenceSession.create(request.modelBuffer, options);
                break;
            } catch (error) {
                lastCreateError = error;
            }
        }
        if (!session) {
            throw lastCreateError || new Error('Unable to initialize ONNX Runtime session.');
        }

        const inputName = session.inputNames?.[0];
        if (!inputName) {
            throw new Error('ONNX input tensor name is unavailable.');
        }

        const inputData = new Float32Array(request.inputBuffer);
        inputTensor = new ort.Tensor('float32', inputData, request.inputDims);
        outputs = await session.run({ [inputName]: inputTensor });

        const outputName = session.outputNames?.[0] || Object.keys(outputs)[0];
        if (!outputName || !outputs[outputName]) {
            throw new Error('ONNX model did not produce an output tensor.');
        }

        const { mask, width, height } = extractMaskFromOutput(outputs[outputName]);
        const success: BackgroundRemovalWorkerSuccess = {
            id: request.id,
            maskBuffer: mask.buffer,
            maskWidth: width,
            maskHeight: height
        };
        workerScope.postMessage(success, [success.maskBuffer]);
    } catch (error: any) {
        const failure: BackgroundRemovalWorkerFailure = {
            id: request.id,
            error: error?.message || 'Background removal failed.'
        };
        workerScope.postMessage(failure);
    } finally {
        if (outputs) {
            for (const key of Object.keys(outputs)) {
                disposeOrtTensorSafe(outputs[key]);
            }
        }
        disposeOrtTensorSafe(inputTensor);
        await releaseOrtSessionSafe(session);
    }
};

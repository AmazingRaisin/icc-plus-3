type StableImageSource = string | { src?: unknown; enabled?: unknown };
type StableImageReadyDetail = { src: string; width: number; height: number };

const MAX_DECODE_CACHE = 256;
const decodedImageCache = new Map<string, Promise<StableImageReadyDetail>>();
const decodedImageOrder: string[] = [];
let frameSyncPromise: Promise<void> | null = null;

function pruneDecodeCache() {
    while (decodedImageOrder.length > MAX_DECODE_CACHE) {
        const oldest = decodedImageOrder.shift();
        if (!oldest) break;
        decodedImageCache.delete(oldest);
    }
}

function rememberDecodedSrc(src: string) {
    const existingIndex = decodedImageOrder.indexOf(src);
    if (existingIndex !== -1) decodedImageOrder.splice(existingIndex, 1);
    decodedImageOrder.push(src);
    pruneDecodeCache();
}

function decodeImage(src: string): Promise<StableImageReadyDetail> {
    const existing = decodedImageCache.get(src);
    if (existing) return existing;

    const promise = new Promise<StableImageReadyDetail>((resolve) => {
        if (typeof window === 'undefined') {
            resolve({ src, width: 0, height: 0 });
            return;
        }

        const preloader = new Image();
        preloader.decoding = 'async';
        let settled = false;
        const settle = () => {
            if (settled) return;
            settled = true;
            resolve({
                src,
                width: Number(preloader.naturalWidth || 0),
                height: Number(preloader.naturalHeight || 0),
            });
        };
        preloader.onload = settle;
        preloader.onerror = settle;
        preloader.src = src;

        if (preloader.complete) {
            if (typeof preloader.decode === 'function') {
                preloader.decode().then(settle).catch(settle);
            } else {
                settle();
            }
            return;
        }

        if (typeof preloader.decode === 'function') {
            preloader.decode().then(settle).catch(() => {
                // Keep onload/onerror path for browsers that reject decode prior to load completion.
            });
        }
    });

    decodedImageCache.set(src, promise);
    rememberDecodedSrc(src);
    return promise;
}

function waitForFrameSync() {
    if (typeof window === 'undefined') return Promise.resolve();
    if (frameSyncPromise) return frameSyncPromise;
    frameSyncPromise = new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => {
            frameSyncPromise = null;
            resolve();
        });
    });
    return frameSyncPromise;
}

export function stableImageSrc(node: HTMLImageElement, source: StableImageSource) {
    let destroyed = false;
    let requestToken = 0;
    let appliedSrc = node.getAttribute('src') || '';

    const normalize = (value: unknown): string => {
        if (typeof value !== 'string') return '';
        return value.trim();
    };

    const setNodeSrc = (src: string) => {
        if (destroyed) return;
        if (!src) {
            if (node.getAttribute('src')) node.removeAttribute('src');
            appliedSrc = '';
            return;
        }
        if (node.getAttribute('src') !== src) {
            node.setAttribute('src', src);
        }
        appliedSrc = src;
    };

    const parseSource = (value: StableImageSource): { src: string; enabled: boolean | null } => {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            const src = normalize((value as { src?: unknown }).src);
            const enabledRaw = (value as { enabled?: unknown }).enabled;
            const enabled = typeof enabledRaw === 'boolean' ? enabledRaw : null;
            return { src, enabled };
        }
        return { src: normalize(value), enabled: null };
    };

    const isGloballyEnabled = () => {
        if (typeof window === 'undefined') return true;
        return (window as any).__iccSmoothImageSwap !== false;
    };

    const emitReady = (detail: StableImageReadyDetail) => {
        if (destroyed) return;
        if (typeof window === 'undefined') return;
        node.dispatchEvent(new CustomEvent<StableImageReadyDetail>('stableimagesrcready', { detail }));
    };

    const decodeAndSwap = async (value: StableImageSource) => {
        const parsed = parseSource(value);
        const src = parsed.src;
        const token = ++requestToken;

        if (!src) {
            setNodeSrc('');
            return;
        }
        if (src === appliedSrc) return;

        const smoothEnabled = parsed.enabled ?? isGloballyEnabled();
        if (!smoothEnabled) {
            setNodeSrc(src);
            return;
        }

        if (typeof window === 'undefined') {
            setNodeSrc(src);
            return;
        }

        const decoded = await decodeImage(src);
        if (destroyed || token !== requestToken) return;
        emitReady(decoded);
        await waitForFrameSync();
        if (destroyed || token !== requestToken) return;
        setNodeSrc(src);
    };

    void decodeAndSwap(source);

    return {
        update(nextSource: unknown) {
            void decodeAndSwap(nextSource);
        },
        destroy() {
            destroyed = true;
            requestToken += 1;
        }
    };
}

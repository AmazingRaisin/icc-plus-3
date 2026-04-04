type PerfBucket = {
    count: number;
    total: number;
    max: number;
    min: number;
    windowCount: number;
    windowTotal: number;
    lastReportAt: number;
};

type PerfState = {
    buckets: Record<string, PerfBucket>;
    seq: number;
};

function getRoot(): any {
    return globalThis as any;
}

function readLocalPerfFlag(): boolean {
    if (typeof localStorage === 'undefined') return false;
    try {
        return localStorage.getItem('icc:perf') === '1';
    } catch {
        return false;
    }
}

function getPerfState(): PerfState {
    const root = getRoot();
    if (!root.__ICC_PERF_STATE) {
        root.__ICC_PERF_STATE = {
            buckets: {},
            seq: 0
        } as PerfState;
    }
    return root.__ICC_PERF_STATE as PerfState;
}

export function isIccPerfEnabled(): boolean {
    const root = getRoot();
    if (typeof root.__ICC_PERF_ENABLED === 'boolean') return root.__ICC_PERF_ENABLED;
    return readLocalPerfFlag();
}

function getSampleEvery(): number {
    const root = getRoot();
    const raw = Number(root.__ICC_PERF_SAMPLE_EVERY ?? 120);
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 120;
}

function shouldUseMarks(): boolean {
    const root = getRoot();
    return root.__ICC_PERF_MARKS === true;
}

function recordDuration(label: string, durationMs: number): void {
    const state = getPerfState();
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let bucket = state.buckets[label];
    if (!bucket) {
        bucket = state.buckets[label] = {
            count: 0,
            total: 0,
            max: Number.NEGATIVE_INFINITY,
            min: Number.POSITIVE_INFINITY,
            windowCount: 0,
            windowTotal: 0,
            lastReportAt: now
        };
    }

    bucket.count += 1;
    bucket.total += durationMs;
    bucket.windowCount += 1;
    bucket.windowTotal += durationMs;
    if (durationMs > bucket.max) bucket.max = durationMs;
    if (durationMs < bucket.min) bucket.min = durationMs;

    const sampleEvery = getSampleEvery();
    const dueBySample = bucket.windowCount >= sampleEvery;
    const dueByTime = now - bucket.lastReportAt >= 15000;
    if (!dueBySample && !dueByTime) return;

    const avgWindow = bucket.windowCount > 0 ? (bucket.windowTotal / bucket.windowCount) : 0;
    const avgTotal = bucket.count > 0 ? (bucket.total / bucket.count) : 0;
    console.debug(
        `[ICC PERF] ${label} | window avg=${avgWindow.toFixed(3)}ms (${bucket.windowCount}) | total avg=${avgTotal.toFixed(3)}ms | min=${bucket.min.toFixed(3)}ms | max=${bucket.max.toFixed(3)}ms`
    );
    bucket.windowCount = 0;
    bucket.windowTotal = 0;
    bucket.lastReportAt = now;
}

export function perfMeasure<T>(label: string, fn: () => T): T {
    if (!isIccPerfEnabled() || typeof performance === 'undefined' || typeof performance.now !== 'function') {
        return fn();
    }

    const marksEnabled = shouldUseMarks()
        && typeof performance.mark === 'function'
        && typeof performance.measure === 'function';
    let startMark = '';
    let endMark = '';
    let measureName = '';
    if (marksEnabled) {
        const state = getPerfState();
        const id = ++state.seq;
        startMark = `icc:${label}:${id}:start`;
        endMark = `icc:${label}:${id}:end`;
        measureName = `icc:${label}`;
        performance.mark(startMark);
    }

    const start = performance.now();
    try {
        return fn();
    } finally {
        const end = performance.now();
        const duration = end - start;
        if (marksEnabled) {
            performance.mark(endMark);
            performance.measure(measureName, startMark, endMark);
            if (typeof performance.clearMarks === 'function') {
                performance.clearMarks(startMark);
                performance.clearMarks(endMark);
            }
        }
        recordDuration(label, duration);
    }
}

export function getIccPerfSnapshot(): Record<string, { count: number; avg: number; min: number; max: number }> {
    const state = getPerfState();
    const out: Record<string, { count: number; avg: number; min: number; max: number }> = {};
    const labels = Object.keys(state.buckets);
    for (let i = 0; i < labels.length; i++) {
        const label = labels[i];
        const b = state.buckets[label];
        out[label] = {
            count: b.count,
            avg: b.count > 0 ? b.total / b.count : 0,
            min: Number.isFinite(b.min) ? b.min : 0,
            max: Number.isFinite(b.max) ? b.max : 0
        };
    }
    return out;
}

export function resetIccPerfMetrics(): void {
    const state = getPerfState();
    state.buckets = {};
    state.seq = 0;
}


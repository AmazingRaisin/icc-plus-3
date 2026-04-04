export type VignetteType = 'colored' | 'transparent';
export type VignetteAxis = 'both' | 'horizontal' | 'vertical';
export type VignetteShape = 'circle' | 'square';
export type VignetteBuildOptions = {
    viewportWidth?: number;
    elementWidth?: number;
    elementHeight?: number;
};

type VignetteOverlayOptions = VignetteBuildOptions & {
    size?: string;
    position?: string;
};

const VIGNETTE_MEMO_MAX = 600;
const vignetteInsetShadowMemo = new Map<string, string>();
const vignetteMaskImageMemo = new Map<string, string>();
const vignetteOverlayImageMemo = new Map<string, string>();
const vignetteOverlayLayerCssMemo = new Map<string, string>();

function getMemoValue(cache: Map<string, string>, key: string): string | undefined {
    const cached = cache.get(key);
    if (typeof cached === 'undefined') return undefined;
    // Lightweight LRU behavior.
    cache.delete(key);
    cache.set(key, cached);
    return cached;
}

function setMemoValue(cache: Map<string, string>, key: string, value: string): void {
    if (cache.size >= VIGNETTE_MEMO_MAX) {
        const firstKey = cache.keys().next().value;
        if (typeof firstKey !== 'undefined') cache.delete(firstKey);
    }
    cache.set(key, value);
}

function memoizeVignetteString(cache: Map<string, string>, key: string, compute: () => string): string {
    const cached = getMemoValue(cache, key);
    if (typeof cached !== 'undefined') return cached;
    const value = compute();
    setMemoValue(cache, key, value);
    return value;
}

function stringifyMemoPart(value: any): string {
    if (typeof value === 'string') return value;
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (value === null || typeof value === 'undefined') return '';
    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
}

function buildVignetteMemoKey(source: any, prefix: string, options?: VignetteOverlayOptions): string {
    const keys = [
        'VignetteIsOn',
        'VignetteType',
        'VignetteAxis',
        'VignetteShape',
        'VignetteReverseIsOn',
        'VignetteStrength',
        'VignetteOpacity',
        'VignetteDynamicSize',
        'VignetteScaleWithViewport',
        'VignetteStart',
        'VignetteEnd',
        'VignetteColor'
    ];
    const parts: string[] = [prefix];
    for (let i = 0; i < keys.length; i++) {
        parts.push(stringifyMemoPart(source?.[`${prefix}${keys[i]}`]));
    }
    parts.push(
        stringifyMemoPart(options?.viewportWidth),
        stringifyMemoPart(options?.elementWidth),
        stringifyMemoPart(options?.elementHeight),
        stringifyMemoPart(options?.size),
        stringifyMemoPart(options?.position)
    );
    return parts.join('\u0001');
}

function clamp(value: number, min: number, max: number): number {
    if (!Number.isFinite(value)) return min;
    return Math.max(min, Math.min(max, value));
}

function toNumber(value: any, fallback: number): number {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
}

function toBool(value: any): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value !== 0;
    if (typeof value === 'string') {
        const v = value.trim().toLowerCase();
        if (!v || v === '0' || v === 'false' || v === 'off' || v === 'no' || v === 'null' || v === 'undefined') {
            return false;
        }
        return true;
    }
    return !!value;
}

function toVignetteType(value: any): VignetteType {
    if (typeof value === 'number' && Number.isFinite(value)) {
        return Math.round(value) === 1 ? 'transparent' : 'colored';
    }
    const raw = String(value ?? 'colored').trim().toLowerCase();
    return raw === '1' || raw === 'transparent' ? 'transparent' : 'colored';
}

function toVignetteAxis(value: any): VignetteAxis {
    if (typeof value === 'number' && Number.isFinite(value)) {
        const id = Math.round(value);
        if (id === 1) return 'horizontal';
        if (id === 2) return 'vertical';
        return 'both';
    }
    const raw = String(value ?? 'both').trim().toLowerCase();
    if (raw === '1' || raw === 'horizontal') return 'horizontal';
    if (raw === '2' || raw === 'vertical') return 'vertical';
    return 'both';
}

function toVignetteShape(value: any): VignetteShape {
    if (typeof value === 'number' && Number.isFinite(value)) {
        return Math.round(value) === 1 ? 'square' : 'circle';
    }
    const raw = String(value ?? 'circle').trim().toLowerCase();
    return raw === '1' || raw === 'square' ? 'square' : 'circle';
}

function getViewportScale(source: any, prefix: string, options?: VignetteBuildOptions): number {
    const scaleWithViewport = toBool(source?.[`${prefix}VignetteScaleWithViewport`]);
    if (!scaleWithViewport) return 1;

    const widthFromOptions = toNumber(options?.viewportWidth, NaN);
    const widthFromWindow = typeof window !== 'undefined' ? toNumber(window.innerWidth, 1920) : 1920;
    const viewportWidth = Number.isFinite(widthFromOptions) ? widthFromOptions : widthFromWindow;
    return clamp(viewportWidth / 1920, 0.2, 3);
}

function isDynamicSizeEnabled(source: any, prefix: string): boolean {
    return toBool(source?.[`${prefix}VignetteDynamicSize`]);
}

function isReverseEnabled(source: any, prefix: string): boolean {
    return toBool(source?.[`${prefix}VignetteReverseIsOn`]);
}

type StaticDepths = {
    innerX: number;
    outerX: number;
    innerY: number;
    outerY: number;
    innerR: number;
    outerR: number;
    innerSquare: number;
    outerSquare: number;
};

function getStaticDepths(rawStart: number, rawEnd: number, viewportScale: number, options?: VignetteBuildOptions): StaticDepths {
    const halfXBase = 960 * viewportScale;
    const halfYBase = 540 * viewportScale;
    const halfRBase = Math.min(halfXBase, halfYBase);
    const halfSquareBase = halfXBase;

    const elementWidth = toNumber(options?.elementWidth, NaN);
    const elementHeight = toNumber(options?.elementHeight, NaN);
    const halfWidth = Number.isFinite(elementWidth) && elementWidth > 0 ? elementWidth / 2 : Infinity;
    const halfHeight = Number.isFinite(elementHeight) && elementHeight > 0 ? elementHeight / 2 : Infinity;

    const halfX = Math.min(halfXBase, halfWidth);
    const halfY = Math.min(halfYBase, halfHeight);
    const halfR = Math.min(halfRBase, halfWidth, halfHeight);
    const halfSquare = Math.min(halfSquareBase, halfWidth, halfHeight);

    const innerX = clamp((1 - rawStart / 100) * halfXBase, 0, halfX);
    const outerX = clamp((1 - rawEnd / 100) * halfX, 0, innerX);
    const innerY = clamp((1 - rawStart / 100) * halfYBase, 0, halfY);
    const outerY = clamp((1 - rawEnd / 100) * halfY, 0, innerY);
    const innerR = clamp((1 - rawStart / 100) * halfRBase, 0, halfR);
    const outerR = clamp((1 - rawEnd / 100) * halfR, 0, innerR);
    const innerSquare = clamp((1 - rawStart / 100) * halfSquareBase, 0, halfSquare);
    const outerSquare = clamp((1 - rawEnd / 100) * halfSquare, 0, innerSquare);

    return { innerX, outerX, innerY, outerY, innerR, outerR, innerSquare, outerSquare };
}

function toPx(value: number): string {
    return `${Math.max(0, Number(value.toFixed(3)))}px`;
}

type SquareStops = {
    leftOuter: number;
    leftInner: number;
    rightInner: number;
    rightOuter: number;
    topOuter: number;
    topInner: number;
    bottomInner: number;
    bottomOuter: number;
};

function getSquareStops(start: number, end: number, options?: VignetteBuildOptions): SquareStops {
    const elementWidth = toNumber(options?.elementWidth, NaN);
    const elementHeight = toNumber(options?.elementHeight, NaN);

    if (Number.isFinite(elementWidth) && elementWidth > 0 && Number.isFinite(elementHeight) && elementHeight > 0) {
        const halfWidth = Math.max(1, elementWidth / 2);
        const innerDepthPx = clamp((1 - start / 100) * halfWidth, 0, halfWidth);
        const outerDepthPx = clamp((1 - end / 100) * halfWidth, 0, innerDepthPx);

        const leftInner = clamp((innerDepthPx / elementWidth) * 100, 0, 50);
        const leftOuter = clamp((outerDepthPx / elementWidth) * 100, 0, leftInner);
        const topInner = clamp((innerDepthPx / elementHeight) * 100, 0, 50);
        const topOuter = clamp((outerDepthPx / elementHeight) * 100, 0, topInner);

        return {
            leftOuter,
            leftInner,
            rightInner: 100 - leftInner,
            rightOuter: 100 - leftOuter,
            topOuter,
            topInner,
            bottomInner: 100 - topInner,
            bottomOuter: 100 - topOuter
        };
    }

    const inner = clamp((1 - start / 100) * 50, 0, 50);
    const outer = clamp((1 - end / 100) * 50, 0, inner);
    return {
        leftOuter: outer,
        leftInner: inner,
        rightInner: 100 - inner,
        rightOuter: 100 - outer,
        topOuter: outer,
        topInner: inner,
        bottomInner: 100 - inner,
        bottomOuter: 100 - outer
    };
}

function hexToRgbaWithAlpha(hex: string, alphaMultiplier = 1): string {
    if (typeof hex !== 'string') return `rgba(0, 0, 0, ${clamp(alphaMultiplier, 0, 1)})`;
    const v = hex.trim().replace('#', '');
    if (![3, 4, 6, 8].includes(v.length)) return `rgba(0, 0, 0, ${clamp(alphaMultiplier, 0, 1)})`;

    const parseNibble = (s: string) => parseInt(s + s, 16);
    const parseByte = (s: string) => parseInt(s, 16);

    let r = 0;
    let g = 0;
    let b = 0;
    let a = 1;

    if (v.length === 3 || v.length === 4) {
        r = parseNibble(v[0]);
        g = parseNibble(v[1]);
        b = parseNibble(v[2]);
        if (v.length === 4) a = parseNibble(v[3]) / 255;
    } else {
        r = parseByte(v.slice(0, 2));
        g = parseByte(v.slice(2, 4));
        b = parseByte(v.slice(4, 6));
        if (v.length === 8) a = parseByte(v.slice(6, 8)) / 255;
    }

    const alpha = clamp(a * alphaMultiplier, 0, 1);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isGradientCssString(value: any): boolean {
    if (typeof value !== 'string') return false;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return false;
    return /^(linear-gradient|repeating-linear-gradient|radial-gradient|repeating-radial-gradient|conic-gradient|repeating-conic-gradient)\s*\(/.test(normalized);
}

function buildVignetteEdgeGradient(
    axis: VignetteAxis,
    shape: VignetteShape,
    start: number,
    end: number,
    staticDepths: StaticDepths | null,
    edge: string,
    clear: string,
    options?: VignetteBuildOptions,
    reverse = false
): string {
    const edgeColor = reverse ? clear : edge;
    const centerColor = reverse ? edge : clear;
    if (axis === 'horizontal') {
        if (staticDepths) {
            const outerX = toPx(staticDepths.outerX);
            const innerX = toPx(staticDepths.innerX);
            return `linear-gradient(to right, ${edgeColor} 0px, ${edgeColor} ${outerX}, ${centerColor} ${innerX}, ${centerColor} calc(100% - ${innerX}), ${edgeColor} calc(100% - ${outerX}), ${edgeColor} 100%)`;
        }
        const inner = clamp((start / 100) * 50, 0, 50);
        const outer = clamp((end / 100) * 50, inner, 50);
        const leftOuter = 50 - outer;
        const leftInner = 50 - inner;
        const rightInner = 50 + inner;
        const rightOuter = 50 + outer;
        return `linear-gradient(to right, ${edgeColor} 0%, ${edgeColor} ${leftOuter}%, ${centerColor} ${leftInner}%, ${centerColor} ${rightInner}%, ${edgeColor} ${rightOuter}%, ${edgeColor} 100%)`;
    }
    if (axis === 'vertical') {
        if (staticDepths) {
            const outerY = toPx(staticDepths.outerY);
            const innerY = toPx(staticDepths.innerY);
            return `linear-gradient(to bottom, ${edgeColor} 0px, ${edgeColor} ${outerY}, ${centerColor} ${innerY}, ${centerColor} calc(100% - ${innerY}), ${edgeColor} calc(100% - ${outerY}), ${edgeColor} 100%)`;
        }
        const inner = clamp((start / 100) * 50, 0, 50);
        const outer = clamp((end / 100) * 50, inner, 50);
        const topOuter = 50 - outer;
        const topInner = 50 - inner;
        const bottomInner = 50 + inner;
        const bottomOuter = 50 + outer;
        return `linear-gradient(to bottom, ${edgeColor} 0%, ${edgeColor} ${topOuter}%, ${centerColor} ${topInner}%, ${centerColor} ${bottomInner}%, ${edgeColor} ${bottomOuter}%, ${edgeColor} 100%)`;
    }
    if (shape === 'square') {
        if (staticDepths) {
            const outerSquare = toPx(staticDepths.outerSquare);
            const innerSquare = toPx(staticDepths.innerSquare);
            return [
                `linear-gradient(to right, ${edgeColor} 0px, ${edgeColor} ${outerSquare}, ${centerColor} ${innerSquare}, ${centerColor} calc(100% - ${innerSquare}), ${edgeColor} calc(100% - ${outerSquare}), ${edgeColor} 100%)`,
                `linear-gradient(to bottom, ${edgeColor} 0px, ${edgeColor} ${outerSquare}, ${centerColor} ${innerSquare}, ${centerColor} calc(100% - ${innerSquare}), ${edgeColor} calc(100% - ${outerSquare}), ${edgeColor} 100%)`
            ].join(', ');
        }
        const stops = getSquareStops(start, end, options);
        return [
            `linear-gradient(to right, ${edgeColor} 0%, ${edgeColor} ${stops.leftOuter}%, ${centerColor} ${stops.leftInner}%, ${centerColor} ${stops.rightInner}%, ${edgeColor} ${stops.rightOuter}%, ${edgeColor} 100%)`,
            `linear-gradient(to bottom, ${edgeColor} 0%, ${edgeColor} ${stops.topOuter}%, ${centerColor} ${stops.topInner}%, ${centerColor} ${stops.bottomInner}%, ${edgeColor} ${stops.bottomOuter}%, ${edgeColor} 100%)`
        ].join(', ');
    }
    if (staticDepths) {
        const innerR = toPx(staticDepths.innerR);
        const outerR = toPx(staticDepths.outerR);
        return `radial-gradient(ellipse at center, ${centerColor} 0px, ${centerColor} calc(100% - ${innerR}), ${edgeColor} calc(100% - ${outerR}), ${edgeColor} 100%)`;
    }
    return `radial-gradient(ellipse at center, ${centerColor} 0%, ${centerColor} ${start}%, ${edgeColor} ${end}%, ${edgeColor} 100%)`;
}

function buildDirectionalInsetShadow(axis: VignetteAxis, color: string, blur: number, spread: number, offset: number): string {
    const horizontal = [
        `inset ${offset}px 0 ${blur}px ${spread}px ${color}`,
        `inset -${offset}px 0 ${blur}px ${spread}px ${color}`
    ].join(', ');
    const vertical = [
        `inset 0 ${offset}px ${blur}px ${spread}px ${color}`,
        `inset 0 -${offset}px ${blur}px ${spread}px ${color}`
    ].join(', ');

    if (axis === 'horizontal') return horizontal;
    if (axis === 'vertical') return vertical;
    return `${horizontal}, ${vertical}`;
}

export function getVignetteMaskComposite(
    source: any,
    prefix: string
): { webkit: 'source-in' | 'source-over'; standard: 'intersect' | 'add' } {
    const isTransparent = toVignetteType(source?.[`${prefix}VignetteType`]) === 'transparent';
    const reverse = isReverseEnabled(source, prefix);
    const axis = toVignetteAxis(source?.[`${prefix}VignetteAxis`]);
    const shape = toVignetteShape(source?.[`${prefix}VignetteShape`]);
    if (isTransparent && reverse && axis === 'both' && shape === 'square') {
        return { webkit: 'source-over', standard: 'add' };
    }
    return { webkit: 'source-in', standard: 'intersect' };
}

export function buildVignetteInsetShadow(source: any, prefix: string, options?: VignetteBuildOptions): string {
    const memoKey = buildVignetteMemoKey(source, prefix, options);
    return memoizeVignetteString(vignetteInsetShadowMemo, memoKey, () => {
        if (!source || typeof source !== 'object') return '';

        const isOn = toBool(source[`${prefix}VignetteIsOn`]);
        if (!isOn) return '';

        const type = toVignetteType(source[`${prefix}VignetteType`]);
        if (type === 'transparent') return '';
        const axis = toVignetteAxis(source[`${prefix}VignetteAxis`]);
        const reverse = isReverseEnabled(source, prefix);

        const strength = clamp(toNumber(source[`${prefix}VignetteStrength`], 50), 0, 100) / 100;
        if (strength <= 0) return '';
        const opacity = clamp(toNumber(source[`${prefix}VignetteOpacity`], 65), 0, 100) / 100;

        const start = clamp(toNumber(source[`${prefix}VignetteStart`], 60), 0, 100);
        const end = clamp(toNumber(source[`${prefix}VignetteEnd`], 100), start, 100);

        const alpha = clamp(strength * opacity, 0, 1);
        const color = hexToRgbaWithAlpha(source[`${prefix}VignetteColor`] ?? '#000000', alpha);

        const viewportScale = getViewportScale(source, prefix, options);
        const spread = Math.round((1 - end / 100) * 140 * viewportScale);
        const blur = Math.max(8, Math.round((1 - start / 100) * 240 * viewportScale));
        const offset = Math.max(12, Math.round((start / 100) * 80 * viewportScale));

        if (reverse) {
            const reverseSpread = Math.max(8, Math.round((start / 100) * 120 * viewportScale));
            return buildDirectionalInsetShadow(axis, color, blur, -reverseSpread, 0);
        }

        return buildDirectionalInsetShadow(axis, color, blur, spread, offset);
    });
}

export function buildVignetteMaskImage(source: any, prefix: string, options?: VignetteBuildOptions): string {
    const memoKey = buildVignetteMemoKey(source, prefix, options);
    return memoizeVignetteString(vignetteMaskImageMemo, memoKey, () => {
        if (!source || typeof source !== 'object') return '';
        if (!toBool(source[`${prefix}VignetteIsOn`])) return '';
        if (toVignetteType(source[`${prefix}VignetteType`]) !== 'transparent') return '';

        const axis = toVignetteAxis(source[`${prefix}VignetteAxis`]);
        const shape = toVignetteShape(source[`${prefix}VignetteShape`]);
        const reverse = isReverseEnabled(source, prefix);
        const strength = clamp(toNumber(source[`${prefix}VignetteStrength`], 50), 0, 100) / 100;
        const opacity = clamp(toNumber(source[`${prefix}VignetteOpacity`], 65), 0, 100) / 100;
        const edgeAlpha = clamp(1 - (strength * opacity), 0, 1);

        const dynamicSize = isDynamicSizeEnabled(source, prefix);
        const viewportScale = getViewportScale(source, prefix, options);
        const rawStart = clamp(toNumber(source[`${prefix}VignetteStart`], 60), 0, 100);
        const rawEnd = clamp(toNumber(source[`${prefix}VignetteEnd`], 100), rawStart, 100);
        const start = dynamicSize ? clamp(rawStart * viewportScale, 0, 100) : rawStart;
        const end = dynamicSize ? clamp(rawEnd * viewportScale, start, 100) : rawEnd;
        const staticDepths = dynamicSize ? null : getStaticDepths(rawStart, rawEnd, viewportScale, options);

        const edge = `rgba(0, 0, 0, ${edgeAlpha})`;
        const center = 'rgba(0, 0, 0, 1)';
        return buildVignetteEdgeGradient(axis, shape, start, end, staticDepths, edge, center, options, reverse);
    });
}

export function buildVignetteOverlayImage(source: any, prefix: string, options?: VignetteBuildOptions): string {
    const memoKey = buildVignetteMemoKey(source, prefix, options);
    return memoizeVignetteString(vignetteOverlayImageMemo, memoKey, () => {
        if (!source || typeof source !== 'object') return '';
        if (!toBool(source[`${prefix}VignetteIsOn`])) return '';
        if (toVignetteType(source[`${prefix}VignetteType`]) !== 'colored') return '';

        const axis = toVignetteAxis(source[`${prefix}VignetteAxis`]);
        const shape = toVignetteShape(source[`${prefix}VignetteShape`]);
        const reverse = isReverseEnabled(source, prefix);
        const strength = clamp(toNumber(source[`${prefix}VignetteStrength`], 50), 0, 100) / 100;
        const opacity = clamp(toNumber(source[`${prefix}VignetteOpacity`], 65), 0, 100) / 100;
        const alpha = clamp(strength * opacity, 0, 1);
        if (alpha <= 0) return '';

        const dynamicSize = isDynamicSizeEnabled(source, prefix);
        const viewportScale = getViewportScale(source, prefix, options);
        const rawStart = clamp(toNumber(source[`${prefix}VignetteStart`], 60), 0, 100);
        const rawEnd = clamp(toNumber(source[`${prefix}VignetteEnd`], 100), rawStart, 100);
        const start = dynamicSize ? clamp(rawStart * viewportScale, 0, 100) : rawStart;
        const end = dynamicSize ? clamp(rawEnd * viewportScale, start, 100) : rawEnd;
        const staticDepths = dynamicSize ? null : getStaticDepths(rawStart, rawEnd, viewportScale, options);

        const rawColor = String(source[`${prefix}VignetteColor`] ?? '#000000').trim();
        const clear = 'rgba(0, 0, 0, 0)';
        if (isGradientCssString(rawColor)) {
            return buildVignetteEdgeGradient(
                axis,
                shape,
                start,
                end,
                staticDepths,
                `rgba(0, 0, 0, ${alpha})`,
                clear,
                options,
                reverse
            );
        }
        const edge = hexToRgbaWithAlpha(rawColor || '#000000', alpha);
        return buildVignetteEdgeGradient(axis, shape, start, end, staticDepths, edge, clear, options, reverse);
    });
}

export function buildVignetteOverlayLayerCss(
    source: any,
    prefix: string,
    options?: VignetteBuildOptions & { size?: string; position?: string }
): string {
    const memoKey = buildVignetteMemoKey(source, prefix, options);
    return memoizeVignetteString(vignetteOverlayLayerCssMemo, memoKey, () => {
        if (!source || typeof source !== 'object') return '';
        if (!toBool(source[`${prefix}VignetteIsOn`])) return '';
        if (toVignetteType(source[`${prefix}VignetteType`]) !== 'colored') return '';

        const size = options?.size ?? '100% 100%';
        const position = options?.position ?? '0 0';
        const rawColor = String(source[`${prefix}VignetteColor`] ?? '#000000').trim();
        const axis = toVignetteAxis(source[`${prefix}VignetteAxis`]);
        const shape = toVignetteShape(source[`${prefix}VignetteShape`]);
        const reverse = isReverseEnabled(source, prefix);
        const strength = clamp(toNumber(source[`${prefix}VignetteStrength`], 50), 0, 100) / 100;
        const opacity = clamp(toNumber(source[`${prefix}VignetteOpacity`], 65), 0, 100) / 100;
        const alpha = clamp(strength * opacity, 0, 1);
        if (alpha <= 0) return '';

        const dynamicSize = isDynamicSizeEnabled(source, prefix);
        const viewportScale = getViewportScale(source, prefix, options);
        const rawStart = clamp(toNumber(source[`${prefix}VignetteStart`], 60), 0, 100);
        const rawEnd = clamp(toNumber(source[`${prefix}VignetteEnd`], 100), rawStart, 100);
        const start = dynamicSize ? clamp(rawStart * viewportScale, 0, 100) : rawStart;
        const end = dynamicSize ? clamp(rawEnd * viewportScale, start, 100) : rawEnd;
        const staticDepths = dynamicSize ? null : getStaticDepths(rawStart, rawEnd, viewportScale, options);
        const reverseSquareBoth = reverse && axis === 'both' && shape === 'square';

        if (reverseSquareBoth) {
            const maskGradient = buildVignetteEdgeGradient(
                axis,
                shape,
                start,
                end,
                staticDepths,
                `rgba(0, 0, 0, ${alpha})`,
                'rgba(0, 0, 0, 0)',
                options,
                true
            );
            if (isGradientCssString(rawColor)) {
                return `background-image: ${rawColor}; background-repeat: no-repeat; background-size: ${size}; background-position: ${position}; -webkit-mask-image: ${maskGradient}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${size}; -webkit-mask-position: ${position}; -webkit-mask-composite: source-in; mask-image: ${maskGradient}; mask-repeat: no-repeat; mask-size: ${size}; mask-position: ${position}; mask-composite: intersect;`;
            }
            const baseColor = hexToRgbaWithAlpha(rawColor || '#000000', 1);
            return `background-color: ${baseColor}; background-repeat: no-repeat; background-size: ${size}; background-position: ${position}; -webkit-mask-image: ${maskGradient}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${size}; -webkit-mask-position: ${position}; -webkit-mask-composite: source-in; mask-image: ${maskGradient}; mask-repeat: no-repeat; mask-size: ${size}; mask-position: ${position}; mask-composite: intersect;`;
        }

        if (!isGradientCssString(rawColor)) {
            const overlay = buildVignetteOverlayImage(source, prefix, options);
            if (!overlay) return '';
            return `background-image: ${overlay}; background-repeat: no-repeat; background-size: ${size}; background-position: ${position};`;
        }
        const maskGradient = buildVignetteEdgeGradient(
            axis,
            shape,
            start,
            end,
            staticDepths,
            `rgba(0, 0, 0, ${alpha})`,
            'rgba(0, 0, 0, 0)',
            options,
            reverse
        );

        return `background-image: ${rawColor}; background-repeat: no-repeat; background-size: ${size}; background-position: ${position}; -webkit-mask-image: ${maskGradient}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${size}; -webkit-mask-position: ${position}; mask-image: ${maskGradient}; mask-repeat: no-repeat; mask-size: ${size}; mask-position: ${position};`;
    });
}

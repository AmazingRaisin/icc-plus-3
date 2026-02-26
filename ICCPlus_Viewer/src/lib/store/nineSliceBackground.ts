export type NineSliceScope = 'bg' | 'rowBg' | 'objectBg' | 'addonBg' | 'backpackBg' | 'barBg' | 'barItemBg';

type AnyStyling = Record<string, any>;
type ScaleBase = string;

type Layer = {
    image: string;
    repeat: string;
    position: string;
    size: string;
};

const supports8DigitHex = typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
    ? CSS.supports('color', '#00000080')
    : true;

function hexToCssColor(hex?: string) {
    if (!hex) return '';
    if (supports8DigitHex || !/^#([\da-f]{8})$/i.test(hex)) return hex;

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const a = parseInt(hex.slice(7, 9), 16) / 255;
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}

function key(scope: NineSliceScope, suffix: string) {
    if (scope === 'bg') return `bg${suffix}`;
    if (scope === 'rowBg') return `rowBg${suffix}`;
    if (scope === 'objectBg') return `objectBg${suffix}`;
    if (scope === 'addonBg') return `addonBg${suffix}`;
    if (scope === 'backpackBg') return `backpackBg${suffix}`;
    if (scope === 'barBg') return `barBg${suffix}`;
    return `barItemBg${suffix}`;
}

function num(styling: AnyStyling, k: string, fallback: number) {
    const v = styling[k];
    return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function bool(styling: AnyStyling, k: string, fallback = false) {
    const v = styling[k];
    return typeof v === 'boolean' ? v : fallback;
}

function str(styling: AnyStyling, k: string) {
    const v = styling[k];
    return typeof v === 'string' ? v : '';
}

function numMaybe(styling: AnyStyling, k: string) {
    const v = styling[k];
    return typeof v === 'number' && Number.isFinite(v) ? v : undefined;
}

function cssLen(px: number, scaled: boolean, scaleBase: ScaleBase) {
    const safe = Math.max(0, px);
    return scaled ? `calc(${safe} / 1920 * ${scaleBase})` : `${safe}px`;
}

function addLayer(layers: Layer[], image: string, repeat: string, position: string, size: string) {
    if (!image) return;
    layers.push({ image, repeat, position, size });
}

function calcAdd(a: string, b: string) {
    if (b === '0px') return a;
    if (a === '0px') return b;
    return `calc(${a} + ${b})`;
}

export function buildNineSliceBackgroundStyle(
    styling: AnyStyling,
    scope: NineSliceScope,
    options?: { scaleBase?: ScaleBase; scaleMultiplier?: string }
) {
    if (!styling || !bool(styling, key(scope, 'NineSliceIsOn'))) return '';

    const scaleBase = options?.scaleBase ?? '100%';
    const scaleMultiplier = options?.scaleMultiplier?.trim();
    const scaled = bool(styling, key(scope, 'NineScaleWithViewport'));
    const scaledLen = (value: number) => {
        const baseLen = cssLen(value, scaled, scaleBase);
        if (!scaled || !scaleMultiplier || scaleMultiplier === '1') return baseLen;
        return `calc(${baseLen} * ${scaleMultiplier})`;
    };

    const leftValue = num(styling, key(scope, 'NineLeft'), 24);
    const rightValue = num(styling, key(scope, 'NineRight'), 24);
    const topValue = num(styling, key(scope, 'NineTop'), 24);
    const bottomValue = num(styling, key(scope, 'NineBottom'), 24);
    const tileWValue = num(styling, key(scope, 'NineTileWidth'), 64);
    const tileHValue = num(styling, key(scope, 'NineTileHeight'), 64);
    const shiftXValue = num(styling, key(scope, 'NineTileShiftX'), 0);
    const shiftYValue = num(styling, key(scope, 'NineTileShiftY'), 0);
    const centerTileSeparateToggle = styling[key(scope, 'NineCenterTileSeparateIsOn')];
    const centerTileWOverride = numMaybe(styling, key(scope, 'NineCenterTileWidth'));
    const centerTileHOverride = numMaybe(styling, key(scope, 'NineCenterTileHeight'));
    const centerShiftXOverride = numMaybe(styling, key(scope, 'NineCenterTileShiftX'));
    const centerShiftYOverride = numMaybe(styling, key(scope, 'NineCenterTileShiftY'));
    const hasLegacyCenterOverrides = typeof centerTileWOverride === 'number'
        || typeof centerTileHOverride === 'number'
        || typeof centerShiftXOverride === 'number'
        || typeof centerShiftYOverride === 'number';
    const useCenterTileOverrides = typeof centerTileSeparateToggle === 'boolean'
        ? centerTileSeparateToggle
        : hasLegacyCenterOverrides;
    const centerTileWValue = useCenterTileOverrides && typeof centerTileWOverride === 'number' && centerTileWOverride > 0 ? centerTileWOverride : tileWValue;
    const centerTileHValue = useCenterTileOverrides && typeof centerTileHOverride === 'number' && centerTileHOverride > 0 ? centerTileHOverride : tileHValue;
    const centerShiftXValue = useCenterTileOverrides && typeof centerShiftXOverride === 'number' ? centerShiftXOverride : shiftXValue;
    const centerShiftYValue = useCenterTileOverrides && typeof centerShiftYOverride === 'number' ? centerShiftYOverride : shiftYValue;

    const left = scaledLen(leftValue);
    const right = scaledLen(rightValue);
    const top = scaledLen(topValue);
    const bottom = scaledLen(bottomValue);
    const tileW = scaledLen(tileWValue);
    const tileH = scaledLen(tileHValue);
    const shiftX = scaledLen(shiftXValue);
    const shiftY = scaledLen(shiftYValue);
    const centerTileW = scaledLen(centerTileWValue);
    const centerTileH = scaledLen(centerTileHValue);
    const centerShiftX = scaledLen(centerShiftXValue);
    const centerShiftY = scaledLen(centerShiftYValue);

    const layers: Layer[] = [];

    const tl = str(styling, key(scope, 'NineTopLeftImage'));
    const t = str(styling, key(scope, 'NineTopImage'));
    const tr = str(styling, key(scope, 'NineTopRightImage'));
    const l = str(styling, key(scope, 'NineLeftImage'));
    const r = str(styling, key(scope, 'NineRightImage'));
    const bl = str(styling, key(scope, 'NineBottomLeftImage'));
    const b = str(styling, key(scope, 'NineBottomImage'));
    const br = str(styling, key(scope, 'NineBottomRightImage'));
    const centerImage = str(styling, key(scope, 'NineCenterImage'));
    const useCenterImage = bool(styling, key(scope, 'NineCenterUseImage'));

    // Corners (top-most)
    addLayer(layers, tl, 'no-repeat', 'left top', `${left} ${top}`);
    addLayer(layers, tr, 'no-repeat', 'right top', `${right} ${top}`);
    addLayer(layers, bl, 'no-repeat', 'left bottom', `${left} ${bottom}`);
    addLayer(layers, br, 'no-repeat', 'right bottom', `${right} ${bottom}`);

    // Edges (under corners, over center)
    addLayer(layers, t, 'repeat-x', `left ${calcAdd(left, shiftX)} top ${shiftY}`, `${tileW} ${top}`);
    addLayer(layers, b, 'repeat-x', `left ${calcAdd(left, shiftX)} bottom ${shiftY}`, `${tileW} ${bottom}`);
    addLayer(layers, l, 'repeat-y', `left ${shiftX} top ${calcAdd(top, shiftY)}`, `${left} ${tileH}`);
    addLayer(layers, r, 'repeat-y', `right ${shiftX} top ${calcAdd(top, shiftY)}`, `${right} ${tileH}`);

    // Center (bottom-most image layer)
    if (useCenterImage && centerImage) {
        addLayer(layers, centerImage, 'repeat', `left ${calcAdd(left, centerShiftX)} top ${calcAdd(top, centerShiftY)}`, `${centerTileW} ${centerTileH}`);
    }

    const styles: string[] = [];
    const centerColor = str(styling, key(scope, 'NineCenterColor'));
    if (centerColor) {
        styles.push(`background-color: ${hexToCssColor(centerColor)};`);
    }
    // Override global fixed backgrounds (used by .ab-0) so 9-slice anchors to the page/container, not the viewport.
    styles.push('background-attachment: scroll;');

    if (layers.length === 0) {
        styles.push('background-image: none;');
        return styles.join(' ');
    }

    styles.push(`background-image: ${layers.map((l) => `url('${l.image}')`).join(', ')};`);
    styles.push(`background-repeat: ${layers.map((l) => l.repeat).join(', ')};`);
    styles.push(`background-position: ${layers.map((l) => l.position).join(', ')};`);
    styles.push(`background-size: ${layers.map((l) => l.size).join(', ')};`);
    return styles.join(' ');
}

export function getNineSliceBackgroundImageKeys(): string[] {
    const scopes: NineSliceScope[] = ['bg', 'rowBg', 'objectBg', 'addonBg', 'backpackBg', 'barBg', 'barItemBg'];
    const suffixes = [
        'NineTopLeftImage',
        'NineTopImage',
        'NineTopRightImage',
        'NineLeftImage',
        'NineCenterImage',
        'NineRightImage',
        'NineBottomLeftImage',
        'NineBottomImage',
        'NineBottomRightImage',
    ];
    const out: string[] = [];
    for (const scope of scopes) {
        for (const suffix of suffixes) {
            out.push(key(scope, suffix));
        }
    }
    return out;
}

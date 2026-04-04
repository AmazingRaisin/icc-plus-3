<div class="nine-slice-block">
    <VarField
        bind:value={() => getBool(k('NineSliceIsOn')), (v) => setVal(k('NineSliceIsOn'), v)}
        bind:expression={() => getExpr(k('NineSliceIsOn')), (v) => setExpr(k('NineSliceIsOn'), v)}
        type="checkbox"
        label="Use 9-Slice Background (Overrides Other Background Options)"
    />

    {#if showField(k('NineSliceIsOn'))}
        <div class="nine-slice-help">
            Corners stay fixed. Edge images tile along their axis. Center fills behind them.
        </div>

        <VarField
            bind:value={() => getBool(k('NineScaleWithViewport')), (v) => setVal(k('NineScaleWithViewport'), v)}
            bind:expression={() => getExpr(k('NineScaleWithViewport')), (v) => setExpr(k('NineScaleWithViewport'), v)}
            type="checkbox"
            label="Scale Box Sizes with Viewport"
        />

        <div class="nine-slice-grid">
            <VarField bind:value={() => getNum(k('NineLeft'), 24), (v) => setVal(k('NineLeft'), v)} bind:expression={() => getExpr(k('NineLeft')), (v) => setExpr(k('NineLeft'), v)} type="number" label="Left Size (px)" />
            <VarField bind:value={() => getNum(k('NineRight'), 24), (v) => setVal(k('NineRight'), v)} bind:expression={() => getExpr(k('NineRight')), (v) => setExpr(k('NineRight'), v)} type="number" label="Right Size (px)" />
            <VarField bind:value={() => getNum(k('NineTop'), 24), (v) => setVal(k('NineTop'), v)} bind:expression={() => getExpr(k('NineTop')), (v) => setExpr(k('NineTop'), v)} type="number" label="Top Size (px)" />
            <VarField bind:value={() => getNum(k('NineBottom'), 24), (v) => setVal(k('NineBottom'), v)} bind:expression={() => getExpr(k('NineBottom')), (v) => setExpr(k('NineBottom'), v)} type="number" label="Bottom Size (px)" />
            <VarField bind:value={() => getNum(k('NineTileWidth'), 64), (v) => setVal(k('NineTileWidth'), v)} bind:expression={() => getExpr(k('NineTileWidth')), (v) => setExpr(k('NineTileWidth'), v)} type="number" label="Tile Width (px)" />
            <VarField bind:value={() => getNum(k('NineTileHeight'), 64), (v) => setVal(k('NineTileHeight'), v)} bind:expression={() => getExpr(k('NineTileHeight')), (v) => setExpr(k('NineTileHeight'), v)} type="number" label="Tile Height (px)" />
            <VarField bind:value={() => getNum(k('NineTileShiftX'), 0), (v) => setVal(k('NineTileShiftX'), v)} bind:expression={() => getExpr(k('NineTileShiftX')), (v) => setExpr(k('NineTileShiftX'), v)} type="number" label="Tile Shift X (px)" />
            <VarField bind:value={() => getNum(k('NineTileShiftY'), 0), (v) => setVal(k('NineTileShiftY'), v)} bind:expression={() => getExpr(k('NineTileShiftY')), (v) => setExpr(k('NineTileShiftY'), v)} type="number" label="Tile Shift Y (px)" />
        </div>

        <VarField
            bind:value={() => getBool(k('NineCenterUseImage')), (v) => setVal(k('NineCenterUseImage'), v)}
            bind:expression={() => getExpr(k('NineCenterUseImage')), (v) => setExpr(k('NineCenterUseImage'), v)}
            type="checkbox"
            label="Use Center Image (otherwise center uses color)"
        />

        {#if showField(k('NineCenterUseImage'))}
            <VarField
                bind:value={() => getBool(k('NineCenterTileSeparateIsOn')), (v) => setVal(k('NineCenterTileSeparateIsOn'), v)}
                bind:expression={() => getExpr(k('NineCenterTileSeparateIsOn')), (v) => setExpr(k('NineCenterTileSeparateIsOn'), v)}
                type="checkbox"
                label="Use Separate Center Tile Settings"
            />
            {#if showField(k('NineCenterTileSeparateIsOn'))}
                <div class="nine-slice-center-grid">
                    <div class="sub-label nine-slice-section-label">Center Image Tile Overrides (0/blank size = use main tile size)</div>
                    <VarField bind:value={() => getNum(k('NineCenterTileWidth'), 0), (v) => setVal(k('NineCenterTileWidth'), v)} bind:expression={() => getExpr(k('NineCenterTileWidth')), (v) => setExpr(k('NineCenterTileWidth'), v)} type="number" label="Center Tile Width (px)" placeholder="0 = Tile Width" />
                    <VarField bind:value={() => getNum(k('NineCenterTileHeight'), 0), (v) => setVal(k('NineCenterTileHeight'), v)} bind:expression={() => getExpr(k('NineCenterTileHeight')), (v) => setExpr(k('NineCenterTileHeight'), v)} type="number" label="Center Tile Height (px)" placeholder="0 = Tile Height" />
                    <VarField bind:value={() => getNum(k('NineCenterTileShiftX'), 0), (v) => setVal(k('NineCenterTileShiftX'), v)} bind:expression={() => getExpr(k('NineCenterTileShiftX')), (v) => setExpr(k('NineCenterTileShiftX'), v)} type="number" label="Center Tile Shift X (px)" />
                    <VarField bind:value={() => getNum(k('NineCenterTileShiftY'), 0), (v) => setVal(k('NineCenterTileShiftY'), v)} bind:expression={() => getExpr(k('NineCenterTileShiftY')), (v) => setExpr(k('NineCenterTileShiftY'), v)} type="number" label="Center Tile Shift Y (px)" />
                </div>
            {/if}
        {/if}

        <div class="nine-slice-color">
            <div class="sub-label">Center Color</div>
            <ColorVarField
                bind:value={() => getColor(k('NineCenterColor'), '#FFFFFF00'), (v) => setVal(k('NineCenterColor'), v)}
                bind:expression={() => getExpr(k('NineCenterColor')), (v) => setExpr(k('NineCenterColor'), v)}
            />
        </div>

        <div class="nine-slice-images">
            {#each imageSlots as slot}
                <div class="nine-slice-slot">
                    <div class="sub-label">{slot.label}</div>
                    {#if getStr(k(slot.keySuffix))}
                        <button type="button" class="btn--image-background" onclickcapture={() => openImage(k(slot.keySuffix))}>
                            <img src={getStr(k(slot.keySuffix))} alt={slot.label} loading="lazy" class="btn--image" style="max-height: 70px;" />
                        </button>
                    {/if}
                    <Button onclickcapture={() => openImage(k(slot.keySuffix))} variant="raised" class="w-100">
                        <Label>{getStr(k(slot.keySuffix)) ? 'Change' : 'Set'} {slot.short}</Label>
                    </Button>
                </div>
            {/each}
        </div>
    {/if}
</div>

{#if !openImageUpload && currentDialog === 'appImageUpload'}
    <ImageUpload open={true} onclose={closeImageDialog} closeHandler={(e) => e.stopPropagation()} escapeKeyAction="" scrimClickAction="" imgObject={styling} imgProp={imgProp} canHaveURL={true} />
{/if}

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import ImageUpload from '$lib/store/ImageUpload.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { resolveField } from '$lib/store/store.svelte';

    type Prefix = 'bg' | 'rowBg' | 'objectBg' | 'addonBg' | 'backpackBg' | 'barBg' | 'barItemBg';

    let {
        styling,
        owner,
        prefix,
        openImageUpload = undefined
    }: {
        styling: Record<string, any>,
        owner: any,
        prefix: Prefix,
        openImageUpload?: (imgProp: string) => void
    } = $props();

    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let closeDialogTimer: ReturnType<typeof setTimeout> | null = null;

    const imageSlots = [
        { label: 'Top Left Image', short: 'Top Left', keySuffix: 'NineTopLeftImage' },
        { label: 'Top Image', short: 'Top', keySuffix: 'NineTopImage' },
        { label: 'Top Right Image', short: 'Top Right', keySuffix: 'NineTopRightImage' },
        { label: 'Left Image', short: 'Left', keySuffix: 'NineLeftImage' },
        { label: 'Center Image', short: 'Center', keySuffix: 'NineCenterImage' },
        { label: 'Right Image', short: 'Right', keySuffix: 'NineRightImage' },
        { label: 'Bottom Left Image', short: 'Bottom Left', keySuffix: 'NineBottomLeftImage' },
        { label: 'Bottom Image', short: 'Bottom', keySuffix: 'NineBottomImage' },
        { label: 'Bottom Right Image', short: 'Bottom Right', keySuffix: 'NineBottomRightImage' },
    ] as const;

    function k(suffix: string) {
        return `${prefix}${suffix}`;
    }

    function getBool(key: string) {
        return !!styling[key];
    }

    function getNum(key: string, fallback: number) {
        const v = styling[key];
        return typeof v === 'number' ? v : fallback;
    }

    function getColor(key: string, fallback: string) {
        const v = styling[key];
        return typeof v === 'string' && v !== '' ? v : fallback;
    }

    function getStr(key: string) {
        return String(resolveField(styling, key, styling[key] ?? '') ?? '');
    }

    function setVal(key: string, value: any) {
        styling[key] = value;
    }

    function getExpr(key: string) {
        return owner?.varExpressions?.[key] ?? '';
    }

    function setExpr(key: string, value: string) {
        if (!owner.varExpressions) owner.varExpressions = {};
        if (value) owner.varExpressions[key] = value;
        else delete owner.varExpressions[key];
        owner.varExpressions = { ...owner.varExpressions };
    }

    function openImage(key: string) {
        if (openImageUpload) {
            openImageUpload(key);
            return;
        }
        if (closeDialogTimer) {
            clearTimeout(closeDialogTimer);
            closeDialogTimer = null;
        }
        imgProp = key;
        currentDialog = 'appImageUpload';
    }

    function closeImageDialog() {
        if (closeDialogTimer) clearTimeout(closeDialogTimer);
        // Delay unmount one tick so the nested dialog close click can't "fall through" to the parent dialog.
        closeDialogTimer = setTimeout(() => {
            currentDialog = 'none';
            closeDialogTimer = null;
        }, 0);
    }

    function showField(key: string) {
        return getBool(key)
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, key));
    }
</script>

<style>
    .nine-slice-block {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid rgba(128, 128, 128, 0.35);
        text-align: left;
    }
    .nine-slice-help {
        font-size: 12px;
        color: var(--mdc-theme-text-secondary-on-background, #666);
        margin: 4px 2px 8px;
    }
    .nine-slice-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
    }
    .nine-slice-center-grid {
        margin-top: 8px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
    }
    .nine-slice-section-label {
        grid-column: 1 / -1;
        margin-top: 2px;
        margin-bottom: 0;
    }
    .nine-slice-color {
        margin-top: 4px;
        margin-bottom: 8px;
    }
    .nine-slice-images {
        margin-top: 8px;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
    }
    .nine-slice-slot {
        min-width: 0;
    }
    .sub-label {
        font-size: 11px;
        margin: 2px 2px 4px;
        opacity: 0.85;
    }
    @media (max-width: 768px) {
        .nine-slice-grid {
            grid-template-columns: 1fr;
        }
        .nine-slice-center-grid {
            grid-template-columns: 1fr;
        }
        .nine-slice-images {
            grid-template-columns: 1fr;
        }
    }
</style>

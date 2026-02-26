<div class="freeform-viewer" class:freeform-overlay={overlay} bind:clientWidth={actualWidth} bind:clientHeight={actualHeight}
     style="{overlay ? '' : `height: ${scaledHeight}px; position: relative;`}">
    {#each data.images as img, i (img.id)}
        {#if img.image}
            <img
                src={img.image}
                alt=""
                style={getImageStyle(img, i)}
                loading="lazy"
            />
        {/if}
    {/each}
</div>

<script lang="ts">
    import type { FreeFormElement, FreeFormImage } from '$lib/store/types';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';

    let { data, overlay = false }: { data: FreeFormElement; overlay?: boolean } = $props();

    let actualWidth = $state(0);
    let actualHeight = $state(0);

    let baseWidth = $derived(data.containerWidth && data.containerWidth > 0 ? data.containerWidth : (actualWidth || 0));
    let scaleFactor = $derived(baseWidth > 0 ? actualWidth / baseWidth : 1);
    let safeScaleFactor = $derived(Number.isFinite(scaleFactor) && scaleFactor > 0 ? scaleFactor : 1);
    let scaledHeight = $derived(data.containerHeight * safeScaleFactor);

    function getPositionMode(img: FreeFormImage): FreeFormMode {
        return img.positionMode ?? 'relative';
    }

    function getScaleMode(img: FreeFormImage): FreeFormMode {
        return img.scaleMode ?? 'relative';
    }

    function getRelativeHeightPx() {
        if (overlay && actualHeight > 0) return actualHeight;
        return data.containerHeight * safeScaleFactor;
    }

    function toDisplayValue(value: number, mode: FreeFormMode, relativeSizePx: number) {
        if (mode === 'relative') return (value / 100) * relativeSizePx;
        if (mode === 'fixed') return value * safeScaleFactor;
        return value;
    }

    function getImageStyle(img: FreeFormImage, i: number) {
        const posMode = getPositionMode(img);
        const sizeMode = getScaleMode(img);
        const widthPx = toDisplayValue(img.width, sizeMode, actualWidth);
        const heightPx = toDisplayValue(img.height, sizeMode, getRelativeHeightPx());
        const leftPx = toDisplayValue(img.x, posMode, actualWidth);
        const topPx = toDisplayValue(img.y, posMode, getRelativeHeightPx());
        return `position: absolute; left: ${leftPx}px; top: ${topPx}px; width: ${widthPx}px; height: ${heightPx}px; z-index: ${img.zIndex ?? i}; object-fit: contain; opacity: ${(img.opacity ?? 100) / 100};`;
    }
</script>

<style>
    .freeform-viewer {
        position: relative;
        width: 100%;
        overflow: hidden;
    }
    .freeform-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        pointer-events: none;
    }
</style>

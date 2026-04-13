<div
    class="freeform-viewer"
    class:freeform-overlay={overlay}
    bind:clientWidth={actualWidth}
    bind:clientHeight={actualHeight}
    style={overlay ? '' : `height: ${scaledHeight}px; position: relative;`}
>
    {#each sortedImages as img, i (img.id)}
        {#if img.image}
            <img
                use:stableImageSrc={img.image}
                alt=""
                style={getImageStyle(img, i)}
                loading="lazy"
            />
        {/if}
    {/each}
</div>

<script lang="ts">
    import { stableImageSrc } from '$lib/common/stableImage';
    import type { FreeFormElement, FreeFormImage, FreeFormLayout } from '$lib/store/types';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';

    let { data, overlay = false, windowWidth = 0 }: { data: FreeFormElement; overlay?: boolean; windowWidth?: number } = $props();

    let actualWidth = $state(0);
    let actualHeight = $state(0);

    let normalizedLayouts = $derived.by(() => normalizeLayouts(data));
    let layoutSelectionWidth = $derived.by(() => {
        const explicitWidth = Number(windowWidth);
        const measuredWidth = Number(actualWidth);
        const sourceWidth = Number.isFinite(explicitWidth) && explicitWidth > 0
            ? explicitWidth
            : (Number.isFinite(measuredWidth) && measuredWidth > 0 ? measuredWidth : 0);
        return Math.max(1, Math.floor(sourceWidth + 0.000001));
    });
    let activeLayout = $derived.by(() => pickLayoutForWidth(normalizedLayouts, layoutSelectionWidth));
    let baseWidth = $derived.by(() => {
        if (!activeLayout) return Math.max(actualWidth || 0, 1);
        if (isFinitePositive(activeLayout.containerWidth)) return Number(activeLayout.containerWidth);
        if (isFinitePositive(activeLayout.maxWidth)) return Number(activeLayout.maxWidth);
        return Math.max(actualWidth || 0, 1);
    });
    let scaleFactor = $derived.by(() => baseWidth > 0 ? actualWidth / baseWidth : 1);
    let safeScaleFactor = $derived.by(() => Number.isFinite(scaleFactor) && scaleFactor > 0 ? scaleFactor : 1);
    let layoutHeight = $derived.by(() => {
        const n = Number(activeLayout?.containerHeight ?? 0);
        return Number.isFinite(n) && n > 0 ? n : 0;
    });
    let scaledHeight = $derived.by(() => layoutHeight * safeScaleFactor);
    let sortedImages = $derived.by(() => {
        const images = activeLayout?.images ?? [];
        return [...images].sort((a, b) => {
            const zA = a.zIndex ?? 0;
            const zB = b.zIndex ?? 0;
            if (zA !== zB) return zA - zB;
            return a.id.localeCompare(b.id);
        });
    });

    function isFinitePositive(value: unknown) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0;
    }

    function cloneImage(img: FreeFormImage): FreeFormImage {
        const cloned: any = {
            id: img.id,
            image: img.image ?? '',
            x: Number(img.x ?? 10),
            y: Number(img.y ?? 10),
            width: Number(img.width ?? 20),
            height: Number(img.height ?? 20),
            positionMode: img.positionMode,
            scaleMode: img.scaleMode,
            fitImage: !!img.fitImage,
            zIndex: Number(img.zIndex ?? 0),
            opacity: Number(img.opacity ?? 100)
        };
        cloned.imageSamplingNearest = !!(img as any).imageSamplingNearest;
        return cloned as FreeFormImage;
    }

    function normalizeLayouts(element: FreeFormElement): FreeFormLayout[] {
        const legacyImages = Array.isArray(element.images) ? element.images.map(cloneImage) : [];
        const legacyLayout: FreeFormLayout = {
            id: `${element.id}_layout_default`,
            images: legacyImages,
            containerHeight: isFinitePositive(element.containerHeight) ? Number(element.containerHeight) : 400,
            containerWidth: isFinitePositive(element.containerWidth) ? Number(element.containerWidth) : undefined
        };
        const sourceLayouts = Array.isArray(element.layouts) && element.layouts.length > 0
            ? element.layouts
            : [legacyLayout];

        const normalized = sourceLayouts.map((layout, index) => ({
            id: layout?.id || `${element.id}_layout_${index}`,
            maxWidth: isFinitePositive(layout?.maxWidth) ? Number(layout?.maxWidth) : undefined,
            images: Array.isArray(layout?.images) ? layout.images.map(cloneImage) : [],
            containerHeight: isFinitePositive(layout?.containerHeight) ? Number(layout.containerHeight) : 400,
            containerWidth: isFinitePositive(layout?.containerWidth) ? Number(layout.containerWidth) : undefined
        }));

        if (!normalized.some((layout) => !isFinitePositive(layout.maxWidth))) {
            normalized.unshift(legacyLayout);
        }

        const defaults = normalized.filter((layout) => !isFinitePositive(layout.maxWidth));
        const defaultLayout = defaults[0] ?? legacyLayout;
        const custom = normalized
            .filter((layout) => layout !== defaultLayout)
            .sort((a, b) => Number(a.maxWidth) - Number(b.maxWidth));

        return [defaultLayout, ...custom];
    }

    function pickLayoutForWidth(layouts: FreeFormLayout[], viewportWidth: number): FreeFormLayout | null {
        if (!layouts.length) return null;
        const widthPx = Math.max(1, Math.floor((Number(viewportWidth) || 0) + 0.000001));
        const custom = layouts.filter((layout) => isFinitePositive(layout.maxWidth));
        for (const layout of custom) {
            const maxWidthPx = Math.max(1, Math.floor((Number(layout.maxWidth) || 0) + 0.000001));
            if (widthPx <= maxWidthPx) return layout;
        }
        const defaultLayout = layouts.find((layout) => !isFinitePositive(layout.maxWidth));
        return defaultLayout ?? custom[custom.length - 1] ?? layouts[0];
    }

    function getPositionMode(img: FreeFormImage): FreeFormMode {
        return img.positionMode ?? 'relative';
    }

    function getScaleMode(img: FreeFormImage): FreeFormMode {
        return img.scaleMode ?? 'relative';
    }

    function getRelativeHeightPx() {
        if (overlay && actualHeight > 0) return actualHeight;
        return layoutHeight * safeScaleFactor;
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
        const samplingStyle = (img as any).imageSamplingNearest ? ' image-rendering: crisp-edges; image-rendering: pixelated;' : '';
        return `position: absolute; left: ${leftPx}px; top: ${topPx}px; width: ${widthPx}px; height: ${heightPx}px; z-index: ${img.zIndex ?? i}; object-fit: ${(img.fitImage ?? false) ? 'fill' : 'contain'}; opacity: ${(img.opacity ?? 100) / 100};${samplingStyle}`;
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

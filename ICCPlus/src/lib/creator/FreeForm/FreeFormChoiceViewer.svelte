<div
    class="freeform-choice-viewer"
    bind:clientWidth={actualWidth}
    style={`height: ${scaledHeight}px; position: relative;`}
>
    <div class="freeform-choice-stage" style={getStageStyle()}>
        {#each sortedPlacements as placement, i (placement.id)}
            {@const choice = getChoiceById(placement.choiceId)}
            {#if choice}
                {@const metrics = getPlacementMetrics(placement)}
                <div class="freeform-choice-placement" style={getPlacementStyle(metrics, placement, i)}>
                    <div class="freeform-choice-placement-inner" style={getPlacementInnerStyle(metrics)}>
                        <AppObject
                            row={row}
                            choice={choice}
                            index={getChoiceRenderIndex(choice, i)}
                            windowWidth={windowWidth}
                            bCreatorMode={false}
                            viewerMode={true}
                            preloadImages={preloadImages}
                            isBackpack={isBackpack}
                            mainDiv={mainDiv}
                            forceObjectWidthClass="col-12"
                        />
                    </div>
                </div>
            {/if}
        {/each}
    </div>
</div>

<script lang="ts">
    import AppObject from '../AppObject.svelte';
    import type { Choice, FreeFormChoiceElement, FreeFormChoiceLayout, FreeFormChoicePlacement, Row } from '$lib/store/types';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';
    type PlacementMetrics = {
        leftBase: number;
        topBase: number;
        widthRaw: number;
        heightRaw: number;
        localScale: number;
    };

    let {
        data,
        row,
        windowWidth,
        preloadImages = false,
        isBackpack = false,
        mainDiv
    }: {
        data: FreeFormChoiceElement;
        row: Row;
        windowWidth: number;
        preloadImages?: boolean;
        isBackpack?: boolean;
        mainDiv?: HTMLDivElement;
    } = $props();

    let actualWidth = $state(0);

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
    let designWidth = $derived.by(() => {
        if (!activeLayout) return Math.max(actualWidth || 1, 1);
        if (isFinitePositive(activeLayout.containerWidth)) return Number(activeLayout.containerWidth);
        if (isFinitePositive(activeLayout.maxWidth)) return Number(activeLayout.maxWidth);
        return Math.max(actualWidth || 1, 1);
    });
    let scaleFactor = $derived.by(() => {
        if (!isFinitePositive(designWidth)) return 1;
        const factor = (actualWidth || designWidth) / designWidth;
        return Number.isFinite(factor) && factor > 0 ? factor : 1;
    });
    let safeScaleFactor = $derived.by(() => Number.isFinite(scaleFactor) && scaleFactor > 0 ? scaleFactor : 1);
    let layoutHeight = $derived.by(() => {
        const n = Number(activeLayout?.containerHeight ?? 0);
        return Number.isFinite(n) && n > 0 ? n : 0;
    });
    let scaledHeight = $derived.by(() => {
        return Math.max(0, layoutHeight * safeScaleFactor);
    });
    let normalChoices = $derived((row.objects ?? []).filter((choice) => !choice.isFreeFormChoice));
    let sortedPlacements = $derived.by(() => {
        const choices = activeLayout?.choices ?? [];
        return [...choices].sort((a, b) => {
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

    function clonePlacement(placement: FreeFormChoicePlacement): FreeFormChoicePlacement {
        return {
            id: placement.id,
            choiceId: placement.choiceId ?? '',
            x: Number(placement.x ?? 0),
            y: Number(placement.y ?? 0),
            width: Number(placement.width ?? 80),
            height: Number(placement.height ?? 30),
            scale: isFinitePositive(placement.scale) ? Number(placement.scale) : 1,
            ignoreInteractions: !!placement.ignoreInteractions,
            positionMode: placement.positionMode,
            scaleMode: placement.scaleMode,
            zIndex: Number(placement.zIndex ?? 0)
        };
    }

    function normalizeLayouts(element: FreeFormChoiceElement): FreeFormChoiceLayout[] {
        const legacyChoices = Array.isArray(element.choices) ? element.choices.map(clonePlacement) : [];
        const legacyLayout: FreeFormChoiceLayout = {
            id: `${element.id}_layout_default`,
            choices: legacyChoices,
            containerHeight: isFinitePositive(element.containerHeight) ? Number(element.containerHeight) : 400,
            containerWidth: isFinitePositive(element.containerWidth) ? Number(element.containerWidth) : undefined
        };
        const sourceLayouts = Array.isArray(element.layouts) && element.layouts.length > 0
            ? element.layouts
            : [legacyLayout];

        const normalized = sourceLayouts.map((layout, index) => ({
            id: layout?.id || `${element.id}_layout_${index}`,
            maxWidth: isFinitePositive(layout?.maxWidth) ? Number(layout?.maxWidth) : undefined,
            choices: Array.isArray(layout?.choices) ? layout.choices.map(clonePlacement) : [],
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

    function pickLayoutForWidth(layouts: FreeFormChoiceLayout[], viewportWidth: number): FreeFormChoiceLayout | null {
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

    function getChoiceById(id: string): Choice | undefined {
        return normalChoices.find((choice) => choice.id === id);
    }

    function getChoiceRenderIndex(choice: Choice, fallback: number) {
        const idx = (row.objects ?? []).findIndex((obj) => obj.id === choice.id);
        if (idx >= 0) return idx;
        return choice.index ?? fallback;
    }

    function getPositionMode(placement: FreeFormChoicePlacement): FreeFormMode {
        return placement.positionMode ?? 'relative';
    }

    function getScaleMode(placement: FreeFormChoicePlacement): FreeFormMode {
        return placement.scaleMode ?? 'relative';
    }

    function toBaseValue(value: number, mode: FreeFormMode, relativeSizePx: number) {
        if (mode === 'relative') return (value / 100) * relativeSizePx;
        return value;
    }

    function getPlacementMetrics(placement: FreeFormChoicePlacement): PlacementMetrics {
        const positionMode = getPositionMode(placement);
        const scaleMode = getScaleMode(placement);
        const localScale = isFinitePositive(placement.scale) ? Number(placement.scale) : 1;
        return {
            widthRaw: toBaseValue(placement.width, scaleMode, designWidth),
            heightRaw: toBaseValue(placement.height, scaleMode, layoutHeight),
            leftBase: toBaseValue(placement.x, positionMode, designWidth),
            topBase: toBaseValue(placement.y, positionMode, layoutHeight),
            localScale
        };
    }

    function getPlacementStyle(metrics: PlacementMetrics, placement: FreeFormChoicePlacement, index: number) {
        return [
            'position: absolute;',
            `left: ${metrics.leftBase}px;`,
            `top: ${metrics.topBase}px;`,
            `width: ${metrics.widthRaw * metrics.localScale}px;`,
            `height: ${metrics.heightRaw * metrics.localScale}px;`,
            `z-index: ${placement.zIndex ?? index};`,
            `pointer-events: ${placement.ignoreInteractions ? 'none' : 'auto'};`,
            'overflow: visible;'
        ].join(' ');
    }

    function getStageStyle() {
        const w = Math.max(1, Number(designWidth || 1));
        const h = Math.max(1, Number(layoutHeight || 1));
        return [
            'position: absolute;',
            'left: 0;',
            'top: 0;',
            `width: ${w}px;`,
            `height: ${h}px;`,
            `transform: scale(${safeScaleFactor});`,
            'transform-origin: top left;',
            'will-change: transform;'
        ].join(' ');
    }

    function getPlacementInnerStyle(metrics: PlacementMetrics) {
        const invScalePct = metrics.localScale > 0 ? (100 / metrics.localScale) : 100;
        return [
            `width: ${invScalePct}%;`,
            `height: ${invScalePct}%;`,
            `transform: scale(${metrics.localScale});`,
            'transform-origin: top left;',
            'will-change: transform;'
        ].join(' ');
    }
</script>

<style>
    .freeform-choice-viewer {
        position: relative;
        width: 100%;
        overflow: visible;
    }
    .freeform-choice-stage {
        position: absolute;
        left: 0;
        top: 0;
    }
    .freeform-choice-placement {
        position: absolute;
        overflow: visible;
    }
    .freeform-choice-placement-inner {
        overflow: visible;
    }
</style>

<div class="pointbar-point-item" style="{pointBarText} {barItemStyle}">
    <span class="d-flex text-prewrap align-items-center" style={pointPrivateTextStyle}>
        {#if point.iconIsOn}
            {#if point.negativeIconIsOn && point.startingSum < 0}
                {#if !point.negativeImageOnSide && !point.negativeImageSidePlacement}
                    {@html renderIcon(point, true)}
                {/if}
            {:else}
                {#if !point.imageOnSide && !point.imageSidePlacement}
                    {@html renderIcon(point, false)}
                {/if}
            {/if}
        {/if}
        {#if barPointIcon && barPointIconPos === 'before' && !barPointIconInPointBox}
            <img src={barPointIcon} style="width: {barPointIconW}px; height: {barPointIconH}px;" alt="" class="mx-1" />
        {/if}
        {point.beforeText}
        {#if point.iconIsOn}
            {#if point.negativeIconIsOn && point.startingSum < 0}
                {#if point.negativeImageOnSide && !point.negativeImageSidePlacement}
                    {@html renderIcon(point, true)}
                {/if}
            {:else}
                {#if point.imageOnSide && !point.imageSidePlacement}
                    {@html renderIcon(point, false)}
                {/if}
            {/if}
        {/if}
        <span translate="no" style="{pointSumText} {pointContainerStyle}">
            {#if barPointIcon && barPointIconPos === 'before' && barPointIconInPointBox}
                <img src={barPointIcon} style="width: {barPointIconW}px; height: {barPointIconH}px;" alt="" class="mx-1" />
            {/if}
            {point.startingSum % 1 === 0 ? point.startingSum : parseFloat(point.startingSum.toFixed(typeof point.decimalPlaces !== 'undefined' ? point.decimalPlaces : 2))}
            {#if barPointIcon && barPointIconPos === 'after' && barPointIconInPointBox}
                <img src={barPointIcon} style="width: {barPointIconW}px; height: {barPointIconH}px;" alt="" class="mx-1" />
            {/if}
        </span>
        {#if point.iconIsOn}
            {#if point.negativeIconIsOn && point.startingSum < 0}
                {#if !point.negativeImageOnSide && point.negativeImageSidePlacement}
                    {@html renderIcon(point, true)}
                {/if}
            {:else}
                {#if !point.imageOnSide && point.imageSidePlacement}
                    {@html renderIcon(point, false)}
                {/if}
            {/if}
        {/if}
        {point.afterText}
        {#if barPointIcon && barPointIconPos === 'after' && !barPointIconInPointBox}
            <img src={barPointIcon} style="width: {barPointIconW}px; height: {barPointIconH}px;" alt="" class="mx-1" />
        {/if}
        {#if point.iconIsOn}
            {#if point.negativeIconIsOn && point.startingSum < 0}
                {#if point.negativeImageOnSide && point.negativeImageSidePlacement}
                    {@html renderIcon(point, true)}
                {/if}
            {:else}
                {#if point.imageOnSide && point.imageSidePlacement}
                    {@html renderIcon(point, false)}
                {/if}
            {/if}
        {/if}
    </span>
</div>

<script lang="ts">
    import { app as appRaw, hexToRgba, getExpressionProxy } from "$lib/store/store.svelte";
    import { buildNineSliceBackgroundStyle } from "$lib/store/nineSliceBackground";
    import type { PointType } from "$lib/store/types";

    let { point: pointRaw, barViewportScaleFactor = 1 }: { point: PointType; barViewportScaleFactor?: number } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let point = $derived(getExpressionProxy(pointRaw));

    let pointBarText = $derived.by(() => {
        let s = `color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: ${app.styling.barTextSize}px;`;
        if (app.styling.barTextAdvancedStylingIsOn) {
            if (app.styling.barTextOutlineIsOn) {
                const w = Number(app.styling.barTextOutlineWidth ?? 1);
                if (Number.isFinite(w) && w > 0) {
                    s += ` -webkit-text-stroke: ${w}px ${hexToRgba(app.styling.barTextOutlineColor)}; paint-order: stroke fill;`;
                }
            }
            if (app.styling.barTextShadowIsOn) {
                const x = Number(app.styling.barTextShadowX ?? 1);
                const y = Number(app.styling.barTextShadowY ?? 1);
                const b = Number(app.styling.barTextShadowBlur ?? 2);
                s += ` text-shadow: ${Number.isFinite(x) ? x : 0}px ${Number.isFinite(y) ? y : 0}px ${Number.isFinite(b) ? Math.max(0, b) : 0}px ${hexToRgba(app.styling.barTextShadowColor)};`;
            }
        }
        return s;
    });
    let pointPrivateTextStyle = $derived.by(() => {
        if (!point.pointPrivateColorIsOn) return '';

        let s = `color: ${hexToRgba(getPointPrivateColor(point))};`;
        s += buildPointPrivateTextEffects(point);
        return s;
    });
    let pointSumText = $derived.by(() => {
        if (point.pointPrivateColorIsOn) {
            let s = `color: ${hexToRgba(getPointPrivateColor(point))};`;
            s += buildPointPrivateTextEffects(point);
            return s;
        }
        if (point.startingSum >= 0) {
            if (typeof app.styling.barPointPos !== 'undefined') return `color: ${hexToRgba(app.styling.barPointPos)};`;
        } else if (typeof app.styling.barPointNeg !== 'undefined') return `color: ${hexToRgba(app.styling.barPointNeg)};`;

        return '';
    });
    let pointContainerStyle = $derived.by(() => {
        let s = '';
        if (app.styling.barPointContainerBgColor) s += `background-color: ${app.styling.barPointContainerBgColor};`;
        if (app.styling.barPointContainerBorderColor) s += `border: ${app.styling.barPointContainerBorderWidth ?? 1}px solid ${app.styling.barPointContainerBorderColor};`;
        if (app.styling.barPointContainerPadding) s += `padding: ${app.styling.barPointContainerPadding}px;`;
        if (app.styling.barPointContainerBorderRadius) s += `border-radius: ${app.styling.barPointContainerBorderRadius}px;`;
        if (app.styling.barPointIconInPointBoxIsOn) s += 'display: inline-flex; align-items: center; white-space: nowrap;';
        return s;
    });
    let barItemStyle = $derived.by(() => {
        let s = '';
        const barItemNineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'barItemBg', { scaleBase: '100vw' });
        if (barItemNineSliceBg) {
            s += barItemNineSliceBg;
        } else {
            if (app.styling.barItemBgColor) s += `background-color: ${app.styling.barItemBgColor};`;
            if (app.styling.barItemBgImage) s += `background-image: url('${app.styling.barItemBgImage}'); background-size: cover;`;
        }
        if (app.styling.barItemBorderColor) s += `border: ${app.styling.barItemBorderWidth ?? 1}px ${app.styling.barItemBorderStyle ?? 'solid'} ${app.styling.barItemBorderColor};`;
        if (app.styling.barItemBorderRadius) s += `border-radius: ${app.styling.barItemBorderRadius}px;`;
        if (app.styling.barItemPadding) s += `padding: ${app.styling.barItemPadding}px;`;
        if (app.styling.barItemMargin) s += `margin: ${app.styling.barItemMargin}px;`;
        if (app.styling.barItemMinWidth) s += `min-width: ${app.styling.barItemMinWidth}px;`;
        return s;
    });
    let barPointIconScaleFactor = $derived.by(() => {
        if (!app.styling.barScaleWithViewport) return 1;
        if (app.styling.barContentViewScaleWithViewport) return 1;
        if (!point.barPointIconScaleWithViewport) return 1;
        const factor = Number(barViewportScaleFactor ?? 1);
        return Number.isFinite(factor) && factor > 0 ? factor : 1;
    });
    let barPointIconInPointBox = $derived(Boolean(app.styling.barPointIconInPointBoxIsOn));
    let barPointIcon = $derived((point.barPointIconImage || app.styling.barPointIconImage) || '');
    let barPointIconPos = $derived((point.barPointIconPosition || app.styling.barPointIconPosition) || 'before');
    let barPointIconW = $derived.by(() => {
        const base = Number((typeof point.barPointIconWidth !== 'undefined' ? point.barPointIconWidth : app.styling.barPointIconWidth) ?? 16);
        const safe = Number.isFinite(base) ? base : 16;
        return safe * barPointIconScaleFactor;
    });
    let barPointIconH = $derived.by(() => {
        const base = Number((typeof point.barPointIconHeight !== 'undefined' ? point.barPointIconHeight : app.styling.barPointIconHeight) ?? 16);
        const safe = Number.isFinite(base) ? base : 16;
        return safe * barPointIconScaleFactor;
    });

    function getPointPrivateColor(point: PointType) {
        if (point.startingSum >= 0) return point.privateColor || '#000000FF';
        return point.privateNegativeColor || point.privateColor || '#000000FF';
    }

    function buildPointPrivateTextEffects(point: PointType) {
        let s = '';
        const size = Number(point.pointPrivateTextSize);
        if (Number.isFinite(size) && size > 0) s += `font-size: ${size}px;`;

        if (point.pointPrivateTextOutlineIsOn) {
            const width = Number(point.pointPrivateTextOutlineWidth ?? 1);
            if (Number.isFinite(width) && width > 0) {
                s += ` -webkit-text-stroke: ${width}px ${hexToRgba(point.pointPrivateTextOutlineColor || '#000000FF')}; paint-order: stroke fill;`;
            }
        }

        if (point.pointPrivateTextShadowIsOn) {
            const x = Number(point.pointPrivateTextShadowX ?? 1);
            const y = Number(point.pointPrivateTextShadowY ?? 1);
            const blur = Number(point.pointPrivateTextShadowBlur ?? 2);
            s += ` text-shadow: ${Number.isFinite(x) ? x : 0}px ${Number.isFinite(y) ? y : 0}px ${Number.isFinite(blur) ? Math.max(0, blur) : 0}px ${hexToRgba(point.pointPrivateTextShadowColor || '#00000080')};`;
        }

        return s;
    }

    function renderIcon(point: PointType, isNegative: boolean) {
        const image = isNegative ? point.negativeImage : point.image;
        const width = (isNegative ? point.negativeIconWidth : point.iconWidth) ?? 16;
        const height = (isNegative ? point.negativeIconHeight : point.iconHeight) ?? 16;
        return image ? `<img src="${image}" class="mx-1" style="width: ${width}px; height: ${height}px;" alt="">` : '';
    }

</script>

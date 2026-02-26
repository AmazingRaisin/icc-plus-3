<div style="{pointBarText} {barItemStyle}">
    <span class="d-flex text-prewrap align-items-center" style="{point.pointPrivateColorIsOn ? `color: ${point.startingSum >= 0 ? hexToRgba(point.privateColor) : hexToRgba(point.privateNegativeColor)}` : ''}">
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
        {#if barPointIcon && barPointIconPos === 'before'}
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
        <span translate="no" style="{pointSumText} {pointContainerStyle}">{point.startingSum % 1 === 0 ? point.startingSum : parseFloat(point.startingSum.toFixed(typeof point.decimalPlaces !== 'undefined' ? point.decimalPlaces : 2))}</span>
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
        {#if barPointIcon && barPointIconPos === 'after'}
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

    let { point: pointRaw }: { point: PointType } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let point = $derived(getExpressionProxy(pointRaw));

    let pointBarText = $derived(`color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: ${app.styling.barTextSize}px;`);
    let pointSumText = $derived.by(() => {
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
    let barPointIcon = $derived(app.styling.barPointIconImage || '');
    let barPointIconPos = $derived(app.styling.barPointIconPosition || 'before');
    let barPointIconW = $derived(app.styling.barPointIconWidth ?? 16);
    let barPointIconH = $derived(app.styling.barPointIconHeight ?? 16);

    function renderIcon(point: PointType, isNegative: boolean) {
        const image = isNegative ? point.negativeImage : point.image;
        const width = (isNegative ? point.negativeIconWidth : point.iconWidth) ?? 16;
        const height = (isNegative ? point.negativeIconHeight : point.iconHeight) ?? 16;
        return image ? `<img src="${image}" class="mx-1" style="width: ${width}px; height: ${height}px;" alt="">` : '';
    }

</script>

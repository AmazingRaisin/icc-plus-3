<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class={addonWidthClass()} style="{addonContainerStyle}{addonBottomOverlapStyle}">
<div class="text-center addon{addon.id ? ` addon-${addon.id}` : ''} w-100{addonBackgroundLayer ? ' addon-has-bg-layer' : ''}" data-addon-index={typeof index === 'number' ? index : undefined} bind:this={addonElement} bind:clientWidth={addonClientWidth} bind:clientHeight={addonClientHeight} style="{addonBackground}{addonLayerBorderInsetStyle}{shouldFillHeight ? 'height: 100%;' : ''}{addonFastTapTouchActionStyle}" onclickcapture={addon.isSelectable ? handleAddonClick : undefined} onpointerdown={addon.isSelectable ? handleAddonPointerDown : undefined} onpointermove={addon.isSelectable ? handleAddonPointerMove : undefined} onpointerup={addon.isSelectable ? handleAddonPointerUp : undefined} onpointercancel={addon.isSelectable ? handleAddonPointerCancel : undefined} onlostpointercapture={addon.isSelectable ? handleAddonPointerCancel : undefined}>
    {#if addonBorderOverlayLayer}
        <div style={addonBorderOverlayLayer}></div>
    {/if}
    <div class="w-100" style="{addonFilter}{shouldFillHeight ? 'height: 100%;' : ''}">
    {#if addonBackgroundLayer}
        <div class="addon-bg-layer" style={addonBackgroundLayer}></div>
    {/if}
    {#if addonBackgroundOverlayLayer}
        <div style={addonBackgroundOverlayLayer}></div>
    {/if}
    <div class="w-100" style="{addonBackdropFilter}{shouldFillHeight ? 'height: 100%;' : ''}">
    {#if addon.template === 1 || addon.template === 4 || addon.template === 5}
        <div>
            {#if addon.template === 1 && addon.image && !row.addonImageRemoved}
                <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                    {#if addon.imageSourceTooltip}
                        <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {:else}
                        <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {/if}
                    {#if addonImageOverlayStyle}
                        <div style={addonImageOverlayStyle}></div>
                    {/if}
                    {#if addonImageSharedOverlayStyle}
                        <div style={addonImageSharedOverlayStyle}></div>
                    {/if}
                </div>
            {/if}
                {#if addon.title !== '' && !row.addonTitleRemoved}
                    {#key addonTitleKey}
                    <LayeredRichText
                        tag="h3"
                        className="m-0"
                        dualLayer={addonTitleDualLayer}
                        style={addonTitle}
                        fillStyle={addonTitle}
                        outlineStyle={addonTitleOutline}
                        html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                    />
                    {/key}
                {/if}
            {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
            {/if}
            {#if !row.objectScoreRemoved}
                {#if choice.showScoreInAddon && isFirst}
                    {#each choice.scores as score}
                        <ObjectScore score={score} row={row} choice={choice} />
                    {/each}
                {/if}
                {#if addon.scores}
                    {#each addon.scores as score}
                        <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                    {/each}
                {/if}
            {/if}
            {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
            {/if}
            {#if !row.objectRequirementRemoved}
                {#if choice.showReqInAddon && isFirst}
                    {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                            <div class="col req text-prewrap" style={scoreText}>
                                {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                            </div>
                    {/each}
                    {#each choice.requireds as required}
                        <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                    {/each}
                {/if}
                {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                        <div class="col req text-prewrap" style={scoreText}>
                            {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                        </div>
                {/each}
                {#each addon.requireds as required}
                    <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                {/each}
            {/if}
            {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
            {/if}
            {#if addon.template === 5 && addon.image && !row.addonImageRemoved}
                <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                    {#if addon.imageSourceTooltip}
                        <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {:else}
                        <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {/if}
                    {#if addonImageOverlayStyle}
                        <div style={addonImageOverlayStyle}></div>
                    {/if}
                    {#if addonImageSharedOverlayStyle}
                        <div style={addonImageSharedOverlayStyle}></div>
                    {/if}
                </div>
            {/if}
                {#if addon.text !== '' && !row.addonTextRemoved}
                    {#key addonTextKey}
                    <LayeredRichText
                        tag="p"
                        className="mb-0"
                        dualLayer={addonTextDualLayer}
                        style={addonText}
                        fillStyle={addonText}
                        outlineStyle={addonTextOutline}
                        html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                    />
                    {/key}
                {/if}
            {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
            {/if}
            {#if addon.template === 4 && addon.image && !row.addonImageRemoved}
                <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                    {#if addon.imageSourceTooltip}
                        <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {:else}
                        <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                    {/if}
                    {#if addonImageOverlayStyle}
                        <div style={addonImageOverlayStyle}></div>
                    {/if}
                    {#if addonImageSharedOverlayStyle}
                        <div style={addonImageSharedOverlayStyle}></div>
                    {/if}
                </div>
            {/if}
            {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
            {/if}
        </div>
    {:else}
        <div class="row m-0 p-0 w-100">
            {#if addon.template === 2 || addon.template === 7 || addon.template === 9}
                <div class="col p-0 text-center d-flex flex-column" style="max-width: {addonImageBoxWidth}%; justify-content: {addon.template === 9 ? 'flex-end' : addon.template === 7 ? 'center' : 'flex-start'};">
                    {#if addon.image && !row.addonImageRemoved}
                        <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                            {#if addon.imageSourceTooltip}
                                <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                            {#if addonImageOverlayStyle}
                                <div style={addonImageOverlayStyle}></div>
                            {/if}
                            {#if addonImageSharedOverlayStyle}
                                <div style={addonImageSharedOverlayStyle}></div>
                            {/if}
                        </div>
                    {/if}
                </div>
                    <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                        {#if addon.title !== '' && !row.addonTitleRemoved}
                        {#key addonTitleKey}
                            <LayeredRichText
                                tag="h2"
                                className="mb-0"
                                dualLayer={addonTitleDualLayer}
                                style={addonTitle}
                                fillStyle={addonTitle}
                                outlineStyle={addonTitleOutline}
                                html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                            />
                        {/key}
                        {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                    {#if !row.objectScoreRemoved}
                        {#if choice.showScoreInAddon && isFirst}
                            {#each choice.scores as score}
                                <ObjectScore score={score} row={row} choice={choice} />
                            {/each}
                        {/if}
                        {#if addon.scores}
                            {#each addon.scores as score}
                                <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                            {/each}
                        {/if}
                    {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                    {#if !row.objectRequirementRemoved}
                        {#if choice.showReqInAddon && isFirst}
                            {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                                    <div class="col req text-prewrap" style={scoreText}>
                                        {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                                    </div>
                            {/each}
                        {#each choice.requireds as required}
                            <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                        {/each}
                    {/if}
                    {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                            <div class="col req text-prewrap" style={scoreText}>
                                {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                            </div>
                    {/each}
                    {#each addon.requireds as required}
                        <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                    {/each}
                {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                        {#if addon.text !== '' && !row.addonTextRemoved}
                            {#key addonTextKey}
                            <LayeredRichText
                                tag="p"
                                className="mb-0"
                                dualLayer={addonTextDualLayer}
                                style={addonText}
                                fillStyle={addonText}
                                outlineStyle={addonTextOutline}
                                html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                            />
                            {/key}
                        {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                </div>
            {:else if addon.template === 3 || addon.template === 6 || addon.template === 8}
                    <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                        {#if addon.title !== '' && !row.addonTitleRemoved}
                        {#key addonTitleKey}
                            <LayeredRichText
                                tag="h2"
                                className="mb-0"
                                dualLayer={addonTitleDualLayer}
                                style={addonTitle}
                                fillStyle={addonTitle}
                                outlineStyle={addonTitleOutline}
                                html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                            />
                        {/key}
                        {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                    {#if !row.objectScoreRemoved}
                        {#if choice.showScoreInAddon && isFirst}
                            {#each choice.scores as score}
                                <ObjectScore score={score} row={row} choice={choice} />
                            {/each}
                        {/if}
                        {#if addon.scores}
                            {#each addon.scores as score}
                                <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                            {/each}
                        {/if}
                    {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                    {#if !row.objectRequirementRemoved}
                        {#if choice.showReqInAddon && isFirst}
                            {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                                    <div class="col req text-prewrap" style={scoreText}>
                                        {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                                    </div>
                            {/each}
                        {#each choice.requireds as required}
                            <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                        {/each}
                    {/if}
                    {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                            <div class="col req text-prewrap" style={scoreText}>
                                {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                            </div>
                    {/each}
                    {#each addon.requireds as required}
                        <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                    {/each}
                {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                        {#if addon.text !== '' && !row.addonTextRemoved}
                            {#key addonTextKey}
                            <LayeredRichText
                                tag="p"
                                className="mb-0"
                                dualLayer={addonTextDualLayer}
                                style={addonText}
                                fillStyle={addonText}
                                outlineStyle={addonTextOutline}
                                html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                            />
                            {/key}
                        {/if}
                    {#if addon.isSelectableMultiple && multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                        <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                    {/if}
                </div>
                <div class="col p-0 text-center d-flex flex-column" style="max-width: {addonImageBoxWidth}%; justify-content: {addon.template === 8 ? 'flex-end' : addon.template === 6 ? 'center' : 'flex-start'};">
                    {#if addon.image && !row.addonImageRemoved}
                        <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                            {#if addon.imageSourceTooltip}
                                <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                            {#if addonImageOverlayStyle}
                                <div style={addonImageOverlayStyle}></div>
                            {/if}
                            {#if addonImageSharedOverlayStyle}
                                <div style={addonImageSharedOverlayStyle}></div>
                            {/if}
                        </div>
                    {/if}
                </div>
            {/if}
        </div>
    {/if}
    </div>
    </div>
</div>
</div>

<script lang="ts">
    import { stableImageSrc } from '$lib/common/stableImage';
    import DOMPurify from 'dompurify';
    import LayeredRichText from '$lib/common/LayeredRichText.svelte';
    import ObjectRequired from './ObjectRequired.svelte';
    import { app as appRaw, checkRequirements, checkAllScriptRequirements, getStyling, replaceText, sanitizeArg, hexToRgba, snackbarVariables, winWidth, objectWidthToNum, selectedOneMore, selectedOneLess, choiceMap, closestByClassPrefix, deselectObject, selectObject, checkScriptRequirement, resolveField, getExpressionProxy, buildGradientBackground, buildBorderCss, buildTextAdvancedStyles, buildTextAdvancedOutlineStyles, shouldUseDualLayerText, getResolvedStyling, toBackgroundFillCss, buildColorOrGradientTextCss, viewerSettings, getImageSamplingNearestForField, resolveDynamicTextScale } from '$lib/store/store.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { buildVignetteInsetShadow, buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import { perfMeasure } from '$lib/store/perfMetrics';
    import { buildInverseFilterDeclaration } from '$lib/viewer/filterBypass';
    import type { Choice, Row, Addon, BgStyles, Filters, SelectableAddon, ChoiceOptions } from '$lib/store/types';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';
    import ObjectScore from './ObjectScore.svelte';
    import ObjectMultiChoice from './ObjectMultiChoice.svelte';

    let { addon: addonRaw, row: rowRaw, choice: choiceRaw, isEnabled, windowWidth = 0, preloadImages = false, index, isFirst, isBackpack = false, fillContainerHeight = false, fillSelectableSpace = false, choiceClientWidth = 0, choiceClientHeight = 0, mainDiv, useChoiceLayerFilterMode = false, useChoiceLayerFilterClipping = false }: { addon: Addon | SelectableAddon; row: Row; choice: Choice; isEnabled?: boolean, windowWidth?: number, preloadImages?: boolean, index?: number, isFirst?: boolean, isBackpack?: boolean; fillContainerHeight?: boolean; fillSelectableSpace?: boolean; choiceClientWidth?: number; choiceClientHeight?: number; mainDiv?: HTMLDivElement; useChoiceLayerFilterMode?: boolean; useChoiceLayerFilterClipping?: boolean } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    let choice = $derived(getExpressionProxy(choiceRaw));
    let addon = $derived(getExpressionProxy(addonRaw));
    type FastTapGestureState = {
        pointerId: number;
        startX: number;
        startY: number;
        startScrollTop: number;
        startScrollLeft: number;
        startedAt: number;
    };
    const fastTapMoveThresholdPx = 10;
    const fastTapDurationThresholdMs = 650;
    const fastTapDedupWindowMs = 900;
    const fastTapGlobalClickSuppressWindowMs = 220;
    const fastTapGlobalSuppressKey = '__ICC_FAST_TAP_SUPPRESS_UNTIL__';
    const fastTapForegroundPassthroughSelector = '.icc-foreground-layer, .icc-foreground-overlay';
    let addonFastTapGesture = $state<FastTapGestureState | null>(null);
    let addonLastFastTapActivationAt = $state(0);
    let useFastMobilePressDetection = $derived(!!viewerSettings.fastMobilePressDetectionEnabled && !!addon?.isSelectable);
    let addonFastTapTouchActionStyle = $derived(useFastMobilePressDetection ? ' touch-action: pan-y;' : '');
    let shouldFillHeight = $derived(!!fillContainerHeight || !!fillSelectableSpace);
    let addonContainerStyle = $derived.by(() => {
        const styles = ['position: relative;'];
        if (fillContainerHeight) styles.push('height: 100%;');
        if (fillSelectableSpace) styles.push('flex: 1 1 0; width: 100%; max-width: 100%;');
        return styles.join(' ');
    });

    const linkedObjects: string[] = [];
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: false, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};

    let isActive = $derived(typeof choice !== 'undefined' ? choice.isActive : false);
    let addonImageStyle = $derived(getStyling('privateAddonImageIsOn', row, choice));
    let addonStyle = $derived(getStyling('privateAddonIsOn', row, choice));
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row, choice));
    let foregroundOwnerStyle = $derived(getStyling('privateForegroundIsOn', row, choice));
    let foregroundStyle = $derived.by(() => {
        const raw = foregroundOwnerStyle?.foreground;
        if (!raw || typeof raw !== 'object') return null;
        return getExpressionProxy(raw, raw);
    });
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let addonEnabled = $derived(checkRequirements(addon.requireds) && checkAllScriptRequirements(addon, undefined, choiceRaw));
    let addonTitleKey = $derived(replaceText(addon.title, choiceRaw));
    let addonTextKey = $derived(replaceText(addon.text, choiceRaw));
    function shouldShowScriptReqText(rs: any) {
        if (!rs) return false;
        const showRequired = !!resolveField(rs, 'showRequired', rs.showRequired ?? false, choiceRaw);
        if (!showRequired) return false;
        const hideRequired = !!resolveField(rs, 'hideRequired', rs.hideRequired ?? false, choiceRaw);
        const hideRequired2 = !!resolveField(rs, 'hideRequired2', rs.hideRequired2 ?? false, choiceRaw);
        if (hideRequired) return !checkScriptRequirement(rs, undefined, choiceRaw);
        if (hideRequired2) return checkScriptRequirement(rs, undefined, choiceRaw);
        return true;
    }
    function getScriptReqText(rs: any) {
        if (!rs) return '';
        const customTextIsOn = !!resolveField(rs, 'customTextIsOn', rs.customTextIsOn ?? false, choiceRaw);
        const customText = String(resolveField(rs, 'customText', rs.customText ?? '', choiceRaw) ?? '');
        if (customTextIsOn && customText) return replaceText(customText, choiceRaw);
        const beforeText = String(resolveField(rs, 'beforeText', rs.beforeText || '', choiceRaw) ?? '');
        const script = String(resolveField(rs, 'script', rs.script || '', choiceRaw) ?? '');
        const afterText = String(resolveField(rs, 'afterText', rs.afterText || '', choiceRaw) ?? '');
        return replaceText(`${beforeText}${script}${afterText}`, choiceRaw);
    }
    function getScriptReqTitles(entity: { requirementScript?: any; requirementScripts?: any[] }) {
        const result: string[] = [];
        const allScripts = [];
        if (entity.requirementScript) allScripts.push(entity.requirementScript);
        if (entity.requirementScripts) allScripts.push(...entity.requirementScripts);
        for (const rs of allScripts) {
            if (shouldShowScriptReqText(rs)) {
                const txt = getScriptReqText(rs);
                if (txt) result.push(txt);
            }
        }
        return result;
    }
    let choiceScriptReqTitles = $derived.by(() => {
        return getScriptReqTitles(choice);
    });
    let addonScriptReqTitles = $derived.by(() => {
        return getScriptReqTitles(addon);
    });
    let addonElement = $state<HTMLDivElement | null>(null);
    let addonImageElement = $state<HTMLDivElement | null>(null);
    let addonClientWidth = $state(0);
    let addonClientHeight = $state(0);

    function getGlobalFastTapSuppressUntil() {
        if (typeof window === 'undefined') return 0;
        const value = (window as Window & Record<string, unknown>)[fastTapGlobalSuppressKey];
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 0;
    }

    function shouldSuppressGlobalFastTapClick(now: number) {
        return now <= getGlobalFastTapSuppressUntil();
    }

    function armGlobalFastTapClickSuppression(now: number) {
        if (typeof window === 'undefined') return;
        (window as Window & Record<string, unknown>)[fastTapGlobalSuppressKey] = now + fastTapGlobalClickSuppressWindowMs;
    }
    let addonImageClientWidth = $state(0);
    let addonImageClientHeight = $state(0);
    const resolveNumericStyle = (value: unknown, fallback: number): number => {
        if (value === null || typeof value === 'undefined') return fallback;
        if (typeof value === 'string' && value.trim() === '') return fallback;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    };
    let addonImageBoxWidth = $derived(resolveNumericStyle(addonImageStyle.addonImageBoxWidth, 50));
    const sharedObjectBgImageMetrics: Record<string, { width: number; height: number }> = (() => {
        const root = globalThis as any;
        if (!root.__iccSharedObjectBgImageMetrics) root.__iccSharedObjectBgImageMetrics = {};
        return root.__iccSharedObjectBgImageMetrics as Record<string, { width: number; height: number }>;
    })();
    const sharedObjectBgImageLoading: Set<string> = (() => {
        const root = globalThis as any;
        if (!root.__iccSharedObjectBgImageLoading) root.__iccSharedObjectBgImageLoading = new Set<string>();
        return root.__iccSharedObjectBgImageLoading as Set<string>;
    })();
    let sharedObjectBgVersion = $state(0);
    let lastStableAddonRect: DOMRect | null = null;
    let lastSharedAddonRegionRect: DOMRect | null = null;
    let multiChoiceCounter = $derived.by(() => {
        if (addon.hideMultipleCounter) {
            return isEnabled;
        }

        return true;
    });

    function addonRequirementsMetForDisplay(candidate: Addon | SelectableAddon): boolean {
        return checkRequirements(candidate.requireds)
            && checkAllScriptRequirements(candidate, undefined, choiceRaw)
            && (!candidate.requirementScript || checkScriptRequirement(candidate.requirementScript, undefined, choiceRaw));
    }
    function shouldDisplayAddonForSharedBg(candidate: Addon | SelectableAddon): boolean {
        return app.showAllAddons > 0 || ((!candidate.hideAddon || choice.isActive) && (candidate.showAddon || addonRequirementsMetForDisplay(candidate)));
    }
    type AddonFilterStateForOverlap = 'required' | 'selected' | 'unselected';
    function getAddonFilterStateForOverlap(candidate: Addon | SelectableAddon): AddonFilterStateForOverlap {
        if (!isEnabled) return 'required';
        if (!addonRequirementsMetForDisplay(candidate)) return 'required';
        if (candidate.isSelectable) return candidate.isActive ? 'selected' : 'unselected';
        return choice.isActive ? 'selected' : 'unselected';
    }
    let hasMixedVisibleAddonFilterStates = $derived.by(() => {
        const allAddons = choice?.addons;
        if (!allAddons || allAddons.length < 2) return false;

        let firstState: AddonFilterStateForOverlap | null = null;
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (!shouldDisplayAddonForSharedBg(candidate)) continue;
            const state = getAddonFilterStateForOverlap(candidate);
            if (firstState === null) {
                firstState = state;
                continue;
            }
            if (state !== firstState) return true;
        }
        return false;
    });
    let isLastVisibleAddon = $derived.by(() => {
        const allAddons = choice?.addons;
        if (!allAddons || allAddons.length === 0) return true;

        const visibleInRenderOrder: (Addon | SelectableAddon)[] = [];
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (candidate?.isSelectable === true) continue;
            if (shouldDisplayAddonForSharedBg(candidate)) visibleInRenderOrder.push(candidate);
        }
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (candidate?.isSelectable !== true) continue;
            if (shouldDisplayAddonForSharedBg(candidate)) visibleInRenderOrder.push(candidate);
        }
        if (visibleInRenderOrder.length === 0) return true;

        const lastVisibleAddon = visibleInRenderOrder[visibleInRenderOrder.length - 1];
        if (lastVisibleAddon === addon) return true;

        if (!!lastVisibleAddon?.isSelectable === !!addon?.isSelectable) {
            const lastId = String(lastVisibleAddon?.id ?? '').trim();
            const curId = String(addon?.id ?? '').trim();
            if (lastId && curId && lastId === curId) return true;
        }
        return false;
    });
    let addonBottomOverlapEnabled = $derived.by(() => {
        const legacy = getOptionBool((addonStyle as any).addonBottomOverlapIsOn, false);
        if (addon?.isSelectable) {
            if (Object.prototype.hasOwnProperty.call(addonStyle as any, 'addonBottomOverlapSelectableIsOn')) {
                return getOptionBool((addonStyle as any).addonBottomOverlapSelectableIsOn, legacy);
            }
        } else {
            if (Object.prototype.hasOwnProperty.call(addonStyle as any, 'addonBottomOverlapNonSelectableIsOn')) {
                return getOptionBool((addonStyle as any).addonBottomOverlapNonSelectableIsOn, legacy);
            }
        }
        return legacy;
    });
    let addonBottomOverlapStyle = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return '';
        if (!addonBottomOverlapEnabled) return '';
        if (!hasMixedVisibleAddonFilterStates) return '';
        if (isLastVisibleAddon) return '';
        return 'padding-bottom: 1px; margin-bottom: -1px;';
    });
    let sharedAddonLayoutSignature = $derived.by(() => {
        if (!choice?.addons || choice.addons.length === 0) return `${choice?.isActive ? 1 : 0}|${app.showAllAddons ?? 0}`;
        const parts: string[] = [choice.isActive ? '1' : '0', String(app.showAllAddons ?? 0)];
        for (let i = 0; i < choice.addons.length; i++) {
            const candidate = choice.addons[i];
            const key = candidate?.id ?? String(i);
            const visible = shouldDisplayAddonForSharedBg(candidate) ? 1 : 0;
            parts.push(`${key}:${visible}`);
        }
        return parts.join('|');
    });
    $effect(() => {
        sharedAddonLayoutSignature;
        windowWidth;
        let frame = 0;
        frame = requestAnimationFrame(() => {
            sharedObjectBgVersion += 1;
        });
        return () => {
            if (frame) cancelAnimationFrame(frame);
        };
    });
    $effect(() => {
        choice?.id;
        addon?.id;
        index;
        lastStableAddonRect = null;
        lastSharedAddonRegionRect = null;
    });

    function ensureSharedObjectBgImageMetrics(src: string) {
        if (!src || sharedObjectBgImageMetrics[src] || sharedObjectBgImageLoading.has(src)) return;
        sharedObjectBgImageLoading.add(src);
        const img = new Image();
        img.onload = () => {
            sharedObjectBgImageMetrics[src] = {
                width: Math.max(img.naturalWidth || img.width || 1, 1),
                height: Math.max(img.naturalHeight || img.height || 1, 1)
            };
            sharedObjectBgImageLoading.delete(src);
            sharedObjectBgVersion += 1;
        };
        img.onerror = () => {
            sharedObjectBgImageLoading.delete(src);
        };
        img.src = src;
    }

    function getChoiceContainerElement(): HTMLElement | null {
        if (!addonElement) return null;
        return (addonElement.closest('[data-choice-id]') as HTMLElement | null)
            || (addonElement.closest(`.choice-${choice.id}`) as HTMLElement | null);
    }
    function getChoiceLayerBaseSource(choiceElement: HTMLElement): HTMLElement | null {
        const parent = choiceElement.parentElement;
        if (parent) {
            for (let i = 0; i < parent.children.length; i++) {
                const child = parent.children[i] as HTMLElement;
                if (child.classList?.contains('choice-layer-base-source')) return child;
            }
        }
        return choiceElement.querySelector('.choice-layer-base-source') as HTMLElement | null;
    }

    function getStableAddonRect(choiceElement: HTMLElement): DOMRect {
        if (!addonElement) return lastStableAddonRect ?? new DOMRect(0, 0, 0, 0);
        if (
            (useChoiceLayerFilterMode || useChoiceLayerFilterClipping)
            && typeof index === 'number'
            && index >= 0
        ) {
            const baseSource = getChoiceLayerBaseSource(choiceElement);
            const baseAddon = baseSource?.querySelector(`.addon[data-addon-index="${index}"]`) as HTMLElement | null;
            if (baseAddon) {
                const rect = baseAddon.getBoundingClientRect();
                lastStableAddonRect = rect;
                return rect;
            }
            if (lastStableAddonRect) return lastStableAddonRect;
        }
        const rect = addonElement.getBoundingClientRect();
        lastStableAddonRect = rect;
        return rect;
    }
    function getAddonGeometrySourceRoot(choiceElement: HTMLElement): HTMLElement | null {
        if (useChoiceLayerFilterMode || useChoiceLayerFilterClipping) {
            const baseSource = getChoiceLayerBaseSource(choiceElement);
            if (baseSource) return baseSource;
            return null;
        }
        return choiceElement;
    }
    function getSharedAddonRegionRect(choiceElement: HTMLElement): DOMRect {
        const sourceRoot = getAddonGeometrySourceRoot(choiceElement);
        if (!sourceRoot) return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);
        const addonElements = Array.from(sourceRoot.querySelectorAll('.addon')) as HTMLElement[];
        if (addonElements.length === 0) return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);

        let left = Number.POSITIVE_INFINITY;
        let top = Number.POSITIVE_INFINITY;
        let right = Number.NEGATIVE_INFINITY;
        let bottom = Number.NEGATIVE_INFINITY;
        for (let i = 0; i < addonElements.length; i++) {
            const rect = addonElements[i].getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) continue;
            if (rect.left < left) left = rect.left;
            if (rect.top < top) top = rect.top;
            if (rect.right > right) right = rect.right;
            if (rect.bottom > bottom) bottom = rect.bottom;
        }
        if (!Number.isFinite(left) || !Number.isFinite(top) || !Number.isFinite(right) || !Number.isFinite(bottom)) {
            return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);
        }
        const rect = new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
        lastSharedAddonRegionRect = rect;
        return rect;
    }

    function getSharedObjectBackground(addonDesignUsesExplicitBackground: boolean): { bgImage?: string; bgColor?: string } {
        if (!addonElement || !addon.isSelectable) return {};
        if (addonStyle.useAddonDesign && addonDesignUsesExplicitBackground) return {};

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return {};

        const geometryRoot = getAddonGeometrySourceRoot(choiceElement) ?? choiceElement;
        const choiceRect = geometryRoot.getBoundingClientRect();
        const addonRect = getStableAddonRect(choiceElement);
        const offsetX = addonRect.left - choiceRect.left;
        const offsetY = addonRect.top - choiceRect.top;
        const shared: { bgImage?: string; bgColor?: string } = {};

        const objectNineSliceBg = buildNineSliceBackgroundStyle(backgroundStyle, 'objectBg', { scaleBase: `${Math.max(choiceRect.width || 0, 1)}px` });
        if (objectNineSliceBg) {
            shared.bgImage = objectNineSliceBg;
        } else if (backgroundStyle.objectBackgroundImage) {
            const src = backgroundStyle.objectBackgroundImage;
            ensureSharedObjectBgImageMetrics(src);

            let objBgStyle = `background-image: url('${src}');`;
            if (backgroundStyle.isObjectBackgroundRepeat) {
                objBgStyle += ' background-repeat: repeat;';
                if (backgroundStyle.objectBgTileSize && backgroundStyle.objectBgTileSize > 0) {
                    const tileSizePx = backgroundStyle.objectBgTileScale
                        ? (choiceRect.width * Number(backgroundStyle.objectBgTileSize) / 1920)
                        : Number(backgroundStyle.objectBgTileSize);
                    objBgStyle += ` background-size: ${tileSizePx}px;`;
                }
                const shiftX = (backgroundStyle.objectBgTileShiftX ?? 0) - offsetX;
                const shiftY = (backgroundStyle.objectBgTileShiftY ?? 0) - offsetY;
                objBgStyle += ` background-position: ${shiftX}px ${shiftY}px;`;
            } else if (backgroundStyle.isObjectBackgroundFitIn) {
                objBgStyle += ' background-repeat: no-repeat;';
                objBgStyle += ` background-size: ${choiceRect.width}px ${choiceRect.height}px;`;
                objBgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
            } else {
                objBgStyle += ' background-repeat: no-repeat;';
                const metrics = sharedObjectBgImageMetrics[src];
                if (metrics) {
                    const scale = Math.max(choiceRect.width / metrics.width, choiceRect.height / metrics.height);
                    const renderWidth = metrics.width * scale;
                    const renderHeight = metrics.height * scale;
                    const baseX = (choiceRect.width - renderWidth) / 2;
                    const baseY = (choiceRect.height - renderHeight) / 2;
                    objBgStyle += ` background-size: ${renderWidth}px ${renderHeight}px;`;
                    objBgStyle += ` background-position: ${baseX - offsetX}px ${baseY - offsetY}px;`;
                } else {
                    objBgStyle += ` background-size: ${choiceRect.width}px ${choiceRect.height}px;`;
                    objBgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                }
            }
            shared.bgImage = objBgStyle;
        }

        if (backgroundStyle.objectBgColorIsOn) {
            const sharedFillCss = toBackgroundFillCss(backgroundStyle.objectBgColor);
            if (sharedFillCss) {
                shared.bgColor = sharedFillCss;
            }
        }

        return shared;
    }

    function getSharedAddonDesignBackground(): { bgImage?: string; bgColor?: string } {
        if (!addonElement) return {};
        if (!addonStyle.useAddonDesign) return {};
        if (!addonStyle.useAddonBackgroundImage && !addonStyle.addonBgColorIsOn) return {};

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return {};

        const sharedAddonRect = getSharedAddonRegionRect(choiceElement);
        const addonRect = getStableAddonRect(choiceElement);
        const offsetX = addonRect.left - sharedAddonRect.left;
        const offsetY = addonRect.top - sharedAddonRect.top;
        const sharedWidth = Math.max(sharedAddonRect.width || 0, 1);
        const sharedHeight = Math.max(sharedAddonRect.height || 0, 1);
        const shared: { bgImage?: string; bgColor?: string } = {};

        if (
            addonStyle.useAddonBackgroundImage
            && addonStyle.addonBackgroundImage
            && !getOptionBool(addonStyle.isAddonBackgroundIndividualImages, false)
        ) {
            const src = addonStyle.addonBackgroundImage;
            ensureSharedObjectBgImageMetrics(src);

            let bgStyle = `background-image: url('${src}');`;
            if (addonStyle.isAddonBackgroundRepeat) {
                bgStyle += ' background-repeat: repeat;';
                bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                shared.bgImage = bgStyle;
            } else if (addonStyle.isAddonBackgroundFitIn) {
                bgStyle += ' background-repeat: no-repeat;';
                bgStyle += ` background-size: ${sharedWidth}px ${sharedHeight}px;`;
                bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                shared.bgImage = bgStyle;
            } else {
                bgStyle += ' background-repeat: no-repeat;';
                const metrics = sharedObjectBgImageMetrics[src];
                if (metrics) {
                    const scale = Math.max(sharedWidth / metrics.width, sharedHeight / metrics.height);
                    const renderWidth = metrics.width * scale;
                    const renderHeight = metrics.height * scale;
                    const baseX = (sharedWidth - renderWidth) / 2;
                    const baseY = (sharedHeight - renderHeight) / 2;
                    bgStyle += ` background-size: ${renderWidth}px ${renderHeight}px;`;
                    bgStyle += ` background-position: ${baseX - offsetX}px ${baseY - offsetY}px;`;
                } else {
                    bgStyle += ` background-size: ${sharedWidth}px ${sharedHeight}px;`;
                    bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                }
                shared.bgImage = bgStyle;
            }
        }

        if (addonStyle.addonBgColorIsOn) {
            const addonFillCss = toBackgroundFillCss(addonStyle.addonBgColor);
            if (addonFillCss) {
                if (/background-image\s*:/i.test(addonFillCss)) {
                    shared.bgColor = `${addonFillCss} background-repeat: no-repeat; background-size: ${sharedWidth}px ${sharedHeight}px; background-position: ${-offsetX}px ${-offsetY}px;`;
                } else {
                    shared.bgColor = addonFillCss;
                }
            }
        }

        return shared;
    }

    function getSharedObjectVignetteLayer(): { mask: string; overlayCss: string; size: string; position: string; affectsText: boolean } | null {
        if (!addonElement) return null;

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return null;

        const geometryRoot = getAddonGeometrySourceRoot(choiceElement) ?? choiceElement;
        const choiceRect = geometryRoot.getBoundingClientRect();
        const addonRect = getStableAddonRect(choiceElement);
        const offsetX = addonRect.left - choiceRect.left;
        const offsetY = addonRect.top - choiceRect.top;
        const sharedVignetteWidth = Math.max(
            Math.max(choiceRect.width, Math.max(0, Number(choiceClientWidth) || 0)) + 1,
            1
        );
        const sharedVignetteHeight = Math.max(
            Math.max(choiceRect.height, Math.max(0, Number(choiceClientHeight) || 0)) + 1,
            1
        );

        const buildWidth = sharedVignetteWidth;
        const buildHeight = sharedVignetteHeight;
        const size = `${sharedVignetteWidth}px ${sharedVignetteHeight}px`;
        const position = `${-offsetX}px ${-offsetY}px`;
        const mask = buildVignetteMaskImage(backgroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight
        });
        const overlayCss = buildVignetteOverlayLayerCss(backgroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight,
            size,
            position
        });
        if (!mask && !overlayCss) return null;

        return {
            mask,
            overlayCss,
            size,
            position,
            affectsText: getOptionBool(backgroundStyle.objectBgVignetteAffectText, true)
        };
    }
    function getSharedAddonVignetteLayer(): { mask: string; overlayCss: string; size: string; position: string; affectsText: boolean } | null {
        if (!addonElement) return null;
        if (!addonStyle.useAddonDesign || !getOptionBool(addonStyle.addonBgVignetteIsOn, false)) return null;

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return null;

        const sharedAddonRect = getSharedAddonRegionRect(choiceElement);
        const addonRect = getStableAddonRect(choiceElement);
        const offsetX = addonRect.left - sharedAddonRect.left;
        const offsetY = addonRect.top - sharedAddonRect.top;
        const sharedVignetteWidth = Math.max(sharedAddonRect.width + 1, 1);
        const sharedVignetteHeight = Math.max(sharedAddonRect.height + 1, 1);

        const buildWidth = sharedVignetteWidth;
        const buildHeight = sharedVignetteHeight;
        const size = `${sharedVignetteWidth}px ${sharedVignetteHeight}px`;
        const position = `${-offsetX}px ${-offsetY}px`;
        const mask = buildVignetteMaskImage(addonStyle, 'addonBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight
        });
        const overlayCss = buildVignetteOverlayLayerCss(addonStyle, 'addonBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight,
            size,
            position
        });
        if (!mask && !overlayCss) return null;

        return {
            mask,
            overlayCss,
            size,
            position,
            affectsText: getOptionBool(addonStyle.addonBgVignetteAffectText, true)
        };
    }
    let choiceLayerBgFilterOn = $derived.by(() => {
        useChoiceLayerFilterMode;
        isEnabled;
        isActive;
        addonEnabled;
        addon.isActive;
        addon.isSelectable;
        filterStyle.selBgColorIsOn;
        filterStyle.unselBgColorIsOn;
        filterStyle.reqBgColorIsOn;
        if (!useChoiceLayerFilterMode) return false;
        if (!isEnabled || !addonEnabled) return !!filterStyle.reqBgColorIsOn;
        if (addon.isSelectable) return !!(addon.isActive ? filterStyle.selBgColorIsOn : filterStyle.unselBgColorIsOn);
        return !!(isActive ? filterStyle.selBgColorIsOn : filterStyle.unselBgColorIsOn);
    });

    let addonBackgroundStyles = $derived.by(() => perfMeasure('viewer.addonBackgroundStyles', () => {
        choiceLayerBgFilterOn;
        sharedObjectBgVersion;
        choiceClientWidth;
        choiceClientHeight;
        addonClientWidth;
        addonClientHeight;
        addonImageClientWidth;
        addonImageClientHeight;
        windowWidth;
        if (fillContainerHeight) {
            return { container: '', layer: '', overlay: '', borderOverlay: '', filter: '', backdrop: '' };
        }
        let useDesign = !!addonStyle.useAddonDesign; 
        let suffix = (useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels) ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};
        const addonVignetteOverridesParent = useDesign && getOptionBool(addonStyle.addonBgVignetteIsOn, false);
        const addonBgMaskComposite = getVignetteMaskComposite(addonStyle, 'addonBg');
        const objectBgMaskComposite = getVignetteMaskComposite(backgroundStyle, 'objectBg');
        let effectiveBgMask = '';
        let effectiveBgMaskAffectsText = true;
        let effectiveBgMaskSize = '100% 100%';
        let effectiveBgMaskPosition = '0 0';
        let effectiveBgMaskComposite = addonBgMaskComposite;
        let sharedBgOverlayImage = '';
        let sharedBgOverlayAffectsText = true;
        let filterBgColorLayerOn = false;
        const addonNineSliceBg = useDesign
            ? buildNineSliceBackgroundStyle(addonStyle, 'addonBg', { scaleBase: `${Math.max(windowWidth || 0, 1)}px` })
            : '';
        const addonDesignUsesExplicitBackground = useDesign && (
            !!addonNineSliceBg
            || !!(addonStyle.useAddonBackgroundImage && addonStyle.addonBackgroundImage)
            || !!addonStyle.addonBgColorIsOn
        );
        if (addonVignetteOverridesParent) {
            const sharedAddonVignette = getSharedAddonVignetteLayer();
            if (sharedAddonVignette) {
                if (sharedAddonVignette.mask) {
                    effectiveBgMask = sharedAddonVignette.mask;
                    effectiveBgMaskAffectsText = sharedAddonVignette.affectsText;
                    effectiveBgMaskSize = sharedAddonVignette.size;
                    effectiveBgMaskPosition = sharedAddonVignette.position;
                    effectiveBgMaskComposite = addonBgMaskComposite;
                }
                if (sharedAddonVignette.overlayCss) {
                    sharedBgOverlayImage = sharedAddonVignette.overlayCss;
                    sharedBgOverlayAffectsText = sharedAddonVignette.affectsText;
                }
            }
        }

        if (useDesign) {
            if (addonStyle.addonBorderImage) {
                bgStyles.borderImage = `border-image: url('${addonStyle.addonBorderImage}') ${addonStyle.addonBorderImageSliceTop} ${addonStyle.addonBorderImageSliceRight} ${addonStyle.addonBorderImageSliceBottom} ${addonStyle.addonBorderImageSliceLeft} / ${addonStyle.addonBorderImageWidth}px ${addonStyle.addonBorderImageRepeat}; border-style: solid; padding: ${addonStyle.addonBorderImageWidth}px;`;
            }
            if (addonNineSliceBg) {
                bgStyles.bgImage = addonNineSliceBg;
            } else {
                const sharedAddonBg = getSharedAddonDesignBackground();
                if (addonStyle.useAddonBackgroundImage && addonStyle.addonBackgroundImage) {
                    if (sharedAddonBg.bgImage) {
                        bgStyles.bgImage = sharedAddonBg.bgImage;
                    } else {
                        bgStyles.bgImage = `background-image: url('${addonStyle.addonBackgroundImage}'); ${addonStyle.isAddonBackgroundRepeat ? 'background-repeat: repeat;' : (addonStyle.isAddonBackgroundFitIn ? 'background-size: 100% 100%; background-repeat: no-repeat;' : 'background-size: cover; background-repeat: no-repeat;')}`;
                    }
                }
                if (addonStyle.addonBgColorIsOn) {
                    if (sharedAddonBg.bgColor) {
                        bgStyles.bgColor = sharedAddonBg.bgColor;
                    } else {
                        const addonFillCss = toBackgroundFillCss(addonStyle.addonBgColor);
                        if (addonFillCss) {
                            bgStyles.bgColor = addonFillCss;
                        }
                    }
                }
            }
            bgStyles.margin = `margin: ${addonStyle.addonMargin}px;`;
            bgStyles.borderRadius = `border-radius: ${addonStyle.addonBorderRadiusTopLeft}${suffix} ${addonStyle.addonBorderRadiusTopRight}${suffix} ${addonStyle.addonBorderRadiusBottomRight}${suffix} ${addonStyle.addonBorderRadiusBottomLeft}${suffix};`;
            if (addonStyle.addonOverflowIsOn) {
                bgStyles.overflow = `overflow: hidden;`;
            }
            if (addonStyle.addonBorderIsOn) {
                bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, addonStyle.addonBorderColor);
            }
            if (addonStyle.addonGradientIsOn) {
                const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradient);
                if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
            }
            if (addonStyle.addonDropShadowIsOn) {
                const shadowCssRaw = String(addonStyle.addonDropShadowCss ?? '').trim();
                const useCssShadow = !!addonStyle.addonDropShadowUseCssIsOn && shadowCssRaw.length > 0;
                if (addonStyle.addonUseBoxShadowIsOn) {
                    const dropShadow = useCssShadow
                        ? shadowCssRaw
                        : `${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${addonStyle.addonDropShadowSpread}px ${hexToRgba(addonStyle.addonDropShadowColor)}`;
                    bgStyles.boxShadow = `box-shadow: ${dropShadow};`;
                } else {
                    const filterShadow = useCssShadow
                        ? (/drop-shadow\s*\(/i.test(shadowCssRaw) ? shadowCssRaw : `drop-shadow(${shadowCssRaw})`)
                        : `drop-shadow(${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${hexToRgba(addonStyle.addonDropShadowColor)})`;
                    filters.dropShadow = ` ${filterShadow}`;
                }
            }
        }
        if (!useChoiceLayerFilterMode && addon.isSelectable && !fillContainerHeight && !addonDesignUsesExplicitBackground) {
            if (!bgStyles.bgImage && !bgStyles.bgColor) {
                const sharedObjectBg = getSharedObjectBackground(addonDesignUsesExplicitBackground);
                if (sharedObjectBg.bgImage) bgStyles.bgImage = sharedObjectBg.bgImage;
                if (sharedObjectBg.bgColor) bgStyles.bgColor = sharedObjectBg.bgColor;
            }
        }
        if (isEnabled) {
            if (addonEnabled) {
                if (addon.isActive || isActive && !addon.isSelectable) {
                    if (useDesign) {
                        if (filterStyle.selBorderColorIsOn) {
                            bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, filterStyle.selFilterBorderColor);
                        }
                        if (addonStyle.addonGradientIsOn) {
                            const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradientOnSelect);
                            if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                        }
                    } else if (addon.isSelectable) {
                        if (filterStyle.selBorderColorIsOn) {
                            bgStyles.border = buildBorderCss(objectStyle.objectBorderWidth, objectStyle.objectBorderStyle, filterStyle.selFilterBorderColor);
                        }
                        if (objectStyle.objectGradientIsOn) {
                            const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnSelect);
                            if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                        }
                    }
                    const hasSelTransformFilter = !!(
                        filterStyle.selFilterBlurIsOn
                        || filterStyle.selFilterBrightIsOn
                        || filterStyle.selFilterContIsOn
                        || filterStyle.selFilterGrayIsOn
                        || filterStyle.selFilterHueIsOn
                        || filterStyle.selFilterInvertIsOn
                        || filterStyle.selFilterOpacIsOn
                        || filterStyle.selFilterSaturIsOn
                        || filterStyle.selFilterSepiaIsOn
                    );
                    const suppressSelectableBgCombo = !!(
                        addon.isSelectable
                        && !fillContainerHeight
                        && !addon.isActive
                        && isActive
                        && filterStyle.selBgColorIsOn
                        && hasSelTransformFilter
                    );
                    const allowLocalFilterBgColor = !useChoiceLayerFilterMode
                        && !suppressSelectableBgCombo
                        && !fillContainerHeight
                        && (addon.isSelectable || (useDesign && addonDesignUsesExplicitBackground));
                    if (filterStyle.selBgColorIsOn && allowLocalFilterBgColor) {
                        bgStyles.bgColor = toBackgroundFillCss(filterStyle.selFilterBgColor);
                        filterBgColorLayerOn = true;
                    }
                    if (addon.isSelectable && !fillContainerHeight && !suppressSelectableBgCombo) {
                        if (filterStyle.selFilterBlurIsOn) {
                            filters.blur = ` blur(${filterStyle.selFilterBlur}px)`;
                        }
                        if (filterStyle.selFilterBrightIsOn) {
                            filters.brightness = ` brightness(${filterStyle.selFilterBright}%)`;
                        }
                        if (filterStyle.selFilterContIsOn) {
                            filters.contrast = ` contrast(${filterStyle.selFilterCont}%)`;
                        }
                        if (filterStyle.selFilterGrayIsOn) {
                            filters.grayscale = ` grayscale(${filterStyle.selFilterGray}%)`;
                        }
                        if (filterStyle.selFilterHueIsOn) {
                            filters.hueRotate = ` hue-rotate(${filterStyle.selFilterHue}deg)`;
                        }
                        if (filterStyle.selFilterInvertIsOn) {
                            filters.invert = ` invert(${filterStyle.selFilterInvert}%)`;
                        }
                        if (filterStyle.selFilterOpacIsOn) {
                            filters.opacity = ` opacity(${filterStyle.selFilterOpac}%)`;
                        }
                        if (filterStyle.selFilterSaturIsOn) {
                            filters.saturate = ` saturate(${filterStyle.selFilterSatur})`;
                        }
                        if (filterStyle.selFilterSepiaIsOn) {
                            filters.sepia = ` sepia(${filterStyle.selFilterGray}%)`;
                        }
                    }
                } else {
                    if (objectStyle.objectGradientIsOn && addon.isSelectable) {
                        const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradient);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                    if (addon.isSelectable && !fillContainerHeight) {
                        if (filterStyle.unselFilterBlurIsOn) {
                            filters.blur = ` blur(${filterStyle.unselFilterBlur}px)`;
                        }
                        if (filterStyle.unselFilterBrightIsOn) {
                            filters.brightness = ` brightness(${filterStyle.unselFilterBright}%)`;
                        }
                        if (filterStyle.unselFilterContIsOn) {
                            filters.contrast = ` contrast(${filterStyle.unselFilterCont}%)`;
                        }
                        if (filterStyle.unselFilterGrayIsOn) {
                            filters.grayscale = ` grayscale(${filterStyle.unselFilterGray}%)`;
                        }
                        if (filterStyle.unselFilterHueIsOn) {
                            filters.hueRotate = ` hue-rotate(${filterStyle.unselFilterHue}deg)`;
                        }
                        if (filterStyle.unselFilterInvertIsOn) {
                            filters.invert = ` invert(${filterStyle.unselFilterInvert}%)`;
                        }
                        if (filterStyle.unselFilterOpacIsOn) {
                            filters.opacity = ` opacity(${filterStyle.unselFilterOpac}%)`;
                        }
                        if (filterStyle.unselFilterSaturIsOn) {
                            filters.saturate = ` saturate(${filterStyle.unselFilterSatur})`;
                        }
                        if (filterStyle.unselFilterSepiaIsOn) {
                            filters.sepia = ` sepia(${filterStyle.unselFilterGray}%)`;
                        }
                    }
                }
            } else {
                if (useDesign) {
                    if (filterStyle.reqBorderColorIsOn) {
                        bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, filterStyle.reqFilterBorderColor);
                    }
                    if (addonStyle.addonGradientIsOn) {
                        const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradientOnReq);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                } else if (addon.isSelectable) {
                    if (filterStyle.reqBorderColorIsOn) {
                        bgStyles.border = buildBorderCss(objectStyle.objectBorderWidth, objectStyle.objectBorderStyle, filterStyle.reqFilterBorderColor);
                    }
                    if (objectStyle.objectGradientIsOn) {
                        const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnReq);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                }
                const allowLocalFilterBgColor = !useChoiceLayerFilterMode
                    && !fillContainerHeight
                    && (addon.isSelectable || (useDesign && addonDesignUsesExplicitBackground));
                if (filterStyle.reqBgColorIsOn && allowLocalFilterBgColor) {
                    bgStyles.bgColor = toBackgroundFillCss(filterStyle.reqFilterBgColor);
                    filterBgColorLayerOn = true;
                }
                if (addon.isSelectable && !fillContainerHeight) {
                    if (filterStyle.reqFilterBlurIsOn) {
                        filters.blur = ` blur(${filterStyle.reqFilterBlur}px)`;
                    }
                    if (filterStyle.reqFilterBrightIsOn) {
                        filters.brightness = ` brightness(${filterStyle.reqFilterBright}%)`;
                    }
                    if (filterStyle.reqFilterContIsOn) {
                        filters.contrast = ` contrast(${filterStyle.reqFilterCont}%)`;
                    }
                    if (filterStyle.reqFilterGrayIsOn) {
                        filters.grayscale = ` grayscale(${filterStyle.reqFilterGray}%)`;
                    }
                    if (filterStyle.reqFilterHueIsOn) {
                        filters.hueRotate = ` hue-rotate(${filterStyle.reqFilterHue}deg)`;
                    }
                    if (filterStyle.reqFilterInvertIsOn) {
                        filters.invert = ` invert(${filterStyle.reqFilterInvert}%)`;
                    }
                    if (filterStyle.reqFilterOpacIsOn) {
                        filters.opacity = ` opacity(${filterStyle.reqFilterOpac}%)`;
                    }
                    if (filterStyle.reqFilterSaturIsOn) {
                        filters.saturate = ` saturate(${filterStyle.reqFilterSatur})`;
                    }
                    if (filterStyle.reqFilterSepiaIsOn) {
                        filters.sepia = ` sepia(${filterStyle.reqFilterGray}%)`;
                    }
                }
            }
        }
        const shouldProjectSharedVignette = !addonVignetteOverridesParent
            && (filterBgColorLayerOn || choiceLayerBgFilterOn || addonDesignUsesExplicitBackground)
            // In choice-layer clipping mode, inherited addon backgrounds should stay shared with the choice.
            // Only project a local shared-vignette when addon truly has explicit local background.
            && (addonDesignUsesExplicitBackground || !useChoiceLayerFilterMode);
        if (shouldProjectSharedVignette) {
            const sharedVignette = getSharedObjectVignetteLayer();
            const forceBackpackBgProjection = !!isBackpack && (filterBgColorLayerOn || choiceLayerBgFilterOn);
            if (sharedVignette && (!sharedVignette.affectsText || forceBackpackBgProjection)) {
                if (sharedVignette.mask) {
                    effectiveBgMask = sharedVignette.mask;
                    effectiveBgMaskAffectsText = forceBackpackBgProjection ? false : sharedVignette.affectsText;
                    effectiveBgMaskSize = sharedVignette.size;
                    effectiveBgMaskPosition = sharedVignette.position;
                    effectiveBgMaskComposite = objectBgMaskComposite;
                }
                if (sharedVignette.overlayCss) {
                    sharedBgOverlayImage = sharedVignette.overlayCss;
                    sharedBgOverlayAffectsText = forceBackpackBgProjection ? false : sharedVignette.affectsText;
                }
            }
        }
        const shouldApplyAddonBgMask = !!effectiveBgMask;
        let contentFilter = '';
        let backdropFilter = '';
        let localSectionFilterOn = false;
        const hasFilters = !useChoiceLayerFilterMode && Object.keys(filters).length > 0;
        if (hasFilters) {
            const filterValue = Object.values(filters).join('');
            if (!bgStyles.bgImage && !bgStyles.bgColor) {
                const sharedObjectBg = getSharedObjectBackground(addonDesignUsesExplicitBackground);
                if (sharedObjectBg.bgImage) bgStyles.bgImage = sharedObjectBg.bgImage;
                if (sharedObjectBg.bgColor) bgStyles.bgColor = sharedObjectBg.bgColor;
            }
            if (!addon.isSelectable && filterBgColorLayerOn) {
                // Keep non-selectable addon background-color filters in the same layer.
                bgStyles.filter = `filter:${filterValue};`;
            }
            contentFilter = `filter:${filterValue};`;
            localSectionFilterOn = !!addon.isSelectable;
        }

        let layer = '';
        if (shouldApplyAddonBgMask) {
            const affectsText = effectiveBgMaskAffectsText;
            const forceLayerForLocalSectionFilter = addon.isSelectable && localSectionFilterOn;
            if (affectsText && !forceLayerForLocalSectionFilter) {
                bgStyles.maskWebkit = `-webkit-mask-image: ${effectiveBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${effectiveBgMaskSize}; -webkit-mask-position: ${effectiveBgMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${effectiveBgMaskComposite.webkit};`;
                bgStyles.mask = `mask-image: ${effectiveBgMask}; mask-repeat: no-repeat; mask-size: ${effectiveBgMaskSize}; mask-position: ${effectiveBgMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${effectiveBgMaskComposite.standard};`;
            } else {
                const layerStyles: string[] = [
                    'position: absolute;',
                    'inset: 0;',
                    'pointer-events: none;',
                    'z-index: -1;'
                ];
                if (bgStyles.bgImage) {
                    layerStyles.push(bgStyles.bgImage);
                    delete bgStyles.bgImage;
                }
                if (bgStyles.bgColor) {
                    layerStyles.push(bgStyles.bgColor);
                    delete bgStyles.bgColor;
                }
                if (bgStyles.borderRadius) {
                    layerStyles.push(bgStyles.borderRadius);
                }
                layerStyles.push(`-webkit-mask-image: ${effectiveBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${effectiveBgMaskSize}; -webkit-mask-position: ${effectiveBgMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${effectiveBgMaskComposite.webkit};`);
                layerStyles.push(`mask-image: ${effectiveBgMask}; mask-repeat: no-repeat; mask-size: ${effectiveBgMaskSize}; mask-position: ${effectiveBgMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${effectiveBgMaskComposite.standard};`);
                layer = layerStyles.join(' ');
                bgStyles.position = 'position: relative;';
                bgStyles.zIndex = 'z-index: 0;';
                bgStyles.isolation = 'isolation: isolate;';
            }
        }
        if (!layer && addon.isSelectable && localSectionFilterOn) {
            const layerStyles: string[] = [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                'z-index: -1;'
            ];
            let hasExplicitLayerBackground = false;
            if (bgStyles.bgImage) {
                layerStyles.push(bgStyles.bgImage);
                delete bgStyles.bgImage;
                hasExplicitLayerBackground = true;
            }
            if (bgStyles.bgColor) {
                layerStyles.push(bgStyles.bgColor);
                delete bgStyles.bgColor;
                hasExplicitLayerBackground = true;
            }
            if (!hasExplicitLayerBackground) {
                // Keep selectable addon filters visible even when addon uses inherited/default background only.
                layerStyles.push('background: inherit;');
            }
            if (bgStyles.borderRadius) {
                layerStyles.push(bgStyles.borderRadius);
            }
            layer = layerStyles.join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }
        if (!layer && useChoiceLayerFilterMode && (
            !!bgStyles.bgImage
            || !!bgStyles.bgColor
            || shouldApplyAddonBgMask
            || !!sharedBgOverlayImage
            || addonVignetteOverridesParent
            || addonDesignUsesExplicitBackground
        )) {
            const layerStyles: string[] = [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                'z-index: -1;'
            ];
            if (bgStyles.bgImage) {
                layerStyles.push(bgStyles.bgImage);
                delete bgStyles.bgImage;
            }
            if (bgStyles.bgColor) {
                layerStyles.push(bgStyles.bgColor);
                delete bgStyles.bgColor;
            }
            if (bgStyles.borderRadius) {
                layerStyles.push(bgStyles.borderRadius);
            }
            layer = layerStyles.join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        let overlay = '';
        let borderOverlay = '';
        if (sharedBgOverlayImage) {
            overlay = [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                `z-index: ${sharedBgOverlayAffectsText ? 5 : 0};`,
                'border-radius: inherit;',
                sharedBgOverlayImage
            ].join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        if (useChoiceLayerFilterMode && (bgStyles.border || bgStyles.borderImage)) {
            const borderOverlayStyles: string[] = [
                'position: absolute;',
                'pointer-events: none;',
                'z-index: 4;',
                'inset: 0;'
            ];
            if (bgStyles.borderRadius) {
                borderOverlayStyles.push(bgStyles.borderRadius);
            } else {
                const borderRadiusSuffix = (useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels) ? 'px' : '%';
                const tl = useDesign ? (addonStyle.addonBorderRadiusTopLeft ?? 0) : (objectStyle.objectBorderRadiusTopLeft ?? 0);
                const tr = useDesign ? (addonStyle.addonBorderRadiusTopRight ?? 0) : (objectStyle.objectBorderRadiusTopRight ?? 0);
                const br = useDesign ? (addonStyle.addonBorderRadiusBottomRight ?? 0) : (objectStyle.objectBorderRadiusBottomRight ?? 0);
                const bl = useDesign ? (addonStyle.addonBorderRadiusBottomLeft ?? 0) : (objectStyle.objectBorderRadiusBottomLeft ?? 0);
                borderOverlayStyles.push(`border-radius: ${tl}${borderRadiusSuffix} ${tr}${borderRadiusSuffix} ${br}${borderRadiusSuffix} ${bl}${borderRadiusSuffix};`);
            }
            if (bgStyles.borderImage) borderOverlayStyles.push(bgStyles.borderImage);
            if (bgStyles.border) borderOverlayStyles.push(bgStyles.border);
            if (bgStyles.border && !bgStyles.borderImage && !/border-image\s*:/i.test(bgStyles.border)) {
                let borderFallbackColor = 'currentColor';
                const borderDecl = bgStyles.border
                    .split(';')
                    .map((decl) => decl.trim())
                    .find((decl) => /^border\s*:/i.test(decl));
                if (borderDecl) {
                    const match = borderDecl.match(/^border\s*:\s*[^ ]+\s+[^ ]+\s+(.+)$/i);
                    if (match && match[1]) borderFallbackColor = match[1].trim();
                }
                borderOverlayStyles.push(`border-color: var(--choice-layer-border-color, ${borderFallbackColor});`);
            }
            borderOverlay = borderOverlayStyles.join(' ');
            // Remove base border/border-image in layer mode so we don't reserve border space twice.
            // Visible border is rendered via the filtered overlay; content spacing is handled by inner padding.
            if (bgStyles.border) delete bgStyles.border;
            if (bgStyles.borderImage) delete bgStyles.borderImage;
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        return { container: Object.values(bgStyles).join(' '), layer, overlay, borderOverlay, filter: contentFilter, backdrop: backdropFilter };
    }));
    let addonBackground = $derived.by(() => addonBackgroundStyles.container);
    let addonBackgroundLayer = $derived.by(() => addonBackgroundStyles.layer);
    let addonBackgroundOverlayLayer = $derived.by(() => addonBackgroundStyles.overlay);
    let addonBorderOverlayLayer = $derived.by(() => addonBackgroundStyles.borderOverlay || '');
    let addonFilter = $derived.by(() => addonBackgroundStyles.filter);
    let addonBackdropFilter = $derived.by(() => addonBackgroundStyles.backdrop);
    let addonLayerBorderInsetStyle = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return '';
        const useDesign = addonStyle.useAddonDesign;
        const borderImageActive = useDesign ? !!addonStyle.addonBorderImage : !!objectStyle.objectBorderImage;
        const borderInset = borderImageActive
            ? Math.max(0, useDesign ? (Number(addonStyle.addonBorderImageWidth ?? 0) || 0) : (Number(objectStyle.objectBorderImageWidth ?? 0) || 0))
            : Math.max(0, useDesign ? (Number(addonStyle.addonBorderWidth ?? 0) || 0) : (Number(objectStyle.objectBorderWidth ?? 0) || 0));
        if (borderInset <= 0) return '';
        if (!addonBackgroundStyles.borderOverlay) return '';
        const inset = Math.max(0, borderInset - 0.5);
        return `box-sizing: border-box; padding: ${inset}px;`;
    });
    function buildFilterValueForMode(mode: 'sel' | 'req' | 'unsel'): string {
        const parts: string[] = [];
        if (mode === 'sel') {
            if (filterStyle.selFilterBlurIsOn) parts.push(`blur(${filterStyle.selFilterBlur}px)`);
            if (filterStyle.selFilterBrightIsOn) parts.push(`brightness(${filterStyle.selFilterBright}%)`);
            if (filterStyle.selFilterContIsOn) parts.push(`contrast(${filterStyle.selFilterCont}%)`);
            if (filterStyle.selFilterGrayIsOn) parts.push(`grayscale(${filterStyle.selFilterGray}%)`);
            if (filterStyle.selFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.selFilterHue}deg)`);
            if (filterStyle.selFilterInvertIsOn) parts.push(`invert(${filterStyle.selFilterInvert}%)`);
            if (filterStyle.selFilterOpacIsOn) parts.push(`opacity(${filterStyle.selFilterOpac}%)`);
            if (filterStyle.selFilterSaturIsOn) parts.push(`saturate(${filterStyle.selFilterSatur})`);
            if (filterStyle.selFilterSepiaIsOn) parts.push(`sepia(${filterStyle.selFilterGray}%)`);
        } else if (mode === 'req') {
            if (filterStyle.reqFilterBlurIsOn) parts.push(`blur(${filterStyle.reqFilterBlur}px)`);
            if (filterStyle.reqFilterBrightIsOn) parts.push(`brightness(${filterStyle.reqFilterBright}%)`);
            if (filterStyle.reqFilterContIsOn) parts.push(`contrast(${filterStyle.reqFilterCont}%)`);
            if (filterStyle.reqFilterGrayIsOn) parts.push(`grayscale(${filterStyle.reqFilterGray}%)`);
            if (filterStyle.reqFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.reqFilterHue}deg)`);
            if (filterStyle.reqFilterInvertIsOn) parts.push(`invert(${filterStyle.reqFilterInvert}%)`);
            if (filterStyle.reqFilterOpacIsOn) parts.push(`opacity(${filterStyle.reqFilterOpac}%)`);
            if (filterStyle.reqFilterSaturIsOn) parts.push(`saturate(${filterStyle.reqFilterSatur})`);
            if (filterStyle.reqFilterSepiaIsOn) parts.push(`sepia(${filterStyle.reqFilterGray}%)`);
        } else {
            if (filterStyle.unselFilterBlurIsOn) parts.push(`blur(${filterStyle.unselFilterBlur}px)`);
            if (filterStyle.unselFilterBrightIsOn) parts.push(`brightness(${filterStyle.unselFilterBright}%)`);
            if (filterStyle.unselFilterContIsOn) parts.push(`contrast(${filterStyle.unselFilterCont}%)`);
            if (filterStyle.unselFilterGrayIsOn) parts.push(`grayscale(${filterStyle.unselFilterGray}%)`);
            if (filterStyle.unselFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.unselFilterHue}deg)`);
            if (filterStyle.unselFilterInvertIsOn) parts.push(`invert(${filterStyle.unselFilterInvert}%)`);
            if (filterStyle.unselFilterOpacIsOn) parts.push(`opacity(${filterStyle.unselFilterOpac}%)`);
            if (filterStyle.unselFilterSaturIsOn) parts.push(`saturate(${filterStyle.unselFilterSatur})`);
            if (filterStyle.unselFilterSepiaIsOn) parts.push(`sepia(${filterStyle.unselFilterGray}%)`);
        }
        return parts.join(' ').trim();
    }
    let sharedChoiceFilter = $derived.by(() => {
        if (addon.isSelectable) return '';
        const mode: 'sel' | 'req' | 'unsel' = !isEnabled
            ? 'req'
            : (isActive ? 'sel' : 'unsel');
        const filterValue = buildFilterValueForMode(mode);
        return filterValue ? `filter:${filterValue};` : '';
    });
    let addonForegroundStyles = $derived.by(() => {
        if (!foregroundStyle) return { layer: '', overlay: '' };
        const fgColorOn = getOptionBool(foregroundStyle.objectBgColorIsOn, false);
        const fgNineSliceOn = getOptionBool(foregroundStyle.objectBgNineSliceIsOn, false);
        const fgVignetteOn = isVignetteEnabled(foregroundStyle, 'objectBg');
        const hasForeground = !!foregroundStyle.objectBackgroundImage
            || fgColorOn
            || fgNineSliceOn
            || fgVignetteOn;
        if (!hasForeground) return { layer: '', overlay: '' };

        const useDesign = !!addonStyle.useAddonDesign;
        const borderRadiusIsPixels = useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels;
        const suffix = borderRadiusIsPixels ? 'px' : '%';
        const tl = useDesign ? (addonStyle.addonBorderRadiusTopLeft ?? 0) : (objectStyle.objectBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonStyle.addonBorderRadiusTopRight ?? 0) : (objectStyle.objectBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonStyle.addonBorderRadiusBottomRight ?? 0) : (objectStyle.objectBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonStyle.addonBorderRadiusBottomLeft ?? 0) : (objectStyle.objectBorderRadiusBottomLeft ?? 0);
        const margin = useDesign ? (Number(addonStyle.addonMargin ?? 0) || 0) : 0;

        const baseStyles: string[] = [
            'position: absolute;',
            'inset: 0;',
            `margin: ${margin}px;`,
            'pointer-events: none;',
            'z-index: 20;',
            `border-radius: ${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`
        ];

        const foregroundNineSlice = fgNineSliceOn
            ? buildNineSliceBackgroundStyle(foregroundStyle, 'objectBg', { scaleBase: `${Math.max(windowWidth || 0, 1)}px` })
            : '';
        if (foregroundNineSlice) {
            baseStyles.push(foregroundNineSlice);
        } else {
            if (foregroundStyle.objectBackgroundImage) {
                let fgBgStyle = `background-image: url('${foregroundStyle.objectBackgroundImage}');`;
                if (getOptionBool(foregroundStyle.isObjectBackgroundRepeat, false)) {
                    fgBgStyle += ' background-repeat: repeat;';
                    if (foregroundStyle.objectBgTileSize && foregroundStyle.objectBgTileSize > 0) {
                        fgBgStyle += foregroundStyle.objectBgTileScale
                            ? ` background-size: calc(${foregroundStyle.objectBgTileSize} / 1920 * 100%);`
                            : ` background-size: ${foregroundStyle.objectBgTileSize}px;`;
                    }
                    if (foregroundStyle.objectBgTileShiftX || foregroundStyle.objectBgTileShiftY) {
                        fgBgStyle += ` background-position: ${foregroundStyle.objectBgTileShiftX ?? 0}px ${foregroundStyle.objectBgTileShiftY ?? 0}px;`;
                    }
                } else if (getOptionBool(foregroundStyle.isObjectBackgroundFitIn, false)) {
                    fgBgStyle += ' background-size: 100% 100%;';
                } else {
                    fgBgStyle += ' background-size: cover;';
                }
                baseStyles.push(fgBgStyle);
            }
            if (fgColorOn) {
                baseStyles.push(`background-color: ${hexToRgba(foregroundStyle.objectBgColor)};`);
            }
        }

        const foregroundOverlayCss = buildVignetteOverlayLayerCss(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: addonClientWidth,
            elementHeight: addonClientHeight,
            size: '100% 100%',
            position: '0 0'
        });
        const foregroundVignette = buildVignetteInsetShadow(foregroundStyle, 'objectBg', { viewportWidth: windowWidth });
        if (foregroundVignette && !foregroundOverlayCss) {
            baseStyles.push(`box-shadow: ${foregroundVignette};`);
        }
        const foregroundMask = buildVignetteMaskImage(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: addonClientWidth,
            elementHeight: addonClientHeight
        });
        const foregroundMaskComposite = getVignetteMaskComposite(foregroundStyle, 'objectBg');
        if (foregroundMask) {
            baseStyles.push(`-webkit-mask-image: ${foregroundMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${foregroundMaskComposite.webkit};`);
            baseStyles.push(`mask-image: ${foregroundMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${foregroundMaskComposite.standard};`);
        }

        const overlay = foregroundOverlayCss
            ? [
                'position: absolute;',
                'inset: 0;',
                `margin: ${margin}px;`,
                'pointer-events: none;',
                'z-index: 21;',
                `border-radius: ${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`,
                foregroundOverlayCss
            ].join(' ')
            : '';

        return { layer: baseStyles.join(' '), overlay };
    });
    let addonForegroundLayer = $derived.by(() => addonForegroundStyles.layer);
    let addonForegroundOverlayLayer = $derived.by(() => addonForegroundStyles.overlay);
    let addonTitleScale = $derived(resolveDynamicTextScale(textStyle, 'addonTitle', windowWidth));
    let addonTextScale = $derived(resolveDynamicTextScale(textStyle, 'addonText', windowWidth));
    let scoreTextScale = $derived(resolveDynamicTextScale(textStyle, 'scoreText', windowWidth));

    let addonTitle = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.addonTitle}'; font-size: calc(${textStyle.addonTitleTextSize}% * ${addonTitleScale}); text-align: ${textStyle.addonTitleAlign}; --icc-text-scale: ${addonTitleScale};`);
        if (!isEnabled && filterStyle.reqATitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterATitleColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterATitleColor));
        } else {
            styles.push(`color: ${hexToRgba(textStyle.addonTitleColor)};`);
        }
        styles.push(...buildTextAdvancedStyles(textStyle, 'addonTitle', { forDualLayer: true }));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            if (addonStyle.titlePaddingIsOn) {
                styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
            }
        } else if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let addonTitleDualLayer = $derived(shouldUseDualLayerText(textStyle, 'addonTitle'));
    let addonTitleOutline = $derived.by(() => {
        if (!addonTitleDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-line; font-family: '${textStyle.addonTitle}'; font-size: calc(${textStyle.addonTitleTextSize}% * ${addonTitleScale}); text-align: ${textStyle.addonTitleAlign}; color: transparent; --icc-text-scale: ${addonTitleScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'addonTitle'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            if (addonStyle.titlePaddingIsOn) {
                styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
            }
        } else if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }
        return styles.join(' ');
    });

    let addonText = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.addonText}'; text-align: ${textStyle.addonTextAlign}; font-size: calc(${textStyle.addonTextTextSize}% * ${addonTextScale}); --icc-text-scale: ${addonTextScale};`);
        if (!isEnabled && filterStyle.reqATextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterATextColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterATextColor));
        } else {
            styles.push(`color: ${hexToRgba(textStyle.addonTextColor)};`);
        }
        styles.push(...buildTextAdvancedStyles(textStyle, 'addonText', { forDualLayer: true }));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
        } else {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let addonTextDualLayer = $derived(shouldUseDualLayerText(textStyle, 'addonText'));
    let addonTextOutline = $derived.by(() => {
        if (!addonTextDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-wrap; font-family: '${textStyle.addonText}'; text-align: ${textStyle.addonTextAlign}; font-size: calc(${textStyle.addonTextTextSize}% * ${addonTextScale}); color: transparent; --icc-text-scale: ${addonTextScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'addonText'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
        } else {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }
        return styles.join(' ');
    });

    function getOptionBool(value: any, fallback = true): boolean {
        if (typeof value === 'boolean') return value;
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') {
            const normalized = value.trim().toLowerCase();
            if (!normalized) return fallback;
            if (normalized === '0' || normalized === 'false' || normalized === 'off' || normalized === 'no' || normalized === 'null' || normalized === 'undefined') {
                return false;
            }
            return true;
        }
        return fallback;
    }
    function isVignetteEnabled(source: any, prefix: string): boolean {
        if (!source || typeof source !== 'object') return false;
        return getOptionBool(source[`${prefix}VignetteIsOn`], false);
    }
    function isColoredVignetteEnabled(source: any, prefix: string): boolean {
        if (!isVignetteEnabled(source, prefix)) return false;
        const raw = String(source?.[`${prefix}VignetteType`] ?? 'colored').trim().toLowerCase();
        return !(raw === '1' || raw === 'transparent');
    }
    function addonHasColoredBackgroundVignette(): boolean {
        const useAddonBg = addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg');
        return useAddonBg
            ? isColoredVignetteEnabled(addonStyle, 'addonBg')
            : isColoredVignetteEnabled(backgroundStyle, 'objectBg');
    }
    function addonBackgroundVignetteAffectsText(): boolean {
        const useAddonBg = addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg');
        return useAddonBg
            ? getOptionBool(addonStyle.addonBgVignetteAffectText, true)
            : getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
    }
    function addonColoredBackgroundVignetteSkipsText(): boolean {
        return addonHasColoredBackgroundVignette() && !addonBackgroundVignetteAffectsText();
    }

    let addonImage = $derived.by(() => {
        let styles: string[] = [];
        let useDesign = addonImageStyle.useAddonImage;
        const imageMaskWidth = (isBackpack && addonImageClientWidth > 0) ? addonImageClientWidth : addonClientWidth;
        const imageMaskHeight = (isBackpack && addonImageClientHeight > 0) ? addonImageClientHeight : addonClientHeight;
        let suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const addonImgVignette = useDesign
            ? buildVignetteInsetShadow(addonImageStyle, 'addonImg', { viewportWidth: windowWidth })
            : buildVignetteInsetShadow(objectImageStyle, 'objectImg', { viewportWidth: windowWidth });
        const addonImgMask = useDesign
            ? buildVignetteMaskImage(addonImageStyle, 'addonImg', {
                viewportWidth: windowWidth,
                elementWidth: imageMaskWidth,
                elementHeight: imageMaskHeight
            })
            : buildVignetteMaskImage(objectImageStyle, 'objectImg', {
                viewportWidth: windowWidth,
                elementWidth: imageMaskWidth,
                elementHeight: imageMaskHeight
            });
        const addonImgMaskComposite = useDesign
            ? getVignetteMaskComposite(addonImageStyle, 'addonImg')
            : getVignetteMaskComposite(objectImageStyle, 'objectImg');
        const addonVignetteOverridesParent = addonStyle.useAddonDesign && getOptionBool(addonStyle.addonBgVignetteIsOn, false);
        const addonBgAffectsText = addonVignetteOverridesParent ? getOptionBool(addonStyle.addonBgVignetteAffectText, true) : true;
        let addonBgMaskForImage = '';
        let addonBgMaskForImageSize = '100% 100%';
        let addonBgMaskForImagePosition = '0 0';
        if (addonVignetteOverridesParent && !addonBgAffectsText) {
            let sharedWidth = addonClientWidth;
            let sharedHeight = addonClientHeight;
            let sharedOffsetX = 0;
            let sharedOffsetY = 0;
            if (isBackpack && imageMaskWidth > 0 && imageMaskHeight > 0) {
                sharedWidth = imageMaskWidth;
                sharedHeight = imageMaskHeight;
            } else {
                const addonRect = addonElement?.getBoundingClientRect();
                const imageRect = addonImageElement?.getBoundingClientRect();
                if (addonRect && imageRect && addonRect.width > 0 && addonRect.height > 0) {
                    sharedWidth = addonRect.width;
                    sharedHeight = addonRect.height;
                    sharedOffsetX = imageRect.left - addonRect.left;
                    sharedOffsetY = imageRect.top - addonRect.top;
                }
            }
            addonBgMaskForImage = buildVignetteMaskImage(addonStyle, 'addonBg', {
                viewportWidth: windowWidth,
                elementWidth: sharedWidth,
                elementHeight: sharedHeight
            });
            if (addonBgMaskForImage && sharedWidth > 0 && sharedHeight > 0) {
                addonBgMaskForImageSize = `${sharedWidth}px ${sharedHeight}px`;
                addonBgMaskForImagePosition = `${-sharedOffsetX}px ${-sharedOffsetY}px`;
            }
        }
        const addonBgMaskForImageComposite = getVignetteMaskComposite(addonStyle, 'addonBg');
        let sharedBgMaskForImage = '';
        let sharedBgMaskSize = '100% 100%';
        let sharedBgMaskPosition = '0 0';
        const sharedBgMaskForImageComposite = getVignetteMaskComposite(backgroundStyle, 'objectBg');
        if (!addonVignetteOverridesParent) {
            const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
            if (!objectBgAffectsText) {
                let sharedWidth = addonClientWidth;
                let sharedHeight = addonClientHeight;
                let sharedOffsetX = 0;
                let sharedOffsetY = 0;
                if (isBackpack && imageMaskWidth > 0 && imageMaskHeight > 0) {
                    sharedWidth = imageMaskWidth;
                    sharedHeight = imageMaskHeight;
                } else {
                    const choiceElement = getChoiceContainerElement();
                    const choiceRect = choiceElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (choiceRect && imageRect && choiceRect.width > 0 && choiceRect.height > 0) {
                        sharedWidth = choiceRect.width;
                        sharedHeight = choiceRect.height;
                        sharedOffsetX = imageRect.left - choiceRect.left;
                        sharedOffsetY = imageRect.top - choiceRect.top;
                    }
                }
                sharedBgMaskForImage = buildVignetteMaskImage(backgroundStyle, 'objectBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight
                });
                if (sharedBgMaskForImage && sharedWidth > 0 && sharedHeight > 0) {
                    sharedBgMaskSize = `${sharedWidth}px ${sharedHeight}px`;
                    sharedBgMaskPosition = `${-sharedOffsetX}px ${-sharedOffsetY}px`;
                }
            }
        }
        const finalAddonMasks = [addonImgMask, addonBgMaskForImage, sharedBgMaskForImage].filter(Boolean) as string[];
        const finalAddonImageMask = finalAddonMasks.join(', ');
        const hasAddonImgMask = !!addonImgMask;
        const hasAddonBgMaskForImage = !!addonBgMaskForImage;
        const hasSharedBgMaskForImage = !!sharedBgMaskForImage;
        const finalAddonMaskSizes: string[] = [];
        const finalAddonMaskPositions: string[] = [];
        if (hasAddonImgMask) {
            finalAddonMaskSizes.push('100% 100%');
            finalAddonMaskPositions.push('0 0');
        }
        if (hasAddonBgMaskForImage) {
            finalAddonMaskSizes.push(addonBgMaskForImageSize);
            finalAddonMaskPositions.push(addonBgMaskForImagePosition);
        }
        if (hasSharedBgMaskForImage) {
            finalAddonMaskSizes.push(sharedBgMaskSize);
            finalAddonMaskPositions.push(sharedBgMaskPosition);
        }
        const finalAddonImageMaskSize = finalAddonMaskSizes.length > 0 ? finalAddonMaskSizes.join(', ') : '100% 100%';
        const finalAddonImageMaskPosition = finalAddonMaskPositions.length > 0 ? finalAddonMaskPositions.join(', ') : '0 0';
        const finalAddonImageMaskComposite = (hasAddonImgMask && addonImgMaskComposite.standard === 'add')
            || (hasAddonBgMaskForImage && addonBgMaskForImageComposite.standard === 'add')
            || (hasSharedBgMaskForImage && sharedBgMaskForImageComposite.standard === 'add')
            ? { webkit: 'source-over', standard: 'add' }
            : { webkit: 'source-in', standard: 'intersect' };

        styles.push('display: block; width: 100%; position: relative; z-index: 0;');
        if (getImageSamplingNearestForField(addon, 'image', false)) {
            styles.push('image-rendering: crisp-edges; image-rendering: pixelated;');
        }
        if (useDesign) {
            if (addonImageStyle.addonImgObjectFillIsOn) {
                styles.push(`object-fit: ${addonImageStyle.addonImgObjectFillStyle};`);
                const imgHeight = choice.addonImgObjectFillHeight || objectImageStyle.addonImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px`);
                }
            }
            styles.push(`border-radius: ${addonImageStyle.addonImgBorderRadiusTopLeft}${suffix} ${addonImageStyle.addonImgBorderRadiusTopRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomLeft}${suffix};`);
            if (addonImageStyle.addonImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (addonImageStyle.addonImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || addonImageStyle.addonImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || addonImageStyle.addonImgBorderColor;
                styles.push(buildBorderCss(addonImageStyle.addonImgBorderWidth, addonImageStyle.addonImgBorderStyle, borderColor));
            }
        } else {
            if (objectImageStyle.objectImgObjectFillIsOn) {
                styles.push(`object-fit: ${objectImageStyle.objectImgObjectFillStyle};`);
                const imgHeight = row?.objectImgObjectFillHeight || objectImageStyle.objectImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px;`);
                }
            }
            styles.push(`border-radius: ${objectImageStyle.objectImgBorderRadiusTopLeft}${suffix} ${objectImageStyle.objectImgBorderRadiusTopRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomLeft}${suffix};`);
            if (objectImageStyle.objectImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (objectImageStyle.objectImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || objectImageStyle.objectImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || objectImageStyle.objectImgBorderColor;
                styles.push(buildBorderCss(objectImageStyle.objectImgBorderWidth, objectImageStyle.objectImgBorderStyle, borderColor));
            }
        }
        const inheritedObjectBypass = getOptionBool(objectImageStyle.objectImgBypassFiltersIsOn, getOptionBool(objectImageStyle.rowImgBypassFiltersIsOn, false));
        const bypassFilters = (useDesign
            ? getOptionBool(addonImageStyle.addonImgBypassFiltersIsOn, inheritedObjectBypass)
            : inheritedObjectBypass);
        const layerModeSourceMode: 'sel' | 'req' | 'unsel' = (!isEnabled || !addonEnabled)
            ? 'req'
            : (addon.isSelectable ? (addon.isActive ? 'sel' : 'unsel') : (isActive ? 'sel' : 'unsel'));
        const layerModeSourceValue = buildFilterValueForMode(layerModeSourceMode);
        const layerModeSourceFilter = layerModeSourceValue ? `filter:${layerModeSourceValue};` : '';
        if (addonImgVignette && !(bypassFilters && useChoiceLayerFilterMode)) {
            styles.push(`box-shadow: ${addonImgVignette};`);
        }
        if (bypassFilters) {
            styles.push('--choice-layer-bypass-image: 1;');
            const baseSourceFilter = addon.isSelectable ? addonFilter : (addonFilter || sharedChoiceFilter);
            const sourceFilter = useChoiceLayerFilterMode ? (layerModeSourceFilter || baseSourceFilter) : baseSourceFilter;
            if (useChoiceLayerFilterMode) {
                const inverseFilter = buildInverseFilterDeclaration(sourceFilter);
                const inverseFilterValue = inverseFilter
                    ? inverseFilter.replace(/^\s*filter\s*:\s*/i, '').replace(/;\s*$/i, '').trim()
                    : '';
                styles.push(`filter: ${inverseFilterValue || 'none'};`);
            } else {
                const inverseFilter = buildInverseFilterDeclaration(sourceFilter);
                if (inverseFilter) {
                    styles.push(inverseFilter);
                }
            }
        }
        if (finalAddonImageMask) {
            const isMultiMask = finalAddonImageMask.includes(',');
            if (isMultiMask) {
                styles.push(`-webkit-mask-image: ${finalAddonImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalAddonImageMaskSize}; -webkit-mask-position: ${finalAddonImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${finalAddonImageMaskComposite.webkit};`);
                styles.push(`mask-image: ${finalAddonImageMask}; mask-repeat: no-repeat; mask-size: ${finalAddonImageMaskSize}; mask-position: ${finalAddonImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${finalAddonImageMaskComposite.standard};`);
            } else {
                styles.push(`-webkit-mask-image: ${finalAddonImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalAddonImageMaskSize}; -webkit-mask-position: ${finalAddonImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box;`);
                styles.push(`mask-image: ${finalAddonImageMask}; mask-repeat: no-repeat; mask-size: ${finalAddonImageMaskSize}; mask-position: ${finalAddonImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box;`);
            }
        }

        return styles.join(' ');
    });
    let addonImageWrap = $derived.by(() => {
        const useDesign = addonImageStyle.useAddonImage;
        const width = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageWidth, 100)
            : resolveNumericStyle(objectImageStyle.objectImageWidth, 100);
        const marginTop = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageMarginTop, 0)
            : resolveNumericStyle(objectImageStyle.objectImageMarginTop, 0);
        const marginBottom = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageMarginBottom, 0)
            : resolveNumericStyle(objectImageStyle.objectImageMarginBottom, 0);
        return `position: relative; display: block; width: ${width}%; margin: ${marginTop}% auto ${marginBottom}% auto;`;
    });
    let addonImageOverlayStyle = $derived.by(() => {
        addonImageClientWidth;
        addonImageClientHeight;
        const useDesign = addonImageStyle.useAddonImage;
        const source = useDesign ? addonImageStyle : objectImageStyle;
        const prefix = useDesign ? 'addonImg' : 'objectImg';
        const overlayCss = buildVignetteOverlayLayerCss(source, prefix, {
            viewportWidth: windowWidth,
            elementWidth: addonImageClientWidth,
            elementHeight: addonImageClientHeight,
            size: '100% 100%',
            position: '0 0'
        });
        if (!overlayCss) return '';

        const suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const borderIsOn = useDesign ? addonImageStyle.addonImgBorderIsOn : objectImageStyle.objectImgBorderIsOn;
        const borderWidth = useDesign ? addonImageStyle.addonImgBorderWidth : objectImageStyle.objectImgBorderWidth;
        const inset = borderIsOn ? Math.max(0, Number(borderWidth ?? 0)) : 0;
        const tl = useDesign ? (addonImageStyle.addonImgBorderRadiusTopLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonImageStyle.addonImgBorderRadiusTopRight ?? 0) : (objectImageStyle.objectImgBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomRight ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomLeft ?? 0);

        const styles = [
            'position:absolute;',
            'z-index:2;',
            'pointer-events:none;',
            `inset:${inset}px;`,
            `border-radius:${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`
        ];
        styles.push(overlayCss);
        return styles.join(' ');
    });
    let addonImageSharedOverlayStyle = $derived.by(() => {
        addonImageClientWidth;
        addonImageClientHeight;
        addonClientWidth;
        addonClientHeight;
        let overlayCss = '';
        let sharedWidth = addonClientWidth;
        let sharedHeight = addonClientHeight;
        let sharedOffsetX = 0;
        let sharedOffsetY = 0;
        let size = '100% 100%';
        let position = '0 0';
        const useDesign = addonImageStyle.useAddonImage;

        if (addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg')) {
            const addonBgAffectsText = getOptionBool(addonStyle.addonBgVignetteAffectText, true);
            if (!addonBgAffectsText) {
                if (isBackpack && addonImageClientWidth > 0 && addonImageClientHeight > 0) {
                    sharedWidth = addonImageClientWidth;
                    sharedHeight = addonImageClientHeight;
                } else {
                    const addonRect = addonElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (addonRect && imageRect && addonRect.width > 0 && addonRect.height > 0) {
                        sharedWidth = addonRect.width;
                        sharedHeight = addonRect.height;
                        sharedOffsetX = imageRect.left - addonRect.left;
                        sharedOffsetY = imageRect.top - addonRect.top;
                    }
                }
                const hasSharedSize = sharedWidth > 0 && sharedHeight > 0;
                size = hasSharedSize ? `${sharedWidth}px ${sharedHeight}px` : '100% 100%';
                position = hasSharedSize ? `${-sharedOffsetX}px ${-sharedOffsetY}px` : '0 0';
                overlayCss = buildVignetteOverlayLayerCss(addonStyle, 'addonBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight,
                    size,
                    position
                });
            }
        } else {
            const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
            if (!objectBgAffectsText) {
                if (isBackpack && addonImageClientWidth > 0 && addonImageClientHeight > 0) {
                    sharedWidth = addonImageClientWidth;
                    sharedHeight = addonImageClientHeight;
                } else {
                    const choiceElement = getChoiceContainerElement();
                    const choiceRect = choiceElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (choiceRect && imageRect && choiceRect.width > 0 && choiceRect.height > 0) {
                        sharedWidth = choiceRect.width;
                        sharedHeight = choiceRect.height;
                        sharedOffsetX = imageRect.left - choiceRect.left;
                        sharedOffsetY = imageRect.top - choiceRect.top;
                    }
                }
                const hasSharedSize = sharedWidth > 0 && sharedHeight > 0;
                size = hasSharedSize ? `${sharedWidth}px ${sharedHeight}px` : '100% 100%';
                position = hasSharedSize ? `${-sharedOffsetX}px ${-sharedOffsetY}px` : '0 0';
                overlayCss = buildVignetteOverlayLayerCss(backgroundStyle, 'objectBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight,
                    size,
                    position
                });
            }
        }
        if (!overlayCss) return '';

        const suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const borderIsOn = useDesign ? addonImageStyle.addonImgBorderIsOn : objectImageStyle.objectImgBorderIsOn;
        const borderWidth = useDesign ? addonImageStyle.addonImgBorderWidth : objectImageStyle.objectImgBorderWidth;
        const inset = borderIsOn ? Math.max(0, Number(borderWidth ?? 0)) : 0;
        const tl = useDesign ? (addonImageStyle.addonImgBorderRadiusTopLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonImageStyle.addonImgBorderRadiusTopRight ?? 0) : (objectImageStyle.objectImgBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomRight ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomLeft ?? 0);

        const styles = [
            'position:absolute;',
            'z-index:3;',
            'pointer-events:none;',
            `inset:${inset}px;`,
            `border-radius:${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`
        ];
        styles.push(overlayCss);
        return styles.join(' ');
    });

    let scoreText = $derived.by(() => {
        let style: string[] = [];

        style.push(`font-family: '${textStyle.scoreText}'; font-size: calc(${textStyle.scoreTextSize}% * ${scoreTextScale}); text-align: ${textStyle.scoreTextAlign}; --icc-text-scale: ${scoreTextScale};`);
        if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.reqFilterSTextColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.selFilterSTextColor));
        } else {
            style.push(`color: ${hexToRgba(textStyle.scoreTextColor)};`);
        }
        style.push(...buildTextAdvancedStyles(textStyle, 'scoreText'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            style.push('position: relative; z-index: 1;');
        }

        return style.join(' ');
    });

    function addonWidthClass() {
        let addonWidth = (addon.addonWidth || 'col-12');
        let addonWidthNum = objectWidthToNum(addonWidth);
        let objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280) {
            return addonWidth;
        } else if ($winWidth > 720) {
            switch(addonWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return addonWidthNum === 1 ? 'col-12' : 'col-6';
        } else {
            return 'col-12';
        }
    }

    function copyTooltip(e: Event) {
        navigator.clipboard.writeText(addon.imageSourceTooltip).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(addon.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }

    function getAddonScrollPosition() {
        const scrollContainer = mainDiv
            || (addonElement?.closest('.s-main') as HTMLElement | null)
            || (document.scrollingElement as HTMLElement | null);
        const top = scrollContainer ? scrollContainer.scrollTop : (typeof window !== 'undefined' ? window.scrollY : 0);
        const left = scrollContainer ? scrollContainer.scrollLeft : (typeof window !== 'undefined' ? window.scrollX : 0);
        return { top, left };
    }

    function resolveAddonActivationTarget(e?: MouseEvent | PointerEvent): HTMLElement | null {
        const rawTarget = e && e.target && e.target instanceof HTMLElement ? e.target : null;
        if (!useFastMobilePressDetection || !e || typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') {
            return rawTarget;
        }
        const x = Number((e as MouseEvent).clientX);
        const y = Number((e as MouseEvent).clientY);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return rawTarget;
        const hits = document.elementsFromPoint(x, y);
        for (let i = 0; i < hits.length; i++) {
            const hit = hits[i];
            if (!(hit instanceof HTMLElement)) continue;
            if (hit.closest(fastTapForegroundPassthroughSelector)) continue;
            if (addonElement && !addonElement.contains(hit)) continue;
            return hit;
        }
        if (rawTarget && addonElement && addonElement.contains(rawTarget)) return rawTarget;
        return rawTarget;
    }

    function handleAddonClick(e: MouseEvent) {
        if (useFastMobilePressDetection) {
            const now = performance.now();
            if (now - addonLastFastTapActivationAt < fastTapDedupWindowMs || shouldSuppressGlobalFastTapClick(now)) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
        }
        activateObject(addon as SelectableAddon, row, e, true);
    }

    function handleAddonPointerDown(e: PointerEvent) {
        if (!useFastMobilePressDetection) return;
        if (e.button !== 0 || e.isPrimary === false) return;
        const currentTarget = e.currentTarget as HTMLElement | null;
        if (currentTarget && typeof currentTarget.setPointerCapture === 'function') {
            try {
                currentTarget.setPointerCapture(e.pointerId);
            } catch {
                // Ignore browsers that reject pointer capture.
            }
        }
        const scroll = getAddonScrollPosition();
        addonFastTapGesture = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startScrollTop: scroll.top,
            startScrollLeft: scroll.left,
            startedAt: performance.now()
        };
    }

    function handleAddonPointerMove(e: PointerEvent) {
        if (!useFastMobilePressDetection || !addonFastTapGesture) return;
        if (e.pointerId !== addonFastTapGesture.pointerId) return;
        const dx = Math.abs(e.clientX - addonFastTapGesture.startX);
        const dy = Math.abs(e.clientY - addonFastTapGesture.startY);
        if (dx > fastTapMoveThresholdPx || dy > fastTapMoveThresholdPx) {
            addonFastTapGesture = null;
        }
    }

    function handleAddonPointerCancel(e?: PointerEvent) {
        if (!useFastMobilePressDetection) return;
        const currentTarget = e?.currentTarget as HTMLElement | null;
        if (currentTarget && e && typeof currentTarget.hasPointerCapture === 'function' && currentTarget.hasPointerCapture(e.pointerId)) {
            try {
                currentTarget.releasePointerCapture(e.pointerId);
            } catch {
                // Ignore browsers that reject pointer release.
            }
        }
        addonFastTapGesture = null;
    }

    function handleAddonPointerUp(e: PointerEvent) {
        if (!useFastMobilePressDetection) return;
        const currentTarget = e.currentTarget as HTMLElement | null;
        if (currentTarget && typeof currentTarget.hasPointerCapture === 'function' && currentTarget.hasPointerCapture(e.pointerId)) {
            try {
                currentTarget.releasePointerCapture(e.pointerId);
            } catch {
                // Ignore browsers that reject pointer release.
            }
        }
        const gesture = addonFastTapGesture;
        if (!gesture || e.pointerId !== gesture.pointerId) return;
        addonFastTapGesture = null;
        const now = performance.now();
        const duration = now - gesture.startedAt;
        const dx = Math.abs(e.clientX - gesture.startX);
        const dy = Math.abs(e.clientY - gesture.startY);
        const scroll = getAddonScrollPosition();
        const scrolled = Math.abs(scroll.top - gesture.startScrollTop) > 2 || Math.abs(scroll.left - gesture.startScrollLeft) > 2;
        if (dx > fastTapMoveThresholdPx || dy > fastTapMoveThresholdPx || scrolled || duration > fastTapDurationThresholdMs) return;
        e.preventDefault();
        armGlobalFastTapClickSuppression(now);
        activateObject(addon as SelectableAddon, row, e, true);
        addonLastFastTapActivationAt = now;
    }

    function activateObject(localChoice: SelectableAddon, localRow: Row, e?: MouseEvent | PointerEvent, isManually: boolean = false) {
        const target = resolveAddonActivationTarget(e);
        let origRow = localRow;
        const requirementsMet = checkRequirements(localChoice.requireds)
            && checkAllScriptRequirements(localChoice, undefined, choiceRaw)
            && (!localChoice.requirementScript || checkScriptRequirement(localChoice.requirementScript, undefined, choiceRaw));

        options.isOverDlg = false;
        options.isOverImg = false;

        if (localRow.isResultRow || localRow.isGroupRow) {
            const cMap = choiceMap.get(localChoice.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (localChoice.isSelectableMultiple) {
            if (localChoice.id === addon.id && localChoice.allowSelectByClick && Number(localChoice.multipleUseVariable ?? 0) === Number(localChoice.numMultipleTimesMinus ?? 0)) {
                if (!requirementsMet || localRow.isInfoRow || (isManually && localChoice.isNotSelectable) || localChoice.forcedActivated) return;
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'addon-')) return;
                }

                selectedOneMore(localChoice, origRow, options);
            }
        } else {
            if (requirementsMet && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable) && !localChoice.forcedActivated) {
                if (localChoice.isActive) {
                    if (!localChoice.selectOnce && !localChoice.isAutoActive) deselectObject(localChoice, origRow, options);
                } else {
                    selectObject(localChoice, origRow, options);
                }
            }
        }
    }
</script>

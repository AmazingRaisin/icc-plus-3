{#if isShown}
    <div class={objectWidthClass()} style={objectWidthClampStyle()}>
        <div class:fullHeight={fullHeight} class="d-flex">
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="row row-{row.id} choice-{choice.id} {isActive ? 'choice-selected' : 'choice-unselected'} {isEnabled ? 'choice-enabled' : 'choice-disabled'} {(isActive && filterStyle.selOverlayOnImage) || (!isEnabled && filterStyle.reqOverlayOnImage) ? 'bg-overlay ' : ''}w-100" style="{objectBackground}{choice.isFreeFormChoice ? ' position: relative;' : ''}" onclickcapture={(e) => activateObject(choice, row, e, true)}>
                {#if choice.template >= 4 || choice.template === 1 || windowWidth <= 1280 || row.choicesShareTemplate}
                    {#if choice.isFreeFormChoice && choice.freeFormData}
                        <FreeFormViewer data={choice.freeFormData} overlay={true} />
                    {/if}
                    <div class="d-column w-100 p-0 align-items-center" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice ? ' position: relative; z-index: 1; background: transparent;' : ''}">
                        {#if row.resultShowRowTitle}
                            {#key oriTitleKey}
                                <div class="col-12" style={scoreText}>
                                    {@html DOMPurify.sanitize(oriTitleKey, sanitizeArg)}
                                </div>
                            {/key}
                        {/if}
                        {#if (choice.template === 1 || windowWidth <= 1280 || row.choicesShareTemplate) && choice.image && !row.objectImageRemoved}
                            {#if choice.imageSourceTooltip}
                                <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                        <div class="w-100" style="{choice.isFreeFormChoice ? 'position: relative; z-index: 1;' : ''}">
                            {#if choice.title !== '' && !row.objectTitleRemoved}
                                {#key choiceTitleKey}
                                    <h3 class="m-0" style={objectTitle}>
                                        {@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}
                                    </h3>
                                {/key}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                {#each choice.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} />
                                {/each}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                {#each scriptReqTitles as scriptReqTitle, scriptReqIdx (`${scriptReqIdx}:${scriptReqTitle}`)}
                                        <div class="col req text-prewrap" style={scoreText}>
                                            {@html DOMPurify.sanitize(scriptReqTitle, sanitizeArg)}
                                        </div>
                                {/each}
                                {#each choice.requireds as required}
                                    <ObjectRequired required={required} scoreText={scoreText} />
                                {/each}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 5 && windowWidth > 1280 && choice.image && !row.objectImageRemoved}
                                {#if choice.imageSourceTooltip}
                                    <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                            {/if}
                            {#if choice.text !== '' && !row.objectTextRemoved}
                                {#key choiceTextKey}
                                    <p class="mb-0" style={objectText}>
                                        {@html DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                    </p>
                                {/key}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 4 && windowWidth > 1280 && choice.image && !row.objectImageRemoved}
                                {#if choice.imageSourceTooltip}
                                    <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                            {/if}
                        </div>
                        {#if nAddons}
                            <div class="row g-0 p-0 w-100{addonJustify}">
                                {#each nAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                        {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                            <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                        {/if}
                    </div>
                    {#if sAddons}
                        <div class="row g-0 p-0 w-100{addonJustify}">
                            {#each sAddons as addon, i}
                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                {/if}
                            {/each}
                        </div>
                    {/if}
                {:else}
                    {#if choice.template === 2}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice ? ' position: relative; z-index: 1;' : ''}">
                            <div class="col p-0 text-center" style="max-width: {choiceImageBoxWidth}%">
                                {#if choice.image && !row.objectImageRemoved}
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                {/if}
                            </div>
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}<h2 class="mb-0" style={objectTitle}>{@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}</h2>{/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                    {#each choice.scores as score}
                                        <ObjectScore score={score} row={row} choice={choice} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                    {#each scriptReqTitles as scriptReqTitle, scriptReqIdx (`${scriptReqIdx}:${scriptReqTitle}`)}
                                            <div class="col req text-prewrap" style={scoreText}>
                                                {@html DOMPurify.sanitize(scriptReqTitle, sanitizeArg)}
                                            </div>
                                    {/each}
                                    {#each choice.requireds as required}
                                        <ObjectRequired required={required} scoreText={scoreText} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <p class="mb-0" style={objectText}>
                                            {@html DOMPurify.sanitize(replaceText(choice.text), sanitizeArg)}
                                        </p>
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !choice.useSeperateAddon}
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                {/if}
                            </div>
                            {#if choice.useSeperateAddon}
                                <div class="col-12 text-center">
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        {#if sAddons}
                            <div class="row g-0 p-0 col w-100{addonJustify}">
                                {#each sAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                    {:else if choice.template === 3}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice ? ' position: relative; z-index: 1;' : ''}">
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}<h2 class="mb-0" style={objectTitle}>{@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}</h2>{/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                    {#each choice.scores as score}
                                        <ObjectScore score={score} row={row} choice={choice} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                    {#each scriptReqTitles as scriptReqTitle, scriptReqIdx (`${scriptReqIdx}:${scriptReqTitle}`)}
                                            <div class="col req text-prewrap" style={scoreText}>
                                                {@html DOMPurify.sanitize(scriptReqTitle, sanitizeArg)}
                                            </div>
                                    {/each}
                                    {#each choice.requireds as required}
                                        <ObjectRequired required={required} scoreText={scoreText} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <p class="mb-0" style={objectText}>
                                            {@html DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                        </p>
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !choice.useSeperateAddon}
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                {/if}
                            </div>
                            <div class="col p-0 text-center" style="max-width: {choiceImageBoxWidth}%">
                                {#if choice.image && !row.objectImageRemoved}
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                {/if}
                            </div>
                            {#if choice.useSeperateAddon}
                                <div class="col-12 text-center">
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        {#if sAddons}
                            <div class="row g-0 p-0 col w-100{addonJustify}">
                                {#each sAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                    {/if}
                {/if}
            </div>
        </div>
    </div>
{/if}

<script lang="ts">
    import DOMPurify from 'dompurify';
    import ObjectAddon from './Object/ObjectAddon.svelte';
    import ObjectMultiChoice from './Object/ObjectMultiChoice.svelte';
    import ObjectRequired from './Object/ObjectRequired.svelte';
    import ObjectScore from './Object/ObjectScore.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
	import type { BgStyles, Choice, ChoiceOptions, Filters, Row } from '$lib/store/types';
	import { app as appRaw, choiceMap, getStyling, checkRequirements, checkAllScriptRequirements, sanitizeArg, replaceText, objectWidthToNum, snackbarVariables, winWidth, hexToRgba, selectObject, deselectObject, selectedOneMore, selectedOneLess, wordDialog, closestByClassPrefix, isElementVisible, checkScriptRequirement, resolveField, getExpressionProxy } from '$lib/store/store.svelte';
    import FreeFormViewer from '$lib/creator/FreeForm/FreeFormViewer.svelte';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';

    export { activateObject, options };
    
    const { row: rowRaw, choice: choiceRaw, windowWidth, preloadImages = false, isBackpack, mainDiv, isSearch = false }: { row: Row, choice: Choice, index: number, windowWidth: number, preloadImages?: boolean, isBackpack?: boolean, mainDiv?: HTMLDivElement, isSearch?: boolean } = $props();
    const linkedObjects: string[] = [];
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: false, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    let choice = $derived(getExpressionProxy(choiceRaw));
    const nAddons = $derived.by(() => {
        if (choice.addons && choice.addons.length > 0) {
            const addons = choice.addons.filter(item => item.isSelectable !== true);
            if (addons.length > 0) {
                return addons;
            }
        }
        return null;
    });
    const sAddons = $derived.by(() => {
        if (choice.addons && choice.addons.length > 0) {
            const addons = choice.addons.filter(item => item.isSelectable === true);
            if (addons.length > 0) {
                return addons;
            }
        }
        return null;
    });

    let firstAddonIndex = $derived.by(() => {
        if (nAddons) {
            for (let i = 0; i < nAddons.length; i++) {
                const addon = nAddons[i];
                if (app.showAllAddons > 0 || !addon.skipIndex && (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))) {
                    return i;
                }
            }
        }
        if (sAddons) {
            for (let i = 0; i < sAddons.length; i++) {
                const addon = sAddons[i];
                if (app.showAllAddons > 0 || !addon.skipIndex && (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))) {
                    return i;
                }
            }
        }
        return -1;
    });
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row, choice));
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let choiceImageBoxWidth = $derived(typeof objectImageStyle.objectImageBoxWidth !== 'undefined' ? objectImageStyle.objectImageBoxWidth : 50);

    let isEnabled = $derived.by(() => {
        return checkRequirements(choice.requireds) && checkAllScriptRequirements(choice);
    });
    let isShown = $derived.by(() => {
        if (isSearch) return true;
        if (!isElementVisible(choice)) return false;
        if (choice.isActive) {
            return !filterStyle.selFilterVisibleIsOn;
        } else if (!isEnabled) {
            return !filterStyle.reqFilterVisibleIsOn
        }
        return !filterStyle.unselFilterVisibleIsOn;
    });
    let addonJustify = $derived.by(() => {
        const justify = resolveField(choice, 'addonJustify', choice.addonJustify);
        return justify ? ` justify-${justify}` : '';
    });
    let isActive = $derived(choice.isActive);
    let fullHeight = $derived(objectStyle.objectHeight && !isSearch);
    let oriRow = $derived.by(() => {
        if (row.isResultRow) {
            const cMap = choiceMap.get(choice.id);
            if (typeof cMap !== 'undefined') {
                return cMap.row;
            }
        }
        return row;
    });
    let objectTitle = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.objectTitle}'; font-size: ${textStyle.objectTitleTextSize}%; text-align: ${textStyle.objectTitleAlign};`);
        if (isActive && filterStyle.selCTitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterCTitleColor)};`);
        } else if (!isEnabled && filterStyle.reqCTitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterCTitleColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTitleColor)};`);
        }
        if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let oriTitleKey = $derived(replaceText(oriRow.title !== '' ? oriRow.title : oriRow.debugTitle || ''));
    let choiceTitleKey = $derived(replaceText(choice.title));
    let choiceTextKey = $derived(replaceText(choice.text));
    function shouldShowScriptReqText(rs: any) {
        if (!rs || !rs.showRequired) return false;
        if (rs.hideRequired) return !checkScriptRequirement(rs);
        if (rs.hideRequired2) return checkScriptRequirement(rs);
        return true;
    }
    function getScriptReqText(rs: any) {
        if (!rs) return '';
        if (rs.customTextIsOn && rs.customText) return replaceText(rs.customText);
        return replaceText(`${rs.beforeText || ''}${rs.script || ''}${rs.afterText || ''}`);
    }
    let scriptReqTitles = $derived.by(() => {
        const result: string[] = [];
        const allScripts = [];
        if (choice.requirementScript) allScripts.push(choice.requirementScript);
        if (choice.requirementScripts) allScripts.push(...choice.requirementScripts);
        for (const rs of allScripts) {
            if (shouldShowScriptReqText(rs)) {
                const txt = getScriptReqText(rs);
                if (txt) result.push(txt);
            }
        }
        return result;
    });

    let multiChoiceCounter = $derived.by(() => {
        if (choice.hideMultipleCounter) {
            return isEnabled;
        }

        return true;
    });

    let objectText = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.objectText}'; text-align: ${textStyle.objectTextAlign}; font-size: ${textStyle.objectTextTextSize}%;`);
        if (isActive && filterStyle.selCTextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterCTextColor)};`);
        } else if (!isEnabled && filterStyle.reqCTextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterCTextColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTextColor)};`);
        }
        styles.push(`padding: ${objectStyle.objectTextPadding}px;`);

        return styles.join(' ');
    });
    
    let objectBackground = $derived.by(() => {
        const suffix = objectStyle.objectBorderRadiusIsPixels ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};

        if (objectStyle.objectBorderImage) {
            bgStyles.borderImage = `border-image: url('${objectStyle.objectBorderImage}') ${objectStyle.objectBorderImageSliceTop} ${objectStyle.objectBorderImageSliceRight} ${objectStyle.objectBorderImageSliceBottom} ${objectStyle.objectBorderImageSliceLeft} / ${objectStyle.objectBorderImageWidth}px ${objectStyle.objectBorderImageRepeat}; border-style: solid; padding: ${objectStyle.objectBorderImageWidth}px;`;
        }
        const objectNineSliceBg = buildNineSliceBackgroundStyle(backgroundStyle, 'objectBg', { scaleBase: `${Math.max(windowWidth || 0, 1)}px` });
        if (objectNineSliceBg) {
            bgStyles.bgImage = objectNineSliceBg;
        } else {
            if (backgroundStyle.objectBackgroundImage) {
                let objBgStyle = `background-image: url('${backgroundStyle.objectBackgroundImage}');`;
                if (backgroundStyle.isObjectBackgroundRepeat) {
                    objBgStyle += ' background-repeat: repeat;';
                    if (backgroundStyle.objectBgTileSize && backgroundStyle.objectBgTileSize > 0) {
                        objBgStyle += backgroundStyle.objectBgTileScale
                            ? ` background-size: calc(${backgroundStyle.objectBgTileSize} / 1920 * 100%);`
                            : ` background-size: ${backgroundStyle.objectBgTileSize}px;`;
                    }
                    if (backgroundStyle.objectBgTileShiftX || backgroundStyle.objectBgTileShiftY) {
                        objBgStyle += ` background-position: ${backgroundStyle.objectBgTileShiftX ?? 0}px ${backgroundStyle.objectBgTileShiftY ?? 0}px;`;
                    }
                } else if (backgroundStyle.isObjectBackgroundFitIn) {
                    objBgStyle += ' background-size: 100% 100%;';
                } else {
                    objBgStyle += ' background-size: cover;';
                }
                bgStyles.bgImage = objBgStyle;
            }
            if (backgroundStyle.objectBgColorIsOn) {
                bgStyles.bgColor = `background-color: ${hexToRgba(backgroundStyle.objectBgColor)};`;
            }
        }
        // Non-overlay filter background colors are meant to replace the object background image.
        if ((isActive && filterStyle.selBgColorIsOn && !filterStyle.selOverlayOnImage) || (!isActive && !isEnabled && filterStyle.reqBgColorIsOn && !filterStyle.reqOverlayOnImage)) {
            bgStyles.bgImage = 'background-image: none;';
        }
        bgStyles.margin = `margin: ${objectStyle.objectMargin}px;`;
        const objectMinHeight = Math.max(0, Number(objectStyle.objectMinHeight ?? 0) || 0);
        const objectMaxHeight = Math.max(0, Number(objectStyle.objectMaxHeight ?? 0) || 0);
        if (objectMinHeight > 0) {
            bgStyles.minHeight = `min-height: ${objectMinHeight}px;`;
        }
        if (objectMaxHeight > 0) {
            bgStyles.maxHeight = `max-height: ${objectMaxHeight}px;`;
            bgStyles.overflowY = 'overflow-y: auto;';
        }
        bgStyles.borderRadius = `border-radius: ${objectStyle.objectBorderRadiusTopLeft}${suffix} ${objectStyle.objectBorderRadiusTopRight}${suffix} ${objectStyle.objectBorderRadiusBottomRight}${suffix} ${objectStyle.objectBorderRadiusBottomLeft}${suffix};`;
        if (objectStyle.objectOverflowIsOn) {
            bgStyles.overflow = `overflow: hidden;`;
        }
        if (objectStyle.objectBorderIsOn || (isActive && filterStyle.selBorderColorIsOn) || (!isEnabled && filterStyle.reqBorderColorIsOn)) {
            let borderColor = objectStyle.objectBorderColor;
            
            if (isActive && filterStyle.selBorderColorIsOn) {
                borderColor = filterStyle.selFilterBorderColor;
            } else if (!isEnabled && filterStyle.reqBorderColorIsOn) {
                borderColor = filterStyle.reqFilterBorderColor;
            }
            bgStyles.border = `border: ${objectStyle.objectBorderWidth}px ${objectStyle.objectBorderStyle} ${hexToRgba(borderColor)};`;
        }
        if (objectStyle.objectDropShadowIsOn) {
            if (objectStyle.objectUseBoxShadowIsOn) {
                bgStyles.boxShadow = `box-shadow: ${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${objectStyle.objectDropShadowSpread}px ${hexToRgba(objectStyle.objectDropShadowColor)};`;
            } else {
                if (sAddons) {
                    bgStyles.filter = `filter: drop-shadow(${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${hexToRgba(objectStyle.objectDropShadowColor)})`;
                } else {
                    filters.dropShadow = ` drop-shadow(${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${hexToRgba(objectStyle.objectDropShadowColor)})`;
                }
            }
        }

        if (!sAddons) {
            setFilters(bgStyles, filters);
        }
        if (Object.keys(filters).length > 0) {
            bgStyles.filter = `filter:${Object.values(filters).join('')};`;
        }
        
        return Object.values(bgStyles).join(' ');
    });

    let objectFilter = $derived.by(() => {
        const bgStyles: BgStyles = {};
        const filters: Filters = {};

        setFilters(bgStyles, filters);
        if (Object.keys(filters).length > 0) {
            bgStyles.filter = `filter:${Object.values(filters).join('')};`;
        }
        
        return Object.values(bgStyles).join(' ');
    });

    let objectImage = $derived.by(() => {
        let styles: string[] = [];
        const suffix = objectImageStyle.objectImgBorderRadiusIsPixels ? 'px' : '%';

        styles.push(`width: ${objectImageStyle.objectImageWidth}%; margin-top: ${objectImageStyle.objectImageMarginTop}%; margin-bottom: ${objectImageStyle.objectImageMarginBottom}%;`);
        if (objectImageStyle.objectImgObjectFillIsOn) {
            styles.push(`object-fit: ${objectImageStyle.objectImgObjectFillStyle};`);
            const imgHeight = row.objectImgObjectFillHeight || objectImageStyle.objectImgObjectFillHeight;
            if (imgHeight) {
                styles.push(`height: ${imgHeight}px;`);
            }
        }
        styles.push(`border-radius: ${objectImageStyle.objectImgBorderRadiusTopLeft}${suffix} ${objectImageStyle.objectImgBorderRadiusTopRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomLeft}${suffix};`);
        if (objectImageStyle.objectImgOverflowIsOn) {
            styles.push(`overflow: hidden;`);
        }
        if (objectImageStyle.objectImgBorderIsOn) {
            let borderColor = objectImageStyle.objectImgBorderColor;
            if (isActive && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) {
                borderColor = filterStyle.selFilterImgBorderColor;
            } else if (!isEnabled && filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) {
                borderColor = filterStyle.reqFilterImgBorderColor;
            }
            styles.push(`border: ${objectImageStyle.objectImgBorderWidth}px ${objectImageStyle.objectImgBorderStyle} ${hexToRgba(borderColor)};`);
        }

        return styles.join(' ');
    });

    let scoreText = $derived.by(() => {
        let style: string[] = [];

        style.push(`font-family: '${textStyle.scoreText}'; font-size: ${textStyle.scoreTextSize}%; text-align: ${textStyle.scoreTextAlign};`);
        if (choice.isActive && filterStyle.selScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.selFilterSTextColor)}`);
        } else if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.reqFilterSTextColor)}`);
        } else {
            style.push(`color: ${hexToRgba(textStyle.scoreTextColor)};`);
        }

        return style.join(' ');
    });

    $effect(() => {
        if (mainDiv) options.mainDiv = mainDiv;
        if (isBackpack) options.isBackpack = isBackpack;
    });

    function setFilters(bgStyles: BgStyles, filters: Filters) {
        if (isEnabled || isActive) {
            if (isActive) {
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
                if (filterStyle.selBgColorIsOn) {
                    const overlayColor = hexToRgba(filterStyle.selFilterBgColor);
                    if (filterStyle.selOverlayOnImage) {
                        bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                    } else {
                        bgStyles.bgColor = `background-color: ${overlayColor};`;
                    }
                }
                if (objectStyle.objectGradientIsOn) {
                    bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradientOnSelect});`;
                }
            } else {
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
                if (objectStyle.objectGradientIsOn) {
                    bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradient});`;
                }
            }
            if (isEnabled && app.isPointerCursor && !choice.isNotSelectable && (!choice.isSelectableMultiple || (choice.allowSelectByClick && choice.multipleUseVariable === 0))) {
                bgStyles.cursor = `cursor: pointer;`;
            }
        } else {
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
            if (filterStyle.reqBgColorIsOn) {
                const overlayColor = hexToRgba(filterStyle.reqFilterBgColor);
                if (filterStyle.reqOverlayOnImage) {
                    bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                } else {
                    bgStyles.bgColor = `background-color: ${overlayColor};`;
                }
            }
            if (objectStyle.objectGradientIsOn) {
                bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradientOnReq});`;
            }
        }
    }

    function objectWidthClass() {
        if (isSearch) return 'col-sm-6 col-12';
        let choiceObjectWidth = resolveField(choice, 'objectWidth', choice.objectWidth);
        let rowObjectWidth = resolveField(row, 'objectWidth', row.objectWidth);
        let objectWidth = (choiceObjectWidth || rowObjectWidth);
        let objectWidthNum = objectWidthToNum(objectWidth);
        let objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280) {
            return objectWidth;
        } else if ($winWidth > 720) {
            switch(objectWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return objectWidthNum === 1 ? 'col-12' : 'col-6';
        } else {
            return 'col-12';
        }
    }

    function widthClassToPercent(widthClass: string): number | undefined {
        if (!widthClass) return;
        for (const cls of widthClass.split(/\s+/)) {
            if (!cls) continue;
            switch (cls) {
                case 'w-20': return 20;
                case 'w-14': return 100 / 7;
                case 'w-12': return 12.5;
                case 'w-11': return 100 / 9;
                case 'w-10': return 10;
                case 'w-9': return 100 / 11;
            }
            const match = cls.match(/^col(?:-[a-z]+)?-(\d{1,2})$/);
            if (match) {
                const cols = Number(match[1]);
                if (cols > 0 && cols <= 12) return cols / 12 * 100;
            }
        }
    }

    function objectWidthClampStyle() {
        if (isSearch) return '';
        const maxPct = Math.max(0, Number(objectStyle.objectMaxScreenWidthPercent ?? 0) || 0);
        if (maxPct <= 0) return '';
        const basePct = widthClassToPercent(objectWidthClass());
        if (!basePct || maxPct >= basePct) return '';
        const appliedPct = Number(Math.min(basePct, maxPct).toFixed(4));
        return `flex: 0 0 ${appliedPct}% !important; max-width: ${appliedPct}% !important;`;
    }

    function activateObject(localChoice: Choice, localRow: Row, e?: MouseEvent, isManually: boolean = false) {
        const target = e && e.target ? e.target as HTMLElement : null
        let origRow = localRow;

        options.isOverDlg = false;
        options.isOverImg = false;

        if (target && localChoice.isActive && localChoice.addons && localChoice.addons.length > 0) {
            if (closestByClassPrefix(target, 'addon-', 'addon')) return;
        }

        if (localRow.isResultRow || localRow.isGroupRow) {
            const cMap = choiceMap.get(localChoice.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (localChoice.isSelectableMultiple) {
            if (localChoice.id === choice.id && localChoice.allowSelectByClick && localChoice.multipleUseVariable === 0) {
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'choice-')) return;
                }

                selectedOneMore(localChoice, origRow, options);
            }
        } else {
            if (checkRequirements(localChoice.requireds) && checkScriptRequirement(localChoice.requirementScript) && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable) && !localChoice.forcedActivated) {
                if (localChoice.isActive) {
                    if (!localChoice.selectOnce) deselectObject(localChoice, origRow, options);
                } else {
                    selectObject(localChoice, origRow, options);
                }
            }
        }
    }

    function copyTooltip(e: Event) {
        navigator.clipboard.writeText(choice.imageSourceTooltip).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(choice.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }
</script>

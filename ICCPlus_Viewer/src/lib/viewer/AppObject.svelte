{#if isShown}
    <div class={objectWidthClass()} style={objectWidthClampStyle()}>
        <div class:fullHeight={fullHeight} class="d-flex">
            <div class="w-100" style={objectOuterWrapStyle}>
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="row g-0 row-{row.id} choice-{choice.id} {isActive ? 'choice-selected' : 'choice-unselected'} {isEnabled ? 'choice-enabled' : 'choice-disabled'} {choiceOuterOverlayClass}w-100" data-choice-id={choice.id} bind:this={objectElement} bind:clientWidth={objectClientWidth} bind:clientHeight={objectClientHeight} style="{objectBackground}{fullHeight ? ' height: 100%;' : ''}{choice.isFreeFormChoice ? ' position: relative;' : ''}{useChoiceLayerFilterMode ? ' position: relative;' : ''}{objectRowLayoutStyle}{choiceFastTapTouchActionStyle}" onclickcapture={handleChoiceClick} onpointerdown={handleChoicePointerDown} onpointermove={handleChoicePointerMove} onpointerup={handleChoicePointerUp} onpointercancel={handleChoicePointerCancel} onlostpointercapture={handleChoicePointerCancel}>
                {#snippet choiceLayerContent()}
                <div bind:clientHeight={choiceSharedSectionClientHeight} class="w-100 choice-filter-shared-section" style={`${!useChoiceLayerFilterMode && applyChoicePageAreaFilter ? objectFilter : ''}${choicePageStackStyle}${choiceSharedSectionStyle}`}>
                {#if objectBackgroundLayer}
                    <div class="choice-bg-layer" style={objectBackgroundLayer}></div>
                {/if}
                {#if objectBackgroundOverlayLayer}
                    <div style={objectBackgroundOverlayLayer}></div>
                {/if}
                <div class={objectInnerContainerClass} style={(choiceHasSelectableAddons || choicePagesEnabled || (useChoiceLayerFilterMode && choiceHasAnyAddons)) ? objectInnerContainerStyle : ''}>
                {#if objectInnerBackgroundLayerStyle}
                    <div class="choice-inner-bg-layer" style={objectInnerBackgroundLayerStyle}></div>
                {/if}
                {#if objectInnerBackgroundOverlayStyle}
                    <div style={objectInnerBackgroundOverlayStyle}></div>
                {/if}
                <div class="w-100" style={choicePageContentStyle}>
                {#if choicePagesEnabled && activeChoicePageAddon}
                    <div class="row g-0 p-0 w-100{addonJustify}" style={choicePageAddonRowStyle}>
                        <ObjectAddon row={row} choice={choice} addon={activeChoicePageAddon} index={getAddonRenderIndex(activeChoicePageAddon, 0, !!activeChoicePageAddon?.isSelectable)} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={true} isBackpack={isBackpack} fillContainerHeight={true} choiceClientWidth={objectClientWidth} choiceClientHeight={objectClientHeight} mainDiv={mainDiv} useChoiceLayerFilterMode={useChoiceLayerFilterMode} useChoiceLayerFilterClipping={useChoiceLayerAddonIsolation} />
                    </div>
                {:else if choice.template === 1 || choice.template === 4 || choice.template === 5 || row.choicesShareTemplate}
                    {#if choice.isFreeFormChoice && choice.freeFormData}
                        <FreeFormViewer data={choice.freeFormData} overlay={true} />
                    {/if}
                    <div class="d-column w-100 p-0 align-items-center" style="{choice.isFreeFormChoice ? ' position: relative; z-index: 1; background: transparent;' : ''}">
                        {#if row.resultShowRowTitle}
                            {#key oriTitleKey}
                                <div class="col-12" style={scoreText}>
                                    {@html DOMPurify.sanitize(oriTitleKey, sanitizeArg)}
                                </div>
                            {/key}
                        {/if}
                        {#if (choice.template === 1 || row.choicesShareTemplate) && choice.image && !row.objectImageRemoved}
                            <div bind:this={objectImageElement} bind:clientWidth={objectImageClientWidth} bind:clientHeight={objectImageClientHeight} style={objectImageWrap}>
                                {#if choice.imageSourceTooltip}
                                    <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                                {#if objectImageOverlayStyle}
                                    <div style={objectImageOverlayStyle}></div>
                                {/if}
                            </div>
                        {/if}
                        <div class="w-100" style="{choice.isFreeFormChoice ? 'position: relative; z-index: 1;' : ''}">
                            {#if choice.title !== '' && !row.objectTitleRemoved}
                                {#key choiceTitleKey}
                                    <LayeredRichText
                                        tag="h3"
                                        className="m-0"
                                        dualLayer={objectTitleDualLayer}
                                        style={objectTitle}
                                        fillStyle={objectTitle}
                                        outlineStyle={objectTitleOutline}
                                        html={DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}
                                    />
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
                                    <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                                {/each}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 5 && choice.image && !row.objectImageRemoved}
                                <div bind:this={objectImageElement} bind:clientWidth={objectImageClientWidth} bind:clientHeight={objectImageClientHeight} style={objectImageWrap}>
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                    {#if objectImageOverlayStyle}
                                        <div style={objectImageOverlayStyle}></div>
                                    {/if}
                                </div>
                            {/if}
                            {#if choice.text !== '' && !row.objectTextRemoved}
                                {#key choiceTextKey}
                                    <LayeredRichText
                                        tag="p"
                                        className="mb-0"
                                        dualLayer={objectTextDualLayer}
                                        style={objectText}
                                        fillStyle={objectText}
                                        outlineStyle={objectTextOutline}
                                        html={DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                    />
                                {/key}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 4 && choice.image && !row.objectImageRemoved}
                                <div bind:this={objectImageElement} bind:clientWidth={objectImageClientWidth} bind:clientHeight={objectImageClientHeight} style={objectImageWrap}>
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                    {#if objectImageOverlayStyle}
                                        <div style={objectImageOverlayStyle}></div>
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        {#if nAddons && !choicePagesEnabled}
                            <div class="row g-0 p-0 w-100{addonJustify}" style={choiceAddonRowStyle}>
                                {#each nAddons as addon, i}
                                    {#if shouldDisplayAddon(addon)}
                                        <ObjectAddon row={row} choice={choice} addon={addon} index={getAddonRenderIndex(addon, i, false)} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} choiceClientWidth={objectClientWidth} choiceClientHeight={objectClientHeight} mainDiv={mainDiv} useChoiceLayerFilterMode={useChoiceLayerFilterMode} useChoiceLayerFilterClipping={useChoiceLayerAddonIsolation} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                        {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                            <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                        {/if}
                    </div>
                {:else}
                    {#if choice.template === 2 || choice.template === 7 || choice.template === 9}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{choice.isFreeFormChoice ? ' position: relative; z-index: 1;' : ''}">
                            <div class="col p-0 text-center d-flex flex-column" style="max-width: {choiceImageBoxWidth}%; justify-content: {choice.template === 9 ? 'flex-end' : choice.template === 7 ? 'center' : 'flex-start'};">
                                {#if choice.image && !row.objectImageRemoved}
                                    <div bind:this={objectImageElement} bind:clientWidth={objectImageClientWidth} bind:clientHeight={objectImageClientHeight} style={objectImageWrap}>
                                        {#if choice.imageSourceTooltip}
                                            <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                        {:else}
                                            <img use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                        {/if}
                                        {#if objectImageOverlayStyle}
                                            <div style={objectImageOverlayStyle}></div>
                                        {/if}
                                    </div>
                                {/if}
                            </div>
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}
                                        <LayeredRichText
                                            tag="h2"
                                            className="mb-0"
                                            dualLayer={objectTitleDualLayer}
                                            style={objectTitle}
                                            fillStyle={objectTitle}
                                            outlineStyle={objectTitleOutline}
                                            html={DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}
                                        />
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
                                        <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <LayeredRichText
                                            tag="p"
                                            className="mb-0"
                                            dualLayer={objectTextDualLayer}
                                            style={objectText}
                                            fillStyle={objectText}
                                            outlineStyle={objectTextOutline}
                                            html={DOMPurify.sanitize(replaceText(choice.text, choiceRaw), sanitizeArg)}
                                        />
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                            </div>
                            <div class="col-12 text-center">
                                {#if nAddons && !choicePagesEnabled}
                                    <div class="row g-0 p-0 col w-100{addonJustify}" style={choiceAddonRowStyle}>
                                        {#each nAddons as addon, i}
                                            {#if shouldDisplayAddon(addon)}
                                                <ObjectAddon row={row} choice={choice} addon={addon} index={getAddonRenderIndex(addon, i, false)} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} choiceClientWidth={objectClientWidth} choiceClientHeight={objectClientHeight} mainDiv={mainDiv} useChoiceLayerFilterMode={useChoiceLayerFilterMode} useChoiceLayerFilterClipping={useChoiceLayerAddonIsolation} />
                                            {/if}
                                        {/each}
                                    </div>
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                            </div>
                        </div>
                    {:else if choice.template === 3 || choice.template === 6 || choice.template === 8}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{choice.isFreeFormChoice ? ' position: relative; z-index: 1;' : ''}">
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}
                                        <LayeredRichText
                                            tag="h2"
                                            className="mb-0"
                                            dualLayer={objectTitleDualLayer}
                                            style={objectTitle}
                                            fillStyle={objectTitle}
                                            outlineStyle={objectTitleOutline}
                                            html={DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}
                                        />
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
                                        <ObjectRequired required={required} scoreText={scoreText} contextEntity={choiceRaw} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <LayeredRichText
                                            tag="p"
                                            className="mb-0"
                                            dualLayer={objectTextDualLayer}
                                            style={objectText}
                                            fillStyle={objectText}
                                            outlineStyle={objectTextOutline}
                                            html={DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                        />
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                            </div>
                            <div class="col p-0 text-center d-flex flex-column" style="max-width: {choiceImageBoxWidth}%; justify-content: {choice.template === 8 ? 'flex-end' : choice.template === 6 ? 'center' : 'flex-start'};">
                                {#if choice.image && !row.objectImageRemoved}
                                    <div bind:this={objectImageElement} bind:clientWidth={objectImageClientWidth} bind:clientHeight={objectImageClientHeight} style={objectImageWrap}>
                                        {#if choice.imageSourceTooltip}
                                            <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                        {:else}
                                            <img use:stableImageSrc={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                        {/if}
                                        {#if objectImageOverlayStyle}
                                            <div style={objectImageOverlayStyle}></div>
                                        {/if}
                                    </div>
                                {/if}
                            </div>
                            <div class="col-12 text-center">
                                {#if nAddons && !choicePagesEnabled}
                                    <div class="row g-0 p-0 col w-100{addonJustify}" style={choiceAddonRowStyle}>
                                        {#each nAddons as addon, i}
                                            {#if shouldDisplayAddon(addon)}
                                                <ObjectAddon row={row} choice={choice} addon={addon} index={getAddonRenderIndex(addon, i, false)} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} choiceClientWidth={objectClientWidth} choiceClientHeight={objectClientHeight} mainDiv={mainDiv} useChoiceLayerFilterMode={useChoiceLayerFilterMode} useChoiceLayerFilterClipping={useChoiceLayerAddonIsolation} />
                                            {/if}
                                        {/each}
                                    </div>
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                            </div>
                        </div>
                    {/if}
                {/if}
                </div>
                {#if showChoicePageControls}
                    <div bind:this={choicePageControlsElement} bind:clientHeight={choicePageControlsClientHeight} class="row g-0 w-100 choice-addon-pages-controls" style={choicePageControlsStyle}>
                        <div class="col p-0" style={choicePagePrevBoxStyle}>
                            <button type="button" class="choice-addon-pages-btn" style={choicePageButtonStyle} onclick={goToPreviousChoicePage} disabled={!canGoToPreviousChoicePage}>
                                {#if !canGoToPreviousChoicePage && getOptionBool(choiceCollapseStyle.choiceAddonPagesPrevUnavailableUseImage, false) && choiceCollapseStyle.choiceAddonPagesPrevUnavailableImage}
                                    <img src={choiceCollapseStyle.choiceAddonPagesPrevUnavailableImage} alt="Previous Page Unavailable" loading={preloadImages ? 'eager' : 'lazy'} style={choicePageIconStyle} />
                                {:else if getOptionBool(choiceCollapseStyle.choiceAddonPagesPrevUseImage, false) && choiceCollapseStyle.choiceAddonPagesPrevImage}
                                    <img src={choiceCollapseStyle.choiceAddonPagesPrevImage} alt="Previous Page" loading={preloadImages ? 'eager' : 'lazy'} style={choicePageIconStyle} />
                                {:else}
                                    <LayeredRichText
                                        tag="span"
                                        className="d-block"
                                        dualLayer={choicePagePrevTextDualLayer}
                                        style={!canGoToPreviousChoicePage ? choicePagePrevUnavailableText : choicePagePrevText}
                                        fillStyle={!canGoToPreviousChoicePage ? choicePagePrevUnavailableText : choicePagePrevText}
                                        outlineStyle={choicePagePrevTextOutline}
                                        html={DOMPurify.sanitize(!canGoToPreviousChoicePage ? choicePagePrevUnavailableTextKey : choicePagePrevTextKey, sanitizeArg)}
                                    />
                                {/if}
                            </button>
                        </div>
                        <div class="col p-0" style={choicePageNumberBoxStyle}>
                            <LayeredRichText
                                tag="span"
                                className="d-block"
                                dualLayer={choicePageNumberTextDualLayer}
                                style={choicePageNumberText}
                                fillStyle={choicePageNumberText}
                                outlineStyle={choicePageNumberTextOutline}
                                html={DOMPurify.sanitize(choicePageNumberTextKey, sanitizeArg)}
                            />
                        </div>
                        <div class="col p-0" style={choicePageNextBoxStyle}>
                            <button type="button" class="choice-addon-pages-btn" style={choicePageButtonStyle} onclick={goToNextChoicePage} disabled={!canGoToNextChoicePage}>
                                {#if !canGoToNextChoicePage && getOptionBool(choiceCollapseStyle.choiceAddonPagesNextUnavailableUseImage, false) && choiceCollapseStyle.choiceAddonPagesNextUnavailableImage}
                                    <img src={choiceCollapseStyle.choiceAddonPagesNextUnavailableImage} alt="Next Page Unavailable" loading={preloadImages ? 'eager' : 'lazy'} style={choicePageIconStyle} />
                                {:else if getOptionBool(choiceCollapseStyle.choiceAddonPagesNextUseImage, false) && choiceCollapseStyle.choiceAddonPagesNextImage}
                                    <img src={choiceCollapseStyle.choiceAddonPagesNextImage} alt="Next Page" loading={preloadImages ? 'eager' : 'lazy'} style={choicePageIconStyle} />
                                {:else}
                                    <LayeredRichText
                                        tag="span"
                                        className="d-block"
                                        dualLayer={choicePageNextTextDualLayer}
                                        style={!canGoToNextChoicePage ? choicePageNextUnavailableText : choicePageNextText}
                                        fillStyle={!canGoToNextChoicePage ? choicePageNextUnavailableText : choicePageNextText}
                                        outlineStyle={choicePageNextTextOutline}
                                        html={DOMPurify.sanitize(!canGoToNextChoicePage ? choicePageNextUnavailableTextKey : choicePageNextTextKey, sanitizeArg)}
                                    />
                                {/if}
                            </button>
                        </div>
                    </div>
                {/if}
                </div>
                </div>
                {#if sAddons && !choicePagesEnabled}
                    <div bind:clientHeight={selectableAddonRowClientHeight} class="row g-0 p-0 w-100{addonJustify}" style={selectableAddonRowStyle}>
                        {#each sAddons as addon, i}
                            {#if shouldDisplayAddon(addon)}
                                <ObjectAddon row={row} choice={choice} addon={addon} index={getAddonRenderIndex(addon, i, true)} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} fillSelectableSpace={fullHeight && choiceHasSelectableAddons} choiceClientWidth={objectClientWidth} choiceClientHeight={objectClientHeight} mainDiv={mainDiv} useChoiceLayerFilterMode={useChoiceLayerFilterMode} useChoiceLayerFilterClipping={useChoiceLayerAddonIsolation} />
                            {/if}
                        {/each}
                    </div>
                {/if}
                {/snippet}
                {#if useChoiceLayerFilterMode}
                    <svg width="0" height="0" style="position:absolute;pointer-events:none">
                        <defs>
                            {#each choiceLayerEntries as layer (`layer-${layer.mode}`)}
                                <clipPath id="clip-{layer.mode}row-{row.id}choice-{choice.id}-rev-{choiceLayerClipRevision}" clipPathUnits="userSpaceOnUse">
                                    {#if layer.clipPaths.length === 0 || layer.clipPaths[0] === null }
                                        <rect x="0" y="0" width="100%" height={Math.max(1, objectClientHeight)}></rect>
                                    {:else}
                                        {#each layer.clipPaths as clipPath, clipIndex (`${layer.mode}-${clipIndex}-${clipPath}`)}
                                            {#if clipPath !== null}
                                                <rect x="0" y={clipPath[0]} width="100%" height={clipPath[2]}></rect>
                                            {/if}
                                        {/each}
                                    {/if}
                                </clipPath>
                            {/each}
                        </defs>
                    </svg>
                    <div
                        class={`w-100 interactive-base-clip choice-layer-base-source${!shouldUseChoiceLayerClipping && choiceLayerEntries.length > 0 && choiceLayerEntries[0].hasBgOverride ? ' choice-layer-bg-filter' : ''}`}
                        style={`position: relative;${choiceLayerContainerStyle}${shouldUseChoiceLayerClipping ? (shouldClipChoiceLayerBase ? 'opacity: 0;' : '') : (choiceLayerEntries.length > 0 ? choiceLayerEntries[0].style : '')}${choiceLayerBorderStyle}`}
                    >
                        {@render choiceLayerContent()}
                    </div>
                    {#if shouldUseChoiceLayerClipping}
                        {#each choiceLayerEntries as layer (`layer-${layer.mode}`)}
                            {#if layer.mode === 'base'}
                                <div class={`w-100 ${layer.mode}-clip3`} style={`clip-path:url(#clip-${layer.mode}row-${row.id}choice-${choice.id}-rev-${choiceLayerClipRevision}); ${choiceLayerOverlayContainerStyle}position: absolute; inset: 0; pointer-events: none; z-index: 5;${choiceLayerBorderStyle}`}>
                                    {@render choiceLayerContent()}
                                </div>
                            {:else}
                                <div class={`w-100${layer.hasBgOverride ? ' choice-layer-bg-filter' : ''} ${layer.mode}-clip3`} style={`clip-path:url(#clip-${layer.mode}row-${row.id}choice-${choice.id}-rev-${choiceLayerClipRevision}); ${choiceLayerOverlayContainerStyle}position: absolute; inset: 0; pointer-events: none; z-index: ${getChoiceLayerModeZIndex(layer.mode)}; ${layer.style}${choiceLayerBorderStyle}`}>
                                        {@render choiceLayerContent()}
                                </div>
                            {/if}
                        {/each}
                    {/if}
                {:else}
                    {@render choiceLayerContent()}
                {/if}
            </div>
            {#if objectForegroundLayer}
                <div class="icc-foreground-layer icc-choice-foreground-layer" style={objectForegroundLayer}></div>
            {/if}
            {#if objectForegroundOverlayLayer}
                <div class="icc-foreground-overlay icc-choice-foreground-overlay" style={objectForegroundOverlayLayer}></div>
            {/if}
            </div>
        </div>
    </div>
{/if}

<script lang="ts">
    import { stableImageSrc } from '$lib/common/stableImage';
    import DOMPurify from 'dompurify';
    import ObjectAddon from './Object/ObjectAddon.svelte';
    import ObjectMultiChoice from './Object/ObjectMultiChoice.svelte';
    import ObjectRequired from './Object/ObjectRequired.svelte';
    import ObjectScore from './Object/ObjectScore.svelte';
    import LayeredRichText from '$lib/common/LayeredRichText.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { buildVignetteInsetShadow, buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import { perfMeasure } from '$lib/store/perfMetrics';
    import { buildInverseFilterDeclaration } from './filterBypass';
	import type { Addon, BgStyles, Choice, ChoiceOptions, Filters, Row } from '$lib/store/types';
	import { app as appRaw, choiceMap, getStyling, checkRequirements, checkAllScriptRequirements, sanitizeArg, replaceText, objectWidthToNum, snackbarVariables, winWidth, hexToRgba, toBackgroundFillCss, selectObject, deselectObject, selectedOneMore, selectedOneLess, wordDialog, closestByClassPrefix, isElementVisible, resolveField, getExpressionProxy, checkScriptRequirement, buildGradientBackground, buildBorderCss, buildTextAdvancedStyles, buildTextAdvancedOutlineStyles, shouldUseDualLayerText, getResolvedStyling, buildColorOrGradientTextCss, viewerSettings, getImageSamplingNearestForField, resolveDynamicTextScale } from '$lib/store/store.svelte';
    import FreeFormViewer from '$lib/creator/FreeForm/FreeFormViewer.svelte';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';

    export { activateObject, options };
    
    const { row: rowRaw, choice: choiceRaw, windowWidth, preloadImages = false, isBackpack, mainDiv, isSearch = false, forceObjectWidthClass = '' }: { row: Row, choice: Choice, index: number, windowWidth: number, preloadImages?: boolean, isBackpack?: boolean, mainDiv?: HTMLDivElement, isSearch?: boolean, forceObjectWidthClass?: string } = $props();
    const linkedObjects: string[] = [];
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: false, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};
    type ChoicePageTarget = { kind: 'choice' } | { kind: 'addon'; addon: Addon };
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    let choice = $derived(getExpressionProxy(choiceRaw));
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
    let choiceFastTapGesture = $state<FastTapGestureState | null>(null);
    let choiceLastFastTapActivationAt = $state(0);
    let useFastMobilePressDetection = $derived(!!viewerSettings.fastMobilePressDetectionEnabled);
    let choiceFastTapTouchActionStyle = $derived(useFastMobilePressDetection ? ' touch-action: pan-y;' : '');
    let objectElement = $state<HTMLDivElement | null>(null);
    let objectImageElement = $state<HTMLDivElement | null>(null);
    let objectImageClientWidth = $state(0);
    let objectImageClientHeight = $state(0);
    let objectClientWidth = $state(0);
    let objectClientHeight = $state(0);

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
    let choiceSharedSectionClientHeight = $state(0);
    let selectableAddonRowClientHeight = $state(0);
    let choicePageIndex = $state(0);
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
    const choiceHasAnyAddons = $derived(!!((nAddons && nAddons.length > 0) || (sAddons && sAddons.length > 0)));
    const choiceHasSelectableAddons = $derived(!!sAddons && sAddons.length > 0);
    const visibleSelectableAddonCount = $derived.by(() => {
        if (!sAddons) return 0;
        let count = 0;
        for (let i = 0; i < sAddons.length; i++) {
            if (shouldDisplayAddon(sAddons[i])) count += 1;
        }
        return count;
    });

    function addonRequirementsMet(addon: Addon): boolean {
        return checkRequirements(addon.requireds)
            && checkAllScriptRequirements(addon, undefined, choiceRaw)
            && (!addon.requirementScript || checkScriptRequirement(addon.requirementScript, undefined, choiceRaw));
    }

    function shouldDisplayAddon(addon: Addon): boolean {
        return app.showAllAddons > 0 || ((!addon.hideAddon || choice.isActive) && (addon.showAddon || addonRequirementsMet(addon)));
    }

    function getAddonRenderIndex(addon: Addon, fallbackIndex: number, isSelectableSection: boolean): number {
        const sectionOffset = isSelectableSection ? (nAddons ? nAddons.length : 0) : 0;
        const fallback = sectionOffset + fallbackIndex;
        const allAddons = choice.addons;
        if (!allAddons || allAddons.length === 0) return fallback;
        const byRef = allAddons.indexOf(addon);
        if (byRef >= 0) return byRef;
        if (addon.id) {
            const byId = allAddons.findIndex((item) => item?.id === addon.id && (!!item?.isSelectable === isSelectableSection));
            if (byId >= 0) return byId;
        }
        return fallback;
    }

    let firstAddonIndex = $derived.by(() => {
        if (nAddons) {
            for (let i = 0; i < nAddons.length; i++) {
                const addon = nAddons[i];
                if (!addon.skipIndex && shouldDisplayAddon(addon)) {
                    return i;
                }
            }
        }
        if (sAddons) {
            for (let i = 0; i < sAddons.length; i++) {
                const addon = sAddons[i];
                if (!addon.skipIndex && shouldDisplayAddon(addon)) {
                    return i;
                }
            }
        }
        return -1;
    });
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row, choice));
    let foregroundOwnerStyle = $derived(getStyling('privateForegroundIsOn', row, choice));
    let foregroundStyle = $derived.by(() => {
        const raw = foregroundOwnerStyle?.foreground;
        if (!raw || typeof raw !== 'object') return null;
        return getExpressionProxy(raw, raw);
    });
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let choiceCollapseStyle = $derived(getStyling('privateChoiceCollapseIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let choicePagesEnabled = $derived.by(() => getOptionBool(choiceCollapseStyle.choiceAddonPagesIsOn, false));
    let choicePageTargets = $derived.by(() => {
        const targets: ChoicePageTarget[] = [{ kind: 'choice' }];
        if (!choicePagesEnabled || !choice.addons || choice.addons.length === 0) return targets;
        for (const addon of choice.addons) {
            if (shouldDisplayAddon(addon)) {
                targets.push({ kind: 'addon', addon });
            }
        }
        return targets;
    });
    let choicePageCount = $derived(choicePageTargets.length);
    let activeChoicePageTarget = $derived.by(() => {
        const count = choicePageTargets.length;
        if (count === 0) return { kind: 'choice' } as ChoicePageTarget;
        const idx = Math.max(0, Math.min(choicePageIndex, count - 1));
        return choicePageTargets[idx];
    });
    let activeChoicePageAddon = $derived.by(() => {
        return activeChoicePageTarget.kind === 'addon' ? activeChoicePageTarget.addon : null;
    });
    let choiceRenderedAddons = $derived.by(() => {
        const rendered: Addon[] = [];
        if (choicePagesEnabled) {
            // In page mode, only the active addon page renders addon DOM.
            // Page 1 (the parent choice page) renders no addon nodes.
            if (activeChoicePageAddon && shouldDisplayAddon(activeChoicePageAddon)) {
                rendered.push(activeChoicePageAddon);
            }
            return rendered;
        }
        if (nAddons) {
            for (let i = 0; i < nAddons.length; i++) {
                const addon = nAddons[i];
                if (shouldDisplayAddon(addon)) rendered.push(addon);
            }
        }
        if (sAddons) {
            for (let i = 0; i < sAddons.length; i++) {
                const addon = sAddons[i];
                if (shouldDisplayAddon(addon)) rendered.push(addon);
            }
        }
        return rendered;
    });
    type ChoiceGeometrySnapshot = {
        rootRect: DOMRect;
        queryRootRect: DOMRect;
        clipRootWidth: number;
        clipRootHeight: number;
        addonRects: DOMRect[];
        addonRectsByRenderIndex: Map<number, DOMRect>;
        sharedSectionRect: DOMRect | null;
        pageControlsRect: DOMRect | null;
    };
    let choiceGeometrySnapshotCacheVersion = '';
    let choiceGeometrySnapshotCache: ChoiceGeometrySnapshot | null = null;
    let choiceGeometryResyncTick = $state(0);
    let choiceGeometryResyncQueued = false;
    let choiceGeometryLayoutGeneration = $state(0);
    let choiceGeometryLayoutBumpQueued = false;
    let choiceGeometrySnapshotVersion = $derived.by(() => {
        const rendered = choiceRenderedAddons;
        const parts = [
            `${objectClientWidth}x${objectClientHeight}`,
            `${choicePagesEnabled ? 1 : 0}:${choicePageIndex}`,
            `${choice.template ?? 0}`,
            `${row.choicesShareTemplate ? 1 : 0}`,
            `${choiceHasSelectableAddons ? 1 : 0}`,
            `${visibleSelectableAddonCount}`
        ];
        for (let i = 0; i < rendered.length; i++) {
            const addon = rendered[i];
            parts.push(`${addon.id ?? i}:${addon.isActive ? 1 : 0}:${addon.isSelectable ? 1 : 0}`);
        }
        return parts.join('|');
    });
    function scheduleChoiceGeometryResync() {
        if (choiceGeometryResyncQueued) return;
        choiceGeometryResyncQueued = true;
        queueMicrotask(() => {
            choiceGeometryResyncQueued = false;
            choiceGeometrySnapshotCache = null;
            choiceGeometrySnapshotCacheVersion = '';
            choiceGeometryResyncTick += 1;
            choiceGeometryLayoutGeneration += 1;
        });
    }
    function scheduleChoiceGeometryLayoutGenerationBump() {
        if (choiceGeometryLayoutBumpQueued) return;
        choiceGeometryLayoutBumpQueued = true;
        queueMicrotask(() => {
            choiceGeometryLayoutBumpQueued = false;
            choiceGeometryLayoutGeneration += 1;
        });
    }
    $effect(() => {
        choiceGeometrySnapshotVersion;
        objectImageClientWidth;
        objectImageClientHeight;
        choiceSharedSectionClientHeight;
        selectableAddonRowClientHeight;
        scheduleChoiceGeometryLayoutGenerationBump();
    });
    function getChoiceGeometrySnapshot(): ChoiceGeometrySnapshot | null {
        if (!objectElement) return null;
        const cacheKey = `${choiceGeometrySnapshotVersion}|g:${choiceGeometryLayoutGeneration}`;
        if (choiceGeometrySnapshotCache && choiceGeometrySnapshotCacheVersion === cacheKey) {
            return choiceGeometrySnapshotCache;
        }

        const rootRect = objectElement.getBoundingClientRect();
        if (rootRect.width <= 0 || rootRect.height <= 0) {
            choiceGeometrySnapshotCache = null;
            choiceGeometrySnapshotCacheVersion = cacheKey;
            return null;
        }

        const clipRootWidth = objectClientWidth > 0 ? objectClientWidth : rootRect.width;
        const clipRootHeight = objectClientHeight > 0 ? objectClientHeight : rootRect.height;
        const baseSource = objectElement.getElementsByClassName('choice-layer-base-source')[0] as HTMLElement | undefined;
        const queryRoot = baseSource ?? objectElement;
        const queryRootRect = queryRoot.getBoundingClientRect();

        const addonCollection = queryRoot.getElementsByClassName('addon');
        const addonRects: DOMRect[] = [];
        const addonRectsByRenderIndex = new Map<number, DOMRect>();
        const expectedAddonCount = choiceRenderedAddons.length;
        if (useChoiceLayerFilterMode && addonCollection.length < expectedAddonCount) {
            scheduleChoiceGeometryResync();
        }
        for (let i = 0; i < addonCollection.length; i++) {
            const addonEl = addonCollection[i] as HTMLElement;
            const rect = addonEl.getBoundingClientRect();
            addonRects.push(rect);
            const indexedAttr = addonEl.dataset?.addonIndex ?? addonEl.getAttribute('data-addon-index');
            const renderIndex = Number(indexedAttr);
            if (Number.isFinite(renderIndex)) {
                addonRectsByRenderIndex.set(Math.trunc(renderIndex), rect);
            }
        }

        const sharedSectionElement = queryRoot.getElementsByClassName('choice-filter-shared-section')[0] as HTMLElement | undefined;
        const pageControlsElement = queryRoot.getElementsByClassName('choice-addon-pages-controls')[0] as HTMLElement | undefined;

        const snapshot: ChoiceGeometrySnapshot = {
            rootRect,
            queryRootRect,
            clipRootWidth,
            clipRootHeight,
            addonRects,
            addonRectsByRenderIndex,
            sharedSectionRect: sharedSectionElement ? sharedSectionElement.getBoundingClientRect() : null,
            pageControlsRect: pageControlsElement ? pageControlsElement.getBoundingClientRect() : null
        };

        choiceGeometrySnapshotCache = snapshot;
        choiceGeometrySnapshotCacheVersion = cacheKey;
        return snapshot;
    }
    let sharedAddonStyleForChoice = $derived.by(() => {
        return (getStyling as any)('privateAddonIsOn', row, choice) as any;
    });
    type AddonOverlapKind = 'choice' | 'nonSelectable' | 'selectable';
    function overlapPropName(kind: AddonOverlapKind): string {
        if (kind === 'choice') return 'addonBottomOverlapChoiceIsOn';
        if (kind === 'nonSelectable') return 'addonBottomOverlapNonSelectableIsOn';
        return 'addonBottomOverlapSelectableIsOn';
    }
    function readOverlapOptionFromSource(source: any, kind: AddonOverlapKind): boolean | undefined {
        if (!source || typeof source !== 'object') return undefined;
        const prop = overlapPropName(kind);
        if (Object.prototype.hasOwnProperty.call(source, prop)) {
            return getOptionBool(source[prop], false);
        }
        if (Object.prototype.hasOwnProperty.call(source, 'addonBottomOverlapIsOn')) {
            return getOptionBool(source.addonBottomOverlapIsOn, false);
        }
        return undefined;
    }
    function addonUsesOverlap(addon: Addon | null | undefined, kind: AddonOverlapKind): boolean {
        if (!addon) return false;
        const resolvedAddonStyle = (getStyling as any)('useAddonDesign', row, addon) as any;
        const fromResolved = readOverlapOptionFromSource(resolvedAddonStyle, kind);
        if (typeof fromResolved !== 'undefined') return fromResolved;
        const fromShared = readOverlapOptionFromSource(sharedAddonStyleForChoice, kind);
        if (typeof fromShared !== 'undefined') return fromShared;
        const fromAddon = readOverlapOptionFromSource(addon as any, kind);
        if (typeof fromAddon !== 'undefined') return fromAddon;
        return false;
    }
    function addonUsesBoundaryOverlap(addon: Addon | null | undefined): boolean {
        if (!addon) return false;
        return addonUsesOverlap(addon, addon.isSelectable ? 'selectable' : 'nonSelectable');
    }
    function addonUsesSharedBackgroundVignette(addon: Addon | null | undefined): boolean {
        if (!addon) return false;
        const resolvedAddonStyle = (getStyling as any)('useAddonDesign', row, addon) as any;
        const styleSource = resolvedAddonStyle && typeof resolvedAddonStyle === 'object' ? resolvedAddonStyle : (addon as any);
        if (!styleSource || typeof styleSource !== 'object') return false;
        return getOptionBool(styleSource.useAddonDesign, false) && getOptionBool(styleSource.addonBgVignetteIsOn, false);
    }
    let choiceUsesAddonBackgroundVignette = $derived.by(() => {
        if (!choiceHasAnyAddons) return false;
        const resolvedSharedAddonStyle = sharedAddonStyleForChoice;
        if (resolvedSharedAddonStyle && typeof resolvedSharedAddonStyle === 'object') {
            if (getOptionBool(resolvedSharedAddonStyle.useAddonDesign, false) && getOptionBool(resolvedSharedAddonStyle.addonBgVignetteIsOn, false)) {
                return true;
            }
        }
        if (choicePagesEnabled && activeChoicePageAddon) {
            return addonUsesSharedBackgroundVignette(activeChoicePageAddon);
        }
        if (nAddons) {
            for (let i = 0; i < nAddons.length; i++) {
                const addon = nAddons[i];
                if (shouldDisplayAddon(addon) && addonUsesSharedBackgroundVignette(addon)) return true;
            }
        }
        if (sAddons) {
            for (let i = 0; i < sAddons.length; i++) {
                const addon = sAddons[i];
                if (shouldDisplayAddon(addon) && addonUsesSharedBackgroundVignette(addon)) return true;
            }
        }
        return false;
    });
    let objectChoiceVignetteRegion = $derived.by(() => perfMeasure('viewer.objectChoiceVignetteRegion', () => {
        const fallbackWidth = Math.max(objectClientWidth || 0, 0);
        const fallbackHeight = Math.max(objectClientHeight || 0, 0);
        if (choicePagesEnabled || !choiceUsesAddonBackgroundVignette || !objectElement || fallbackHeight <= 0) {
            return { width: fallbackWidth, height: fallbackHeight };
        }
        const geometry = getChoiceGeometrySnapshot();
        if (!geometry || geometry.queryRootRect.width <= 0 || geometry.queryRootRect.height <= 0) {
            return { width: fallbackWidth, height: fallbackHeight };
        }
        if (geometry.addonRects.length === 0) {
            return { width: fallbackWidth, height: fallbackHeight };
        }
        let firstAddonTop = Number.POSITIVE_INFINITY;
        for (let i = 0; i < geometry.addonRects.length; i++) {
            const rect = geometry.addonRects[i];
            if (rect.width <= 0 || rect.height <= 0) continue;
            const relTop = rect.top - geometry.queryRootRect.top;
            if (relTop < firstAddonTop) firstAddonTop = relTop;
        }
        if (!Number.isFinite(firstAddonTop)) {
            return { width: fallbackWidth, height: fallbackHeight };
        }
        const topRatio = Math.max(0, Math.min(1, firstAddonTop / geometry.queryRootRect.height));
        const targetHeight = Math.max(1, Math.min(fallbackHeight, fallbackHeight * topRatio));
        return { width: fallbackWidth, height: targetHeight };
    }));
    let objectChoiceVignetteBorderInset = $derived.by(() => {
        const borderImageActive = !!objectStyle.objectBorderImage;
        const borderLayerOn = borderImageActive
            || !!objectStyle.objectBorderIsOn
            || (isActive && filterStyle.selBorderColorIsOn)
            || (!isEnabled && filterStyle.reqBorderColorIsOn);
        if (!(useChoiceLayerFilterMode && choiceHasAnyAddons && borderLayerOn)) return 0;
        return Math.max(0, borderImageActive
            ? (Number(objectStyle.objectBorderImageWidth ?? 0) || 0)
            : (Number(objectStyle.objectBorderWidth ?? 0) || 0));
    });
    let objectChoiceVignetteEffectiveRegion = $derived.by(() => {
        const baseWidth = Math.max(1, Number(objectChoiceVignetteRegion.width || objectClientWidth || 1));
        const baseHeight = Math.max(1, Number(objectChoiceVignetteRegion.height || objectClientHeight || 1));
        const inset = Math.max(0, Number(objectChoiceVignetteBorderInset || 0));
        const width = Math.max(1, baseWidth - (inset * 2));
        const height = Math.max(1, baseHeight - (inset * 2));
        return { width, height };
    });
    let canGoToPreviousChoicePage = $derived(choicePageIndex > 0);
    let canGoToNextChoicePage = $derived(choicePageIndex < (choicePageCount - 1));
    let showChoicePageControls = $derived(choicePagesEnabled && choicePageCount > 1);
    $effect(() => {
        if (!choicePagesEnabled) {
            if (choicePageIndex !== 0) choicePageIndex = 0;
            return;
        }
        const maxIndex = Math.max(0, choicePageCount - 1);
        if (choicePageIndex > maxIndex) choicePageIndex = maxIndex;
        if (choicePageIndex < 0) choicePageIndex = 0;
    });
    const resolveNumericStyle = (value: unknown, fallback: number): number => {
        if (value === null || typeof value === 'undefined') return fallback;
        if (typeof value === 'string' && value.trim() === '') return fallback;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    };
    let choiceImageBoxWidth = $derived(resolveNumericStyle(objectImageStyle.objectImageBoxWidth, 50));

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
    let choicePagePrevTextKey = $derived.by(() => {
        const text = String(choiceCollapseStyle.choiceAddonPagesPrevText ?? 'Prev.');
        return replaceText(text, choiceRaw);
    });
    let choicePageNextTextKey = $derived.by(() => {
        const text = String(choiceCollapseStyle.choiceAddonPagesNextText ?? 'Next.');
        return replaceText(text, choiceRaw);
    });
    let choicePagePrevUnavailableTextKey = $derived.by(() => {
        const fallback = String(choiceCollapseStyle.choiceAddonPagesPrevText ?? 'Prev.');
        const text = String(choiceCollapseStyle.choiceAddonPagesPrevUnavailableText ?? '').trim();
        return replaceText(text !== '' ? text : fallback, choiceRaw);
    });
    let choicePageNextUnavailableTextKey = $derived.by(() => {
        const fallback = String(choiceCollapseStyle.choiceAddonPagesNextText ?? 'Next.');
        const text = String(choiceCollapseStyle.choiceAddonPagesNextUnavailableText ?? '').trim();
        return replaceText(text !== '' ? text : fallback, choiceRaw);
    });
    let choicePageNumberTextKey = $derived.by(() => {
        const current = Math.max(1, choicePageIndex + 1);
        const total = Math.max(1, choicePageCount);
        return `${current} / ${total}`;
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
    let objectTitleScale = $derived(resolveDynamicTextScale(textStyle, 'objectTitle', windowWidth));
    let objectTextScale = $derived(resolveDynamicTextScale(textStyle, 'objectText', windowWidth));
    let scoreTextScale = $derived(resolveDynamicTextScale(textStyle, 'scoreText', windowWidth));
    let choicePagePrevTextScale = $derived(resolveDynamicTextScale(choiceCollapseStyle as any, 'choicePagePrevText', windowWidth));
    let choicePageNextTextScale = $derived(resolveDynamicTextScale(choiceCollapseStyle as any, 'choicePageNextText', windowWidth));
    let choicePageNumberTextScale = $derived(resolveDynamicTextScale(choiceCollapseStyle as any, 'choicePageNumberText', windowWidth));
    let objectTitle = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.objectTitle}'; font-size: calc(${textStyle.objectTitleTextSize}% * ${objectTitleScale}); text-align: ${textStyle.objectTitleAlign}; --icc-text-scale: ${objectTitleScale};`);
        styles.push(...buildTextAdvancedStyles(textStyle, 'objectTitle', { forDualLayer: true }));
        if (isActive && filterStyle.selCTitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterCTitleColor));
        } else if (!isEnabled && filterStyle.reqCTitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterCTitleColor));
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTitleColor)};`);
        }
        if (objectColoredVignetteSkipsText) {
            styles.push('position: relative; z-index: 1;');
        }
        if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let objectTitleDualLayer = $derived(shouldUseDualLayerText(textStyle, 'objectTitle'));
    let objectTitleOutline = $derived.by(() => {
        if (!objectTitleDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-line; font-family: '${textStyle.objectTitle}'; font-size: calc(${textStyle.objectTitleTextSize}% * ${objectTitleScale}); text-align: ${textStyle.objectTitleAlign}; color: transparent; --icc-text-scale: ${objectTitleScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'objectTitle'));
        if (objectColoredVignetteSkipsText) {
            styles.push('position: relative; z-index: 1;');
        }
        if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }
        return styles.join(' ');
    });
    let oriTitleKey = $derived(replaceText(oriRow.title !== '' ? oriRow.title : oriRow.debugTitle || '', rowRaw));
    let choiceTitleKey = $derived(replaceText(choice.title, choiceRaw));
    let choiceTextKey = $derived(replaceText(choice.text, choiceRaw));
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

    let choicePagePrevText = $derived.by(() => {
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePagePrevText}'; font-size: calc(${choiceCollapseStyle.choicePagePrevTextSize}% * ${choicePagePrevTextScale}); text-align: ${choiceCollapseStyle.choicePagePrevTextAlign}; white-space: pre-wrap; --icc-text-scale: ${choicePagePrevTextScale};`);
        style.push(buildColorOrGradientTextCss(choiceCollapseStyle.choicePagePrevTextColor ?? '#FFFFFFFF'));
        style.push(...buildTextAdvancedStyles(choiceCollapseStyle as any, 'choicePagePrevText', { forDualLayer: true }));
        return style.join(' ');
    });
    let choicePagePrevTextDualLayer = $derived(shouldUseDualLayerText(choiceCollapseStyle as any, 'choicePagePrevText'));
    let choicePagePrevTextOutline = $derived.by(() => {
        if (!choicePagePrevTextDualLayer) return '';
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePagePrevText}'; font-size: calc(${choiceCollapseStyle.choicePagePrevTextSize}% * ${choicePagePrevTextScale}); text-align: ${choiceCollapseStyle.choicePagePrevTextAlign}; white-space: pre-wrap; color: transparent; --icc-text-scale: ${choicePagePrevTextScale};`);
        style.push(...buildTextAdvancedOutlineStyles(choiceCollapseStyle as any, 'choicePagePrevText'));
        return style.join(' ');
    });
    let choicePagePrevUnavailableText = $derived.by(() => {
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePagePrevText}'; font-size: calc(${choiceCollapseStyle.choicePagePrevTextSize}% * ${choicePagePrevTextScale}); text-align: ${choiceCollapseStyle.choicePagePrevTextAlign}; white-space: pre-wrap; --icc-text-scale: ${choicePagePrevTextScale};`);
        style.push(buildColorOrGradientTextCss(choiceCollapseStyle.choicePagePrevUnavailableTextColor ?? choiceCollapseStyle.choicePagePrevTextColor ?? '#FFFFFFFF'));
        style.push(...buildTextAdvancedStyles(choiceCollapseStyle as any, 'choicePagePrevText', { forDualLayer: true }));
        return style.join(' ');
    });
    let choicePageNextText = $derived.by(() => {
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePageNextText}'; font-size: calc(${choiceCollapseStyle.choicePageNextTextSize}% * ${choicePageNextTextScale}); text-align: ${choiceCollapseStyle.choicePageNextTextAlign}; white-space: pre-wrap; --icc-text-scale: ${choicePageNextTextScale};`);
        style.push(buildColorOrGradientTextCss(choiceCollapseStyle.choicePageNextTextColor ?? '#FFFFFFFF'));
        style.push(...buildTextAdvancedStyles(choiceCollapseStyle as any, 'choicePageNextText', { forDualLayer: true }));
        return style.join(' ');
    });
    let choicePageNextTextDualLayer = $derived(shouldUseDualLayerText(choiceCollapseStyle as any, 'choicePageNextText'));
    let choicePageNextTextOutline = $derived.by(() => {
        if (!choicePageNextTextDualLayer) return '';
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePageNextText}'; font-size: calc(${choiceCollapseStyle.choicePageNextTextSize}% * ${choicePageNextTextScale}); text-align: ${choiceCollapseStyle.choicePageNextTextAlign}; white-space: pre-wrap; color: transparent; --icc-text-scale: ${choicePageNextTextScale};`);
        style.push(...buildTextAdvancedOutlineStyles(choiceCollapseStyle as any, 'choicePageNextText'));
        return style.join(' ');
    });
    let choicePageNextUnavailableText = $derived.by(() => {
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePageNextText}'; font-size: calc(${choiceCollapseStyle.choicePageNextTextSize}% * ${choicePageNextTextScale}); text-align: ${choiceCollapseStyle.choicePageNextTextAlign}; white-space: pre-wrap; --icc-text-scale: ${choicePageNextTextScale};`);
        style.push(buildColorOrGradientTextCss(choiceCollapseStyle.choicePageNextUnavailableTextColor ?? choiceCollapseStyle.choicePageNextTextColor ?? '#FFFFFFFF'));
        style.push(...buildTextAdvancedStyles(choiceCollapseStyle as any, 'choicePageNextText', { forDualLayer: true }));
        return style.join(' ');
    });
    let choicePageNumberText = $derived.by(() => {
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePageNumberText}'; font-size: calc(${choiceCollapseStyle.choicePageNumberTextSize}% * ${choicePageNumberTextScale}); text-align: ${choiceCollapseStyle.choicePageNumberTextAlign}; white-space: pre-wrap; --icc-text-scale: ${choicePageNumberTextScale};`);
        style.push(buildColorOrGradientTextCss(choiceCollapseStyle.choicePageNumberTextColor ?? '#FFFFFFFF'));
        style.push(...buildTextAdvancedStyles(choiceCollapseStyle as any, 'choicePageNumberText', { forDualLayer: true }));
        return style.join(' ');
    });
    let choicePageNumberTextDualLayer = $derived(shouldUseDualLayerText(choiceCollapseStyle as any, 'choicePageNumberText'));
    let choicePageNumberTextOutline = $derived.by(() => {
        if (!choicePageNumberTextDualLayer) return '';
        const style: string[] = [];
        style.push(`font-family: '${choiceCollapseStyle.choicePageNumberText}'; font-size: calc(${choiceCollapseStyle.choicePageNumberTextSize}% * ${choicePageNumberTextScale}); text-align: ${choiceCollapseStyle.choicePageNumberTextAlign}; white-space: pre-wrap; color: transparent; --icc-text-scale: ${choicePageNumberTextScale};`);
        style.push(...buildTextAdvancedOutlineStyles(choiceCollapseStyle as any, 'choicePageNumberText'));
        return style.join(' ');
    });

    let objectText = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.objectText}'; text-align: ${textStyle.objectTextAlign}; font-size: calc(${textStyle.objectTextTextSize}% * ${objectTextScale}); --icc-text-scale: ${objectTextScale};`);
        styles.push(...buildTextAdvancedStyles(textStyle, 'objectText', { forDualLayer: true }));
        if (isActive && filterStyle.selCTextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterCTextColor));
        } else if (!isEnabled && filterStyle.reqCTextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterCTextColor));
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTextColor)};`);
        }
        if (objectColoredVignetteSkipsText) {
            styles.push('position: relative; z-index: 1;');
        }
        styles.push(`padding: ${objectStyle.objectTextPadding}px;`);

        return styles.join(' ');
    });
    let objectTextDualLayer = $derived(shouldUseDualLayerText(textStyle, 'objectText'));
    let objectTextOutline = $derived.by(() => {
        if (!objectTextDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-wrap; font-family: '${textStyle.objectText}'; text-align: ${textStyle.objectTextAlign}; font-size: calc(${textStyle.objectTextTextSize}% * ${objectTextScale}); color: transparent; --icc-text-scale: ${objectTextScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'objectText'));
        if (objectColoredVignetteSkipsText) {
            styles.push('position: relative; z-index: 1;');
        }
        styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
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
    function isTransparentVignetteEnabled(source: any, prefix: string): boolean {
        if (!isVignetteEnabled(source, prefix)) return false;
        const raw = String(source?.[`${prefix}VignetteType`] ?? 'colored').trim().toLowerCase();
        return raw === '1' || raw === 'transparent';
    }
    type ChoiceLayerMode = 'selected' | 'unselected' | 'required';
    const choiceLayerModeOrder: ChoiceLayerMode[] = ['required', 'unselected', 'selected'];
    type ClipRect = {
        left: number;
        top: number;
        right: number;
        bottom: number;
    };
    type ChoiceLayerRects = Record<ChoiceLayerMode, ClipRect[]>;
    type ChoiceLayerStyleSpec = {
        style: string;
        hasBgOverride: boolean;
    };
    type ChoiceLayerEntry = {
        mode: ChoiceLayerMode;
        style: string;
        hasBgOverride: boolean;
        clipPaths: InsetTuple[];
    };
    type ChoiceLayerAddonMode = {
        addon: Addon;
        mode: ChoiceLayerMode;
    };
    type InsetTuple = [top: number, right: number, bottom: number, left: number] | null;
    function getChoiceLayerModeZIndex(mode: ChoiceLayerMode): number {
        if (mode === 'required') return 8;
        if (mode === 'selected') return 7;
        return 6;
    }
    function isFullClipRect(rect: ClipRect, width: number, height: number): boolean {
        return Math.abs(rect.left) < 0.5
            && Math.abs(rect.top) < 0.5
            && Math.abs(width - rect.right) < 0.5
            && Math.abs(height - rect.bottom) < 0.5;
    }
    function clipRectToInset(rect: ClipRect, width: number, height: number): string {
        if (isFullClipRect(rect, width, height)) return '';
        const clipOverlap = 0.5;
        const topInset = Math.max(0, rect.top - clipOverlap);
        const rightInset = Math.max(0, (width - rect.right) - clipOverlap);
        const bottomInset = Math.max(0, (height - rect.bottom) - clipOverlap);
        const leftInset = Math.max(0, rect.left - clipOverlap);
        return `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px)`;
    }
    function clipRectToInsetTuple(rect: ClipRect, width: number, height: number): InsetTuple {
        if (isFullClipRect(rect, width, height)) return null;
        const clipOverlap = 0.5;
        const topInset = Math.max(0, rect.top - clipOverlap);
        const rightInset = Math.max(0, (width - rect.right) - clipOverlap);
        const bottomInset = Math.min((height-topInset), (rect.bottom-topInset) + clipOverlap);
        const leftInset = Math.max(0, rect.left - clipOverlap);
        return [topInset, rightInset, bottomInset, leftInset];
    }
    function buildInverseClipRects(coveredRects: ClipRect[], width: number, height: number): ClipRect[] {
        if (width <= 0 || height <= 0) return [];
        const clampedRects = coveredRects
            .map((rect) => ({
                left: Math.max(0, Math.min(width, rect.left)),
                top: Math.max(0, Math.min(height, rect.top)),
                right: Math.max(0, Math.min(width, rect.right)),
                bottom: Math.max(0, Math.min(height, rect.bottom))
            }))
            .filter((rect) => rect.right - rect.left > 0.5 && rect.bottom - rect.top > 0.5);
        if (clampedRects.length === 0) {
            return [{ left: 0, top: 0, right: width, bottom: height }];
        }

        const xBounds = Array.from(new Set<number>([0, width, ...clampedRects.flatMap((rect) => [rect.left, rect.right])])).sort((a, b) => a - b);
        const yBounds = Array.from(new Set<number>([0, height, ...clampedRects.flatMap((rect) => [rect.top, rect.bottom])])).sort((a, b) => a - b);
        const rows = yBounds.length - 1;
        const cols = xBounds.length - 1;
        if (rows <= 0 || cols <= 0) return [];

        const available: boolean[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => false));
        for (let r = 0; r < rows; r++) {
            const top = yBounds[r];
            const bottom = yBounds[r + 1];
            const cy = (top + bottom) / 2;
            if (bottom - top <= 0.5) continue;
            for (let c = 0; c < cols; c++) {
                const left = xBounds[c];
                const right = xBounds[c + 1];
                if (right - left <= 0.5) continue;
                const cx = (left + right) / 2;
                let covered = false;
                for (let i = 0; i < clampedRects.length; i++) {
                    const rect = clampedRects[i];
                    if (cx >= rect.left && cx < rect.right && cy >= rect.top && cy < rect.bottom) {
                        covered = true;
                        break;
                    }
                }
                available[r][c] = !covered;
            }
        }

        const used: boolean[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => false));
        const inverseRects: ClipRect[] = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (!available[r][c] || used[r][c]) continue;

                let maxWidth = 1;
                while (c + maxWidth < cols && available[r][c + maxWidth] && !used[r][c + maxWidth]) {
                    maxWidth++;
                }

                let maxHeight = 1;
                extend: while (r + maxHeight < rows) {
                    for (let cc = c; cc < c + maxWidth; cc++) {
                        if (!available[r + maxHeight][cc] || used[r + maxHeight][cc]) {
                            break extend;
                        }
                    }
                    maxHeight++;
                }

                for (let rr = r; rr < r + maxHeight; rr++) {
                    for (let cc = c; cc < c + maxWidth; cc++) {
                        used[rr][cc] = true;
                    }
                }

                inverseRects.push({
                    left: xBounds[c],
                    top: yBounds[r],
                    right: xBounds[c + maxWidth],
                    bottom: yBounds[r + maxHeight]
                });
            }
        }

        return inverseRects;
    }
    function subtractClipRects(baseRect: ClipRect, cutouts: ClipRect[]): ClipRect[] {
        const baseWidth = baseRect.right - baseRect.left;
        const baseHeight = baseRect.bottom - baseRect.top;
        if (baseWidth <= 0.5 || baseHeight <= 0.5) return [];
        const clampedCutouts = cutouts
            .map((rect) => ({
                left: Math.max(baseRect.left, Math.min(baseRect.right, rect.left)),
                top: Math.max(baseRect.top, Math.min(baseRect.bottom, rect.top)),
                right: Math.max(baseRect.left, Math.min(baseRect.right, rect.right)),
                bottom: Math.max(baseRect.top, Math.min(baseRect.bottom, rect.bottom))
            }))
            .filter((rect) => rect.right - rect.left > 0.5 && rect.bottom - rect.top > 0.5);
        if (clampedCutouts.length === 0) return [baseRect];

        const xBounds = Array.from(new Set<number>([baseRect.left, baseRect.right, ...clampedCutouts.flatMap((rect) => [rect.left, rect.right])])).sort((a, b) => a - b);
        const yBounds = Array.from(new Set<number>([baseRect.top, baseRect.bottom, ...clampedCutouts.flatMap((rect) => [rect.top, rect.bottom])])).sort((a, b) => a - b);
        const rows = yBounds.length - 1;
        const cols = xBounds.length - 1;
        if (rows <= 0 || cols <= 0) return [];

        const available: boolean[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => false));
        for (let r = 0; r < rows; r++) {
            const top = yBounds[r];
            const bottom = yBounds[r + 1];
            const cy = (top + bottom) / 2;
            if (bottom - top <= 0.5) continue;
            for (let c = 0; c < cols; c++) {
                const left = xBounds[c];
                const right = xBounds[c + 1];
                if (right - left <= 0.5) continue;
                const cx = (left + right) / 2;
                let covered = false;
                for (let i = 0; i < clampedCutouts.length; i++) {
                    const rect = clampedCutouts[i];
                    if (cx >= rect.left && cx < rect.right && cy >= rect.top && cy < rect.bottom) {
                        covered = true;
                        break;
                    }
                }
                available[r][c] = !covered;
            }
        }

        const used: boolean[][] = Array.from({ length: rows }, () => Array.from({ length: cols }, () => false));
        const remainingRects: ClipRect[] = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (!available[r][c] || used[r][c]) continue;

                let maxWidth = 1;
                while (c + maxWidth < cols && available[r][c + maxWidth] && !used[r][c + maxWidth]) {
                    maxWidth++;
                }

                let maxHeight = 1;
                extend: while (r + maxHeight < rows) {
                    for (let cc = c; cc < c + maxWidth; cc++) {
                        if (!available[r + maxHeight][cc] || used[r + maxHeight][cc]) {
                            break extend;
                        }
                    }
                    maxHeight++;
                }

                for (let rr = r; rr < r + maxHeight; rr++) {
                    for (let cc = c; cc < c + maxWidth; cc++) {
                        used[rr][cc] = true;
                    }
                }

                remainingRects.push({
                    left: xBounds[c],
                    top: yBounds[r],
                    right: xBounds[c + maxWidth],
                    bottom: yBounds[r + maxHeight]
                });
            }
        }

        return remainingRects;
    }
    let activeChoicePageAddonDesignStyle = $derived.by(() => {
        if (!choicePagesEnabled || !activeChoicePageAddon) return null;
        const resolvedAddonStyle = (getStyling as any)('useAddonDesign', row, activeChoicePageAddon) as any;
        const candidates = [resolvedAddonStyle, activeChoicePageAddon] as any[];
        for (let i = 0; i < candidates.length; i++) {
            const candidate = candidates[i];
            if (!candidate || typeof candidate !== 'object') continue;
            if (getOptionBool(candidate.useAddonDesign, false)) return candidate;
        }
        return null;
    });
    let activeChoicePageSharedBackground = $derived.by(() => {
        const fallback = { source: backgroundStyle, prefix: 'objectBg' as const };
        const addonStyle = activeChoicePageAddonDesignStyle;
        if (!addonStyle) return fallback;
        const hasAddonBackground = getOptionBool(addonStyle.addonBgNineSliceIsOn, false)
            || (getOptionBool(addonStyle.useAddonBackgroundImage, false) && !!addonStyle.addonBackgroundImage)
            || getOptionBool(addonStyle.addonBgColorIsOn, false);
        return hasAddonBackground
            ? { source: addonStyle, prefix: 'addonBg' as const }
            : fallback;
    });
    let activeChoicePageSharedVignette = $derived.by(() => {
        const fallback = {
            source: backgroundStyle,
            prefix: 'objectBg' as const,
            affectsText: getOptionBool(backgroundStyle.objectBgVignetteAffectText, true)
        };
        const addonStyle = activeChoicePageAddonDesignStyle;
        if (!addonStyle || !getOptionBool(addonStyle.addonBgVignetteIsOn, false)) return fallback;
        return {
            source: addonStyle,
            prefix: 'addonBg' as const,
            affectsText: getOptionBool(addonStyle.addonBgVignetteAffectText, true)
        };
    });
    let objectColoredVignetteSkipsText = $derived.by(() => {
        const shared = activeChoicePageSharedVignette;
        return isColoredVignetteEnabled(shared.source, shared.prefix) && !shared.affectsText;
    });

    let objectBackgroundStyles = $derived.by(() => {
        const suffix = objectStyle.objectBorderRadiusIsPixels ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};
        const sharedBackground = activeChoicePageSharedBackground;
        const sharedVignette = activeChoicePageSharedVignette;
        const sharedVignetteSource = sharedVignette.source;
        const sharedVignettePrefix = sharedVignette.prefix;
        const sharedBackgroundSource = sharedBackground.source;
        const useAddonPageBackground = sharedBackground.prefix === 'addonBg';
        const objectVignetteWidth = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.width || objectClientWidth || 1));
        const objectVignetteHeight = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.height || objectClientHeight || 1));
        const objectVignetteRenderWidth = objectVignetteWidth + 1;
        const objectVignetteRenderHeight = objectVignetteHeight + 1;
        const objectBgOverlayCss = buildVignetteOverlayLayerCss(sharedVignetteSource, sharedVignettePrefix, {
            viewportWidth: windowWidth,
            elementWidth: objectVignetteRenderWidth,
            elementHeight: objectVignetteRenderHeight,
            size: `${objectVignetteRenderWidth}px ${objectVignetteRenderHeight}px`,
            position: '0 0'
        });
        const objectBgMask = buildVignetteMaskImage(sharedVignetteSource, sharedVignettePrefix, {
            viewportWidth: windowWidth,
            elementWidth: Math.max(objectVignetteRenderWidth, 1),
            elementHeight: Math.max(objectVignetteRenderHeight, 1)
        });
        const objectBgMaskComposite = getVignetteMaskComposite(sharedVignetteSource, sharedVignettePrefix);

        if (objectStyle.objectBorderImage) {
            bgStyles.borderImage = `border-image: url('${objectStyle.objectBorderImage}') ${objectStyle.objectBorderImageSliceTop} ${objectStyle.objectBorderImageSliceRight} ${objectStyle.objectBorderImageSliceBottom} ${objectStyle.objectBorderImageSliceLeft} / ${objectStyle.objectBorderImageWidth}px ${objectStyle.objectBorderImageRepeat}; border-style: solid; padding: ${objectStyle.objectBorderImageWidth}px;`;
        }
        if (useAddonPageBackground) {
            const addonNineSliceBg = buildNineSliceBackgroundStyle(sharedBackgroundSource, 'addonBg', { scaleBase: `${Math.max(windowWidth || 0, 1)}px` });
            if (addonNineSliceBg) {
                bgStyles.bgImage = addonNineSliceBg;
            } else {
                if (getOptionBool(sharedBackgroundSource.useAddonBackgroundImage, false) && sharedBackgroundSource.addonBackgroundImage) {
                    let objBgStyle = `background-image: url('${sharedBackgroundSource.addonBackgroundImage}');`;
                    if (getOptionBool(sharedBackgroundSource.isAddonBackgroundRepeat, false)) {
                        objBgStyle += ' background-repeat: repeat;';
                    } else if (getOptionBool(sharedBackgroundSource.isAddonBackgroundFitIn, false)) {
                        objBgStyle += ' background-size: 100% 100%;';
                    } else {
                        objBgStyle += ' background-size: cover;';
                    }
                    bgStyles.bgImage = objBgStyle;
                }
                if (getOptionBool(sharedBackgroundSource.addonBgColorIsOn, false)) {
                    bgStyles.bgColor = toBackgroundFillCss(sharedBackgroundSource.addonBgColor);
                }
            }
        } else {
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
                    bgStyles.bgColor = toBackgroundFillCss(backgroundStyle.objectBgColor);
                }
            }
        }
        // Non-overlay filter background colors are meant to replace the object background image.
        if (!choiceHasAnyAddons && ((isActive && filterStyle.selBgColorIsOn && !filterStyle.selOverlayOnImage) || (!isActive && !isEnabled && filterStyle.reqBgColorIsOn && !filterStyle.reqOverlayOnImage))) {
            bgStyles.bgImage = 'background-image: none;';
        }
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
            bgStyles.border = buildBorderCss(objectStyle.objectBorderWidth, objectStyle.objectBorderStyle, borderColor);
        }
        if (objectStyle.objectDropShadowIsOn) {
            const shadowCssRaw = String(objectStyle.objectDropShadowCss ?? '').trim();
            const useCssShadow = !!objectStyle.objectDropShadowUseCssIsOn && shadowCssRaw.length > 0;
            if (objectStyle.objectUseBoxShadowIsOn || sAddons) {
                const dropShadow = useCssShadow
                    ? shadowCssRaw
                    : `${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${objectStyle.objectDropShadowSpread}px ${hexToRgba(objectStyle.objectDropShadowColor)}`;
                bgStyles.boxShadow = `box-shadow: ${dropShadow};`;
            } else {
                const dropShadowFilter = useCssShadow
                    ? (/drop-shadow\s*\(/i.test(shadowCssRaw) ? shadowCssRaw : `drop-shadow(${shadowCssRaw})`)
                    : `drop-shadow(${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${hexToRgba(objectStyle.objectDropShadowColor)})`;
                filters.dropShadow = ` ${dropShadowFilter}`;
            }
        }
        setFilters(bgStyles, filters);
        const filterValue = Object.values(filters).join('');
        const hasFilters = filterValue.length > 0;
        const choicePageAllowsFilter = !choicePagesEnabled
            || !activeChoicePageAddon
            || !activeChoicePageAddon.isSelectable
            || !!activeChoicePageAddon.isActive;
        const applySharedChoiceFilterLayer = choiceHasAnyAddons && choicePageAllowsFilter;
        const imageBypassEnabled = getOptionBool(objectImageStyle.objectImgBypassFiltersIsOn, getOptionBool(objectImageStyle.rowImgBypassFiltersIsOn, false));
        const forceLayerForSharedFilter = hasFilters && (applySharedChoiceFilterLayer || (!choiceHasAnyAddons && imageBypassEnabled));
        const allowDirectContainerFilter = !choiceHasAnyAddons && !imageBypassEnabled;
        if (allowDirectContainerFilter && hasFilters) {
            bgStyles.filter = `filter:${filterValue};`;
        }

        let layer = '';
        let overlay = '';
        let borderLayer = '';
        if (objectBgMask) {
            const affectsText = sharedVignette.affectsText;
            if (affectsText) {
                bgStyles.maskWebkit = `-webkit-mask-image: ${objectBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${objectBgMaskComposite.webkit};`;
                bgStyles.mask = `mask-image: ${objectBgMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${objectBgMaskComposite.standard};`;
            }
            if (!affectsText || forceLayerForSharedFilter) {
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
                if (!affectsText) {
                    layerStyles.push(`-webkit-mask-image: ${objectBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${objectBgMaskComposite.webkit};`);
                    layerStyles.push(`mask-image: ${objectBgMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${objectBgMaskComposite.standard};`);
                }
                layer = layerStyles.join(' ');
                bgStyles.position = 'position: relative;';
                bgStyles.zIndex = 'z-index: 0;';
                bgStyles.isolation = 'isolation: isolate;';
            }
        }

        if (!layer && forceLayerForSharedFilter) {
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
                // Capture default/inherited choice background so selectable filters affect the full choice block.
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
        if (!layer && useChoiceLayerFilterMode) {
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
                // Keep a concrete shared choice background layer so mode-level bg-color overrides
                // can affect the parent choice section the same way they affect addon sections.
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

        if (objectBgOverlayCss) {
            const coloredVignetteAffectsText = sharedVignette.affectsText;
            overlay = [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                `z-index: ${coloredVignetteAffectsText ? 5 : 0};`,
                'border-radius: inherit;',
                objectBgOverlayCss
            ].join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        if (useChoiceLayerFilterMode && choiceHasAnyAddons && (bgStyles.border || bgStyles.borderImage)) {
            const borderLayerStyles: string[] = ['box-sizing: border-box;'];
            if (bgStyles.borderRadius) {
                borderLayerStyles.push(bgStyles.borderRadius);
            } else {
                const borderRadiusSuffix = objectStyle.objectBorderRadiusIsPixels ? 'px' : '%';
                borderLayerStyles.push(`border-radius: ${objectStyle.objectBorderRadiusTopLeft}${borderRadiusSuffix} ${objectStyle.objectBorderRadiusTopRight}${borderRadiusSuffix} ${objectStyle.objectBorderRadiusBottomRight}${borderRadiusSuffix} ${objectStyle.objectBorderRadiusBottomLeft}${borderRadiusSuffix};`);
            }
            if (bgStyles.borderImage) borderLayerStyles.push(bgStyles.borderImage);
            if (bgStyles.border) borderLayerStyles.push(bgStyles.border);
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
                borderLayerStyles.push(`border-color: var(--choice-layer-border-color, ${borderFallbackColor});`);
            }
            borderLayer = borderLayerStyles.join(' ');
            // Remove base border/border-image in layer mode so border rendering is owned by
            // each clipped filter root (selected/unselected/required/base).
            if (bgStyles.border) delete bgStyles.border;
            if (bgStyles.borderImage) delete bgStyles.borderImage;
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        return { container: Object.values(bgStyles).join(' '), layer, overlay, borderLayer };
    });
    let objectBackground = $derived.by(() => objectBackgroundStyles.container);
    let objectBackgroundLayer = $derived.by(() => objectBackgroundStyles.layer);
    let objectBackgroundOverlayLayer = $derived.by(() => objectBackgroundStyles.overlay);
    let choiceLayerBorderStyle = $derived.by(() => objectBackgroundStyles.borderLayer || '');
    let objectForegroundStyles = $derived.by(() => {
        if (!foregroundStyle) return { layer: '', overlay: '' };

        const fgColorOn = getOptionBool(foregroundStyle.objectBgColorIsOn, false);
        const fgNineSliceOn = getOptionBool(foregroundStyle.objectBgNineSliceIsOn, false);
        const fgVignetteOn = isVignetteEnabled(foregroundStyle, 'objectBg');
        const hasForeground = !!foregroundStyle.objectBackgroundImage
            || fgColorOn
            || fgNineSliceOn
            || fgVignetteOn;
        if (!hasForeground) return { layer: '', overlay: '' };

        const suffix = objectStyle.objectBorderRadiusIsPixels ? 'px' : '%';
        const baseStyles: string[] = [
            'position: absolute;',
            'inset: 0;',
            'pointer-events: none;',
            'z-index: 20;',
            `border-radius: ${objectStyle.objectBorderRadiusTopLeft}${suffix} ${objectStyle.objectBorderRadiusTopRight}${suffix} ${objectStyle.objectBorderRadiusBottomRight}${suffix} ${objectStyle.objectBorderRadiusBottomLeft}${suffix};`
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
                const foregroundFillCss = toBackgroundFillCss(foregroundStyle.objectBgColor);
                if (foregroundFillCss) {
                    baseStyles.push(foregroundFillCss);
                }
            }
        }

        const foregroundOverlayCss = buildVignetteOverlayLayerCss(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: objectClientWidth,
            elementHeight: objectClientHeight,
            size: '100% 100%',
            position: '0 0'
        });
        const foregroundVignette = buildVignetteInsetShadow(foregroundStyle, 'objectBg', { viewportWidth: windowWidth });
        if (foregroundVignette && !foregroundOverlayCss) {
            baseStyles.push(`box-shadow: ${foregroundVignette};`);
        }
        const foregroundMask = buildVignetteMaskImage(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: objectClientWidth,
            elementHeight: objectClientHeight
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
                'pointer-events: none;',
                'z-index: 21;',
                `border-radius: ${objectStyle.objectBorderRadiusTopLeft}${suffix} ${objectStyle.objectBorderRadiusTopRight}${suffix} ${objectStyle.objectBorderRadiusBottomRight}${suffix} ${objectStyle.objectBorderRadiusBottomLeft}${suffix};`,
                foregroundOverlayCss
            ].join(' ')
            : '';

        return { layer: baseStyles.join(' '), overlay };
    });
    let objectForegroundLayer = $derived.by(() => objectForegroundStyles.layer);
    let objectForegroundOverlayLayer = $derived.by(() => objectForegroundStyles.overlay);
    let objectOuterWrapStyle = $derived.by(() => {
        const margin = Number(objectStyle.objectMargin ?? 0) || 0;
        const heightStyle = fullHeight
            ? (margin > 0 ? `height: calc(100% - ${margin * 2}px);` : 'height: 100%;')
            : '';
        const fullHeightStyle = fullHeight ? `${heightStyle} display: flex; flex-direction: column;` : '';
        return `position: relative; margin: ${margin}px; ${fullHeightStyle}`;
    });
    let choiceAddonRowStyle = $derived.by(() => {
        if (!fullHeight) return '';
        if (choiceHasSelectableAddons) return 'align-content: stretch; min-height: 0;';
        return 'flex: 1 1 auto; align-content: stretch; min-height: 0;';
    });
    let selectableAddonRowStyle = $derived.by(() => {
        const baseStyle = (!fullHeight || !choiceHasSelectableAddons)
            ? choiceAddonRowStyle
            : 'display: flex; flex-direction: column; flex-wrap: nowrap; flex: 1 1 auto; align-content: stretch; align-items: stretch; min-height: 0;';
        return baseStyle;
    });
    let objectRowLayoutStyle = $derived.by(() => {
        if (!fullHeight) return '';
        if (!choiceHasSelectableAddons && !choicePagesEnabled) return '';
        return 'display: flex; flex-direction: column; flex-wrap: nowrap; min-height: 0;';
    });
    let choiceSharedSectionStyle = $derived.by(() => {
        if (!fullHeight) return '';
        if (choicePagesEnabled) return 'display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0;';
        if (!choiceHasSelectableAddons) return '';
        return 'display: flex; flex-direction: column; flex: 0 0 auto; min-height: 0;';
    });
    let choiceLayerContainerStyle = $derived.by(() => {
        if (!fullHeight) return '';
        if (!choiceHasSelectableAddons && !choicePagesEnabled) return '';
        return 'display: flex; flex-direction: column; height: 100%; min-height: 0;';
    });
    let choiceLayerOverlayContainerStyle = $derived.by(() => {
        if (!fullHeight) return '';
        if (!choiceHasSelectableAddons && !choicePagesEnabled) return '';
        return 'display: flex; flex-direction: column; height: 100%; min-height: 0;';
    });
    let choicePageAddonRowStyle = $derived.by(() => {
        const base = 'height: 100%; min-height: 0; align-content: stretch; align-items: stretch;';
        return `flex: 1 1 auto; ${base}`;
    });
    let choicePageStackStyle = $derived.by(() => {
        if (!choicePagesEnabled) return '';
        return 'display: flex; flex-direction: column; min-height: 100%; height: 100%;';
    });
    let choicePageContentStyle = $derived.by(() => {
        if (!choicePagesEnabled) return '';
        return 'flex: 1 1 auto; min-height: 0;';
    });
    let choicePageControlsElement = $state<HTMLDivElement | null>(null);
    let choicePageControlsClientHeight = $state(0);
    let choicePageControlsStyle = $derived.by(() => {
        const gap = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesGap ?? 8) || 0);
        const padX = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesPaddingX ?? 8) || 0);
        const padY = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesPaddingY ?? 8) || 0);
        const minH = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesMinHeight ?? 44) || 0);
        const borderWidth = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesBorderWidth ?? 1) || 0);
        const borderStyle = String(choiceCollapseStyle.choiceAddonPagesBorderStyle ?? 'solid');
        const borderColor = String(choiceCollapseStyle.choiceAddonPagesBorderColor ?? '#000000FF');
        const borderRadius = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesBorderRadius ?? 0) || 0);
        const styles: string[] = [
            'display: grid;',
            'grid-template-columns: 1fr 1fr 1fr;',
            'justify-items: stretch;',
            'align-items: stretch;',
            'margin-top: auto;',
            'flex: 0 0 auto;',
            `gap: ${gap}px;`,
            `padding: ${padY}px ${padX}px;`,
            `min-height: ${minH}px;`,
            'background: inherit;',
            `border-radius: ${borderRadius}px;`
        ];
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesBackgroundImageIsOn, false) && choiceCollapseStyle.choiceAddonPagesBackgroundImage) {
            styles.push(`background-image: url('${choiceCollapseStyle.choiceAddonPagesBackgroundImage}'); background-size: cover; background-position: center; background-repeat: no-repeat;`);
        }
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesBgColorIsOn, false)) {
            const fillCss = toBackgroundFillCss(choiceCollapseStyle.choiceAddonPagesBgColor);
            if (fillCss) styles.push(fillCss);
        }
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesApplyFilterBgOnOverride, false)) {
            let filterFill = '';
            if (isActive && filterStyle.selBgColorIsOn) {
                filterFill = toBackgroundFillCss(filterStyle.selFilterBgColor);
            } else if (!isActive && !isEnabled && filterStyle.reqBgColorIsOn) {
                filterFill = toBackgroundFillCss(filterStyle.reqFilterBgColor);
            }
            if (filterFill) styles.push(filterFill);
        }
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesVignetteIsOn, false)) {
            const vignetteStrength = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesVignetteStrength ?? 24) || 0);
            const vignetteColor = hexToRgba(choiceCollapseStyle.choiceAddonPagesVignetteColor ?? '#00000088');
            styles.push(`box-shadow: inset 0 0 ${vignetteStrength}px ${vignetteColor};`);
        }
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesBorderIsOn, false)) {
            if (getOptionBool(choiceCollapseStyle.choiceAddonPagesTopAndInnerBorderOnlyIsOn, false)) {
                styles.push(`border-top: ${borderWidth}px ${borderStyle} ${hexToRgba(borderColor)}; border-right: none; border-bottom: none; border-left: none;`);
            } else {
                styles.push(buildBorderCss(borderWidth, borderStyle, borderColor));
            }
        }
        if (objectColoredVignetteSkipsText) {
            styles.push('position: relative; z-index: 1;');
        }
        const activeSelectablePage = choicePagesEnabled && !!activeChoicePageAddon && !!activeChoicePageAddon.isSelectable;
        if (activeSelectablePage && !!activeChoicePageAddon?.isActive) {
            const filterParts: string[] = [];
            if (filterStyle.selFilterBlurIsOn) filterParts.push(` blur(${filterStyle.selFilterBlur}px)`);
            if (filterStyle.selFilterBrightIsOn) filterParts.push(` brightness(${filterStyle.selFilterBright}%)`);
            if (filterStyle.selFilterContIsOn) filterParts.push(` contrast(${filterStyle.selFilterCont}%)`);
            if (filterStyle.selFilterGrayIsOn) filterParts.push(` grayscale(${filterStyle.selFilterGray}%)`);
            if (filterStyle.selFilterHueIsOn) filterParts.push(` hue-rotate(${filterStyle.selFilterHue}deg)`);
            if (filterStyle.selFilterInvertIsOn) filterParts.push(` invert(${filterStyle.selFilterInvert}%)`);
            if (filterStyle.selFilterOpacIsOn) filterParts.push(` opacity(${filterStyle.selFilterOpac}%)`);
            if (filterStyle.selFilterSaturIsOn) filterParts.push(` saturate(${filterStyle.selFilterSatur})`);
            if (filterStyle.selFilterSepiaIsOn) filterParts.push(` sepia(${filterStyle.selFilterGray}%)`);
            if (!choicePageUsesChoiceSelectionFilter && filterParts.length > 0) {
                styles.push(`filter:${filterParts.join('')};`);
            }
        }
        return styles.join(' ');
    });
    let choicePagePrevBoxStyle = $derived.by(() => {
        const styles = [
            `display: flex; justify-content: ${choiceCollapseStyle.choiceAddonPagesPrevContentJustify ?? 'center'}; align-items: ${choiceCollapseStyle.choiceAddonPagesPrevContentAlign ?? 'center'};`,
            'height: 100%;',
            'align-self: stretch;',
            'min-width: 0;',
            'width: auto;'
        ];
        const useInnerBorders = getOptionBool(choiceCollapseStyle.choiceAddonPagesInnerBorderIsOn, false);
        const padY = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesPaddingY ?? 8) || 0);
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesBorderIsOn, false) && useInnerBorders) {
            styles.push(buildBorderCss(choiceCollapseStyle.choiceAddonPagesBorderWidth ?? 1, choiceCollapseStyle.choiceAddonPagesBorderStyle ?? 'solid', choiceCollapseStyle.choiceAddonPagesBorderColor ?? '#000000FF'));
            styles.push('border-top: none; border-bottom: none; border-left: none;');
            if (padY > 0) {
                styles.push(`margin-top: -${padY}px; margin-bottom: -${padY}px; padding-top: ${padY}px; padding-bottom: ${padY}px;`);
            }
        }
        return styles.join(' ');
    });
    let choicePageNextBoxStyle = $derived.by(() => {
        return `display: flex; justify-content: ${choiceCollapseStyle.choiceAddonPagesNextContentJustify ?? 'center'}; align-items: ${choiceCollapseStyle.choiceAddonPagesNextContentAlign ?? 'center'}; height: 100%; align-self: stretch; min-width: 0; width: auto;`;
    });
    let choicePageNumberBoxStyle = $derived.by(() => {
        const styles = [
            `display: flex; justify-content: ${choiceCollapseStyle.choiceAddonPagesNumberContentJustify ?? 'center'}; align-items: ${choiceCollapseStyle.choiceAddonPagesNumberContentAlign ?? 'center'};`,
            'height: 100%;',
            'align-self: stretch;',
            'min-width: 0;',
            'width: auto;'
        ];
        const useInnerBorders = getOptionBool(choiceCollapseStyle.choiceAddonPagesInnerBorderIsOn, false);
        const padY = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesPaddingY ?? 8) || 0);
        if (getOptionBool(choiceCollapseStyle.choiceAddonPagesBorderIsOn, false) && useInnerBorders) {
            styles.push(buildBorderCss(choiceCollapseStyle.choiceAddonPagesBorderWidth ?? 1, choiceCollapseStyle.choiceAddonPagesBorderStyle ?? 'solid', choiceCollapseStyle.choiceAddonPagesBorderColor ?? '#000000FF'));
            styles.push('border-top: none; border-bottom: none; border-left: none;');
            if (padY > 0) {
                styles.push(`margin-top: -${padY}px; margin-bottom: -${padY}px; padding-top: ${padY}px; padding-bottom: ${padY}px;`);
            }
        }
        return styles.join(' ');
    });
    let choicePageButtonStyle = $derived.by(() => {
        return 'width: 100%; height: 100%; border: none; background: transparent; padding: 0; margin: 0; cursor: pointer;';
    });
    let choicePageIconStyle = $derived.by(() => {
        const size = Math.max(0, Number(choiceCollapseStyle.choiceAddonPagesIconSize ?? 24) || 24);
        return `width: ${size}px; height: ${size}px; object-fit: contain;`;
    });

    let objectFilter = $derived.by(() => {
        const filters: Filters = {};

        setFilters({} as BgStyles, filters);
        if (Object.keys(filters).length === 0) {
            return '';
        }
        const filterValue = Object.values(filters).join('');
        return `filter:${filterValue};`;
    });
    type ChoiceFilterMode = 'selected' | 'unselected' | 'required';
    function buildChoiceFilterForMode(mode: ChoiceFilterMode): string {
        const modeFilters: Filters = {};
        if (mode === 'selected') {
            if (filterStyle.selFilterBlurIsOn) modeFilters.blur = ` blur(${filterStyle.selFilterBlur}px)`;
            if (filterStyle.selFilterBrightIsOn) modeFilters.brightness = ` brightness(${filterStyle.selFilterBright}%)`;
            if (filterStyle.selFilterContIsOn) modeFilters.contrast = ` contrast(${filterStyle.selFilterCont}%)`;
            if (filterStyle.selFilterGrayIsOn) modeFilters.grayscale = ` grayscale(${filterStyle.selFilterGray}%)`;
            if (filterStyle.selFilterHueIsOn) modeFilters.hueRotate = ` hue-rotate(${filterStyle.selFilterHue}deg)`;
            if (filterStyle.selFilterInvertIsOn) modeFilters.invert = ` invert(${filterStyle.selFilterInvert}%)`;
            if (filterStyle.selFilterOpacIsOn) modeFilters.opacity = ` opacity(${filterStyle.selFilterOpac}%)`;
            if (filterStyle.selFilterSaturIsOn) modeFilters.saturate = ` saturate(${filterStyle.selFilterSatur})`;
            if (filterStyle.selFilterSepiaIsOn) modeFilters.sepia = ` sepia(${filterStyle.selFilterGray}%)`;
        } else if (mode === 'unselected') {
            if (filterStyle.unselFilterBlurIsOn) modeFilters.blur = ` blur(${filterStyle.unselFilterBlur}px)`;
            if (filterStyle.unselFilterBrightIsOn) modeFilters.brightness = ` brightness(${filterStyle.unselFilterBright}%)`;
            if (filterStyle.unselFilterContIsOn) modeFilters.contrast = ` contrast(${filterStyle.unselFilterCont}%)`;
            if (filterStyle.unselFilterGrayIsOn) modeFilters.grayscale = ` grayscale(${filterStyle.unselFilterGray}%)`;
            if (filterStyle.unselFilterHueIsOn) modeFilters.hueRotate = ` hue-rotate(${filterStyle.unselFilterHue}deg)`;
            if (filterStyle.unselFilterInvertIsOn) modeFilters.invert = ` invert(${filterStyle.unselFilterInvert}%)`;
            if (filterStyle.unselFilterOpacIsOn) modeFilters.opacity = ` opacity(${filterStyle.unselFilterOpac}%)`;
            if (filterStyle.unselFilterSaturIsOn) modeFilters.saturate = ` saturate(${filterStyle.unselFilterSatur})`;
            if (filterStyle.unselFilterSepiaIsOn) modeFilters.sepia = ` sepia(${filterStyle.unselFilterGray}%)`;
        } else {
            if (filterStyle.reqFilterBlurIsOn) modeFilters.blur = ` blur(${filterStyle.reqFilterBlur}px)`;
            if (filterStyle.reqFilterBrightIsOn) modeFilters.brightness = ` brightness(${filterStyle.reqFilterBright}%)`;
            if (filterStyle.reqFilterContIsOn) modeFilters.contrast = ` contrast(${filterStyle.reqFilterCont}%)`;
            if (filterStyle.reqFilterGrayIsOn) modeFilters.grayscale = ` grayscale(${filterStyle.reqFilterGray}%)`;
            if (filterStyle.reqFilterHueIsOn) modeFilters.hueRotate = ` hue-rotate(${filterStyle.reqFilterHue}deg)`;
            if (filterStyle.reqFilterInvertIsOn) modeFilters.invert = ` invert(${filterStyle.reqFilterInvert}%)`;
            if (filterStyle.reqFilterOpacIsOn) modeFilters.opacity = ` opacity(${filterStyle.reqFilterOpac}%)`;
            if (filterStyle.reqFilterSaturIsOn) modeFilters.saturate = ` saturate(${filterStyle.reqFilterSatur})`;
            if (filterStyle.reqFilterSepiaIsOn) modeFilters.sepia = ` sepia(${filterStyle.reqFilterGray}%)`;
        }
        const filterValue = Object.values(modeFilters).join('');
        return filterValue ? `filter:${filterValue};` : '';
    }
    function rectToClipRect(
        rect: DOMRect,
        rootRect: DOMRect,
        targetWidth: number = rootRect.width,
        targetHeight: number = rootRect.height,
        bottomBleedPx: number = 1,
        topBleedPx: number = 0,
        rightBleedPx: number = 1,
        leftBleedPx: number = 0
    ): ClipRect | null {
        if (rect.width <= 0 || rect.height <= 0 || rootRect.width <= 0 || rootRect.height <= 0) return null;
        const scaleX = targetWidth > 0 ? (targetWidth / rootRect.width) : 1;
        const scaleY = targetHeight > 0 ? (targetHeight / rootRect.height) : 1;
        const left = Math.max(0, Math.min(targetWidth, ((rect.left - rootRect.left) - leftBleedPx) * scaleX));
        const top = Math.max(0, Math.min(targetHeight, ((rect.top - rootRect.top) - topBleedPx) * scaleY));
        const right = Math.max(0, Math.min(targetWidth, ((rect.right - rootRect.left) + rightBleedPx) * scaleX));
        const bottom = Math.max(0, Math.min(targetHeight, ((rect.bottom - rootRect.top) + bottomBleedPx) * scaleY));
        if (right - left <= 0.5 || bottom - top <= 0.5) return null;
        return { left, top, right, bottom };
    }
    let choiceSelectedFilter = $derived.by(() => buildChoiceFilterForMode('selected'));
    let choiceUnselectedFilter = $derived.by(() => buildChoiceFilterForMode('unselected'));
    let choiceRequiredFilter = $derived.by(() => buildChoiceFilterForMode('required'));
    let choicePageUsesChoiceSelectionFilter = $derived.by(() => {
        if (!choicePagesEnabled) return true;
        if (!activeChoicePageAddon) return true;
        if (activeChoicePageAddon.isSelectable) return !!activeChoicePageAddon.isActive;
        return true;
    });
    let applyChoicePageAreaFilter = $derived.by(() => {
        if (!choicePagesEnabled) {
            return !!sAddons;
        }
        if (!choiceHasAnyAddons) {
            // Avoid double-applying filters on plain choices when page mode is globally enabled.
            return false;
        }
        return choicePageUsesChoiceSelectionFilter;
    });
    function getChoiceLayerModeForSharedSection(): ChoiceLayerMode {
        if (!isEnabled) return 'required';
        return isActive && choicePageUsesChoiceSelectionFilter ? 'selected' : 'unselected';
    }
    function getChoiceLayerModeForAddon(addon: Addon): ChoiceLayerMode {
        if (!isEnabled) return 'required';
        if (!addonRequirementsMet(addon)) return 'required';
        if (addon.isSelectable) return addon.isActive ? 'selected' : 'unselected';
        return getChoiceLayerModeForSharedSection();
    }
    function extractBackgroundFillValue(fillCss: string): string {
        const match = fillCss.match(/background(?:-color)?:\s*([^;]+);?/i);
        return match ? match[1].trim() : '';
    }
    function buildChoiceLayerStyleForMode(mode: ChoiceLayerMode): ChoiceLayerStyleSpec {
        const styles: string[] = [];
        const filterCss = mode === 'selected'
            ? choiceSelectedFilter
            : mode === 'required'
                ? choiceRequiredFilter
                : choiceUnselectedFilter;
        if (filterCss) {
            styles.push(filterCss);
            const inverseFilterCss = buildInverseFilterDeclaration(filterCss);
            const inverseFilterValue = inverseFilterCss
                ? inverseFilterCss.replace(/^\s*filter\s*:\s*/i, '').replace(/;\s*$/i, '').trim()
                : '';
            styles.push(`--choice-layer-image-bypass-filter: ${inverseFilterValue || 'none'};`);
        }
        let hasBgOverride = false;
        if (mode === 'selected' && filterStyle.selBgColorIsOn) {
            const fillCss = toBackgroundFillCss(filterStyle.selFilterBgColor);
            if (fillCss) {
                const fillValue = extractBackgroundFillValue(fillCss);
                if (fillValue) {
                    styles.push(`--choice-layer-bg-filter: ${fillValue};`);
                    hasBgOverride = true;
                }
            }
        } else if (mode === 'required' && filterStyle.reqBgColorIsOn) {
            const fillCss = toBackgroundFillCss(filterStyle.reqFilterBgColor);
            if (fillCss) {
                const fillValue = extractBackgroundFillValue(fillCss);
                if (fillValue) {
                    styles.push(`--choice-layer-bg-filter: ${fillValue};`);
                    hasBgOverride = true;
                }
            }
        }
        if (mode === 'selected' && filterStyle.selBorderColorIsOn) {
            const selBorderColor = String(hexToRgba(filterStyle.selFilterBorderColor) ?? '').trim();
            if (selBorderColor) styles.push(`--choice-layer-border-color: ${selBorderColor};`);
        } else if (mode === 'required' && filterStyle.reqBorderColorIsOn) {
            const reqBorderColor = String(hexToRgba(filterStyle.reqFilterBorderColor) ?? '').trim();
            if (reqBorderColor) styles.push(`--choice-layer-border-color: ${reqBorderColor};`);
        }
        return {
            style: styles.join(' '),
            hasBgOverride
        };
    }
    function getChoiceLayerFilterDeclaration(mode: ChoiceLayerMode): string {
        if (mode === 'selected') return choiceSelectedFilter;
        if (mode === 'required') return choiceRequiredFilter;
        return choiceUnselectedFilter;
    }
    let choiceLayerStyleByMode = $derived.by(() => ({
        selected: buildChoiceLayerStyleForMode('selected'),
        unselected: buildChoiceLayerStyleForMode('unselected'),
        required: buildChoiceLayerStyleForMode('required')
    }));
    let choiceImageBypassEnabled = $derived.by(() => {
        const rowBypassFilters = getOptionBool(objectImageStyle.rowImgBypassFiltersIsOn, false);
        return getOptionBool(objectImageStyle.objectImgBypassFiltersIsOn, rowBypassFilters);
    });
    let useChoiceLayerFilterMode = $derived.by(() => {
        const modeStyles = choiceLayerStyleByMode;
        const hasChoiceLayerStyles = !!(modeStyles.selected.style || modeStyles.unselected.style || modeStyles.required.style);
        if (!hasChoiceLayerStyles) return false;
        if (choiceHasAnyAddons) return true;
        return choiceImageBypassEnabled;
    });
    let choiceRenderedAddonModes = $derived.by(() => {
        const renderedAddons = choiceRenderedAddons;
        const addonModes: ChoiceLayerAddonMode[] = [];
        for (let i = 0; i < renderedAddons.length; i++) {
            const addon = renderedAddons[i];
            addonModes.push({ addon, mode: getChoiceLayerModeForAddon(addon) });
        }
        return addonModes;
    });
    let choiceLayerUsesAddonOverlap = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return false;
        const addonModes = choiceRenderedAddonModes;
        if (addonModes.length < 2) return false;
        const firstMode = addonModes[0].mode;
        const hasMixedModes = addonModes.some((entry) => entry.mode !== firstMode);
        if (!hasMixedModes) return false;
        const choiceBoundaryOverlapOn = addonUsesOverlap(addonModes[0].addon, 'choice');
        const anyAddonBoundaryOverlapOn = addonModes.slice(0, -1).some((entry) => addonUsesBoundaryOverlap(entry.addon));
        return choiceBoundaryOverlapOn || anyAddonBoundaryOverlapOn;
    });
    let choiceLayerModeRects = $derived.by(() => perfMeasure('viewer.choiceLayerModeRects', () => {
        objectClientWidth;
        objectClientHeight;
        objectImageClientWidth;
        objectImageClientHeight;
        choiceSharedSectionClientHeight;
        selectableAddonRowClientHeight;
        choice.image;
        choiceTitleKey;
        choiceTextKey;
        oriTitleKey;
        scriptReqTitles.length;
        isActive;
        isEnabled;
        showChoicePageControls;
        activeChoicePageTarget;
        choiceGeometryResyncTick;
        const modeRects: ChoiceLayerRects = {
            selected: [],
            unselected: [],
            required: []
        };
        if (!useChoiceLayerFilterMode || !objectElement) return modeRects;
        const geometry = getChoiceGeometrySnapshot();
        if (!geometry) return modeRects;
        const rootRect = geometry.queryRootRect;
        const clipRootWidth = geometry.clipRootWidth;
        const clipRootHeight = geometry.clipRootHeight;

        const sharedMode = (choicePagesEnabled && activeChoicePageAddon && !addonRequirementsMet(activeChoicePageAddon))
            ? 'required'
            : getChoiceLayerModeForSharedSection();
        const addonRects: { mode: ChoiceLayerMode; rect: ClipRect; isSelectable: boolean }[] = [];
        const addonModes = choiceRenderedAddonModes;
        const addonCount = addonModes.length;
        let lastSelectableModeIndex = -1;
        for (let i = 0; i < addonCount; i++) {
            if (addonModes[i].addon.isSelectable) lastSelectableModeIndex = i;
        }
        const hasIndexedAddonRects = geometry.addonRectsByRenderIndex.size > 0;
        const applyMixedAddonOverlap = choiceLayerUsesAddonOverlap;
        const choiceBoundaryOverlapOn = applyMixedAddonOverlap && addonCount > 0 && addonUsesOverlap(addonModes[0].addon, 'choice');
        for (let i = 0; i < addonCount; i++) {
            const addon = addonModes[i].addon;
            const addonRenderIndex = getAddonRenderIndex(addon, i, !!addon.isSelectable);
            const indexedAddonRect = hasIndexedAddonRects
                ? geometry.addonRectsByRenderIndex.get(addonRenderIndex)
                : null;
            const sourceAddonRect = indexedAddonRect ?? geometry.addonRects[i];
            if (!sourceAddonRect) continue;
            const addonTopBleed = applyMixedAddonOverlap ? 0 : 0.5;
            const addonBottomBleed = (applyMixedAddonOverlap && i < (addonCount - 1) && addonUsesBoundaryOverlap(addon)) ? 1 : 0;
            const addonRect = rectToClipRect(sourceAddonRect, rootRect, clipRootWidth, clipRootHeight, addonBottomBleed, addonTopBleed, 1, 1);
            if (!addonRect) continue;
            if (applyMixedAddonOverlap) {
                addonRect.left = Math.max(0, Math.floor(addonRect.left));
                addonRect.top = Math.max(0, Math.ceil(addonRect.top));
                addonRect.right = Math.min(clipRootWidth, Math.ceil(addonRect.right));
                addonRect.bottom = Math.min(clipRootHeight, Math.ceil(addonRect.bottom));
            }
            const addonMode = addonModes[i].mode;
            const addonSpansChoiceWidth = (addonRect.right - addonRect.left) >= Math.max(1, clipRootWidth - 2);
            const forceFullWidthForRequiredNonSelectable = !addon.isSelectable && addonMode === 'required';
            if (addon.isSelectable || addonSpansChoiceWidth || forceFullWidthForRequiredNonSelectable) {
                // Full-width sections should own the full outer border span for their vertical range;
                // otherwise parent-mode strips can remain visible at the left/right perimeter.
                addonRect.left = 0;
                addonRect.right = clipRootWidth;
            }
            if (addon.isSelectable) {
                if (!choicePagesEnabled && i === lastSelectableModeIndex) {
                    // Let the last selectable section own the bottom border strip for its mode.
                    addonRect.bottom = clipRootHeight;
                }
            }
            addonRects.push({ mode: addonModes[i].mode, rect: addonRect, isSelectable: !!addon.isSelectable });
        }

        const useFullChoiceRectForShared = true;
        let sharedRect: ClipRect | null = null;
        if (useFullChoiceRectForShared) {
            sharedRect = {
                left: 0,
                top: 0,
                right: clipRootWidth,
                bottom: clipRootHeight
            };
        } else {
            if (geometry.sharedSectionRect) {
                sharedRect = rectToClipRect(geometry.sharedSectionRect, rootRect, clipRootWidth, clipRootHeight);
            }
        }
        if (sharedRect) {
            if (!useFullChoiceRectForShared && !choicePagesEnabled && choiceHasSelectableAddons) {
                let firstSelectableTop = Number.POSITIVE_INFINITY;
                for (let i = 0; i < addonRects.length; i++) {
                    const entry = addonRects[i];
                    if (!entry.isSelectable) continue;
                    if (entry.rect.top < firstSelectableTop) firstSelectableTop = entry.rect.top;
                }
                if (Number.isFinite(firstSelectableTop)) {
                    sharedRect.bottom = Math.min(sharedRect.bottom, Math.max(sharedRect.top, firstSelectableTop));
                }
            }
            const subtractionRects = addonRects.map((entry) => ({
                left: entry.rect.left,
                top: entry.rect.top,
                right: entry.rect.right,
                bottom: entry.rect.bottom
            }));
            if (choiceBoundaryOverlapOn && subtractionRects.length > 0) {
                subtractionRects[0].top = Math.min(subtractionRects[0].bottom, subtractionRects[0].top + 1);
            }
            const sharedCoreRects = subtractClipRects(sharedRect, subtractionRects);
            if (sharedCoreRects.length > 0) {
                modeRects[sharedMode].push(...sharedCoreRects);
            }
        }

        if (geometry.pageControlsRect && !useFullChoiceRectForShared) {
            const controlsRect = rectToClipRect(geometry.pageControlsRect, rootRect, clipRootWidth, clipRootHeight);
            if (controlsRect) modeRects[sharedMode].push(controlsRect);
        }

        for (let i = 0; i < addonRects.length; i++) {
            const entry = addonRects[i];
            modeRects[entry.mode].push(entry.rect);
        }

        return modeRects;
    }));
    let choiceLayerCoveredRects = $derived.by(() => {
        if (!useChoiceLayerFilterMode || objectClientWidth <= 0 || objectClientHeight <= 0) return [] as ClipRect[];
        const modeStyles = choiceLayerStyleByMode;
        const modeRects = choiceLayerModeRects;
        const useNoopLayers = choiceLayerUsesAddonOverlap;
        const coveredRects: ClipRect[] = [];
        for (let i = 0; i < choiceLayerModeOrder.length; i++) {
            const mode = choiceLayerModeOrder[i];
            const rects = modeRects[mode];
            if (!rects || rects.length === 0) continue;
            if (!modeStyles[mode].style && !useNoopLayers) continue;
            if (rects && rects.length > 0) coveredRects.push(...rects);
        }
        return coveredRects;
    });
    type NonNullInsetTuple = [number, number, number, number];
    type ChoiceLayerEntryMode = ChoiceLayerMode | 'base';
    const asNum = (v: unknown): number => {
        const n = Number(v);
        return Number.isFinite(n) ? n : 0;
    };
    let choiceLayerEntries = $derived.by(() => {
        if (!useChoiceLayerFilterMode || objectClientWidth <= 0 || objectClientHeight <= 0) {
            return [] as Array<{
                mode: ChoiceLayerEntryMode;
                style: string;
                hasBgOverride: boolean;
                clipPaths: InsetTuple[];
            }>;
        }

        const modeStyles = choiceLayerStyleByMode;
        const modeRects = choiceLayerModeRects;
        const useNoopLayers = choiceLayerUsesAddonOverlap;

        const entries: Array<{
            mode: ChoiceLayerEntryMode;
            style: string;
            hasBgOverride: boolean;
            clipPaths: InsetTuple[];
        }> = [];

        // Add base clip paths as a pseudo-layer so template can iterate one list.
        if (choiceLayerBaseClipPaths.length > 0) {
            entries.push({
                mode: 'base',
                style: '',
                hasBgOverride: false,
                clipPaths: choiceLayerBaseClipPaths.map((clip) =>
                    clip ? ([clip[0], clip[1], clip[2], clip[3]] as NonNullInsetTuple) : null
                )
            });
        }

        // Add mode layers (selected/unselected/required).
        for (let i = 0; i < choiceLayerModeOrder.length; i++) {
            const mode = choiceLayerModeOrder[i];
            const styleSpec = modeStyles[mode];
            const rects = modeRects[mode];
            const layerStyle = styleSpec.style || (useNoopLayers && rects && rects.length > 0 ? 'filter: none;' : '');

            if (!layerStyle) continue;
            if (!rects || rects.length === 0) continue;

            const clipPaths: InsetTuple[] = rects.map((rect) => {
                const t = clipRectToInsetTuple(rect, objectClientWidth, objectClientHeight);
                return t ? ([t[0], t[1], t[2], t[3]] as NonNullInsetTuple) : null;
            });

            entries.push({
                mode,
                style: layerStyle,
                hasBgOverride: styleSpec.hasBgOverride,
                clipPaths
            });
        }

        // Normalize clips globally and remove zero-height results.
        type ModeHeightAdds = Record<ChoiceLayerEntryMode, { top: number; bottom: number }>;
        const modeHeightAdds: ModeHeightAdds = {
            selected: {
                top: asNum(filterStyle.selFilterTopHeightAdd ?? 0),
                bottom: asNum(filterStyle.selFilterBottomHeightAdd ?? 0),
            },
            required: {
                top: asNum(filterStyle.reqFilterTopHeightAdd ?? 0),
                bottom: asNum(filterStyle.reqFilterBottomHeightAdd ?? 0),
            },
            unselected: {
                top: asNum(filterStyle.unselFilterTopHeightAdd ?? 0),
                bottom: asNum(filterStyle.unselFilterBottomHeightAdd ?? 0),
            },
            base: {
                top: asNum(filterStyle.unselFilterTopHeightAdd ?? 0),
                bottom: asNum(filterStyle.unselFilterBottomHeightAdd ?? 0),
            },
        };

        const refs: Array<{ mode: ChoiceLayerEntryMode; tuple: NonNullInsetTuple }> = [];
        for (let e = 0; e < entries.length; e++) {
            const clips = entries[e].clipPaths;
            for (let c = 0; c < clips.length; c++) {
                const tuple = clips[c];
                if (tuple !== null) refs.push({ mode: entries[e].mode, tuple });
            }
        }

        refs.sort((a, b) => a.tuple[0] - b.tuple[0]);

        const normalized: Array<{ mode: ChoiceLayerEntryMode; tuple: NonNullInsetTuple }> = [];
        let prevY = 0;
        let prevH = 0;

        for (let i = 0; i < refs.length; i++) {
            const tuple = refs[i].tuple;
            const mode = refs[i].mode;

            const oldY = tuple[0];
            const oldH = tuple[2];

            let newY = i === 0 ? 0 : (Math.ceil(prevY + prevH) + 1);
            const shiftedH = oldH - (newY - oldY);

            let newH = Math.floor(shiftedH);
            const last = i === refs.length - 1;
            if (last) {
                newH = shiftedH;
            }
            if (!Number.isFinite(newH) || newH < 0) {
                newH = 0;
                tuple[0] = newY;
                tuple[2] = newH;
                continue;
            } else if (!last) {
                prevH = newH;
                newH += 1.0;
            } else {
                prevH = newH;
            }

            const current: NonNullInsetTuple = [newY, tuple[1], newH, tuple[3]];
            const prev = normalized.length > 0 ? normalized[normalized.length - 1] : null;

            if (prev !== null && ((prev.tuple[0] + prev.tuple[2]) - current[0] > .05)) {
                const shiftedY = prev.tuple[0] + prev.tuple[2];
                newH = (newH - (shiftedY - newY)) + 1;
                newY = shiftedY;
                current[0] = newY;
                current[2] = newH;
            }

            if (prev && prev.mode === mode) {
                prev.tuple[2] = prev.tuple[2] + current[2] + 1;
            } else {
                normalized.push({ mode, tuple: current });
            }

            tuple[0] = newY;
            tuple[2] = newH;
            prevY = newY;
        }

        // Rebuild clipPaths per entry mode using only normalized clips.
        const entryIndexByMode = new Map<ChoiceLayerEntryMode, number>();
        for (let i = 0; i < entries.length; i++) {
            entries[i].clipPaths = [];
            if (!entryIndexByMode.has(entries[i].mode)) {
                entryIndexByMode.set(entries[i].mode, i);
            }
        }

        for (let i = 0; i < normalized.length; i++) {
            const seg = normalized[i];
            const entryIndex = entryIndexByMode.get(seg.mode);
            if (entryIndex === undefined) continue;
            seg.tuple[0] = seg.tuple[0] - modeHeightAdds[seg.mode].top;
            seg.tuple[2] = seg.tuple[2] + modeHeightAdds[seg.mode].bottom + modeHeightAdds[seg.mode].top;
            if (Number.isFinite(seg.tuple[2]) && seg.tuple[2] > 0) {
                entries[entryIndex].clipPaths.push(seg.tuple);
            }
        }

        return entries;
    });
    let shouldUseChoiceLayerClipping = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return false;
        if (choiceLayerEntries.length === 0) return false;
        if (choiceLayerEntries.length > 1) return true;
        if (objectClientWidth <= 0 || objectClientHeight <= 0) return false;
        const inverseRects = buildInverseClipRects(choiceLayerCoveredRects, objectClientWidth, objectClientHeight);
        return inverseRects.length > 0;
    });
    let useChoiceLayerAddonIsolation = $derived(useChoiceLayerFilterMode && shouldUseChoiceLayerClipping);
    let shouldClipChoiceLayerBase = $derived.by(() => {
        if (!shouldUseChoiceLayerClipping) return false;
        const sharedVignette = activeChoicePageSharedVignette;
        if (choiceLayerBorderStyle && choiceHasAnyAddons) return true;
        if (filterStyle.selFilterOpacIsOn || filterStyle.unselFilterOpacIsOn || filterStyle.reqFilterOpacIsOn) return true;
        if (choiceLayerEntries.some((entry) => entry.hasBgOverride)) return true;
        if (isVignetteEnabled(sharedVignette.source, sharedVignette.prefix)) return true;
        if (isVignetteEnabled(objectImageStyle, 'objectImg')) return true;
        if (isTransparentVignetteEnabled(sharedVignette.source, sharedVignette.prefix)) return true;
        if (isTransparentVignetteEnabled(objectImageStyle, 'objectImg')) return true;
        return false;
    });
    let choiceLayerBaseClipPaths = $derived.by(() => {
        if (objectClientWidth <= 0 || objectClientHeight <= 0) return [] as InsetTuple[];
        const Rects = buildInverseClipRects(choiceLayerCoveredRects, objectClientWidth, objectClientHeight);
        return Rects.map((rect) => clipRectToInsetTuple(rect, objectClientWidth, objectClientHeight));
    });
    function hashChoiceLayerKey(input: string): string {
        // FNV-1a 32-bit hash -> short URL/id-safe token
        let hash = 0x811c9dc5;
        for (let i = 0; i < input.length; i++) {
            hash ^= input.charCodeAt(i);
            hash = Math.imul(hash, 0x01000193);
        }
        return (hash >>> 0).toString(36);
    }
    let choiceLayerClipRevision = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return 'off';
        const parts: string[] = [String(Math.max(1, objectClientWidth)), String(Math.max(1, objectClientHeight))];
        for (let i = 0; i < choiceLayerEntries.length; i++) {
            const entry = choiceLayerEntries[i];
            parts.push(entry.mode);
            parts.push(entry.hasBgOverride ? '1' : '0');
            const clips = entry.clipPaths;
            parts.push(String(clips.length));
            for (let j = 0; j < clips.length; j++) {
                const clip = clips[j];
                if (clip === null) {
                    parts.push('n');
                } else {
                    parts.push(`${clip[0].toFixed(3)},${clip[1].toFixed(3)},${clip[2].toFixed(3)},${clip[3].toFixed(3)}`);
                }
            }
        }
        return hashChoiceLayerKey(parts.join('|'));
    });
    // Keep filter composition on explicit layers (content/background) to avoid backdrop-filter
    // edge cases where text/background diverge.
    let objectBackdropFilter = $derived.by(() => '');
    let choiceOuterOverlayClass = $derived.by(() => {
        if (useChoiceLayerFilterMode) return '';
        const selOverlayOn = isActive && choicePageUsesChoiceSelectionFilter && filterStyle.selOverlayOnImage;
        const overlayOn = selOverlayOn || (!isEnabled && filterStyle.reqOverlayOnImage);
        return overlayOn && !choiceHasSelectableAddons ? 'bg-overlay ' : '';
    });
    let objectInnerContainerClass = $derived.by(() => {
        if (useChoiceLayerFilterMode) return 'w-100';
        const selOverlayOn = isActive && choicePageUsesChoiceSelectionFilter && filterStyle.selOverlayOnImage;
        const overlayOn = selOverlayOn || (!isEnabled && filterStyle.reqOverlayOnImage);
        return overlayOn && choiceHasSelectableAddons ? 'w-100 bg-overlay' : 'w-100';
    });
    let objectInnerContainerStyle = $derived.by(() => {
        const styles: string[] = [];
        if (objectBackdropFilter) {
            styles.push(objectBackdropFilter);
        }
        if (choicePagesEnabled) {
            styles.push('display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; height: 100%;');
        }
        styles.push('border-radius: inherit;');
        return styles.join(' ');
    });
    let objectInnerBackgroundStyles = $derived.by(() => {
        return { layer: '', overlay: '' };
    });
    let objectInnerBackgroundLayerStyle = $derived.by(() => objectInnerBackgroundStyles.layer);
    let objectInnerBackgroundOverlayStyle = $derived.by(() => objectInnerBackgroundStyles.overlay);

    let objectImage = $derived.by(() => {
        let styles: string[] = [];
        const suffix = objectImageStyle.objectImgBorderRadiusIsPixels ? 'px' : '%';
        const imageMaskWidth = (isBackpack && objectImageClientWidth > 0) ? objectImageClientWidth : objectClientWidth;
        const imageMaskHeight = (isBackpack && objectImageClientHeight > 0) ? objectImageClientHeight : objectClientHeight;
        const objectVignetteWidth = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.width || objectClientWidth || 1));
        const objectVignetteHeight = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.height || objectClientHeight || 1));
        const objectImgVignette = buildVignetteInsetShadow(objectImageStyle, 'objectImg', { viewportWidth: windowWidth });
        const objectImgMask = buildVignetteMaskImage(objectImageStyle, 'objectImg', {
            viewportWidth: windowWidth,
            elementWidth: imageMaskWidth,
            elementHeight: imageMaskHeight
        });
        const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
        let objectBgMaskForImage = '';
        let objectBgMaskForImageSize = '100% 100%';
        let objectBgMaskForImagePosition = '0 0';
        if (!objectBgAffectsText) {
            let sharedWidth = objectVignetteWidth;
            let sharedHeight = objectVignetteHeight;
            let sharedOffsetX = 0;
            let sharedOffsetY = 0;
            if (isBackpack && imageMaskWidth > 0 && imageMaskHeight > 0) {
                sharedWidth = imageMaskWidth;
                sharedHeight = imageMaskHeight;
            } else {
                const objectRect = objectElement?.getBoundingClientRect();
                const imageRect = objectImageElement?.getBoundingClientRect();
                if (objectRect && imageRect && objectRect.width > 0 && objectRect.height > 0) {
                    sharedOffsetX = imageRect.left - objectRect.left;
                    sharedOffsetY = imageRect.top - objectRect.top;
                }
            }
            objectBgMaskForImage = buildVignetteMaskImage(backgroundStyle, 'objectBg', {
                viewportWidth: windowWidth,
                elementWidth: sharedWidth,
                elementHeight: sharedHeight
            });
            if (objectBgMaskForImage && sharedWidth > 0 && sharedHeight > 0) {
                objectBgMaskForImageSize = `${sharedWidth}px ${sharedHeight}px`;
                objectBgMaskForImagePosition = `${-sharedOffsetX}px ${-sharedOffsetY}px`;
            }
        }
        const finalObjectMasks = [objectImgMask, objectBgMaskForImage].filter(Boolean) as string[];
        const finalObjectImageMask = finalObjectMasks.join(', ');
        const objectImgMaskComposite = getVignetteMaskComposite(objectImageStyle, 'objectImg');
        const objectBgMaskForImageComposite = getVignetteMaskComposite(backgroundStyle, 'objectBg');
        const hasObjectImgMask = !!objectImgMask;
        const hasObjectBgMaskForImage = !!objectBgMaskForImage;
        const objectSharedMaskOnly = hasObjectBgMaskForImage && !hasObjectImgMask;
        const finalObjectImageMaskSize = hasObjectImgMask && hasObjectBgMaskForImage
            ? `100% 100%, ${objectBgMaskForImageSize}`
            : (objectSharedMaskOnly ? objectBgMaskForImageSize : '100% 100%');
        const finalObjectImageMaskPosition = hasObjectImgMask && hasObjectBgMaskForImage
            ? `0 0, ${objectBgMaskForImagePosition}`
            : (objectSharedMaskOnly ? objectBgMaskForImagePosition : '0 0');
        const finalObjectImageMaskComposite = objectImgMaskComposite.standard === 'add' || objectBgMaskForImageComposite.standard === 'add'
            ? { webkit: 'source-over', standard: 'add' }
            : { webkit: 'source-in', standard: 'intersect' };

        styles.push('display: block; width: 100%;');
        if (getImageSamplingNearestForField(choice, 'image', false)) {
            styles.push('image-rendering: crisp-edges; image-rendering: pixelated;');
        }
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
            styles.push(buildBorderCss(objectImageStyle.objectImgBorderWidth, objectImageStyle.objectImgBorderStyle, borderColor));
        }
        if (objectImgVignette && !(choiceImageBypassEnabled && useChoiceLayerFilterMode)) {
            styles.push(`box-shadow: ${objectImgVignette};`);
        }
        if (choiceImageBypassEnabled) {
            styles.push('--choice-layer-bypass-image: 1;');
            if (useChoiceLayerFilterMode) {
                const layerSourceFilter = getChoiceLayerFilterDeclaration(getChoiceLayerModeForSharedSection());
                const inverseFilter = buildInverseFilterDeclaration(layerSourceFilter || objectFilter);
                const inverseFilterValue = inverseFilter
                    ? inverseFilter.replace(/^\s*filter\s*:\s*/i, '').replace(/;\s*$/i, '').trim()
                    : '';
                styles.push(`filter: ${inverseFilterValue || 'none'};`);
            } else if (applyChoicePageAreaFilter) {
                const inverseFilter = buildInverseFilterDeclaration(objectFilter);
                if (inverseFilter) {
                    styles.push(inverseFilter);
                }
            }
        }
        if (finalObjectImageMask) {
            const isMultiMask = finalObjectImageMask.includes(',');
            if (isMultiMask) {
                styles.push(`-webkit-mask-image: ${finalObjectImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalObjectImageMaskSize}; -webkit-mask-position: ${finalObjectImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${finalObjectImageMaskComposite.webkit};`);
                styles.push(`mask-image: ${finalObjectImageMask}; mask-repeat: no-repeat; mask-size: ${finalObjectImageMaskSize}; mask-position: ${finalObjectImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${finalObjectImageMaskComposite.standard};`);
            } else {
                styles.push(`-webkit-mask-image: ${finalObjectImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalObjectImageMaskSize}; -webkit-mask-position: ${finalObjectImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box;`);
                styles.push(`mask-image: ${finalObjectImageMask}; mask-repeat: no-repeat; mask-size: ${finalObjectImageMaskSize}; mask-position: ${finalObjectImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box;`);
            }
        }

        return styles.join(' ');
    });
    let objectImageWrap = $derived.by(() => {
        const width = resolveNumericStyle(objectImageStyle.objectImageWidth, 100);
        const marginTop = resolveNumericStyle(objectImageStyle.objectImageMarginTop, 0);
        const marginBottom = resolveNumericStyle(objectImageStyle.objectImageMarginBottom, 0);
        return `position: relative; display: block; width: ${width}%; margin: ${marginTop}% auto ${marginBottom}% auto;`;
    });
    let objectImageOverlayStyle = $derived.by(() => {
        const objectVignetteWidth = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.width || objectClientWidth || 1));
        const objectVignetteHeight = Math.max(1, Number(objectChoiceVignetteEffectiveRegion.height || objectClientHeight || 1));
        const objectImageRect = objectImageElement?.getBoundingClientRect();
        const objectImageOverlayWidth = objectImageRect && objectImageRect.width > 0 ? objectImageRect.width : objectClientWidth;
        const objectImageOverlayHeight = objectImageRect && objectImageRect.height > 0 ? objectImageRect.height : objectClientHeight;
        let overlayCss = buildVignetteOverlayLayerCss(objectImageStyle, 'objectImg', {
            viewportWidth: windowWidth,
            elementWidth: objectImageOverlayWidth,
            elementHeight: objectImageOverlayHeight,
            size: '100% 100%',
            position: '0 0'
        });
        const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
        if (!overlayCss && !isVignetteEnabled(objectImageStyle, 'objectImg') && !objectBgAffectsText) {
            let size = objectVignetteWidth > 0 && objectVignetteHeight > 0
                ? `${objectVignetteWidth}px ${objectVignetteHeight}px`
                : '100% 100%';
            let position = '0 0';
            let sharedWidth = objectVignetteWidth;
            let sharedHeight = objectVignetteHeight;
            if (isBackpack && objectImageOverlayWidth > 0 && objectImageOverlayHeight > 0) {
                sharedWidth = objectImageOverlayWidth;
                sharedHeight = objectImageOverlayHeight;
                size = '100% 100%';
                position = '0 0';
            } else {
                const objectRect = objectElement?.getBoundingClientRect();
                const imageRect = objectImageElement?.getBoundingClientRect();
                if (objectRect && imageRect && objectRect.width > 0 && objectRect.height > 0) {
                    position = `${-(imageRect.left - objectRect.left)}px ${-(imageRect.top - objectRect.top)}px`;
                }
            }
            overlayCss = buildVignetteOverlayLayerCss(backgroundStyle, 'objectBg', {
                viewportWidth: windowWidth,
                elementWidth: sharedWidth,
                elementHeight: sharedHeight,
                size,
                position
            });
        }

        if (!overlayCss) return '';
        const suffix = objectImageStyle.objectImgBorderRadiusIsPixels ? 'px' : '%';
        const inset = objectImageStyle.objectImgBorderIsOn ? Math.max(0, Number(objectImageStyle.objectImgBorderWidth ?? 0)) : 0;
        const tl = objectImageStyle.objectImgBorderRadiusTopLeft ?? 0;
        const tr = objectImageStyle.objectImgBorderRadiusTopRight ?? 0;
        const br = objectImageStyle.objectImgBorderRadiusBottomRight ?? 0;
        const bl = objectImageStyle.objectImgBorderRadiusBottomLeft ?? 0;
        const styles = [
            'position:absolute;',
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
        style.push(...buildTextAdvancedStyles(textStyle, 'scoreText'));
        if (choice.isActive && filterStyle.selScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.selFilterSTextColor));
        } else if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.reqFilterSTextColor));
        } else {
            style.push(`color: ${hexToRgba(textStyle.scoreTextColor)};`);
        }
        if (objectColoredVignetteSkipsText) {
            style.push('position: relative; z-index: 1;');
        }

        return style.join(' ');
    });

    $effect(() => {
        if (mainDiv) options.mainDiv = mainDiv;
        if (isBackpack) options.isBackpack = isBackpack;
    });

    function setFilters(bgStyles: BgStyles, filters: Filters) {
        const allowSelectedFilter = choicePageUsesChoiceSelectionFilter;
        if (isEnabled || (isActive && allowSelectedFilter)) {
            if (isActive && allowSelectedFilter) {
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
                if (filterStyle.selBgColorIsOn && !choiceHasAnyAddons) {
                    const overlayColor = hexToRgba(filterStyle.selFilterBgColor);
                    if (filterStyle.selOverlayOnImage) {
                        bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                    } else {
                        bgStyles.bgColor = toBackgroundFillCss(filterStyle.selFilterBgColor);
                    }
                }
                if (objectStyle.objectGradientIsOn) {
                    const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnSelect);
                    if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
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
                    const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradient);
                    if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                }
            }
            if (isEnabled && app.isPointerCursor && !choice.isNotSelectable && (!choice.isSelectableMultiple || (choice.allowSelectByClick && Number(choice.multipleUseVariable ?? 0) === Number(choice.numMultipleTimesMinus ?? 0)))) {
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
            if (filterStyle.reqBgColorIsOn && !choiceHasAnyAddons) {
                const overlayColor = hexToRgba(filterStyle.reqFilterBgColor);
                if (filterStyle.reqOverlayOnImage) {
                    bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                } else {
                    bgStyles.bgColor = toBackgroundFillCss(filterStyle.reqFilterBgColor);
                }
            }
            if (objectStyle.objectGradientIsOn) {
                const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnReq);
                if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
            }
        }
    }

    function objectWidthClass() {
        if (forceObjectWidthClass) return forceObjectWidthClass;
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

    function goToPreviousChoicePage(e?: Event) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (!choicePagesEnabled || !canGoToPreviousChoicePage) return;
        choicePageIndex -= 1;
    }

    function goToNextChoicePage(e?: Event) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (!choicePagesEnabled || !canGoToNextChoicePage) return;
        choicePageIndex += 1;
    }

    function getChoiceScrollPosition() {
        const scrollContainer = mainDiv
            || (objectElement?.closest('.s-main') as HTMLElement | null)
            || (document.scrollingElement as HTMLElement | null);
        const top = scrollContainer ? scrollContainer.scrollTop : (typeof window !== 'undefined' ? window.scrollY : 0);
        const left = scrollContainer ? scrollContainer.scrollLeft : (typeof window !== 'undefined' ? window.scrollX : 0);
        return { top, left };
    }

    function resolveChoiceActivationTarget(e?: MouseEvent | PointerEvent): HTMLElement | null {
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
            if (objectElement && !objectElement.contains(hit)) continue;
            return hit;
        }
        if (rawTarget && objectElement && objectElement.contains(rawTarget)) return rawTarget;
        return rawTarget;
    }

    function handleChoiceClick(e: MouseEvent) {
        if (useFastMobilePressDetection) {
            const now = performance.now();
            if (now - choiceLastFastTapActivationAt < fastTapDedupWindowMs || shouldSuppressGlobalFastTapClick(now)) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
        }
        activateObject(choice, row, e, true);
    }

    function handleChoicePointerDown(e: PointerEvent) {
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
        const target = e.target as HTMLElement | null;
        if (target?.closest('.choice-addon-pages-controls')) return;
        const scroll = getChoiceScrollPosition();
        choiceFastTapGesture = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startScrollTop: scroll.top,
            startScrollLeft: scroll.left,
            startedAt: performance.now()
        };
    }

    function handleChoicePointerMove(e: PointerEvent) {
        if (!useFastMobilePressDetection || !choiceFastTapGesture) return;
        if (e.pointerId !== choiceFastTapGesture.pointerId) return;
        const dx = Math.abs(e.clientX - choiceFastTapGesture.startX);
        const dy = Math.abs(e.clientY - choiceFastTapGesture.startY);
        if (dx > fastTapMoveThresholdPx || dy > fastTapMoveThresholdPx) {
            choiceFastTapGesture = null;
        }
    }

    function handleChoicePointerCancel(e?: PointerEvent) {
        if (!useFastMobilePressDetection) return;
        const currentTarget = e?.currentTarget as HTMLElement | null;
        if (currentTarget && e && typeof currentTarget.hasPointerCapture === 'function' && currentTarget.hasPointerCapture(e.pointerId)) {
            try {
                currentTarget.releasePointerCapture(e.pointerId);
            } catch {
                // Ignore browsers that reject pointer release.
            }
        }
        choiceFastTapGesture = null;
    }

    function handleChoicePointerUp(e: PointerEvent) {
        if (!useFastMobilePressDetection) return;
        const currentTarget = e.currentTarget as HTMLElement | null;
        if (currentTarget && typeof currentTarget.hasPointerCapture === 'function' && currentTarget.hasPointerCapture(e.pointerId)) {
            try {
                currentTarget.releasePointerCapture(e.pointerId);
            } catch {
                // Ignore browsers that reject pointer release.
            }
        }
        const gesture = choiceFastTapGesture;
        if (!gesture || e.pointerId !== gesture.pointerId) return;
        choiceFastTapGesture = null;
        const now = performance.now();
        const duration = now - gesture.startedAt;
        const dx = Math.abs(e.clientX - gesture.startX);
        const dy = Math.abs(e.clientY - gesture.startY);
        const scroll = getChoiceScrollPosition();
        const scrolled = Math.abs(scroll.top - gesture.startScrollTop) > 2 || Math.abs(scroll.left - gesture.startScrollLeft) > 2;
        if (dx > fastTapMoveThresholdPx || dy > fastTapMoveThresholdPx || scrolled || duration > fastTapDurationThresholdMs) return;
        e.preventDefault();
        e.stopPropagation();
        armGlobalFastTapClickSuppression(now);
        activateObject(choice, row, e, true);
        choiceLastFastTapActivationAt = now;
    }

    function getClickedAddonFromTarget(target: HTMLElement, localChoice: Choice): Addon | null {
        if (!localChoice.addons || localChoice.addons.length === 0) return null;
        const addonElement = target.closest('.addon') as HTMLElement | null;
        if (!addonElement) return null;
        const classes = Array.from(addonElement.classList);
        for (let i = 0; i < classes.length; i++) {
            const cls = classes[i];
            if (!cls.startsWith('addon-')) continue;
            const addonId = cls.slice(6);
            for (let j = 0; j < localChoice.addons.length; j++) {
                const addon = localChoice.addons[j];
                if (addon.id === addonId) return addon;
            }
            return null;
        }
        return null;
    }

    function activateObject(localChoice: Choice, localRow: Row, e?: MouseEvent | PointerEvent, isManually: boolean = false) {
        const target = resolveChoiceActivationTarget(e);
        let origRow = localRow;

        options.isOverDlg = false;
        options.isOverImg = false;

        if (target?.closest('.choice-addon-pages-controls')) return;

        if (localRow.isResultRow || localRow.isGroupRow) {
            const cMap = choiceMap.get(localChoice.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (target) {
            const clickedAddon = getClickedAddonFromTarget(target, localChoice);
            if (clickedAddon?.isSelectable) {
                const canSelectParent = checkRequirements(localChoice.requireds)
                    && checkAllScriptRequirements(localChoice)
                    && !localRow.isInfoRow
                    && (!isManually || !localChoice.isNotSelectable)
                    && !localChoice.forcedActivated;
                if (!localChoice.isActive && canSelectParent) {
                    if (localChoice.isSelectableMultiple) {
                        if (localChoice.id === choice.id && localChoice.allowSelectByClick && Number(localChoice.multipleUseVariable ?? 0) === Number(localChoice.numMultipleTimesMinus ?? 0)) {
                            if (!closestByClassPrefix(target, 'multi-', 'choice-')) {
                                selectedOneMore(localChoice, origRow, options);
                            }
                        }
                    } else {
                        selectObject(localChoice, origRow, options);
                    }
                }
                return;
            }
            if (clickedAddon && localChoice.isActive) return;
        }

        if (localChoice.isSelectableMultiple) {
            if (localChoice.id === choice.id && localChoice.allowSelectByClick && Number(localChoice.multipleUseVariable ?? 0) === Number(localChoice.numMultipleTimesMinus ?? 0)) {
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'choice-')) return;
                }

                selectedOneMore(localChoice, origRow, options);
            }
        } else {
            if (checkRequirements(localChoice.requireds) && checkAllScriptRequirements(localChoice) && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable) && !localChoice.forcedActivated) {
                if (localChoice.isActive) {
                    if (!localChoice.selectOnce && !localChoice.isAutoActive) deselectObject(localChoice, origRow, options);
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

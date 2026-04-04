<Dialog
    bind:open
    escapeKeyAction={currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateChoiceCollapseIsOn ?? false, (e) => data.privateChoiceCollapseIsOn = e} onchange={() => {
                    if (data.privateChoiceCollapseIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateChoiceCollapseIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateChoiceCollapseIsOn');
                        const temp: Partial<StyleType> = {};
                        collapseKeys.forEach((key) => {
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                const val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val as any;
                            } else if (Object.prototype.hasOwnProperty.call(objectStyling, key)) {
                                const fallback = objectStyling[key as keyof StyleType];
                                if (typeof fallback !== 'undefined') temp[key as keyof StyleType] = fallback as any;
                            }
                        });
                        data.styling = { ...(data.styling || {}), ...temp };
                        if (!(data as any).varExpressions) (data as any).varExpressions = {};
                        collapseKeys.forEach((key) => {
                            if (inheritedExprOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedExprOwner.varExpressions, key)) {
                                (data as any).varExpressions[key] = inheritedExprOwner.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        (data as any).varExpressions = { ...(data as any).varExpressions };
                        styling = data.styling!;
                    } else {
                        collapseKeys.forEach((key) => {
                            if (data.styling && Object.prototype.hasOwnProperty.call(data.styling, key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                            if ((data as any).varExpressions && Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        if ((data as any).varExpressions) {
                            (data as any).varExpressions = { ...(data as any).varExpressions };
                        }
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Choice Collapse Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Choice Collapse Design</span>
        {/if}
        <FormField>
            <Checkbox bind:checked={isTransparent} />
            {#snippet label()}
                Preview Behind Dialog
            {/snippet}
        </FormField>
    </Title>
    <Content class="p-0">
        <Card class="no-shadow">
            <CardContent>
                <div class:disabled={isDialogDisabled} class="container-fluid">
                    <VarField
                        bind:value={() => styling.choiceAddonPagesIsOn ?? false, (v) => styling.choiceAddonPagesIsOn = v}
                        bind:expression={() => owner.varExpressions?.choiceAddonPagesIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesIsOn = v; else delete owner.varExpressions.choiceAddonPagesIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                        type="checkbox"
                        label="Enable Choice Addon Pages"
                    />
                    <Accordion class="mt-2">
                        <Panel>
                            <Header>Choice Addon Pages Settings</Header>
                            <AcdContent>
                                <div class:disabled={!showExprSubOptions('choiceAddonPagesIsOn')} class="row">
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevText ?? 'Prev.', (v) => styling.choiceAddonPagesPrevText = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevText = v; else delete owner.varExpressions.choiceAddonPagesPrevText; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="text"
                                            label="Previous Button Text"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextText ?? 'Next.', (v) => styling.choiceAddonPagesNextText = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextText = v; else delete owner.varExpressions.choiceAddonPagesNextText; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="text"
                                            label="Next Button Text"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesMinHeight ?? 44, (v) => styling.choiceAddonPagesMinHeight = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesMinHeight ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesMinHeight = v; else delete owner.varExpressions.choiceAddonPagesMinHeight; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="number"
                                            label="Controls Min Height"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesGap ?? 8, (v) => styling.choiceAddonPagesGap = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesGap ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesGap = v; else delete owner.varExpressions.choiceAddonPagesGap; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="number"
                                            label="Controls Gap"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPaddingX ?? 8, (v) => styling.choiceAddonPagesPaddingX = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPaddingX ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPaddingX = v; else delete owner.varExpressions.choiceAddonPagesPaddingX; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="number"
                                            label="Controls Padding X"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPaddingY ?? 8, (v) => styling.choiceAddonPagesPaddingY = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPaddingY ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPaddingY = v; else delete owner.varExpressions.choiceAddonPagesPaddingY; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="number"
                                            label="Controls Padding Y"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesIconSize ?? 24, (v) => styling.choiceAddonPagesIconSize = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesIconSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesIconSize = v; else delete owner.varExpressions.choiceAddonPagesIconSize; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="number"
                                            label="Icon Size"
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesBgColorIsOn ?? false, (v) => styling.choiceAddonPagesBgColorIsOn = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesBgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBgColorIsOn = v; else delete owner.varExpressions.choiceAddonPagesBgColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Override Controls Background"
                                        />
                                        <div class:disabled={!showExprSubOptions('choiceAddonPagesBgColorIsOn')} class="text-center">
                                            <ColorVarField bind:value={() => styling.choiceAddonPagesBgColor ?? '#00000000', (v) => styling.choiceAddonPagesBgColor = v} bind:expression={() => owner.varExpressions?.choiceAddonPagesBgColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBgColor = v; else delete owner.varExpressions.choiceAddonPagesBgColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                        </div>
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesBackgroundImageIsOn ?? false, (v) => styling.choiceAddonPagesBackgroundImageIsOn = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesBackgroundImageIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBackgroundImageIsOn = v; else delete owner.varExpressions.choiceAddonPagesBackgroundImageIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Use Controls Background Image"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesBackgroundImageIsOn')}
                                            {#if resolveImagePreview('choiceAddonPagesBackgroundImage')}
                                                <button type="button" onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesBackgroundImage'; }} class="btn--image-background mb-2">
                                                    <img src={resolveImagePreview('choiceAddonPagesBackgroundImage')} alt="Controls Background" loading="lazy" class="btn--image" style="max-height: 120px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesBackgroundImage'; }} variant="raised">
                                                <Label>Change Controls Background Image</Label>
                                            </Button>
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesApplyFilterBgOnOverride ?? false, (v) => styling.choiceAddonPagesApplyFilterBgOnOverride = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesApplyFilterBgOnOverride ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesApplyFilterBgOnOverride = v; else delete owner.varExpressions.choiceAddonPagesApplyFilterBgOnOverride; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Apply Background-Color Filter Over Override"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesVignetteIsOn ?? false, (v) => styling.choiceAddonPagesVignetteIsOn = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesVignetteIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesVignetteIsOn = v; else delete owner.varExpressions.choiceAddonPagesVignetteIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Enable Controls Vignette"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesVignetteIsOn')}
                                            <div class="text-center">
                                                <ColorVarField bind:value={() => styling.choiceAddonPagesVignetteColor ?? '#00000088', (v) => styling.choiceAddonPagesVignetteColor = v} bind:expression={() => owner.varExpressions?.choiceAddonPagesVignetteColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesVignetteColor = v; else delete owner.varExpressions.choiceAddonPagesVignetteColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                            </div>
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesVignetteStrength ?? 24, (v) => styling.choiceAddonPagesVignetteStrength = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesVignetteStrength ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesVignetteStrength = v; else delete owner.varExpressions.choiceAddonPagesVignetteStrength; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="number"
                                                label="Vignette Strength"
                                            />
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesBorderIsOn ?? false, (v) => styling.choiceAddonPagesBorderIsOn = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesBorderIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBorderIsOn = v; else delete owner.varExpressions.choiceAddonPagesBorderIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Enable Controls Border"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesBorderIsOn')}
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesBorderStyle ?? 'solid', (v) => styling.choiceAddonPagesBorderStyle = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesBorderStyle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBorderStyle = v; else delete owner.varExpressions.choiceAddonPagesBorderStyle; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="select"
                                                label="Controls Border Style"
                                                options={borderStyles.map(v => ({ value: v, label: v }))}
                                            />
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesBorderWidth ?? 1, (v) => styling.choiceAddonPagesBorderWidth = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesBorderWidth ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBorderWidth = v; else delete owner.varExpressions.choiceAddonPagesBorderWidth; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="number"
                                                label="Controls Border Width"
                                            />
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesBorderRadius ?? 0, (v) => styling.choiceAddonPagesBorderRadius = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesBorderRadius ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBorderRadius = v; else delete owner.varExpressions.choiceAddonPagesBorderRadius; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="number"
                                                label="Controls Border Radius"
                                            />
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesInnerBorderIsOn ?? false, (v) => styling.choiceAddonPagesInnerBorderIsOn = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesInnerBorderIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesInnerBorderIsOn = v; else delete owner.varExpressions.choiceAddonPagesInnerBorderIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="checkbox"
                                                label="Enable Inside Borders"
                                            />
                                            <VarField
                                                bind:value={() => styling.choiceAddonPagesTopAndInnerBorderOnlyIsOn ?? false, (v) => styling.choiceAddonPagesTopAndInnerBorderOnlyIsOn = v}
                                                bind:expression={() => owner.varExpressions?.choiceAddonPagesTopAndInnerBorderOnlyIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesTopAndInnerBorderOnlyIsOn = v; else delete owner.varExpressions.choiceAddonPagesTopAndInnerBorderOnlyIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                                type="checkbox"
                                                label="Top + Inside Border Only"
                                            />
                                            <div class="text-center">
                                                <ColorVarField bind:value={() => styling.choiceAddonPagesBorderColor ?? '#000000FF', (v) => styling.choiceAddonPagesBorderColor = v} bind:expression={() => owner.varExpressions?.choiceAddonPagesBorderColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesBorderColor = v; else delete owner.varExpressions.choiceAddonPagesBorderColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                            </div>
                                        {/if}
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevUseImage ?? false, (v) => styling.choiceAddonPagesPrevUseImage = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevUseImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevUseImage = v; else delete owner.varExpressions.choiceAddonPagesPrevUseImage; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Use Previous Button Image"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesPrevUseImage')}
                                            {#if resolveImagePreview('choiceAddonPagesPrevImage')}
                                                <button type="button" onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesPrevImage'; }} class="btn--image-background mb-2">
                                                    <img src={resolveImagePreview('choiceAddonPagesPrevImage')} alt="Previous Button" loading="lazy" class="btn--image" style="max-height: 120px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesPrevImage'; }} variant="raised">
                                                <Label>Change Previous Image</Label>
                                            </Button>
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextUseImage ?? false, (v) => styling.choiceAddonPagesNextUseImage = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextUseImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextUseImage = v; else delete owner.varExpressions.choiceAddonPagesNextUseImage; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Use Next Button Image"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesNextUseImage')}
                                            {#if resolveImagePreview('choiceAddonPagesNextImage')}
                                                <button type="button" onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesNextImage'; }} class="btn--image-background mb-2">
                                                    <img src={resolveImagePreview('choiceAddonPagesNextImage')} alt="Next Button" loading="lazy" class="btn--image" style="max-height: 120px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesNextImage'; }} variant="raised">
                                                <Label>Change Next Image</Label>
                                            </Button>
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevUnavailableText ?? '', (v) => styling.choiceAddonPagesPrevUnavailableText = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevUnavailableText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevUnavailableText = v; else delete owner.varExpressions.choiceAddonPagesPrevUnavailableText; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="text"
                                            label="Prev Text (No Previous Page)"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextUnavailableText ?? '', (v) => styling.choiceAddonPagesNextUnavailableText = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextUnavailableText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextUnavailableText = v; else delete owner.varExpressions.choiceAddonPagesNextUnavailableText; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="text"
                                            label="Next Text (No Next Page)"
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevUnavailableUseImage ?? false, (v) => styling.choiceAddonPagesPrevUnavailableUseImage = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevUnavailableUseImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevUnavailableUseImage = v; else delete owner.varExpressions.choiceAddonPagesPrevUnavailableUseImage; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Use Prev Image (No Previous Page)"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesPrevUnavailableUseImage')}
                                            {#if resolveImagePreview('choiceAddonPagesPrevUnavailableImage')}
                                                <button type="button" onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesPrevUnavailableImage'; }} class="btn--image-background mb-2">
                                                    <img src={resolveImagePreview('choiceAddonPagesPrevUnavailableImage')} alt="Previous Unavailable" loading="lazy" class="btn--image" style="max-height: 120px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesPrevUnavailableImage'; }} variant="raised">
                                                <Label>Change Prev Unavailable Image</Label>
                                            </Button>
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextUnavailableUseImage ?? false, (v) => styling.choiceAddonPagesNextUnavailableUseImage = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextUnavailableUseImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextUnavailableUseImage = v; else delete owner.varExpressions.choiceAddonPagesNextUnavailableUseImage; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="checkbox"
                                            label="Use Next Image (No Next Page)"
                                        />
                                        {#if showExprSubOptions('choiceAddonPagesNextUnavailableUseImage')}
                                            {#if resolveImagePreview('choiceAddonPagesNextUnavailableImage')}
                                                <button type="button" onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesNextUnavailableImage'; }} class="btn--image-background mb-2">
                                                    <img src={resolveImagePreview('choiceAddonPagesNextUnavailableImage')} alt="Next Unavailable" loading="lazy" class="btn--image" style="max-height: 120px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => { currentDialog = 'appImageUpload'; imgProp = 'choiceAddonPagesNextUnavailableImage'; }} variant="raised">
                                                <Label>Change Next Unavailable Image</Label>
                                            </Button>
                                        {/if}
                                        <div class="col-12 px-3">Prev Disabled Text Color</div>
                                        <div class="text-center">
                                            <ColorVarField bind:value={() => styling.choicePagePrevUnavailableTextColor ?? '#FFFFFFFF', (v) => styling.choicePagePrevUnavailableTextColor = v} bind:expression={() => owner.varExpressions?.choicePagePrevUnavailableTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choicePagePrevUnavailableTextColor = v; else delete owner.varExpressions.choicePagePrevUnavailableTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                        </div>
                                        <div class="col-12 px-3">Next Disabled Text Color</div>
                                        <div class="text-center">
                                            <ColorVarField bind:value={() => styling.choicePageNextUnavailableTextColor ?? '#FFFFFFFF', (v) => styling.choicePageNextUnavailableTextColor = v} bind:expression={() => owner.varExpressions?.choicePageNextUnavailableTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choicePageNextUnavailableTextColor = v; else delete owner.varExpressions.choicePageNextUnavailableTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                        </div>
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevContentJustify ?? 'center', (v) => styling.choiceAddonPagesPrevContentJustify = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevContentJustify ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevContentJustify = v; else delete owner.varExpressions.choiceAddonPagesPrevContentJustify; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Previous Content Horizontal Align"
                                            options={horizontalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesPrevContentAlign ?? 'center', (v) => styling.choiceAddonPagesPrevContentAlign = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesPrevContentAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesPrevContentAlign = v; else delete owner.varExpressions.choiceAddonPagesPrevContentAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Previous Content Vertical Align"
                                            options={verticalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextContentJustify ?? 'center', (v) => styling.choiceAddonPagesNextContentJustify = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextContentJustify ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextContentJustify = v; else delete owner.varExpressions.choiceAddonPagesNextContentJustify; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Next Content Horizontal Align"
                                            options={horizontalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNextContentAlign ?? 'center', (v) => styling.choiceAddonPagesNextContentAlign = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNextContentAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNextContentAlign = v; else delete owner.varExpressions.choiceAddonPagesNextContentAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Next Content Vertical Align"
                                            options={verticalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNumberContentJustify ?? 'center', (v) => styling.choiceAddonPagesNumberContentJustify = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNumberContentJustify ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNumberContentJustify = v; else delete owner.varExpressions.choiceAddonPagesNumberContentJustify; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Page Number Horizontal Align"
                                            options={horizontalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.choiceAddonPagesNumberContentAlign ?? 'center', (v) => styling.choiceAddonPagesNumberContentAlign = v}
                                            bind:expression={() => owner.varExpressions?.choiceAddonPagesNumberContentAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.choiceAddonPagesNumberContentAlign = v; else delete owner.varExpressions.choiceAddonPagesNumberContentAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                            type="select"
                                            label="Page Number Vertical Align"
                                            options={verticalAlignments.map(v => ({ value: v, label: v }))}
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <ChoicePageTextFields
                                            {styling}
                                            owner={owner}
                                            customKey="customChoicePagePrevText"
                                            fontKey="choicePagePrevText"
                                            sizeKey="choicePagePrevTextSize"
                                            alignKey="choicePagePrevTextAlign"
                                            colorKey="choicePagePrevTextColor"
                                            prefix="choicePagePrevText"
                                            label="Previous Button Text"
                                            defaultColor="#FFFFFFFF"
                                            defaultSize={100}
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <ChoicePageTextFields
                                            {styling}
                                            owner={owner}
                                            customKey="customChoicePageNextText"
                                            fontKey="choicePageNextText"
                                            sizeKey="choicePageNextTextSize"
                                            alignKey="choicePageNextTextAlign"
                                            colorKey="choicePageNextTextColor"
                                            prefix="choicePageNextText"
                                            label="Next Button Text"
                                            defaultColor="#FFFFFFFF"
                                            defaultSize={100}
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <ChoicePageTextFields
                                            {styling}
                                            owner={owner}
                                            customKey="customChoicePageNumberText"
                                            fontKey="choicePageNumberText"
                                            sizeKey="choicePageNumberTextSize"
                                            alignKey="choicePageNumberTextAlign"
                                            colorKey="choicePageNumberTextColor"
                                            prefix="choicePageNumberText"
                                            label="Page Number Text"
                                            defaultColor="#FFFFFFFF"
                                            defaultSize={100}
                                        />
                                    </div>
                                </div>
                            </AcdContent>
                        </Panel>
                    </Accordion>
                </div>
            </CardContent>
        </Card>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
{#if currentDialog === 'appImageUpload'}
    <ImageUpload open={currentDialog === 'appImageUpload'} onclose={() => (currentDialog = 'none')} imgObject={styling} imgProp={imgProp} canHaveURL={true} />
{/if}

<script lang="ts">
    import Accordion, { Content as AcdContent, Header, Panel } from '$lib/custom/accordion';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ChoicePageTextFields from './ChoicePageTextFields.svelte';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Actions, Content, Title } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import ImageUpload from '$lib/store/ImageUpload.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, objectStyling, resolveField } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, objectStyling as StyleType, ObjectDesignGroup, Row, RowDesignGroup, Styling } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();

    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    const horizontalAlignments = ['start', 'center', 'end', 'space-around', 'space-between'];
    const verticalAlignments = ['start', 'center', 'end'];
    const collapseKeys = Object.keys(objectStyling).filter((key) => key.startsWith('choiceAddonPages') || key.startsWith('choicePage'));
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let owner = $derived(data ?? app);
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || objectStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDialogDisabled = $derived(typeof data !== 'undefined' && !data.privateChoiceCollapseIsOn);

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, field));
    }
</script>

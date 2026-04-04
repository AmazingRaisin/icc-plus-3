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
                <Checkbox bind:checked={() => data.privateAddonIsOn ?? false, (e) => data.privateAddonIsOn = e} onchange={() => {
                    if (data.privateAddonIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateAddonIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateAddonIsOn');
                        let temp = JSON.parse(JSON.stringify(addonStyling));
                        Object.keys(addonStyling).forEach(key => {
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                let val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!(data as any).varExpressions) (data as any).varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (inheritedExprOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedExprOwner.varExpressions, key)) {
                                (data as any).varExpressions[key] = inheritedExprOwner.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        (data as any).varExpressions = { ...(data as any).varExpressions };
                        data.styling!.useAddonDesign = true;
                        styling = data.styling!;
                    } else {
                        Object.keys(addonStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Addon Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Addon Design</span>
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
                <div class="container-fluid">
                    <div class="col-12 pb-3">
                        <VarField
                            bind:value={() => styling.useAddonDesign ?? false, (v) => styling.useAddonDesign = v}
                            bind:expression={() => entity.varExpressions?.useAddonDesign ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.useAddonDesign = v; else delete entity.varExpressions.useAddonDesign; entity.varExpressions = {...entity.varExpressions}; }}
                            type="checkbox"
                            label="Use a Seperate Design?"
                        />
                    </div>
                    <div class:disabled={isDisabled}>
                        <div class="col-12 pb-3">
                            <VarField
                                bind:value={() => styling.addonDesignIsAdvanced ?? false, (v) => styling.addonDesignIsAdvanced = v}
                                bind:expression={() => entity.varExpressions?.addonDesignIsAdvanced ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDesignIsAdvanced = v; else delete entity.varExpressions.addonDesignIsAdvanced; entity.varExpressions = {...entity.varExpressions}; }}
                                type="checkbox"
                                label="Advanced Design?"
                            />
                        </div>
                        {#if showExprSubOptions('addonDesignIsAdvanced')}
                            <div class="row">
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Margin and Padding</div>
                                    <VarField
                                        bind:value={() => styling.addonMargin ?? 0, (v) => styling.addonMargin = v}
                                        bind:expression={() => entity.varExpressions?.addonMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonMargin = v; else delete entity.varExpressions.addonMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Margin"
                                        placeholder="Margin"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonTextPadding ?? 0, (v) => styling.addonTextPadding = v}
                                        bind:expression={() => entity.varExpressions?.addonTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonTextPadding = v; else delete entity.varExpressions.addonTextPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Text Padding"
                                        placeholder="Padding"
                                    />
                                    <div class="col-12 px-3">Border Style and Width</div>
                                    <VarField
                                        bind:value={styling.addonBorderStyle}
                                        bind:expression={() => entity.varExpressions?.addonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderStyle = v; else delete entity.varExpressions.addonBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="select"
                                        label="Addon Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderWidth ?? 0, (v) => styling.addonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderWidth = v; else delete entity.varExpressions.addonBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Border Width"
                                        placeholder="Border Width"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderIsOn ?? false, (v) => styling.addonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderIsOn = v; else delete entity.varExpressions.addonBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Enable Border"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Shadow that the addon makes</div>
                                    <VarField
                                        bind:value={() => styling.addonDropShadowH ?? 0, (v) => styling.addonDropShadowH = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowH = v; else delete entity.varExpressions.addonDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Drop Shadow X"
                                        placeholder="Horizontal Shadow"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowV ?? 0, (v) => styling.addonDropShadowV = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowV ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowV = v; else delete entity.varExpressions.addonDropShadowV; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Drop Shadow Y"
                                        placeholder="Vertical Shadow"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowBlur ?? 0, (v) => styling.addonDropShadowBlur = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowBlur ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowBlur = v; else delete entity.varExpressions.addonDropShadowBlur; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Drop Shadow Blur"
                                        placeholder="Shadow Blur"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowSpread ?? 0, (v) => styling.addonDropShadowSpread = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowSpread ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowSpread = v; else delete entity.varExpressions.addonDropShadowSpread; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Drop Shadow Spread"
                                        placeholder="Shadow Spread"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowIsOn ?? false, (v) => styling.addonDropShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowIsOn = v; else delete entity.varExpressions.addonDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Enable Shadow"
                                    />
                                    {#if showExprSubOptions('addonDropShadowIsOn')}
                                        <VarField
                                            bind:value={() => styling.addonUseBoxShadowIsOn ?? false, (v) => styling.addonUseBoxShadowIsOn = v}
                                            bind:expression={() => entity.varExpressions?.addonUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonUseBoxShadowIsOn = v; else delete entity.varExpressions.addonUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="checkbox"
                                            label="Drop Shadow or Box Shadow?"
                                        />
                                    {/if}
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Rounded corners on the addon</div>
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopLeft ?? 0, (v) => styling.addonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopLeft = v; else delete entity.varExpressions.addonBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Top Left"
                                        placeholder="Border-radius Top Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopRight ?? 0, (v) => styling.addonBorderRadiusTopRight = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopRight = v; else delete entity.varExpressions.addonBorderRadiusTopRight; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Top Right"
                                        placeholder="Border-radius Top Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomRight ?? 0, (v) => styling.addonBorderRadiusBottomRight = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomRight = v; else delete entity.varExpressions.addonBorderRadiusBottomRight; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Bottom Right"
                                        placeholder="Border-radius Bottom Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomLeft ?? 0, (v) => styling.addonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomLeft = v; else delete entity.varExpressions.addonBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusIsPixels ?? false, (v) => styling.addonBorderRadiusIsPixels = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusIsPixels = v; else delete entity.varExpressions.addonBorderRadiusIsPixels; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Border-Radius Percent or Pixels?"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonOverflowIsOn ?? false, (v) => styling.addonOverflowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonOverflowIsOn = v; else delete entity.varExpressions.addonOverflowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Border-Radius Cuts off overflow"
                                    />
                                </div>
                            </div>
                        {:else}
                            <div class="row">
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Margin and Padding of the addons</div>
                                    <VarField
                                        bind:value={() => styling.addonMargin ?? 0, (v) => styling.addonMargin = v}
                                        bind:expression={() => entity.varExpressions?.addonMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonMargin = v; else delete entity.varExpressions.addonMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Margin"
                                        placeholder="Space between the addons"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonTextPadding ?? 0, (v) => styling.addonTextPadding = v}
                                        bind:expression={() => entity.varExpressions?.addonTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonTextPadding = v; else delete entity.varExpressions.addonTextPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Text Padding"
                                        placeholder="Space between the text in the addons and its border"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderIsOn ?? false, (v) => styling.addonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderIsOn = v; else delete entity.varExpressions.addonBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Enable Border"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Border Style and Width</div>
                                    <VarField
                                        bind:value={styling.addonBorderStyle}
                                        bind:expression={() => entity.varExpressions?.addonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderStyle = v; else delete entity.varExpressions.addonBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="select"
                                        label="Addon Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderWidth ?? 0, (v) => styling.addonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderWidth = v; else delete entity.varExpressions.addonBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Addon Border Width"
                                        placeholder="Border Width"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowIsOn ?? false, (v) => styling.addonDropShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowIsOn = v; else delete entity.varExpressions.addonDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Enable Shadow"
                                    />
                                    {#if showExprSubOptions('addonDropShadowIsOn')}
                                        <VarField
                                            bind:value={() => styling.addonUseBoxShadowIsOn ?? false, (v) => styling.addonUseBoxShadowIsOn = v}
                                            bind:expression={() => entity.varExpressions?.addonUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonUseBoxShadowIsOn = v; else delete entity.varExpressions.addonUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="checkbox"
                                            label="Drop Shadow or Box Shadow?"
                                        />
                                    {/if}
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Rounded corners on the addon</div>
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopLeft ?? 0, (v) => styling.addonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopLeft = v; else delete entity.varExpressions.addonBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Top Left"
                                        placeholder="Border-radius Top"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomLeft ?? 0, (v) => styling.addonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomLeft = v; else delete entity.varExpressions.addonBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom"
                                    />
                                    <div class="col-12 px-3">Shadow that the addon makes</div>
                                    <VarField
                                        bind:value={() => styling.addonDropShadowH ?? 0, (v) => styling.addonDropShadowH = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowH = v; else delete entity.varExpressions.addonDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Drop Shadow X"
                                        placeholder="The Higher the number the bigger the shadow will be"
                                    />
                                </div>
                            </div>
                        {/if}
                        <div class="row">
                            <div class="col-lg-4 col-12 gy-2 text-center">
                                <div class="col-12 px-3">Border Color</div>
                                <div class:disabled={!showExprSubOptions('addonBorderIsOn')}>
                                    <ColorVarField bind:value={() => styling.addonBorderColor ?? '#000000', (e) => styling.addonBorderColor = e} bind:expression={() => entity.varExpressions?.addonBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderColor = v; else delete entity.varExpressions.addonBorderColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                </div>
                            </div>
                            <div class="col-lg-4 col-12 gy-2 text-center">
                                <div class="col-12 px-3">Color of the addpm shadow</div>
                                <div class:disabled={!showExprSubOptions('addonDropShadowIsOn')}>
                                    <ColorVarField
                                        bind:value={() => styling.addonDropShadowColor ?? '#000000', (e) => styling.addonDropShadowColor = e}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowColor = v; else delete entity.varExpressions.addonDropShadowColor; entity.varExpressions = {...entity.varExpressions}; }}
                                        shadowCssMode={true}
                                        bind:shadowCssEnabled={() => styling.addonDropShadowUseCssIsOn ?? false, (v) => styling.addonDropShadowUseCssIsOn = v}
                                        bind:shadowCssEnabledExpression={() => entity.varExpressions?.addonDropShadowUseCssIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowUseCssIsOn = v; else delete entity.varExpressions.addonDropShadowUseCssIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        bind:shadowCssValue={() => styling.addonDropShadowCss ?? '', (v) => styling.addonDropShadowCss = v}
                                        bind:shadowCssExpression={() => entity.varExpressions?.addonDropShadowCss ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowCss = v; else delete entity.varExpressions.addonDropShadowCss; entity.varExpressions = {...entity.varExpressions}; }}
                                    />
                                </div>
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <VarField
                                    bind:value={() => styling.titlePaddingIsOn ?? false, (v) => styling.titlePaddingIsOn = v}
                                    bind:expression={() => entity.varExpressions?.titlePaddingIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.titlePaddingIsOn = v; else delete entity.varExpressions.titlePaddingIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Apply padding to the Addon Title"
                                />
                                <VarField
                                    bind:value={() => styling.useAddonBackgroundImage ?? false, (v) => styling.useAddonBackgroundImage = v}
                                    bind:expression={() => entity.varExpressions?.useAddonBackgroundImage ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.useAddonBackgroundImage = v; else delete entity.varExpressions.useAddonBackgroundImage; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Use a Background Image?"
                                />
                                {#if showExprSubOptions('useAddonBackgroundImage')}
                                    <VarField
                                        bind:value={() => styling.isAddonBackgroundIndividualImages ?? false, (v) => styling.isAddonBackgroundIndividualImages = v}
                                        bind:expression={() => entity.varExpressions?.isAddonBackgroundIndividualImages ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.isAddonBackgroundIndividualImages = v; else delete entity.varExpressions.isAddonBackgroundIndividualImages; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Individual Background Images?"
                                    />
                                    <VarField
                                        bind:value={() => styling.isAddonBackgroundRepeat ?? false, (v) => styling.isAddonBackgroundRepeat = v}
                                        bind:expression={() => entity.varExpressions?.isAddonBackgroundRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.isAddonBackgroundRepeat = v; else delete entity.varExpressions.isAddonBackgroundRepeat; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Does it repeat?"
                                    />
                                    <VarField
                                        bind:value={() => styling.isAddonBackgroundFitIn ?? false, (v) => styling.isAddonBackgroundFitIn = v}
                                        bind:expression={() => entity.varExpressions?.isAddonBackgroundFitIn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.isAddonBackgroundFitIn = v; else delete entity.varExpressions.isAddonBackgroundFitIn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Does it fit in?"
                                    />
                                    <div>
                                        {#if resolveImagePreview('addonBackgroundImage')}
                                            <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBackgroundImage'}} class="btn--image-background">
                                                <img src={resolveImagePreview('addonBackgroundImage')} alt="Addon Background" loading="lazy" class="btn--image" style="max-height: 80px;" />
                                            </button>
                                        {/if}
                                        <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBackgroundImage'}} variant="raised">
                                            <Label>Change Image</Label>
                                        </Button>
                                    </div>
                                {:else}
                                    <VarField
                                        bind:value={() => styling.addonBgColorIsOn ?? false, (v) => styling.addonBgColorIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBgColorIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBgColorIsOn = v; else delete entity.varExpressions.addonBgColorIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Use addon background color?"
                                    />
                                    <div class:disabled={!showExprSubOptions('addonBgColorIsOn')}>
                                        <ColorVarField bind:value={() => styling.addonBgColor ?? '#000000', (e) => styling.addonBgColor = e} bind:expression={() => entity.varExpressions?.addonBgColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBgColor = v; else delete entity.varExpressions.addonBgColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                    </div>
                                {/if}
                                <VignetteFields {styling} expressionOwner={entity} prefix="addonBg" label="Addon Background" />
                                <NineSliceBackgroundFields {styling} owner={entity} prefix="addonBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12 text-center">Border Image</div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 text-center px-5">
                                    {#if resolveImagePreview('addonBorderImage')}
                                        <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBorderImage'}} class="btn--image-background">
                                            <img src={resolveImagePreview('addonBorderImage')} alt="Addon Border" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                        </button>
                                    {/if}
                                    <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBorderImage'}} variant="raised">
                                        <Label>Change Image</Label>
                                    </Button>
                                </div>
                            </div>
                            <div class="col-lg-8 col-12 gy-2">
                                <div class="row">
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={styling.addonBorderImageRepeat}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageRepeat = v; else delete entity.varExpressions.addonBorderImageRepeat; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="select"
                                            label="Border Image Repeat"
                                            options={borderImageRepeat.map(s => ({ value: s, label: s }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageWidth ?? 0, (v) => styling.addonBorderImageWidth = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageWidth = v; else delete entity.varExpressions.addonBorderImageWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="number"
                                            label="Image Border Width"
                                            placeholder="Border Width"
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceTop ?? 0, (v) => styling.addonBorderImageSliceTop = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceTop = v; else delete entity.varExpressions.addonBorderImageSliceTop; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="number"
                                            label="Border Image Slice Top"
                                            placeholder="Slice Top"
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceBottom ?? 0, (v) => styling.addonBorderImageSliceBottom = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceBottom = v; else delete entity.varExpressions.addonBorderImageSliceBottom; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="number"
                                            label="Border Image Slice Bottom"
                                            placeholder="Slice Bottom"
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceLeft ?? 0, (v) => styling.addonBorderImageSliceLeft = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceLeft = v; else delete entity.varExpressions.addonBorderImageSliceLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="number"
                                            label="Border Image Slice Left"
                                            placeholder="Slice Left"
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceRight ?? 0, (v) => styling.addonBorderImageSliceRight = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceRight = v; else delete entity.varExpressions.addonBorderImageSliceRight; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="number"
                                            label="Border Image Slice Right"
                                            placeholder="Slice Right"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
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
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import ImageUpload from '$lib/store/ImageUpload.svelte';
    import NineSliceBackgroundFields from './NineSliceBackgroundFields.svelte';
    import VignetteFields from './VignetteFields.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { addonStyling, app, resolveField } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, addonStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    const borderImageRepeat = ['stretch', 'repeat', 'round', 'space'];
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || addonStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.addonBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isDisabled = $derived(typeof data === 'undefined' ? !showExprSubOptions('useAddonDesign') : !data.privateAddonIsOn);
    let entity = $derived(typeof data !== 'undefined' ? data : app);

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!entity?.varExpressions && Object.prototype.hasOwnProperty.call(entity.varExpressions, field));
    }
</script>

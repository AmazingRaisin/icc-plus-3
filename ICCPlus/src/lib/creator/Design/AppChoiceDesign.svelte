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
                <Checkbox bind:checked={() => data.privateObjectIsOn ?? false, (e) => data.privateObjectIsOn = e} onchange={() => {
                    if (data.privateObjectIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateObjectIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateObjectIsOn');
                        let temp: Partial<StyleType> = {};
                        Object.keys(objectStyling).forEach(key => {
                            if (isChoiceCollapseKey(key)) return;
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                let val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val as any;
                            } else if (Object.prototype.hasOwnProperty.call(objectStyling, key)) {
                                const fallback = objectStyling[key as keyof StyleType];
                                if (typeof fallback !== 'undefined') temp[key as keyof StyleType] = fallback as any;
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
                        styling = data.styling!;
                    } else {
                        Object.keys(objectStyling).forEach(key => {
                            if (isChoiceCollapseKey(key)) return;
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Choice Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Choice Design</span>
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
                <div class:disabled={isDisabled} class="container-fluid">
                    <div class="col-12 pb-3">
                        <VarField
                            bind:value={() => styling.objectHeight ?? false, (v) => styling.objectHeight = v}
                            bind:expression={() => entity.varExpressions?.objectHeight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectHeight = v; else delete entity.varExpressions.objectHeight; entity.varExpressions = {...entity.varExpressions}; }}
                            type="checkbox"
                            label="If this is checked then every choice in a row will have identical height."
                        />
                    </div>
                    <div class="col-12 pb-3">
                        <VarField
                            bind:value={() => styling.objectDesignIsAdvanced ?? false, (v) => styling.objectDesignIsAdvanced = v}
                            bind:expression={() => entity.varExpressions?.objectDesignIsAdvanced ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDesignIsAdvanced = v; else delete entity.varExpressions.objectDesignIsAdvanced; entity.varExpressions = {...entity.varExpressions}; }}
                            type="checkbox"
                            label="Advanced Design?"
                        />
                    </div>
                    {#if showExprSubOptions('objectDesignIsAdvanced')}
                        <div class="row">
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Choice Sizing</div>
                                <VarField
                                    bind:value={() => styling.objectMaxScreenWidthPercent ?? 0, (v) => styling.objectMaxScreenWidthPercent = v}
                                    bind:expression={() => entity.varExpressions?.objectMaxScreenWidthPercent ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectMaxScreenWidthPercent = v; else delete entity.varExpressions.objectMaxScreenWidthPercent; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Max Width (% of current screen width)"
                                    placeholder="0 = off"
                                />
                                <VarField
                                    bind:value={() => styling.objectMinHeight ?? 0, (v) => styling.objectMinHeight = v}
                                    bind:expression={() => entity.varExpressions?.objectMinHeight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectMinHeight = v; else delete entity.varExpressions.objectMinHeight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Min Height (px)"
                                    placeholder="0 = off"
                                />
                                <VarField
                                    bind:value={() => styling.objectMaxHeight ?? 0, (v) => styling.objectMaxHeight = v}
                                    bind:expression={() => entity.varExpressions?.objectMaxHeight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectMaxHeight = v; else delete entity.varExpressions.objectMaxHeight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Max Height (px)"
                                    placeholder="0 = off"
                                />
                                <div class="col-12 px-3">Margin and Padding</div>
                                <VarField
                                    bind:value={() => styling.objectMargin ?? 0, (v) => styling.objectMargin = v}
                                    bind:expression={() => entity.varExpressions?.objectMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectMargin = v; else delete entity.varExpressions.objectMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Margin"
                                    placeholder="Margin"
                                />
                                <VarField
                                    bind:value={() => styling.objectTextPadding ?? 0, (v) => styling.objectTextPadding = v}
                                    bind:expression={() => entity.varExpressions?.objectTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectTextPadding = v; else delete entity.varExpressions.objectTextPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Text Padding"
                                    placeholder="Padding"
                                />
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.objectBorderStyle}
                                    bind:expression={() => entity.varExpressions?.objectBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderStyle = v; else delete entity.varExpressions.objectBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Choice Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderWidth ?? 0, (v) => styling.objectBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderWidth = v; else delete entity.varExpressions.objectBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Border Width"
                                    placeholder="Border Width"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderIsOn ?? false, (v) => styling.objectBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderIsOn = v; else delete entity.varExpressions.objectBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Shadow that the choice makes</div>
                                <VarField
                                    bind:value={() => styling.objectDropShadowH ?? 0, (v) => styling.objectDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowH = v; else delete entity.varExpressions.objectDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow X"
                                    placeholder="Horizontal Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.objectDropShadowV ?? 0, (v) => styling.objectDropShadowV = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowV ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowV = v; else delete entity.varExpressions.objectDropShadowV; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Y"
                                    placeholder="Vertical Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.objectDropShadowBlur ?? 0, (v) => styling.objectDropShadowBlur = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowBlur ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowBlur = v; else delete entity.varExpressions.objectDropShadowBlur; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Blur"
                                    placeholder="Shadow Blur"
                                />
                                <VarField
                                    bind:value={() => styling.objectDropShadowSpread ?? 0, (v) => styling.objectDropShadowSpread = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowSpread ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowSpread = v; else delete entity.varExpressions.objectDropShadowSpread; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Spread"
                                    placeholder="Shadow Spread"
                                />
                                <VarField
                                    bind:value={() => styling.objectDropShadowIsOn ?? false, (v) => styling.objectDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowIsOn = v; else delete entity.varExpressions.objectDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if showExprSubOptions('objectDropShadowIsOn')}
                                    <VarField
                                        bind:value={() => styling.objectUseBoxShadowIsOn ?? false, (v) => styling.objectUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.objectUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectUseBoxShadowIsOn = v; else delete entity.varExpressions.objectUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Rounded corners on the choice</div>
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusTopLeft ?? 0, (v) => styling.objectBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusTopLeft = v; else delete entity.varExpressions.objectBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusTopRight ?? 0, (v) => styling.objectBorderRadiusTopRight = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusTopRight = v; else delete entity.varExpressions.objectBorderRadiusTopRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusBottomRight ?? 0, (v) => styling.objectBorderRadiusBottomRight = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusBottomRight = v; else delete entity.varExpressions.objectBorderRadiusBottomRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusBottomLeft ?? 0, (v) => styling.objectBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusBottomLeft = v; else delete entity.varExpressions.objectBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusIsPixels ?? false, (v) => styling.objectBorderRadiusIsPixels = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusIsPixels = v; else delete entity.varExpressions.objectBorderRadiusIsPixels; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Border-Radius Percent or Pixels?"
                                />
                                <VarField
                                    bind:value={() => styling.objectOverflowIsOn ?? false, (v) => styling.objectOverflowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.objectOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectOverflowIsOn = v; else delete entity.varExpressions.objectOverflowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Border-Radius Cuts off overflow"
                                />
                            </div>
                        </div>
                    {:else}
                        <div class="row">
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Margin and Padding of the choices</div>
                                <VarField
                                    bind:value={() => styling.objectMargin ?? 0, (v) => styling.objectMargin = v}
                                    bind:expression={() => entity.varExpressions?.objectMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectMargin = v; else delete entity.varExpressions.objectMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Margin"
                                    placeholder="Space between the choices"
                                />
                                <VarField
                                    bind:value={() => styling.objectTextPadding ?? 0, (v) => styling.objectTextPadding = v}
                                    bind:expression={() => entity.varExpressions?.objectTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectTextPadding = v; else delete entity.varExpressions.objectTextPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Text Padding"
                                    placeholder="Space between the text in the choices and its border"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderIsOn ?? false, (v) => styling.objectBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderIsOn = v; else delete entity.varExpressions.objectBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enabler Border"
                                />
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.objectBorderStyle}
                                    bind:expression={() => entity.varExpressions?.objectBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderStyle = v; else delete entity.varExpressions.objectBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Choice Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderWidth ?? 0, (v) => styling.objectBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderWidth = v; else delete entity.varExpressions.objectBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Choice Border Width"
                                    placeholder="Border Width"
                                />
                                <VarField
                                    bind:value={() => styling.objectDropShadowIsOn ?? false, (v) => styling.objectDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowIsOn = v; else delete entity.varExpressions.objectDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if showExprSubOptions('objectDropShadowIsOn')}
                                    <VarField
                                        bind:value={() => styling.objectUseBoxShadowIsOn ?? false, (v) => styling.objectUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.objectUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectUseBoxShadowIsOn = v; else delete entity.varExpressions.objectUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="col-lg-4 col-12 gy-2">

                                <div class="col-12 px-3">Rounded corners on the choice</div>
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusTopLeft ?? 0, (v) => styling.objectBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusTopLeft = v; else delete entity.varExpressions.objectBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top"
                                />
                                <VarField
                                    bind:value={() => styling.objectBorderRadiusBottomLeft ?? 0, (v) => styling.objectBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.objectBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderRadiusBottomLeft = v; else delete entity.varExpressions.objectBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom"
                                />
                                <div class="col-12 px-3">Shadow that the choice makes</div>
                                <VarField
                                    bind:value={() => styling.objectDropShadowH ?? 0, (v) => styling.objectDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowH = v; else delete entity.varExpressions.objectDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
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
                            <div class:disabled={!showExprSubOptions('objectBorderIsOn')}>
                                <ColorVarField bind:value={() => styling.objectBorderColor ?? '#000000', (e) => styling.objectBorderColor = e} bind:expression={() => entity.varExpressions?.objectBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderColor = v; else delete entity.varExpressions.objectBorderColor; entity.varExpressions = {...entity.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Color of the choice shadow</div>
                            <div class:disabled={!showExprSubOptions('objectDropShadowIsOn')}>
                                <ColorVarField
                                    bind:value={() => styling.objectDropShadowColor ?? '#000000', (e) => styling.objectDropShadowColor = e}
                                    bind:expression={() => entity.varExpressions?.objectDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowColor = v; else delete entity.varExpressions.objectDropShadowColor; entity.varExpressions = {...entity.varExpressions}; }}
                                    shadowCssMode={true}
                                    bind:shadowCssEnabled={() => styling.objectDropShadowUseCssIsOn ?? false, (v) => styling.objectDropShadowUseCssIsOn = v}
                                    bind:shadowCssEnabledExpression={() => entity.varExpressions?.objectDropShadowUseCssIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowUseCssIsOn = v; else delete entity.varExpressions.objectDropShadowUseCssIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    bind:shadowCssValue={() => styling.objectDropShadowCss ?? '', (v) => styling.objectDropShadowCss = v}
                                    bind:shadowCssExpression={() => entity.varExpressions?.objectDropShadowCss ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectDropShadowCss = v; else delete entity.varExpressions.objectDropShadowCss; entity.varExpressions = {...entity.varExpressions}; }}
                                />
                            </div>
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.titlePaddingIsOn ?? false, (v) => styling.titlePaddingIsOn = v}
                                bind:expression={() => entity.varExpressions?.titlePaddingIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.titlePaddingIsOn = v; else delete entity.varExpressions.titlePaddingIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                type="checkbox"
                                label="Apply padding to the Choice Title"
                            />
                            <VarField
                                bind:value={() => styling.removeSpaceAddonIsOn ?? false, (v) => styling.removeSpaceAddonIsOn = v}
                                bind:expression={() => entity.varExpressions?.removeSpaceAddonIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.removeSpaceAddonIsOn = v; else delete entity.varExpressions.removeSpaceAddonIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                type="checkbox"
                                label="Remove the space below the addon text"
                            />
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 text-center">Border Image</div>
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="col-12 text-center px-5">
                                {#if resolveImagePreview('objectBorderImage')}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBorderImage'}} class="btn--image-background">
                                        <img src={resolveImagePreview('objectBorderImage')} alt="Choice Border" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBorderImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                        </div>
                        <div class="col-lg-8 col-12 gy-2">
                            <div class="row">
                                <div class="col-lg-4 col-12 gy-2">
                                    <VarField
                                        bind:value={styling.objectBorderImageRepeat}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageRepeat = v; else delete entity.varExpressions.objectBorderImageRepeat; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="select"
                                        label="Border Image Repeat"
                                        options={borderImageRepeat.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.objectBorderImageWidth ?? 0, (v) => styling.objectBorderImageWidth = v}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageWidth = v; else delete entity.varExpressions.objectBorderImageWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Image Border Width"
                                        placeholder="Border Width"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <VarField
                                        bind:value={() => styling.objectBorderImageSliceTop ?? 0, (v) => styling.objectBorderImageSliceTop = v}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageSliceTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageSliceTop = v; else delete entity.varExpressions.objectBorderImageSliceTop; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Image Slice Top"
                                        placeholder="Slice Top"
                                    />
                                    <VarField
                                        bind:value={() => styling.objectBorderImageSliceBottom ?? 0, (v) => styling.objectBorderImageSliceBottom = v}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageSliceBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageSliceBottom = v; else delete entity.varExpressions.objectBorderImageSliceBottom; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Image Slice Bottom"
                                        placeholder="Slice Bottom"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <VarField
                                        bind:value={() => styling.objectBorderImageSliceLeft ?? 0, (v) => styling.objectBorderImageSliceLeft = v}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageSliceLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageSliceLeft = v; else delete entity.varExpressions.objectBorderImageSliceLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Image Slice Left"
                                        placeholder="Slice Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.objectBorderImageSliceRight ?? 0, (v) => styling.objectBorderImageSliceRight = v}
                                        bind:expression={() => entity.varExpressions?.objectBorderImageSliceRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.objectBorderImageSliceRight = v; else delete entity.varExpressions.objectBorderImageSliceRight; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Border Image Slice Right"
                                        placeholder="Slice Right"
                                    />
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
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { app, objectStyling, resolveField } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, objectStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    const borderImageRepeat = ['stretch', 'repeat', 'round', 'space'];
    const isChoiceCollapseKey = (key: string) => key.startsWith('choiceAddonPages') || key.startsWith('choicePage');
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || objectStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.objectBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateObjectIsOn);
    let entity = $derived(typeof data !== 'undefined' ? data : app);

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!entity?.varExpressions && Object.prototype.hasOwnProperty.call(entity.varExpressions, field));
    }
</script>

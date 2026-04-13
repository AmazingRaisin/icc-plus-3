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
                <Checkbox bind:checked={() => data.privateRowIsOn ?? false, (e) => data.privateRowIsOn = e} onchange={() => {
                    if (data.privateRowIsOn) {
                        let temp = JSON.parse(JSON.stringify(rowStyling));
                        Object.keys(rowStyling).forEach(key => {
                            if (app.styling.hasOwnProperty(key)) {
                                let val = app.styling[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!(data as any).varExpressions) (data as any).varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (app.varExpressions && Object.prototype.hasOwnProperty.call(app.varExpressions, key)) {
                                (data as any).varExpressions[key] = app.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        (data as any).varExpressions = { ...(data as any).varExpressions };
                        styling = data.styling!;
                    } else {
                        Object.keys(rowStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Row Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Row Design</span>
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
                            bind:value={() => styling.rowDesignIsAdvanced ?? false, (v) => styling.rowDesignIsAdvanced = v}
                            bind:expression={() => entity.varExpressions?.rowDesignIsAdvanced ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDesignIsAdvanced = v; else delete entity.varExpressions.rowDesignIsAdvanced; entity.varExpressions = {...entity.varExpressions}; }}
                            type="checkbox"
                            label="Advanced Design?"
                        />
                    </div>
                    <div class="col-12 pb-3">
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Row Styling Options
                            </summary>
                            <div class="design-section-body">
                    {#if showExprSubOptions('rowDesignIsAdvanced')}
                        <div class="design-grid">
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Margin and Padding</div>
                                <VarField
                                    bind:value={() => styling.rowMargin ?? 0, (v) => styling.rowMargin = v}
                                    bind:expression={() => entity.varExpressions?.rowMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowMargin = v; else delete entity.varExpressions.rowMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Margin"
                                    placeholder="Text Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginSides ?? 0, (v) => styling.rowBodyMarginSides = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginSides ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginSides = v; else delete entity.varExpressions.rowBodyMarginSides; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Body Margin Sides"
                                    placeholder="Row Left and Right Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginTop ?? 0, (v) => styling.rowBodyMarginTop = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginTop = v; else delete entity.varExpressions.rowBodyMarginTop; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Body Margin Top"
                                    placeholder="Row Top Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginBottom ?? 0, (v) => styling.rowBodyMarginBottom = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginBottom = v; else delete entity.varExpressions.rowBodyMarginBottom; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Body Margin Bottom"
                                    placeholder="Row Bottom Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowContentMarginTopPx ?? 0, (v) => styling.rowContentMarginTopPx = v}
                                    bind:expression={() => entity.varExpressions?.rowContentMarginTopPx ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContentMarginTopPx = v; else delete entity.varExpressions.rowContentMarginTopPx; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Content Margin Top (px)"
                                    placeholder="Content Area Top Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowContentMarginBottomPx ?? 0, (v) => styling.rowContentMarginBottomPx = v}
                                    bind:expression={() => entity.varExpressions?.rowContentMarginBottomPx ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContentMarginBottomPx = v; else delete entity.varExpressions.rowContentMarginBottomPx; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Content Margin Bottom (px)"
                                    placeholder="Content Area Bottom Margin"
                                />
                                <div class="col-12 px-3">Text Padding</div>
                                <VarField
                                    bind:value={() => styling.rowTextPaddingY ?? 0, (v) => styling.rowTextPaddingY = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingY ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingY = v; else delete entity.varExpressions.rowTextPaddingY; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Text Padding Y"
                                    placeholder="Text Left and Right Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowTextPaddingX ?? 0, (v) => styling.rowTextPaddingX = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingX ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingX = v; else delete entity.varExpressions.rowTextPaddingX; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Text Padding X"
                                    placeholder="Text Top and Bottom Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderIsOn ?? false, (v) => styling.rowBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderIsOn = v; else delete entity.varExpressions.rowBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderIsOn ?? false, (v) => styling.rowContainerBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderIsOn = v; else delete entity.varExpressions.rowContainerBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Row Container Border"
                                />
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Shadow that the row makes</div>
                                <VarField
                                    bind:value={() => styling.rowDropShadowH ?? 0, (v) => styling.rowDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowH = v; else delete entity.varExpressions.rowDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow X"
                                    placeholder="Horizontal Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowV ?? 0, (v) => styling.rowDropShadowV = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowV ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowV = v; else delete entity.varExpressions.rowDropShadowV; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Y"
                                    placeholder="Vertical Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowBlur ?? 0, (v) => styling.rowDropShadowBlur = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowBlur ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowBlur = v; else delete entity.varExpressions.rowDropShadowBlur; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Blur"
                                    placeholder="Shadow Blur"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowSpread ?? 0, (v) => styling.rowDropShadowSpread = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowSpread ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowSpread = v; else delete entity.varExpressions.rowDropShadowSpread; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow Spread"
                                    placeholder="Shadow Spread"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowIsOn ?? false, (v) => styling.rowDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowIsOn = v; else delete entity.varExpressions.rowDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if showExprSubOptions('rowDropShadowIsOn')}
                                    <VarField
                                        bind:value={() => styling.rowUseBoxShadowIsOn ?? false, (v) => styling.rowUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowUseBoxShadowIsOn = v; else delete entity.varExpressions.rowUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Rounded corners on the row</div>
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopLeft ?? 0, (v) => styling.rowBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopLeft = v; else delete entity.varExpressions.rowBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopRight ?? 0, (v) => styling.rowBorderRadiusTopRight = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopRight = v; else delete entity.varExpressions.rowBorderRadiusTopRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomRight ?? 0, (v) => styling.rowBorderRadiusBottomRight = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomRight = v; else delete entity.varExpressions.rowBorderRadiusBottomRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomLeft ?? 0, (v) => styling.rowBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                                />
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.rowBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderStyle = v; else delete entity.varExpressions.rowBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Row Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderWidth ?? 0, (v) => styling.rowBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderWidth = v; else delete entity.varExpressions.rowBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Border Width"
                                    placeholder="Border Width"
                                />
                                <VarField
                                    bind:value={styling.rowContainerBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderStyle = v; else delete entity.varExpressions.rowContainerBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Row Container Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderWidth ?? 0, (v) => styling.rowContainerBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderWidth = v; else delete entity.varExpressions.rowContainerBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Container Border Width"
                                    placeholder="Container Border Width"
                                />
                                <div class="col-12 px-3">Rounded corners on the row container</div>
                                <VarField
                                    bind:value={() => styling.rowContainerBorderRadiusTopLeft ?? 0, (v) => styling.rowContainerBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderRadiusTopLeft = v; else delete entity.varExpressions.rowContainerBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Container Border Radius Top Left"
                                    placeholder="Container Border-radius Top Left"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderRadiusTopRight ?? 0, (v) => styling.rowContainerBorderRadiusTopRight = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderRadiusTopRight = v; else delete entity.varExpressions.rowContainerBorderRadiusTopRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Container Border Radius Top Right"
                                    placeholder="Container Border-radius Top Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderRadiusBottomRight ?? 0, (v) => styling.rowContainerBorderRadiusBottomRight = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderRadiusBottomRight = v; else delete entity.varExpressions.rowContainerBorderRadiusBottomRight; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Container Border Radius Bottom Right"
                                    placeholder="Container Border-radius Bottom Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderRadiusBottomLeft ?? 0, (v) => styling.rowContainerBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowContainerBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Container Border Radius Bottom Left"
                                    placeholder="Container Border-radius Bottom Left"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderRadiusIsPixels ?? true, (v) => styling.rowContainerBorderRadiusIsPixels = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderRadiusIsPixels = v; else delete entity.varExpressions.rowContainerBorderRadiusIsPixels; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Container Border-Radius Percent or Pixels?"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerOverflowIsOn ?? true, (v) => styling.rowContainerOverflowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerOverflowIsOn = v; else delete entity.varExpressions.rowContainerOverflowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Container Border-Radius Cuts off overflow"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusIsPixels ?? false, (v) => styling.rowBorderRadiusIsPixels = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusIsPixels = v; else delete entity.varExpressions.rowBorderRadiusIsPixels; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Border-Radius Percent or Pixels?"
                                />
                                <VarField
                                    bind:value={() => styling.rowOverflowIsOn ?? false, (v) => styling.rowOverflowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowOverflowIsOn = v; else delete entity.varExpressions.rowOverflowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Border-Radius Cuts off overflow"
                                />
                            </div>
                        </div>
                    {:else}
                        <div class="design-grid">
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Size of the row</div>
                                <VarField
                                    bind:value={() => styling.rowMargin ?? 0, (v) => styling.rowMargin = v}
                                    bind:expression={() => entity.varExpressions?.rowMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowMargin = v; else delete entity.varExpressions.rowMargin; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Margin"
                                    placeholder="Width of the row top"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginSides ?? 0, (v) => styling.rowBodyMarginSides = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginSides ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginSides = v; else delete entity.varExpressions.rowBodyMarginSides; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Body Margin Sides"
                                    placeholder="Space at the right and left of the rows"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginBottom ?? 0, (v) => styling.rowBodyMarginBottom = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginBottom = v; else delete entity.varExpressions.rowBodyMarginBottom; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Body Margin Bottom"
                                    placeholder="Space Between Rows"
                                />
                                <VarField
                                    bind:value={() => styling.rowContentMarginTopPx ?? 0, (v) => styling.rowContentMarginTopPx = v}
                                    bind:expression={() => entity.varExpressions?.rowContentMarginTopPx ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContentMarginTopPx = v; else delete entity.varExpressions.rowContentMarginTopPx; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Content Margin Top (px)"
                                    placeholder="Content Area Top Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowContentMarginBottomPx ?? 0, (v) => styling.rowContentMarginBottomPx = v}
                                    bind:expression={() => entity.varExpressions?.rowContentMarginBottomPx ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContentMarginBottomPx = v; else delete entity.varExpressions.rowContentMarginBottomPx; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Content Margin Bottom (px)"
                                    placeholder="Content Area Bottom Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderIsOn ?? false, (v) => styling.rowBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderIsOn = v; else delete entity.varExpressions.rowBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderIsOn ?? false, (v) => styling.rowContainerBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderIsOn = v; else delete entity.varExpressions.rowContainerBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Row Container Border"
                                />
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Padding of the text inside of row</div>
                                <VarField
                                    bind:value={() => styling.rowTextPaddingY ?? 0, (v) => styling.rowTextPaddingY = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingY ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingY = v; else delete entity.varExpressions.rowTextPaddingY; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Text Padding Y"
                                    placeholder="Text Left and Right Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowTextPaddingX ?? 0, (v) => styling.rowTextPaddingX = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingX ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingX = v; else delete entity.varExpressions.rowTextPaddingX; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Text Padding X"
                                    placeholder="Text Top and Bottom Padding"
                                />
                                <div class="col-12 px-3">Shadow that the choice makes</div>
                                <VarField
                                    bind:value={() => styling.rowDropShadowH ?? 0, (v) => styling.rowDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowH = v; else delete entity.varExpressions.rowDropShadowH; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Drop Shadow X"
                                    placeholder="The Higher the number the bigger the shadow will be"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowIsOn ?? false, (v) => styling.rowDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowIsOn = v; else delete entity.varExpressions.rowDropShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if showExprSubOptions('rowDropShadowIsOn')}
                                    <VarField
                                        bind:value={() => styling.rowUseBoxShadowIsOn ?? false, (v) => styling.rowUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowUseBoxShadowIsOn = v; else delete entity.varExpressions.rowUseBoxShadowIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.rowBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderStyle = v; else delete entity.varExpressions.rowBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Row Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderWidth ?? 0, (v) => styling.rowBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderWidth = v; else delete entity.varExpressions.rowBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Border Width"
                                    placeholder="Border Width"
                                />
                                <VarField
                                    bind:value={styling.rowContainerBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderStyle = v; else delete entity.varExpressions.rowContainerBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="select"
                                    label="Row Container Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowContainerBorderWidth ?? 0, (v) => styling.rowContainerBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowContainerBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderWidth = v; else delete entity.varExpressions.rowContainerBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Row Container Border Width"
                                    placeholder="Container Border Width"
                                />
                                <div class="col-12 px-3">Rounded corners on the row</div>
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopLeft ?? 0, (v) => styling.rowBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopLeft = v; else delete entity.varExpressions.rowBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomLeft ?? 0, (v) => styling.rowBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom"
                                />
                            </div>
                        </div>
                    {/if}
                            </div>
                        </details>
                    </div>
                    <div class="col-12 pb-3">
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Row Button Styling Options
                            </summary>
                            <div class="design-section-body">
                                <div class="design-grid">
                                <div class="design-grid__section">
                                    <div class="col-12 px-3">Button Size and Text</div>
                                    <VarField
                                        bind:value={() => styling.rowButtonXPadding ?? 0, (v) => styling.rowButtonXPadding = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonXPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonXPadding = v; else delete entity.varExpressions.rowButtonXPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Row Button X Padding"
                                        placeholder="Button Height"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonYPadding ?? 0, (v) => styling.rowButtonYPadding = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonYPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonYPadding = v; else delete entity.varExpressions.rowButtonYPadding; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Row Button Y Padding"
                                        placeholder="Button Width"
                                    />
                                </div>
                                <div class="design-grid__section">
                                    <div class="col-12 px-3">Button Border</div>
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderIsOn ?? false, (v) => styling.rowButtonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderIsOn = v; else delete entity.varExpressions.rowButtonBorderIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Override Button Border"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderStyle ?? 'solid', (v) => styling.rowButtonBorderStyle = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderStyle = v; else delete entity.varExpressions.rowButtonBorderStyle; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="select"
                                        label="Row Button Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderWidth ?? 1, (v) => styling.rowButtonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderWidth = v; else delete entity.varExpressions.rowButtonBorderWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Row Button Border Width"
                                        placeholder="Button Border Width"
                                    />
                                </div>
                                <div class="design-grid__section">
                                    <div class="col-12 px-3">Rounded corners on the button</div>
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusTopLeft ?? 0, (v) => styling.rowButtonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusTopLeft = v; else delete entity.varExpressions.rowButtonBorderRadiusTopLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Button Border Radius Top Left"
                                        placeholder="Border-radius Top Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusTopRight ?? 0, (v) => styling.rowButtonBorderRadiusTopRight = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusTopRight = v; else delete entity.varExpressions.rowButtonBorderRadiusTopRight; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Button Border Radius Top Right"
                                        placeholder="Border-radius Top Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusBottomRight ?? 0, (v) => styling.rowButtonBorderRadiusBottomRight = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusBottomRight = v; else delete entity.varExpressions.rowButtonBorderRadiusBottomRight; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Button Border Radius Bottom Right"
                                        placeholder="Border-radius Bottom Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusBottomLeft ?? 0, (v) => styling.rowButtonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowButtonBorderRadiusBottomLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="number"
                                        label="Button Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusIsPixels ?? true, (v) => styling.rowButtonBorderRadiusIsPixels = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusIsPixels = v; else delete entity.varExpressions.rowButtonBorderRadiusIsPixels; entity.varExpressions = {...entity.varExpressions}; }}
                                        type="checkbox"
                                        label="Button Border-Radius Percent or Pixels?"
                                    />
                                </div>
                                </div>
                            </div>
                        </details>
                    </div>
                    <div class="col-12 pb-3">
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Row Color and Image Options
                            </summary>
                            <div class="design-section-body">
                                <div class="design-grid">
                                    <div class="design-grid__section text-center">
                                        <VarField
                                            bind:value={() => styling.rowButtonBgColorIsOn ?? false, (v) => styling.rowButtonBgColorIsOn = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBgColorIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBgColorIsOn = v; else delete entity.varExpressions.rowButtonBgColorIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="checkbox"
                                            label="Override Button Background Color"
                                        />
                                        <div class="col-12 px-3 text-center">Button Background Color</div>
                                        <div class:disabled={!showExprSubOptions('rowButtonBgColorIsOn')}>
                                            <ColorVarField bind:value={() => styling.rowButtonBgColor ?? '#6200EE', (e) => styling.rowButtonBgColor = e} bind:expression={() => entity.varExpressions?.rowButtonBgColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBgColor = v; else delete entity.varExpressions.rowButtonBgColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Button Border Color</div>
                                        <div class:disabled={!showExprSubOptions('rowButtonBorderIsOn')}>
                                            <ColorVarField bind:value={() => styling.rowButtonBorderColor ?? '#000000', (e) => styling.rowButtonBorderColor = e} bind:expression={() => entity.varExpressions?.rowButtonBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderColor = v; else delete entity.varExpressions.rowButtonBorderColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Border Color</div>
                                        <div class:disabled={!showExprSubOptions('rowBorderIsOn')}>
                                            <ColorVarField bind:value={() => styling.rowBorderColor ?? '#000000', (e) => styling.rowBorderColor = e} bind:expression={() => entity.varExpressions?.rowBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderColor = v; else delete entity.varExpressions.rowBorderColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Row Container Border Color</div>
                                        <div class:disabled={!showExprSubOptions('rowContainerBorderIsOn')}>
                                            <ColorVarField bind:value={() => styling.rowContainerBorderColor ?? '#000000', (e) => styling.rowContainerBorderColor = e} bind:expression={() => entity.varExpressions?.rowContainerBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowContainerBorderColor = v; else delete entity.varExpressions.rowContainerBorderColor; entity.varExpressions = {...entity.varExpressions}; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Color of the row shadow</div>
                                        <div class:disabled={!showExprSubOptions('rowDropShadowIsOn')}>
                                            <ColorVarField
                                                bind:value={() => styling.rowDropShadowColor ?? '#000000', (e) => styling.rowDropShadowColor = e}
                                                bind:expression={() => entity.varExpressions?.rowDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowColor = v; else delete entity.varExpressions.rowDropShadowColor; entity.varExpressions = {...entity.varExpressions}; }}
                                                shadowCssMode={true}
                                                bind:shadowCssEnabled={() => styling.rowDropShadowUseCssIsOn ?? false, (v) => styling.rowDropShadowUseCssIsOn = v}
                                                bind:shadowCssEnabledExpression={() => entity.varExpressions?.rowDropShadowUseCssIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowUseCssIsOn = v; else delete entity.varExpressions.rowDropShadowUseCssIsOn; entity.varExpressions = {...entity.varExpressions}; }}
                                                bind:shadowCssValue={() => styling.rowDropShadowCss ?? '', (v) => styling.rowDropShadowCss = v}
                                                bind:shadowCssExpression={() => entity.varExpressions?.rowDropShadowCss ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowCss = v; else delete entity.varExpressions.rowDropShadowCss; entity.varExpressions = {...entity.varExpressions}; }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div class="design-media-grid pt-2">
                                    <div class="design-grid__section">
                                        <div class="col-12 text-center">Button Background Image</div>
                                        <div class="design-image-preview">
                                            {#if resolveImagePreview('rowButtonBackgroundImage')}
                                                <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowButtonBackgroundImage'}} class="btn--image-background">
                                                    <img src={resolveImagePreview('rowButtonBackgroundImage')} alt="Row Button Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowButtonBackgroundImage'}} variant="raised">
                                                <Label>Change Image</Label>
                                            </Button>
                                        </div>
                                        <VarField
                                            bind:value={() => styling.rowButtonBackgroundRepeat ?? false, (v) => styling.rowButtonBackgroundRepeat = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBackgroundRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBackgroundRepeat = v; else delete entity.varExpressions.rowButtonBackgroundRepeat; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="checkbox"
                                            label="Repeat Button Background Image"
                                        />
                                        <VarField
                                            bind:value={() => styling.rowButtonBackgroundFitIn ?? false, (v) => styling.rowButtonBackgroundFitIn = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBackgroundFitIn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBackgroundFitIn = v; else delete entity.varExpressions.rowButtonBackgroundFitIn; entity.varExpressions = {...entity.varExpressions}; }}
                                            type="checkbox"
                                            label="Stretch Button Background Image"
                                        />
                                    </div>
                                    <div class="design-media-grid__wide">
                                        <div class="col-12 text-center">Border Image</div>
                                        <div class="design-image-controls">
                                            <div class="design-image-controls__preview">
                                                <div class="design-image-preview">
                                                    {#if resolveImagePreview('rowBorderImage')}
                                                        <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBorderImage'}} class="btn--image-background">
                                                            <img src={resolveImagePreview('rowBorderImage')} alt="Row Border" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                                        </button>
                                                    {/if}
                                                    <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBorderImage'}} variant="raised">
                                                        <Label>Change Image</Label>
                                                    </Button>
                                                </div>
                                            </div>
                                            <div class="design-image-controls__fields">
                                                <VarField
                                                    bind:value={styling.rowBorderImageRepeat}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageRepeat = v; else delete entity.varExpressions.rowBorderImageRepeat; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="select"
                                                    label="Border Image Repeat"
                                                    options={borderImageRepeat.map(s => ({ value: s, label: s }))}
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageWidth ?? 0, (v) => styling.rowBorderImageWidth = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageWidth = v; else delete entity.varExpressions.rowBorderImageWidth; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="number"
                                                    label="Image Border Width"
                                                    placeholder="Border Width"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceTop ?? 0, (v) => styling.rowBorderImageSliceTop = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceTop = v; else delete entity.varExpressions.rowBorderImageSliceTop; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="number"
                                                    label="Border Image Slice Top"
                                                    placeholder="Slice Top"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceBottom ?? 0, (v) => styling.rowBorderImageSliceBottom = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceBottom = v; else delete entity.varExpressions.rowBorderImageSliceBottom; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="number"
                                                    label="Border Image Slice Bottom"
                                                    placeholder="Slice Bottom"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceLeft ?? 0, (v) => styling.rowBorderImageSliceLeft = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceLeft = v; else delete entity.varExpressions.rowBorderImageSliceLeft; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="number"
                                                    label="Border Image Slice Left"
                                                    placeholder="Slice Left"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceRight ?? 0, (v) => styling.rowBorderImageSliceRight = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceRight = v; else delete entity.varExpressions.rowBorderImageSliceRight; entity.varExpressions = {...entity.varExpressions}; }}
                                                    type="number"
                                                    label="Border Image Slice Right"
                                                    placeholder="Slice Right"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </details>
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
    import { app, resolveField, rowStyling } from '$lib/store/store.svelte';
    import type { Row, Styling, rowStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | RowDesignGroup | ObjectDesignGroup } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    const borderImageRepeat = ['stretch', 'repeat', 'round', 'space'];
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || rowStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.rowBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateRowIsOn);
    let entity = $derived(typeof data !== 'undefined' ? data : app);

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!entity?.varExpressions && Object.prototype.hasOwnProperty.call(entity.varExpressions, field));
    }
</script>
<style>
    .design-section-body {
        padding: 0.5rem 0.75rem 0;
    }

    .design-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.25rem;
        align-items: start;
    }

    .design-grid__section {
        min-width: 0;
        overflow: visible;
    }

    .design-media-grid__wide {
        min-width: 0;
        overflow: hidden;
    }

    .design-grid__section :global(.mdc-text-field),
    .design-grid__section :global(.mdc-select),
    .design-grid__section :global(.var-field),
    .design-grid__section :global(.color-var-field) {
        width: min(100%, 340px);
        max-width: 340px;
        margin-inline: auto;
        box-sizing: border-box;
    }

    .design-grid__section :global(.mdc-select__anchor),
    .design-grid__section :global(.var-input-wrapper),
    .design-grid__section :global(.var-input-row),
    .design-grid__section :global(.var-filled-field),
    .design-grid__section :global(.color-picker-row),
    .design-grid__section :global(.color-picker) {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
    }

    .design-grid__section :global(.wrapper) {
        flex: 1 1 auto;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        margin: 0;
        box-sizing: border-box;
    }

    .design-media-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
        gap: 1.25rem;
        align-items: start;
    }

    .design-image-preview {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        min-width: 0;
        padding: 0 1rem;
        box-sizing: border-box;
        overflow: hidden;
    }

    .design-image-preview :global(.mdc-button) {
        max-width: 100%;
    }

    .btn--image-background {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        max-width: 100%;
        overflow: hidden;
    }

    .btn--image {
        display: block;
        max-width: 100%;
        height: auto;
        object-fit: contain;
    }

    .design-image-controls {
        display: grid;
        grid-template-columns: minmax(180px, 220px) minmax(0, 1fr);
        gap: 1.25rem;
        align-items: start;
    }

    .design-image-controls__preview,
    .design-image-controls__fields {
        min-width: 0;
    }

    .design-image-controls__fields :global(.var-field),
    .design-image-controls__fields :global(.var-input-wrapper),
    .design-image-controls__fields :global(.var-input-row),
    .design-image-controls__fields :global(.var-filled-field) {
        max-width: 100%;
        min-width: 0;
    }

    @media (max-width: 991.98px) {
        .design-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .design-media-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .design-image-controls {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
</style>

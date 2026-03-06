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
                            bind:expression={() => entity.varExpressions?.rowDesignIsAdvanced ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDesignIsAdvanced = v; else delete entity.varExpressions.rowDesignIsAdvanced; }}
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
                    {#if styling.rowDesignIsAdvanced}
                        <div class="design-grid">
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Margin and Padding</div>
                                <VarField
                                    bind:value={() => styling.rowMargin ?? 0, (v) => styling.rowMargin = v}
                                    bind:expression={() => entity.varExpressions?.rowMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowMargin = v; else delete entity.varExpressions.rowMargin; }}
                                    type="number"
                                    label="Row Margin"
                                    placeholder="Text Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginSides ?? 0, (v) => styling.rowBodyMarginSides = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginSides ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginSides = v; else delete entity.varExpressions.rowBodyMarginSides; }}
                                    type="number"
                                    label="Row Body Margin Sides"
                                    placeholder="Row Left and Right Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginTop ?? 0, (v) => styling.rowBodyMarginTop = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginTop = v; else delete entity.varExpressions.rowBodyMarginTop; }}
                                    type="number"
                                    label="Row Body Margin Top"
                                    placeholder="Row Top Margin"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginBottom ?? 0, (v) => styling.rowBodyMarginBottom = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginBottom = v; else delete entity.varExpressions.rowBodyMarginBottom; }}
                                    type="number"
                                    label="Row Body Margin Bottom"
                                    placeholder="Row Bottom Margin"
                                />
                                <div class="col-12 px-3">Text Padding</div>
                                <VarField
                                    bind:value={() => styling.rowTextPaddingY ?? 0, (v) => styling.rowTextPaddingY = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingY ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingY = v; else delete entity.varExpressions.rowTextPaddingY; }}
                                    type="number"
                                    label="Row Text Padding Y"
                                    placeholder="Text Left and Right Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowTextPaddingX ?? 0, (v) => styling.rowTextPaddingX = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingX ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingX = v; else delete entity.varExpressions.rowTextPaddingX; }}
                                    type="number"
                                    label="Row Text Padding X"
                                    placeholder="Text Top and Bottom Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderIsOn ?? false, (v) => styling.rowBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderIsOn = v; else delete entity.varExpressions.rowBorderIsOn; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Shadow that the row makes</div>
                                <VarField
                                    bind:value={() => styling.rowDropShadowH ?? 0, (v) => styling.rowDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowH = v; else delete entity.varExpressions.rowDropShadowH; }}
                                    type="number"
                                    label="Drop Shadow X"
                                    placeholder="Horizontal Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowV ?? 0, (v) => styling.rowDropShadowV = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowV ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowV = v; else delete entity.varExpressions.rowDropShadowV; }}
                                    type="number"
                                    label="Drop Shadow Y"
                                    placeholder="Vertical Shadow"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowBlur ?? 0, (v) => styling.rowDropShadowBlur = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowBlur ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowBlur = v; else delete entity.varExpressions.rowDropShadowBlur; }}
                                    type="number"
                                    label="Drop Shadow Blur"
                                    placeholder="Shadow Blur"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowSpread ?? 0, (v) => styling.rowDropShadowSpread = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowSpread ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowSpread = v; else delete entity.varExpressions.rowDropShadowSpread; }}
                                    type="number"
                                    label="Drop Shadow Spread"
                                    placeholder="Shadow Spread"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowIsOn ?? false, (v) => styling.rowDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowIsOn = v; else delete entity.varExpressions.rowDropShadowIsOn; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if styling.rowDropShadowIsOn}
                                    <VarField
                                        bind:value={() => styling.rowUseBoxShadowIsOn ?? false, (v) => styling.rowUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowUseBoxShadowIsOn = v; else delete entity.varExpressions.rowUseBoxShadowIsOn; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Rounded corners on the row</div>
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopLeft ?? 0, (v) => styling.rowBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopLeft = v; else delete entity.varExpressions.rowBorderRadiusTopLeft; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopRight ?? 0, (v) => styling.rowBorderRadiusTopRight = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopRight = v; else delete entity.varExpressions.rowBorderRadiusTopRight; }}
                                    type="number"
                                    label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomRight ?? 0, (v) => styling.rowBorderRadiusBottomRight = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomRight = v; else delete entity.varExpressions.rowBorderRadiusBottomRight; }}
                                    type="number"
                                    label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomLeft ?? 0, (v) => styling.rowBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowBorderRadiusBottomLeft; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                                />
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.rowBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderStyle = v; else delete entity.varExpressions.rowBorderStyle; }}
                                    type="select"
                                    label="Row Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderWidth ?? 0, (v) => styling.rowBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderWidth = v; else delete entity.varExpressions.rowBorderWidth; }}
                                    type="number"
                                    label="Row Border Width"
                                    placeholder="Border Width"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusIsPixels ?? false, (v) => styling.rowBorderRadiusIsPixels = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusIsPixels = v; else delete entity.varExpressions.rowBorderRadiusIsPixels; }}
                                    type="checkbox"
                                    label="Border-Radius Percent or Pixels?"
                                />
                                <VarField
                                    bind:value={() => styling.rowOverflowIsOn ?? false, (v) => styling.rowOverflowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowOverflowIsOn = v; else delete entity.varExpressions.rowOverflowIsOn; }}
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
                                    bind:expression={() => entity.varExpressions?.rowMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowMargin = v; else delete entity.varExpressions.rowMargin; }}
                                    type="number"
                                    label="Row Margin"
                                    placeholder="Width of the row top"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginSides ?? 0, (v) => styling.rowBodyMarginSides = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginSides ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginSides = v; else delete entity.varExpressions.rowBodyMarginSides; }}
                                    type="number"
                                    label="Row Body Margin Sides"
                                    placeholder="Space at the right and left of the rows"
                                />
                                <VarField
                                    bind:value={() => styling.rowBodyMarginBottom ?? 0, (v) => styling.rowBodyMarginBottom = v}
                                    bind:expression={() => entity.varExpressions?.rowBodyMarginBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBodyMarginBottom = v; else delete entity.varExpressions.rowBodyMarginBottom; }}
                                    type="number"
                                    label="Row Body Margin Bottom"
                                    placeholder="Space Between Rows"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderIsOn ?? false, (v) => styling.rowBorderIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderIsOn = v; else delete entity.varExpressions.rowBorderIsOn; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Padding of the text inside of row</div>
                                <VarField
                                    bind:value={() => styling.rowTextPaddingY ?? 0, (v) => styling.rowTextPaddingY = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingY ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingY = v; else delete entity.varExpressions.rowTextPaddingY; }}
                                    type="number"
                                    label="Row Text Padding Y"
                                    placeholder="Text Left and Right Padding"
                                />
                                <VarField
                                    bind:value={() => styling.rowTextPaddingX ?? 0, (v) => styling.rowTextPaddingX = v}
                                    bind:expression={() => entity.varExpressions?.rowTextPaddingX ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowTextPaddingX = v; else delete entity.varExpressions.rowTextPaddingX; }}
                                    type="number"
                                    label="Row Text Padding X"
                                    placeholder="Text Top and Bottom Padding"
                                />
                                <div class="col-12 px-3">Shadow that the choice makes</div>
                                <VarField
                                    bind:value={() => styling.rowDropShadowH ?? 0, (v) => styling.rowDropShadowH = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowH = v; else delete entity.varExpressions.rowDropShadowH; }}
                                    type="number"
                                    label="Drop Shadow X"
                                    placeholder="The Higher the number the bigger the shadow will be"
                                />
                                <VarField
                                    bind:value={() => styling.rowDropShadowIsOn ?? false, (v) => styling.rowDropShadowIsOn = v}
                                    bind:expression={() => entity.varExpressions?.rowDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowIsOn = v; else delete entity.varExpressions.rowDropShadowIsOn; }}
                                    type="checkbox"
                                    label="Enable Shadow"
                                />
                                {#if styling.rowDropShadowIsOn}
                                    <VarField
                                        bind:value={() => styling.rowUseBoxShadowIsOn ?? false, (v) => styling.rowUseBoxShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowUseBoxShadowIsOn = v; else delete entity.varExpressions.rowUseBoxShadowIsOn; }}
                                        type="checkbox"
                                        label="Drop Shadow or Box Shadow?"
                                    />
                                {/if}
                            </div>
                            <div class="design-grid__section">
                                <div class="col-12 px-3">Border Style and Width</div>
                                <VarField
                                    bind:value={styling.rowBorderStyle}
                                    bind:expression={() => entity.varExpressions?.rowBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderStyle = v; else delete entity.varExpressions.rowBorderStyle; }}
                                    type="select"
                                    label="Row Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderWidth ?? 0, (v) => styling.rowBorderWidth = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderWidth = v; else delete entity.varExpressions.rowBorderWidth; }}
                                    type="number"
                                    label="Row Border Width"
                                    placeholder="Border Width"
                                />
                                <div class="col-12 px-3">Rounded corners on the row</div>
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusTopLeft ?? 0, (v) => styling.rowBorderRadiusTopLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusTopLeft = v; else delete entity.varExpressions.rowBorderRadiusTopLeft; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top"
                                />
                                <VarField
                                    bind:value={() => styling.rowBorderRadiusBottomLeft ?? 0, (v) => styling.rowBorderRadiusBottomLeft = v}
                                    bind:expression={() => entity.varExpressions?.rowBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowBorderRadiusBottomLeft; }}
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
                                        bind:expression={() => entity.varExpressions?.rowButtonXPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonXPadding = v; else delete entity.varExpressions.rowButtonXPadding; }}
                                        type="number"
                                        label="Row Button X Padding"
                                        placeholder="Button Height"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonYPadding ?? 0, (v) => styling.rowButtonYPadding = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonYPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonYPadding = v; else delete entity.varExpressions.rowButtonYPadding; }}
                                        type="number"
                                        label="Row Button Y Padding"
                                        placeholder="Button Width"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonTextSize ?? 100, (v) => styling.rowButtonTextSize = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonTextSize ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonTextSize = v; else delete entity.varExpressions.rowButtonTextSize; }}
                                        type="number"
                                        label="Row Button Text Size"
                                        placeholder="Button Text Size"
                                    />
                                </div>
                                <div class="design-grid__section">
                                    <div class="col-12 px-3">Button Border</div>
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderIsOn ?? false, (v) => styling.rowButtonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderIsOn = v; else delete entity.varExpressions.rowButtonBorderIsOn; }}
                                        type="checkbox"
                                        label="Override Button Border"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderStyle ?? 'solid', (v) => styling.rowButtonBorderStyle = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderStyle = v; else delete entity.varExpressions.rowButtonBorderStyle; }}
                                        type="select"
                                        label="Row Button Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderWidth ?? 1, (v) => styling.rowButtonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderWidth = v; else delete entity.varExpressions.rowButtonBorderWidth; }}
                                        type="number"
                                        label="Row Button Border Width"
                                        placeholder="Button Border Width"
                                    />
                                </div>
                                <div class="design-grid__section">
                                    <div class="col-12 px-3">Rounded corners on the button</div>
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusTopLeft ?? 0, (v) => styling.rowButtonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusTopLeft = v; else delete entity.varExpressions.rowButtonBorderRadiusTopLeft; }}
                                        type="number"
                                        label="Button Border Radius Top Left"
                                        placeholder="Border-radius Top Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusTopRight ?? 0, (v) => styling.rowButtonBorderRadiusTopRight = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusTopRight = v; else delete entity.varExpressions.rowButtonBorderRadiusTopRight; }}
                                        type="number"
                                        label="Button Border Radius Top Right"
                                        placeholder="Border-radius Top Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusBottomRight ?? 0, (v) => styling.rowButtonBorderRadiusBottomRight = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusBottomRight = v; else delete entity.varExpressions.rowButtonBorderRadiusBottomRight; }}
                                        type="number"
                                        label="Button Border Radius Bottom Right"
                                        placeholder="Border-radius Bottom Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusBottomLeft ?? 0, (v) => styling.rowButtonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusBottomLeft = v; else delete entity.varExpressions.rowButtonBorderRadiusBottomLeft; }}
                                        type="number"
                                        label="Button Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.rowButtonBorderRadiusIsPixels ?? true, (v) => styling.rowButtonBorderRadiusIsPixels = v}
                                        bind:expression={() => entity.varExpressions?.rowButtonBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderRadiusIsPixels = v; else delete entity.varExpressions.rowButtonBorderRadiusIsPixels; }}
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
                                            bind:value={() => styling.rowButtonTextColorIsOn ?? false, (v) => styling.rowButtonTextColorIsOn = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonTextColorIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonTextColorIsOn = v; else delete entity.varExpressions.rowButtonTextColorIsOn; }}
                                            type="checkbox"
                                            label="Override Button Text Color"
                                        />
                                        <div class="col-12 px-3 text-center">Button Text Color</div>
                                        <div class:disabled={!styling.rowButtonTextColorIsOn}>
                                            <ColorVarField bind:value={() => styling.rowButtonTextColor ?? '#FFFFFF', (e) => styling.rowButtonTextColor = e} bind:expression={() => entity.varExpressions?.rowButtonTextColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonTextColor = v; else delete entity.varExpressions.rowButtonTextColor; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <VarField
                                            bind:value={() => styling.rowButtonBgColorIsOn ?? false, (v) => styling.rowButtonBgColorIsOn = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBgColorIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBgColorIsOn = v; else delete entity.varExpressions.rowButtonBgColorIsOn; }}
                                            type="checkbox"
                                            label="Override Button Background Color"
                                        />
                                        <div class="col-12 px-3 text-center">Button Background Color</div>
                                        <div class:disabled={!styling.rowButtonBgColorIsOn}>
                                            <ColorVarField bind:value={() => styling.rowButtonBgColor ?? '#6200EE', (e) => styling.rowButtonBgColor = e} bind:expression={() => entity.varExpressions?.rowButtonBgColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBgColor = v; else delete entity.varExpressions.rowButtonBgColor; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Button Border Color</div>
                                        <div class:disabled={!styling.rowButtonBorderIsOn}>
                                            <ColorVarField bind:value={() => styling.rowButtonBorderColor ?? '#000000', (e) => styling.rowButtonBorderColor = e} bind:expression={() => entity.varExpressions?.rowButtonBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBorderColor = v; else delete entity.varExpressions.rowButtonBorderColor; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Border Color</div>
                                        <div class:disabled={!styling.rowBorderIsOn}>
                                            <ColorVarField bind:value={() => styling.rowBorderColor ?? '#000000', (e) => styling.rowBorderColor = e} bind:expression={() => entity.varExpressions?.rowBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderColor = v; else delete entity.varExpressions.rowBorderColor; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section text-center">
                                        <div class="col-12 px-3 text-center">Color of the row shadow</div>
                                        <div class:disabled={!styling.rowDropShadowIsOn}>
                                            <ColorVarField bind:value={() => styling.rowDropShadowColor ?? '#000000', (e) => styling.rowDropShadowColor = e} bind:expression={() => entity.varExpressions?.rowDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowColor = v; else delete entity.varExpressions.rowDropShadowColor; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section">
                                        <VarField
                                            bind:value={() => styling.rowGradientIsOn ?? false, (v) => styling.rowGradientIsOn = v}
                                            bind:expression={() => entity.varExpressions?.rowGradientIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowGradientIsOn = v; else delete entity.varExpressions.rowGradientIsOn; }}
                                            type="checkbox"
                                            label="Enable Gradient"
                                        />
                                        {#if styling.rowGradientIsOn}
                                            <Textfield bind:value={() => styling.rowGradient ?? '', (e) => styling.rowGradient = e} label="Gradient" variant="filled" input$placeholder="to left, blue, red" />
                                            <div class="col-12">You might need to leave for the main menu if things stop updating, using something like (green, green) works. <a href="https://www.w3schools.com/css/css3_gradients.asp">https://www.w3schools.com/css/css3_gradients.asp</a></div>
                                        {/if}
                                    </div>
                                </div>
                                <div class="design-media-grid pt-2">
                                    <div class="design-grid__section">
                                        <div class="col-12 text-center">Button Background Image</div>
                                        <div class="design-image-preview">
                                            {#if styling.rowButtonBackgroundImage}
                                                <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowButtonBackgroundImage'}} class="btn--image-background">
                                                    <img src={styling.rowButtonBackgroundImage} alt="Row Button Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowButtonBackgroundImage'}} variant="raised">
                                                <Label>Change Image</Label>
                                            </Button>
                                        </div>
                                        <VarField
                                            bind:value={() => styling.rowButtonBackgroundRepeat ?? false, (v) => styling.rowButtonBackgroundRepeat = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBackgroundRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBackgroundRepeat = v; else delete entity.varExpressions.rowButtonBackgroundRepeat; }}
                                            type="checkbox"
                                            label="Repeat Button Background Image"
                                        />
                                        <VarField
                                            bind:value={() => styling.rowButtonBackgroundFitIn ?? false, (v) => styling.rowButtonBackgroundFitIn = v}
                                            bind:expression={() => entity.varExpressions?.rowButtonBackgroundFitIn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowButtonBackgroundFitIn = v; else delete entity.varExpressions.rowButtonBackgroundFitIn; }}
                                            type="checkbox"
                                            label="Stretch Button Background Image"
                                        />
                                    </div>
                                    <div class="design-media-grid__wide">
                                        <div class="col-12 text-center">Border Image</div>
                                        <div class="design-image-controls">
                                            <div class="design-image-controls__preview">
                                                <div class="design-image-preview">
                                                    {#if styling.rowBorderImage}
                                                        <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBorderImage'}} class="btn--image-background">
                                                            <img src={styling.rowBorderImage} alt="Row Border" loading="lazy" class="btn--image" style="max-height: 140px;" />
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
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageRepeat = v; else delete entity.varExpressions.rowBorderImageRepeat; }}
                                                    type="select"
                                                    label="Border Image Repeat"
                                                    options={borderImageRepeat.map(s => ({ value: s, label: s }))}
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageWidth ?? 0, (v) => styling.rowBorderImageWidth = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageWidth = v; else delete entity.varExpressions.rowBorderImageWidth; }}
                                                    type="number"
                                                    label="Image Border Width"
                                                    placeholder="Border Width"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceTop ?? 0, (v) => styling.rowBorderImageSliceTop = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceTop = v; else delete entity.varExpressions.rowBorderImageSliceTop; }}
                                                    type="number"
                                                    label="Border Image Slice Top"
                                                    placeholder="Slice Top"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceBottom ?? 0, (v) => styling.rowBorderImageSliceBottom = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceBottom = v; else delete entity.varExpressions.rowBorderImageSliceBottom; }}
                                                    type="number"
                                                    label="Border Image Slice Bottom"
                                                    placeholder="Slice Bottom"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceLeft ?? 0, (v) => styling.rowBorderImageSliceLeft = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceLeft = v; else delete entity.varExpressions.rowBorderImageSliceLeft; }}
                                                    type="number"
                                                    label="Border Image Slice Left"
                                                    placeholder="Slice Left"
                                                />
                                                <VarField
                                                    bind:value={() => styling.rowBorderImageSliceRight ?? 0, (v) => styling.rowBorderImageSliceRight = v}
                                                    bind:expression={() => entity.varExpressions?.rowBorderImageSliceRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderImageSliceRight = v; else delete entity.varExpressions.rowBorderImageSliceRight; }}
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
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { app, rowStyling } from '$lib/store/store.svelte';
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

    .design-grid__section,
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
        width: auto;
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

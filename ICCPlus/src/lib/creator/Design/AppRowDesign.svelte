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
                    {#if styling.rowDesignIsAdvanced}
                        <div class="row">
                            <div class="col-lg-4 gy-2">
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
                            <div class="col-lg-4 gy-2">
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
                                <div class="col-12 px-3">The Width and Height of the buttons</div>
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
                            <div class="col-lg-4 gy-2">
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
                        <div class="row">
                            <div class="col-lg-4 gy-2">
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
                            <div class="col-lg-4 gy-2">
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
                            <div class="col-lg-4 gy-2">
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
                    <div class="row">
                        <div class="col-lg-4 gy-2 text-center">
                            <div class="col-12 px-3">Border Color</div>
                            <div class:disabled={!styling.rowBorderIsOn}>
                                <ColorVarField bind:value={() => styling.rowBorderColor ?? '#000000', (e) => styling.rowBorderColor = e} bind:expression={() => entity.varExpressions?.rowBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowBorderColor = v; else delete entity.varExpressions.rowBorderColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2 text-center">
                            <div class="col-12 px-3">Color of the choice shadow</div>
                            <div class:disabled={!styling.rowDropShadowIsOn}>
                                <ColorVarField bind:value={() => styling.rowDropShadowColor ?? '#000000', (e) => styling.rowDropShadowColor = e} bind:expression={() => entity.varExpressions?.rowDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.rowDropShadowColor = v; else delete entity.varExpressions.rowDropShadowColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2">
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
                    <div class="row">
                        <div class="col-12 text-center">Border Image</div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 text-center px-5">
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
                        <div class="col-lg-8 gy-2">
                            <div class="row">
                                <div class="col-lg-4 gy-2">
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
                                </div>
                                <div class="col-lg-4 gy-2">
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
                                </div>
                                <div class="col-lg-4 gy-2">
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
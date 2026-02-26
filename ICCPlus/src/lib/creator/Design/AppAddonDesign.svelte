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
                        let temp = JSON.parse(JSON.stringify(addonStyling));
                        Object.keys(addonStyling).forEach(key => {
                            if (app.styling.hasOwnProperty(key)) {
                                let val = app.styling[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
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
                    {#if typeof data === 'undefined'}
                        <div class="col-12 pb-3">
                            <VarField
                                bind:value={() => styling.useAddonDesign ?? false, (v) => styling.useAddonDesign = v}
                                bind:expression={() => entity.varExpressions?.useAddonDesign ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.useAddonDesign = v; else delete entity.varExpressions.useAddonDesign; }}
                                type="checkbox"
                                label="Use a Seperate Design?"
                            />
                        </div>
                    {/if}
                    <div class:disabled={isDisabled}>
                        <div class="col-12 pb-3">
                            <VarField
                                bind:value={() => styling.addonDesignIsAdvanced ?? false, (v) => styling.addonDesignIsAdvanced = v}
                                bind:expression={() => entity.varExpressions?.addonDesignIsAdvanced ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDesignIsAdvanced = v; else delete entity.varExpressions.addonDesignIsAdvanced; }}
                                type="checkbox"
                                label="Advanced Design?"
                            />
                        </div>
                        {#if styling.addonDesignIsAdvanced}
                            <div class="row">
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Margin and Padding</div>
                                    <VarField
                                        bind:value={() => styling.addonMargin ?? 0, (v) => styling.addonMargin = v}
                                        bind:expression={() => entity.varExpressions?.addonMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonMargin = v; else delete entity.varExpressions.addonMargin; }}
                                        type="number"
                                        label="Addon Margin"
                                        placeholder="Margin"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonTextPadding ?? 0, (v) => styling.addonTextPadding = v}
                                        bind:expression={() => entity.varExpressions?.addonTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonTextPadding = v; else delete entity.varExpressions.addonTextPadding; }}
                                        type="number"
                                        label="Addon Text Padding"
                                        placeholder="Padding"
                                    />
                                    <div class="col-12 px-3">Border Style and Width</div>
                                    <VarField
                                        bind:value={styling.addonBorderStyle}
                                        bind:expression={() => entity.varExpressions?.addonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderStyle = v; else delete entity.varExpressions.addonBorderStyle; }}
                                        type="select"
                                        label="Addon Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderWidth ?? 0, (v) => styling.addonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderWidth = v; else delete entity.varExpressions.addonBorderWidth; }}
                                        type="number"
                                        label="Addon Border Width"
                                        placeholder="Border Width"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderIsOn ?? false, (v) => styling.addonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderIsOn = v; else delete entity.varExpressions.addonBorderIsOn; }}
                                        type="checkbox"
                                        label="Enable Border"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Shadow that the addon makes</div>
                                    <VarField
                                        bind:value={() => styling.addonDropShadowH ?? 0, (v) => styling.addonDropShadowH = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowH = v; else delete entity.varExpressions.addonDropShadowH; }}
                                        type="number"
                                        label="Drop Shadow X"
                                        placeholder="Horizontal Shadow"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowV ?? 0, (v) => styling.addonDropShadowV = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowV ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowV = v; else delete entity.varExpressions.addonDropShadowV; }}
                                        type="number"
                                        label="Drop Shadow Y"
                                        placeholder="Vertical Shadow"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowBlur ?? 0, (v) => styling.addonDropShadowBlur = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowBlur ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowBlur = v; else delete entity.varExpressions.addonDropShadowBlur; }}
                                        type="number"
                                        label="Drop Shadow Blur"
                                        placeholder="Shadow Blur"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowSpread ?? 0, (v) => styling.addonDropShadowSpread = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowSpread ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowSpread = v; else delete entity.varExpressions.addonDropShadowSpread; }}
                                        type="number"
                                        label="Drop Shadow Spread"
                                        placeholder="Shadow Spread"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowIsOn ?? false, (v) => styling.addonDropShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowIsOn = v; else delete entity.varExpressions.addonDropShadowIsOn; }}
                                        type="checkbox"
                                        label="Enable Shadow"
                                    />
                                    {#if styling.addonDropShadowIsOn}
                                        <VarField
                                            bind:value={() => styling.addonUseBoxShadowIsOn ?? false, (v) => styling.addonUseBoxShadowIsOn = v}
                                            bind:expression={() => entity.varExpressions?.addonUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonUseBoxShadowIsOn = v; else delete entity.varExpressions.addonUseBoxShadowIsOn; }}
                                            type="checkbox"
                                            label="Drop Shadow or Box Shadow?"
                                        />
                                    {/if}
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Rounded corners on the addon</div>
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopLeft ?? 0, (v) => styling.addonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopLeft = v; else delete entity.varExpressions.addonBorderRadiusTopLeft; }}
                                        type="number"
                                        label="Border Radius Top Left"
                                        placeholder="Border-radius Top Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopRight ?? 0, (v) => styling.addonBorderRadiusTopRight = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopRight = v; else delete entity.varExpressions.addonBorderRadiusTopRight; }}
                                        type="number"
                                        label="Border Radius Top Right"
                                        placeholder="Border-radius Top Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomRight ?? 0, (v) => styling.addonBorderRadiusBottomRight = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomRight = v; else delete entity.varExpressions.addonBorderRadiusBottomRight; }}
                                        type="number"
                                        label="Border Radius Bottom Right"
                                        placeholder="Border-radius Bottom Right"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomLeft ?? 0, (v) => styling.addonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomLeft = v; else delete entity.varExpressions.addonBorderRadiusBottomLeft; }}
                                        type="number"
                                        label="Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom Left"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusIsPixels ?? false, (v) => styling.addonBorderRadiusIsPixels = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusIsPixels ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusIsPixels = v; else delete entity.varExpressions.addonBorderRadiusIsPixels; }}
                                        type="checkbox"
                                        label="Border-Radius Percent or Pixels?"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonOverflowIsOn ?? false, (v) => styling.addonOverflowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonOverflowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonOverflowIsOn = v; else delete entity.varExpressions.addonOverflowIsOn; }}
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
                                        bind:expression={() => entity.varExpressions?.addonMargin ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonMargin = v; else delete entity.varExpressions.addonMargin; }}
                                        type="number"
                                        label="Addon Margin"
                                        placeholder="Space between the addons"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonTextPadding ?? 0, (v) => styling.addonTextPadding = v}
                                        bind:expression={() => entity.varExpressions?.addonTextPadding ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonTextPadding = v; else delete entity.varExpressions.addonTextPadding; }}
                                        type="number"
                                        label="Addon Text Padding"
                                        placeholder="Space between the text in the addons and its border"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderIsOn ?? false, (v) => styling.addonBorderIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderIsOn = v; else delete entity.varExpressions.addonBorderIsOn; }}
                                        type="checkbox"
                                        label="Enable Border"
                                    />
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Border Style and Width</div>
                                    <VarField
                                        bind:value={styling.addonBorderStyle}
                                        bind:expression={() => entity.varExpressions?.addonBorderStyle ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderStyle = v; else delete entity.varExpressions.addonBorderStyle; }}
                                        type="select"
                                        label="Addon Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderWidth ?? 0, (v) => styling.addonBorderWidth = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderWidth = v; else delete entity.varExpressions.addonBorderWidth; }}
                                        type="number"
                                        label="Addon Border Width"
                                        placeholder="Border Width"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonDropShadowIsOn ?? false, (v) => styling.addonDropShadowIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowIsOn = v; else delete entity.varExpressions.addonDropShadowIsOn; }}
                                        type="checkbox"
                                        label="Enable Shadow"
                                    />
                                    {#if styling.addonDropShadowIsOn}
                                        <VarField
                                            bind:value={() => styling.addonUseBoxShadowIsOn ?? false, (v) => styling.addonUseBoxShadowIsOn = v}
                                            bind:expression={() => entity.varExpressions?.addonUseBoxShadowIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonUseBoxShadowIsOn = v; else delete entity.varExpressions.addonUseBoxShadowIsOn; }}
                                            type="checkbox"
                                            label="Drop Shadow or Box Shadow?"
                                        />
                                    {/if}
                                </div>
                                <div class="col-lg-4 col-12 gy-2">
                                    <div class="col-12 px-3">Rounded corners on the addon</div>
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusTopLeft ?? 0, (v) => styling.addonBorderRadiusTopLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusTopLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusTopLeft = v; else delete entity.varExpressions.addonBorderRadiusTopLeft; }}
                                        type="number"
                                        label="Border Radius Top Left"
                                        placeholder="Border-radius Top"
                                    />
                                    <VarField
                                        bind:value={() => styling.addonBorderRadiusBottomLeft ?? 0, (v) => styling.addonBorderRadiusBottomLeft = v}
                                        bind:expression={() => entity.varExpressions?.addonBorderRadiusBottomLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderRadiusBottomLeft = v; else delete entity.varExpressions.addonBorderRadiusBottomLeft; }}
                                        type="number"
                                        label="Border Radius Bottom Left"
                                        placeholder="Border-radius Bottom"
                                    />
                                    <div class="col-12 px-3">Shadow that the addon makes</div>
                                    <VarField
                                        bind:value={() => styling.addonDropShadowH ?? 0, (v) => styling.addonDropShadowH = v}
                                        bind:expression={() => entity.varExpressions?.addonDropShadowH ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowH = v; else delete entity.varExpressions.addonDropShadowH; }}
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
                                <div class:disabled={!styling.addonBorderIsOn}>
                                    <ColorVarField bind:value={() => styling.addonBorderColor ?? '#000000', (e) => styling.addonBorderColor = e} bind:expression={() => entity.varExpressions?.addonBorderColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderColor = v; else delete entity.varExpressions.addonBorderColor; }} />
                                </div>
                            </div>
                            <div class="col-lg-4 col-12 gy-2 text-center">
                                <div class="col-12 px-3">Color of the addpm shadow</div>
                                <div class:disabled={!styling.addonDropShadowIsOn}>
                                    <ColorVarField bind:value={() => styling.addonDropShadowColor ?? '#000000', (e) => styling.addonDropShadowColor = e} bind:expression={() => entity.varExpressions?.addonDropShadowColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonDropShadowColor = v; else delete entity.varExpressions.addonDropShadowColor; }} />
                                </div>
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <VarField
                                    bind:value={() => styling.titlePaddingIsOn ?? false, (v) => styling.titlePaddingIsOn = v}
                                    bind:expression={() => entity.varExpressions?.titlePaddingIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.titlePaddingIsOn = v; else delete entity.varExpressions.titlePaddingIsOn; }}
                                    type="checkbox"
                                    label="Apply padding to the Addon Title"
                                />
                                <VarField
                                    bind:value={() => styling.addonGradientIsOn ?? false, (v) => styling.addonGradientIsOn = v}
                                    bind:expression={() => entity.varExpressions?.addonGradientIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonGradientIsOn = v; else delete entity.varExpressions.addonGradientIsOn; }}
                                    type="checkbox"
                                    label="Enable Gradient"
                                />
                                {#if styling.addonGradientIsOn}
                                    <Textfield bind:value={() => styling.addonGradient ?? '', (e) => styling.addonGradient = e} label="Gradient when Not Selected" variant="filled" input$placeholder="to left, blue, red" />
                                    <Textfield bind:value={() => styling.addonGradientOnSelect ?? '', (e) => styling.addonGradientOnSelect = e} label="Gradient when Selected" variant="filled" input$placeholder="to left, blue, red" />
                                    <Textfield bind:value={() => styling.addonGradientOnReq ?? '', (e) => styling.addonGradientOnReq = e} label="Gradient when Missing Requirement" variant="filled" input$placeholder="to left, blue, red" />
                                    <div class="col-12">You might need to leave for the main menu if things stop updating, using something like (green, green) works. <a href="https://www.w3schools.com/css/css3_gradients.asp">https://www.w3schools.com/css/css3_gradients.asp</a></div>
                                {/if}
                                <VarField
                                    bind:value={() => styling.useAddonBackgroundImage ?? false, (v) => styling.useAddonBackgroundImage = v}
                                    bind:expression={() => entity.varExpressions?.useAddonBackgroundImage ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.useAddonBackgroundImage = v; else delete entity.varExpressions.useAddonBackgroundImage; }}
                                    type="checkbox"
                                    label="Use a Background Image?"
                                />
                                {#if styling.useAddonBackgroundImage}
                                    <VarField
                                        bind:value={() => styling.isAddonBackgroundRepeat ?? false, (v) => styling.isAddonBackgroundRepeat = v}
                                        bind:expression={() => entity.varExpressions?.isAddonBackgroundRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.isAddonBackgroundRepeat = v; else delete entity.varExpressions.isAddonBackgroundRepeat; }}
                                        type="checkbox"
                                        label="Does it repeat?"
                                    />
                                    <VarField
                                        bind:value={() => styling.isAddonBackgroundFitIn ?? false, (v) => styling.isAddonBackgroundFitIn = v}
                                        bind:expression={() => entity.varExpressions?.isAddonBackgroundFitIn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.isAddonBackgroundFitIn = v; else delete entity.varExpressions.isAddonBackgroundFitIn; }}
                                        type="checkbox"
                                        label="Does it fit in?"
                                    />
                                    <div>
                                        {#if styling.addonBackgroundImage}
                                            <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBackgroundImage'}} class="btn--image-background">
                                                <img src={styling.addonBackgroundImage} alt="Addon Background" loading="lazy" class="btn--image" style="max-height: 80px;" />
                                            </button>
                                        {/if}
                                        <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBackgroundImage'}} variant="raised">
                                            <Label>Change Image</Label>
                                        </Button>
                                    </div>
                                {:else}
                                    <VarField
                                        bind:value={() => styling.addonBgColorIsOn ?? false, (v) => styling.addonBgColorIsOn = v}
                                        bind:expression={() => entity.varExpressions?.addonBgColorIsOn ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBgColorIsOn = v; else delete entity.varExpressions.addonBgColorIsOn; }}
                                        type="checkbox"
                                        label="Use addon background color?"
                                    />
                                    <div class:disabled={!styling.addonBgColorIsOn}>
                                        <ColorVarField bind:value={() => styling.addonBgColor ?? '#000000', (e) => styling.addonBgColor = e} bind:expression={() => entity.varExpressions?.addonBgColor ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBgColor = v; else delete entity.varExpressions.addonBgColor; }} />
                                    </div>
                                {/if}
                                <NineSliceBackgroundFields {styling} owner={entity} prefix="addonBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12 text-center">Border Image</div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 text-center px-5">
                                    {#if styling.addonBorderImage}
                                        <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'addonBorderImage'}} class="btn--image-background">
                                            <img src={styling.addonBorderImage} alt="Addon Border" loading="lazy" class="btn--image" style="max-height: 140px;" />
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
                                            bind:expression={() => entity.varExpressions?.addonBorderImageRepeat ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageRepeat = v; else delete entity.varExpressions.addonBorderImageRepeat; }}
                                            type="select"
                                            label="Border Image Repeat"
                                            options={borderImageRepeat.map(s => ({ value: s, label: s }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageWidth ?? 0, (v) => styling.addonBorderImageWidth = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageWidth ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageWidth = v; else delete entity.varExpressions.addonBorderImageWidth; }}
                                            type="number"
                                            label="Image Border Width"
                                            placeholder="Border Width"
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceTop ?? 0, (v) => styling.addonBorderImageSliceTop = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceTop ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceTop = v; else delete entity.varExpressions.addonBorderImageSliceTop; }}
                                            type="number"
                                            label="Border Image Slice Top"
                                            placeholder="Slice Top"
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceBottom ?? 0, (v) => styling.addonBorderImageSliceBottom = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceBottom ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceBottom = v; else delete entity.varExpressions.addonBorderImageSliceBottom; }}
                                            type="number"
                                            label="Border Image Slice Bottom"
                                            placeholder="Slice Bottom"
                                        />
                                    </div>
                                    <div class="col-lg-4 col-12 gy-2">
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceLeft ?? 0, (v) => styling.addonBorderImageSliceLeft = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceLeft ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceLeft = v; else delete entity.varExpressions.addonBorderImageSliceLeft; }}
                                            type="number"
                                            label="Border Image Slice Left"
                                            placeholder="Slice Left"
                                        />
                                        <VarField
                                            bind:value={() => styling.addonBorderImageSliceRight ?? 0, (v) => styling.addonBorderImageSliceRight = v}
                                            bind:expression={() => entity.varExpressions?.addonBorderImageSliceRight ?? '', (v) => { if (!entity.varExpressions) entity.varExpressions = {}; if (v) entity.varExpressions.addonBorderImageSliceRight = v; else delete entity.varExpressions.addonBorderImageSliceRight; }}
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
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { app, addonStyling } from '$lib/store/store.svelte';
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
    let isDisabled = $derived(typeof data === 'undefined' ? !styling.useAddonDesign : !data.privateAddonIsOn);
    let entity = $derived(typeof data !== 'undefined' ? data : app);
</script>

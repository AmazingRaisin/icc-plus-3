<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        <span class="title--text">Point Bar</span>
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
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Text Formatting
                            </summary>
                            <div class="design-section-body">
                                <div class="design-grid">
                                    <div class="design-grid__section">
                                        <div class="col-12 px-3">Style of text inside the point-bar</div>
                                        <VarField
                                            bind:value={() => styling.barTextPadding ?? 0, (v) => styling.barTextPadding = v}
                                            bind:expression={() => app.varExpressions?.barTextPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextPadding = v; else delete app.varExpressions.barTextPadding; }}
                                            type="number"
                                            label="Bar Text Padding"
                                            placeholder="Bar Text Padding"
                                        />
                                        <VarField
                                            bind:value={() => styling.barTextMargin ?? 0, (v) => styling.barTextMargin = v}
                                            bind:expression={() => app.varExpressions?.barTextMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextMargin = v; else delete app.varExpressions.barTextMargin; }}
                                            type="number"
                                            label="Bar Text Margin"
                                            placeholder="Bar Text Margin"
                                        />
                                        <VarField
                                            bind:value={() => styling.barTextSize ?? 0, (v) => styling.barTextSize = v}
                                            bind:expression={() => app.varExpressions?.barTextSize ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextSize = v; else delete app.varExpressions.barTextSize; }}
                                            type="number"
                                            label="Bar Text Size"
                                            placeholder="Bar Text Size"
                                        />
                                        <VarField
                                            bind:value={() => styling.customBarTextFont ?? false, (v) => styling.customBarTextFont = v}
                                            bind:expression={() => app.varExpressions?.customBarTextFont ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.customBarTextFont = v; else delete app.varExpressions.customBarTextFont; }}
                                            type="checkbox"
                                            label="Use Local Custom Font?"
                                        />
                                        {#if styling.customBarTextFont}
                                            <Textfield class="mb-4" bind:value={() => styling.barTextFont ?? '', (e) => styling.barTextFont = e} label="Text Font" variant="filled" />
                                        {:else}
                                            <VarField
                                                bind:value={styling.barTextFont}
                                                bind:expression={() => app.varExpressions?.barTextFont ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextFont = v; else delete app.varExpressions.barTextFont; }}
                                                type="select"
                                                label="Bar Text Font"
                                                options={textFonts.map(f => ({ value: f, label: f }))}
                                            />
                                        {/if}
                                    </div>
                                    <div class="design-grid__section">
                                        <VarField
                                            bind:value={() => styling.barTextAdvancedStylingIsOn ?? false, (v) => styling.barTextAdvancedStylingIsOn = v}
                                            bind:expression={() => app.varExpressions?.barTextAdvancedStylingIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextAdvancedStylingIsOn = v; else delete app.varExpressions.barTextAdvancedStylingIsOn; }}
                                            type="checkbox"
                                            label="Advanced Text Styling?"
                                        />
                                        {#if styling.barTextAdvancedStylingIsOn}
                                            <VarField
                                                bind:value={() => styling.barTextOutlineIsOn ?? false, (v) => styling.barTextOutlineIsOn = v}
                                                bind:expression={() => app.varExpressions?.barTextOutlineIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextOutlineIsOn = v; else delete app.varExpressions.barTextOutlineIsOn; }}
                                                type="checkbox"
                                                label="Text Outline?"
                                            />
                                            {#if styling.barTextOutlineIsOn}
                                                <VarField
                                                    bind:value={() => styling.barTextOutlineWidth ?? 1, (v) => styling.barTextOutlineWidth = v}
                                                    bind:expression={() => app.varExpressions?.barTextOutlineWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextOutlineWidth = v; else delete app.varExpressions.barTextOutlineWidth; }}
                                                    type="number"
                                                    label="Text Outline Size (px)"
                                                />
                                                <div class="col-12 px-3">Text Outline Color</div>
                                                <ColorVarField bind:value={() => styling.barTextOutlineColor ?? '#000000FF', (e) => styling.barTextOutlineColor = e} bind:expression={() => app.varExpressions?.barTextOutlineColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextOutlineColor = v; else delete app.varExpressions.barTextOutlineColor; }} />
                                            {/if}
                                            <VarField
                                                bind:value={() => styling.barTextShadowIsOn ?? false, (v) => styling.barTextShadowIsOn = v}
                                                bind:expression={() => app.varExpressions?.barTextShadowIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextShadowIsOn = v; else delete app.varExpressions.barTextShadowIsOn; }}
                                                type="checkbox"
                                                label="Text Shadow?"
                                            />
                                            {#if styling.barTextShadowIsOn}
                                                <VarField
                                                    bind:value={() => styling.barTextShadowX ?? 1, (v) => styling.barTextShadowX = v}
                                                    bind:expression={() => app.varExpressions?.barTextShadowX ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextShadowX = v; else delete app.varExpressions.barTextShadowX; }}
                                                    type="number"
                                                    label="Text Shadow X (px)"
                                                />
                                                <VarField
                                                    bind:value={() => styling.barTextShadowY ?? 1, (v) => styling.barTextShadowY = v}
                                                    bind:expression={() => app.varExpressions?.barTextShadowY ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextShadowY = v; else delete app.varExpressions.barTextShadowY; }}
                                                    type="number"
                                                    label="Text Shadow Y (px)"
                                                />
                                                <VarField
                                                    bind:value={() => styling.barTextShadowBlur ?? 2, (v) => styling.barTextShadowBlur = v}
                                                    bind:expression={() => app.varExpressions?.barTextShadowBlur ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextShadowBlur = v; else delete app.varExpressions.barTextShadowBlur; }}
                                                    type="number"
                                                    label="Text Shadow Blur (px)"
                                                />
                                                <div class="col-12 px-3">Text Shadow Color</div>
                                                <ColorVarField bind:value={() => styling.barTextShadowColor ?? '#00000080', (e) => styling.barTextShadowColor = e} bind:expression={() => app.varExpressions?.barTextShadowColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextShadowColor = v; else delete app.varExpressions.barTextShadowColor; }} />
                                            {/if}
                                        {/if}
                                    </div>
                                    <div class="design-grid__section">
                                        <div class="design-grid design-grid--nested">
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Bar Text Color</div>
                                                <ColorVarField bind:value={() => styling.barTextColor ?? '#000000', (e) => styling.barTextColor = e} bind:expression={() => app.varExpressions?.barTextColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextColor = v; else delete app.varExpressions.barTextColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Bar Points Color Positive</div>
                                                <ColorVarField bind:value={() => styling.barPointPos ?? '#000000', (e) => styling.barPointPos = e} bind:expression={() => app.varExpressions?.barPointPos ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointPos = v; else delete app.varExpressions.barPointPos; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Bar Points Color Negative</div>
                                                <ColorVarField bind:value={() => styling.barPointNeg ?? '#000000', (e) => styling.barPointNeg = e} bind:expression={() => app.varExpressions?.barPointNeg ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointNeg = v; else delete app.varExpressions.barPointNeg; }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </details>
                    </div>
                    <div class="col-12 pb-3">
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Background Formatting
                            </summary>
                            <div class="design-section-body">
                                <div class="design-grid">
                                    <div class="design-grid__section">
                                        <div class="design-grid design-grid--nested">
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Bar Background Color</div>
                                                <ColorVarField bind:value={() => styling.barBackgroundColor ?? '#000000', (e) => styling.barBackgroundColor = e} bind:expression={() => app.varExpressions?.barBackgroundColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBackgroundColor = v; else delete app.varExpressions.barBackgroundColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Bar Icon Color</div>
                                                <ColorVarField bind:value={() => styling.barIconColor ?? '#000000', (e) => styling.barIconColor = e} bind:expression={() => app.varExpressions?.barIconColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barIconColor = v; else delete app.varExpressions.barIconColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Point Container Background</div>
                                                <ColorVarField bind:value={() => styling.barPointContainerBgColor ?? '#00000000', (e) => styling.barPointContainerBgColor = e} bind:expression={() => app.varExpressions?.barPointContainerBgColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBgColor = v; else delete app.varExpressions.barPointContainerBgColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Point Container Border Color</div>
                                                <ColorVarField bind:value={() => styling.barPointContainerBorderColor ?? '#00000000', (e) => styling.barPointContainerBorderColor = e} bind:expression={() => app.varExpressions?.barPointContainerBorderColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderColor = v; else delete app.varExpressions.barPointContainerBorderColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Item Background Color</div>
                                                <ColorVarField bind:value={() => styling.barItemBgColor ?? '#00000000', (e) => styling.barItemBgColor = e} bind:expression={() => app.varExpressions?.barItemBgColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBgColor = v; else delete app.varExpressions.barItemBgColor; }} />
                                            </div>
                                            <div class="design-grid__section text-center">
                                                <div class="col-12 px-3">Item Border Color</div>
                                                <ColorVarField bind:value={() => styling.barItemBorderColor ?? '#00000000', (e) => styling.barItemBorderColor = e} bind:expression={() => app.varExpressions?.barItemBorderColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderColor = v; else delete app.varExpressions.barItemBorderColor; }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="design-grid__section">
                                        <div class="mb-4">
                                            <div class="col-12 px-3"><strong>Enhanced Point Bar Styling</strong></div>
                                            <div class="col-12 px-3">Bar Background Image</div>
                                            {#if styling.barBackgroundImage}
                                                <img src={styling.barBackgroundImage} alt="" style="max-height: 60px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                            {/if}
                                            <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barBackgroundImage'; }} variant="raised">
                                                <Label>{styling.barBackgroundImage ? 'Change' : 'Select'} Background Image</Label>
                                            </Button>
                                            {#if styling.barBackgroundImage}
                                                <Button onclickcapture={() => styling.barBackgroundImage = ''} variant="outlined" class="ml-2">
                                                    <Label>Remove</Label>
                                                </Button>
                                                <VarField
                                                    bind:value={() => styling.isBarBgRepeat ?? false, (v) => { styling.isBarBgRepeat = v; if (v) styling.isBarBgFitIn = false; }}
                                                    bind:expression={() => app.varExpressions?.isBarBgRepeat ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.isBarBgRepeat = v; else delete app.varExpressions.isBarBgRepeat; }}
                                                    type="checkbox"
                                                    label="Does it repeat?"
                                                />
                                                {#if styling.isBarBgRepeat}
                                                    <VarField
                                                        bind:value={() => styling.barBgTileSize ?? 0, (v) => styling.barBgTileSize = v}
                                                        bind:expression={() => app.varExpressions?.barBgTileSize ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileSize = v; else delete app.varExpressions.barBgTileSize; }}
                                                        type="number"
                                                        label="Tile Size (px)"
                                                        placeholder="0 = auto"
                                                    />
                                                    <VarField
                                                        bind:value={() => styling.barBgTileShiftX ?? 0, (v) => styling.barBgTileShiftX = v}
                                                        bind:expression={() => app.varExpressions?.barBgTileShiftX ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileShiftX = v; else delete app.varExpressions.barBgTileShiftX; }}
                                                        type="number"
                                                        label="Tile Shift X (px)"
                                                    />
                                                    <VarField
                                                        bind:value={() => styling.barBgTileShiftY ?? 0, (v) => styling.barBgTileShiftY = v}
                                                        bind:expression={() => app.varExpressions?.barBgTileShiftY ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileShiftY = v; else delete app.varExpressions.barBgTileShiftY; }}
                                                        type="number"
                                                        label="Tile Shift Y (px)"
                                                    />
                                                    <VarField
                                                        bind:value={() => styling.barBgTileScale ?? false, (v) => styling.barBgTileScale = v}
                                                        bind:expression={() => app.varExpressions?.barBgTileScale ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileScale = v; else delete app.varExpressions.barBgTileScale; }}
                                                        type="checkbox"
                                                        label="Scale tiles with viewport"
                                                    />
                                                {/if}
                                                <VarField
                                                    bind:value={() => styling.isBarBgFitIn ?? false, (v) => { styling.isBarBgFitIn = v; if (v) styling.isBarBgRepeat = false; }}
                                                    bind:expression={() => app.varExpressions?.isBarBgFitIn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.isBarBgFitIn = v; else delete app.varExpressions.isBarBgFitIn; }}
                                                    type="checkbox"
                                                    label="Does it fit in?"
                                                />
                                            {/if}
                                            <NineSliceBackgroundFields {styling} owner={app} prefix="barBg" openImageUpload={(key) => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = key; }} />
                                        </div>
                                        <div class="mb-4">
                                            <div class="col-12 px-3"><strong>Point Item Box</strong></div>
                                            <div class="col-12 px-3">Item Background Image</div>
                                            {#if styling.barItemBgImage}
                                                <img src={styling.barItemBgImage} alt="" style="max-height: 60px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                            {/if}
                                            <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barItemBgImage'; }} variant="raised">
                                                <Label>{styling.barItemBgImage ? 'Change' : 'Select'} Item Bg Image</Label>
                                            </Button>
                                            {#if styling.barItemBgImage}
                                                <Button onclickcapture={() => styling.barItemBgImage = ''} variant="outlined" class="ml-2">
                                                    <Label>Remove</Label>
                                                </Button>
                                            {/if}
                                            <NineSliceBackgroundFields {styling} owner={app} prefix="barItemBg" openImageUpload={(key) => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = key; }} />
                                        </div>
                                    </div>
                                    <div class="design-grid__section">
                                        <div class="mb-4">
                                            <div class="col-12 px-3"><strong>Default Point Value Icon (Fallback)</strong></div>
                                            <div class="col-12 px-3 pb-1">Used when a point type does not have its own point-bar icon settings.</div>
                                            {#if styling.barPointIconImage}
                                                <img src={styling.barPointIconImage} alt="" style="max-height: 40px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                            {/if}
                                            <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barPointIconImage'; }} variant="raised">
                                                <Label>{styling.barPointIconImage ? 'Change' : 'Select'} Default Icon Image</Label>
                                            </Button>
                                            {#if styling.barPointIconImage}
                                                <Button onclickcapture={() => styling.barPointIconImage = ''} variant="outlined" class="ml-2">
                                                    <Label>Remove</Label>
                                                </Button>
                                            {/if}
                                        </div>
                                        <VarField
                                            bind:value={styling.barPointIconPosition}
                                            bind:expression={() => app.varExpressions?.barPointIconPosition ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconPosition = v; else delete app.varExpressions.barPointIconPosition; }}
                                            type="select"
                                            label="Icon Position"
                                            options={[{ value: 'before', label: 'Before Text' }, { value: 'after', label: 'After Text' }]}
                                        />
                                        <VarField
                                            bind:value={() => styling.barPointIconWidth ?? 16, (v) => styling.barPointIconWidth = v}
                                            bind:expression={() => app.varExpressions?.barPointIconWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconWidth = v; else delete app.varExpressions.barPointIconWidth; }}
                                            type="number"
                                            label="Icon Width"
                                            placeholder="Point Icon Width"
                                        />
                                        <VarField
                                            bind:value={() => styling.barPointIconHeight ?? 16, (v) => styling.barPointIconHeight = v}
                                            bind:expression={() => app.varExpressions?.barPointIconHeight ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconHeight = v; else delete app.varExpressions.barPointIconHeight; }}
                                            type="number"
                                            label="Icon Height"
                                            placeholder="Point Icon Height"
                                        />
                                        <VarField
                                            bind:value={() => styling.barPointIconInPointBoxIsOn ?? false, (v) => styling.barPointIconInPointBoxIsOn = v}
                                            bind:expression={() => app.varExpressions?.barPointIconInPointBoxIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconInPointBoxIsOn = v; else delete app.varExpressions.barPointIconInPointBoxIsOn; }}
                                            type="checkbox"
                                            label="Include Point Value Icon In Point Box Width?"
                                        />
                                        <div class="mb-4 mt-2">
                                            <div class="col-12 px-3"><strong>Per-Point Value Icon Settings</strong></div>
                                            {#if app.pointTypes.length === 0}
                                                <div class="col-12 px-3 pt-2">No point types exist yet.</div>
                                            {:else}
                                                <div class="col-12 px-3 pt-2">
                                                    <Select bind:value={pointBarIconPointId} label="Point Type" variant="filled" alwaysFloat={true}>
                                                        {#each app.pointTypes as p (p.id)}
                                                            <Option value={p.id}>{p.name || '(Unnamed Point)'} ({p.id})</Option>
                                                        {/each}
                                                    </Select>
                                                </div>
                                                {#if selectedPointBarIcon}
                                                    <div class="col-12 px-3 pt-2">Icon Image for {selectedPointBarIcon.name || selectedPointBarIcon.id}</div>
                                                    {#if selectedPointBarIcon.barPointIconImage}
                                                        <img src={selectedPointBarIcon.barPointIconImage} alt="" style="max-height: 40px; max-width: 100%; display: block; margin: 4px 0;" />
                                                    {/if}
                                                    <Button onclickcapture={() => openPointBarIconImageDialog(selectedPointBarIcon)} variant="raised">
                                                        <Label>{selectedPointBarIcon.barPointIconImage ? 'Change' : 'Set'} Point Icon Image</Label>
                                                    </Button>
                                                    {#if selectedPointBarIcon.barPointIconImage}
                                                        <Button onclickcapture={() => delete selectedPointBarIcon.barPointIconImage} variant="outlined" class="ml-2">
                                                            <Label>Remove</Label>
                                                        </Button>
                                                    {/if}
                                                    <div class="col-12 px-3 pt-1">If empty, the default point icon above is used.</div>
                                                    <div class="col-12 px-3 pt-2">
                                                        <Select bind:value={() => selectedPointBarIcon.barPointIconPosition ?? 'before', (v) => selectedPointBarIcon.barPointIconPosition = v as 'before' | 'after'} label="Point Icon Position" variant="filled" alwaysFloat={true}>
                                                            <Option value="before">Before Text</Option>
                                                            <Option value="after">After Text</Option>
                                                        </Select>
                                                    </div>
                                                    <div class="col-12 px-3 pt-2">
                                                        <Textfield bind:value={() => selectedPointBarIcon.barPointIconWidth ?? 16, (e) => selectedPointBarIcon.barPointIconWidth = e} label="Point Icon Width" type="number" variant="filled" />
                                                    </div>
                                                    <div class="col-12 px-3 pt-2">
                                                        <Textfield bind:value={() => selectedPointBarIcon.barPointIconHeight ?? 16, (e) => selectedPointBarIcon.barPointIconHeight = e} label="Point Icon Height" type="number" variant="filled" />
                                                    </div>
                                                    <div class="col-12 px-3 pt-1">
                                                        <FormField>
                                                            <Checkbox bind:checked={() => selectedPointBarIcon.barPointIconScaleWithViewport ?? false, (v) => selectedPointBarIcon.barPointIconScaleWithViewport = v} />
                                                            {#snippet label()}
                                                                Scale This Point Icon With Viewport?
                                                            {/snippet}
                                                        </FormField>
                                                    </div>
                                                    <div class="col-12 px-3 pt-1">
                                                        Ignored when "View Scale Point Bar Content With Viewport?" is enabled.
                                                    </div>
                                                {/if}
                                            {/if}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </details>
                    </div>
                    <div class="col-12 pb-3">
                        <details>
                            <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                Bar Formatting
                            </summary>
                            <div class="design-section-body">
                                <div class="design-grid">
                                    <div class="design-grid__section">
                                        <VarField
                                            bind:value={() => styling.barContentOffsetIsOn ?? false, (v) => styling.barContentOffsetIsOn = v}
                                            bind:expression={() => app.varExpressions?.barContentOffsetIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barContentOffsetIsOn = v; else delete app.varExpressions.barContentOffsetIsOn; }}
                                            type="checkbox"
                                            label="Move Point Bar Content Up / Down?"
                                        />
                                        {#if styling.barContentOffsetIsOn}
                                            <VarField
                                                bind:value={() => styling.barContentOffsetY ?? 0, (v) => styling.barContentOffsetY = v}
                                                bind:expression={() => app.varExpressions?.barContentOffsetY ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barContentOffsetY = v; else delete app.varExpressions.barContentOffsetY; }}
                                                type="number"
                                                label="Point Bar Content Shift Y (px)"
                                                placeholder="Negative = up, Positive = down"
                                            />
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.barBgOffsetIsOn ?? false, (v) => styling.barBgOffsetIsOn = v}
                                            bind:expression={() => app.varExpressions?.barBgOffsetIsOn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgOffsetIsOn = v; else delete app.varExpressions.barBgOffsetIsOn; }}
                                            type="checkbox"
                                            label="Move Point Bar Background Up / Down?"
                                        />
                                        {#if styling.barBgOffsetIsOn}
                                            <VarField
                                                bind:value={() => styling.barBgOffsetY ?? 0, (v) => styling.barBgOffsetY = v}
                                                bind:expression={() => app.varExpressions?.barBgOffsetY ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgOffsetY = v; else delete app.varExpressions.barBgOffsetY; }}
                                                type="number"
                                                label="Point Bar Background Shift Y (px)"
                                                placeholder="Negative = up, Positive = down"
                                            />
                                        {/if}
                                        <VarField
                                            bind:value={() => styling.barHeight ?? 56, (v) => styling.barHeight = v}
                                            bind:expression={() => app.varExpressions?.barHeight ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barHeight = v; else delete app.varExpressions.barHeight; }}
                                            type="number"
                                            label="Point Bar Height (px)"
                                            placeholder="Point Bar Height"
                                        />
                                        <VarField
                                            bind:value={() => styling.barScaleWithViewport ?? false, (v) => styling.barScaleWithViewport = v}
                                            bind:expression={() => app.varExpressions?.barScaleWithViewport ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barScaleWithViewport = v; else delete app.varExpressions.barScaleWithViewport; }}
                                            type="checkbox"
                                            label="Scale Point Bar Height / Shift With Viewport?"
                                        />
                                        {#if styling.barScaleWithViewport}
                                            <VarField
                                                bind:value={() => styling.barContentScaleWithViewport ?? false, (v) => styling.barContentScaleWithViewport = v}
                                                bind:expression={() => app.varExpressions?.barContentScaleWithViewport ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barContentScaleWithViewport = v; else delete app.varExpressions.barContentScaleWithViewport; }}
                                                type="checkbox"
                                                label="Scale Point Bar Content Position With Viewport?"
                                            />
                                            <VarField
                                                bind:value={() => styling.barContentViewScaleWithViewport ?? false, (v) => styling.barContentViewScaleWithViewport = v}
                                                bind:expression={() => app.varExpressions?.barContentViewScaleWithViewport ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barContentViewScaleWithViewport = v; else delete app.varExpressions.barContentViewScaleWithViewport; }}
                                                type="checkbox"
                                                label="View Scale Point Bar Content With Viewport?"
                                            />
                                            {#if styling.barContentViewScaleWithViewport}
                                                <VarField
                                                    bind:value={() => styling.barContentViewScaleMultiplier ?? 1, (v) => styling.barContentViewScaleMultiplier = v}
                                                    bind:expression={() => app.varExpressions?.barContentViewScaleMultiplier ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barContentViewScaleMultiplier = v; else delete app.varExpressions.barContentViewScaleMultiplier; }}
                                                    type="number"
                                                    label="Content View Scale Multiplier"
                                                    placeholder="1 = normal"
                                                />
                                            {/if}
                                        {/if}
                                        <VarField
                                            bind:value={styling.barPointBoxJustify}
                                            bind:expression={() => app.varExpressions?.barPointBoxJustify ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointBoxJustify = v; else delete app.varExpressions.barPointBoxJustify; }}
                                            type="select"
                                            label="Point Box Spacing Distribution"
                                            options={[
                                                { value: 'space-around', label: 'Space Around' },
                                                { value: 'space-evenly', label: 'Space Evenly' },
                                                { value: 'space-between', label: 'Space Between' },
                                                { value: 'center', label: 'Center' },
                                                { value: 'start', label: 'Start' },
                                                { value: 'end', label: 'End' }
                                            ]}
                                        />
                                        <VarField
                                            bind:value={() => styling.barPadding ?? 0, (v) => styling.barPadding = v}
                                            bind:expression={() => app.varExpressions?.barPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPadding = v; else delete app.varExpressions.barPadding; }}
                                            type="number"
                                            label="Bar Padding"
                                            placeholder="Bar Padding"
                                        />
                                        <VarField
                                            bind:value={() => styling.barMargin ?? 0, (v) => styling.barMargin = v}
                                            bind:expression={() => app.varExpressions?.barMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barMargin = v; else delete app.varExpressions.barMargin; }}
                                            type="number"
                                            label="Bar Margin"
                                            placeholder="Bar Margin"
                                        />
                                    </div>
                                    <div class="design-grid__section">
                                        <VarField
                                            bind:value={() => styling.barPointContainerBorderWidth ?? 0, (v) => styling.barPointContainerBorderWidth = v}
                                            bind:expression={() => app.varExpressions?.barPointContainerBorderWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderWidth = v; else delete app.varExpressions.barPointContainerBorderWidth; }}
                                            type="number"
                                            label="Container Border Width"
                                            placeholder="Container Border Width"
                                        />
                                        <VarField
                                            bind:value={() => styling.barPointContainerPadding ?? 0, (v) => styling.barPointContainerPadding = v}
                                            bind:expression={() => app.varExpressions?.barPointContainerPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerPadding = v; else delete app.varExpressions.barPointContainerPadding; }}
                                            type="number"
                                            label="Container Padding"
                                            placeholder="Container Padding"
                                        />
                                        <VarField
                                            bind:value={() => styling.barPointContainerBorderRadius ?? 0, (v) => styling.barPointContainerBorderRadius = v}
                                            bind:expression={() => app.varExpressions?.barPointContainerBorderRadius ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderRadius = v; else delete app.varExpressions.barPointContainerBorderRadius; }}
                                            type="number"
                                            label="Container Border Radius"
                                            placeholder="Container Border Radius"
                                        />
                                        <VarField
                                            bind:value={styling.barItemBorderStyle}
                                            bind:expression={() => app.varExpressions?.barItemBorderStyle ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderStyle = v; else delete app.varExpressions.barItemBorderStyle; }}
                                            type="select"
                                            label="Border Style"
                                            options={borderStyles.map(s => ({ value: s, label: s }))}
                                        />
                                        <VarField
                                            bind:value={() => styling.barItemBorderWidth ?? 0, (v) => styling.barItemBorderWidth = v}
                                            bind:expression={() => app.varExpressions?.barItemBorderWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderWidth = v; else delete app.varExpressions.barItemBorderWidth; }}
                                            type="number"
                                            label="Item Border Width"
                                            placeholder="Item Border Width"
                                        />
                                        <VarField
                                            bind:value={() => styling.barItemBorderRadius ?? 0, (v) => styling.barItemBorderRadius = v}
                                            bind:expression={() => app.varExpressions?.barItemBorderRadius ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderRadius = v; else delete app.varExpressions.barItemBorderRadius; }}
                                            type="number"
                                            label="Item Border Radius"
                                            placeholder="Item Border Radius"
                                        />
                                    </div>
                                    <div class="design-grid__section">
                                        <VarField
                                            bind:value={() => styling.barItemPadding ?? 0, (v) => styling.barItemPadding = v}
                                            bind:expression={() => app.varExpressions?.barItemPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemPadding = v; else delete app.varExpressions.barItemPadding; }}
                                            type="number"
                                            label="Item Padding"
                                            placeholder="Item Padding"
                                        />
                                        <VarField
                                            bind:value={() => styling.barItemMargin ?? 0, (v) => styling.barItemMargin = v}
                                            bind:expression={() => app.varExpressions?.barItemMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemMargin = v; else delete app.varExpressions.barItemMargin; }}
                                            type="number"
                                            label="Item Margin"
                                            placeholder="Item Margin"
                                        />
                                        <VarField
                                            bind:value={() => styling.barItemMinWidth ?? 0, (v) => styling.barItemMinWidth = v}
                                            bind:expression={() => app.varExpressions?.barItemMinWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemMinWidth = v; else delete app.varExpressions.barItemMinWidth; }}
                                            type="number"
                                            label="Item Min Width"
                                            placeholder="Item Min Width"
                                        />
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
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import NineSliceBackgroundFields from './NineSliceBackgroundFields.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import Select, { Option } from '$lib/custom/select';
    import VarField from '$lib/store/VarField.svelte';
    import { app, textFonts, imgDialog } from '$lib/store/store.svelte';
    import type { PointType, Styling } from '$lib/store/types';

    let { open, onclose }: { open: boolean; onclose: () => void; } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let styling = $state<Styling>(app.styling);
    let pointBarIconPointId = $state('');
    let selectedPointBarIcon = $derived.by(() => app.pointTypes.find((p) => p.id === pointBarIconPointId));

    function openPointBarIconImageDialog(point: PointType) {
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = point as any;
        imgDialog.imgProp = 'barPointIconImage';
    }

    $effect(() => {
        if (!open) return;
        if (!app.pointTypes || app.pointTypes.length === 0) {
            pointBarIconPointId = '';
            return;
        }
        if (!pointBarIconPointId || !app.pointTypes.some((p) => p.id === pointBarIconPointId)) {
            pointBarIconPointId = app.pointTypes[0].id;
        }
    });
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

    .design-grid--nested {
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
    }

    .design-grid__section img {
        max-width: 100%;
        height: auto;
        object-fit: contain;
    }

    @media (max-width: 991.98px) {
        .design-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .design-grid--nested {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        }
    }
</style>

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
                <Checkbox
                    bind:checked={() => !!(data as any)?.[privateToggleKey], (e) => (data as any)[privateToggleKey] = e}
                    onchange={() => togglePrivateStyling(!!(data as any)?.[privateToggleKey])}
                />
                {#snippet label()}
                    <span class="title--text">{sectionLabel}</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">{sectionLabel}</span>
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
                    <div class="row">
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class:transparent={typeof data === 'undefined' && !isForeground}>
                                <VarField
                                    bind:value={() => styling.bgColorIsOn ?? false, (v) => styling.bgColorIsOn = v}
                                    bind:expression={() => expressionOwner.varExpressions?.bgColorIsOn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.bgColorIsOn = v; else delete expressionOwner.varExpressions.bgColorIsOn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="checkbox"
                                    label={isForeground ? 'Color of the foreground' : 'Color of the background'}
                                />
                            </div>
                            <div class:disabled={typeof data !== 'undefined' && !showExprSubOptions('bgColorIsOn')}>
                                <ColorVarField bind:value={() => styling.backgroundColor ?? '#000000', (e) => { styling.backgroundColor = e; if (isForeground && typeof data === 'undefined') styling.bgColorIsOn = true; }} bind:expression={() => expressionOwner.varExpressions?.backgroundColor ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.backgroundColor = v; else delete expressionOwner.varExpressions.backgroundColor; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isBackgroundRepeat ?? false, (v) => { styling.isBackgroundRepeat = v; if (v) { styling.isBackgroundFitIn = false; } }}
                                bind:expression={() => expressionOwner.varExpressions?.isBackgroundRepeat ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isBackgroundRepeat = v; else delete expressionOwner.varExpressions.isBackgroundRepeat; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if showExprSubOptions('isBackgroundRepeat')}
                                <VarField
                                    bind:value={() => styling.bgTileSize ?? 0, (v) => styling.bgTileSize = v}
                                    bind:expression={() => expressionOwner.varExpressions?.bgTileSize ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.bgTileSize = v; else delete expressionOwner.varExpressions.bgTileSize; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileShiftX ?? 0, (v) => styling.bgTileShiftX = v}
                                    bind:expression={() => expressionOwner.varExpressions?.bgTileShiftX ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.bgTileShiftX = v; else delete expressionOwner.varExpressions.bgTileShiftX; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileShiftY ?? 0, (v) => styling.bgTileShiftY = v}
                                    bind:expression={() => expressionOwner.varExpressions?.bgTileShiftY ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.bgTileShiftY = v; else delete expressionOwner.varExpressions.bgTileShiftY; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileScale ?? false, (v) => styling.bgTileScale = v}
                                    bind:expression={() => expressionOwner.varExpressions?.bgTileScale ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.bgTileScale = v; else delete expressionOwner.varExpressions.bgTileScale; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isBackgroundFitIn ?? false, (v) => { styling.isBackgroundFitIn = v; if (v) { styling.isBackgroundRepeat = false; styling.isBackgroundDynamicFollow = false; } }}
                                bind:expression={() => expressionOwner.varExpressions?.isBackgroundFitIn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isBackgroundFitIn = v; else delete expressionOwner.varExpressions.isBackgroundFitIn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <VarField
                                bind:value={() => styling.isBackgroundDynamicFollow ?? false, (v) => { styling.isBackgroundDynamicFollow = v; if (v) { styling.isBackgroundFitIn = false; } }}
                                bind:expression={() => expressionOwner.varExpressions?.isBackgroundDynamicFollow ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isBackgroundDynamicFollow = v; else delete expressionOwner.varExpressions.isBackgroundDynamicFollow; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Dynamic image follow"
                            />
                            {#if typeof data === 'undefined'}
                                <VarField
                                    bind:value={() => styling.isMobileBackgroundAutoExpand ?? false, (v) => styling.isMobileBackgroundAutoExpand = v}
                                    bind:expression={() => expressionOwner.varExpressions?.isMobileBackgroundAutoExpand ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isMobileBackgroundAutoExpand = v; else delete expressionOwner.varExpressions.isMobileBackgroundAutoExpand; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="checkbox"
                                    label={isForeground ? 'Auto-Expand Mobile Foreground Image' : 'Auto-Expand Mobile Background Image'}
                                />
                                <details>
                                    <summary style="cursor: pointer; font-weight: 600; padding: 6px 12px;">
                                        {isForeground ? 'Mobile Foreground Override' : 'Mobile Background Override'}
                                    </summary>
                                    <div class="design-section-body">
                                        <div class="px-3">
                                            {#if resolveImagePreview('mobileBackgroundImage')}
                                                <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'mobileBackgroundImage'}} class="btn--image-background">
                                                    <img src={resolveImagePreview('mobileBackgroundImage')} alt={isForeground ? 'Mobile Foreground Override' : 'Mobile Background Override'} loading="lazy" class="btn--image" style="max-height: 140px;" />
                                                </button>
                                            {/if}
                                            <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'mobileBackgroundImage'}} variant="raised">
                                                <Label>Change Mobile Override Image</Label>
                                            </Button>
                                        </div>
                                        {#if resolveImagePreview('mobileBackgroundImage')}
                                            <VarField
                                                bind:value={() => styling.isMobileBackgroundOverrideRepeat ?? false, (v) => { styling.isMobileBackgroundOverrideRepeat = v; if (v) styling.isMobileBackgroundOverrideFitIn = false; }}
                                                bind:expression={() => expressionOwner.varExpressions?.isMobileBackgroundOverrideRepeat ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isMobileBackgroundOverrideRepeat = v; else delete expressionOwner.varExpressions.isMobileBackgroundOverrideRepeat; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                type="checkbox"
                                                label="Mobile: Does it repeat?"
                                            />
                                            {#if showExprSubOptions('isMobileBackgroundOverrideRepeat')}
                                                <VarField
                                                    bind:value={() => styling.mobileBgTileSize ?? 0, (v) => styling.mobileBgTileSize = v}
                                                    bind:expression={() => expressionOwner.varExpressions?.mobileBgTileSize ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.mobileBgTileSize = v; else delete expressionOwner.varExpressions.mobileBgTileSize; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                    type="number"
                                                    label="Mobile Tile Size (px)"
                                                    placeholder="0 = auto"
                                                />
                                                <VarField
                                                    bind:value={() => styling.mobileBgTileShiftX ?? 0, (v) => styling.mobileBgTileShiftX = v}
                                                    bind:expression={() => expressionOwner.varExpressions?.mobileBgTileShiftX ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.mobileBgTileShiftX = v; else delete expressionOwner.varExpressions.mobileBgTileShiftX; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                    type="number"
                                                    label="Mobile Tile Shift X (px)"
                                                />
                                                <VarField
                                                    bind:value={() => styling.mobileBgTileShiftY ?? 0, (v) => styling.mobileBgTileShiftY = v}
                                                    bind:expression={() => expressionOwner.varExpressions?.mobileBgTileShiftY ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.mobileBgTileShiftY = v; else delete expressionOwner.varExpressions.mobileBgTileShiftY; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                    type="number"
                                                    label="Mobile Tile Shift Y (px)"
                                                />
                                                <VarField
                                                    bind:value={() => styling.mobileBgTileScale ?? false, (v) => styling.mobileBgTileScale = v}
                                                    bind:expression={() => expressionOwner.varExpressions?.mobileBgTileScale ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.mobileBgTileScale = v; else delete expressionOwner.varExpressions.mobileBgTileScale; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                    type="checkbox"
                                                    label="Mobile: Scale tiles with viewport"
                                                />
                                            {/if}
                                            <VarField
                                                bind:value={() => styling.isMobileBackgroundOverrideFitIn ?? false, (v) => { styling.isMobileBackgroundOverrideFitIn = v; if (v) styling.isMobileBackgroundOverrideRepeat = false; }}
                                                bind:expression={() => expressionOwner.varExpressions?.isMobileBackgroundOverrideFitIn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isMobileBackgroundOverrideFitIn = v; else delete expressionOwner.varExpressions.isMobileBackgroundOverrideFitIn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                type="checkbox"
                                                label="Mobile: Does it fit in?"
                                            />
                                            <VarField
                                                bind:value={() => styling.isMobileBackgroundOverrideAutoExpand ?? false, (v) => styling.isMobileBackgroundOverrideAutoExpand = v}
                                                bind:expression={() => expressionOwner.varExpressions?.isMobileBackgroundOverrideAutoExpand ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isMobileBackgroundOverrideAutoExpand = v; else delete expressionOwner.varExpressions.isMobileBackgroundOverrideAutoExpand; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                                type="checkbox"
                                                label={isForeground ? 'Mobile: Auto-Expand Foreground Image' : 'Mobile: Auto-Expand Background Image'}
                                            />
                                        {:else}
                                            <div class="col-12 px-3 py-1 text-start">
                                                {isForeground
                                                    ? 'If no mobile override image is set, mobile will use the main global foreground image and settings.'
                                                    : 'If no mobile override image is set, mobile will use the main global background image and settings.'}
                                            </div>
                                        {/if}
                                    </div>
                                </details>
                            {/if}
                            <div class="px-5">
                                {#if resolveImagePreview('backgroundImage')}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'backgroundImage'}} class="btn--image-background">
                                        <img src={resolveImagePreview('backgroundImage')} alt="Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'backgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <VignetteFields {styling} expressionOwner={expressionOwner} prefix="bg" label={isForeground ? 'Foreground Image' : 'Background Image'} />
                            <NineSliceBackgroundFields {styling} owner={expressionOwner} prefix="bg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <VarField
                                bind:value={() => styling.rowBgColorIsOn ?? false, (v) => styling.rowBgColorIsOn = v}
                                bind:expression={() => expressionOwner.varExpressions?.rowBgColorIsOn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgColorIsOn = v; else delete expressionOwner.varExpressions.rowBgColorIsOn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label={isForeground ? 'Color of the row foreground' : 'Color of the row background'}
                            />
                            <div class:disabled={!showExprSubOptions('rowBgColorIsOn')}>
                                <ColorVarField bind:value={() => styling.rowBgColor ?? '#000000', (e) => styling.rowBgColor = e} bind:expression={() => expressionOwner.varExpressions?.rowBgColor ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgColor = v; else delete expressionOwner.varExpressions.rowBgColor; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isRowBackgroundRepeat ?? false, (v) => { styling.isRowBackgroundRepeat = v; if (v) styling.isRowBackgroundFitIn = false; }}
                                bind:expression={() => expressionOwner.varExpressions?.isRowBackgroundRepeat ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isRowBackgroundRepeat = v; else delete expressionOwner.varExpressions.isRowBackgroundRepeat; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if showExprSubOptions('isRowBackgroundRepeat')}
                                <VarField
                                    bind:value={() => styling.rowBgTileSize ?? 0, (v) => styling.rowBgTileSize = v}
                                    bind:expression={() => expressionOwner.varExpressions?.rowBgTileSize ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgTileSize = v; else delete expressionOwner.varExpressions.rowBgTileSize; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileShiftX ?? 0, (v) => styling.rowBgTileShiftX = v}
                                    bind:expression={() => expressionOwner.varExpressions?.rowBgTileShiftX ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgTileShiftX = v; else delete expressionOwner.varExpressions.rowBgTileShiftX; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileShiftY ?? 0, (v) => styling.rowBgTileShiftY = v}
                                    bind:expression={() => expressionOwner.varExpressions?.rowBgTileShiftY ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgTileShiftY = v; else delete expressionOwner.varExpressions.rowBgTileShiftY; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileScale ?? false, (v) => styling.rowBgTileScale = v}
                                    bind:expression={() => expressionOwner.varExpressions?.rowBgTileScale ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.rowBgTileScale = v; else delete expressionOwner.varExpressions.rowBgTileScale; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isRowBackgroundFitIn ?? false, (v) => { styling.isRowBackgroundFitIn = v; if (v) styling.isRowBackgroundRepeat = false; }}
                                bind:expression={() => expressionOwner.varExpressions?.isRowBackgroundFitIn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isRowBackgroundFitIn = v; else delete expressionOwner.varExpressions.isRowBackgroundFitIn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <div class="px-5">
                                {#if resolveImagePreview('rowBackgroundImage')}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBackgroundImage'}} class="btn--image-background">
                                        <img src={resolveImagePreview('rowBackgroundImage')} alt="Row Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBackgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <VignetteFields {styling} expressionOwner={expressionOwner} prefix="rowBg" label={isForeground ? 'Row Foreground' : 'Row Background'} />
                            <NineSliceBackgroundFields {styling} owner={expressionOwner} prefix="rowBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <VarField
                                bind:value={() => styling.objectBgColorIsOn ?? false, (v) => styling.objectBgColorIsOn = v}
                                bind:expression={() => expressionOwner.varExpressions?.objectBgColorIsOn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgColorIsOn = v; else delete expressionOwner.varExpressions.objectBgColorIsOn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label={isForeground ? 'Color of the choice foreground' : 'Color of the choice background'}
                            />
                            <div class:disabled={!showExprSubOptions('objectBgColorIsOn')}>
                                <ColorVarField bind:value={() => styling.objectBgColor ?? '#000000', (e) => styling.objectBgColor = e} bind:expression={() => expressionOwner.varExpressions?.objectBgColor ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgColor = v; else delete expressionOwner.varExpressions.objectBgColor; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isObjectBackgroundRepeat ?? false, (v) => { styling.isObjectBackgroundRepeat = v; if (v) styling.isObjectBackgroundFitIn = false; }}
                                bind:expression={() => expressionOwner.varExpressions?.isObjectBackgroundRepeat ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isObjectBackgroundRepeat = v; else delete expressionOwner.varExpressions.isObjectBackgroundRepeat; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if showExprSubOptions('isObjectBackgroundRepeat')}
                                <VarField
                                    bind:value={() => styling.objectBgTileSize ?? 0, (v) => styling.objectBgTileSize = v}
                                    bind:expression={() => expressionOwner.varExpressions?.objectBgTileSize ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgTileSize = v; else delete expressionOwner.varExpressions.objectBgTileSize; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileShiftX ?? 0, (v) => styling.objectBgTileShiftX = v}
                                    bind:expression={() => expressionOwner.varExpressions?.objectBgTileShiftX ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgTileShiftX = v; else delete expressionOwner.varExpressions.objectBgTileShiftX; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileShiftY ?? 0, (v) => styling.objectBgTileShiftY = v}
                                    bind:expression={() => expressionOwner.varExpressions?.objectBgTileShiftY ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgTileShiftY = v; else delete expressionOwner.varExpressions.objectBgTileShiftY; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileScale ?? false, (v) => styling.objectBgTileScale = v}
                                    bind:expression={() => expressionOwner.varExpressions?.objectBgTileScale ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.objectBgTileScale = v; else delete expressionOwner.varExpressions.objectBgTileScale; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isObjectBackgroundFitIn ?? false, (v) => { styling.isObjectBackgroundFitIn = v; if (v) styling.isObjectBackgroundRepeat = false; }}
                                bind:expression={() => expressionOwner.varExpressions?.isObjectBackgroundFitIn ?? '', (v) => { if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {}; if (v) expressionOwner.varExpressions.isObjectBackgroundFitIn = v; else delete expressionOwner.varExpressions.isObjectBackgroundFitIn; expressionOwner.varExpressions = {...expressionOwner.varExpressions}; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <div class="px-5">
                                {#if resolveImagePreview('objectBackgroundImage')}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBackgroundImage'}} class="btn--image-background">
                                        <img src={resolveImagePreview('objectBackgroundImage')} alt="Choice Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBackgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <VignetteFields {styling} expressionOwner={expressionOwner} prefix="objectBg" label={isForeground ? 'Choice Foreground' : 'Choice Background'} />
                            <NineSliceBackgroundFields {styling} owner={expressionOwner} prefix="objectBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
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
    import { getInheritedExpressionOwner, getInheritedForegroundSource, getInheritedStyleSource } from './privateStyleInheritance';
    import VignetteFields from './VignetteFields.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, backgroundStyling, foregroundStyling, resolveField } from '$lib/store/store.svelte';
    import type { Choice, Row, Styling, backgroundStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data, isChoice = false, mode = 'background' }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup, isChoice?: boolean, mode?: 'background' | 'foreground' } = $props();
    const isForeground = mode === 'foreground';
    const sectionLabel = isForeground ? 'Foreground' : 'Background';
    const privateToggleKey = isForeground ? 'privateForegroundIsOn' : 'privateBackgroundIsOn';
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(typeof data !== 'undefined' ? getDataStyling() : getAppStyling());
    let expressionOwner = $derived<any>(isForeground ? styling : (data ?? app));
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !((data as any)?.[privateToggleKey] ?? false));

    function cloneStyleDefaults(source: typeof backgroundStyling | typeof foregroundStyling): StyleType {
        return JSON.parse(JSON.stringify(source));
    }

    function getAppStyling(): Styling {
        if (!isForeground) {
            return app.styling;
        }
        if (!app.styling.foreground || typeof app.styling.foreground !== 'object') {
            app.styling.foreground = cloneStyleDefaults(foregroundStyling);
        }
        return app.styling.foreground as Styling;
    }

    function getDataStyling(): Styling {
        if (!data) return getAppStyling();
        if (!data.styling) data.styling = {};
        if (!isForeground) {
            return data.styling;
        }
        const local = (data.styling as any).foreground;
        if (local && typeof local === 'object') {
            return local as Styling;
        }
        return cloneStyleDefaults(foregroundStyling) as Styling;
    }

    function togglePrivateStyling(enabled: boolean): void {
        if (!data) return;
        if (!data.styling) data.styling = {};

        if (isForeground) {
            if (enabled) {
                const temp = cloneStyleDefaults(foregroundStyling);
                const inheritedForegroundSource = getInheritedForegroundSource(data);
                Object.keys(foregroundStyling).forEach((key) => {
                    if (Object.prototype.hasOwnProperty.call(inheritedForegroundSource, key)) {
                        temp[key as keyof StyleType] = inheritedForegroundSource[key as keyof StyleType];
                    }
                });
                if (isChoice) {
                    temp.backgroundImage = '';
                    temp.rowBackgroundImage = '';
                }
                (data.styling as any).foreground = { ...((data.styling as any).foreground || {}), ...temp };
                const localForeground = (data.styling as any).foreground as any;
                if (!localForeground.varExpressions) localForeground.varExpressions = {};
                const inheritedForegroundExpressions = (inheritedForegroundSource as any)?.varExpressions;
                Object.keys(temp).forEach((key) => {
                    if (inheritedForegroundExpressions && Object.prototype.hasOwnProperty.call(inheritedForegroundExpressions, key)) {
                        localForeground.varExpressions[key] = inheritedForegroundExpressions[key];
                    } else if (Object.prototype.hasOwnProperty.call(localForeground.varExpressions, key)) {
                        delete localForeground.varExpressions[key];
                    }
                });
                localForeground.varExpressions = { ...localForeground.varExpressions };
                styling = (data.styling as any).foreground;
            } else {
                if (data.styling && Object.prototype.hasOwnProperty.call(data.styling, 'foreground')) {
                    delete (data.styling as any).foreground;
                }
                styling = getDataStyling();
            }
            return;
        }

        if (enabled) {
            const inheritedBackgroundSource = getInheritedStyleSource(data, 'privateBackgroundIsOn');
            const inheritedExpressionOwner = getInheritedExpressionOwner(data, 'privateBackgroundIsOn');
            const temp = cloneStyleDefaults(backgroundStyling);
            Object.keys(backgroundStyling).forEach((key) => {
                if (Object.prototype.hasOwnProperty.call(inheritedBackgroundSource, key)) {
                    const val = inheritedBackgroundSource[key as keyof StyleType];
                    if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                }
            });
            if (isChoice) {
                temp.backgroundImage = '';
                temp.rowBackgroundImage = '';
            }
            data.styling = { ...(data.styling || {}), ...temp };
            if (!(data as any).varExpressions) (data as any).varExpressions = {};
            Object.keys(temp).forEach((key) => {
                if (inheritedExpressionOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedExpressionOwner.varExpressions, key)) {
                    (data as any).varExpressions[key] = inheritedExpressionOwner.varExpressions[key];
                } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                    delete (data as any).varExpressions[key];
                }
            });
            (data as any).varExpressions = { ...(data as any).varExpressions };
            styling = data.styling;
        } else {
            Object.keys(backgroundStyling).forEach((key) => {
                if (data.styling && Object.prototype.hasOwnProperty.call(app.styling, key)) {
                    delete data.styling[key as keyof StyleType];
                }
            });
        }
    }

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!expressionOwner?.varExpressions && Object.prototype.hasOwnProperty.call(expressionOwner.varExpressions, field));
    }
</script>

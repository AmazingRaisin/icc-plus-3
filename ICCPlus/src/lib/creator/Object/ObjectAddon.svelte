{#if isEditModeOn}
    <div bind:clientWidth={width}>
        <div class="d-row justify-space-between overflow-auto title--text">
            <Wrapper text="Move Up">
                <IconButton onclickcapture={moveAddonUp}><i class="mdi mdi-chevron-up"></i></IconButton>
            </Wrapper>
            <div class="d-flex">
                {#if addon.isSelectable}
                    <Wrapper text="Create Score">
                        <IconButton onclickcapture={createNewScore}><i class="mdi mdi-numeric-9-plus-box"></i></IconButton>
                    </Wrapper>
                {/if}
                <Wrapper text="L: Create Requirement<br>R: Context Menu">
                    <IconButton onclickcapture={() => openRequirementTypeChooser(addon)} oncontextmenu={requiredContext}><i class="mdi mdi-key-plus"></i></IconButton>
                </Wrapper>
                <Wrapper text="Copy Addon">
                    <IconButton disabled={addon.isActive} onclickcapture={copyAddon}><i class="mdi mdi-clipboard-outline"></i></IconButton>
                </Wrapper>
            </div>
            <Wrapper text="Move Down">
                <IconButton onclickcapture={moveAddonDown}><i class="mdi mdi-chevron-down"></i></IconButton>
            </Wrapper>
        </div>
        <div class="py-3 px-5 col-12">
            {#if addon.image && !app.hideImages}
                <button type="button" onclickcapture={() => {imgDialog.data = addon; imgDialog.currentDialog = 'appImageUpload'; imgDialog.imgProp = 'image'}} class="btn--image-background">
                    <img use:stableImageSrc={addon.image} alt="" loading="lazy" class="btn--image" style="max-height: 175px"/>
                </button>
            {/if}
            <Button onclickcapture={() => {imgDialog.data = addon; imgDialog.currentDialog = 'appImageUpload'; imgDialog.imgProp = 'image'}} variant="raised">
                <Label>Change Image</Label>
            </Button>
        </div>
        <div class="row gx-3">
            <div class="col-12 m-1 p-0">
                <VarField
                    bind:value={() => addon.showAddon ?? false, (v) => { if (v) addon.showAddon = v; else delete addon.showAddon; }}
                    bind:expression={() => addon.varExpressions?.showAddon ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.showAddon = v; else delete addon.varExpressions.showAddon; }}
                    type="checkbox"
                    label="Always show this addon"
                />
            </div>
            <div class="col-12 m-1 p-0">
                <VarField
                    bind:value={() => addon.hideAddon ?? false, (v) => { if (v) addon.hideAddon = v; else delete addon.hideAddon; }}
                    bind:expression={() => addon.varExpressions?.hideAddon ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.hideAddon = v; else delete addon.varExpressions.hideAddon; }}
                    type="checkbox"
                    label="Hide unless this choice is selected"
                />
            </div>
            {#if showExprSubOptions(choice, 'showScoreInAddon') || showExprSubOptions(choice, 'showReqInAddon')}
                <div class="col-12 m-1 p-0">
                    <VarField
                        bind:value={() => addon.skipIndex ?? false, (v) => { if (v) addon.skipIndex = v; else delete addon.skipIndex; }}
                        bind:expression={() => addon.varExpressions?.skipIndex ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.skipIndex = v; else delete addon.varExpressions.skipIndex; }}
                        type="checkbox"
                        label="Skip displaying choice score / requirement"
                    />
                </div>
            {/if}
            <div class="{addon.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                <Wrapper text="Selectable Addons are always shown below other Addons.">
                    <FormField class="w-100">
                        <Checkbox
                            bind:checked={() => addon.isSelectable ?? false, (v) => {
                                if (addon.varExpressions) delete addon.varExpressions.isSelectable;
                                const prev = !!addon.isSelectable;
                                addon.isSelectable = !!v;
                                if (!!v !== prev) toggleSelectable();
                            }}
                        />
                        {#snippet label()}
                            This addon is selectable
                        {/snippet}
                    </FormField>
                </Wrapper>
            </div>
            <div class="col-12">
                <div class="row g-1">
                    {#if addon.isSelectable}
                        <div class="col-12">
                            <Textfield bind:value={addon.id} onfocus={() => addonId = addon.id} onchange={() => changeAddonId()} label="Addon Id" variant="filled" disabled={addon.isActive || disableUniqueIds} />
                        </div>
                    {/if}
                    <div class={col6}>
                        <VarField
                            bind:value={() => addon.template, (v) => addon.template = v}
                            bind:expression={() => addon.varExpressions?.template ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.template = v; else delete addon.varExpressions.template; }}
                            type="select"
                            label="Template"
                            options={templates.map(t => ({ value: t.value, label: t.text }))}
                        />
                    </div>
                    <div class={col6}>
                        <VarField
                            bind:value={() => addon.addonWidth, (v) => addon.addonWidth = v}
                            bind:expression={() => addon.varExpressions?.addonWidth ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.addonWidth = v; else delete addon.varExpressions.addonWidth; }}
                            type="select"
                            label="Addons per row"
                            options={addonWidths.map(w => ({ value: w.value, label: w.text }))}
                        />
                    </div>
                </div>
                <div class="py-2 col-12">
                    {#if app.useTextEditor}
                        <Tiptap data={addon} dataProp="title" label="Addon Title" />
                    {:else}
                        <Textfield bind:value={addon.title} label="Addon Title" variant="filled" />
                    {/if}
                </div>
                <div class="pb-3 col-12">
                    {#if app.useTextEditor}
                        <Tiptap data={addon} dataProp="text" textarea={true} label="Addon Text" />
                    {:else}
                        <Textfield textarea bind:value={addon.text} label="Addon Text" variant="filled" input$rows={5} />
                    {/if}
                </div>
            </div>
        </div>
        <Accordion>
            {#if addon.isSelectable && addon.scores && addon.scores.length > 0}
                <Panel class="bordered-panel{panelScore ? ' on-top' : ''}" bind:open={panelScore} variant="unelevated" conditionalRender={true}>
                    <Header class="p-0">
                        Scores: {addon.scores.length}
                    </Header>
                    <AcdContent style="overflow:visible">
                        {#if panelScore}
                        <div class="row gy-4">
                            {#each addon.scores as score, i}
                                <div class="col-12 p-0">
                                    <ObjectScore score={score} choice={choice} addon={addon} isEditModeOn={true} num={i} onOpenRequirementMenu={openRequirementMenu} />
                                    <Button onclickcapture={() => {addon.scores!.splice(i, 1); scoreSet.delete(score.idx)}} class="w-100 mt-1" variant="raised" disabled={addon.isActive}>
                                        <Label>Delete</Label>
                                    </Button>
                                </div>
                            {/each}
                        </div>
                        {/if}
                    </AcdContent>
                </Panel>
            {/if}
            {#if addon.requireds.length > 0 || addonRequirementScriptCount > 0}
                <Panel class="bordered-panel {panelReq ? 'on-top' : ''}" bind:open={panelReq} variant="unelevated" conditionalRender={true}>
                    <Header class="p-0">
                        Requirements: {addon.requireds.length + addonRequirementScriptCount}
                    </Header>
                    <AcdContent style="overflow:visible">
                        {#if panelReq}
                        {#if addonRequirementScriptCount > 0}
                            <div class="row">
                                <div class="col-12 p-2">
                                    <ObjectInlineScriptRequirements entity={addonRaw} onOpenMenu={() => openRequirementMenu(addon)} />
                                </div>
                            </div>
                        {/if}
                        {#if addon.requireds.length > 0}
                            <div class="row">
                                {#each addon.requireds as req, i}
                                    <div class="{req.requireds.length > 0 ? 'col-12' : reqCol} p-2">
                                        <ObjectRequired required={req} isEditModeOn={true} data={choice} index={i} onOpenRequirementMenu={openRequirementMenu} />
                                        <Button onclickcapture={() => addon.requireds.splice(i, 1)} class="w-100 mt-1" variant="raised" disabled={addon.isActive}>
                                            <Label>Delete</Label>
                                        </Button>
                                    </div>
                                {/each}
                            </div>
                        {/if}
                        {/if}
                    </AcdContent>
                </Panel>
            {/if}
            {#if addon.isSelectable}
                <Panel class="bordered-panel" variant="unelevated">
                    <Header class="p-0">
                        Functions:
                    </Header>
                    <AcdContent class="p-0">
                        <Accordion class="p-0">
                            <Panel class="bordered-panel" bind:open={panel01} variant="unelevated" conditionalRender={true}>
                                <Header class="p-0">
                                    - This Addon
                                    {#snippet icon()}
                                        <IconButton toggle pressed={panel01} size="mini">
                                            <Icon class="mdi mdi-chevron-up" on></Icon>
                                            <Icon class="mdi mdi-chevron-down"></Icon>
                                        </IconButton>
                                    {/snippet}
                                </Header>
                                <AcdContent style="overflow:visible">
                                    {#if panel01}
                                    <div class="row gy-3">
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={thisChoiceSelectionIsOpen} />
                                            {#snippet label()}
                                                Control Selection
                                            {/snippet}
                                        </FormField>
                                        {#if thisChoiceSelectionIsOpen}
                                        <div class="{addon.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.isSelectableMultiple ?? false, (v) => {
                                                    addon.isSelectableMultiple = v;
                                                    if (v) {
                                                        addon.numMultipleTimesMinus = 0;
                                                        addon.numMultipleTimesPluss = app.defaultChoiceMaxNum;
                                                        addon.initMultipleTimesMinus = 0;
                                                        addon.isMultipleUseVariable = true;
                                                        delete addon.isAutoActive;
                                                        tmpActivatedMap.delete(addon.id);
                                                    } else {
                                                        delete addon.isSelectableMultiple;
                                                        delete addon.isMultipleUseVariable;
                                                        delete addon.multipleScoreId;
                                                        delete addon.hideMultipleCounter;
                                                        delete addon.numMultipleTimesMinus;
                                                        delete addon.numMultipleTimesPluss;
                                                        delete addon.initMultipleTimesMinus;
                                                        delete addon.allowSelectByClick;
                                                        delete addon.useSlider;
                                                        delete addon.hideCounter;
                                                        if (typeof addon.scores !== 'undefined') {
                                                            for (let i = 0; i < addon.scores.length; i++) {
                                                                const score = addon.scores[i];
                                                                delete score.multiplyByTimes;
                                                                delete score.displayMulScore;
                                                            }
                                                        }
                                                    }
                                                }}
                                                bind:expression={() => addon.varExpressions?.isSelectableMultiple ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isSelectableMultiple = v; else delete addon.varExpressions.isSelectableMultiple; }}
                                                type="checkbox"
                                                label="Can Be Selected Multiple Times"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'isSelectableMultiple')}
                                            <Wrapper innerClass="m-0 p-0" text="Disabling this checkbox will make most features unavailable.">
                                                <FormField class="{addon.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => addon.isMultipleUseVariable ?? false, (e) => addon.isMultipleUseVariable = e} onchange={() => {
                                                        if (addon.isMultipleUseVariable) {
                                                            delete addon.multipleScoreId;
                                                        } else {
                                                            delete addon.isMultipleUseVariable;
                                                            if (typeof addon.scores !== 'undefined') {
                                                                for (let i = 0; i < addon.scores.length; i++) {
                                                                    const score = addon.scores[i];
                                                                    delete score.multiplyByTimes;
                                                                    delete score.displayMulScore;
                                                                }
                                                            }
                                                        }
                                                    }} />
                                                    {#snippet label()}
                                                        Use a Simple Variable
                                                    {/snippet}
                                                </FormField>
                                            </Wrapper>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.allowSelectByClick ?? false, (v) => { if (v) addon.allowSelectByClick = v; else delete addon.allowSelectByClick; }}
                                                    bind:expression={() => addon.varExpressions?.allowSelectByClick ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.allowSelectByClick = v; else delete addon.varExpressions.allowSelectByClick; }}
                                                    type="checkbox"
                                                    label="Allow First Selection by Clicking the Choice"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'allowSelectByClick')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addon.hideCounterUntilSelect ?? false, (v) => { if (v) addon.hideCounterUntilSelect = v; else delete addon.hideCounterUntilSelect; }}
                                                        bind:expression={() => addon.varExpressions?.hideCounterUntilSelect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.hideCounterUntilSelect = v; else delete addon.varExpressions.hideCounterUntilSelect; }}
                                                        type="checkbox"
                                                        label="Hide Counter Until First Selection"
                                                    />
                                                </div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.hideMultipleCounter ?? false, (v) => { if (v) addon.hideMultipleCounter = v; else delete addon.hideMultipleCounter; }}
                                                    bind:expression={() => addon.varExpressions?.hideMultipleCounter ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.hideMultipleCounter = v; else delete addon.varExpressions.hideMultipleCounter; }}
                                                    type="checkbox"
                                                    label="Hide Counter if Requirement Is Missing"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.useSlider ?? false, (v) => { if (v) addon.useSlider = v; else { delete addon.useSlider; delete addon.hideCounter; } }}
                                                    bind:expression={() => addon.varExpressions?.useSlider ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.useSlider = v; else delete addon.varExpressions.useSlider; }}
                                                    type="checkbox"
                                                    label="Enable Slider for Selection"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'useSlider')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addon.hideCounter ?? false, (v) => { if (v) addon.hideCounter = v; else delete addon.hideCounter; }}
                                                        bind:expression={() => addon.varExpressions?.hideCounter ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.hideCounter = v; else delete addon.varExpressions.hideCounter; }}
                                                        type="checkbox"
                                                        label="Hide Counter Completely"
                                                    />
                                                </div>
                                            {/if}
                                            {#if !addon.isMultipleUseVariable}
                                                <div class="col-12 m-1">The point type used here should only be used for this addon.</div>
                                                <div class:disabled={addon.isActive} class="col-12 m-1 px-2">
                                                    <Autocomplete
                                                        options={getPointTypes()}
                                                        getOptionLabel={getPointTypeLabel}
                                                        bind:value={addon.multipleScoreId}
                                                        label="Point Type"
                                                        toggle={true}
                                                        showMenuWithNoInput={true}
                                                        textfield$variant="filled"
                                                        class="w-100 p-0"
                                                    />
                                                </div>
                                            {/if}
                                            <div class:disabled={addon.isActive} class="col-12 m-1 px-2">
                                                <Wrapper text="Some features may not work properly if this value is set below 0.">
                                                    <VarField
                                                        bind:value={() => addon.numMultipleTimesMinus ?? 0, (v) => {
                                                            const min = Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : 0;
                                                            const currentMaxRaw = Number(addon.numMultipleTimesPluss ?? min);
                                                            const max = Number.isFinite(currentMaxRaw) ? Math.trunc(currentMaxRaw) : min;
                                                            addon.numMultipleTimesMinus = min;
                                                            addon.initMultipleTimesMinus = min;
                                                            addon.numMultipleTimesPluss = Math.max(min, max);
                                                            const currentValueRaw = Number(addon.multipleUseVariable ?? min);
                                                            const currentValue = Number.isFinite(currentValueRaw) ? Math.trunc(currentValueRaw) : min;
                                                            addon.multipleUseVariable = Math.min(Math.max(currentValue, min), addon.numMultipleTimesPluss);
                                                        }}
                                                        bind:expression={() => addon.varExpressions?.numMultipleTimesMinus ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.numMultipleTimesMinus = v; else delete addon.varExpressions.numMultipleTimesMinus; }}
                                                        type="number"
                                                        label="Minus Stop"
                                                        placeholder="Number at which the minus stops working"
                                                    />
                                                </Wrapper>
                                                <VarField
                                                    bind:value={() => addon.numMultipleTimesPluss ?? 0, (v) => {
                                                        const min = Number.isFinite(Number(addon.numMultipleTimesMinus ?? 0)) ? Math.trunc(Number(addon.numMultipleTimesMinus ?? 0)) : 0;
                                                        const maxRaw = Number(v);
                                                        const max = Number.isFinite(maxRaw) ? Math.trunc(maxRaw) : min;
                                                        addon.numMultipleTimesPluss = Math.max(min, max);
                                                        const currentValueRaw = Number(addon.multipleUseVariable ?? min);
                                                        const currentValue = Number.isFinite(currentValueRaw) ? Math.trunc(currentValueRaw) : min;
                                                        addon.multipleUseVariable = Math.min(Math.max(currentValue, min), addon.numMultipleTimesPluss);
                                                    }}
                                                    bind:expression={() => addon.varExpressions?.numMultipleTimesPluss ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.numMultipleTimesPluss = v; else delete addon.varExpressions.numMultipleTimesPluss; }}
                                                    type="number"
                                                    label="Plus Stop"
                                                    placeholder="Number at which the plus stops working"
                                                />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        <div class="{addon.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.isNotSelectable ?? false, (v) => { if (v) addon.isNotSelectable = v; else delete addon.isNotSelectable; }}
                                                bind:expression={() => addon.varExpressions?.isNotSelectable ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isNotSelectable = v; else delete addon.varExpressions.isNotSelectable; }}
                                                type="checkbox"
                                                label="Cannot Be Selected Manually"
                                            />
                                        </div>
                                        <div class="{addon.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.requireFulfillableScore ?? false, (v) => { if (v) addon.requireFulfillableScore = v; else delete addon.requireFulfillableScore; }}
                                                bind:expression={() => addon.varExpressions?.requireFulfillableScore ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.requireFulfillableScore = v; else delete addon.varExpressions.requireFulfillableScore; }}
                                                type="checkbox"
                                                label="Cannot Select If No Score Can Be Fulfilled"
                                            />
                                        </div>
                                        <div class="{addon.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.selectOnce ?? false, (v) => { if (v) addon.selectOnce = v; else delete addon.selectOnce; }}
                                                bind:expression={() => addon.varExpressions?.selectOnce ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.selectOnce = v; else delete addon.varExpressions.selectOnce; }}
                                                type="checkbox"
                                                label="Cannot Be Deselected Manually"
                                            />
                                        </div>
                                        <div class="{addon.isSelectableMultiple ? 'disabled ' : ''}col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.isAutoActive ?? false, (v) => { addon.isAutoActive = v; toggleAutoActive(); }}
                                                bind:expression={() => addon.varExpressions?.isAutoActive ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isAutoActive = v; else delete addon.varExpressions.isAutoActive; }}
                                                type="checkbox"
                                                label="Will Be Automatically Selected"
                                            />
                                        </div>
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={thisChoiceUsageIsOpen} />
                                            {#snippet label()}
                                                Control Usage
                                            {/snippet}
                                        </FormField>
                                        {#if thisChoiceUsageIsOpen}
                                            <div class="{addon.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.notDeselectedByClean ?? false, (v) => { if (v) addon.notDeselectedByClean = v; else { delete addon.notDeselectedByClean; delete addon.activateAfterReset; } }}
                                                    bind:expression={() => addon.varExpressions?.notDeselectedByClean ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.notDeselectedByClean = v; else delete addon.varExpressions.notDeselectedByClean; }}
                                                    type="checkbox"
                                                    label="Cannot Be Reset Manually"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isNotResult ?? false, (v) => { if (v) addon.isNotResult = v; else delete addon.isNotResult; }}
                                                    bind:expression={() => addon.varExpressions?.isNotResult ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isNotResult = v; else delete addon.varExpressions.isNotResult; }}
                                                    type="checkbox"
                                                    label="Cannot Be Shown in Result Row"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isNotSearchable ?? false, (v) => { if (v) addon.isNotSearchable = v; else delete addon.isNotSearchable; }}
                                                    bind:expression={() => addon.varExpressions?.isNotSearchable ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isNotSearchable = v; else delete addon.varExpressions.isNotSearchable; }}
                                                    type="checkbox"
                                                    label="Cannot Be Searched"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isSelectDelayed ?? false, (v) => { if (v) { addon.isSelectDelayed = v; addon.selectDelayTime = 0; } else { delete addon.isSelectDelayed; delete addon.selectDelayTime; } }}
                                                    bind:expression={() => addon.varExpressions?.isSelectDelayed ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isSelectDelayed = v; else delete addon.varExpressions.isSelectDelayed; }}
                                                    type="checkbox"
                                                    label="Will Be Selected After a Delay"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'isSelectDelayed')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addon.selectDelayTime ?? 0, (v) => addon.selectDelayTime = v}
                                                        bind:expression={() => addon.varExpressions?.selectDelayTime ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.selectDelayTime = v; else delete addon.varExpressions.selectDelayTime; }}
                                                        type="number"
                                                        label="Delay (ms)"
                                                    />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isImageUpload ?? false, (v) => { if (v) addon.isImageUpload = v; else delete addon.isImageUpload; }}
                                                    bind:expression={() => addon.varExpressions?.isImageUpload ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isImageUpload = v; else delete addon.varExpressions.isImageUpload; }}
                                                    type="checkbox"
                                                    label="Allows the Player To Upload Image"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.customTextfieldIsOn ?? false, (v) => {
                                                        if (v) {
                                                            addon.customTextfieldIsOn = v;
                                                            addon.textfieldIsOn = true;
                                                        } else {
                                                            delete addon.customTextfieldIsOn;
                                                            delete addon.textfieldIsOn;
                                                            delete addon.idOfTheTextfieldWord;
                                                            delete addon.wordPromptText;
                                                            delete addon.wordChangeSelect;
                                                            delete addon.wordChangeDeselect;
                                                        }
                                                    }}
                                                    bind:expression={() => addon.varExpressions?.customTextfieldIsOn ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.customTextfieldIsOn = v; else delete addon.varExpressions.customTextfieldIsOn; }}
                                                    type="checkbox"
                                                    label="Allows the Player to Write Variable"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'customTextfieldIsOn')}
                                                <div class="col-12 m-1 px-2">
                                                    <Autocomplete
                                                        options={getVariables(addonRaw)}
                                                        getOptionLabel={(id: string) => id}
                                                        bind:value={() => addon.idOfTheTextfieldWord ?? '', (v) => addon.idOfTheTextfieldWord = v}
                                                        label="Variable ID"
                                                        toggle={true}
                                                        showMenuWithNoInput={true}
                                                        textfield$variant="filled"
                                                        class="col-12 my-1"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    <Textfield bind:value={() => addon.wordPromptText ?? '', (e) => addon.wordPromptText = e} label="Prompt Text" variant="filled" />
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    <Textfield bind:value={() => addon.wordChangeDeselect ?? '', (e) => addon.wordChangeDeselect = e} label="Value on Deselect" variant="filled" />
                                                </div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.deselectParent ?? false, (v) => { if (v) addon.deselectParent = v; else delete addon.deselectParent; }}
                                                    bind:expression={() => addon.varExpressions?.deselectParent ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.deselectParent = v; else delete addon.varExpressions.deselectParent; }}
                                                    type="checkbox"
                                                    label="Will Deselect Parent Choice when Deselected"
                                                />
                                            </div>
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={thisChoiceStylingIsOpen} />
                                            {#snippet label()}
                                                Control Styling
                                            {/snippet}
                                        </FormField>
                                        {#if thisChoiceStylingIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.showScoreInAddon ?? false, (v) => { if (v) addon.showScoreInAddon = v; else delete addon.showScoreInAddon; }}
                                                    bind:expression={() => addon.varExpressions?.showScoreInAddon ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.showScoreInAddon = v; else delete addon.varExpressions.showScoreInAddon; }}
                                                    type="checkbox"
                                                    label="Show Scores in First Visible Addon"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.showReqInAddon ?? false, (v) => { if (v) addon.showReqInAddon = v; else delete addon.showReqInAddon; }}
                                                    bind:expression={() => addon.varExpressions?.showReqInAddon ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.showReqInAddon = v; else delete addon.varExpressions.showReqInAddon; }}
                                                    type="checkbox"
                                                    label="Show Requirements in First Visible Addon"
                                                />
                                            </div>
                                            <div class:disabled={addon.isActive} class="col-12 m-1 px-2">
                                                <VarField
                                                    bind:value={() => addon.hidden ?? '1', (v) => addon.hidden = v}
                                                    bind:expression={() => addon.varExpressions?.hidden ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.hidden = v; else delete addon.varExpressions.hidden; }}
                                                    type="text"
                                                    label="Hidden (1=visible, 0=hidden)"
                                                />
                                            </div>
                                        {/if}
                                    </div>
                                    {/if}
                                </AcdContent>
                            </Panel>
                            <Panel class="bordered-panel {panel02 ? 'on-top' : ''}" bind:open={panel02} variant="unelevated" conditionalRender={true}>
                                <Header class="p-0">
                                    - Other Choices
                                    {#snippet icon()}
                                        <IconButton toggle pressed={panel02} size="mini">
                                            <Icon class="mdi mdi-chevron-up" on></Icon>
                                            <Icon class="mdi mdi-chevron-down"></Icon>
                                        </IconButton>
                                    {/snippet}
                                </Header>
                                <AcdContent style="overflow:visible">
                                    {#if panel02}
                                    <div class:disabled={addon.isActive} class="row gy-3">
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={otherChoiceSelectionIsOpen} />
                                            {#snippet label()}
                                                Control Selection
                                            {/snippet}
                                        </FormField>
                                        {#if otherChoiceSelectionIsOpen}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.cleanACtivatedOnSelect ?? false, (v) => { if (v) addon.cleanACtivatedOnSelect = v; else delete addon.cleanACtivatedOnSelect; }}
                                                bind:expression={() => addon.varExpressions?.cleanACtivatedOnSelect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.cleanACtivatedOnSelect = v; else delete addon.varExpressions.cleanACtivatedOnSelect; }}
                                                type="checkbox"
                                                label="Clear All Selected Choices"
                                            />
                                        </div>
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.activateOtherChoice ?? false, (v) => { if (v) addon.activateOtherChoice = v; else { delete addon.activateOtherChoice; delete addon.isNotDeactivate; delete addon.isAllowDeselect; delete addon.isActivateRandom; delete addon.numActivateRandom; delete addon.activateThisChoice; delete addon.activateAfterReset; } }}
                                                bind:expression={() => addon.varExpressions?.activateOtherChoice ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.activateOtherChoice = v; else delete addon.varExpressions.activateOtherChoice; }}
                                                type="checkbox"
                                                label="Force Other Choices to Be Active"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'activateOtherChoice')}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isNotDeactivate ?? false, (v) => { if (v) addon.isNotDeactivate = v; else delete addon.isNotDeactivate; }}
                                                    bind:expression={() => addon.varExpressions?.isNotDeactivate ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isNotDeactivate = v; else delete addon.varExpressions.isNotDeactivate; }}
                                                    type="checkbox"
                                                    label="Keep Other Choices Active when Deselected"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isAllowDeselect ?? false, (v) => { if (v) addon.isAllowDeselect = v; else { delete addon.isAllowDeselect; delete addon.activateAfterReset; } }}
                                                    bind:expression={() => addon.varExpressions?.isAllowDeselect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isAllowDeselect = v; else delete addon.varExpressions.isAllowDeselect; }}
                                                    type="checkbox"
                                                    label="Allow Deselection of Activated Choices"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'isAllowDeselect') && showExprSubOptions(addon, 'notDeselectedByClean')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addon.activateAfterReset ?? false, (v) => { if (v) addon.activateAfterReset = v; else delete addon.activateAfterReset; }}
                                                        bind:expression={() => addon.varExpressions?.activateAfterReset ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.activateAfterReset = v; else delete addon.varExpressions.activateAfterReset; }}
                                                        type="checkbox"
                                                        label="Activate Choices Again After Reset"
                                                    />
                                                </div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isNotActiveUnselectable ?? false, (v) => { if (v) addon.isNotActiveUnselectable = v; else delete addon.isNotActiveUnselectable; }}
                                                    bind:expression={() => addon.varExpressions?.isNotActiveUnselectable ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isNotActiveUnselectable = v; else delete addon.varExpressions.isNotActiveUnselectable; }}
                                                    type="checkbox"
                                                    label="Prevent Activation of Unselectable Choices"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isActivateRandom ?? false, (v) => { if (v) { addon.isActivateRandom = v; addon.numActivateRandom = 0; } else delete addon.isActivateRandom; }}
                                                    bind:expression={() => addon.varExpressions?.isActivateRandom ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isActivateRandom = v; else delete addon.varExpressions.isActivateRandom; }}
                                                    type="checkbox"
                                                    label="Activate Choices at Random"
                                                />
                                            </div>
                                            <div class="col-12 m-1 px-4">
                                                Using the same ID multiple times may cause issues. You can use comma to activate multiple choices (ID,ID,ID/ON#1).
                                            </div>
                                            <div class="col-12 m-1 px-2">
                                                {#if showExprSubOptions(addon, 'isActivateRandom')}
                                                    <VarField
                                                        bind:value={() => addon.numActivateRandom ?? 0, (v) => addon.numActivateRandom = v}
                                                        bind:expression={() => addon.varExpressions?.numActivateRandom ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.numActivateRandom = v; else delete addon.varExpressions.numActivateRandom; }}
                                                        type="number"
                                                        label="Number to Activate"
                                                        placeholder="Number of choices to activate"
                                                    />
                                                {/if}
                                                <Textfield bind:value={() => addon.activateThisChoice ?? '', (e) => addon.activateThisChoice = e} label="Choice / Group IDs" variant="filled" />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.deactivateOtherChoice ?? false, (v) => { if (v) addon.deactivateOtherChoice = v; else { delete addon.deactivateOtherChoice; delete addon.deactivateThisChoice; } }}
                                                bind:expression={() => addon.varExpressions?.deactivateOtherChoice ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.deactivateOtherChoice = v; else delete addon.varExpressions.deactivateOtherChoice; }}
                                                type="checkbox"
                                                label="Deactivate Other Choices"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'deactivateOtherChoice')}
                                            <div class="col-12 m-1 px-4">
                                                Uses comma-separated IDs like <code>choice_id_1, group_id_1, choice_id_2/ON#2</code>.
                                            </div>
                                            <div class="col-12 m-1 px-2">
                                                <Textfield bind:value={() => addon.deactivateThisChoice ?? '', (e) => addon.deactivateThisChoice = e} label="Choice / Group IDs" variant="filled" />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.reselectChoices ?? false, (v) => {
                                                    if (v) {
                                                        addon.reselectChoices = v;
                                                    } else {
                                                        delete addon.reselectChoices;
                                                        delete addon.reselectTargets;
                                                        delete addon.reselectOnSelect;
                                                        delete addon.reselectOnDeselect;
                                                        delete addon.reselectIgnoreModifications;
                                                    }
                                                }}
                                                bind:expression={() => addon.varExpressions?.reselectChoices ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.reselectChoices = v; else delete addon.varExpressions.reselectChoices; }}
                                                type="checkbox"
                                                label="Reselect Choices"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'reselectChoices')}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => getReselectOnSelectValue(addon), (v) => addon.reselectOnSelect = v}
                                                    bind:expression={() => addon.varExpressions?.reselectOnSelect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.reselectOnSelect = v; else delete addon.varExpressions.reselectOnSelect; }}
                                                    type="checkbox"
                                                    label="On Select"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.reselectOnDeselect ?? false, (v) => addon.reselectOnDeselect = v}
                                                    bind:expression={() => addon.varExpressions?.reselectOnDeselect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.reselectOnDeselect = v; else delete addon.varExpressions.reselectOnDeselect; }}
                                                    type="checkbox"
                                                    label="On Deselect"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.reselectIgnoreModifications ?? false, (v) => {
                                                        if (v) addon.reselectIgnoreModifications = true;
                                                        else delete addon.reselectIgnoreModifications;
                                                    }}
                                                    bind:expression={() => addon.varExpressions?.reselectIgnoreModifications ?? '', (v) => {
                                                        if (!addon.varExpressions) addon.varExpressions = {};
                                                        if (v) addon.varExpressions.reselectIgnoreModifications = v;
                                                        else delete addon.varExpressions.reselectIgnoreModifications;
                                                    }}
                                                    type="checkbox"
                                                    label="Ignore Modifications"
                                                />
                                            </div>
                                            <div class="col-12 m-1 px-4">
                                                Uses comma-separated targets like <code>[/choice_id_1/], (/group_id_1/), [/choice_id_2/]</code>.
                                            </div>
                                            <div class="col-12 m-1 px-2">
                                                <Textfield bind:value={() => addon.reselectTargets ?? '', (e) => addon.reselectTargets = e} label="Choice / Group IDs" variant="filled" />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={otherChoiceStylingIsOpen} />
                                            {#snippet label()}
                                                Control Styling
                                            {/snippet}
                                        </FormField>
                                        {#if otherChoiceStylingIsOpen}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.duplicateRow ?? false, (v) => { if (v) addon.duplicateRow = v; else { delete addon.duplicateRow; delete addon.dRowAddSufReq; delete addon.dRowAddSufFunc; delete addon.duplicateRowId; delete addon.duplicateRowPlace; } }}
                                                bind:expression={() => addon.varExpressions?.duplicateRow ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.duplicateRow = v; else delete addon.varExpressions.duplicateRow; }}
                                                type="checkbox"
                                                label="Duplicate a Row"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'duplicateRow')}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.dRowAddSufReq ?? false, (v) => { if (v) addon.dRowAddSufReq = v; else delete addon.dRowAddSufReq; }}
                                                    bind:expression={() => addon.varExpressions?.dRowAddSufReq ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.dRowAddSufReq = v; else delete addon.varExpressions.dRowAddSufReq; }}
                                                    type="checkbox"
                                                    label="Do Not Add Suffix to Requirement IDs"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.dRowAddSufFunc ?? false, (v) => { if (v) addon.dRowAddSufFunc = v; else delete addon.dRowAddSufFunc; }}
                                                    bind:expression={() => addon.varExpressions?.dRowAddSufFunc ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.dRowAddSufFunc = v; else delete addon.varExpressions.dRowAddSufFunc; }}
                                                    type="checkbox"
                                                    label="Do Not Add Suffix to Function IDs"
                                                />
                                            </div>                                                
                                            <div class="col-12 m-1 px-4">
                                                IDs in the duplicated row will have a suffix (e.g., /D#n).
                                            </div>
                                            <div class="col-12 m-1 px-2">
                                                <Autocomplete
                                                    options={isBackpack ? getBackpackRows() : getRows()}
                                                    getOptionLabel={getRowLabel}
                                                    bind:value={addon.duplicateRowId}
                                                    label="Source Row (to be duplicated)"
                                                    toggle={true}
                                                    showMenuWithNoInput={true}
                                                    textfield$variant="filled"
                                                    class="w-100 p-0"
                                                />
                                                <Autocomplete
                                                    options={isBackpack ? getBackpackRows() : getRows()}
                                                    getOptionLabel={getRowLabel}
                                                    bind:value={addon.duplicateRowPlace}
                                                    label="Target Placement (insert after)"
                                                    toggle={true}
                                                    showMenuWithNoInput={true}
                                                    textfield$variant="filled"
                                                    class="w-100 p-0"
                                                />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.isContentHidden ?? false, (v) => { if (v) { addon.isContentHidden = v; addon.hiddenContentsRow = []; addon.hiddenContentsType = []; } else { delete addon.isContentHidden; delete addon.hiddenContentsRow; delete addon.hiddenContentsType; } }}
                                                bind:expression={() => addon.varExpressions?.isContentHidden ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isContentHidden = v; else delete addon.varExpressions.isContentHidden; }}
                                                type="checkbox"
                                                label="Hide the Contents of Choices"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'isContentHidden')}
                                            <div class="col-12 m-1 px-2">
                                                <CustomChipInput acValue={addon.hiddenContentsRow ?? []} acOptions={isBackpack ? getBackpackRows() : getRows()} inputLabel="Target Row" getLabel={getRowLabel} selectProp={addon} />
                                                <CustomChipInput acValue={addon.hiddenContentsType ?? []} acOptions={hideContentValue} inputLabel="Target Content" getLabel={(e) => hideContentText[parseInt(e) - 1]} selectProp={addon} />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.showAllAddons ?? false, (v) => { if (v) addon.showAllAddons = v; else delete addon.showAllAddons; }}
                                                bind:expression={() => addon.varExpressions?.showAllAddons ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.showAllAddons = v; else delete addon.varExpressions.showAllAddons; }}
                                                type="checkbox"
                                                label="Show All Addons"
                                            />
                                        </div>
                                        <div class="col-12 m-1 p-0">
                                            <VarField
                                                bind:value={() => addon.changeTemplates ?? false, (v) => { if (v) { addon.changeTemplates = v; addon.changeToThisTemplate = 1; } else { delete addon.changeTemplates; delete addon.changeTemplatesList; delete addon.changeToThisTemplate; } }}
                                                bind:expression={() => addon.varExpressions?.changeTemplates ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.changeTemplates = v; else delete addon.varExpressions.changeTemplates; }}
                                                type="checkbox"
                                                label="Change Image Template"
                                            />
                                        </div>
                                        {#if showExprSubOptions(addon, 'changeTemplates')}
                                            <FormField class="col-12 m-1 p-0">
                                                <Checkbox bind:checked={() => addon.changeAddonTemplate ?? false, (e) => addon.changeAddonTemplate = e} onchange={() => {
                                                    if (!addon.changeAddonTemplate) {
                                                        delete addon.changeAddonTemplate;
                                                    }
                                                }} />
                                                {#snippet label()}
                                                    Change Addon Image Template too
                                                {/snippet}
                                            </FormField>
                                            <div class="col-12 m-1 px-4">
                                                Using the same ID multiple times may cause issues. You can use comma to change multiple items (ID,ID,ID).
                                            </div>
                                            <div class="col-12 pe-1">
                                                <VarField
                                                    bind:value={() => addon.changeToThisTemplate ?? 1, (v) => addon.changeToThisTemplate = v}
                                                    bind:expression={() => addon.varExpressions?.changeToThisTemplate ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.changeToThisTemplate = v; else delete addon.varExpressions.changeToThisTemplate; }}
                                                    type="select"
                                                    label="Template"
                                                    options={templates.map(t => ({ value: t.value, label: t.text }))}
                                                />
                                            </div>
                                            <div class="col-12 mt-0 m-1 px-2">
                                                <Textfield bind:value={() => addon.changeTemplatesList ?? '', (e) => addon.changeTemplatesList = e} label="Row / Choice / Group IDs" variant="filled" />
                                            </div>
                                            <div class="b-line"></div>
                                        {/if}
                                        {/if}
                                    </div>
                                    {/if}
                                </AcdContent>
                            </Panel>
                            <Panel class="bordered-panel {panel03 ? 'on-top' : ''}" bind:open={panel03} variant="unelevated" conditionalRender={true}>
                                <Header class="p-0">
                                    - Effects
                                    {#snippet icon()}
                                        <IconButton toggle pressed={panel03} size="mini">
                                            <Icon class="mdi mdi-chevron-up" on></Icon>
                                            <Icon class="mdi mdi-chevron-down"></Icon>
                                        </IconButton>
                                    {/snippet}
                                </Header>
                                <AcdContent style="overflow:visible">
                                    {#if panel03}
                                    <div class:disabled={addon.isActive} class="row gy-3">
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={effectMovementIsOpen} />
                                            {#snippet label()}
                                                Control Movement
                                            {/snippet}
                                        </FormField>
                                        {#if effectMovementIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.scrollToRow ?? false, (v) => { if (v) addon.scrollToRow = v; else { delete addon.scrollToRow; delete addon.scrollToObject; delete addon.scrollObjectId; delete addon.scrollRowId; } }}
                                                    bind:expression={() => addon.varExpressions?.scrollToRow ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.scrollToRow = v; else delete addon.varExpressions.scrollToRow; }}
                                                    type="checkbox"
                                                    label="Scroll to Row"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'scrollToRow')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addon.scrollToObject ?? false, (v) => { if (v) { addon.scrollToObject = v; delete addon.scrollRowId; } else { delete addon.scrollToObject; delete addon.scrollObjectId; } }}
                                                        bind:expression={() => addon.varExpressions?.scrollToObject ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.scrollToObject = v; else delete addon.varExpressions.scrollToObject; }}
                                                        type="checkbox"
                                                        label="Scroll to Choice Instead"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    {#if showExprSubOptions(addon, 'scrollToObject')}
                                                        <Autocomplete
                                                            options={isBackpack ? getBackpackChoices() : getChoices()}
                                                            getOptionLabel={getChoiceLabel}
                                                            bind:value={addon.scrollObjectId}
                                                            label="Target Choice"
                                                            toggle={true}
                                                            showMenuWithNoInput={true}
                                                            textfield$variant="filled"
                                                            class="w-100 p-0"
                                                        />
                                                    {:else}
                                                        <Autocomplete
                                                            options={isBackpack ? getBackpackRows() : getRows()}
                                                            getOptionLabel={getRowLabel}
                                                            bind:value={addon.scrollRowId}
                                                            label="Target Row"
                                                            toggle={true}
                                                            showMenuWithNoInput={true}
                                                            textfield$variant="filled"
                                                            class="w-100 p-0"
                                                        />
                                                    {/if}
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.isFadeTransition ?? false, (v) => { if (v) { addon.isFadeTransition = v; addon.fadeTransitionColor = '#000000FF'; addon.fadeInTransitionTime = 250; addon.fadeOutTransitionTime = 250; } else { delete addon.isFadeTransition; delete addon.fadeTransitionColor; delete addon.fadeInTransitionTime; delete addon.fadeOutTransitionTime; } }}
                                                    bind:expression={() => addon.varExpressions?.isFadeTransition ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.isFadeTransition = v; else delete addon.varExpressions.isFadeTransition; }}
                                                    type="checkbox"
                                                    label="Trigger Fade Transition"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'isFadeTransition')}
                                                <div class="col-12 m-1 px-4">
                                                    <ColorVarField bind:value={() => addon.fadeTransitionColor ?? '#000000FF', (e) => addon.fadeTransitionColor = e} bind:expression={() => addon.varExpressions?.fadeTransitionColor ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.fadeTransitionColor = v; else delete addon.varExpressions.fadeTransitionColor; }} />
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    <VarField
                                                        bind:value={() => addon.fadeInTransitionTime ?? 0, (v) => addon.fadeInTransitionTime = v}
                                                        bind:expression={() => addon.varExpressions?.fadeInTransitionTime ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.fadeInTransitionTime = v; else delete addon.varExpressions.fadeInTransitionTime; }}
                                                        type="number"
                                                        label="Fade In Duration (ms)"
                                                        placeholder="Fade In Duration (ms)"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    <VarField
                                                        bind:value={() => addon.fadeOutTransitionTime ?? 0, (v) => addon.fadeOutTransitionTime = v}
                                                        bind:expression={() => addon.varExpressions?.fadeOutTransitionTime ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.fadeOutTransitionTime = v; else delete addon.varExpressions.fadeOutTransitionTime; }}
                                                        type="number"
                                                        label="Fade Out Duration (ms)"
                                                        placeholder="Fade Out Duration (ms)"
                                                    />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={effectSoundIsOpen} />
                                            {#snippet label()}
                                                Control Sound
                                            {/snippet}
                                        </FormField>
                                        {#if effectSoundIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.setBgmIsOn ?? false, (v) => { if (v) addon.setBgmIsOn = v; else { delete addon.setBgmIsOn; delete addon.bgmNoLoop; delete addon.bgmFadeIn; delete addon.bgmFadeInSec; delete addon.bgmFadeOut; delete addon.bgmFadeOutSec; delete addon.bgmId; delete addon.useAudioURL; } }}
                                                    bind:expression={() => addon.varExpressions?.setBgmIsOn ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.setBgmIsOn = v; else delete addon.varExpressions.setBgmIsOn; }}
                                                    type="checkbox"
                                                    label="Enable Background Music"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'setBgmIsOn')}
                                                <FormField class="col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => addon.useAudioURL ?? false, (e) => addon.useAudioURL = e} onchange={() => {
                                                        if (!addon.useAudioURL) {
                                                            delete addon.useAudioURL;
                                                        }
                                                    }} />
                                                    {#snippet label()}
                                                        Use External URL
                                                    {/snippet}
                                                </FormField>
                                                <FormField class="col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => addon.bgmNoLoop ?? false, (e) => addon.bgmNoLoop = e} onchange={() => {
                                                        if (!addon.bgmNoLoop) {
                                                            delete addon.bgmNoLoop;
                                                        }
                                                    }} />
                                                    {#snippet label()}
                                                        Do Not Loop Music
                                                    {/snippet}
                                                </FormField>
                                                <FormField class="col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => addon.bgmFadeIn ?? false, (e) => addon.bgmFadeIn = e} onchange={() => {
                                                        if (addon.bgmFadeIn) {
                                                            addon.bgmFadeInSec = 0;
                                                        } else {
                                                            delete addon.bgmFadeIn;
                                                            delete addon.bgmFadeInSec;
                                                        }
                                                    }} />
                                                    {#snippet label()}
                                                        Enable Fade In
                                                    {/snippet}
                                                </FormField>
                                                <FormField class="col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => addon.bgmFadeOut ?? false, (e) => addon.bgmFadeOut = e} onchange={() => {
                                                        if (addon.bgmFadeOut) {
                                                            addon.bgmFadeOutSec = 0;
                                                        } else {
                                                            delete addon.bgmFadeOut;
                                                            delete addon.bgmFadeOutSec;
                                                        }
                                                    }} />
                                                    {#snippet label()}
                                                        Enable Fade Out
                                                    {/snippet}
                                                </FormField>
                                                <div class="col-12 m-1 px-4">
                                                    {addon.useAudioURL ? 'Enter the audio file URL. Use the direct URL to the audio file, not a page or player link.' : 'Enter only the YouTube video ID (e.g., naktUDBaHuw), not the full URL.'}
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    {#if addon.bgmFadeIn}
                                                        <VarField
                                                            bind:value={() => addon.bgmFadeInSec ?? 0, (v) => addon.bgmFadeInSec = v}
                                                            bind:expression={() => addon.varExpressions?.bgmFadeInSec ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.bgmFadeInSec = v; else delete addon.varExpressions.bgmFadeInSec; }}
                                                            type="number"
                                                            label="Fade In Duration (ms)"
                                                            placeholder="Fade In Duration (ms)"
                                                        />
                                                    {/if}
                                                    {#if addon.bgmFadeOut}
                                                        <VarField
                                                            bind:value={() => addon.bgmFadeOutSec ?? 0, (v) => addon.bgmFadeOutSec = v}
                                                            bind:expression={() => addon.varExpressions?.bgmFadeOutSec ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.bgmFadeOutSec = v; else delete addon.varExpressions.bgmFadeOutSec; }}
                                                            type="number"
                                                            label="Fade Out Duration (ms)"
                                                            placeholder="Fade Out Duration (ms)"
                                                        />
                                                    {/if}
                                                    <Textfield bind:value={() => addon.bgmId ?? '', (e) => addon.bgmId = e} label={addon.useAudioURL ? 'Audio File URL' : 'Youtube Video ID'} variant="filled" />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.muteBgm ?? false, (v) => { if (v) addon.muteBgm = v; else delete addon.muteBgm; }}
                                                    bind:expression={() => addon.varExpressions?.muteBgm ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.muteBgm = v; else delete addon.varExpressions.muteBgm; }}
                                                    type="checkbox"
                                                    label="Mute Background Music"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.playSfxOnSelect ?? false, (v) => { if (v) addon.playSfxOnSelect = v; else { delete addon.playSfxOnSelect; delete addon.sfxOnSelectId; } }}
                                                    bind:expression={() => addon.varExpressions?.playSfxOnSelect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.playSfxOnSelect = v; else delete addon.varExpressions.playSfxOnSelect; }}
                                                    type="checkbox"
                                                    label="Play Sound Effect on Select"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'playSfxOnSelect')}
                                                <div class="col-12 m-1 px-2">
                                                    <Autocomplete
                                                        options={getSfxOptions()}
                                                        getOptionLabel={(opt) => opt ? `${opt.id} - ${opt.name}` : ''}
                                                        bind:value={() => sfxSelectOption, (v) => { if (v) addon.sfxOnSelectId = v.id; }}
                                                        label="Sound Effect (Select)"
                                                        toggle={true}
                                                        showMenuWithNoInput={true}
                                                        textfield$variant="filled"
                                                        class="w-100 p-0"
                                                    />
                                                </div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.playSfxOnDeselect ?? false, (v) => { if (v) addon.playSfxOnDeselect = v; else { delete addon.playSfxOnDeselect; delete addon.sfxOnDeselectId; } }}
                                                    bind:expression={() => addon.varExpressions?.playSfxOnDeselect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.playSfxOnDeselect = v; else delete addon.varExpressions.playSfxOnDeselect; }}
                                                    type="checkbox"
                                                    label="Play Sound Effect on Deselect"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'playSfxOnDeselect')}
                                                <div class="col-12 m-1 px-2">
                                                    <Autocomplete
                                                        options={getSfxOptions()}
                                                        getOptionLabel={(opt) => opt ? `${opt.id} - ${opt.name}` : ''}
                                                        bind:value={() => sfxDeselectOption, (v) => { if (v) addon.sfxOnDeselectId = v.id; }}
                                                        label="Sound Effect (Deselect)"
                                                        toggle={true}
                                                        showMenuWithNoInput={true}
                                                        textfield$variant="filled"
                                                        class="w-100 p-0"
                                                    />
                                                </div>
                                            {/if}
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={effectInteractionIsOpen} />
                                            {#snippet label()}
                                                Control Interaction
                                            {/snippet}
                                        </FormField>
                                        {#if effectInteractionIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.confirmIsOn ?? false, (v) => {
                                                        if (v) {
                                                            addon.confirmIsOn = v;
                                                            if (typeof addon.wordPromptText === 'undefined') addon.wordPromptText = '';
                                                        } else {
                                                            delete addon.confirmIsOn;
                                                            delete addon.wordPromptText;
                                                        }
                                                    }}
                                                    bind:expression={() => addon.varExpressions?.confirmIsOn ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.confirmIsOn = v; else delete addon.varExpressions.confirmIsOn; }}
                                                    type="checkbox"
                                                    label="Show Confirm Dialog"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.confirmOnDeselect ?? false, (v) => {
                                                        if (v) {
                                                            addon.confirmOnDeselect = v;
                                                            if (typeof addon.wordPromptTextDeselect === 'undefined') addon.wordPromptTextDeselect = '';
                                                        } else {
                                                            delete addon.confirmOnDeselect;
                                                            delete addon.wordPromptTextDeselect;
                                                        }
                                                    }}
                                                    bind:expression={() => addon.varExpressions?.confirmOnDeselect ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.confirmOnDeselect = v; else delete addon.varExpressions.confirmOnDeselect; }}
                                                    type="checkbox"
                                                    label="Show Confirm Dialog on Deselect"
                                                />
                                            </div>
                                            {#if showExprSubOptions(addon, 'confirmIsOn')}
                                                <div class="col-12 m-1 px-2">
                                                    <Textfield bind:value={() => addon.wordPromptText ?? '', (e) => addon.wordPromptText = e} label="Dialog Text (Select)" variant="filled" />
                                                </div>
                                            {/if}
                                            {#if showExprSubOptions(addon, 'confirmOnDeselect')}
                                                <div class="col-12 m-1 px-2">
                                                    <Textfield bind:value={() => addon.wordPromptTextDeselect ?? '', (e) => addon.wordPromptTextDeselect = e} label="Dialog Text (Deselect)" variant="filled" />
                                                </div>
                                            {/if}
                                            {#if showExprSubOptions(addon, 'confirmIsOn') || showExprSubOptions(addon, 'confirmOnDeselect')}
                                                <div class="b-line"></div>
                                            {/if}
                                        {/if}
                                    </div>
                                    {/if}
                                </AcdContent>
                            </Panel>
                            <Panel class="bordered-panel {panel04 ? 'on-top' : ''}" bind:open={panel04} variant="unelevated" conditionalRender={true}>
                                <Header class="p-0">
                                    - Miscellaneous
                                    {#snippet icon()}
                                        <IconButton toggle pressed={panel04} size="mini">
                                            <Icon class="mdi mdi-chevron-up" on></Icon>
                                            <Icon class="mdi mdi-chevron-down"></Icon>
                                        </IconButton>
                                    {/snippet}
                                </Header>
                                <AcdContent style="overflow:visible">
                                    {#if panel04}
                                    <div class:disabled={addon.isActive} class="row gy-3">
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={miscModificationsIsOpen} />
                                            {#snippet label()}
                                                Control Modifications
                                            {/snippet}
                                        </FormField>
                                        {#if miscModificationsIsOpen}
                                            <div class="col-12 m-1 px-2">
                                                <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Variable Modifications (on select)</div>
                                                <ObjectVariableModification scopeEntity={addonRaw} bind:modifications={() => addonRaw.variableModifications ?? [], (e) => addonRaw.variableModifications = e} />
                                            </div>
                                            <div class="b-line"></div>
                                            <div class="col-12 m-1 px-2">
                                                <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Batch Modifications (on select)</div>
                                                <CustomChipInput acValue={addonRaw.batchModificationIds ?? []} acOptions={batchModificationIds} inputLabel="Batch Modification IDs" selectProp={addonRaw} />
                                            </div>
                                            {#if addonRaw.batchModificationIds && addonRaw.batchModificationIds.length > 0}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addonRaw.batchModificationsRandomIsOn ?? false, (v) => { if (v) { addonRaw.batchModificationsRandomIsOn = v; addonRaw.batchModificationsRandomCount = addonRaw.batchModificationsRandomCount ?? 1; } else { delete addonRaw.batchModificationsRandomIsOn; delete addonRaw.batchModificationsRandomCount; } }}
                                                        bind:expression={() => addonRaw.varExpressions?.batchModificationsRandomIsOn ?? '', (v) => { if (!addonRaw.varExpressions) addonRaw.varExpressions = {}; if (v) addonRaw.varExpressions.batchModificationsRandomIsOn = v; else delete addonRaw.varExpressions.batchModificationsRandomIsOn; }}
                                                        type="checkbox"
                                                        label="Random Selection"
                                                    />
                                                </div>
                                                {#if addonRaw.batchModificationsRandomIsOn}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => addonRaw.batchModificationsRandomCount ?? 1, (v) => addonRaw.batchModificationsRandomCount = v}
                                                            bind:expression={() => addonRaw.varExpressions?.batchModificationsRandomCount ?? '', (v) => { if (!addonRaw.varExpressions) addonRaw.varExpressions = {}; if (v) addonRaw.varExpressions.batchModificationsRandomCount = v; else delete addonRaw.varExpressions.batchModificationsRandomCount; }}
                                                            type="number"
                                                            label="Number of Random Batch Modifications"
                                                        />
                                                    </div>
                                                {/if}
                                            {/if}
                                            <div class="b-line"></div>
                                            <div class="col-12 m-1 px-2">
                                                <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Batch Modifications (on deselect)</div>
                                                <CustomChipInput acValue={addonRaw.batchModificationIdsOnDeselect ?? []} acOptions={batchModificationIds} inputLabel="Batch Modification IDs" selectProp={addonRaw} />
                                            </div>
                                            {#if addonRaw.batchModificationIdsOnDeselect && addonRaw.batchModificationIdsOnDeselect.length > 0}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => addonRaw.batchModificationsRandomIsOnDeselect ?? false, (v) => { if (v) { addonRaw.batchModificationsRandomIsOnDeselect = v; addonRaw.batchModificationsRandomCountDeselect = addonRaw.batchModificationsRandomCountDeselect ?? 1; } else { delete addonRaw.batchModificationsRandomIsOnDeselect; delete addonRaw.batchModificationsRandomCountDeselect; } }}
                                                        bind:expression={() => addonRaw.varExpressions?.batchModificationsRandomIsOnDeselect ?? '', (v) => { if (!addonRaw.varExpressions) addonRaw.varExpressions = {}; if (v) addonRaw.varExpressions.batchModificationsRandomIsOnDeselect = v; else delete addonRaw.varExpressions.batchModificationsRandomIsOnDeselect; }}
                                                        type="checkbox"
                                                        label="Random Selection (Deselect)"
                                                    />
                                                </div>
                                                {#if addonRaw.batchModificationsRandomIsOnDeselect}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => addonRaw.batchModificationsRandomCountDeselect ?? 1, (v) => addonRaw.batchModificationsRandomCountDeselect = v}
                                                            bind:expression={() => addonRaw.varExpressions?.batchModificationsRandomCountDeselect ?? '', (v) => { if (!addonRaw.varExpressions) addonRaw.varExpressions = {}; if (v) addonRaw.varExpressions.batchModificationsRandomCountDeselect = v; else delete addonRaw.varExpressions.batchModificationsRandomCountDeselect; }}
                                                            type="number"
                                                            label="Number of Random Batch Modifications (Deselect)"
                                                        />
                                                    </div>
                                                {/if}
                                            {/if}
                                            <div class="b-line"></div>
                                        {/if}
                                        <FormField class="col-12 m-1 p-0">
                                            <Checkbox bind:checked={viewerButtonsIsOpen} />
                                            {#snippet label()}
                                                Show Viewer Buttons
                                            {/snippet}
                                        </FormField>
                                        {#if viewerButtonsIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.backpackBtnRequirement ?? false, (v) => { if (v) { addon.backpackBtnRequirement = v; app.hideBackpackBtn += 1; } else { delete addon.backpackBtnRequirement; app.hideBackpackBtn -= 1; } }}
                                                    bind:expression={() => addon.varExpressions?.backpackBtnRequirement ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.backpackBtnRequirement = v; else delete addon.varExpressions.backpackBtnRequirement; }}
                                                    type="checkbox"
                                                    label="Must Be Selected to Show Backpack Button"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => addon.buildFormBtnRequirement ?? false, (v) => { if (v) addon.buildFormBtnRequirement = v; else delete addon.buildFormBtnRequirement; }}
                                                    bind:expression={() => addon.varExpressions?.buildFormBtnRequirement ?? '', (v) => { if (!addon.varExpressions) addon.varExpressions = {}; if (v) addon.varExpressions.buildFormBtnRequirement = v; else delete addon.varExpressions.buildFormBtnRequirement; }}
                                                    type="checkbox"
                                                    label="Must Be Selected to Show Build Form Button"
                                                />
                                            </div>
                                        {/if}
                                    </div>
                                    {/if}
                                </AcdContent>
                            </Panel>
                        </Accordion>
                    </AcdContent>
                </Panel>
            {/if}
        </Accordion>
    </div>
{:else}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
<div class={addonWidthClass()} style="{addonContainerStyle}{addonBottomOverlapStyle}">
    <div class="text-center addon{addon.id ? ` addon-${addon.id}` : ''} w-100{addonBackgroundLayer ? ' addon-has-bg-layer' : ''}" data-addon-index={typeof index === 'number' ? index : undefined} bind:this={addonElement} bind:clientWidth={addonClientWidth} bind:clientHeight={addonClientHeight} style="{addonBackground}{addonLayerBorderInsetStyle}{shouldFillHeight ? 'height: 100%;' : ''}" onclickcapture={addon.isSelectable ? (e) => activateObject(addon as SelectableAddon, row, e, true) : undefined}>
        {#if addonBorderOverlayLayer}
            <div style={addonBorderOverlayLayer}></div>
        {/if}
        <div class="w-100" style="{addonFilter}{shouldFillHeight ? 'height: 100%;' : ''}">
        {#if addonBackgroundLayer}
            <div class="addon-bg-layer" style={addonBackgroundLayer}></div>
        {/if}
        {#if addonBackgroundOverlayLayer}
            <div style={addonBackgroundOverlayLayer}></div>
        {/if}
        <div class="w-100" style="{addonBackdropFilter}{shouldFillHeight ? 'height: 100%;' : ''}">
        {#if addon.template === 1 || addon.template === 4 || addon.template === 5}
            <div>
                {#if addon.template === 1 && addon.image && !row.addonImageRemoved}
                    <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                        {#if addon.imageSourceTooltip}
                            <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {:else}
                            <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {/if}
                        {#if addonImageOverlayStyle}
                            <div style={addonImageOverlayStyle}></div>
                        {/if}
                        {#if addonImageSharedOverlayStyle}
                            <div style={addonImageSharedOverlayStyle}></div>
                        {/if}
                    </div>
                {/if}
                {#if addon.title !== '' && !row.addonTitleRemoved}
                    {#key addonTitleKey}
                        <LayeredRichText
                            tag="h3"
                            className="m-0"
                            dualLayer={addonTitleDualLayer}
                            style={addonTitle}
                            fillStyle={addonTitle}
                            outlineStyle={addonTitleOutline}
                            html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                        />
                    {/key}
                {/if}
                {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                    <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                {/if}
                {#if !row.objectScoreRemoved}
                    {#if choice.showScoreInAddon && isFirst}
                        {#each choice.scores as score}
                            <ObjectScore score={score} row={row} choice={choice} />
                        {/each}
                    {/if}
                    {#if addon.scores}
                        {#each addon.scores as score}
                            <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                        {/each}
                    {/if}
                {/if}
                {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                    <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                {/if}
                {#if !row.objectRequirementRemoved}
                    {#if choice.showReqInAddon && isFirst}
                        {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                                <div class="col req text-prewrap" style={scoreText}>
                                    {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                                </div>
                        {/each}
                        {#each choice.requireds as required}
                            <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                        {/each}
                    {/if}
                    {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                            <div class="col req text-prewrap" style={scoreText}>
                                {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                            </div>
                    {/each}
                    {#each addon.requireds as required}
                        <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                    {/each}
                {/if}
                {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                    <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                {/if}
                {#if addon.template === 5 && addon.image && !row.addonImageRemoved}
                    <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                        {#if addon.imageSourceTooltip}
                            <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {:else}
                            <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {/if}
                        {#if addonImageOverlayStyle}
                            <div style={addonImageOverlayStyle}></div>
                        {/if}
                        {#if addonImageSharedOverlayStyle}
                            <div style={addonImageSharedOverlayStyle}></div>
                        {/if}
                    </div>
                {/if}
                {#if addon.text !== '' && !row.addonTextRemoved}
                    {#key addonTextKey}
                        <LayeredRichText
                            tag="p"
                            className="mb-0"
                            dualLayer={addonTextDualLayer}
                            style={addonText}
                            fillStyle={addonText}
                            outlineStyle={addonTextOutline}
                            html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                        />
                    {/key}
                {/if}
                {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                    <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                {/if}
                {#if addon.template === 4 && addon.image && !row.addonImageRemoved}
                    <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                        {#if addon.imageSourceTooltip}
                            <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {:else}
                            <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                        {/if}
                        {#if addonImageOverlayStyle}
                            <div style={addonImageOverlayStyle}></div>
                        {/if}
                        {#if addonImageSharedOverlayStyle}
                            <div style={addonImageSharedOverlayStyle}></div>
                        {/if}
                    </div>
                {/if}
                {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                    <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                {/if}
            </div>
        {:else}
            <div class="row m-0 p-0 w-100">
                {#if addon.template === 2 || addon.template === 7 || addon.template === 9}
                    <div class="col p-0 text-center d-flex flex-column" style="max-width: {addonImageBoxWidth}%; justify-content: {addon.template === 9 ? 'flex-end' : addon.template === 7 ? 'center' : 'flex-start'};">
                        {#if addon.image && !row.addonImageRemoved}
                            <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                                {#if addon.imageSourceTooltip}
                                    <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                                {#if addonImageOverlayStyle}
                                    <div style={addonImageOverlayStyle}></div>
                                {/if}
                                {#if addonImageSharedOverlayStyle}
                                    <div style={addonImageSharedOverlayStyle}></div>
                                {/if}
                            </div>
                        {/if}
                    </div>
                    <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                        {#if addon.title !== '' && !row.addonTitleRemoved}
                            {#key addonTitleKey}
                                <LayeredRichText
                                    tag="h2"
                                    className="mb-0"
                                    dualLayer={addonTitleDualLayer}
                                    style={addonTitle}
                                    fillStyle={addonTitle}
                                    outlineStyle={addonTitleOutline}
                                    html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                                />
                            {/key}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if !row.objectScoreRemoved}
                            {#if choice.showScoreInAddon && isFirst}
                                {#each choice.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} />
                                {/each}
                            {/if}
                            {#if addon.scores}
                                {#each addon.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                                {/each}
                            {/if}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if !row.objectRequirementRemoved}
                            {#if choice.showReqInAddon && isFirst}
                                {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                                        <div class="col req text-prewrap" style={scoreText}>
                                            {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                                        </div>
                                {/each}
                            {#each choice.requireds as required}
                                <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                            {/each}
                        {/if}
                        {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                                <div class="col req text-prewrap" style={scoreText}>
                                    {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                                </div>
                        {/each}
                        {#each addon.requireds as required}
                            <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                        {/each}
                    {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if addon.text !== '' && !row.addonTextRemoved}
                            {#key addonTextKey}
                                <LayeredRichText
                                    tag="p"
                                    className="mb-0"
                                    dualLayer={addonTextDualLayer}
                                    style={addonText}
                                    fillStyle={addonText}
                                    outlineStyle={addonTextOutline}
                                    html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                                />
                            {/key}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                    </div>
                {:else if addon.template === 3 || addon.template === 6 || addon.template === 8}
                    <div class="col p-0 text-center" style="max-width: {100 - addonImageBoxWidth}%">
                        {#if addon.title !== '' && !row.addonTitleRemoved}
                            {#key addonTitleKey}
                                <LayeredRichText
                                    tag="h2"
                                    className="mb-0"
                                    dualLayer={addonTitleDualLayer}
                                    style={addonTitle}
                                    fillStyle={addonTitle}
                                    outlineStyle={addonTitleOutline}
                                    html={DOMPurify.sanitize(addonTitleKey, sanitizeArg)}
                                />
                            {/key}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if !row.objectScoreRemoved}
                            {#if choice.showScoreInAddon && isFirst}
                                {#each choice.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} />
                                {/each}
                            {/if}
                            {#if addon.scores}
                                {#each addon.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} addon={addon} />
                                {/each}
                            {/if}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if !row.objectRequirementRemoved}
                            {#if choice.showReqInAddon && isFirst}
                                {#each choiceScriptReqTitles as choiceScriptReqTitle, choiceScriptReqIdx (`${choiceScriptReqIdx}:${choiceScriptReqTitle}`)}
                                        <div class="col req text-prewrap" style={scoreText}>
                                            {@html DOMPurify.sanitize(choiceScriptReqTitle, sanitizeArg)}
                                        </div>
                                {/each}
                            {#each choice.requireds as required}
                                <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                            {/each}
                        {/if}
                        {#each addonScriptReqTitles as addonScriptReqTitle, addonScriptReqIdx (`${addonScriptReqIdx}:${addonScriptReqTitle}`)}
                                <div class="col req text-prewrap" style={scoreText}>
                                    {@html DOMPurify.sanitize(addonScriptReqTitle, sanitizeArg)}
                                </div>
                        {/each}
                        {#each addon.requireds as required}
                            <ObjectRequired required={required} scoreText={scoreText} data={choiceRaw} />
                        {/each}
                    {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                        {#if addon.text !== '' && !row.addonTextRemoved}
                            {#key addonTextKey}
                                <LayeredRichText
                                    tag="p"
                                    className="mb-0"
                                    dualLayer={addonTextDualLayer}
                                    style={addonText}
                                    fillStyle={addonText}
                                    outlineStyle={addonTextOutline}
                                    html={DOMPurify.sanitize(addonTextKey, sanitizeArg)}
                                />
                            {/key}
                        {/if}
                        {#if addon.isSelectableMultiple && multiChoiceCounter && (multiChoiceStyle.multiChoiceCounterPosition === 3 || multiChoiceStyle.multiChoiceCounterPosition === 4)}
                            <ObjectMultiChoice isEnabled={!!isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} addon={addon as SelectableAddon} selectedOneMore={() => selectedOneMore(addon as SelectableAddon, row, options)} selectedOneLess={() => selectedOneLess(addon as SelectableAddon, row, options)} />
                        {/if}
                    </div>
                    <div class="col p-0 text-center d-flex flex-column" style="max-width: {addonImageBoxWidth}%; justify-content: {addon.template === 8 ? 'flex-end' : addon.template === 6 ? 'center' : 'flex-start'};">
                        {#if addon.image && !row.addonImageRemoved}
                            <div bind:this={addonImageElement} bind:clientWidth={addonImageClientWidth} bind:clientHeight={addonImageClientHeight} style={addonImageWrap}>
                                {#if addon.imageSourceTooltip}
                                    <img use:tooltip={addon.imageSourceTooltip} oncontextmenu={copyTooltip} use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img use:stableImageSrc={addon.image} style={addonImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                                {#if addonImageOverlayStyle}
                                    <div style={addonImageOverlayStyle}></div>
                                {/if}
                                {#if addonImageSharedOverlayStyle}
                                    <div style={addonImageSharedOverlayStyle}></div>
                                {/if}
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        {/if}
        </div>
        </div>
</div>
</div>
{/if}

<script lang="ts">
    import { stableImageSrc } from '$lib/common/stableImage';
    import Accordion, { Panel, Header, Content as AcdContent} from '$lib/custom/accordion';
    import Autocomplete from '$lib/custom/autocomplete/Autocomplete.svelte';
    import Button, { Label } from '@smui/button';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import DOMPurify from 'dompurify';
    import FormField from '@smui/form-field';
    import IconButton, { Icon } from '@smui/icon-button';
    import ObjectInlineScriptRequirements from './ObjectInlineScriptRequirements.svelte';
    import ObjectRequired from './ObjectRequired.svelte';
    import ObjectVariableModification from './ObjectVariableModification.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import LayeredRichText from '$lib/common/LayeredRichText.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app as appRaw, checkRequirements, checkAllScriptRequirements, dlgVariables, getStyling, replaceText, sanitizeArg, snackbarVariables, hexToRgba, winWidth, objectWidthToNum, imgDialog, generateObjectId, scoreSet, getPointTypes, getPointTypeLabel, getRowLabel, getChoiceLabel, getGroups, getGroupLabel, getBackpackRows, getRows, getBackpackChoices, getChoices, getVariables, objectWidths, getWords, generateScoreId, selectableAddonItems, choiceMap, selectedOneMore, deselectObject, selectObject, checkDupId, closestByClassPrefix, selectedOneLess, getBackpackSelectables, getSelectables, tmpActivatedMap, checkScriptRequirement, resolveField, getExpressionProxy, getBatchVariableModificationIds, buildGradientBackground, buildBorderCss, buildTextAdvancedStyles, buildTextAdvancedOutlineStyles, shouldUseDualLayerText, getResolvedStyling, toBackgroundFillCss, buildColorOrGradientTextCss, getImageSamplingNearestForField, resolveDynamicTextScale, menuVariables, removeAnchor, clearClipboard, exportData } from '$lib/store/store.svelte';
    import { getRequirementScriptCount } from '$lib/store/requirementScripts';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { buildVignetteInsetShadow, buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import { perfMeasure } from '$lib/store/perfMetrics';
    import { buildInverseFilterDeclaration } from '$lib/viewer/filterBypass';
    import type { Choice, Row, Addon, SelectableAddon, ChoiceOptions, BgStyles, Filters } from '$lib/store/types';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';
    import Tiptap from '$lib/store/Tiptap.svelte';
    import ObjectScore from './ObjectScore.svelte';
    import ObjectMultiChoice from './ObjectMultiChoice.svelte';
    import { tick } from 'svelte';

    let { isEditModeOn = false, addon: addonRaw, row: rowRaw, choice: choiceRaw, bCreatorMode, isEnabled, windowWidth = 0, preloadImages = false, index, isFirst, isBackpack = false, fillContainerHeight = false, fillSelectableSpace = false, choiceClientWidth = 0, choiceClientHeight = 0, mainDiv, useChoiceLayerFilterMode = false, useChoiceLayerFilterClipping = false, onOpenRequirementTypeChooser, onOpenRequirementMenu, disableUniqueIds = false }: { isEditModeOn?: boolean; addon: Addon | SelectableAddon; row: Row; choice: Choice; bCreatorMode: boolean; isEnabled?: boolean, windowWidth?: number, preloadImages?: boolean, index?: number, isFirst?: boolean, isBackpack?: boolean; fillContainerHeight?: boolean; fillSelectableSpace?: boolean; choiceClientWidth?: number; choiceClientHeight?: number; mainDiv?: HTMLDivElement; useChoiceLayerFilterMode?: boolean; useChoiceLayerFilterClipping?: boolean; onOpenRequirementTypeChooser?: (target: any) => void; onOpenRequirementMenu?: (target: any, orReq?: boolean) => void; disableUniqueIds?: boolean } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    let choice = $derived(getExpressionProxy(choiceRaw));
    let addon = $derived(getExpressionProxy(addonRaw));
    let addonRequirementScriptCount = $derived.by(() => getRequirementScriptCount(addonRaw));
    let shouldFillHeight = $derived(!!fillContainerHeight || !!fillSelectableSpace);
    let addonContainerStyle = $derived.by(() => {
        const styles = ['position: relative;'];
        if (fillContainerHeight) styles.push('height: 100%;');
        if (fillSelectableSpace) styles.push('flex: 1 1 0; width: 100%; max-width: 100%;');
        return styles.join(' ');
    });
    let batchModificationIds = $derived(getBatchVariableModificationIds(addonRaw));
    function showExprSubOptions(entity: any, field: string) {
        return !!entity?.varExpressions?.[field] || !!entity?.[field];
    }

    function hasAddonFunctionEnabled(fields: string[]) {
        return fields.some((field) => showExprSubOptions(addonRaw, field));
    }

    if (addonRaw.varExpressions) {
        delete addonRaw.varExpressions.variableModifications;
        delete addonRaw.varExpressions.batchModificationIds;
        delete addonRaw.varExpressions.batchModificationIdsOnDeselect;
    }

    function hasReselectTriggerConfig(entity: any): boolean {
        return typeof entity?.reselectOnSelect !== 'undefined'
            || typeof entity?.reselectOnDeselect !== 'undefined'
            || !!entity?.varExpressions?.reselectOnSelect
            || !!entity?.varExpressions?.reselectOnDeselect;
    }

    function getReselectOnSelectValue(entity: any): boolean {
        if (typeof entity?.reselectOnSelect !== 'undefined') return !!entity.reselectOnSelect;
        return !hasReselectTriggerConfig(entity);
    }

    const templates = [{
        text: "Image Top",
        value: 1
    }, {
        text: "Image Left",
        value: 2
    }, {
        text: "Image Right",
        value: 3
    }, {
        text: "Image Bottom",
        value: 4
    }, {
        text: "Image Center",
        value: 5
    }, {
        text: "Image Right Center",
        value: 6
    }, {
        text: "Image Left Center",
        value: 7
    }, {
        text: "Image Right Bottom",
        value: 8
    }, {
        text: "Image Left Bottom",
        value: 9
    }];
    const addonWidths = [{
        text: '1 per row',
        value: 'col-12'
    }, {
        text: '11/12',
        value: 'col-sm-11'
    }, {
        text: '10/12',
        value: 'col-sm-10'
    }, {
        text: '9/12',
        value: 'col-sm-9'
    }, {
        text: '8/12',
        value: 'col-sm-8'
    }, {
        text: '7/12',
        value: 'col-sm-7'
    }, {
        text: '2 per row',
        value: 'col-sm-6'
    }, {
        text: '5/12',
        value: 'col-sm-5'
    }, {
        text: '3 per row',
        value: 'col-md-4'
    }, {
        text: '4 per row',
        value: 'col-md-3'
    }, {
        text: '5 per row',
        value: 'w-20'
    }, {
        text: '6 per row',
        value: 'col-lg-2'
    }, {
        text: '7 per row',
        value: 'w-14'
    }, {
        text: '8 per row',
        value: 'w-12'
    }, {
        text: '9 per row',
        value: 'w-11'
    }, {
        text: '10 per row',
        value: 'w-10'
    }, {
        text: '11 per row',
        value: 'w-9'
    }, {
        text: '12 per row',
        value: 'col-xl-1'
    }];
    const discountOperators = [{
        text: '+ Plus',
        value: '1'
    }, {
        text: '- Minus',
        value: '2'
    }, {
        text: '× Multiply',
        value: '3'
    }, {
        text: '÷ Divide',
        value: '4'
    }, {
        text: '= Assignment',
        value: '5'
    }];
    const hideContentText = ['Title of Choice', 'Image of Choice', 'Text of Choice', 'Score of Choice', 'Requirement of Choice', 'Title of Addon', 'Image of Addon', 'Text of Addon'];
    const hideContentValue = ['1', '2', '3', '4', '5', '6', '7', '8'];
    const variableTypes = [{
        text: 'True',
        value: '1'
    }, {
        text: 'False',
        value: '2'
    }, {
        text: 'Toggle',
        value: '3'
    }];
    const linkedObjects: string[] = [];
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: bCreatorMode, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};
    let addonId = '';
    let width = $state(0);
    let reqCol = $derived.by(() => {
        if (width > 400) return 'col-6';
        else return 'col-12';
    });
    let col6 = $derived.by(() => {
        if (width > 278) return 'col-6';
        else return 'col-12';
    });
    let panelScore = $state(false);
    let panelReq = $state(false);
    let panel01 = $state(false);
    let panel02 = $state(false);
    let panel03 = $state(false);
    let panel04 = $state(false);
    let thisChoiceSelectionIsOpen = $state(false);
    let thisChoiceUsageIsOpen = $state(false);
    let thisChoiceStylingIsOpen = $state(false);
    let otherChoiceSelectionIsOpen = $state(false);
    let otherChoiceStylingIsOpen = $state(false);
    let effectMovementIsOpen = $state(false);
    let effectSoundIsOpen = $state(false);
    let effectInteractionIsOpen = $state(false);
    let miscModificationsIsOpen = $state(false);
    let viewerButtonsIsOpen = $state(false);
    let panel01SectionsInitialized = $state(false);
    let panel02SectionsInitialized = $state(false);
    let panel03SectionsInitialized = $state(false);
    let panel04SectionsInitialized = $state(false);
    let prevPanel01Open = $state(false);
    let prevPanel02Open = $state(false);
    let prevPanel03Open = $state(false);
    let prevPanel04Open = $state(false);

    $effect(() => {
        if (panel04) {
            if (!addonRaw.batchModificationIds) addonRaw.batchModificationIds = [];
            if (!addonRaw.batchModificationIdsOnDeselect) addonRaw.batchModificationIdsOnDeselect = [];
        }
    });

    $effect(() => {
        const wasOpen = prevPanel01Open;
        prevPanel01Open = panel01;
        if (!panel01 || wasOpen || panel01SectionsInitialized) return;
        panel01SectionsInitialized = true;

        thisChoiceSelectionIsOpen = hasAddonFunctionEnabled([
            'isSelectableMultiple',
            'isNotSelectable',
            'requireFulfillableScore',
            'selectOnce',
            'isAutoActive'
        ]);
        thisChoiceUsageIsOpen = hasAddonFunctionEnabled([
            'notDeselectedByClean',
            'isNotResult',
            'isNotSearchable',
            'isSelectDelayed',
            'isImageUpload',
            'customTextfieldIsOn',
            'deselectParent'
        ]);
        thisChoiceStylingIsOpen = hasAddonFunctionEnabled([
            'showScoreInAddon',
            'showReqInAddon'
        ]) || !!(addonRaw.varExpressions?.hidden || (typeof addonRaw.hidden !== 'undefined' && addonRaw.hidden !== '1'));
    });

    $effect(() => {
        const wasOpen = prevPanel02Open;
        prevPanel02Open = panel02;
        if (!panel02 || wasOpen || panel02SectionsInitialized) return;
        panel02SectionsInitialized = true;

        otherChoiceSelectionIsOpen = hasAddonFunctionEnabled([
            'cleanACtivatedOnSelect',
            'activateOtherChoice',
            'deactivateOtherChoice',
            'reselectChoices'
        ]);
        otherChoiceStylingIsOpen = hasAddonFunctionEnabled([
            'duplicateRow',
            'isContentHidden',
            'showAllAddons',
            'changeTemplates'
        ]);
    });

    $effect(() => {
        const wasOpen = prevPanel03Open;
        prevPanel03Open = panel03;
        if (!panel03 || wasOpen || panel03SectionsInitialized) return;
        panel03SectionsInitialized = true;

        effectMovementIsOpen = hasAddonFunctionEnabled([
            'scrollToRow',
            'isFadeTransition'
        ]);
        effectSoundIsOpen = hasAddonFunctionEnabled([
            'setBgmIsOn',
            'muteBgm',
            'playSfxOnSelect',
            'playSfxOnDeselect'
        ]);
        effectInteractionIsOpen = hasAddonFunctionEnabled([
            'confirmIsOn',
            'confirmOnDeselect'
        ]);
    });

    $effect(() => {
        const wasOpen = prevPanel04Open;
        prevPanel04Open = panel04;
        if (!panel04 || wasOpen || panel04SectionsInitialized) return;
        panel04SectionsInitialized = true;

        miscModificationsIsOpen = !!(
            (addonRaw.variableModifications && addonRaw.variableModifications.length > 0)
            || (addonRaw.batchModificationIds && addonRaw.batchModificationIds.length > 0)
            || addonRaw.batchModificationsRandomIsOn
            || typeof addonRaw.batchModificationsRandomCount !== 'undefined'
            || (addonRaw.batchModificationIdsOnDeselect && addonRaw.batchModificationIdsOnDeselect.length > 0)
            || addonRaw.batchModificationsRandomIsOnDeselect
            || typeof addonRaw.batchModificationsRandomCountDeselect !== 'undefined'
        );
        viewerButtonsIsOpen = hasAddonFunctionEnabled([
            'backpackBtnRequirement',
            'buildFormBtnRequirement'
        ]);
    });

    function getSfxOptions() {
        return app.musicSettings?.soundEffects ?? [];
    }

    let sfxSelectOption = $derived.by(() => {
        const sfxList = getSfxOptions();
        return sfxList.find(s => s.id === addon.sfxOnSelectId) ?? null;
    });

    let sfxDeselectOption = $derived.by(() => {
        const sfxList = getSfxOptions();
        return sfxList.find(s => s.id === addon.sfxOnDeselectId) ?? null;
    });
    
    let isActive = $derived(typeof choice !== 'undefined' ? choice.isActive : false);
    let addonImageStyle = $derived(getStyling('privateAddonImageIsOn', row, choice));
    let addonStyle = $derived(getStyling('privateAddonIsOn', row, choice));
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row, choice));
    let foregroundOwnerStyle = $derived(getStyling('privateForegroundIsOn', row, choice));
    let foregroundStyle = $derived.by(() => {
        const raw = foregroundOwnerStyle?.foreground;
        if (!raw || typeof raw !== 'object') return null;
        return getExpressionProxy(raw, raw);
    });
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let addonEnabled = $derived(checkRequirements(addon.requireds) && checkAllScriptRequirements(addon, undefined, choiceRaw));
    let addonTitleKey = $derived(replaceText(addon.title, choiceRaw));
    let addonTextKey = $derived(replaceText(addon.text, choiceRaw));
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
    function getScriptReqTitles(entity: { requirementScript?: any; requirementScripts?: any[] }) {
        const result: string[] = [];
        const allScripts = [];
        if (entity.requirementScript) allScripts.push(entity.requirementScript);
        if (entity.requirementScripts) allScripts.push(...entity.requirementScripts);
        for (const rs of allScripts) {
            if (shouldShowScriptReqText(rs)) {
                const txt = getScriptReqText(rs);
                if (txt) result.push(txt);
            }
        }
        return result;
    }
    let choiceScriptReqTitles = $derived.by(() => {
        return getScriptReqTitles(choice);
    });
    let addonScriptReqTitles = $derived.by(() => {
        return getScriptReqTitles(addon);
    });
    let addonElement = $state<HTMLDivElement | null>(null);
    let addonImageElement = $state<HTMLDivElement | null>(null);
    let addonClientWidth = $state(0);
    let addonClientHeight = $state(0);
    let addonImageClientWidth = $state(0);
    let addonImageClientHeight = $state(0);
    const resolveNumericStyle = (value: unknown, fallback: number): number => {
        if (value === null || typeof value === 'undefined') return fallback;
        if (typeof value === 'string' && value.trim() === '') return fallback;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    };
    let addonImageBoxWidth = $derived(resolveNumericStyle(addonImageStyle.addonImageBoxWidth, 50));
    const sharedObjectBgImageMetrics: Record<string, { width: number; height: number }> = (() => {
        const root = globalThis as any;
        if (!root.__iccSharedObjectBgImageMetrics) root.__iccSharedObjectBgImageMetrics = {};
        return root.__iccSharedObjectBgImageMetrics as Record<string, { width: number; height: number }>;
    })();
    const sharedObjectBgImageLoading: Set<string> = (() => {
        const root = globalThis as any;
        if (!root.__iccSharedObjectBgImageLoading) root.__iccSharedObjectBgImageLoading = new Set<string>();
        return root.__iccSharedObjectBgImageLoading as Set<string>;
    })();
    let sharedObjectBgVersion = $state(0);
    let lastStableAddonRect: DOMRect | null = null;
    let lastSharedAddonRegionRect: DOMRect | null = null;
    let multiChoiceCounter = $derived.by(() => {
        if (addon.hideMultipleCounter) {
            return isEnabled;
        }

        return true;
    });

    function addonRequirementsMetForDisplay(candidate: Addon | SelectableAddon): boolean {
        return checkRequirements(candidate.requireds)
            && checkAllScriptRequirements(candidate, undefined, choiceRaw)
            && (!candidate.requirementScript || checkScriptRequirement(candidate.requirementScript, undefined, choiceRaw));
    }
    function shouldDisplayAddonForSharedBg(candidate: Addon | SelectableAddon): boolean {
        return app.showAllAddons > 0 || ((!candidate.hideAddon || choice.isActive) && (candidate.showAddon || addonRequirementsMetForDisplay(candidate)));
    }
    type AddonFilterStateForOverlap = 'required' | 'selected' | 'unselected';
    function getAddonFilterStateForOverlap(candidate: Addon | SelectableAddon): AddonFilterStateForOverlap {
        if (!isEnabled) return 'required';
        if (!addonRequirementsMetForDisplay(candidate)) return 'required';
        if (candidate.isSelectable) return candidate.isActive ? 'selected' : 'unselected';
        return choice.isActive ? 'selected' : 'unselected';
    }
    let hasMixedVisibleAddonFilterStates = $derived.by(() => {
        const allAddons = choice?.addons;
        if (!allAddons || allAddons.length < 2) return false;

        let firstState: AddonFilterStateForOverlap | null = null;
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (!shouldDisplayAddonForSharedBg(candidate)) continue;
            const state = getAddonFilterStateForOverlap(candidate);
            if (firstState === null) {
                firstState = state;
                continue;
            }
            if (state !== firstState) return true;
        }
        return false;
    });
    let isLastVisibleAddon = $derived.by(() => {
        const allAddons = choice?.addons;
        if (!allAddons || allAddons.length === 0) return true;

        const visibleInRenderOrder: (Addon | SelectableAddon)[] = [];
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (candidate?.isSelectable === true) continue;
            if (shouldDisplayAddonForSharedBg(candidate)) visibleInRenderOrder.push(candidate);
        }
        for (let i = 0; i < allAddons.length; i++) {
            const candidate = allAddons[i];
            if (candidate?.isSelectable !== true) continue;
            if (shouldDisplayAddonForSharedBg(candidate)) visibleInRenderOrder.push(candidate);
        }
        if (visibleInRenderOrder.length === 0) return true;

        const lastVisibleAddon = visibleInRenderOrder[visibleInRenderOrder.length - 1];
        if (lastVisibleAddon === addon) return true;

        if (!!lastVisibleAddon?.isSelectable === !!addon?.isSelectable) {
            const lastId = String(lastVisibleAddon?.id ?? '').trim();
            const curId = String(addon?.id ?? '').trim();
            if (lastId && curId && lastId === curId) return true;
        }
        return false;
    });
    let addonBottomOverlapEnabled = $derived.by(() => {
        const legacy = getOptionBool((addonStyle as any).addonBottomOverlapIsOn, false);
        if (addon?.isSelectable) {
            if (Object.prototype.hasOwnProperty.call(addonStyle as any, 'addonBottomOverlapSelectableIsOn')) {
                return getOptionBool((addonStyle as any).addonBottomOverlapSelectableIsOn, legacy);
            }
        } else {
            if (Object.prototype.hasOwnProperty.call(addonStyle as any, 'addonBottomOverlapNonSelectableIsOn')) {
                return getOptionBool((addonStyle as any).addonBottomOverlapNonSelectableIsOn, legacy);
            }
        }
        return legacy;
    });
    let addonBottomOverlapStyle = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return '';
        if (!addonBottomOverlapEnabled) return '';
        if (!hasMixedVisibleAddonFilterStates) return '';
        if (isLastVisibleAddon) return '';
        return 'padding-bottom: 1px; margin-bottom: -1px;';
    });
    let sharedAddonLayoutSignature = $derived.by(() => {
        if (isEditModeOn) return 'edit-mode';
        if (!choice?.addons || choice.addons.length === 0) return `${choice?.isActive ? 1 : 0}|${app.showAllAddons ?? 0}`;
        const parts: string[] = [choice.isActive ? '1' : '0', String(app.showAllAddons ?? 0)];
        for (let i = 0; i < choice.addons.length; i++) {
            const candidate = choice.addons[i];
            const key = candidate?.id ?? String(i);
            const visible = shouldDisplayAddonForSharedBg(candidate) ? 1 : 0;
            parts.push(`${key}:${visible}`);
        }
        return parts.join('|');
    });
    $effect(() => {
        sharedAddonLayoutSignature;
        windowWidth;
        let frame = 0;
        frame = requestAnimationFrame(() => {
            sharedObjectBgVersion += 1;
        });
        return () => {
            if (frame) cancelAnimationFrame(frame);
        };
    });
    $effect(() => {
        choice?.id;
        addon?.id;
        index;
        lastStableAddonRect = null;
        lastSharedAddonRegionRect = null;
    });

    function ensureSharedObjectBgImageMetrics(src: string) {
        if (!src || sharedObjectBgImageMetrics[src] || sharedObjectBgImageLoading.has(src)) return;
        sharedObjectBgImageLoading.add(src);
        const img = new Image();
        img.onload = () => {
            sharedObjectBgImageMetrics[src] = {
                width: Math.max(img.naturalWidth || img.width || 1, 1),
                height: Math.max(img.naturalHeight || img.height || 1, 1)
            };
            sharedObjectBgImageLoading.delete(src);
            sharedObjectBgVersion += 1;
        };
        img.onerror = () => {
            sharedObjectBgImageLoading.delete(src);
        };
        img.src = src;
    }

    function getChoiceContainerElement(): HTMLElement | null {
        if (!addonElement) return null;
        return (addonElement.closest('[data-choice-id]') as HTMLElement | null)
            || (addonElement.closest(`.choice-${choice.id}`) as HTMLElement | null);
    }
    function getChoiceLayerBaseSource(choiceElement: HTMLElement): HTMLElement | null {
        const parent = choiceElement.parentElement;
        if (parent) {
            for (let i = 0; i < parent.children.length; i++) {
                const child = parent.children[i] as HTMLElement;
                if (child.classList?.contains('choice-layer-base-source')) return child;
            }
        }
        return choiceElement.querySelector('.choice-layer-base-source') as HTMLElement | null;
    }
    function getPreviewScaleForElement(element: HTMLElement | null): number {
        if (isBackpack) return 1;
        if (!element || typeof window === 'undefined') return 1;
        const raw = window.getComputedStyle(element).getPropertyValue('--icc-preview-scale').trim();
        const parsed = Number(raw);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    }
    function toUnscaledLength(value: number, scale: number): number {
        if (!Number.isFinite(value)) return 0;
        return scale > 0 ? (value / scale) : value;
    }

    function getStableAddonRect(choiceElement: HTMLElement): DOMRect {
        if (!addonElement) return lastStableAddonRect ?? new DOMRect(0, 0, 0, 0);
        if (
            (useChoiceLayerFilterMode || useChoiceLayerFilterClipping)
            && typeof index === 'number'
            && index >= 0
        ) {
            const baseSource = getChoiceLayerBaseSource(choiceElement);
            const baseAddon = baseSource?.querySelector(`.addon[data-addon-index="${index}"]`) as HTMLElement | null;
            if (baseAddon) {
                const rect = baseAddon.getBoundingClientRect();
                lastStableAddonRect = rect;
                return rect;
            }
            if (lastStableAddonRect) return lastStableAddonRect;
        }
        const rect = addonElement.getBoundingClientRect();
        lastStableAddonRect = rect;
        return rect;
    }
    function getAddonGeometrySourceRoot(choiceElement: HTMLElement): HTMLElement | null {
        if (useChoiceLayerFilterMode || useChoiceLayerFilterClipping) {
            const baseSource = getChoiceLayerBaseSource(choiceElement);
            if (baseSource) return baseSource;
            return null;
        }
        return choiceElement;
    }
    function getSharedAddonRegionRect(choiceElement: HTMLElement): DOMRect {
        const sourceRoot = getAddonGeometrySourceRoot(choiceElement);
        if (!sourceRoot) return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);
        const addonElements = Array.from(sourceRoot.querySelectorAll('.addon')) as HTMLElement[];
        if (addonElements.length === 0) return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);

        let left = Number.POSITIVE_INFINITY;
        let top = Number.POSITIVE_INFINITY;
        let right = Number.NEGATIVE_INFINITY;
        let bottom = Number.NEGATIVE_INFINITY;
        for (let i = 0; i < addonElements.length; i++) {
            const rect = addonElements[i].getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) continue;
            if (rect.left < left) left = rect.left;
            if (rect.top < top) top = rect.top;
            if (rect.right > right) right = rect.right;
            if (rect.bottom > bottom) bottom = rect.bottom;
        }
        if (!Number.isFinite(left) || !Number.isFinite(top) || !Number.isFinite(right) || !Number.isFinite(bottom)) {
            return lastSharedAddonRegionRect ?? getStableAddonRect(choiceElement);
        }
        const rect = new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
        lastSharedAddonRegionRect = rect;
        return rect;
    }

    function getSharedObjectBackground(addonDesignUsesExplicitBackground: boolean): { bgImage?: string; bgColor?: string } {
        if (!addonElement || !addon.isSelectable) return {};
        if (addonStyle.useAddonDesign && addonDesignUsesExplicitBackground) return {};

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return {};

        const geometryRoot = getAddonGeometrySourceRoot(choiceElement) ?? choiceElement;
        const choiceRect = geometryRoot.getBoundingClientRect();
        const addonRect = getStableAddonRect(choiceElement);
        const previewScale = getPreviewScaleForElement(choiceElement);
        const choiceWidth = Math.max(
            toUnscaledLength(choiceRect.width, previewScale),
            Math.max(0, Number(choiceClientWidth) || 0)
        );
        const choiceHeight = toUnscaledLength(choiceRect.height, previewScale);
        const offsetX = toUnscaledLength(addonRect.left - choiceRect.left, previewScale);
        const offsetY = toUnscaledLength(addonRect.top - choiceRect.top, previewScale);
        const shared: { bgImage?: string; bgColor?: string } = {};

        const objectNineSliceBg = buildNineSliceBackgroundStyle(backgroundStyle, 'objectBg', {
            scaleBase: `${Math.max(choiceWidth || 0, 1)}px`,
            scaleMultiplier: 'var(--icc-preview-inv-scale, 1)'
        });
        if (objectNineSliceBg) {
            shared.bgImage = objectNineSliceBg;
        } else if (backgroundStyle.objectBackgroundImage) {
            const src = backgroundStyle.objectBackgroundImage;
            ensureSharedObjectBgImageMetrics(src);

            let objBgStyle = `background-image: url('${src}');`;
            if (backgroundStyle.isObjectBackgroundRepeat) {
                objBgStyle += ' background-repeat: repeat;';
                if (backgroundStyle.objectBgTileSize && backgroundStyle.objectBgTileSize > 0) {
                    const tileSizePx = backgroundStyle.objectBgTileScale
                        ? (choiceWidth * Number(backgroundStyle.objectBgTileSize) / 1920)
                        : Number(backgroundStyle.objectBgTileSize);
                    objBgStyle += ` background-size: ${tileSizePx}px;`;
                }
                const shiftX = (backgroundStyle.objectBgTileShiftX ?? 0) - offsetX;
                const shiftY = (backgroundStyle.objectBgTileShiftY ?? 0) - offsetY;
                objBgStyle += ` background-position: ${shiftX}px ${shiftY}px;`;
            } else if (backgroundStyle.isObjectBackgroundFitIn) {
                objBgStyle += ' background-repeat: no-repeat;';
                objBgStyle += ` background-size: ${choiceWidth}px ${choiceHeight}px;`;
                objBgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
            } else {
                objBgStyle += ' background-repeat: no-repeat;';
                const metrics = sharedObjectBgImageMetrics[src];
                if (metrics) {
                    const scale = Math.max(choiceWidth / metrics.width, choiceHeight / metrics.height);
                    const renderWidth = metrics.width * scale;
                    const renderHeight = metrics.height * scale;
                    const baseX = (choiceWidth - renderWidth) / 2;
                    const baseY = (choiceHeight - renderHeight) / 2;
                    objBgStyle += ` background-size: ${renderWidth}px ${renderHeight}px;`;
                    objBgStyle += ` background-position: ${baseX - offsetX}px ${baseY - offsetY}px;`;
                } else {
                    objBgStyle += ` background-size: ${choiceWidth}px ${choiceHeight}px;`;
                    objBgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                }
            }
            shared.bgImage = objBgStyle;
        }

        if (backgroundStyle.objectBgColorIsOn) {
            const sharedFillCss = toBackgroundFillCss(backgroundStyle.objectBgColor);
            if (sharedFillCss) {
                shared.bgColor = sharedFillCss;
            }
        }

        return shared;
    }
    function getSharedAddonDesignBackground(): { bgImage?: string; bgColor?: string } {
        if (!addonElement) return {};
        if (!addonStyle.useAddonDesign) return {};
        if (!addonStyle.useAddonBackgroundImage && !addonStyle.addonBgColorIsOn) return {};

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return {};

        const sharedAddonRect = getSharedAddonRegionRect(choiceElement);
        const addonRect = getStableAddonRect(choiceElement);
        const previewScale = getPreviewScaleForElement(choiceElement);
        const sharedWidth = Math.max(toUnscaledLength(sharedAddonRect.width, previewScale), 1);
        const sharedHeight = Math.max(toUnscaledLength(sharedAddonRect.height, previewScale), 1);
        const offsetX = toUnscaledLength(addonRect.left - sharedAddonRect.left, previewScale);
        const offsetY = toUnscaledLength(addonRect.top - sharedAddonRect.top, previewScale);
        const shared: { bgImage?: string; bgColor?: string } = {};

        if (
            addonStyle.useAddonBackgroundImage
            && addonStyle.addonBackgroundImage
            && !getOptionBool(addonStyle.isAddonBackgroundIndividualImages, false)
        ) {
            const src = addonStyle.addonBackgroundImage;
            ensureSharedObjectBgImageMetrics(src);

            let bgStyle = `background-image: url('${src}');`;
            if (addonStyle.isAddonBackgroundRepeat) {
                bgStyle += ' background-repeat: repeat;';
                bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                shared.bgImage = bgStyle;
            } else if (addonStyle.isAddonBackgroundFitIn) {
                bgStyle += ' background-repeat: no-repeat;';
                bgStyle += ` background-size: ${sharedWidth}px ${sharedHeight}px;`;
                bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                shared.bgImage = bgStyle;
            } else {
                bgStyle += ' background-repeat: no-repeat;';
                const metrics = sharedObjectBgImageMetrics[src];
                if (metrics) {
                    const scale = Math.max(sharedWidth / metrics.width, sharedHeight / metrics.height);
                    const renderWidth = metrics.width * scale;
                    const renderHeight = metrics.height * scale;
                    const baseX = (sharedWidth - renderWidth) / 2;
                    const baseY = (sharedHeight - renderHeight) / 2;
                    bgStyle += ` background-size: ${renderWidth}px ${renderHeight}px;`;
                    bgStyle += ` background-position: ${baseX - offsetX}px ${baseY - offsetY}px;`;
                } else {
                    bgStyle += ` background-size: ${sharedWidth}px ${sharedHeight}px;`;
                    bgStyle += ` background-position: ${-offsetX}px ${-offsetY}px;`;
                }
                shared.bgImage = bgStyle;
            }
        }

        if (addonStyle.addonBgColorIsOn) {
            const addonFillCss = toBackgroundFillCss(addonStyle.addonBgColor);
            if (addonFillCss) {
                if (/background-image\s*:/i.test(addonFillCss)) {
                    shared.bgColor = `${addonFillCss} background-repeat: no-repeat; background-size: ${sharedWidth}px ${sharedHeight}px; background-position: ${-offsetX}px ${-offsetY}px;`;
                } else {
                    shared.bgColor = addonFillCss;
                }
            }
        }

        return shared;
    }

    function getSharedObjectVignetteLayer(): { mask: string; overlayCss: string; size: string; position: string; affectsText: boolean } | null {
        if (!addonElement) return null;

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return null;

        const geometryRoot = getAddonGeometrySourceRoot(choiceElement) ?? choiceElement;
        const choiceRect = geometryRoot.getBoundingClientRect();
        const addonRect = getStableAddonRect(choiceElement);
        const previewScale = getPreviewScaleForElement(choiceElement);
        const choiceWidth = Math.max(
            toUnscaledLength(choiceRect.width, previewScale),
            Math.max(0, Number(choiceClientWidth) || 0)
        );
        const choiceHeight = Math.max(
            toUnscaledLength(choiceRect.height, previewScale),
            Math.max(0, Number(choiceClientHeight) || 0)
        );
        const sharedVignetteWidth = Math.max(choiceWidth + 1, 1);
        const sharedVignetteHeight = Math.max(choiceHeight + 1, 1);
        const offsetX = toUnscaledLength(addonRect.left - choiceRect.left, previewScale);
        const offsetY = toUnscaledLength(addonRect.top - choiceRect.top, previewScale);

        const buildWidth = sharedVignetteWidth;
        const buildHeight = sharedVignetteHeight;
        const size = `${sharedVignetteWidth}px ${sharedVignetteHeight}px`;
        const position = `${-offsetX}px ${-offsetY}px`;
        const mask = buildVignetteMaskImage(backgroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight
        });
        const overlayCss = buildVignetteOverlayLayerCss(backgroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight,
            size,
            position
        });
        if (!mask && !overlayCss) return null;

        return {
            mask,
            overlayCss,
            size,
            position,
            affectsText: getOptionBool(backgroundStyle.objectBgVignetteAffectText, true)
        };
    }
    function getSharedAddonVignetteLayer(): { mask: string; overlayCss: string; size: string; position: string; affectsText: boolean } | null {
        if (!addonElement) return null;
        if (!addonStyle.useAddonDesign || !getOptionBool(addonStyle.addonBgVignetteIsOn, false)) return null;

        const choiceElement = getChoiceContainerElement();
        if (!choiceElement) return null;

        const sharedAddonRect = getSharedAddonRegionRect(choiceElement);
        const addonRect = getStableAddonRect(choiceElement);
        const previewScale = getPreviewScaleForElement(choiceElement);
        const sharedWidth = toUnscaledLength(sharedAddonRect.width, previewScale);
        const sharedHeight = toUnscaledLength(sharedAddonRect.height, previewScale);
        const sharedVignetteWidth = Math.max(sharedWidth + 1, 1);
        const sharedVignetteHeight = Math.max(sharedHeight + 1, 1);
        const offsetX = toUnscaledLength(addonRect.left - sharedAddonRect.left, previewScale);
        const offsetY = toUnscaledLength(addonRect.top - sharedAddonRect.top, previewScale);

        const buildWidth = sharedVignetteWidth;
        const buildHeight = sharedVignetteHeight;
        const size = `${sharedVignetteWidth}px ${sharedVignetteHeight}px`;
        const position = `${-offsetX}px ${-offsetY}px`;
        const mask = buildVignetteMaskImage(addonStyle, 'addonBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight
        });
        const overlayCss = buildVignetteOverlayLayerCss(addonStyle, 'addonBg', {
            viewportWidth: windowWidth,
            elementWidth: buildWidth,
            elementHeight: buildHeight,
            size,
            position
        });
        if (!mask && !overlayCss) return null;

        return {
            mask,
            overlayCss,
            size,
            position,
            affectsText: getOptionBool(addonStyle.addonBgVignetteAffectText, true)
        };
    }
    let choiceLayerBgFilterOn = $derived.by(() => {
        useChoiceLayerFilterMode;
        isEnabled;
        isActive;
        addonEnabled;
        addon.isActive;
        addon.isSelectable;
        filterStyle.selBgColorIsOn;
        filterStyle.unselBgColorIsOn;
        filterStyle.reqBgColorIsOn;
        if (!useChoiceLayerFilterMode) return false;
        if (!isEnabled || !addonEnabled) return !!filterStyle.reqBgColorIsOn;
        if (addon.isSelectable) return !!(addon.isActive ? filterStyle.selBgColorIsOn : filterStyle.unselBgColorIsOn);
        return !!(isActive ? filterStyle.selBgColorIsOn : filterStyle.unselBgColorIsOn);
    });

    let addonBackgroundStyles = $derived.by(() => perfMeasure('creator.addonBackgroundStyles', () => {
        choiceLayerBgFilterOn;
        sharedObjectBgVersion;
        choiceClientWidth;
        choiceClientHeight;
        addonClientWidth;
        addonClientHeight;
        addonImageClientWidth;
        addonImageClientHeight;
        windowWidth;
        if (fillContainerHeight) {
            return { container: '', layer: '', overlay: '', borderOverlay: '', filter: '', backdrop: '' };
        }
        let useDesign = !!addonStyle.useAddonDesign; 
        let suffix = (useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels) ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};
        const addonVignetteOverridesParent = useDesign && getOptionBool(addonStyle.addonBgVignetteIsOn, false);
        const addonBgMaskComposite = getVignetteMaskComposite(addonStyle, 'addonBg');
        const objectBgMaskComposite = getVignetteMaskComposite(backgroundStyle, 'objectBg');
        let effectiveBgMask = '';
        let effectiveBgMaskAffectsText = true;
        let effectiveBgMaskSize = '100% 100%';
        let effectiveBgMaskPosition = '0 0';
        let effectiveBgMaskComposite = addonBgMaskComposite;
        let sharedBgOverlayImage = '';
        let sharedBgOverlayAffectsText = true;
        let filterBgColorLayerOn = false;
        const addonNineSliceBg = useDesign
            ? buildNineSliceBackgroundStyle(addonStyle, 'addonBg', {
                scaleBase: `${Math.max(windowWidth || 0, 1)}px`,
                scaleMultiplier: 'var(--icc-preview-inv-scale, 1)'
            })
            : '';
        const addonDesignUsesExplicitBackground = useDesign && (
            !!addonNineSliceBg
            || !!(addonStyle.useAddonBackgroundImage && addonStyle.addonBackgroundImage)
            || !!addonStyle.addonBgColorIsOn
        );
        if (addonVignetteOverridesParent) {
            const sharedAddonVignette = getSharedAddonVignetteLayer();
            if (sharedAddonVignette) {
                if (sharedAddonVignette.mask) {
                    effectiveBgMask = sharedAddonVignette.mask;
                    effectiveBgMaskAffectsText = sharedAddonVignette.affectsText;
                    effectiveBgMaskSize = sharedAddonVignette.size;
                    effectiveBgMaskPosition = sharedAddonVignette.position;
                    effectiveBgMaskComposite = addonBgMaskComposite;
                }
                if (sharedAddonVignette.overlayCss) {
                    sharedBgOverlayImage = sharedAddonVignette.overlayCss;
                    sharedBgOverlayAffectsText = sharedAddonVignette.affectsText;
                }
            }
        }

        if (useDesign) {
            if (addonStyle.addonBorderImage) {
                bgStyles.borderImage = `border-image: url('${addonStyle.addonBorderImage}') ${addonStyle.addonBorderImageSliceTop} ${addonStyle.addonBorderImageSliceRight} ${addonStyle.addonBorderImageSliceBottom} ${addonStyle.addonBorderImageSliceLeft} / ${addonStyle.addonBorderImageWidth}px ${addonStyle.addonBorderImageRepeat}; border-style: solid; padding: ${addonStyle.addonBorderImageWidth}px;`;
            }
            if (addonNineSliceBg) {
                bgStyles.bgImage = addonNineSliceBg;
            } else {
                const sharedAddonBg = getSharedAddonDesignBackground();
                if (addonStyle.useAddonBackgroundImage && addonStyle.addonBackgroundImage) {
                    if (sharedAddonBg.bgImage) {
                        bgStyles.bgImage = sharedAddonBg.bgImage;
                    } else {
                        bgStyles.bgImage = `background-image: url('${addonStyle.addonBackgroundImage}'); ${addonStyle.isAddonBackgroundRepeat ? 'background-repeat: repeat;' : (addonStyle.isAddonBackgroundFitIn ? 'background-size: 100% 100%; background-repeat: no-repeat;' : 'background-size: cover; background-repeat: no-repeat;')}`;
                    }
                }
                if (addonStyle.addonBgColorIsOn) {
                    if (sharedAddonBg.bgColor) {
                        bgStyles.bgColor = sharedAddonBg.bgColor;
                    } else {
                        const addonFillCss = toBackgroundFillCss(addonStyle.addonBgColor);
                        if (addonFillCss) {
                            bgStyles.bgColor = addonFillCss;
                        }
                    }
                }
            }
            bgStyles.margin = `margin: ${addonStyle.addonMargin}px;`;
            bgStyles.borderRadius = `border-radius: ${addonStyle.addonBorderRadiusTopLeft}${suffix} ${addonStyle.addonBorderRadiusTopRight}${suffix} ${addonStyle.addonBorderRadiusBottomRight}${suffix} ${addonStyle.addonBorderRadiusBottomLeft}${suffix};`;
            if (addonStyle.addonOverflowIsOn) {
                bgStyles.overflow = `overflow: hidden;`;
            }
            if (addonStyle.addonBorderIsOn) {
                bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, addonStyle.addonBorderColor);
            }
            if (addonStyle.addonGradientIsOn) {
                const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradient);
                if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
            }
            if (addonStyle.addonDropShadowIsOn) {
                const shadowCssRaw = String(addonStyle.addonDropShadowCss ?? '').trim();
                const useCssShadow = !!addonStyle.addonDropShadowUseCssIsOn && shadowCssRaw.length > 0;
                if (addonStyle.addonUseBoxShadowIsOn) {
                    const dropShadow = useCssShadow
                        ? shadowCssRaw
                        : `${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${addonStyle.addonDropShadowSpread}px ${hexToRgba(addonStyle.addonDropShadowColor)}`;
                    bgStyles.boxShadow = `box-shadow: ${dropShadow};`;
                } else {
                    const filterShadow = useCssShadow
                        ? (/drop-shadow\s*\(/i.test(shadowCssRaw) ? shadowCssRaw : `drop-shadow(${shadowCssRaw})`)
                        : `drop-shadow(${addonStyle.addonDropShadowH}px ${addonStyle.addonDropShadowV}px ${addonStyle.addonDropShadowBlur}px ${hexToRgba(addonStyle.addonDropShadowColor)})`;
                    filters.dropShadow = ` ${filterShadow}`;
                }
            }
        }
        if (!useChoiceLayerFilterMode && addon.isSelectable && !fillContainerHeight && !addonDesignUsesExplicitBackground) {
            if (!bgStyles.bgImage && !bgStyles.bgColor) {
                const sharedObjectBg = getSharedObjectBackground(addonDesignUsesExplicitBackground);
                if (sharedObjectBg.bgImage) bgStyles.bgImage = sharedObjectBg.bgImage;
                if (sharedObjectBg.bgColor) bgStyles.bgColor = sharedObjectBg.bgColor;
            }
        }
        if (isEnabled) {
            if (addonEnabled) {
                if (addon.isActive || isActive && !addon.isSelectable) {
                    if (useDesign) {
                        if (filterStyle.selBorderColorIsOn) {
                            bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, filterStyle.selFilterBorderColor);
                        }
                        if (addonStyle.addonGradientIsOn) {
                            const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradientOnSelect);
                            if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                        }
                    } else if (addon.isSelectable) {
                        if (filterStyle.selBorderColorIsOn) {
                            bgStyles.border = buildBorderCss(objectStyle.objectBorderWidth, objectStyle.objectBorderStyle, filterStyle.selFilterBorderColor);
                        }
                        if (objectStyle.objectGradientIsOn) {
                            const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnSelect);
                            if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                        }
                    }
                    const hasSelTransformFilter = !!(
                        filterStyle.selFilterBlurIsOn
                        || filterStyle.selFilterBrightIsOn
                        || filterStyle.selFilterContIsOn
                        || filterStyle.selFilterGrayIsOn
                        || filterStyle.selFilterHueIsOn
                        || filterStyle.selFilterInvertIsOn
                        || filterStyle.selFilterOpacIsOn
                        || filterStyle.selFilterSaturIsOn
                        || filterStyle.selFilterSepiaIsOn
                    );
                    const suppressSelectableBgCombo = !!(
                        addon.isSelectable
                        && !fillContainerHeight
                        && !addon.isActive
                        && isActive
                        && filterStyle.selBgColorIsOn
                        && hasSelTransformFilter
                    );
                    const allowLocalFilterBgColor = !useChoiceLayerFilterMode
                        && !suppressSelectableBgCombo
                        && !fillContainerHeight
                        && (addon.isSelectable || (useDesign && addonDesignUsesExplicitBackground));
                    if (filterStyle.selBgColorIsOn && allowLocalFilterBgColor) {
                        bgStyles.bgColor = toBackgroundFillCss(filterStyle.selFilterBgColor);
                        filterBgColorLayerOn = true;
                    }
                    if (addon.isSelectable && !fillContainerHeight && !suppressSelectableBgCombo) {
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
                    }
                } else {
                    if (objectStyle.objectGradientIsOn && addon.isSelectable) {
                        const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradient);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                    if (addon.isSelectable && !fillContainerHeight) {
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
                    }
                }
            } else {
                if (useDesign) {
                    if (filterStyle.reqBorderColorIsOn) {
                        bgStyles.border = buildBorderCss(addonStyle.addonBorderWidth, addonStyle.addonBorderStyle, filterStyle.reqFilterBorderColor);
                    }
                    if (addonStyle.addonGradientIsOn) {
                        const gradient = buildGradientBackground(addonStyle.addonGradientType, addonStyle.addonGradientOnReq);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                } else if (addon.isSelectable) {
                    if (filterStyle.reqBorderColorIsOn) {
                        bgStyles.border = buildBorderCss(objectStyle.objectBorderWidth, objectStyle.objectBorderStyle, filterStyle.reqFilterBorderColor);
                    }
                    if (objectStyle.objectGradientIsOn) {
                        const gradient = buildGradientBackground(objectStyle.objectGradientType, objectStyle.objectGradientOnReq);
                        if (gradient) bgStyles.bgImage = `background-image: ${gradient};`;
                    }
                }
                const allowLocalFilterBgColor = !useChoiceLayerFilterMode
                    && !fillContainerHeight
                    && (addon.isSelectable || (useDesign && addonDesignUsesExplicitBackground));
                if (filterStyle.reqBgColorIsOn && allowLocalFilterBgColor) {
                    bgStyles.bgColor = toBackgroundFillCss(filterStyle.reqFilterBgColor);
                    filterBgColorLayerOn = true;
                }
                if (addon.isSelectable && !fillContainerHeight) {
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
                }
            }
        }
        const shouldProjectSharedVignette = !addonVignetteOverridesParent
            && (filterBgColorLayerOn || choiceLayerBgFilterOn || addonDesignUsesExplicitBackground)
            // In choice-layer clipping mode, inherited addon backgrounds should stay shared with the choice.
            // Only project a local shared-vignette when addon truly has explicit local background.
            && (addonDesignUsesExplicitBackground || !useChoiceLayerFilterMode);
        if (shouldProjectSharedVignette) {
            const sharedVignette = getSharedObjectVignetteLayer();
            const forceBackpackBgProjection = !!isBackpack && (filterBgColorLayerOn || choiceLayerBgFilterOn);
            if (sharedVignette && (!sharedVignette.affectsText || forceBackpackBgProjection)) {
                if (sharedVignette.mask) {
                    effectiveBgMask = sharedVignette.mask;
                    effectiveBgMaskAffectsText = forceBackpackBgProjection ? false : sharedVignette.affectsText;
                    effectiveBgMaskSize = sharedVignette.size;
                    effectiveBgMaskPosition = sharedVignette.position;
                    effectiveBgMaskComposite = objectBgMaskComposite;
                }
                if (sharedVignette.overlayCss) {
                    sharedBgOverlayImage = sharedVignette.overlayCss;
                    sharedBgOverlayAffectsText = forceBackpackBgProjection ? false : sharedVignette.affectsText;
                }
            }
        }
        const shouldApplyAddonBgMask = !!effectiveBgMask;
        let contentFilter = '';
        let backdropFilter = '';
        let localSectionFilterOn = false;
        const hasFilters = !useChoiceLayerFilterMode && Object.keys(filters).length > 0;
        if (hasFilters) {
            const filterValue = Object.values(filters).join('');
            if (!bgStyles.bgImage && !bgStyles.bgColor) {
                const sharedObjectBg = getSharedObjectBackground(addonDesignUsesExplicitBackground);
                if (sharedObjectBg.bgImage) bgStyles.bgImage = sharedObjectBg.bgImage;
                if (sharedObjectBg.bgColor) bgStyles.bgColor = sharedObjectBg.bgColor;
            }
            if (!addon.isSelectable && filterBgColorLayerOn) {
                bgStyles.filter = `filter:${filterValue};`;
            }
            contentFilter = `filter:${filterValue};`;
            localSectionFilterOn = !!addon.isSelectable;
        }

        let layer = '';
        if (shouldApplyAddonBgMask) {
            const affectsText = effectiveBgMaskAffectsText;
            const forceLayerForLocalSectionFilter = addon.isSelectable && localSectionFilterOn;
            if (affectsText && !forceLayerForLocalSectionFilter) {
                bgStyles.maskWebkit = `-webkit-mask-image: ${effectiveBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${effectiveBgMaskSize}; -webkit-mask-position: ${effectiveBgMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${effectiveBgMaskComposite.webkit};`;
                bgStyles.mask = `mask-image: ${effectiveBgMask}; mask-repeat: no-repeat; mask-size: ${effectiveBgMaskSize}; mask-position: ${effectiveBgMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${effectiveBgMaskComposite.standard};`;
            } else {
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
                layerStyles.push(`-webkit-mask-image: ${effectiveBgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${effectiveBgMaskSize}; -webkit-mask-position: ${effectiveBgMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${effectiveBgMaskComposite.webkit};`);
                layerStyles.push(`mask-image: ${effectiveBgMask}; mask-repeat: no-repeat; mask-size: ${effectiveBgMaskSize}; mask-position: ${effectiveBgMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${effectiveBgMaskComposite.standard};`);
                layer = layerStyles.join(' ');
                bgStyles.position = 'position: relative;';
                bgStyles.zIndex = 'z-index: 0;';
                bgStyles.isolation = 'isolation: isolate;';
            }
        }
        if (!layer && addon.isSelectable && localSectionFilterOn) {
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
        if (!layer && useChoiceLayerFilterMode && (
            !!bgStyles.bgImage
            || !!bgStyles.bgColor
            || shouldApplyAddonBgMask
            || !!sharedBgOverlayImage
            || addonVignetteOverridesParent
            || addonDesignUsesExplicitBackground
        )) {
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
            layer = layerStyles.join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        let overlay = '';
        let borderOverlay = '';
        if (sharedBgOverlayImage) {
            overlay = [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                `z-index: ${sharedBgOverlayAffectsText ? 5 : 0};`,
                'border-radius: inherit;',
                sharedBgOverlayImage
            ].join(' ');
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        if (useChoiceLayerFilterMode && (bgStyles.border || bgStyles.borderImage)) {
            const borderOverlayStyles: string[] = [
                'position: absolute;',
                'pointer-events: none;',
                'z-index: 4;',
                'inset: 0;'
            ];
            if (bgStyles.borderRadius) {
                borderOverlayStyles.push(bgStyles.borderRadius);
            } else {
                const borderRadiusSuffix = (useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels) ? 'px' : '%';
                const tl = useDesign ? (addonStyle.addonBorderRadiusTopLeft ?? 0) : (objectStyle.objectBorderRadiusTopLeft ?? 0);
                const tr = useDesign ? (addonStyle.addonBorderRadiusTopRight ?? 0) : (objectStyle.objectBorderRadiusTopRight ?? 0);
                const br = useDesign ? (addonStyle.addonBorderRadiusBottomRight ?? 0) : (objectStyle.objectBorderRadiusBottomRight ?? 0);
                const bl = useDesign ? (addonStyle.addonBorderRadiusBottomLeft ?? 0) : (objectStyle.objectBorderRadiusBottomLeft ?? 0);
                borderOverlayStyles.push(`border-radius: ${tl}${borderRadiusSuffix} ${tr}${borderRadiusSuffix} ${br}${borderRadiusSuffix} ${bl}${borderRadiusSuffix};`);
            }
            if (bgStyles.borderImage) borderOverlayStyles.push(bgStyles.borderImage);
            if (bgStyles.border) borderOverlayStyles.push(bgStyles.border);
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
                borderOverlayStyles.push(`border-color: var(--choice-layer-border-color, ${borderFallbackColor});`);
            }
            borderOverlay = borderOverlayStyles.join(' ');
            // Remove base border/border-image in layer mode so we don't reserve border space twice.
            // Visible border is rendered via the filtered overlay; content spacing is handled by inner padding.
            if (bgStyles.border) delete bgStyles.border;
            if (bgStyles.borderImage) delete bgStyles.borderImage;
            bgStyles.position = 'position: relative;';
            bgStyles.zIndex = 'z-index: 0;';
            bgStyles.isolation = 'isolation: isolate;';
        }

        return { container: Object.values(bgStyles).join(' '), layer, overlay, borderOverlay, filter: contentFilter, backdrop: backdropFilter };
    }));
    let addonBackground = $derived.by(() => addonBackgroundStyles.container);
    let addonBackgroundLayer = $derived.by(() => addonBackgroundStyles.layer);
    let addonBackgroundOverlayLayer = $derived.by(() => addonBackgroundStyles.overlay);
    let addonBorderOverlayLayer = $derived.by(() => addonBackgroundStyles.borderOverlay || '');
    let addonFilter = $derived.by(() => addonBackgroundStyles.filter);
    let addonBackdropFilter = $derived.by(() => addonBackgroundStyles.backdrop);
    let addonLayerBorderInsetStyle = $derived.by(() => {
        if (!useChoiceLayerFilterMode) return '';
        const useDesign = addonStyle.useAddonDesign;
        const borderImageActive = useDesign ? !!addonStyle.addonBorderImage : !!objectStyle.objectBorderImage;
        const borderInset = borderImageActive
            ? Math.max(0, useDesign ? (Number(addonStyle.addonBorderImageWidth ?? 0) || 0) : (Number(objectStyle.objectBorderImageWidth ?? 0) || 0))
            : Math.max(0, useDesign ? (Number(addonStyle.addonBorderWidth ?? 0) || 0) : (Number(objectStyle.objectBorderWidth ?? 0) || 0));
        if (borderInset <= 0) return '';
        if (!addonBackgroundStyles.borderOverlay) return '';
        const inset = Math.max(0, borderInset - 0.5);
        return `box-sizing: border-box; padding: ${inset}px;`;
    });
    function buildFilterValueForMode(mode: 'sel' | 'req' | 'unsel'): string {
        const parts: string[] = [];
        if (mode === 'sel') {
            if (filterStyle.selFilterBlurIsOn) parts.push(`blur(${filterStyle.selFilterBlur}px)`);
            if (filterStyle.selFilterBrightIsOn) parts.push(`brightness(${filterStyle.selFilterBright}%)`);
            if (filterStyle.selFilterContIsOn) parts.push(`contrast(${filterStyle.selFilterCont}%)`);
            if (filterStyle.selFilterGrayIsOn) parts.push(`grayscale(${filterStyle.selFilterGray}%)`);
            if (filterStyle.selFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.selFilterHue}deg)`);
            if (filterStyle.selFilterInvertIsOn) parts.push(`invert(${filterStyle.selFilterInvert}%)`);
            if (filterStyle.selFilterOpacIsOn) parts.push(`opacity(${filterStyle.selFilterOpac}%)`);
            if (filterStyle.selFilterSaturIsOn) parts.push(`saturate(${filterStyle.selFilterSatur})`);
            if (filterStyle.selFilterSepiaIsOn) parts.push(`sepia(${filterStyle.selFilterGray}%)`);
        } else if (mode === 'req') {
            if (filterStyle.reqFilterBlurIsOn) parts.push(`blur(${filterStyle.reqFilterBlur}px)`);
            if (filterStyle.reqFilterBrightIsOn) parts.push(`brightness(${filterStyle.reqFilterBright}%)`);
            if (filterStyle.reqFilterContIsOn) parts.push(`contrast(${filterStyle.reqFilterCont}%)`);
            if (filterStyle.reqFilterGrayIsOn) parts.push(`grayscale(${filterStyle.reqFilterGray}%)`);
            if (filterStyle.reqFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.reqFilterHue}deg)`);
            if (filterStyle.reqFilterInvertIsOn) parts.push(`invert(${filterStyle.reqFilterInvert}%)`);
            if (filterStyle.reqFilterOpacIsOn) parts.push(`opacity(${filterStyle.reqFilterOpac}%)`);
            if (filterStyle.reqFilterSaturIsOn) parts.push(`saturate(${filterStyle.reqFilterSatur})`);
            if (filterStyle.reqFilterSepiaIsOn) parts.push(`sepia(${filterStyle.reqFilterGray}%)`);
        } else {
            if (filterStyle.unselFilterBlurIsOn) parts.push(`blur(${filterStyle.unselFilterBlur}px)`);
            if (filterStyle.unselFilterBrightIsOn) parts.push(`brightness(${filterStyle.unselFilterBright}%)`);
            if (filterStyle.unselFilterContIsOn) parts.push(`contrast(${filterStyle.unselFilterCont}%)`);
            if (filterStyle.unselFilterGrayIsOn) parts.push(`grayscale(${filterStyle.unselFilterGray}%)`);
            if (filterStyle.unselFilterHueIsOn) parts.push(`hue-rotate(${filterStyle.unselFilterHue}deg)`);
            if (filterStyle.unselFilterInvertIsOn) parts.push(`invert(${filterStyle.unselFilterInvert}%)`);
            if (filterStyle.unselFilterOpacIsOn) parts.push(`opacity(${filterStyle.unselFilterOpac}%)`);
            if (filterStyle.unselFilterSaturIsOn) parts.push(`saturate(${filterStyle.unselFilterSatur})`);
            if (filterStyle.unselFilterSepiaIsOn) parts.push(`sepia(${filterStyle.unselFilterGray}%)`);
        }
        return parts.join(' ').trim();
    }
    let sharedChoiceFilter = $derived.by(() => {
        if (addon.isSelectable) return '';
        const mode: 'sel' | 'req' | 'unsel' = !isEnabled
            ? 'req'
            : (isActive ? 'sel' : 'unsel');
        const filterValue = buildFilterValueForMode(mode);
        return filterValue ? `filter:${filterValue};` : '';
    });
    let addonForegroundStyles = $derived.by(() => {
        if (!foregroundStyle) return { layer: '', overlay: '' };
        const fgColorOn = getOptionBool(foregroundStyle.objectBgColorIsOn, false);
        const fgNineSliceOn = getOptionBool(foregroundStyle.objectBgNineSliceIsOn, false);
        const fgVignetteOn = isVignetteEnabled(foregroundStyle, 'objectBg');
        const hasForeground = !!foregroundStyle.objectBackgroundImage
            || fgColorOn
            || fgNineSliceOn
            || fgVignetteOn;
        if (!hasForeground) return { layer: '', overlay: '' };

        const useDesign = !!addonStyle.useAddonDesign;
        const borderRadiusIsPixels = useDesign ? addonStyle.addonBorderRadiusIsPixels : objectStyle.objectBorderRadiusIsPixels;
        const suffix = borderRadiusIsPixels ? 'px' : '%';
        const tl = useDesign ? (addonStyle.addonBorderRadiusTopLeft ?? 0) : (objectStyle.objectBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonStyle.addonBorderRadiusTopRight ?? 0) : (objectStyle.objectBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonStyle.addonBorderRadiusBottomRight ?? 0) : (objectStyle.objectBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonStyle.addonBorderRadiusBottomLeft ?? 0) : (objectStyle.objectBorderRadiusBottomLeft ?? 0);
        const margin = useDesign ? (Number(addonStyle.addonMargin ?? 0) || 0) : 0;

        const baseStyles: string[] = [
            'position: absolute;',
            'inset: 0;',
            `margin: ${margin}px;`,
            'pointer-events: none;',
            'z-index: 20;',
            `border-radius: ${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`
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
                baseStyles.push(`background-color: ${hexToRgba(foregroundStyle.objectBgColor)};`);
            }
        }

        const foregroundOverlayCss = buildVignetteOverlayLayerCss(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: addonClientWidth,
            elementHeight: addonClientHeight,
            size: '100% 100%',
            position: '0 0'
        });
        const foregroundVignette = buildVignetteInsetShadow(foregroundStyle, 'objectBg', { viewportWidth: windowWidth });
        if (foregroundVignette && !foregroundOverlayCss) {
            baseStyles.push(`box-shadow: ${foregroundVignette};`);
        }
        const foregroundMask = buildVignetteMaskImage(foregroundStyle, 'objectBg', {
            viewportWidth: windowWidth,
            elementWidth: addonClientWidth,
            elementHeight: addonClientHeight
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
                `margin: ${margin}px;`,
                'pointer-events: none;',
                'z-index: 21;',
                `border-radius: ${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`,
                foregroundOverlayCss
            ].join(' ')
            : '';

        return { layer: baseStyles.join(' '), overlay };
    });
    let addonForegroundLayer = $derived.by(() => addonForegroundStyles.layer);
    let addonForegroundOverlayLayer = $derived.by(() => addonForegroundStyles.overlay);
    let addonTitleScale = $derived(resolveDynamicTextScale(textStyle, 'addonTitle', windowWidth));
    let addonTextScale = $derived(resolveDynamicTextScale(textStyle, 'addonText', windowWidth));
    let scoreTextScale = $derived(resolveDynamicTextScale(textStyle, 'scoreText', windowWidth));

    let addonTitle = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.addonTitle}'; font-size: calc(${textStyle.addonTitleTextSize}% * ${addonTitleScale}); text-align: ${textStyle.addonTitleAlign}; --icc-text-scale: ${addonTitleScale};`);
        if (!isEnabled && filterStyle.reqATitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterATitleColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATitleColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterATitleColor));
        } else {
            styles.push(`color: ${resolveTextColorWithFallback(textStyle.addonTitleColor, app.styling?.addonTitleColor)};`);
        }
        styles.push(...buildTextAdvancedStyles(textStyle, 'addonTitle', { forDualLayer: true }));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            if (addonStyle.titlePaddingIsOn) {
                styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
            }
        } else if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let addonTitleDualLayer = $derived(shouldUseDualLayerText(textStyle, 'addonTitle'));
    let addonTitleOutline = $derived.by(() => {
        if (!addonTitleDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-line; font-family: '${textStyle.addonTitle}'; font-size: calc(${textStyle.addonTitleTextSize}% * ${addonTitleScale}); text-align: ${textStyle.addonTitleAlign}; color: transparent; --icc-text-scale: ${addonTitleScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'addonTitle'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            if (addonStyle.titlePaddingIsOn) {
                styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
            }
        } else if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }
        return styles.join(' ');
    });

    let addonText = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.addonText}'; text-align: ${textStyle.addonTextAlign}; font-size: calc(${textStyle.addonTextTextSize}% * ${addonTextScale}); --icc-text-scale: ${addonTextScale};`);
        if (!isEnabled && filterStyle.reqATextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.reqFilterATextColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selATextColorIsOn) {
            styles.push(buildColorOrGradientTextCss(filterStyle.selFilterATextColor));
        } else {
            styles.push(`color: ${resolveTextColorWithFallback(textStyle.addonTextColor, app.styling?.addonTextColor)};`);
        }
        styles.push(...buildTextAdvancedStyles(textStyle, 'addonText', { forDualLayer: true }));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
        } else {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let addonTextDualLayer = $derived(shouldUseDualLayerText(textStyle, 'addonText'));
    let addonTextOutline = $derived.by(() => {
        if (!addonTextDualLayer) return '';
        let styles: string[] = [];
        styles.push(`white-space: pre-wrap; font-family: '${textStyle.addonText}'; text-align: ${textStyle.addonTextAlign}; font-size: calc(${textStyle.addonTextTextSize}% * ${addonTextScale}); color: transparent; --icc-text-scale: ${addonTextScale};`);
        styles.push(...buildTextAdvancedOutlineStyles(textStyle, 'addonText'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            styles.push('position: relative; z-index: 1;');
        }
        if (addonStyle.useAddonDesign) {
            styles.push(`padding: ${addonStyle.addonTextPadding}px;`);
        } else {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }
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
    function resolveTextColorWithFallback(...values: unknown[]): string {
        for (let i = 0; i < values.length; i++) {
            const resolved = String(hexToRgba(values[i] as any) ?? '').trim();
            if (resolved) return resolved;
        }
        return '#000000';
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
    function addonHasColoredBackgroundVignette(): boolean {
        const useAddonBg = addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg');
        return useAddonBg
            ? isColoredVignetteEnabled(addonStyle, 'addonBg')
            : isColoredVignetteEnabled(backgroundStyle, 'objectBg');
    }
    function addonBackgroundVignetteAffectsText(): boolean {
        const useAddonBg = addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg');
        return useAddonBg
            ? getOptionBool(addonStyle.addonBgVignetteAffectText, true)
            : getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
    }
    function addonColoredBackgroundVignetteSkipsText(): boolean {
        return addonHasColoredBackgroundVignette() && !addonBackgroundVignetteAffectsText();
    }

    let addonImage = $derived.by(() => {
        addonClientWidth;
        addonClientHeight;
        addonImageClientWidth;
        addonImageClientHeight;
        windowWidth;
        let styles: string[] = [];
        let useDesign = addonImageStyle.useAddonImage;
        const imageMaskWidth = (isBackpack && addonImageClientWidth > 0) ? addonImageClientWidth : addonClientWidth;
        const imageMaskHeight = (isBackpack && addonImageClientHeight > 0) ? addonImageClientHeight : addonClientHeight;
        let suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const addonImgVignette = useDesign
            ? buildVignetteInsetShadow(addonImageStyle, 'addonImg', { viewportWidth: windowWidth })
            : buildVignetteInsetShadow(objectImageStyle, 'objectImg', { viewportWidth: windowWidth });
        const addonImgMask = useDesign
            ? buildVignetteMaskImage(addonImageStyle, 'addonImg', {
                viewportWidth: windowWidth,
                elementWidth: imageMaskWidth,
                elementHeight: imageMaskHeight
            })
            : buildVignetteMaskImage(objectImageStyle, 'objectImg', {
                viewportWidth: windowWidth,
                elementWidth: imageMaskWidth,
                elementHeight: imageMaskHeight
            });
        const addonImgMaskComposite = useDesign
            ? getVignetteMaskComposite(addonImageStyle, 'addonImg')
            : getVignetteMaskComposite(objectImageStyle, 'objectImg');
        const addonVignetteOverridesParent = addonStyle.useAddonDesign && getOptionBool(addonStyle.addonBgVignetteIsOn, false);
        const addonBgAffectsText = addonVignetteOverridesParent ? getOptionBool(addonStyle.addonBgVignetteAffectText, true) : true;
        let addonBgMaskForImage = '';
        let addonBgMaskForImageSize = '100% 100%';
        let addonBgMaskForImagePosition = '0 0';
        if (addonVignetteOverridesParent && !addonBgAffectsText) {
            let sharedWidth = addonClientWidth;
            let sharedHeight = addonClientHeight;
            let sharedOffsetX = 0;
            let sharedOffsetY = 0;
            if (isBackpack && imageMaskWidth > 0 && imageMaskHeight > 0) {
                sharedWidth = imageMaskWidth;
                sharedHeight = imageMaskHeight;
            } else {
                const addonRect = addonElement?.getBoundingClientRect();
                const imageRect = addonImageElement?.getBoundingClientRect();
                if (addonRect && imageRect && addonRect.width > 0 && addonRect.height > 0) {
                    const previewScale = getPreviewScaleForElement(addonElement);
                    sharedWidth = toUnscaledLength(addonRect.width, previewScale);
                    sharedHeight = toUnscaledLength(addonRect.height, previewScale);
                    sharedOffsetX = toUnscaledLength(imageRect.left - addonRect.left, previewScale);
                    sharedOffsetY = toUnscaledLength(imageRect.top - addonRect.top, previewScale);
                }
            }
            addonBgMaskForImage = buildVignetteMaskImage(addonStyle, 'addonBg', {
                viewportWidth: windowWidth,
                elementWidth: sharedWidth,
                elementHeight: sharedHeight
            });
            if (addonBgMaskForImage && sharedWidth > 0 && sharedHeight > 0) {
                addonBgMaskForImageSize = `${sharedWidth}px ${sharedHeight}px`;
                addonBgMaskForImagePosition = `${-sharedOffsetX}px ${-sharedOffsetY}px`;
            }
        }
        const addonBgMaskForImageComposite = getVignetteMaskComposite(addonStyle, 'addonBg');
        let sharedBgMaskForImage = '';
        let sharedBgMaskSize = '100% 100%';
        let sharedBgMaskPosition = '0 0';
        const sharedBgMaskForImageComposite = getVignetteMaskComposite(backgroundStyle, 'objectBg');
        if (!addonVignetteOverridesParent) {
            const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
            if (!objectBgAffectsText) {
                let sharedWidth = addonClientWidth;
                let sharedHeight = addonClientHeight;
                let sharedOffsetX = 0;
                let sharedOffsetY = 0;
                if (isBackpack && imageMaskWidth > 0 && imageMaskHeight > 0) {
                    sharedWidth = imageMaskWidth;
                    sharedHeight = imageMaskHeight;
                } else {
                    const choiceElement = getChoiceContainerElement();
                    const choiceRect = choiceElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (choiceRect && imageRect && choiceRect.width > 0 && choiceRect.height > 0) {
                        const previewScale = getPreviewScaleForElement(choiceElement);
                        sharedWidth = toUnscaledLength(choiceRect.width, previewScale);
                        sharedHeight = toUnscaledLength(choiceRect.height, previewScale);
                        sharedOffsetX = toUnscaledLength(imageRect.left - choiceRect.left, previewScale);
                        sharedOffsetY = toUnscaledLength(imageRect.top - choiceRect.top, previewScale);
                    }
                }
                sharedBgMaskForImage = buildVignetteMaskImage(backgroundStyle, 'objectBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight
                });
                if (sharedBgMaskForImage && sharedWidth > 0 && sharedHeight > 0) {
                    sharedBgMaskSize = `${sharedWidth}px ${sharedHeight}px`;
                    sharedBgMaskPosition = `${-sharedOffsetX}px ${-sharedOffsetY}px`;
                }
            }
        }
        const finalAddonMasks = [addonImgMask, addonBgMaskForImage, sharedBgMaskForImage].filter(Boolean) as string[];
        const finalAddonImageMask = finalAddonMasks.join(', ');
        const hasAddonImgMask = !!addonImgMask;
        const hasAddonBgMaskForImage = !!addonBgMaskForImage;
        const hasSharedBgMaskForImage = !!sharedBgMaskForImage;
        const finalAddonMaskSizes: string[] = [];
        const finalAddonMaskPositions: string[] = [];
        if (hasAddonImgMask) {
            finalAddonMaskSizes.push('100% 100%');
            finalAddonMaskPositions.push('0 0');
        }
        if (hasAddonBgMaskForImage) {
            finalAddonMaskSizes.push(addonBgMaskForImageSize);
            finalAddonMaskPositions.push(addonBgMaskForImagePosition);
        }
        if (hasSharedBgMaskForImage) {
            finalAddonMaskSizes.push(sharedBgMaskSize);
            finalAddonMaskPositions.push(sharedBgMaskPosition);
        }
        const finalAddonImageMaskSize = finalAddonMaskSizes.length > 0 ? finalAddonMaskSizes.join(', ') : '100% 100%';
        const finalAddonImageMaskPosition = finalAddonMaskPositions.length > 0 ? finalAddonMaskPositions.join(', ') : '0 0';
        const finalAddonImageMaskComposite = (hasAddonImgMask && addonImgMaskComposite.standard === 'add')
            || (hasAddonBgMaskForImage && addonBgMaskForImageComposite.standard === 'add')
            || (hasSharedBgMaskForImage && sharedBgMaskForImageComposite.standard === 'add')
            ? { webkit: 'source-over', standard: 'add' }
            : { webkit: 'source-in', standard: 'intersect' };

        styles.push('display: block; width: 100%; position: relative; z-index: 0;');
        if (getImageSamplingNearestForField(addon, 'image', false)) {
            styles.push('image-rendering: crisp-edges; image-rendering: pixelated;');
        }
        if (useDesign) {
            if (addonImageStyle.addonImgObjectFillIsOn) {
                styles.push(`object-fit: ${addonImageStyle.addonImgObjectFillStyle};`);
                const imgHeight = choice.addonImgObjectFillHeight || objectImageStyle.addonImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px`);
                }
            }
            styles.push(`border-radius: ${addonImageStyle.addonImgBorderRadiusTopLeft}${suffix} ${addonImageStyle.addonImgBorderRadiusTopRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomRight}${suffix} ${addonImageStyle.addonImgBorderRadiusBottomLeft}${suffix};`);
            if (addonImageStyle.addonImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (addonImageStyle.addonImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || addonImageStyle.addonImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || addonImageStyle.addonImgBorderColor;
                styles.push(buildBorderCss(addonImageStyle.addonImgBorderWidth, addonImageStyle.addonImgBorderStyle, borderColor));
            }
        } else {
            if (objectImageStyle.objectImgObjectFillIsOn) {
                styles.push(`object-fit: ${objectImageStyle.objectImgObjectFillStyle};`);
                const imgHeight = row?.objectImgObjectFillHeight || objectImageStyle.objectImgObjectFillHeight;
                if (imgHeight) {
                    styles.push(`height: ${imgHeight}px;`);
                }
            }
            styles.push(`border-radius: ${objectImageStyle.objectImgBorderRadiusTopLeft}${suffix} ${objectImageStyle.objectImgBorderRadiusTopRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomLeft}${suffix};`);
            if (objectImageStyle.objectImgOverflowIsOn) {
                styles.push(`overflow: hidden;`);
            }
            if (objectImageStyle.objectImgBorderIsOn) {
                const borderColor = isEnabled ? ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) || objectImageStyle.objectImgBorderColor : (filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) || objectImageStyle.objectImgBorderColor;
                styles.push(buildBorderCss(objectImageStyle.objectImgBorderWidth, objectImageStyle.objectImgBorderStyle, borderColor));
            }
        }
        const inheritedObjectBypass = getOptionBool(objectImageStyle.objectImgBypassFiltersIsOn, getOptionBool(objectImageStyle.rowImgBypassFiltersIsOn, false));
        const bypassFilters = useDesign
            ? getOptionBool(addonImageStyle.addonImgBypassFiltersIsOn, inheritedObjectBypass)
            : inheritedObjectBypass;
        const layerModeSourceMode: 'sel' | 'req' | 'unsel' = (!isEnabled || !addonEnabled)
            ? 'req'
            : (addon.isSelectable ? (addon.isActive ? 'sel' : 'unsel') : (isActive ? 'sel' : 'unsel'));
        const layerModeSourceValue = buildFilterValueForMode(layerModeSourceMode);
        const layerModeSourceFilter = layerModeSourceValue ? `filter:${layerModeSourceValue};` : '';
        if (addonImgVignette && !(bypassFilters && useChoiceLayerFilterMode)) {
            styles.push(`box-shadow: ${addonImgVignette};`);
        }
        if (bypassFilters) {
            styles.push('--choice-layer-bypass-image: 1;');
            const baseSourceFilter = addon.isSelectable ? addonFilter : (addonFilter || sharedChoiceFilter);
            const sourceFilter = useChoiceLayerFilterMode ? (layerModeSourceFilter || baseSourceFilter) : baseSourceFilter;
            if (useChoiceLayerFilterMode) {
                const inverseFilter = buildInverseFilterDeclaration(sourceFilter);
                const inverseFilterValue = inverseFilter
                    ? inverseFilter.replace(/^\s*filter\s*:\s*/i, '').replace(/;\s*$/i, '').trim()
                    : '';
                styles.push(`filter: ${inverseFilterValue || 'none'};`);
            } else {
                const inverseFilter = buildInverseFilterDeclaration(sourceFilter);
                if (inverseFilter) {
                    styles.push(inverseFilter);
                }
            }
        }
        if (finalAddonImageMask) {
            const isMultiMask = finalAddonImageMask.includes(',');
            if (isMultiMask) {
                styles.push(`-webkit-mask-image: ${finalAddonImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalAddonImageMaskSize}; -webkit-mask-position: ${finalAddonImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${finalAddonImageMaskComposite.webkit};`);
                styles.push(`mask-image: ${finalAddonImageMask}; mask-repeat: no-repeat; mask-size: ${finalAddonImageMaskSize}; mask-position: ${finalAddonImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${finalAddonImageMaskComposite.standard};`);
            } else {
                styles.push(`-webkit-mask-image: ${finalAddonImageMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: ${finalAddonImageMaskSize}; -webkit-mask-position: ${finalAddonImageMaskPosition}; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box;`);
                styles.push(`mask-image: ${finalAddonImageMask}; mask-repeat: no-repeat; mask-size: ${finalAddonImageMaskSize}; mask-position: ${finalAddonImageMaskPosition}; mask-origin: padding-box; mask-clip: padding-box;`);
            }
        }

        return styles.join(' ');
    });
    let addonImageWrap = $derived.by(() => {
        const useDesign = addonImageStyle.useAddonImage;
        const width = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageWidth, 100)
            : resolveNumericStyle(objectImageStyle.objectImageWidth, 100);
        const marginTop = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageMarginTop, 0)
            : resolveNumericStyle(objectImageStyle.objectImageMarginTop, 0);
        const marginBottom = useDesign
            ? resolveNumericStyle(addonImageStyle.addonImageMarginBottom, 0)
            : resolveNumericStyle(objectImageStyle.objectImageMarginBottom, 0);
        return `position: relative; display: block; width: ${width}%; margin: ${marginTop}% auto ${marginBottom}% auto;`;
    });
    let addonImageOverlayStyle = $derived.by(() => {
        addonImageClientWidth;
        addonImageClientHeight;
        windowWidth;
        const useDesign = addonImageStyle.useAddonImage;
        const source = useDesign ? addonImageStyle : objectImageStyle;
        const prefix = useDesign ? 'addonImg' : 'objectImg';
        const overlayCss = buildVignetteOverlayLayerCss(source, prefix, {
            viewportWidth: windowWidth,
            elementWidth: addonImageClientWidth,
            elementHeight: addonImageClientHeight,
            size: '100% 100%',
            position: '0 0'
        });
        if (!overlayCss) return '';

        const suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const borderIsOn = useDesign ? addonImageStyle.addonImgBorderIsOn : objectImageStyle.objectImgBorderIsOn;
        const borderWidth = useDesign ? addonImageStyle.addonImgBorderWidth : objectImageStyle.objectImgBorderWidth;
        const inset = borderIsOn ? Math.max(0, Number(borderWidth ?? 0)) : 0;
        const tl = useDesign ? (addonImageStyle.addonImgBorderRadiusTopLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonImageStyle.addonImgBorderRadiusTopRight ?? 0) : (objectImageStyle.objectImgBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomRight ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomLeft ?? 0);

        const styles = [
            'position:absolute;',
            'z-index:2;',
            'pointer-events:none;',
            `inset:${inset}px;`,
            `border-radius:${tl}${suffix} ${tr}${suffix} ${br}${suffix} ${bl}${suffix};`
        ];
        styles.push(overlayCss);
        return styles.join(' ');
    });
    let addonImageSharedOverlayStyle = $derived.by(() => {
        addonImageClientWidth;
        addonImageClientHeight;
        addonClientWidth;
        addonClientHeight;
        windowWidth;
        const useDesign = addonImageStyle.useAddonImage;
        let overlayCss = '';
        let sharedWidth = addonClientWidth;
        let sharedHeight = addonClientHeight;
        let sharedOffsetX = 0;
        let sharedOffsetY = 0;
        let size = '100% 100%';
        let position = '0 0';

        if (addonStyle.useAddonDesign && isVignetteEnabled(addonStyle, 'addonBg')) {
            const addonBgAffectsText = getOptionBool(addonStyle.addonBgVignetteAffectText, true);
            if (!addonBgAffectsText) {
                if (isBackpack && addonImageClientWidth > 0 && addonImageClientHeight > 0) {
                    sharedWidth = addonImageClientWidth;
                    sharedHeight = addonImageClientHeight;
                } else {
                    const addonRect = addonElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (addonRect && imageRect && addonRect.width > 0 && addonRect.height > 0) {
                        const previewScale = getPreviewScaleForElement(addonElement);
                        sharedWidth = toUnscaledLength(addonRect.width, previewScale);
                        sharedHeight = toUnscaledLength(addonRect.height, previewScale);
                        sharedOffsetX = toUnscaledLength(imageRect.left - addonRect.left, previewScale);
                        sharedOffsetY = toUnscaledLength(imageRect.top - addonRect.top, previewScale);
                    }
                }
                const hasSharedSize = sharedWidth > 0 && sharedHeight > 0;
                size = hasSharedSize ? `${sharedWidth}px ${sharedHeight}px` : '100% 100%';
                position = hasSharedSize ? `${-sharedOffsetX}px ${-sharedOffsetY}px` : '0 0';
                overlayCss = buildVignetteOverlayLayerCss(addonStyle, 'addonBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight,
                    size,
                    position
                });
            }
        } else {
            const objectBgAffectsText = getOptionBool(backgroundStyle.objectBgVignetteAffectText, true);
            if (!objectBgAffectsText) {
                if (isBackpack && addonImageClientWidth > 0 && addonImageClientHeight > 0) {
                    sharedWidth = addonImageClientWidth;
                    sharedHeight = addonImageClientHeight;
                } else {
                    const choiceElement = getChoiceContainerElement();
                    const choiceRect = choiceElement?.getBoundingClientRect();
                    const imageRect = addonImageElement?.getBoundingClientRect();
                    if (choiceRect && imageRect && choiceRect.width > 0 && choiceRect.height > 0) {
                        const previewScale = getPreviewScaleForElement(choiceElement);
                        sharedWidth = toUnscaledLength(choiceRect.width, previewScale);
                        sharedHeight = toUnscaledLength(choiceRect.height, previewScale);
                        sharedOffsetX = toUnscaledLength(imageRect.left - choiceRect.left, previewScale);
                        sharedOffsetY = toUnscaledLength(imageRect.top - choiceRect.top, previewScale);
                    }
                }
                const hasSharedSize = sharedWidth > 0 && sharedHeight > 0;
                size = hasSharedSize ? `${sharedWidth}px ${sharedHeight}px` : '100% 100%';
                position = hasSharedSize ? `${-sharedOffsetX}px ${-sharedOffsetY}px` : '0 0';
                overlayCss = buildVignetteOverlayLayerCss(backgroundStyle, 'objectBg', {
                    viewportWidth: windowWidth,
                    elementWidth: sharedWidth,
                    elementHeight: sharedHeight,
                    size,
                    position
                });
            }
        }
        if (!overlayCss) return '';

        const suffix = (useDesign ? addonImageStyle.addonImgBorderRadiusIsPixels : objectImageStyle.objectImgBorderRadiusIsPixels) ? 'px' : '%';
        const borderIsOn = useDesign ? addonImageStyle.addonImgBorderIsOn : objectImageStyle.objectImgBorderIsOn;
        const borderWidth = useDesign ? addonImageStyle.addonImgBorderWidth : objectImageStyle.objectImgBorderWidth;
        const inset = borderIsOn ? Math.max(0, Number(borderWidth ?? 0)) : 0;
        const tl = useDesign ? (addonImageStyle.addonImgBorderRadiusTopLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusTopLeft ?? 0);
        const tr = useDesign ? (addonImageStyle.addonImgBorderRadiusTopRight ?? 0) : (objectImageStyle.objectImgBorderRadiusTopRight ?? 0);
        const br = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomRight ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomRight ?? 0);
        const bl = useDesign ? (addonImageStyle.addonImgBorderRadiusBottomLeft ?? 0) : (objectImageStyle.objectImgBorderRadiusBottomLeft ?? 0);

        const styles = [
            'position:absolute;',
            'z-index:3;',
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
        if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.reqFilterSTextColor));
        } else if ((addon.isActive || isActive && !addon.isSelectable) && filterStyle.selScoreTextColorIsOn) {
            style.push(buildColorOrGradientTextCss(filterStyle.selFilterSTextColor));
        } else {
            style.push(`color: ${resolveTextColorWithFallback(textStyle.scoreTextColor, app.styling?.scoreTextColor)};`);
        }
        style.push(...buildTextAdvancedStyles(textStyle, 'scoreText'));
        if (addonColoredBackgroundVignetteSkipsText()) {
            style.push('position: relative; z-index: 1;');
        }

        return style.join(' ');
    });

    function addonWidthClass() {
        let addonWidth = (addon.addonWidth || 'col-12');
        let addonWidthNum = objectWidthToNum(addonWidth);
        let objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280) {
            return addonWidth;
        } else if ($winWidth > 720) {
            switch(addonWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return addonWidthNum === 1 ? 'col-12' : 'col-6';
        } else {
            return 'col-12';
        }
    }

    function copyAddon() {
        if (typeof app.tmpAddon === 'undefined') app.tmpAddon = [];
        app.tmpAddon.length = 0;
        app.tmpAddon.push(JSON.parse(JSON.stringify(addon)));
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    }

    function openRequirementTypeChooser(target: any) {
        if (onOpenRequirementTypeChooser) {
            onOpenRequirementTypeChooser(target);
            return;
        }
        dlgVariables.data = target;
        dlgVariables.isWord = false;
        dlgVariables.currentDialog = 'appRequirementTypeChooser';
    }

    function openRequirementMenu(target: any, orReq = false) {
        if (onOpenRequirementMenu) {
            onOpenRequirementMenu(target, orReq);
            return;
        }
        dlgVariables.data = target;
        dlgVariables.isWord = orReq;
        dlgVariables.currentDialog = 'appRequirement';
    }

    function copyRequireds() {
        if (addon.requireds.length > 0) {
            if (typeof app.tmpRequired === 'undefined') app.tmpRequired = [];
            app.tmpRequired.length = 0;
            for (let i = 0; i < addon.requireds.length; i++) {
                const required = JSON.parse(JSON.stringify(addon.requireds[i]));
                app.tmpRequired.push(required);
            }
            snackbarVariables.labelText = 'Copied to clipboard.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Nothing to copy.';
            snackbarVariables.isOpen = true;
        }
    }

    function pasteRequired() {
        if (typeof app.tmpRequired === 'undefined' || app.tmpRequired.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            for (let i = 0; i < app.tmpRequired.length; i++) {
                const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired[i]));
                addon.requireds.push(tmpRequired);
            }
        }
    }

    function requiredContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyRequireds();
        menuVariables.paste = () => pasteRequired();
        menuVariables.clear = () => clearClipboard(2);
        menuVariables.menu = () => {
            removeAnchor();
            openRequirementMenu(addon);
        };
        menuVariables.export = () => exportData(addon.requireds, 'req');
        menuVariables.parent = addon as any;
        menuVariables.importType = 'req';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }
    
    function moveAddonUp() {
        if (typeof choice !== 'undefined' && typeof index !== 'undefined' && index > 0) {
            choice.addons.splice(index - 1, 2, choice.addons[index], choice.addons[index - 1]);
        }
    }

    function moveAddonDown() {
        if (typeof choice !== 'undefined' && typeof index !== 'undefined' && index < choice.addons.length - 1) {
            choice.addons.splice(index, 2, choice.addons[index + 1], choice.addons[index]);
        }
    }

    function copyTooltip(e: Event) {
        navigator.clipboard.writeText(addon.imageSourceTooltip).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(addon.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }

    function toggleAutoActive() {
        if (addon.isAutoActive) {
            delete addon.isNotSelectable;
            delete addon.selectOnce;
            delete addon.isImageUpload;
            delete addon.customTextfieldIsOn;
            delete addon.textfieldIsOn;
            delete addon.idOfTheTextfieldWord;
            delete addon.wordPromptText;
            delete addon.wordChangeSelect;
            delete addon.wordChangeDeselect;
            delete addon.notDeselectedByClean;
            delete addon.activateAfterReset;
            delete addon.isSelectDelayed;
            delete addon.selectDelayTime;
            if (!addon.isActive) {
                selectObject(addon as SelectableAddon, row, options);
                if (addon.isActive) addon.forcedActivated = true;
            }
            if (!addon.isActive) tmpActivatedMap.set(addon.id, {multiple: 0});
        } else {
            delete addon.isAutoActive;
            delete addon.forcedActivated;
            tmpActivatedMap.delete(addon.id);
            if (addon.isActive) deselectObject(addon as SelectableAddon, row, options);
        }
    }

    function toggleSelectable() {
        if (addon.isSelectable) {
            const idx = choice.addons.indexOf(addon);
            addon.id = generateObjectId(0, app.objectIdLength, true);
            addon.scores = [];
            
            choiceMap.set(addon.id, {choice: choice.addons[idx] as SelectableAddon, row: row});
        } else {
            for (let i = 0; i < selectableAddonItems.length; i++) {
                const item = selectableAddonItems[i];
                delete addon[item];
            }

            choiceMap.delete(addon.id);
            addon.id = '';
        }
    }

    function createNewScore() {
        if (!addon.scores) addon.scores = [];
        addon.scores.push({
            idx: generateScoreId(0, 5),
            id: '',
            value: 0,
            type: '',
            requireds: [],
            beforeText: app.defaultBeforePoint,
            afterText: app.defaultAfterPoint,
            showScore: app.defaultUseShowScore
        });
    }

    function changeAddonId() {
        if (addon.id === '') {
            addon.id = addonId
        } else {
            if (addon.id !== addonId) {
                addon.id = checkDupId(addon.id, choiceMap);
                choiceMap.set(addon.id, {choice: addon as SelectableAddon, row: row});
                choiceMap.delete(addonId);
                addonId = addon.id;
            }
        }
    }

    function activateObject(localChoice: SelectableAddon, localRow: Row, e?: MouseEvent, isManually: boolean = false) {
        const target = e && e.target ? e.target as HTMLElement : null
        let origRow = localRow;
        const requirementsMet = checkRequirements(localChoice.requireds)
            && checkAllScriptRequirements(localChoice, undefined, choiceRaw)
            && (!localChoice.requirementScript || checkScriptRequirement(localChoice.requirementScript, undefined, choiceRaw));

        options.isOverDlg = false;
        options.isOverImg = false;

        if (localRow.isResultRow || localRow.isGroupRow) {
            const cMap = choiceMap.get(localChoice.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (localChoice.isSelectableMultiple) {
            if (localChoice.id === addon.id && localChoice.allowSelectByClick && Number(localChoice.multipleUseVariable ?? 0) === Number(localChoice.numMultipleTimesMinus ?? 0)) {
                if (!requirementsMet || localRow.isInfoRow || (isManually && localChoice.isNotSelectable) || localChoice.forcedActivated) return;
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'addon-')) return;
                }

                selectedOneMore(localChoice, origRow, options);
            }
        } else {
            if (requirementsMet && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable) && !localChoice.forcedActivated) {
                if (localChoice.isActive) {
                    if (!localChoice.selectOnce && !localChoice.isAutoActive) deselectObject(localChoice, origRow, options);
                } else {
                    selectObject(localChoice, origRow, options);
                }
            }
        }
    }
</script>

{#if bCreatorMode && (row.isEditModeOn || choice.isEditModeOn) && (!viewerMode || isShown) && !row.isResultRow && !row.isGroupRow && !row.isInfoRow}
    <div class={objectWidthClass()} style={objectWidthClampStyle()}>
        <div bind:clientWidth={width} class:position-relative={app.useChoiceEditBtn && !row.isEditModeOn && choice.isEditModeOn} class="container-fluid gx-0">
            {#if app.useChoiceEditBtn && !row.isEditModeOn && choice.isEditModeOn}
                <div class="choice-edit-button__edit-mode">
                    <IconButton onclickcapture={() => delete choice.isEditModeOn} size="button"><i class="mdi mdi-wrench"></i></IconButton>
                </div>
            {/if}
            <Card class="mx-1 my-2">
                <CardContent class="p-0">
                    <div class="toolbar justify-space-around">
                        {#each choiceToolbarButtons as choiceButton, i}
                            <Wrapper text={choiceButton.text}>
                                <IconButton disabled={choice.isActive && (i === 1 || i === 3)} onclickcapture={choiceButton.action} oncontextmenu={choiceButton.contextAction}><i class={choiceButton.icon}></i></IconButton>
                            </Wrapper>
                        {/each}
                    </div>
                    {#if row.isWeightedRandom}
                        <div class="col-12">
                            <VarField
                                bind:value={() => choice.randomWeight ?? 100, (v) => choice.randomWeight = v}
                                bind:expression={() => choice.varExpressions?.randomWeight ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.randomWeight = v; else delete choice.varExpressions.randomWeight; }}
                                type="number"
                                label="Random Weight"
                                placeholder="Random Weight"
                            />
                        </div>
                    {/if}
                    <div class="py-3 px-5 col-12">
                        {#if choice.image && !app.hideImages}
                            <button type="button" onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload', imgDialog.data = choice, imgDialog.imgProp = 'image'}} class="btn--image-background">
                                <img src={choice.image} alt="" loading="lazy" class="btn--image" style="max-height: 175px"/>
                            </button>
                        {/if}
                        <Button onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload', imgDialog.data = choice, imgDialog.imgProp = 'image'}} variant="raised">
                            <Label>Change Image</Label>
                        </Button>
                    </div>
                    {#if choice.isFreeFormChoice && choice.freeFormData}
                        <div class="px-3 py-2">
                            <FreeFormEditor bind:data={choice.freeFormData} />
                        </div>
                    {/if}
                    <div class="row g-1 px-2 py-2">
                        <div class="col-12">
                            {#if app.useTextEditor}
                                <Tiptap data={choice} dataProp="title" label="Choice Title" />
                            {:else}
                                <Textfield bind:value={choice.title} label="Choice Title" variant="filled" />
                            {/if}
                        </div>
                    </div>
                    <div class="row gx-1 px-2 pb-3">
                        <div class="col-12">
                            {#if app.useTextEditor}
                                <Tiptap data={choice} dataProp="text" textarea={true} label="Choice Text" />
                            {:else}
                                <Textfield textarea bind:value={choice.text} label="Choice Text" variant="filled" input$rows={5} />
                            {/if}
                        </div>
                    </div>
                    <div class="row g-1 px-2 pb-2">
                        <div class={app.hideChoiceDT ? 'col-12' : col6}>
                            <Textfield bind:value={choice.id} onfocus={() => choiceId = choice.id} onchange={() => changeObjectId()} label="Choice Id" variant="filled" disabled={choice.isActive} />
                        </div>
                        {#if !app.hideChoiceDT}
                            <div class={col6}>
                                <Textfield bind:value={() => choice.debugTitle ?? '', (e) => choice.debugTitle = e} label="Debug Title" variant="filled" />
                            </div>
                        {/if}
                    </div>
                    <div class="row g-1 px-2 pb-2">
                        <div class={col6}>
                            <VarField
                                bind:value={choice.template}
                                bind:expression={() => choice.varExpressions?.template ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.template = v; else delete choice.varExpressions.template; }}
                                type="select"
                                label="Template"
                                options={templates.map(i => ({ value: i.value, label: i.text ?? String(i.value) }))}
                            />
                        </div>
                        <div class={col6}>
                            <VarField
                                bind:value={choice.objectWidth}
                                bind:expression={() => choice.varExpressions?.objectWidth ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.objectWidth = v; else delete choice.varExpressions.objectWidth; }}
                                type="select"
                                label="Choices Per Row"
                                options={objectWidths.map(i => ({ value: i.value, label: i.text ?? String(i.value) }))}
                            />
                        </div>
                    </div>
                    <div class="toolbar justify-space-around">
                        {#each choiceBottomToolbarButtons as choiceButton}
                            <Wrapper text={choiceButton.text}>
                                <IconButton disabled={choice.isActive && choiceButton.icon !== 'mdi mdi-comment-plus'} onclickcapture={choiceButton.action} oncontextmenu={choiceButton.contextAction}><i class={choiceButton.icon}></i></IconButton>
                            </Wrapper>
                        {/each}
                    </div>
                    <Accordion>
                    {#if choice.scores.length > 0}
                        <Panel class="bordered-panel{panelScore ? ' on-top' : ''}" bind:open={panelScore} variant="unelevated" conditionalRender={true}>
                            <Header class="p-0">
                                Scores: {choice.scores.length}
                            </Header>
                            <AcdContent style="overflow:visible">
                                {#if panelScore}
                                <div class="row gy-4">
                                    {#each choice.scores as score, i}
                                        <div class="col-12 p-0">
                                            <ObjectScore score={score} choice={choice} isEditModeOn={true} num={i} />
                                            <Button onclickcapture={() => {choice.scores.splice(i, 1); scoreSet.delete(score.idx)}} class="w-100 mt-1" variant="raised" disabled={choice.isActive}>
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    {/each}
                                </div>
                                {/if}
                            </AcdContent>
                        </Panel>
                    {/if}
                    {#if choice.addons.length > 0}
                        <Panel class="bordered-panel {panelAddon ? 'on-top' : ''}" bind:open={panelAddon} variant="unelevated" conditionalRender={true}>
                            <Header class="p-0">
                                Addons: {choice.addons.length}
                            </Header>
                            <AcdContent style="overflow:visible">
                                {#if panelAddon}
                                <div class="row gy-4">
                                    <Wrapper text="Applies only when the choice image template is left or right." innerClass="mt-3 p-0">
                                        <FormField class="col-12 p-0">
                                            <Checkbox bind:checked={() => choice.useSeperateAddon ?? false, (e) => choice.useSeperateAddon = e} onchange={() => {
                                                if (!choice.useSeperateAddon) {
                                                    delete choice.useSeperateAddon;
                                                }
                                            }} />
                                            {#snippet label()}
                                                Use Seperate Layout
                                            {/snippet}
                                        </FormField>
                                    </Wrapper>
                                    <div class="col-12 p-0 mt-0">
                                        <Select bind:value={choice.addonJustify} label="Addon Justify" variant="filled">
                                            {#each justifies as justify}
                                                <Option value={justify}>{justify}</Option>
                                            {/each}
                                        </Select>
                                    </div>
                                    {#each choice.addons as addon, i}
                                        <div class="col-12 p-0">
                                            <ObjectAddon row={row} choice={choice} addon={addon} isEditModeOn={true} index={i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv}/>
                                            <Button disabled={addon.isActive} onclickcapture={() => {choiceMap.delete(addon.id); choice.addons.splice(i, 1);}} class="w-100 mt-1" variant="raised">
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    {/each}
                                </div>
                                {/if}
                            </AcdContent>
                        </Panel>
                    {/if}
                    {#if choice.requireds.length > 0}
                        <Panel class="bordered-panel {panelReq ? 'on-top' : ''}" bind:open={panelReq} variant="unelevated" conditionalRender={true}>
                            <Header class="p-0">
                                Requirements: {choice.requireds.length}
                            </Header>
                            <AcdContent style="overflow:visible">
                                {#if panelReq}
                                <div class="row">
                                    {#each choice.requireds as req, i}
                                        <div class="{req.requireds.length > 0 || req.type === 'or' ? 'col-12' : reqCol} p-2">
                                            <ObjectRequired required={req} isEditModeOn={true} data={choice} index={i} />
                                            <Button onclickcapture={() => choice.requireds.splice(i, 1)} class="w-100 mt-1" variant="raised" disabled={choice.isActive}>
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    {/each}
                                </div>
                                {/if}
                            </AcdContent>
                        </Panel>
                    {/if}
                    {#if choice.groups.length > 0}
                        <Panel class="bordered-panel {panelGroup ? 'on-top' : ''}" bind:open={panelGroup} variant="unelevated" conditionalRender={true}>
                            <Header class="p-0">
                                Groups: {choice.groups.length}
                            </Header>
                            <AcdContent style="overflow:visible">
                                {#if panelGroup}
                                <div class="row">
                                    {#each choice.groups, i}
                                        <div class="col-12 p-0 pb-2">
                                            <ObjectGroup choice={choice} index={i} />
                                            <Button onclickcapture={() => deleteGroup(i)} class="w-100 mt-1" variant="raised" disabled={choice.isActive}>
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    {/each}
                                </div>
                                {/if}
                            </AcdContent>
                        </Panel>
                    {/if}
                    <Panel class="bordered-panel" variant="unelevated">
                        <Header class="p-0">
                            Functions:
                        </Header>
                        <AcdContent class="p-0">
                            <Accordion class="p-0">
                                <Panel class="bordered-panel" bind:open={panel01} variant="unelevated" conditionalRender={true}>
                                    <Header class="p-0">
                                        - This Choice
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
                                            <div class="{choice.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.isSelectableMultiple ?? false, (v) => {
                                                        choice.isSelectableMultiple = v;
                                                        if (v) {
                                                            choice.numMultipleTimesMinus = 0;
                                                            choice.numMultipleTimesPluss = app.defaultChoiceMaxNum;
                                                            choice.initMultipleTimesMinus = 0;
                                                            choice.isMultipleUseVariable = true;
                                                            delete choice.isAutoActive;
                                                            tmpActivatedMap.delete(choice.id);
                                                        } else {
                                                            delete choice.isSelectableMultiple;
                                                            delete choice.isMultipleUseVariable;
                                                            delete choice.multipleScoreId;
                                                            delete choice.hideMultipleCounter;
                                                            delete choice.numMultipleTimesMinus;
                                                            delete choice.numMultipleTimesPluss;
                                                            delete choice.initMultipleTimesMinus;
                                                            delete choice.allowSelectByClick;
                                                            delete choice.useSlider;
                                                            delete choice.hideCounter;
                                                            if (typeof choice.scores !== 'undefined') {
                                                                for (let i = 0; i < choice.scores.length; i++) {
                                                                    const score = choice.scores[i];
                                                                    delete score.multiplyByTimes;
                                                                    delete score.displayMulScore;
                                                                }
                                                            }
                                                        }
                                                    }}
                                                    bind:expression={() => choice.varExpressions?.isSelectableMultiple ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isSelectableMultiple = v; else delete choice.varExpressions.isSelectableMultiple; }}
                                                    type="checkbox"
                                                    label="Can Be Selected Multiple Times"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'isSelectableMultiple')}
                                                <Wrapper innerClass="m-0 p-0" text="Disabling this checkbox will make most features unavailable.">
                                                    <FormField class="{choice.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                        <Checkbox bind:checked={() => choice.isMultipleUseVariable ?? false, (e) => choice.isMultipleUseVariable = e} onchange={() => {
                                                            if (choice.isMultipleUseVariable) {
                                                                delete choice.multipleScoreId;
                                                            } else {
                                                                delete choice.isMultipleUseVariable;
                                                                if (typeof choice.scores !== 'undefined') {
                                                                    for (let i = 0; i < choice.scores.length; i++) {
                                                                        const score = choice.scores[i];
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
                                                        bind:value={() => choice.allowSelectByClick ?? false, (v) => { if (v) choice.allowSelectByClick = v; else delete choice.allowSelectByClick; }}
                                                        bind:expression={() => choice.varExpressions?.allowSelectByClick ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.allowSelectByClick = v; else delete choice.varExpressions.allowSelectByClick; }}
                                                        type="checkbox"
                                                        label="Allow First Selection by Clicking the Choice"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'allowSelectByClick')}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.hideCounterUntilSelect ?? false, (v) => { if (v) choice.hideCounterUntilSelect = v; else delete choice.hideCounterUntilSelect; }}
                                                            bind:expression={() => choice.varExpressions?.hideCounterUntilSelect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.hideCounterUntilSelect = v; else delete choice.varExpressions.hideCounterUntilSelect; }}
                                                            type="checkbox"
                                                            label="Hide Counter Until First Selection"
                                                        />
                                                    </div>
                                                {/if}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.hideMultipleCounter ?? false, (v) => { if (v) choice.hideMultipleCounter = v; else delete choice.hideMultipleCounter; }}
                                                        bind:expression={() => choice.varExpressions?.hideMultipleCounter ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.hideMultipleCounter = v; else delete choice.varExpressions.hideMultipleCounter; }}
                                                        type="checkbox"
                                                        label="Hide Counter if Requirement Is Missing"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.useSlider ?? false, (v) => { if (v) choice.useSlider = v; else { delete choice.useSlider; delete choice.hideCounter; } }}
                                                        bind:expression={() => choice.varExpressions?.useSlider ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.useSlider = v; else delete choice.varExpressions.useSlider; }}
                                                        type="checkbox"
                                                        label="Enable Slider for Selection"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'useSlider')}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.hideCounter ?? false, (v) => { if (v) choice.hideCounter = v; else delete choice.hideCounter; }}
                                                            bind:expression={() => choice.varExpressions?.hideCounter ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.hideCounter = v; else delete choice.varExpressions.hideCounter; }}
                                                            type="checkbox"
                                                            label="Hide Counter Completely"
                                                        />
                                                    </div>
                                                {/if}
                                                {#if !choice.isMultipleUseVariable}
                                                    <div class="col-12 m-1">The point type used here should only be used for this choice.</div>
                                                    <div class:disabled={choice.isActive} class="col-12 m-1 px-2">
                                                        <Autocomplete
                                                            options={getPointTypes()}
                                                            getOptionLabel={getPointTypeLabel}
                                                            bind:value={choice.multipleScoreId}
                                                            label="Point Type"
                                                            toggle={true}
                                                            showMenuWithNoInput={true}
                                                            textfield$variant="filled"
                                                            class="w-100 p-0"
                                                        />
                                                    </div>
                                                {/if}
                                                <div class:disabled={choice.isActive} class="col-12 m-1 px-2">
                                                    <Wrapper text="Some features may not work properly if this value is set below 0.">
                                                        <VarField
                                                            bind:value={() => choice.numMultipleTimesMinus ?? 0, (v) => { choice.numMultipleTimesMinus = v; choice.initMultipleTimesMinus = v; }}
                                                            bind:expression={() => choice.varExpressions?.numMultipleTimesMinus ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.numMultipleTimesMinus = v; else delete choice.varExpressions.numMultipleTimesMinus; }}
                                                            type="number"
                                                            label="Minus Stop"
                                                            placeholder="Number at which the minus stops working"
                                                        />
                                                    </Wrapper>
                                                    <VarField
                                                        bind:value={() => choice.numMultipleTimesPluss ?? 0, (v) => choice.numMultipleTimesPluss = v}
                                                        bind:expression={() => choice.varExpressions?.numMultipleTimesPluss ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.numMultipleTimesPluss = v; else delete choice.varExpressions.numMultipleTimesPluss; }}
                                                        type="number"
                                                        label="Plus Stop"
                                                        placeholder="Number at which the plus stops working"
                                                    />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="{choice.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.isNotSelectable ?? false, (v) => { if (v) choice.isNotSelectable = v; else delete choice.isNotSelectable; }}
                                                    bind:expression={() => choice.varExpressions?.isNotSelectable ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isNotSelectable = v; else delete choice.varExpressions.isNotSelectable; }}
                                                    type="checkbox"
                                                    label="Cannot Be Selected Manually"
                                                />
                                            </div>
                                            <div class="{choice.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.requireFulfillableScore ?? false, (v) => { if (v) choice.requireFulfillableScore = v; else delete choice.requireFulfillableScore; }}
                                                    bind:expression={() => choice.varExpressions?.requireFulfillableScore ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.requireFulfillableScore = v; else delete choice.varExpressions.requireFulfillableScore; }}
                                                    type="checkbox"
                                                    label="Cannot Select If No Score Can Be Fulfilled"
                                                />
                                            </div>
                                            <div class="{choice.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.selectOnce ?? false, (v) => { if (v) choice.selectOnce = v; else delete choice.selectOnce; }}
                                                    bind:expression={() => choice.varExpressions?.selectOnce ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.selectOnce = v; else delete choice.varExpressions.selectOnce; }}
                                                    type="checkbox"
                                                    label="Cannot Be Deselected Manually"
                                                />
                                            </div>
                                            <div class="{choice.isSelectableMultiple ? 'disabled ' : ''}col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.isAutoActive ?? false, (v) => { choice.isAutoActive = v; toggleAutoActive(); }}
                                                    bind:expression={() => choice.varExpressions?.isAutoActive ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isAutoActive = v; else delete choice.varExpressions.isAutoActive; }}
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
                                                <div class="{choice.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.notDeselectedByClean ?? false, (v) => { if (v) choice.notDeselectedByClean = v; else { delete choice.notDeselectedByClean; delete choice.activateAfterReset; } }}
                                                        bind:expression={() => choice.varExpressions?.notDeselectedByClean ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.notDeselectedByClean = v; else delete choice.varExpressions.notDeselectedByClean; }}
                                                        type="checkbox"
                                                        label="Cannot Be Reset Manually"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isNotResult ?? false, (v) => { if (v) choice.isNotResult = v; else delete choice.isNotResult; }}
                                                        bind:expression={() => choice.varExpressions?.isNotResult ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isNotResult = v; else delete choice.varExpressions.isNotResult; }}
                                                        type="checkbox"
                                                        label="Cannot Be Shown in Result Row"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isNotSearchable ?? false, (v) => { if (v) choice.isNotSearchable = v; else delete choice.isNotSearchable; }}
                                                        bind:expression={() => choice.varExpressions?.isNotSearchable ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isNotSearchable = v; else delete choice.varExpressions.isNotSearchable; }}
                                                        type="checkbox"
                                                        label="Cannot Be Searched"
                                                    />
                                                </div>
                                                <div class="{choice.isAutoActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isSelectDelayed ?? false, (v) => { if (v) { choice.isSelectDelayed = v; choice.selectDelayTime = 1000; } else { delete choice.isSelectDelayed; delete choice.selectDelayTime; } }}
                                                        bind:expression={() => choice.varExpressions?.isSelectDelayed ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isSelectDelayed = v; else delete choice.varExpressions.isSelectDelayed; }}
                                                        type="checkbox"
                                                        label="Will Be Selected After a Delay"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'isSelectDelayed')}
                                                    <div class="col-12 m-1">Do not use this feature unless you know exactly what you're doing. User interactions during the delay may cause unexpected issues.</div>
                                                    <div class="col-12 m-1 px-2">
                                                        <VarField
                                                            bind:value={() => choice.selectDelayTime ?? 0, (v) => choice.selectDelayTime = v}
                                                            bind:expression={() => choice.varExpressions?.selectDelayTime ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.selectDelayTime = v; else delete choice.varExpressions.selectDelayTime; }}
                                                            type="number"
                                                            label="Delay (ms)"
                                                            placeholder="Delay (ms)"
                                                        />
                                                    </div>
                                                {/if}
                                                <div class="{choice.isActive ? 'disabled ' : ''}col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isImageUpload ?? false, (v) => { if (v) choice.isImageUpload = v; else delete choice.isImageUpload; }}
                                                        bind:expression={() => choice.varExpressions?.isImageUpload ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isImageUpload = v; else delete choice.varExpressions.isImageUpload; }}
                                                        type="checkbox"
                                                        label="Allows the Player to Upload Image"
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
                                                        bind:value={() => choice.showScoreInAddon ?? false, (v) => { if (v) choice.showScoreInAddon = v; else delete choice.showScoreInAddon; }}
                                                        bind:expression={() => choice.varExpressions?.showScoreInAddon ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.showScoreInAddon = v; else delete choice.varExpressions.showScoreInAddon; }}
                                                        type="checkbox"
                                                        label="Show Scores in First Visible Addon"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.showReqInAddon ?? false, (v) => { if (v) choice.showReqInAddon = v; else delete choice.showReqInAddon; }}
                                                        bind:expression={() => choice.varExpressions?.showReqInAddon ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.showReqInAddon = v; else delete choice.varExpressions.showReqInAddon; }}
                                                        type="checkbox"
                                                        label="Show Requirements in First Visible Addon"
                                                    />
                                                </div>
                                                <div class:disabled={choice.isActive} class="col-12 m-1 px-2">
                                                    <VarField
                                                        bind:value={() => choice.hidden ?? '1', (v) => choice.hidden = v}
                                                        bind:expression={() => choice.varExpressions?.hidden ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.hidden = v; else delete choice.varExpressions.hidden; }}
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
                                        <div class:disabled={choice.isActive} class="row gy-3">
                                            <FormField class="col-12 m-1 p-0">
                                                <Checkbox bind:checked={otherChoiceSelectionIsOpen} />
                                                {#snippet label()}
                                                    Control Selection
                                                {/snippet}
                                            </FormField>
                                            {#if otherChoiceSelectionIsOpen}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.cleanACtivatedOnSelect ?? false, (v) => { if (v) choice.cleanACtivatedOnSelect = v; else delete choice.cleanACtivatedOnSelect; }}
                                                    bind:expression={() => choice.varExpressions?.cleanACtivatedOnSelect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.cleanACtivatedOnSelect = v; else delete choice.varExpressions.cleanACtivatedOnSelect; }}
                                                    type="checkbox"
                                                    label="Clear All Selected Choices"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.activateOtherChoice ?? false, (v) => { if (v) choice.activateOtherChoice = v; else { delete choice.activateOtherChoice; delete choice.isNotDeactivate; delete choice.isAllowDeselect; delete choice.isActivateRandom; delete choice.numActivateRandom; delete choice.activateThisChoice; delete choice.activateAfterReset; } }}
                                                    bind:expression={() => choice.varExpressions?.activateOtherChoice ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.activateOtherChoice = v; else delete choice.varExpressions.activateOtherChoice; }}
                                                    type="checkbox"
                                                    label="Force Other Choices to Be Active"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'activateOtherChoice')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isNotDeactivate ?? false, (v) => { if (v) choice.isNotDeactivate = v; else delete choice.isNotDeactivate; }}
                                                        bind:expression={() => choice.varExpressions?.isNotDeactivate ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isNotDeactivate = v; else delete choice.varExpressions.isNotDeactivate; }}
                                                        type="checkbox"
                                                        label="Keep Other Choices Active when Deselected"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isAllowDeselect ?? false, (v) => { if (v) choice.isAllowDeselect = v; else { delete choice.isAllowDeselect; delete choice.activateAfterReset; } }}
                                                        bind:expression={() => choice.varExpressions?.isAllowDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isAllowDeselect = v; else delete choice.varExpressions.isAllowDeselect; }}
                                                        type="checkbox"
                                                        label="Allow Deselection of Activated Choices"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'isAllowDeselect') && showExprSubOptions(choice, 'notDeselectedByClean')}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.activateAfterReset ?? false, (v) => { if (v) choice.activateAfterReset = v; else delete choice.activateAfterReset; }}
                                                            bind:expression={() => choice.varExpressions?.activateAfterReset ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.activateAfterReset = v; else delete choice.varExpressions.activateAfterReset; }}
                                                            type="checkbox"
                                                            label="Activate Choices Again After Reset"
                                                        />
                                                    </div>
                                                {/if}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isNotActiveUnselectable ?? false, (v) => { if (v) choice.isNotActiveUnselectable = v; else delete choice.isNotActiveUnselectable; }}
                                                        bind:expression={() => choice.varExpressions?.isNotActiveUnselectable ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isNotActiveUnselectable = v; else delete choice.varExpressions.isNotActiveUnselectable; }}
                                                        type="checkbox"
                                                        label="Prevent Activation of Unselectable Choices"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.isActivateRandom ?? false, (v) => { if (v) { choice.isActivateRandom = v; choice.numActivateRandom = 0; } else delete choice.isActivateRandom; }}
                                                        bind:expression={() => choice.varExpressions?.isActivateRandom ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isActivateRandom = v; else delete choice.varExpressions.isActivateRandom; }}
                                                        type="checkbox"
                                                        label="Activate Choices at Random"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 px-4">
                                                    Using the same ID multiple times may cause issues. You can use comma to activate multiple choices (ID,ID,ID/ON#1).
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    {#if showExprSubOptions(choice, 'isActivateRandom')}
                                                        <VarField
                                                            bind:value={() => choice.numActivateRandom ?? 0, (v) => choice.numActivateRandom = v}
                                                            bind:expression={() => choice.varExpressions?.numActivateRandom ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.numActivateRandom = v; else delete choice.varExpressions.numActivateRandom; }}
                                                            type="number"
                                                            label="Number to Activate"
                                                            placeholder="Number of choices to activate"
                                                        />
                                                    {/if}
                                                    <Textfield bind:value={() => choice.activateThisChoice ?? '', (e) => choice.activateThisChoice = e} label="Choice / Group IDs" variant="filled" />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.reselectChoices ?? false, (v) => {
                                                        if (v) {
                                                            choice.reselectChoices = v;
                                                        } else {
                                                            delete choice.reselectChoices;
                                                            delete choice.reselectTargets;
                                                            delete choice.reselectOnSelect;
                                                            delete choice.reselectOnDeselect;
                                                        }
                                                    }}
                                                    bind:expression={() => choice.varExpressions?.reselectChoices ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.reselectChoices = v; else delete choice.varExpressions.reselectChoices; }}
                                                    type="checkbox"
                                                    label="Reselect Choices"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'reselectChoices')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => getReselectOnSelectValue(choice), (v) => choice.reselectOnSelect = v}
                                                        bind:expression={() => choice.varExpressions?.reselectOnSelect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.reselectOnSelect = v; else delete choice.varExpressions.reselectOnSelect; }}
                                                        type="checkbox"
                                                        label="On Select"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.reselectOnDeselect ?? false, (v) => choice.reselectOnDeselect = v}
                                                        bind:expression={() => choice.varExpressions?.reselectOnDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.reselectOnDeselect = v; else delete choice.varExpressions.reselectOnDeselect; }}
                                                        type="checkbox"
                                                        label="On Deselect"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 px-4">
                                                    Uses comma-separated targets like <code>[/choice_id_1/], (/group_id_1/), [/choice_id_2/]</code>.
                                                </div>
                                                <div class="col-12 m-1 px-2">
                                                    <Textfield bind:value={() => choice.reselectTargets ?? '', (e) => choice.reselectTargets = e} label="Choice / Group IDs" variant="filled" />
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
                                                    bind:value={() => choice.duplicateRow ?? false, (v) => { if (v) choice.duplicateRow = v; else { delete choice.duplicateRow; delete choice.dRowAddSufReq; delete choice.dRowAddSufFunc; delete choice.duplicateRowId; delete choice.duplicateRowPlace; } }}
                                                    bind:expression={() => choice.varExpressions?.duplicateRow ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.duplicateRow = v; else delete choice.varExpressions.duplicateRow; }}
                                                    type="checkbox"
                                                    label="Duplicate a Row"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'duplicateRow')}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.dRowAddSufReq ?? false, (v) => { if (v) choice.dRowAddSufReq = v; else delete choice.dRowAddSufReq; }}
                                                        bind:expression={() => choice.varExpressions?.dRowAddSufReq ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.dRowAddSufReq = v; else delete choice.varExpressions.dRowAddSufReq; }}
                                                        type="checkbox"
                                                        label="Do Not Add Suffix to Requirement IDs"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.dRowAddSufFunc ?? false, (v) => { if (v) choice.dRowAddSufFunc = v; else delete choice.dRowAddSufFunc; }}
                                                        bind:expression={() => choice.varExpressions?.dRowAddSufFunc ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.dRowAddSufFunc = v; else delete choice.varExpressions.dRowAddSufFunc; }}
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
                                                        bind:value={choice.duplicateRowId}
                                                        label="Source Row (to be duplicated)"
                                                        toggle={true}
                                                        showMenuWithNoInput={true}
                                                        textfield$variant="filled"
                                                        class="w-100 p-0"
                                                    />
                                                    <Autocomplete
                                                        options={isBackpack ? getBackpackRows() : getRows()}
                                                        getOptionLabel={getRowLabel}
                                                        bind:value={choice.duplicateRowPlace}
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
                                                    bind:value={() => choice.isContentHidden ?? false, (v) => { if (v) { choice.isContentHidden = v; choice.hiddenContentsRow = []; choice.hiddenContentsType = []; } else { delete choice.isContentHidden; delete choice.hiddenContentsRow; delete choice.hiddenContentsType; } }}
                                                    bind:expression={() => choice.varExpressions?.isContentHidden ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isContentHidden = v; else delete choice.varExpressions.isContentHidden; }}
                                                    type="checkbox"
                                                    label="Hide the Contents of Choices"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'isContentHidden')}
                                                <div class="col-12 m-1 px-2">
                                                    <CustomChipInput acValue={choice.hiddenContentsRow ?? []} acOptions={isBackpack ? getBackpackRows() : getRows()} inputLabel="Target Row" getLabel={getRowLabel} selectProp={choice} />
                                                    <CustomChipInput acValue={choice.hiddenContentsType ?? []} acOptions={hideContentValue} inputLabel="Target Content" getLabel={(e) => hideContentText[parseInt(e) - 1]} selectProp={choice} />
                                                </div>
                                                <div class="b-line"></div>
                                            {/if}
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.showAllAddons ?? false, (v) => { if (v) choice.showAllAddons = v; else delete choice.showAllAddons; }}
                                                    bind:expression={() => choice.varExpressions?.showAllAddons ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.showAllAddons = v; else delete choice.varExpressions.showAllAddons; }}
                                                    type="checkbox"
                                                    label="Show All Addons"
                                                />
                                            </div>
                                            <div class="col-12 m-1 p-0">
                                                <VarField
                                                    bind:value={() => choice.changeTemplates ?? false, (v) => { if (v) { choice.changeTemplates = v; choice.changeToThisTemplate = 1; } else { delete choice.changeTemplates; delete choice.changeTemplatesList; delete choice.changeToThisTemplate; } }}
                                                    bind:expression={() => choice.varExpressions?.changeTemplates ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.changeTemplates = v; else delete choice.varExpressions.changeTemplates; }}
                                                    type="checkbox"
                                                    label="Change Image Template"
                                                />
                                            </div>
                                            {#if showExprSubOptions(choice, 'changeTemplates')}
                                                <FormField class="col-12 m-1 p-0">
                                                    <Checkbox bind:checked={() => choice.changeAddonTemplate ?? false, (e) => choice.changeAddonTemplate = e} onchange={() => {
                                                        if (!choice.changeAddonTemplate) {
                                                            delete choice.changeAddonTemplate;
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
                                                        bind:value={() => choice.changeToThisTemplate ?? 1, (v) => choice.changeToThisTemplate = v}
                                                        bind:expression={() => choice.varExpressions?.changeToThisTemplate ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.changeToThisTemplate = v; else delete choice.varExpressions.changeToThisTemplate; }}
                                                        type="select"
                                                        label="Template"
                                                        options={templates.map(t => ({ value: t.value, label: t.text }))}
                                                    />
                                                </div>
                                                <div class="col-12 mt-0 m-1 px-2">
                                                    <Textfield bind:value={() => choice.changeTemplatesList ?? '', (e) => choice.changeTemplatesList = e} label="Row / Choice / Group IDs" variant="filled" />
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
                                        <div class:disabled={choice.isActive} class="row gy-3">
                                            <FormField class="col-12 m-1 p-0">
                                                <Checkbox bind:checked={effectMovementIsOpen} />
                                                {#snippet label()}
                                                    Control Movement
                                                {/snippet}
                                            </FormField>
                                            {#if effectMovementIsOpen}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.scrollToRow ?? false, (v) => { if (v) choice.scrollToRow = v; else { delete choice.scrollToRow; delete choice.scrollToObject; delete choice.scrollObjectId; delete choice.scrollRowId; } }}
                                                        bind:expression={() => choice.varExpressions?.scrollToRow ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.scrollToRow = v; else delete choice.varExpressions.scrollToRow; }}
                                                        type="checkbox"
                                                        label="Scroll to Row"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'scrollToRow')}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.scrollToObject ?? false, (v) => { if (v) { choice.scrollToObject = v; delete choice.scrollRowId; } else { delete choice.scrollToObject; delete choice.scrollObjectId; } }}
                                                            bind:expression={() => choice.varExpressions?.scrollToObject ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.scrollToObject = v; else delete choice.varExpressions.scrollToObject; }}
                                                            type="checkbox"
                                                            label="Scroll to Choice Instead"
                                                        />
                                                    </div>
                                                    <div class="col-12 m-1 px-2">
                                                        {#if showExprSubOptions(choice, 'scrollToObject')}
                                                            <Autocomplete
                                                                options={isBackpack ? getBackpackChoices() : getChoices()}
                                                                getOptionLabel={getChoiceLabel}
                                                                bind:value={choice.scrollObjectId}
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
                                                                bind:value={choice.scrollRowId}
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
                                                        bind:value={() => choice.isFadeTransition ?? false, (v) => { if (v) { choice.isFadeTransition = v; choice.fadeTransitionColor = '#000000FF'; choice.fadeInTransitionTime = 250; choice.fadeOutTransitionTime = 250; } else { delete choice.isFadeTransition; delete choice.fadeTransitionColor; delete choice.fadeInTransitionTime; delete choice.fadeOutTransitionTime; } }}
                                                        bind:expression={() => choice.varExpressions?.isFadeTransition ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.isFadeTransition = v; else delete choice.varExpressions.isFadeTransition; }}
                                                        type="checkbox"
                                                        label="Trigger Fade Transition"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'isFadeTransition')}
                                                    <div class="col-12 m-1 px-4">
                                                        <ColorVarField bind:value={() => choice.fadeTransitionColor ?? '#000000FF', (e) => choice.fadeTransitionColor = e} bind:expression={() => choice.varExpressions?.fadeTransitionColor ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.fadeTransitionColor = v; else delete choice.varExpressions.fadeTransitionColor; }} />
                                                    </div>
                                                    <div class="col-12 m-1 px-2">
                                                        <VarField
                                                            bind:value={() => choice.fadeInTransitionTime ?? 0, (v) => choice.fadeInTransitionTime = v}
                                                            bind:expression={() => choice.varExpressions?.fadeInTransitionTime ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.fadeInTransitionTime = v; else delete choice.varExpressions.fadeInTransitionTime; }}
                                                            type="number"
                                                            label="Fade In Duration (ms)"
                                                            placeholder="Fade In Duration (ms)"
                                                        />
                                                    </div>
                                                    <div class="col-12 m-1 px-2">
                                                        <VarField
                                                            bind:value={() => choice.fadeOutTransitionTime ?? 0, (v) => choice.fadeOutTransitionTime = v}
                                                            bind:expression={() => choice.varExpressions?.fadeOutTransitionTime ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.fadeOutTransitionTime = v; else delete choice.varExpressions.fadeOutTransitionTime; }}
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
                                                        bind:value={() => choice.setBgmIsOn ?? false, (v) => { if (v) choice.setBgmIsOn = v; else { delete choice.setBgmIsOn; delete choice.bgmNoLoop; delete choice.bgmFadeIn; delete choice.bgmFadeInSec; delete choice.bgmFadeOut; delete choice.bgmFadeOutSec; delete choice.bgmId; delete choice.useAudioURL; } }}
                                                        bind:expression={() => choice.varExpressions?.setBgmIsOn ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.setBgmIsOn = v; else delete choice.varExpressions.setBgmIsOn; }}
                                                        type="checkbox"
                                                        label="Enable Background Music"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'setBgmIsOn')}
                                                    <FormField class="col-12 m-1 p-0">
                                                        <Checkbox bind:checked={() => choice.useAudioURL ?? false, (e) => choice.useAudioURL = e} onchange={() => {
                                                            if (!choice.useAudioURL) {
                                                                delete choice.useAudioURL;
                                                            }
                                                        }} />
                                                        {#snippet label()}
                                                            Use External URL
                                                        {/snippet}
                                                    </FormField>
                                                    <FormField class="col-12 m-1 p-0">
                                                        <Checkbox bind:checked={() => choice.bgmNoLoop ?? false, (e) => choice.bgmNoLoop = e} onchange={() => {
                                                            if (!choice.bgmNoLoop) {
                                                                delete choice.bgmNoLoop;
                                                            }
                                                        }} />
                                                        {#snippet label()}
                                                            Do Not Loop Music
                                                        {/snippet}
                                                    </FormField>
                                                    <FormField class="col-12 m-1 p-0">
                                                        <Checkbox bind:checked={() => choice.bgmFadeIn ?? false, (e) => choice.bgmFadeIn = e} onchange={() => {
                                                            if (choice.bgmFadeIn) {
                                                                choice.bgmFadeInSec = 0;
                                                            } else {
                                                                delete choice.bgmFadeIn;
                                                                delete choice.bgmFadeInSec;
                                                            }
                                                        }} />
                                                        {#snippet label()}
                                                            Enable Fade In
                                                        {/snippet}
                                                    </FormField>
                                                    <FormField class="col-12 m-1 p-0">
                                                        <Checkbox bind:checked={() => choice.bgmFadeOut ?? false, (e) => choice.bgmFadeOut = e} onchange={() => {
                                                            if (choice.bgmFadeOut) {
                                                                choice.bgmFadeOutSec = 0;
                                                            } else {
                                                                delete choice.bgmFadeOut;
                                                                delete choice.bgmFadeOutSec;
                                                            }
                                                        }} />
                                                        {#snippet label()}
                                                            Enable Fade Out
                                                        {/snippet}
                                                    </FormField>
                                                    <div class="col-12 m-1 px-4">
                                                        {choice.useAudioURL ? 'Enter the audio file URL. Use the direct URL to the audio file, not a page or player link.' : 'Enter only the YouTube video ID (e.g., naktUDBaHuw), not the full URL.'}
                                                    </div>
                                                    <div class="col-12 m-1 px-2">
                                                        {#if choice.bgmFadeIn}
                                                            <VarField
                                                                bind:value={() => choice.bgmFadeInSec ?? 0, (v) => choice.bgmFadeInSec = v}
                                                                bind:expression={() => choice.varExpressions?.bgmFadeInSec ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.bgmFadeInSec = v; else delete choice.varExpressions.bgmFadeInSec; }}
                                                                type="number"
                                                                label="Fade In Duration (ms)"
                                                                placeholder="Fade In Duration (ms)"
                                                            />
                                                        {/if}
                                                        {#if choice.bgmFadeOut}
                                                            <VarField
                                                                bind:value={() => choice.bgmFadeOutSec ?? 0, (v) => choice.bgmFadeOutSec = v}
                                                                bind:expression={() => choice.varExpressions?.bgmFadeOutSec ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.bgmFadeOutSec = v; else delete choice.varExpressions.bgmFadeOutSec; }}
                                                                type="number"
                                                                label="Fade Out Duration (ms)"
                                                                placeholder="Fade Out Duration (ms)"
                                                            />
                                                        {/if}
                                                        <Textfield bind:value={() => choice.bgmId ?? '', (e) => choice.bgmId = e} label={choice.useAudioURL ? 'Audio File URL' : 'Youtube Video ID'} variant="filled" />
                                                    </div>
                                                    <div class="b-line"></div>
                                                {/if}
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.muteBgm ?? false, (v) => { if (v) choice.muteBgm = v; else delete choice.muteBgm; }}
                                                        bind:expression={() => choice.varExpressions?.muteBgm ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.muteBgm = v; else delete choice.varExpressions.muteBgm; }}
                                                        type="checkbox"
                                                        label="Mute Background Music"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.playSfxOnSelect ?? false, (v) => { if (v) choice.playSfxOnSelect = v; else { delete choice.playSfxOnSelect; delete choice.sfxOnSelectId; } }}
                                                        bind:expression={() => choice.varExpressions?.playSfxOnSelect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.playSfxOnSelect = v; else delete choice.varExpressions.playSfxOnSelect; }}
                                                        type="checkbox"
                                                        label="Play Sound Effect on Select"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'playSfxOnSelect')}
                                                    <div class="col-12 m-1 px-2">
                                                        <Autocomplete
                                                            options={getSfxOptions()}
                                                            getOptionLabel={(opt) => opt ? `${opt.id} - ${opt.name}` : ''}
                                                            bind:value={() => sfxSelectOption, (v) => { if (v) choice.sfxOnSelectId = v.id; }}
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
                                                        bind:value={() => choice.playSfxOnDeselect ?? false, (v) => { if (v) choice.playSfxOnDeselect = v; else { delete choice.playSfxOnDeselect; delete choice.sfxOnDeselectId; } }}
                                                        bind:expression={() => choice.varExpressions?.playSfxOnDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.playSfxOnDeselect = v; else delete choice.varExpressions.playSfxOnDeselect; }}
                                                        type="checkbox"
                                                        label="Play Sound Effect on Deselect"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'playSfxOnDeselect')}
                                                    <div class="col-12 m-1 px-2">
                                                        <Autocomplete
                                                            options={getSfxOptions()}
                                                            getOptionLabel={(opt) => opt ? `${opt.id} - ${opt.name}` : ''}
                                                            bind:value={() => sfxDeselectOption, (v) => { if (v) choice.sfxOnDeselectId = v.id; }}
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
                                                        bind:value={() => choice.confirmIsOn ?? false, (v) => {
                                                            if (v) {
                                                                choice.confirmIsOn = v;
                                                                if (typeof choice.wordPromptText === 'undefined') choice.wordPromptText = '';
                                                            } else {
                                                                delete choice.confirmIsOn;
                                                                delete choice.wordPromptText;
                                                            }
                                                        }}
                                                        bind:expression={() => choice.varExpressions?.confirmIsOn ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.confirmIsOn = v; else delete choice.varExpressions.confirmIsOn; }}
                                                        type="checkbox"
                                                        label="Show Confirm Dialog"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.confirmOnDeselect ?? false, (v) => {
                                                            if (v) {
                                                                choice.confirmOnDeselect = v;
                                                                if (typeof choice.wordPromptTextDeselect === 'undefined') choice.wordPromptTextDeselect = '';
                                                            } else {
                                                                delete choice.confirmOnDeselect;
                                                                delete choice.wordPromptTextDeselect;
                                                            }
                                                        }}
                                                        bind:expression={() => choice.varExpressions?.confirmOnDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.confirmOnDeselect = v; else delete choice.varExpressions.confirmOnDeselect; }}
                                                        type="checkbox"
                                                        label="Show Confirm Dialog on Deselect"
                                                    />
                                                </div>
                                                {#if showExprSubOptions(choice, 'confirmIsOn')}
                                                    <div class="col-12 m-1 px-2">
                                                        <Textfield bind:value={() => choice.wordPromptText ?? '', (e) => choice.wordPromptText = e} label="Dialog Text (Select)" variant="filled" />
                                                    </div>
                                                {/if}
                                                {#if showExprSubOptions(choice, 'confirmOnDeselect')}
                                                    <div class="col-12 m-1 px-2">
                                                        <Textfield bind:value={() => choice.wordPromptTextDeselect ?? '', (e) => choice.wordPromptTextDeselect = e} label="Dialog Text (Deselect)" variant="filled" />
                                                    </div>
                                                {/if}
                                                {#if showExprSubOptions(choice, 'confirmIsOn') || showExprSubOptions(choice, 'confirmOnDeselect')}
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
                                        <div class:disabled={choice.isActive} class="row gy-3">
                                            <FormField class="col-12 m-1 p-0">
                                                <Checkbox bind:checked={miscModificationsIsOpen} />
                                                {#snippet label()}
                                                    Control Modifications
                                                {/snippet}
                                            </FormField>
                                            {#if miscModificationsIsOpen}
                                                <div class="col-12 m-1 px-2">
                                                    <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Variable Modifications (on select)</div>
                                                    <ObjectVariableModification bind:modifications={() => choice.variableModifications ?? [], (e) => choice.variableModifications = e} />
                                                </div>
                                                <div class="b-line"></div>
                                                <div class="col-12 m-1 px-2">
                                                    <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Batch Modifications (on select)</div>
                                                    <CustomChipInput acValue={choice.batchModificationIds ?? []} acOptions={batchModificationIds} inputLabel="Batch Modification IDs" selectProp={choice} />
                                                </div>
                                                {#if choice.batchModificationIds && choice.batchModificationIds.length > 0}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.batchModificationsRandomIsOn ?? false, (v) => { if (v) { choice.batchModificationsRandomIsOn = v; choice.batchModificationsRandomCount = choice.batchModificationsRandomCount ?? 1; } else { delete choice.batchModificationsRandomIsOn; delete choice.batchModificationsRandomCount; } }}
                                                            type="checkbox"
                                                            label="Random Selection"
                                                        />
                                                    </div>
                                                    {#if choice.batchModificationsRandomIsOn}
                                                        <div class="col-12 m-1 p-0">
                                                            <VarField
                                                                bind:value={() => choice.batchModificationsRandomCount ?? 1, (v) => choice.batchModificationsRandomCount = v}
                                                                type="number"
                                                                label="Number of Random Batch Modifications"
                                                            />
                                                        </div>
                                                    {/if}
                                                {/if}
                                                <div class="b-line"></div>
                                                <div class="col-12 m-1 px-2">
                                                    <div class="col-12 px-3 mb-1" style="font-size: 13px; font-weight: 500;">Batch Modifications (on deselect)</div>
                                                    <CustomChipInput acValue={choice.batchModificationIdsOnDeselect ?? []} acOptions={batchModificationIds} inputLabel="Batch Modification IDs" selectProp={choice} />
                                                </div>
                                                {#if choice.batchModificationIdsOnDeselect && choice.batchModificationIdsOnDeselect.length > 0}
                                                    <div class="col-12 m-1 p-0">
                                                        <VarField
                                                            bind:value={() => choice.batchModificationsRandomIsOnDeselect ?? false, (v) => { if (v) { choice.batchModificationsRandomIsOnDeselect = v; choice.batchModificationsRandomCountDeselect = choice.batchModificationsRandomCountDeselect ?? 1; } else { delete choice.batchModificationsRandomIsOnDeselect; delete choice.batchModificationsRandomCountDeselect; } }}
                                                            bind:expression={() => choice.varExpressions?.batchModificationsRandomIsOnDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.batchModificationsRandomIsOnDeselect = v; else delete choice.varExpressions.batchModificationsRandomIsOnDeselect; }}
                                                            type="checkbox"
                                                            label="Random Selection (Deselect)"
                                                        />
                                                    </div>
                                                    {#if choice.batchModificationsRandomIsOnDeselect}
                                                        <div class="col-12 m-1 p-0">
                                                            <VarField
                                                                bind:value={() => choice.batchModificationsRandomCountDeselect ?? 1, (v) => choice.batchModificationsRandomCountDeselect = v}
                                                                bind:expression={() => choice.varExpressions?.batchModificationsRandomCountDeselect ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.batchModificationsRandomCountDeselect = v; else delete choice.varExpressions.batchModificationsRandomCountDeselect; }}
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
                                                        bind:value={() => choice.backpackBtnRequirement ?? false, (v) => { if (v) { choice.backpackBtnRequirement = v; app.hideBackpackBtn += 1; } else { delete choice.backpackBtnRequirement; app.hideBackpackBtn -= 1; } }}
                                                        bind:expression={() => choice.varExpressions?.backpackBtnRequirement ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.backpackBtnRequirement = v; else delete choice.varExpressions.backpackBtnRequirement; }}
                                                        type="checkbox"
                                                        label="Must Be Selected to Show Backpack Button"
                                                    />
                                                </div>
                                                <div class="col-12 m-1 p-0">
                                                    <VarField
                                                        bind:value={() => choice.buildFormBtnRequirement ?? false, (v) => { if (v) choice.buildFormBtnRequirement = v; else delete choice.buildFormBtnRequirement; }}
                                                        bind:expression={() => choice.varExpressions?.buildFormBtnRequirement ?? '', (v) => { if (!choice.varExpressions) choice.varExpressions = {}; if (v) choice.varExpressions.buildFormBtnRequirement = v; else delete choice.varExpressions.buildFormBtnRequirement; }}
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
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    </div>
{:else if !(bCreatorMode && row.isEditModeOn) && isShown}
    <div class={objectWidthClass()} style={objectWidthClampStyle()}>
        <div class:fullHeight={fullHeight} class:position-relative={(app.useChoiceEditBtn || choice.isFreeFormChoice) && !row.isResultRow && !row.isGroupRow} class="d-flex">
            {#if (app.useChoiceEditBtn || choice.isFreeFormChoice) && !row.isResultRow && !row.isGroupRow && bCreatorMode}
                <div class="choice-edit-button">
                    <IconButton onclickcapture={() => choice.isEditModeOn = true} size="button"><i class="mdi mdi-wrench"></i></IconButton>
                </div>
            {/if}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div class="row row-{row.id} choice-{choice.id} {isActive ? 'choice-selected' : 'choice-unselected'} {isEnabled ? 'choice-enabled' : 'choice-disabled'} {(isActive && filterStyle.selOverlayOnImage) || (!isEnabled && filterStyle.reqOverlayOnImage) ? 'bg-overlay ' : ''}w-100" style="{objectBackground}{choice.isFreeFormChoice ? ' position: relative;' : ''}" onclickcapture={(e) => activateObject(choice, row, e, true)} oncontextmenu={() => console.log(choice)}>
                {#if choice.template >= 4 || choice.template === 1 || windowWidth <= 1280 || row.choicesShareTemplate}
                    {#if choice.isFreeFormChoice && choice.freeFormData}
                        <FreeFormViewer data={choice.freeFormData} overlay={true} />
                    {/if}
                    <div class="d-column w-100 p-0 align-items-center" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice && choice.freeFormData ? ' position: relative; z-index: 1; background: transparent;' : ''}">
                        {#if row.resultShowRowTitle}
                            {#key oriTitleKey}
                                <div class="col-12" style={scoreText}>
                                    {@html DOMPurify.sanitize(oriTitleKey, sanitizeArg)}
                                </div>
                            {/key}
                        {/if}
                        {#if (choice.template === 1 || windowWidth <= 1280 || row.choicesShareTemplate) && choice.image && !row.objectImageRemoved}
                            {#if choice.imageSourceTooltip}
                                <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                        <div class="w-100" style="{choice.isFreeFormChoice ? 'position: relative; z-index: 1; background: transparent;' : ''}">
                            {#if choice.title !== '' && !row.objectTitleRemoved}
                                {#key choiceTitleKey}
                                    <h3 class="m-0" style={objectTitle}>
                                        {@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}
                                    </h3>
                                {/key}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                {#each choice.scores as score}
                                    <ObjectScore score={score} row={row} choice={choice} />
                                {/each}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                {#each scriptReqTitles as scriptReqTitle, scriptReqIdx (`${scriptReqIdx}:${scriptReqTitle}`)}
                                        <div class="col req text-prewrap" style={scoreText}>
                                            {@html DOMPurify.sanitize(scriptReqTitle, sanitizeArg)}
                                        </div>
                                {/each}
                                {#each choice.requireds as required}
                                    <ObjectRequired required={required} scoreText={scoreText} />
                                {/each}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 5 && windowWidth > 1280 && choice.image && !row.objectImageRemoved}
                                {#if choice.imageSourceTooltip}
                                    <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                            {/if}
                            {#if choice.text !== '' && !row.objectTextRemoved}
                                {#key choiceTextKey}
                                    <p class="mb-0" style={objectText}>
                                        {@html DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                    </p>
                                {/key}
                            {/if}
                            {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice}  selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                            {/if}
                            {#if choice.template === 4 && windowWidth > 1280 && choice.image && !row.objectImageRemoved}
                                {#if choice.imageSourceTooltip}
                                    <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {:else}
                                    <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                {/if}
                            {/if}
                        </div>
                        {#if nAddons}
                            <div class="row g-0 p-0 w-100{addonJustify}">
                                {#each nAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                        {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                            <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                        {/if}
                    </div>
                    {#if sAddons}
                        <div class="row g-0 p-0 w-100{addonJustify}">
                            {#each sAddons as addon, i}
                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                {/if}
                            {/each}
                        </div>
                    {/if}
                {:else}
                    {#if choice.template === 2}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice ? ' position: relative; z-index: 1; background: transparent;' : ''}">
                            <div class="col p-0 text-center" style="max-width: {choiceImageBoxWidth}%">
                                {#if choice.image && !row.objectImageRemoved}
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                {/if}
                            </div>
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}<h2 class="mb-0" style={objectTitle}>{@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}</h2>{/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                    {#each choice.scores as score}
                                        <ObjectScore score={score} row={row} choice={choice} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                    {#each choice.requireds as required}
                                        <ObjectRequired required={required} scoreText={scoreText} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <p class="mb-0" style={objectText}>
                                            {@html DOMPurify.sanitize(replaceText(choice.text), sanitizeArg)}
                                        </p>
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !choice.useSeperateAddon}
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                {/if}
                            </div>
                            {#if choice.useSeperateAddon}
                                <div class="col-12 text-center">
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        {#if sAddons}
                            <div class="row g-0 p-0 col w-100{addonJustify}">
                                {#each sAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                    {:else if choice.template === 3}
                        {#if choice.isFreeFormChoice && choice.freeFormData}
                            <FreeFormViewer data={choice.freeFormData} overlay={true} />
                        {/if}
                        <div class="row g-0" style="{sAddons ? objectFilter : ''}{choice.isFreeFormChoice ? ' position: relative; z-index: 1; background: transparent;' : ''}">
                            <div class="col p-0 text-center" style="max-width: {100 - choiceImageBoxWidth}%">
                                {#if choice.title !== '' && !row.objectTitleRemoved}
                                    {#key choiceTitleKey}<h2 class="mb-0" style={objectTitle}>{@html DOMPurify.sanitize(choiceTitleKey, sanitizeArg)}</h2>{/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 0}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectScoreRemoved && !choice.showScoreInAddon}
                                    {#each choice.scores as score}
                                        <ObjectScore score={score} row={row} choice={choice} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 1}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !row.objectRequirementRemoved && !choice.showReqInAddon}
                                    {#each choice.requireds as required}
                                        <ObjectRequired required={required} scoreText={scoreText} />
                                    {/each}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 2}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if choice.text !== '' && !row.objectTextRemoved}
                                    {#key choiceTextKey}
                                        <p class="mb-0" style={objectText}>
                                            {@html DOMPurify.sanitize(choiceTextKey, sanitizeArg)}
                                        </p>
                                    {/key}
                                {/if}
                                {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 3}
                                    <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                {/if}
                                {#if !choice.useSeperateAddon}
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                {/if}
                            </div>
                            <div class="col p-0 text-center" style="max-width: {choiceImageBoxWidth}%">
                                {#if choice.image && !row.objectImageRemoved}
                                    {#if choice.imageSourceTooltip}
                                        <img use:tooltip={choice.imageSourceTooltip} oncontextmenu={copyTooltip} src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {:else}
                                        <img src={choice.image} style={objectImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                                    {/if}
                                {/if}
                            </div>
                            {#if choice.useSeperateAddon}
                                <div class="col-12 text-center">
                                    {#if nAddons}
                                        <div class="row g-0 p-0 col w-100{addonJustify}">
                                            {#each nAddons as addon, i}
                                                {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                                    <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                                {/if}
                                            {/each}
                                        </div>
                                    {/if}
                                    {#if choice.isSelectableMultiple && multiChoiceCounter && multiChoiceStyle.multiChoiceCounterPosition === 4}
                                        <ObjectMultiChoice isEnabled={isEnabled && !row.isInfoRow && !choice.isNotSelectable} row={row} choice={choice} selectedOneMore={() => selectedOneMore(choice, row, options)} selectedOneLess={() => selectedOneLess(choice, row, options)} />
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        {#if sAddons}
                            <div class="row g-0 p-0 col w-100{addonJustify}">
                                {#each sAddons as addon, i}
                                    {#if app.showAllAddons > 0 || (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))}
                                        <ObjectAddon row={row} choice={choice} addon={addon} isEnabled={isEnabled} windowWidth={windowWidth} preloadImages={preloadImages} isFirst={firstAddonIndex === i} isBackpack={isBackpack} bCreatorMode={bCreatorMode} mainDiv={mainDiv} />
                                    {/if}
                                {/each}
                            </div>
                        {/if}
                    {/if}
                {/if}
            </div>
        </div>
    </div>
{/if}

<script lang="ts">
    import Accordion, { Panel, Header, Content as AcdContent} from '$lib/custom/accordion';
    import Autocomplete from '$lib/custom/autocomplete/Autocomplete.svelte';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import DOMPurify from 'dompurify';
    import FreeFormEditor from './FreeForm/FreeFormEditor.svelte';
    import FreeFormViewer from './FreeForm/FreeFormViewer.svelte';
    import FormField from '@smui/form-field';
    import IconButton, { Icon } from '@smui/icon-button';
    import ObjectAddon from './Object/ObjectAddon.svelte';
    import ObjectGroup from './Object/ObjectGroup.svelte';
    import ObjectMultiChoice from './Object/ObjectMultiChoice.svelte';
    import ObjectRequired from './Object/ObjectRequired.svelte';
    import ObjectScore from './Object/ObjectScore.svelte';
    import ObjectVariableModification from './Object/ObjectVariableModification.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield';
    import Tiptap from '$lib/store/Tiptap.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
	import type { BgStyles, Choice, ChoiceOptions, Filters, Row, SelectableAddon } from '$lib/store/types';
	import { app as appRaw, checkDupId, choiceMap, groupMap, getChoiceLabel, getRowLabel, getGroupLabel, getStyling, getPointTypeLabel, objectWidths, checkRequirements, checkAllScriptRequirements, sanitizeArg, replaceText, activatedMap, tmpActivatedMap, objectWidthToNum, generateObjectId, dlgVariables, snackbarVariables, getChoices, getGroups, getPointTypes, getRows, getVariables, getWords, objectDesignMap, winWidth, generateScoreId, scoreSet, getBackpackChoices, getBackpackRows, hexToRgba, menuVariables, removeAnchor, pasteObject, clearClipboard, deleteDiscount, exportData, selectObject, deselectObject, selectedOneMore, selectedOneLess, imgDialog, closestByClassPrefix, getSelectables, getBackpackSelectables, checkScriptRequirement, resolveField, getExpressionProxy, getBatchVariableModificationIds, isElementVisible } from '$lib/store/store.svelte';
    import { tick } from 'svelte';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';

    export { activateObject, options };
    
    const { row: rowRaw, choice: choiceRaw, index, windowWidth, bCreatorMode, viewerMode = false, preloadImages = false, isBackpack, mainDiv, isSearch = false }: { row: Row, choice: Choice, index: number, windowWidth: number, bCreatorMode: boolean, viewerMode?: boolean, preloadImages?: boolean; isBackpack?: boolean, mainDiv?: HTMLDivElement, isSearch?: boolean } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    let choice = $derived(getExpressionProxy(choiceRaw));
    let batchModificationIds = $derived(getBatchVariableModificationIds());

    $effect(() => {
        if (panel04) {
            if (!choiceRaw.batchModificationIds) choiceRaw.batchModificationIds = [];
            if (!choiceRaw.batchModificationIdsOnDeselect) choiceRaw.batchModificationIdsOnDeselect = [];
        }
    });

    $effect(() => {
        const wasOpen = prevPanel01Open;
        prevPanel01Open = panel01;
        if (!panel01 || wasOpen || panel01SectionsInitialized) return;
        panel01SectionsInitialized = true;

        thisChoiceSelectionIsOpen = hasChoiceFunctionEnabled([
            'isSelectableMultiple',
            'isNotSelectable',
            'requireFulfillableScore',
            'selectOnce',
            'isAutoActive'
        ]);
        thisChoiceUsageIsOpen = hasChoiceFunctionEnabled([
            'notDeselectedByClean',
            'isNotResult',
            'isNotSearchable',
            'isSelectDelayed',
            'isImageUpload'
        ]);
        thisChoiceStylingIsOpen = hasChoiceFunctionEnabled([
            'showScoreInAddon',
            'showReqInAddon'
        ]) || !!(choiceRaw.varExpressions?.hidden || (typeof choiceRaw.hidden !== 'undefined' && choiceRaw.hidden !== '1'));
    });

    $effect(() => {
        const wasOpen = prevPanel02Open;
        prevPanel02Open = panel02;
        if (!panel02 || wasOpen || panel02SectionsInitialized) return;
        panel02SectionsInitialized = true;

        otherChoiceSelectionIsOpen = hasChoiceFunctionEnabled([
            'cleanACtivatedOnSelect',
            'activateOtherChoice',
            'reselectChoices'
        ]);
        otherChoiceStylingIsOpen = hasChoiceFunctionEnabled([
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

        effectMovementIsOpen = hasChoiceFunctionEnabled([
            'scrollToRow',
            'isFadeTransition'
        ]);
        effectSoundIsOpen = hasChoiceFunctionEnabled([
            'setBgmIsOn',
            'muteBgm',
            'playSfxOnSelect',
            'playSfxOnDeselect'
        ]);
        effectInteractionIsOpen = hasChoiceFunctionEnabled([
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
            (choiceRaw.variableModifications && choiceRaw.variableModifications.length > 0)
            || (choiceRaw.batchModificationIds && choiceRaw.batchModificationIds.length > 0)
            || choiceRaw.batchModificationsRandomIsOn
            || typeof choiceRaw.batchModificationsRandomCount !== 'undefined'
            || (choiceRaw.batchModificationIdsOnDeselect && choiceRaw.batchModificationIdsOnDeselect.length > 0)
            || choiceRaw.batchModificationsRandomIsOnDeselect
            || typeof choiceRaw.batchModificationsRandomCountDeselect !== 'undefined'
        );
        viewerButtonsIsOpen = hasChoiceFunctionEnabled([
            'backpackBtnRequirement',
            'buildFormBtnRequirement'
        ]);
    });

    function showExprSubOptions(entity: any, field: string) {
        return !!entity?.varExpressions?.[field] || !!entity?.[field];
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

    function hasChoiceFunctionEnabled(fields: string[]) {
        return fields.some((field) => showExprSubOptions(choiceRaw, field));
    }
    const choiceToolbarButtons = [{
        action: () => { moveChoiceLeft() },
        text: 'Move Left',
        icon: 'mdi mdi-chevron-left'
    }, {
        action: () => { deleteObject() },
        text: 'Delete Choice',
        icon: 'mdi mdi-delete-forever'
    }, {
        action: () => { dlgVariables.currentDialog = 'appObjectSettings'; dlgVariables.row = row; dlgVariables.choice = choice; },
        text: 'Choice Settings',
        icon: 'mdi mdi-cog'
    }, {
        action: () => { cloneObject() },
        contextAction: (e: MouseEvent) => { choiceContext(e) },
        text: 'L: Clone Choice<br>R: Context Menu',
        icon: 'mdi mdi-content-copy'
    }, {
        action: () => { moveChoiceRight() },
        text: 'Move Right',
        icon: 'mdi mdi-chevron-right'
    }];
    const choiceBottomToolbarButtons = [{
        action: () => { createNewScore() },
        contextAction: (e: MouseEvent) => { scoreContext(e) },
        text: 'L: Create Score<br>R: Context Menu',
        icon: 'mdi mdi-numeric-9-plus-box'
    }, {
        action: () => { createNewAddon() },
        contextAction: (e: MouseEvent) => { addonContext(e) },
        text: 'L: Create Addon<br>R: Context Menu',
        icon: 'mdi mdi-comment-plus'
    }, {
        action: () => { dlgVariables.currentDialog = 'appRequirement'; dlgVariables.data = choice; dlgVariables.isWord = false; },
        contextAction: (e: MouseEvent) => { requiredContext(e) },
        text: 'L: Create Requirement<br>R: Context Menu',
        icon: 'mdi mdi-key-plus'
    }, {
        action: () => { choice.groups.push('') },
        contextAction: (e: MouseEvent) => { groupContext(e) },
        text: 'L: Add to Group<br>R: Context Menu',
        icon: 'mdi mdi-group'
    }];
    const templates = [{
        text: 'Image Top',
        value: 1
    }, {
        text: 'Image Left',
        value: 2
    }, {
        text: 'Image Right',
        value: 3
    }, {
        text: 'Image Bottom',
        value: 4
    }, {
        text: 'Image Center',
        value: 5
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
    const justifies = ['start', 'center', 'end', 'space-around', 'space-between'];
    const linkedObjects: string[] = [];
    const options: ChoiceOptions = {linkedObjects: linkedObjects, mainDiv: mainDiv, bCreatorMode: bCreatorMode, isBackpack: isBackpack, isOverDlg: false, isOverImg: false};
    const nAddons = $derived.by(() => {
        if (choice.addons && choice.addons.length > 0) {
            const addons = choice.addons.filter(item => item.isSelectable !== true);
            if (addons.length > 0) {
                return addons;
            }
        }
        return null;
    });
    const sAddons = $derived.by(() => {
        if (choice.addons && choice.addons.length > 0) {
            const addons = choice.addons.filter(item => item.isSelectable === true);
            if (addons.length > 0) {
                return addons;
            }
        }
        return null;
    });
    
    let panelScore = $state(false);
    let panelReq = $state(false);
    let panelAddon = $state(false);
    let panelGroup = $state(false);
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

    function getSfxOptions() {
        return app.musicSettings?.soundEffects ?? [];
    }

    let sfxSelectOption = $derived.by(() => {
        const sfxList = getSfxOptions();
        return sfxList.find(s => s.id === choice.sfxOnSelectId) ?? null;
    });

    let sfxDeselectOption = $derived.by(() => {
        const sfxList = getSfxOptions();
        return sfxList.find(s => s.id === choice.sfxOnDeselectId) ?? null;
    });

    let firstAddonIndex = $derived.by(() => {
        if (nAddons) {
            for (let i = 0; i < nAddons.length; i++) {
                const addon = nAddons[i];
                if (app.showAllAddons > 0 || !addon.skipIndex && (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))) {
                    return i;
                }
            }
        }
        if (sAddons) {
            for (let i = 0; i < sAddons.length; i++) {
                const addon = sAddons[i];
                if (app.showAllAddons > 0 || !addon.skipIndex && (!addon.hideAddon || choice.isActive) && (addon.showAddon || checkRequirements(addon.requireds))) {
                    return i;
                }
            }
        }
        return -1;
    });
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row, choice));
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let multiChoiceStyle = $derived(getStyling('privateMultiChoiceIsOn', row, choice));
    let objectImageStyle = $derived(getStyling('privateObjectImageIsOn', row, choice));
    let objectStyle = $derived(getStyling('privateObjectIsOn', row, choice));
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    
    let choiceImageBoxWidth = $derived(typeof objectImageStyle.objectImageBoxWidth !== 'undefined' ? objectImageStyle.objectImageBoxWidth : 50);
    let width = $state(0);
    let choiceId = '';

    let col6 = $derived.by(() => {
        if (width > 278) return 'col-6';
        else return 'col-12';
    });
    let reqCol = $derived.by(() => {
        if (width > 400) return 'col-6';
        else return 'col-12';
    })
    let isEnabled = $derived.by(() => {
        return checkRequirements(choice.requireds) && checkAllScriptRequirements(choice);
    });
    let isShown = $derived.by(() => {
        if (isSearch) return true;
        if (viewerMode && !isElementVisible(choice)) return false;
        if (choice.isActive) {
            return !filterStyle.selFilterVisibleIsOn;
        } else if (!isEnabled) {
            return !filterStyle.reqFilterVisibleIsOn
        }
        return !filterStyle.unselFilterVisibleIsOn;
    });
    let addonJustify = $derived.by(() => {
        const justify = resolveField(choice, 'addonJustify', choice.addonJustify);
        return justify ? ` justify-${justify}` : '';
    });
    let isActive = $derived(choice.isActive);
    let fullHeight = $derived((!row.isEditModeOn || !bCreatorMode) && objectStyle.objectHeight && !isSearch);
    let oriRow = $derived.by(() => {
        if (row.isResultRow) {
            const cMap = choiceMap.get(choice.id);
            if (typeof cMap !== 'undefined') {
                return cMap.row;
            }
        }
        return row;
    });

    let objectTitle = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-line; font-family: '${textStyle.objectTitle}'; font-size: ${textStyle.objectTitleTextSize}%; text-align: ${textStyle.objectTitleAlign};`);
        if (isActive && filterStyle.selCTitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterCTitleColor)};`);
        } else if (!isEnabled && filterStyle.reqCTitleColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterCTitleColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTitleColor)};`);
        }
        if (objectStyle.titlePaddingIsOn) {
            styles.push(`padding: ${objectStyle.objectTextPadding}px;`);
        }

        return styles.join(' ');
    });
    let oriTitleKey = $derived(replaceText(oriRow.title !== '' ? oriRow.title : oriRow.debugTitle || ''));
    let choiceTitleKey = $derived(replaceText(choice.title));
    let choiceTextKey = $derived(replaceText(choice.text));
    let multiChoiceCounter = $derived.by(() => {
        if (choice.hideMultipleCounter) {
            return isEnabled;
        }

        return true;
    });

    let objectText = $derived.by(() => {
        let styles: string[] = [];

        styles.push(`white-space: pre-wrap; font-family: '${textStyle.objectText}'; text-align: ${textStyle.objectTextAlign}; font-size: ${textStyle.objectTextTextSize}%;`);
        if (isActive && filterStyle.selCTextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.selFilterCTextColor)};`);
        } else if (!isEnabled && filterStyle.reqCTextColorIsOn) {
            styles.push(`color: ${hexToRgba(filterStyle.reqFilterCTextColor)};`);
        } else {
            styles.push(`color: ${hexToRgba(textStyle.objectTextColor)};`);
        }
        styles.push(`padding: ${objectStyle.objectTextPadding}px;`);

        return styles.join(' ');
    });

    let objectBackground = $derived.by(() => {
        const suffix = objectStyle.objectBorderRadiusIsPixels ? 'px' : '%';
        const bgStyles: BgStyles = {};
        const filters: Filters = {};

        if (objectStyle.objectBorderImage) {
            bgStyles.borderImage = `border-image: url('${objectStyle.objectBorderImage}') ${objectStyle.objectBorderImageSliceTop} ${objectStyle.objectBorderImageSliceRight} ${objectStyle.objectBorderImageSliceBottom} ${objectStyle.objectBorderImageSliceLeft} / ${objectStyle.objectBorderImageWidth}px ${objectStyle.objectBorderImageRepeat}; border-style: solid; padding: ${objectStyle.objectBorderImageWidth}px;`;
        }
        const objectNineSliceBg = buildNineSliceBackgroundStyle(backgroundStyle, 'objectBg', {
            scaleBase: `${Math.max(windowWidth || 0, 1)}px`,
            scaleMultiplier: 'var(--icc-preview-inv-scale, 1)'
        });
        if (objectNineSliceBg) {
            bgStyles.bgImage = objectNineSliceBg;
        } else {
            if (backgroundStyle.objectBackgroundImage) {
                let objBgStyle = `background-image: url('${backgroundStyle.objectBackgroundImage}');`;
                if (backgroundStyle.isObjectBackgroundRepeat) {
                    objBgStyle += ' background-repeat: repeat;';
                    if (backgroundStyle.objectBgTileSize && backgroundStyle.objectBgTileSize > 0) {
                        objBgStyle += backgroundStyle.objectBgTileScale
                            ? ` background-size: calc(${backgroundStyle.objectBgTileSize} / 1920 * 100%);`
                            : ` background-size: ${Number(backgroundStyle.objectBgTileSize)}px;`;
                    }
                    if (backgroundStyle.objectBgTileShiftX || backgroundStyle.objectBgTileShiftY) {
                        objBgStyle += ` background-position: ${backgroundStyle.objectBgTileShiftX ?? 0}px ${backgroundStyle.objectBgTileShiftY ?? 0}px;`;
                    }
                } else if (backgroundStyle.isObjectBackgroundFitIn) {
                    objBgStyle += ' background-size: 100% 100%;';
                } else {
                    objBgStyle += ' background-size: cover;';
                }
                bgStyles.bgImage = objBgStyle;
            }
            if (backgroundStyle.objectBgColorIsOn) {
                bgStyles.bgColor = `background-color: ${hexToRgba(backgroundStyle.objectBgColor)};`;
            }
        }
        // Non-overlay filter background colors are meant to replace the object background image.
        if ((isActive && filterStyle.selBgColorIsOn && !filterStyle.selOverlayOnImage) || (!isActive && !isEnabled && filterStyle.reqBgColorIsOn && !filterStyle.reqOverlayOnImage)) {
            bgStyles.bgImage = 'background-image: none;';
        }
        bgStyles.margin = `margin: ${objectStyle.objectMargin}px;`;
        const objectMinHeight = Math.max(0, Number(objectStyle.objectMinHeight ?? 0) || 0);
        const objectMaxHeight = Math.max(0, Number(objectStyle.objectMaxHeight ?? 0) || 0);
        if (objectMinHeight > 0) {
            bgStyles.minHeight = `min-height: ${objectMinHeight}px;`;
        }
        if (objectMaxHeight > 0) {
            bgStyles.maxHeight = `max-height: ${objectMaxHeight}px;`;
            bgStyles.overflowY = 'overflow-y: auto;';
        }
        bgStyles.borderRadius = `border-radius: ${objectStyle.objectBorderRadiusTopLeft}${suffix} ${objectStyle.objectBorderRadiusTopRight}${suffix} ${objectStyle.objectBorderRadiusBottomRight}${suffix} ${objectStyle.objectBorderRadiusBottomLeft}${suffix};`;
        if (objectStyle.objectOverflowIsOn) {
            bgStyles.overflow = `overflow: hidden;`;
        }
        if (objectStyle.objectBorderIsOn || (isActive && filterStyle.selBorderColorIsOn) || (!isEnabled && filterStyle.reqBorderColorIsOn)) {
            let borderColor = objectStyle.objectBorderColor;
            
            if (isActive && filterStyle.selBorderColorIsOn) {
                borderColor = filterStyle.selFilterBorderColor;
            } else if (!isEnabled && filterStyle.reqBorderColorIsOn) {
                borderColor = filterStyle.reqFilterBorderColor;
            }
            bgStyles.border = `border: ${objectStyle.objectBorderWidth}px ${objectStyle.objectBorderStyle} ${hexToRgba(borderColor)};`;
        }
        if (objectStyle.objectDropShadowIsOn) {
            if (objectStyle.objectUseBoxShadowIsOn) {
                bgStyles.boxShadow = `box-shadow: ${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${objectStyle.objectDropShadowSpread}px ${hexToRgba(objectStyle.objectDropShadowColor)};`;
            } else {
                if (sAddons) {
                    bgStyles.filter = `filter: drop-shadow(${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${hexToRgba(objectStyle.objectDropShadowColor)})`;
                } else {
                    filters.dropShadow = ` drop-shadow(${objectStyle.objectDropShadowH}px ${objectStyle.objectDropShadowV}px ${objectStyle.objectDropShadowBlur}px ${hexToRgba(objectStyle.objectDropShadowColor)})`;
                }
            }
        }

        if (!sAddons) {
            setFilters(bgStyles, filters);
        }
        if (Object.keys(filters).length > 0) {
            bgStyles.filter = `filter:${Object.values(filters).join('')};`;
        }
        
        return Object.values(bgStyles).join(' ');
    });

    let objectFilter = $derived.by(() => {
        const bgStyles: BgStyles = {};
        const filters: Filters = {};

        setFilters(bgStyles, filters);
        if (Object.keys(filters).length > 0) {
            bgStyles.filter = `filter:${Object.values(filters).join('')};`;
        }
        
        return Object.values(bgStyles).join(' ');
    });

    let objectImage = $derived.by(() => {
        let styles: string[] = [];
        const suffix = objectImageStyle.objectImgBorderRadiusIsPixels ? 'px' : '%';

        styles.push(`width: ${objectImageStyle.objectImageWidth}%; margin-top: ${objectImageStyle.objectImageMarginTop}%; margin-bottom: ${objectImageStyle.objectImageMarginBottom}%;`);
        if (objectImageStyle.objectImgObjectFillIsOn) {
            styles.push(`object-fit: ${objectImageStyle.objectImgObjectFillStyle};`);
            const imgHeight = row.objectImgObjectFillHeight || objectImageStyle.objectImgObjectFillHeight;
            if (imgHeight) {
                styles.push(`height: ${imgHeight}px;`);
            }
        }
        styles.push(`border-radius: ${objectImageStyle.objectImgBorderRadiusTopLeft}${suffix} ${objectImageStyle.objectImgBorderRadiusTopRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomRight}${suffix} ${objectImageStyle.objectImgBorderRadiusBottomLeft}${suffix};`);
        if (objectImageStyle.objectImgOverflowIsOn) {
            styles.push(`overflow: hidden;`);
        }
        if (objectImageStyle.objectImgBorderIsOn) {
            let borderColor = objectImageStyle.objectImgBorderColor;
            if (isActive && filterStyle.selImgBorderColorIsOn && filterStyle.selFilterImgBorderColor) {
                borderColor = filterStyle.selFilterImgBorderColor;
            } else if (!isEnabled && filterStyle.reqImgBorderColorIsOn && filterStyle.reqFilterImgBorderColor) {
                borderColor = filterStyle.reqFilterImgBorderColor;
            }
            styles.push(`border: ${objectImageStyle.objectImgBorderWidth}px ${objectImageStyle.objectImgBorderStyle} ${hexToRgba(borderColor)};`);
        }

        return styles.join(' ');
    });

    let scoreText = $derived.by(() => {
        let style: string[] = [];

        style.push(`font-family: '${textStyle.scoreText}'; font-size: ${textStyle.scoreTextSize}%; text-align: ${textStyle.scoreTextAlign};`);
        if (choice.isActive && filterStyle.selScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.selFilterSTextColor)}`);
        } else if (!isEnabled && filterStyle.reqScoreTextColorIsOn) {
            style.push(`color: ${hexToRgba(filterStyle.reqFilterSTextColor)}`);
        } else {
            style.push(`color: ${hexToRgba(textStyle.scoreTextColor)};`);
        }

        return style.join(' ');
    });

    function shouldShowScriptReqText(rs: any) {
        if (!rs || !rs.showRequired) return false;
        if (rs.hideRequired) return !checkScriptRequirement(rs);
        if (rs.hideRequired2) return checkScriptRequirement(rs);
        return true;
    }
    function getScriptReqText(rs: any) {
        if (!rs) return '';
        if (rs.customTextIsOn && rs.customText) return replaceText(rs.customText);
        return replaceText(`${rs.beforeText || ''}${rs.script || ''}${rs.afterText || ''}`);
    }
    let scriptReqTitles = $derived.by(() => {
        const result: string[] = [];
        const allScripts = [];
        if (choice.requirementScript) allScripts.push(choice.requirementScript);
        if (choice.requirementScripts) allScripts.push(...choice.requirementScripts);
        for (const rs of allScripts) {
            if (shouldShowScriptReqText(rs)) {
                const txt = getScriptReqText(rs);
                if (txt) result.push(txt);
            }
        }
        return result;
    });

    $effect(() => {
        if (mainDiv) options.mainDiv = mainDiv;
        if (isBackpack) options.isBackpack = isBackpack;
    });

    function changeObjectId() {
        if (choice.id === '') {
            choice.id = choiceId
        } else {
            if (choice.id !== choiceId) {
                choice.id = checkDupId(choice.id, choiceMap);
                if (choice.groups) {
                    for (let i = 0; i < choice.groups.length; i++) {
                        const group = groupMap.get(choice.groups[i]);
                        if (typeof group !== 'undefined') {
                            const elementIndex = group.elements.indexOf(choiceId);
                            if (elementIndex !== -1) group.elements[elementIndex] = choice.id;
                        }
                    }
                }
                if (choice.objectDesignGroups) {
                    for (let i = 0; i < choice.objectDesignGroups.length; i++) {
                        const dGroup = objectDesignMap.get(choice.objectDesignGroups[i]);
                        if (typeof dGroup !== 'undefined') {
                            const elementIndex = dGroup.elements.indexOf(choiceId);
                            if (elementIndex !== -1) dGroup.elements[elementIndex] = choice.id;
                        }
                    }
                }
                if (choice.addons) {
                    for (let i = 0; i < choice.addons.length; i++) {
                        const addon = choice.addons[i];
                        addon.parentId = choice.id;
                    }
                }
                choiceMap.set(choice.id, {choice: choice, row: row});
                choiceMap.delete(choiceId);
                choiceId = choice.id;
            }
        }
    }

    function createNewAddon() {
        if (!choice.addonJsutify) choice.addonJustify = app.defaultAddonJustify;
        if (!choice.useSeperateAddon) choice.useSeperateAddon = app.defaultUseSeperateAddon;
        choice.addons.push({
            id: '',
            title: app.defaultAddonTitle,
            text: app.defaultAddonText,
            template: app.defaultAddonTemplate,
            addonWidth: app.defaultAddonWidth,
            image: '',
            requireds: [],
            parentId: choice.id,
            ...(app.defaultUseShowAddon && { showAddon: true }),
            ...(app.defaultUseHideAddon && { hideAddon: true })
        });
    }

    function createNewScore() {
        choice.scores.push({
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

    function copyScores() {
        if (choice.scores.length > 0) {
            if (typeof app.tmpScore === 'undefined') app.tmpScore = [];
            app.tmpScore.length = 0;
            for (let i = 0; i < choice.scores.length; i++) {
                const score = JSON.parse(JSON.stringify(choice.scores[i]));
                deleteDiscount(score);
                app.tmpScore.push(score);
            }
            snackbarVariables.labelText = 'Copied to clipboard.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Nothing to copy.';
            snackbarVariables.isOpen = true;
        }
    }

    function pasteScore() {
        if (typeof app.tmpScore === 'undefined' || app.tmpScore.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            for (var i = 0; i < app.tmpScore.length; i++) {
                const tmpScore = JSON.parse(JSON.stringify(app.tmpScore[i]));
                deleteDiscount(tmpScore);
                tmpScore.idx = generateScoreId(0, 5);
                choice.scores.push(tmpScore);
            }
        }
    }

    function copyAddons() {
        if (choice.addons.length > 0) {
            if (typeof app.tmpAddon === 'undefined') app.tmpAddon = [];
            app.tmpAddon.length = 0;
            for (let i = 0; i < choice.addons.length; i++) {
                const addon = JSON.parse(JSON.stringify(choice.addons[i]));
                app.tmpAddon.push(addon);
            }
            snackbarVariables.labelText = 'Copied to clipboard.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Nothing to copy.';
            snackbarVariables.isOpen = true;
        }
    }

    function pasteAddon() {
        if (typeof app.tmpAddon === 'undefined' || app.tmpAddon.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            for (var i = 0; i < app.tmpAddon.length; i++) {
                const tmpAddon = JSON.parse(JSON.stringify(app.tmpAddon[i]));
                tmpAddon.parentId = choice.id;
                if (tmpAddon.isSelectable) {
                    tmpAddon.isActive = false;
                    delete tmpAddon.forcedActivated;
                    delete tmpAddon.appliedDisChoices;
                    tmpAddon.id = generateObjectId(0, 4, true);

                    if (tmpAddon.scores) {
                        for (let j = 0; j < tmpAddon.scores.length; j++) {
                            const score = tmpAddon.scores[j];

                            score.idx = generateScoreId(0, 5);
                            scoreSet.add(score.idx);
                            if (tmpAddon.isSelectableMultiple) {
                                delete score.isActiveMul;
                                delete score.isActiveMulMinus;
                            } else {
                                delete score.isActive;
                            }
                            delete score.setValue;
                            deleteDiscount(score);
                        }
                    }
                }
                choice.addons.push(tmpAddon);
                if (tmpAddon.isSelectable) {
                    const idx = choice.addons.length - 1;
                    const addon = choice.addons[idx];

                    choiceMap.set(addon.id, {choice: choice.addons[idx] as SelectableAddon, row: row});
                }
            }
        }
    }

    function copyRequireds() {
        if (choice.requireds.length > 0) {
            if (typeof app.tmpRequired === 'undefined') app.tmpRequired = [];
            app.tmpRequired.length = 0;
            for (let i = 0; i < choice.requireds.length; i++) {
                const required = JSON.parse(JSON.stringify(choice.requireds[i]));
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
            for (var i = 0; i < app.tmpRequired.length; i++) {
                const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired[i]));
                choice.requireds.push(tmpRequired);
            }
        }
    }

    function copyGroups() {
        if (choice.groups.length > 0) {
            if (typeof app.tmpGroup === 'undefined') app.tmpGroup = [];
            app.tmpGroup.length = 0;
            for (let i = 0; i < choice.groups.length; i++) {
                app.tmpGroup.push(choice.groups[i]);
            }
            snackbarVariables.labelText = 'Copied to clipboard.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Nothing to copy.';
            snackbarVariables.isOpen = true;
        }
    }

    function pasteGroup() {
        if (typeof app.tmpGroup === 'undefined' || app.tmpGroup.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            for (var i = 0; i < app.tmpGroup.length; i++) {
                let group = groupMap.get(app.tmpGroup[i]);
                choice.groups.push(app.tmpGroup[i]);
                if (typeof group !== 'undefined') {
                    let elementIndex = group.elements.indexOf(choice.id);
                    if (elementIndex === -1) group.elements.push(choice.id);
                }
            }
        }
    }

    function choiceContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyObject();
        menuVariables.paste = () => pasteObject(row, choice.index + 1);
        menuVariables.clear = () => clearClipboard(1);
        menuVariables.export = () => exportData(choice, 'choice');
        menuVariables.parent = row;
        menuVariables.importType = 'choice';
        menuVariables.importNum = choice.index + 1;
        tick().then(() => {
            menuVariables.isOpen = true;
        });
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
        menuVariables.export = () => exportData(choice.requireds, 'req');
        menuVariables.parent = choice;
        menuVariables.importType = 'req';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function scoreContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyScores();
        menuVariables.paste = () => pasteScore();
        menuVariables.clear = () => clearClipboard(3);
        menuVariables.export = () => exportData(choice.scores, 'score');
        menuVariables.parent = choice;
        menuVariables.importType = 'score';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function addonContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyAddons();
        menuVariables.paste = () => pasteAddon();
        menuVariables.clear = () => clearClipboard(4);
        menuVariables.export = () => exportData(choice.addons, 'addon');
        menuVariables.parent = choice;
        menuVariables.importType = 'addon';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function groupContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyGroups();
        menuVariables.paste = () => pasteGroup();
        menuVariables.clear = () => clearClipboard(5);
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function cloneObject() {
        const id = generateObjectId(0, app.objectIdLength);
        const clone: Choice = JSON.parse(JSON.stringify(choice));

        clone.id = id;
        clone.index = index + 1;
        clone.isActive = false;
        delete clone.forcedActivated;
        delete clone.appliedDisChoices;

        for (let i = 0; i < clone.scores.length; i++) {
            const score = clone.scores[i];

            score.idx = generateScoreId(0, 5);
            scoreSet.add(score.idx);
            if (clone.isSelectableMultiple) {
                delete score.isActiveMul;
                delete score.isActiveMulMinus;
            } else {
                delete score.isActive;
            }
            delete score.setValue;
            deleteDiscount(score);
        }

        for (let j = 0; j < clone.addons.length; j++) {
            const addon = clone.addons[j];

            addon.parentId = clone.id;
            if (addon.isSelectable) {
                addon.id = generateObjectId(0, 4, true);
                addon.isActive = false;
                delete addon.forcedActivated;
                delete addon.appliedDisChoices;

                if (addon.scores) {
                    for (let j = 0; j < addon.scores.length; j++) {
                        const score = addon.scores[j];

                        score.idx = generateScoreId(0, 5);
                        scoreSet.add(score.idx);
                        if (addon.isSelectableMultiple) {
                            delete score.isActiveMul;
                            delete score.isActiveMulMinus;
                        } else {
                            delete score.isActive;
                        }
                        delete score.setValue;
                        deleteDiscount(score);
                    }
                }
            }
        }

        if (clone.backpackBtnRequirement) {
            if (typeof app.hideBackpackBtn !== 'undefined') {
                app.hideBackpackBtn += 1;
            } else {
                delete clone.backpackBtnRequirement;
            }
        }

        row.objects.splice(index + 1, 0, clone);
        choiceMap.set(id, {choice: row.objects[index + 1], row: row});
        if (clone.addons) {
            for (let i = 0; i < clone.addons.length; i++) {
                const addon = clone.addons[i];

                if (addon.isSelectable) {
                    choiceMap.set(addon.id, {choice: row.objects[index + 1].addons[i] as SelectableAddon, row: row});
                }
            }
        }

        for (let i = index + 2; i < row.objects.length; i++) {
            row.objects[i].index += 1;
        }

        if (clone.groups) {
            for (let i = 0; i < clone.groups.length; i++) {
                let group = groupMap.get(clone.groups[i]);
                if (typeof group !== 'undefined') {
                    let elementIndex = group.elements.indexOf(id);
                    if (elementIndex === -1) group.elements.push(id);
                }
            }
        }
        if (clone.objectDesignGroups) {
            for (let i = 0; i < clone.objectDesignGroups.length; i++) {
                let dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                if (typeof dGroup !== 'undefined') {
                    let elementIndex = dGroup.elements.indexOf(id);
                    if (elementIndex === -1) dGroup.elements.push(id);
                }
            }
        }
    }

    function copyObject() {
        if (typeof app.tmpChoice === 'undefined') app.tmpChoice = [];
        const tmpChoice = JSON.parse(JSON.stringify(choice));

        tmpChoice.isActive = false;
        delete tmpChoice.forcedActivated;
        delete tmpChoice.appliedDisChoices;
        if (typeof tmpChoice.scores !== 'undefined' && tmpChoice.scores.length > 0) {
            for (let i = 0; i < tmpChoice.scores.length; i++) {
                const tmpScore = tmpChoice.scores[i];
                deleteDiscount(tmpScore);
            }
        }
        app.tmpChoice.length = 0;
        app.tmpChoice.push(tmpChoice);
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    }

    function deleteGroup(num: number) {
        const group = groupMap.get(choice.groups[num]);
        choice.groups.splice(num, 1);
        if (typeof group !== 'undefined') {
            let elementIndex = group.elements.indexOf(choice.id);
            let rowElementIndex = group.rowElements.indexOf(row.id);
            if (elementIndex !== -1) group.elements.splice(elementIndex, 1);
            if (rowElementIndex !== -1) group.rowElements.splice(rowElementIndex, 1);
        }
    }

    function deleteObject() {
        function deleteProc() {
            const idx = choice.index;
            if (choice.backpackBtnRequirement) {
                if (choice.isActive) {
                    app.btnBackpackIsOn -= 1;
                }
                app.hideBackpackBtn -= 1;
            }
            if (choice.showAllAddons && choice.isActive) {
                app.showAddons -= 1;
            }
            if (choice.groups) {
                for (let i = 0; i < choice.groups.length; i++) {
                    const group = groupMap.get(choice.groups[i]);
                    if (typeof group !== 'undefined') {
                        const elementIndex = group.elements.indexOf(choice.id);
                        if (elementIndex !== -1) group.elements.splice(elementIndex, 1);
                    }
                }
            }
            if (choice.objectDesignGroups) {
                for (let i = 0; i < choice.objectDesignGroups.length; i++) {
                    const dGroup = objectDesignMap.get(choice.objectDesignGroups[i]);
                    if (typeof dGroup !== 'undefined') {
                        const elementIndex = dGroup.elements.indexOf(choice.id);
                        if (elementIndex !== -1) dGroup.elements.splice(elementIndex, 1);
                    }
                }
            }
            if (choice.scores) {
                for (let i = 0; i < choice.scores.length; i++) {
                    const score = choice.scores[i];
                    scoreSet.delete(score.idx);
                }
            }
            if (choice.addons) {
                for (let i = 0; i < choice.addons.length; i++) {
                    const addon = choice.addons[i];
                    if (addon.isSelectable) {
                        if (addon.scores) {
                            for (let j = 0; j < addon.scores.length; j++) {
                                const score = addon.scores[j];
                                scoreSet.delete(score.idx);
                            }
                        }
                        choiceMap.delete(addon.id);
                    }
                }
            }

            activatedMap.delete(choice.id);
            tmpActivatedMap.delete(choice.id);
            row.objects.splice(index, 1);
            choiceMap.delete(choice.id);
            for (let i = idx; i < row.objects.length; i++) {
                row.objects[i].index = i;
            }
        }
        if (app.checkDeleteObject) {
            dlgVariables.currentDialog = 'dlgCommon';
            dlgVariables.row = row;
            dlgVariables.context = 'Are you sure you want to delete this choice?<br>Be sure to deselect this choice before delete.';
            dlgVariables.title = '';
            dlgVariables.cFunc = (e: CustomEvent) => {
                if (e.detail.action === 'accept') {
                    deleteProc();
                }
            }
        } else {
            deleteProc();
        }
    }

    function moveChoiceLeft() {
        if (index > 0) {
            [row.objects[index - 1], row.objects[index]] = [row.objects[index], row.objects[index - 1]];
            row.objects[index - 1].index -= 1;
            row.objects[index].index += 1;
        }
    }

    function moveChoiceRight() {
        if (index < row.objects.length - 1) {
            [row.objects[index], row.objects[index + 1]] = [row.objects[index + 1], row.objects[index]];
            row.objects[index].index -= 1;
            row.objects[index + 1].index += 1;
        }
    }

    function setFilters(bgStyles: BgStyles, filters: Filters) {
        if (isEnabled || isActive) {
            if (isActive) {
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
                if (filterStyle.selBgColorIsOn) {
                    const overlayColor = hexToRgba(filterStyle.selFilterBgColor);
                    if (filterStyle.selOverlayOnImage) {
                        bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                    } else {
                        bgStyles.bgColor = `background-color: ${overlayColor};`;
                    }
                }
                if (objectStyle.objectGradientIsOn) {
                    bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradientOnSelect});`;
                }
            } else {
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
                if (objectStyle.objectGradientIsOn) {
                    bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradient});`;
                }
            }
            if (isEnabled && app.isPointerCursor && !choice.isNotSelectable && (!choice.isSelectableMultiple || (choice.allowSelectByClick && choice.multipleUseVariable === 0))) {
                bgStyles.cursor = `cursor: pointer;`;
            }
        } else {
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
            if (filterStyle.reqBgColorIsOn) {
                const overlayColor = hexToRgba(filterStyle.reqFilterBgColor);
                if (filterStyle.reqOverlayOnImage) {
                    bgStyles.bgColor = `--choice-overlay-color: ${overlayColor};`;
                } else {
                    bgStyles.bgColor = `background-color: ${overlayColor};`;
                }
            }
            if (objectStyle.objectGradientIsOn) {
                bgStyles.bgImage = `background-image: linear-gradient(${objectStyle.objectGradientOnReq});`;
            }
        }
    }

    function objectWidthClass() {
        if (isSearch) return 'col-sm-6 col-12';
        let choiceObjectWidth = resolveField(choice, 'objectWidth', choice.objectWidth);
        let rowObjectWidth = resolveField(row, 'objectWidth', row.objectWidth);
        let objectWidth = (choiceObjectWidth || rowObjectWidth);
        let objectWidthNum = objectWidthToNum(objectWidth);
        let objectsPerRowNum = app.objectsPerRow === 'col-6' ? 2 : app.objectsPerRow === 'col-4' ? 3 : 4;
        if ($winWidth > 1280) {
            return objectWidth;
        } else if ($winWidth > 720) {
            switch(objectWidthNum) {
                case 1: return 'col-12';
                case 2: return 'col-6';
                case 3: return objectsPerRowNum > 2 ? 'col-4' : app.objectsPerRow;
                case 4: return objectsPerRowNum > 3 ? 'col-3' : app.objectsPerRow;
                default: return app.objectsPerRow;
            }
        } else if ($winWidth > 480) {
            return objectWidthNum === 1 ? 'col-12' : 'col-6';
        } else {
            return 'col-12';
        }
    }

    function widthClassToPercent(widthClass: string): number | undefined {
        if (!widthClass) return;
        for (const cls of widthClass.split(/\s+/)) {
            if (!cls) continue;
            switch (cls) {
                case 'w-20': return 20;
                case 'w-14': return 100 / 7;
                case 'w-12': return 12.5;
                case 'w-11': return 100 / 9;
                case 'w-10': return 10;
                case 'w-9': return 100 / 11;
            }
            const match = cls.match(/^col(?:-[a-z]+)?-(\d{1,2})$/);
            if (match) {
                const cols = Number(match[1]);
                if (cols > 0 && cols <= 12) return cols / 12 * 100;
            }
        }
    }

    function objectWidthClampStyle() {
        if (isSearch) return '';
        const maxPct = Math.max(0, Number(objectStyle.objectMaxScreenWidthPercent ?? 0) || 0);
        if (maxPct <= 0) return '';
        const basePct = widthClassToPercent(objectWidthClass());
        if (!basePct || maxPct >= basePct) return '';
        const appliedPct = Number(Math.min(basePct, maxPct).toFixed(4));
        return `flex: 0 0 ${appliedPct}% !important; max-width: ${appliedPct}% !important;`;
    }

    function toggleAutoActive() {
        if (choice.isAutoActive) {
            delete choice.isNotSelectable;
            delete choice.selectOnce;
            delete choice.isImageUpload;
            delete choice.notDeselectedByClean;
            delete choice.activateAfterReset;
            delete choice.isSelectDelayed;
            delete choice.selectDelayTime;
            if (!choice.isActive) {
                selectObject(choice, row, options);
                if (choice.isActive) choice.forcedActivated = true;
            }
            if (!choice.isActive) tmpActivatedMap.set(choice.id, {multiple: 0});
        } else {
            delete choice.isAutoActive;
            delete choice.forcedActivated;
            tmpActivatedMap.delete(choice.id);
            if (choice.isActive) deselectObject(choice, row, options);
        }
    }

    function activateObject(localChoice: Choice, localRow: Row, e?: MouseEvent, isManually: boolean = false) {
        const target = e && e.target ? e.target as HTMLElement : null
        let origRow = localRow;

        options.isOverDlg = false;
        options.isOverImg = false;

        if (target && localChoice.isActive && localChoice.addons && localChoice.addons.length > 0) {
            if (closestByClassPrefix(target, 'addon-', 'addon')) return;
        }

        if (localRow.isResultRow || localRow.isGroupRow) {
            const cMap = choiceMap.get(localChoice.id);

            if (typeof cMap !== 'undefined') {
                origRow = cMap.row;
            }
        }

        if (localChoice.isSelectableMultiple) {
            if (localChoice.id === choice.id && localChoice.allowSelectByClick && localChoice.multipleUseVariable === 0) {
                if (target) {
                    if (closestByClassPrefix(target, 'multi-', 'choice-')) return;
                }

                selectedOneMore(localChoice, origRow, options);
            }
        } else {
            if (checkRequirements(localChoice.requireds) && checkScriptRequirement(localChoice.requirementScript) && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable) && !localChoice.forcedActivated) {
                if (localChoice.isActive) {
                    if (!localChoice.selectOnce) deselectObject(localChoice, origRow, options);
                } else {
                    selectObject(localChoice, origRow, options);
                }
            }
        }
    }

    function copyTooltip(e: Event) {
        navigator.clipboard.writeText(choice.imageSourceTooltip).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(choice.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }
</script>

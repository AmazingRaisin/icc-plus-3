<div class="row-{row.id}-bg text-center{!bCreatorMode && !isEnabled ? ' hidden' : ''}" style={rowBody} bind:clientWidth={width}>
    {#if bCreatorMode && (row.isEditModeOn || row.isSimpleEditMode)}
        <Card class="mt-n3">
            <CardContent class="p-0 mb-4">
                {#if app.useChoiceEditBtn && !row.isEditModeOn && row.isSimpleEditMode}
                    <div class="row-edit-button__edit-mode">
                        <IconButton onclickcapture={() => delete row.isSimpleEditMode} size="button"><i class="mdi mdi-wrench"></i></IconButton>
                    </div>
                {/if}
                <div class="toolbar">
                    <div class="spacer"></div>
                    {#each rowToolbarButtons as rowButton}
                        <Wrapper text={rowButton.text}>
                            <IconButton onclickcapture={rowButton.action} oncontextmenu={rowButton.contextAction}><i class={rowButton.icon}></i></IconButton>  
                        </Wrapper>
                    {/each}
                </div>
                <div class="row gy-4 p-4">
                    <div class={col2}>
                        {#if row.isButtonRow}
                            <Button onclickcapture={() => {dlgVariables.currentDialog = 'appButtonSettings'; dlgVariables.row = row;}} variant="raised">
                                <Label>Open Button Settings</Label>
                            </Button>
                        {:else}
                            {#if row.image && !app.hideImages}
                                <button type="button" onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = row; imgDialog.imgProp = 'image';}} class="btn--image-background">
                                    <img src={row.image} alt="" loading="lazy" class="btn--image" style="max-height:140px;"/>
                                </button>
                            {/if}
                            <Button onclickcapture={() => {imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = row; imgDialog.imgProp = 'image';}} variant="raised">
                                <Label>Change Image</Label>
                            </Button>
                        {/if}
                        
                    </div>
                    <div class={col2}>
                        <div class="d-column">
                            <FormField class="ml-4 mb-3">
                                <Switch bind:checked={() => row.isButtonRow ?? false, (e) => row.isButtonRow = e} onSMUISwitchChange={() => {
                                    if (row.isButtonRow) {
                                        row.image = '';
                                        row.buttonType = true;
                                        row.buttonTypeRadio = 'choiceselect';
                                        row.buttonId = '';
                                        row.buttonText = 'Click';
                                        row.buttonRandom = false;
                                        row.buttonRandomNumber = 1;
                                    } else {
                                        delete row.buttonType;
                                        delete row.buttonId;
                                        delete row.buttonText;
                                        delete row.buttonTypeRadio;
                                        delete row.pointTypeRandom
                                        delete row.btnPointAddon
                                        delete row.randomMin;
                                        delete row.randomMax;
                                        delete row.buttonRandom;
                                        delete row.buttonRandomNumber;
                                        delete row.buttonBatchModificationIds;
                                        delete row.buttonBatchModificationsRandomIsOn;
                                        delete row.buttonBatchModificationsRandomCount;
                                        delete row.buttonUsePressLimit;
                                        delete row.buttonPressLimit;
                                        delete row.isWeightedRandom;
                                        delete row.onlyUnselectedChoices;
                                        delete row.onlyIfNoChoices;
                                    }
                                }} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Button?
                                {/snippet}
                            </FormField>
                            <FormField class="ml-4 mb-3">
                                <Switch bind:checked={() => row.isInfoRow ?? false, (e) => row.isInfoRow = e} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Non-activatable?
                                {/snippet}
                            </FormField>
                            <FormField class="ml-4 mb-3">
                                <Switch bind:checked={() => row.isResultRow ?? false, (e) => row.isResultRow = e} onSMUISwitchChange={() => {if (row.isResultRow) row.isGroupRow = false}} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Selected Choices?
                                {/snippet}
                            </FormField>
                            <FormField class="ml-4 mb-3">
                                <Switch bind:checked={() => row.isGroupRow ?? false, (e) => row.isGroupRow = e} onSMUISwitchChange={() => {if (row.isGroupRow) row.isResultRow = false}} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Group Choices?
                                {/snippet}
                            </FormField>
                            <FormField class="ml-4 mb-2">
                                <Switch bind:checked={() => row.width ?? false, (e) => {row.width = e}} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Half of the screen?
                                {/snippet}
                            </FormField>
                        </div>
                    </div>
                    <div class={col2}>
                        <div class="d-column">
                            <VarField
                                bind:value={row.template}
                                bind:expression={() => row.varExpressions?.template ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.template = v; else delete row.varExpressions.template; }}
                                type="select"
                                label="Template"
                                options={templates.map(i => ({ value: i.value, label: i.text ?? String(i.value) }))}
                            />
                            <Textfield bind:value={row.id} label="Row Id" onchange={changeRowId} variant="filled" />
                            <Textfield bind:value={() => row.debugTitle ?? '', (e) => row.debugTitle = e} label="Debug Title" variant="filled" />
                            {#if row.isResultRow || row.isGroupRow}
                                <Autocomplete
                                    options={getGroups()}
                                    getOptionLabel={getGroupLabel}
                                    bind:value={row.resultGroupId}
                                    label="Selected Choices from Group Id"
                                    toggle={true}
                                    showMenuWithNoInput={true}
                                    textfield$variant="filled"
                                    textfield$input$placeholder="All Rows and Choices"
                                />
                            {/if}
                        </div>
                    </div>
                    <div class={col2}>
                        <div class="d-column">
                            <VarField
                                bind:value={row.objectWidth}
                                bind:expression={() => row.varExpressions?.objectWidth ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectWidth = v; else delete row.varExpressions.objectWidth; }}
                                type="select"
                                label="Object Width"
                                options={objectWidths.map(i => ({ value: i.value, label: i.text ?? i.value }))}
                            />
                            <VarField
                                bind:value={row.rowJustify}
                                bind:expression={() => row.varExpressions?.rowJustify ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.rowJustify = v; else delete row.varExpressions.rowJustify; }}
                                type="select"
                                label="Row Justify"
                                options={justifies.map(i => ({ value: i.value, label: i.value }))}
                            />
                            <VarField
                                bind:value={() => row.allowedChoices ?? 0, (v) => row.allowedChoices = v}
                                bind:expression={() => row.varExpressions?.allowedChoices ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.allowedChoices = v; else delete row.varExpressions.allowedChoices; }}
                                type="number"
                                label="Allowed Choices (-1 = Unlimited)"
                            />
                            <VarField
                                bind:value={() => row.currentChoices ?? 0, (v) => row.currentChoices = v}
                                bind:expression={() => row.varExpressions?.currentChoices ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.currentChoices = v; else delete row.varExpressions.currentChoices; }}
                                type="number"
                                label="Selected Choices"
                            />
                            <VarField
                                bind:value={() => row.hidden ?? '1', (v) => row.hidden = v}
                                bind:expression={() => row.varExpressions?.hidden ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.hidden = v; else delete row.varExpressions.hidden; }}
                                type="text"
                                label="Hidden (1=visible, 0=hidden)"
                            />
                        </div>
                    </div>
                    <div class={col4}>
                        <div class="d-column">
                            <VarField
                                bind:value={() => row.deselectChoices ?? false, (v) => row.deselectChoices = v}
                                bind:expression={() => row.varExpressions?.deselectChoices ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.deselectChoices = v; else delete row.varExpressions.deselectChoices; }}
                                type="checkbox"
                                label="Deselect choices if row doesn't meet requirements"
                            />
                            {#if row.isResultRow || row.isGroupRow}
                                <VarField
                                    bind:value={() => row.choicesShareTemplate ?? false, (v) => row.choicesShareTemplate = v}
                                    bind:expression={() => row.varExpressions?.choicesShareTemplate ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.choicesShareTemplate = v; else delete row.varExpressions.choicesShareTemplate; }}
                                    type="checkbox"
                                    label="Use 'Image Top' template for all choices"
                                />
                                <VarField
                                    bind:value={() => row.textIsRemoved ?? false, (v) => { row.textIsRemoved = v; if (!v) { delete row.objectTitleRemoved; delete row.objectImageRemoved; delete row.objectTextRemoved; delete row.objectScoreRemoved; delete row.objectRequirementRemoved; delete row.addonTitleRemoved; delete row.addonImageRemoved; delete row.addonTextRemoved; delete row.textIsRemoved; } }}
                                    bind:expression={() => row.varExpressions?.textIsRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.textIsRemoved = v; else delete row.varExpressions.textIsRemoved; }}
                                    type="checkbox"
                                    label="Hide the contents of choices"
                                />
                                <VarField
                                    bind:value={() => row.resultShowRowTitle ?? false, (v) => row.resultShowRowTitle = v}
                                    bind:expression={() => row.varExpressions?.resultShowRowTitle ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.resultShowRowTitle = v; else delete row.varExpressions.resultShowRowTitle; }}
                                    type="checkbox"
                                    label="Show the title of the row in the choice"
                                />
                            {/if}
                        </div>
                    </div>
                </div>
                {#if (row.isResultRow || row.isGroupRow) && showExprSubOptions(row, 'textIsRemoved')}
                    <div class="row px-4">
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.objectTitleRemoved ?? false, (v) => row.objectTitleRemoved = v}
                                bind:expression={() => row.varExpressions?.objectTitleRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectTitleRemoved = v; else delete row.varExpressions.objectTitleRemoved; }}
                                type="checkbox"
                                label="Hide the title of choices"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.objectImageRemoved ?? false, (v) => row.objectImageRemoved = v}
                                bind:expression={() => row.varExpressions?.objectImageRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectImageRemoved = v; else delete row.varExpressions.objectImageRemoved; }}
                                type="checkbox"
                                label="Hide the image of choices"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.objectTextRemoved ?? false, (v) => row.objectTextRemoved = v}
                                bind:expression={() => row.varExpressions?.objectTextRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectTextRemoved = v; else delete row.varExpressions.objectTextRemoved; }}
                                type="checkbox"
                                label="Hide the text of choices"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.objectScoreRemoved ?? false, (v) => row.objectScoreRemoved = v}
                                bind:expression={() => row.varExpressions?.objectScoreRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectScoreRemoved = v; else delete row.varExpressions.objectScoreRemoved; }}
                                type="checkbox"
                                label="Hide the scores of choices"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.objectRequirementRemoved ?? false, (v) => row.objectRequirementRemoved = v}
                                bind:expression={() => row.varExpressions?.objectRequirementRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.objectRequirementRemoved = v; else delete row.varExpressions.objectRequirementRemoved; }}
                                type="checkbox"
                                label="Hide the requirements of choices"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.addonTitleRemoved ?? false, (v) => row.addonTitleRemoved = v}
                                bind:expression={() => row.varExpressions?.addonTitleRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.addonTitleRemoved = v; else delete row.varExpressions.addonTitleRemoved; }}
                                type="checkbox"
                                label="Hide the title of addons"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.addonImageRemoved ?? false, (v) => row.addonImageRemoved = v}
                                bind:expression={() => row.varExpressions?.addonImageRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.addonImageRemoved = v; else delete row.varExpressions.addonImageRemoved; }}
                                type="checkbox"
                                label="Hide the image of addons"
                            />
                        </div>
                        <div class={col3}>
                            <VarField
                                bind:value={() => row.addonTextRemoved ?? false, (v) => row.addonTextRemoved = v}
                                bind:expression={() => row.varExpressions?.addonTextRemoved ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.addonTextRemoved = v; else delete row.varExpressions.addonTextRemoved; }}
                                type="checkbox"
                                label="Hide the text of addons"
                            />
                        </div>
                    </div>
                {/if}
                <div class="row gx-0">
                    {#each row.requireds as required, i}
                        <div class="col p-2">
                            <ObjectRequired isEditModeOn={true} required={required} data={row} index={i} />
                            <div class="col-12 pt-1">
                                <Button onclickcapture={() => row.requireds.splice(i, 1)} variant="raised">
                                    <Label>Delete</Label>
                                </Button>
                            </div>
                        </div>
                    {/each}
                </div>
                {#if !(row.isInfoRow && row.debugTitle === 'Image') && !row.isFreeForm}
                    <div class="row px-4 pt-3">
                        <div class="col-12">
                            {#if app.useTextEditor}
                                <Tiptap data={row} dataProp="title" label="Row Title" />
                            {:else}
                                <Textfield bind:value={row.title} label="Row Title" variant="filled" />
                            {/if}
                        </div>
                    </div>
                    <div class="row px-4 py-2">
                        <div class="col-12">
                            {#if app.useTextEditor}
                                <Tiptap data={row} dataProp="titleText" textarea={true} label="Row Text" rows={8} />
                            {:else}
                                <Textfield textarea bind:value={row.titleText} label="Row Text" variant="filled" input$rows={8} />
                            {/if}
                        </div>
                    </div>
                {/if}
            </CardContent>
        </Card>
    {:else if isEnabled}
        <div class="row gx-0 row-{row.id} row-{row.id}-header" class:row-edit-button__wrapper={app.useChoiceEditBtn && bCreatorMode} style={row.title !== '' ? rowBackground : ''}>
            {#if app.useChoiceEditBtn && bCreatorMode}
                <div class="row-edit-button" style="width: auto;">
                    <IconButton onclickcapture={() => row.isSimpleEditMode = true} size="button"><i class="mdi mdi-wrench"></i></IconButton>
                </div>
            {/if}
            {#if row.template >= 4 || row.template === 1 || windowWidth <= 1280}
                <div class="{row.isInfoRow ? row.objectWidth : 'col-12'} m-0 p-0">
                    {#if (row.template === 1 || windowWidth <= 1280)}
                        {#if row.isButtonRow}
                            <Button class="row-button" onclickcapture={buttonActivate} disabled={isRowButtonDisabled} style={rowButton} variant="raised" >
                                <Label>{@html typeof row.buttonText !== 'undefined' ? row.buttonText : 'Click'}</Label>
                            </Button>
                        {:else if row.image}
                            {#if row.imageSourceTooltip}
                                <img use:tooltip={row.imageSourceTooltip} oncontextmenu={copyTooltip} src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                    {/if}
                    {#if row.title !== ''}
                        {#key rowTitleKey}<h2 class="mb-0" style={rowTitle}>{@html DOMPurify.sanitize(rowTitleKey, sanitizeArg)}</h2>{/key}
                    {/if}
                    {#if row.template === 5 && windowWidth > 1280}
                        {#if row.isButtonRow}
                            <Button class="row-button" onclickcapture={buttonActivate} disabled={isRowButtonDisabled} style={rowButton} variant="raised" >
                                <Label>{@html typeof row.buttonText !== 'undefined' ? row.buttonText : 'Click'}</Label>
                            </Button>
                        {:else if row.image}
                            {#if row.imageSourceTooltip}
                                <img use:tooltip={row.imageSourceTooltip} oncontextmenu={copyTooltip} src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                    {/if}
                    {#if row.titleText !== ''}
                        {#key rowTextKey}
                            <p class="mb-0" style={rowText}>
                                {@html DOMPurify.sanitize(rowTextKey, sanitizeArg)}
                            </p>
                        {/key}
                    {/if}
                    {#if row.template === 4 && windowWidth > 1280}
                        {#if row.isButtonRow}
                            <Button class="row-button" onclickcapture={buttonActivate} disabled={isRowButtonDisabled} style={rowButton} variant="raised" >
                                <Label>{@html typeof row.buttonText !== 'undefined' ? row.buttonText : 'Click'}</Label>
                            </Button>
                        {:else if row.image}
                            {#if row.imageSourceTooltip}
                                <img use:tooltip={row.imageSourceTooltip} oncontextmenu={copyTooltip} src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                    {/if}
                </div>
            {:else}
                {#if row.template === 2}
                    <div class="col p-0 text-center" style="max-width: {100 - rowImageBoxWidth}%">
                        {#if row.title !== ''}
                            {#key rowTitleKey}<h2 class="mb-0" style={rowTitle}>{@html DOMPurify.sanitize(rowTitleKey, sanitizeArg)}</h2>{/key}
                        {/if}
                        {#if row.titleText !== ''}
                            {#key rowTextKey}
                                <p class="mb-0" style={rowText}>
                                    {@html DOMPurify.sanitize(rowTextKey, sanitizeArg)}
                                </p>
                            {/key}
                        {/if}
                    </div>
                    <div class="col p-0 text-center" style="max-width: {rowImageBoxWidth}%">
                        {#if row.isButtonRow}
                            <Button class="row-button" onclickcapture={buttonActivate} disabled={isRowButtonDisabled} style={rowButton} variant="raised" >
                                <Label>{@html typeof row.buttonText !== 'undefined' ? row.buttonText : 'Click'}</Label>
                            </Button>
                        {:else if row.image}
                            {#if row.imageSourceTooltip}
                                <img use:tooltip={row.imageSourceTooltip} oncontextmenu={copyTooltip} src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                    </div>
                {:else if row.template === 3}
                    <div class="col p-0 text-center" style="max-width: {rowImageBoxWidth}%">
                        {#if row.isButtonRow}
                            <Button class="row-button" onclickcapture={buttonActivate} disabled={isRowButtonDisabled} style={rowButton} variant="raised" >
                                <Label>{@html typeof row.buttonText !== 'undefined' ? row.buttonText : 'Click'}</Label>
                            </Button>
                        {:else if row.image}
                            {#if row.imageSourceTooltip}
                                <img use:tooltip={row.imageSourceTooltip} oncontextmenu={copyTooltip} src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {:else}
                                <img src={row.image} style={rowImage} alt="" loading={preloadImages ? 'eager' : 'lazy'}>
                            {/if}
                        {/if}
                    </div>
                    <div class="col p-0 text-center" style="max-width: {100 - rowImageBoxWidth}%">
                        {#if row.title !== ''}
                            {#key rowTitleKey}<h2 class="mb-0" style={rowTitle}>{@html DOMPurify.sanitize(rowTitleKey, sanitizeArg)}</h2>{/key}
                        {/if}
                        {#if row.titleText !== ''}
                            {#key rowTextKey}
                                <p class="mb-0" style={rowText}>
                                    {@html DOMPurify.sanitize(rowTextKey, sanitizeArg)}
                                </p>
                            {/key}
                        {/if}
                    </div>
                {/if}
            {/if}
        </div>
    {/if}
    {#if (bCreatorMode && row.isEditModeOn && !viewerMode) || isEnabled}
        {#if row.isFreeForm && row.freeFormData}
            <div class="p-2">
                {#if bCreatorMode && row.isEditModeOn}
                    <FreeFormEditor bind:data={row.freeFormData} />
                {:else}
                    <FreeFormViewer data={row.freeFormData} />
                {/if}
            </div>
        {:else}
        <div class="row gx-0 m-0 p-0 {rowJustify}">
            {#if row.isResultRow}
                {#each resultRow as val, i}
                    <AppObject bind:this={choiceRef} row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} viewerMode={viewerMode} preloadImages={preloadImages} />
                {/each}
            {:else if row.isGroupRow}
                {#each groupRow as val, i}
                    <AppObject bind:this={choiceRef} row={row} choice={val.choice as Choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} viewerMode={viewerMode} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {:else}
                {#each row.objects as choice, i}
                    <AppObject bind:this={choiceRef} row={row} choice={choice} index={i} windowWidth={windowWidth} bCreatorMode={bCreatorMode} viewerMode={viewerMode} preloadImages={preloadImages} isBackpack={isBackpack} mainDiv={mainDiv} />
                {/each}
            {/if}
            {#if (bCreatorMode && row.isEditModeOn && !row.isResultRow && !row.isGroupRow && !row.isInfoRow)}
                <div class="p-2 {objectWidthClass()}">
                    <Wrapper text="L: Create New Single Choice<br>R: Paste Choice">
                        <button type="button" class="create-box col-12" style="min-height: 651px; font-size: 40px;" onclickcapture={createNewObject} oncontextmenu={(e: MouseEvent) => {
                            e.preventDefault();
                            pasteObject(row, -1);
                            (e.currentTarget as HTMLElement)?.blur();
                        }} aria-label="Create New Choice">
                            <i class="mdi mdi-plus-thick"></i>
                        </button>
                    </Wrapper>
                </div>
            {/if}
        </div>
        {/if}
    {/if}
</div>
<script lang="ts">
    import AppObject from './AppObject.svelte';
    import Autocomplete from '$lib/custom/autocomplete';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import DOMPurify from 'dompurify';
    import FormField from '@smui/form-field';
    import ObjectRequired from './Object/ObjectRequired.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
	import IconButton from '@smui/icon-button';
    import Textfield from '$lib/custom/textfield';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app as appRaw, checkDupId, groupMap, getStyling, objectWidths, rowMap, checkRequirements, pointTypeMap, rowDesignMap, sanitizeArg, checkActivated, globalReqMap, replaceText, choiceMap, objectWidthToNum, generateObjectId, activatedMap, dlgVariables, variableMap, getGroups, winWidth, getGroupLabel, hexToRgba, pasteObject, snackbarVariables, menuVariables, clearClipboard, removeAnchor, exportData, selectUpdateScore, selectedOneMore, selectedOneLess, tmpActivatedMap, deselectObject, activateTempChoices, imgDialog, getResolvedStyling, resolveField, getExpressionProxy, applyBatchModificationList, isElementVisible, checkScriptRequirement } from '$lib/store/store.svelte';
    import type { Choice, ChoiceOptions, Requireds, Row } from '$lib/store/types';
    import { tooltip } from '$lib/custom/tooltip/store.svelte';
    import { tick } from 'svelte';
    import Tiptap from '$lib/store/Tiptap.svelte';
    import FreeFormEditor from './FreeForm/FreeFormEditor.svelte';
    import FreeFormViewer from './FreeForm/FreeFormViewer.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { SvelteMap } from 'svelte/reactivity';

    const { row: rowRaw, bCreatorMode, windowWidth, viewerMode = false, preloadImages = false, isBackpack = false, mainDiv }: { row: Row, bCreatorMode: boolean, windowWidth: number, viewerMode?: boolean, preloadImages?: boolean; isBackpack?: boolean, mainDiv?: HTMLDivElement } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let row = $derived(getExpressionProxy(rowRaw));
    function showExprSubOptions(entity: any, field: string) {
        return !!entity?.varExpressions?.[field] || !!entity?.[field];
    }
    const rowToolbarButtons = $derived.by(() => {
        const allButtons = [{
            action: () => { createNewObject() },
            contextAction: (e: MouseEvent) => { e.preventDefault(); pasteObject(row, -1); (e.currentTarget as HTMLElement)?.blur(); },
            text: 'L: Create New Single Choice<br>R: Paste Choice',
            icon: 'mdi mdi-file-plus'
        }, {
            action: () => { dlgVariables.currentDialog = 'appCreateMultipleChoices'; dlgVariables.func = createNewObjects },
            text: 'Create New Multiple Choices',
            icon: 'mdi mdi-file-multiple'
        }, {
            action: () => { dlgVariables.currentDialog = 'appObjectList'; dlgVariables.row = row },
            text: 'List of Choices',
            icon: 'mdi mdi-format-list-bulleted'
        }, {
            action: () => { dlgVariables.currentDialog = 'appRequirement'; dlgVariables.data = row; dlgVariables.isWord = false; },
            contextAction: (e: MouseEvent) => { reqContext(e) },
            text: 'L: Create Requirement<br>R: Context Menu',
            icon: 'mdi mdi-key-plus'
        }, {
            action: () => { dlgVariables.currentDialog = 'appRowSettings'; dlgVariables.row = row },
            text: 'Open Row Settings',
            icon: 'mdi mdi-cog'
        }];
        return (row.isInfoRow || row.isFreeForm) ? allButtons.slice(3) : allButtons;
    });
    const templates = [{
        text: 'Image Top',
        value: 1
    }, {
        text: 'Image Right',
        value: 2
    }, {
        text: 'Image Left',
        value: 3
    }, {
        text: 'Image Bottom',
        value: 4
    }, {
        text: 'Image Center',
        value: 5
    }];
    const justifies = [{
        value: 'start'
    }, {
        value: 'center'
    }, {
        value: 'end'
    }, {
        value: 'space-around'
    }, {
        value: 'space-between'
    }];
    const blankOptions: ChoiceOptions = {linkedObjects: []}
    let choiceRef = $state<any>();
    let backgroundStyle = $derived(getStyling('privateBackgroundIsOn', row));
    let rowImageStyle = $derived(getStyling('privateRowImageIsOn', row));
    let rowStyle = $derived(getStyling('privateRowIsOn', row));
    let textStyle = $derived(getStyling('privateTextIsOn', row));
    let width = $state(0);
    let rowId = row.id;
    let rowImageBoxWidth = $derived(typeof rowImageStyle.rowImageBoxWidth !== 'undefined' ? rowImageStyle.rowImageBoxWidth : 50);
    let rowRequirementsMet = $derived(checkRequirements(row.requireds));
    let rowViewerVisible = $derived.by(() => {
        let result = rowRequirementsMet && isElementVisible(row);
        if (result && row.requirementScript?.script) {
            result = checkScriptRequirement(row.requirementScript);
        }
        return result;
    });
    let isEnabled = $derived(viewerMode ? rowViewerVisible : rowRequirementsMet);
    let col2 = $derived.by(() => {
        if (width > 1264) return 'col-2';
        else if (width > 960) return 'col-3';
        else if (width > 600) return 'col-4';
        else if (width > 470) return 'col-6';
        else return 'col-12';
    });
    let col3 = $derived.by(() => {
        if (width > 1264) return 'col-3';
        else if (width > 600) return 'col-6';
        else return 'col-12';
    });
    let col4 = $derived.by(() => {
        if (width > 1264) return 'col-4';
        else if (width > 960) return 'col-12';
        else if (width > 600) return 'col-8';
        else return 'col-12';
    });
    let isButtonPressable = $derived(row.buttonTypeRadio !== 'batchmods' && row.buttonRandom && row.onlyIfNoChoices && row.currentChoices !== 0);
    let isButtonLimitReached = $derived.by(() => {
        if (!row.buttonUsePressLimit) return false;
        const limit = row.buttonPressLimit ?? 0;
        const currentCount = activatedMap.get(row.id)?.buttonPresses ?? 0;
        return limit <= 0 || currentCount >= limit;
    });
    let isRowButtonDisabled = $derived((row.buttonTypeRadio !== 'batchmods' && !row.buttonRandom && !row.buttonType && (typeof row.buttonId !== 'undefined' && activatedMap.has(row.buttonId))) || isButtonPressable || isButtonLimitReached);
    let rowJustify = $derived.by(() => {
        const justify = resolveField(row, 'rowJustify', row.rowJustify);
        return justify ? `justify-${justify}` : '';
    });
    let rowTitleKey = $derived(replaceText(row.title));
    let rowTextKey = $derived(replaceText(row.titleText));

    let resultRow = $derived.by(() => {
        const result = [];
        if (typeof row.resultGroupId === 'undefined' || row.resultGroupId === '' || !row.resultGroupId) {
            for (const [key] of activatedMap) {
                const cMap = choiceMap.get(key);

                if (typeof cMap !== 'undefined') {
                    const aChoice = cMap.choice;
                    const aRow = cMap.row;

                    if (!aChoice.isNotResult && typeof aChoice.parentId === 'undefined') {
                        result.push({choice: aChoice, row: aRow});
                    }
                }
            }
        } else {
            for (const [key] of activatedMap) {
                const cMap = choiceMap.get(key);

                if (typeof cMap !== 'undefined') {
                    const aChoice = cMap.choice;
                    const aRow = cMap.row;

                    if (!aChoice.isNotResult && typeof aChoice.parentId === 'undefined') {
                        if (row.resultGroupId === aRow.resultGroupId) {
                            result.push({choice: aChoice, row: aRow});
                        } else {
                            if (typeof aChoice.groups !== 'undefined') {
                                for (let i = 0; i < aChoice.groups.length; i++) {
                                    if (aChoice.groups[i] === row.resultGroupId) {
                                        result.push({choice: aChoice, row: aRow});
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        result.sort((a, b) => {
            if (a.row.index !== b.row.index) return a.row.index - b.row.index;
            return a.choice.index - b.choice.index;
        });

        return result;
    });

    let groupRow = $derived.by(() => {
        const result = [];
        if (typeof row.resultGroupId !== 'undefined') {
            const group = groupMap.get(row.resultGroupId);

            if (typeof group !== 'undefined') {
                for (let i = 0; i < group.elements.length; i++) {
                    const cMap = choiceMap.get(group.elements[i]);
                    
                    if (typeof cMap !== 'undefined') {
                        result.push({choice: cMap.choice, row: cMap.row});
                    }
                }
            }
        }

        result.sort((a, b) => {
            if (a.row.index !== b.row.index) return a.row.index - b.row.index;
            return a.choice.index - b.choice.index;
        });

        return result;
    });

    let rowBodyBgImage = $derived.by(() => {
        const rowPrivateBackgroundIsOn = !!resolveField(row, 'privateBackgroundIsOn', row.privateBackgroundIsOn);
        const rowPrivateStyling = typeof row.styling !== 'undefined' ? getResolvedStyling(row, row.styling) : undefined;
        if (typeof rowPrivateStyling !== 'undefined' && row.isPrivateStyling && rowPrivateBackgroundIsOn && (rowPrivateStyling.backgroundImage || rowPrivateStyling.bgNineSliceIsOn)) return rowPrivateStyling;
        if (typeof app.rowDesignGroups !== 'undefined' && row.rowDesignGroups) {
            for (let i = 0; i < row.rowDesignGroups.length; i++) {
                let rowDesignGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                if (typeof rowDesignGroup !== 'undefined') {
                    const designPrivateBackgroundIsOn = !!resolveField(rowDesignGroup, 'privateBackgroundIsOn', rowDesignGroup.privateBackgroundIsOn);
                    const designStyling = getResolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                    if (designPrivateBackgroundIsOn && (designStyling.backgroundImage || designStyling.bgNineSliceIsOn)) {
                        let id = rowDesignGroup.activatedId;
                        let globalReq = globalReqMap.get(id);
                        if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                            return designStyling;
                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                            if (checkRequirements(globalReq.requireds)) return designStyling;
                        }
                    }
                }
            }
        }
        return false;
    });

    let rowBodyBgColor = $derived.by(() => {
        const rowPrivateBackgroundIsOn = !!resolveField(row, 'privateBackgroundIsOn', row.privateBackgroundIsOn);
        const rowPrivateStyling = typeof row.styling !== 'undefined' ? getResolvedStyling(row, row.styling) : undefined;
        if (typeof rowPrivateStyling !== 'undefined' && row.isPrivateStyling && rowPrivateBackgroundIsOn && ((rowPrivateStyling.bgColorIsOn && rowPrivateStyling.backgroundColor) || rowPrivateStyling.bgNineSliceIsOn)) return rowPrivateStyling;
        if (typeof app.rowDesignGroups !== 'undefined' && row.rowDesignGroups) {
            for (let i = 0; i < row.rowDesignGroups.length; i++) {
                let rowDesignGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                if (typeof rowDesignGroup !== 'undefined') {
                    const designPrivateBackgroundIsOn = !!resolveField(rowDesignGroup, 'privateBackgroundIsOn', rowDesignGroup.privateBackgroundIsOn);
                    const designStyling = getResolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                    if (designPrivateBackgroundIsOn && ((designStyling.bgColorIsOn && designStyling.backgroundColor) || designStyling.bgNineSliceIsOn)) {
                        let id = rowDesignGroup.activatedId;
                        let globalReq = globalReqMap.get(id);
                        if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                            return designStyling;
                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                            if (checkRequirements(globalReq.requireds)) return designStyling;
                        }
                    }
                }
            }
        }
        return false;
    });

    let rowBody = $derived.by(() => {
        let styles: string[] = [];

        if (bCreatorMode && row.isEditModeOn) {
            styles.push(`margin: 1%;`);
        } else {
            styles.push(`margin: ${rowStyle.rowBodyMarginTop}px ${rowStyle.rowBodyMarginSides}% ${rowStyle.rowBodyMarginBottom}px ${rowStyle.rowBodyMarginSides}%;`);
        }
        const rowBodyBgSource = rowBodyBgImage || rowBodyBgColor;
        const rowBodyNineSlice = rowBodyBgSource
            ? buildNineSliceBackgroundStyle(rowBodyBgSource, 'bg', {
                scaleBase: `${Math.max(windowWidth || 0, 1)}px`,
                scaleMultiplier: 'var(--icc-preview-inv-scale, 1)'
            })
            : '';
        if (rowBodyNineSlice) {
            styles.push(rowBodyNineSlice);
        } else {
            if (rowBodyBgImage) {
                let bodyBgStyle = `background-image: url('${rowBodyBgImage.backgroundImage}');`;
                if (rowBodyBgImage.isBackgroundRepeat) {
                    bodyBgStyle += ' background-repeat: repeat;';
                    if (rowBodyBgImage.bgTileSize && rowBodyBgImage.bgTileSize > 0) {
                        bodyBgStyle += rowBodyBgImage.bgTileScale
                            ? ` background-size: calc(${rowBodyBgImage.bgTileSize} / 1920 * 100%);`
                            : ` background-size: ${rowBodyBgImage.bgTileSize}px;`;
                    }
                    if (rowBodyBgImage.bgTileShiftX || rowBodyBgImage.bgTileShiftY) {
                        bodyBgStyle += ` background-position: ${rowBodyBgImage.bgTileShiftX ?? 0}px ${rowBodyBgImage.bgTileShiftY ?? 0}px;`;
                    }
                } else if (rowBodyBgImage.isBackgroundFitIn) {
                    bodyBgStyle += ' background-size: 100% 100%;';
                } else {
                    bodyBgStyle += ' background-size: cover;';
                }
                styles.push(bodyBgStyle);
            }
            if (rowBodyBgColor) {
                styles.push(`background-color: ${hexToRgba(rowBodyBgColor.backgroundColor)};`);
            }
        }
        return styles.join(' ');
    });

    let rowBackground = $derived.by(() => {
        let suffix = rowStyle.rowBorderRadiusIsPixels ? 'px' : '%';
        let styles: string[] = [];

        if (rowStyle.rowBorderImage) {
            styles.push(`border-image: url('${rowStyle.rowBorderImage}') ${rowStyle.rowBorderImageSliceTop} ${rowStyle.rowBorderImageSliceRight} ${rowStyle.rowBorderImageSliceBottom} ${rowStyle.rowBorderImageSliceLeft} / ${rowStyle.rowBorderImageWidth}px ${rowStyle.rowBorderImageRepeat}; border-style: solid; padding: ${rowStyle.rowBorderImageWidth}px;`);
        }
        const rowNineSliceBg = buildNineSliceBackgroundStyle(backgroundStyle, 'rowBg', {
            scaleBase: `${Math.max(windowWidth || 0, 1)}px`,
            scaleMultiplier: 'var(--icc-preview-inv-scale, 1)'
        });
        if (rowNineSliceBg) {
            styles.push(rowNineSliceBg);
        } else {
            if (backgroundStyle.rowBackgroundImage) {
                let bgImgStyle = `background-image: url('${backgroundStyle.rowBackgroundImage}');`;
                if (backgroundStyle.isRowBackgroundRepeat) {
                    bgImgStyle += ' background-repeat: repeat;';
                    if (backgroundStyle.rowBgTileSize && backgroundStyle.rowBgTileSize > 0) {
                        bgImgStyle += backgroundStyle.rowBgTileScale
                            ? ` background-size: calc(${backgroundStyle.rowBgTileSize} / 1920 * 100%);`
                            : ` background-size: ${Number(backgroundStyle.rowBgTileSize)}px;`;
                    }
                    if (backgroundStyle.rowBgTileShiftX || backgroundStyle.rowBgTileShiftY) {
                        bgImgStyle += ` background-position: ${backgroundStyle.rowBgTileShiftX ?? 0}px ${backgroundStyle.rowBgTileShiftY ?? 0}px;`;
                    }
                } else if (backgroundStyle.isRowBackgroundFitIn) {
                    bgImgStyle += ' background-size: 100% 100%;';
                } else {
                    bgImgStyle += ' background-size: cover;';
                }
                styles.push(bgImgStyle);
            }
            if (backgroundStyle.rowBgColorIsOn) {
                styles.push(`background-color: ${hexToRgba(backgroundStyle.rowBgColor)};`);
            }
        }
        styles.push(`margin-left: ${rowStyle.rowMargin}%; margin-right: ${rowStyle.rowMargin}%;`);        
        if (rowStyle.rowGradientIsOn) {
            styles.push(`background-image: linear-gradient(${rowStyle.rowGradient});`);
        }
        styles.push(`border-radius: ${rowStyle.rowBorderRadiusTopLeft}${suffix} ${rowStyle.rowBorderRadiusTopRight}${suffix} ${rowStyle.rowBorderRadiusBottomRight}${suffix} ${rowStyle.rowBorderRadiusBottomLeft}${suffix};`);
        if (rowStyle.rowOverflowIsOn) {
            styles.push(`overflow: hidden;`);
        }
        if (rowStyle.rowBorderIsOn) {
            styles.push(`border: ${rowStyle.rowBorderWidth}px ${rowStyle.rowBorderStyle} ${hexToRgba(rowStyle.rowBorderColor)};`);
        }
        if (rowStyle.rowDropShadowIsOn) {
            if (rowStyle.rowUseBoxShadowIsOn) {
                styles.push(`box-shadow: ${rowStyle.rowDropShadowH}px ${rowStyle.rowDropShadowV}px ${rowStyle.rowDropShadowBlur}px ${rowStyle.rowDropShadowSpread}px ${hexToRgba(rowStyle.rowDropShadowColor)};`);
            } else {
                styles.push(`filter: drop-shadow(${rowStyle.rowDropShadowH}px ${rowStyle.rowDropShadowV}px ${rowStyle.rowDropShadowBlur}px ${hexToRgba(rowStyle.rowDropShadowColor)});`);
            }
        }

        return styles.join(' ');
    });

    let rowTitle = $derived.by(() => {
        return `white-space: pre-line; font-family: '${textStyle.rowTitle}'; font-size: ${textStyle.rowTitleTextSize}%; text-align: ${textStyle.rowTitleAlign}; color: ${hexToRgba(textStyle.rowTitleColor)}`;
    });

    let rowText = $derived.by(() => {
        return `white-space: pre-wrap; font-family: '${textStyle.rowText}'; font-size: ${textStyle.rowTextTextSize}%; text-align: ${textStyle.rowTextAlign}; color: ${hexToRgba(textStyle.rowTextColor)}; padding: ${rowStyle.rowTextPaddingX}px ${rowStyle.rowTextPaddingY}% ${rowStyle.rowTextPaddingX}px ${rowStyle.rowTextPaddingY}%;`;
    });

    let rowImage = $derived.by(() => {
        let suffix = rowImageStyle.rowImgBorderRadiusIsPixels ? 'px' : '%';
        let styles: string[] = [];
        
        styles.push(`width: ${rowImageStyle.rowImageWidth}%; margin-top: ${rowImageStyle.rowImageMarginTop}%; margin-bottom: ${rowImageStyle.rowImageMarginBottom}%;`);
        if (rowImageStyle.rowImgObjectFillIsOn) {
            styles.push(`object-fit: ${rowImageStyle.rowImgObjectFillStyle};`);
            const imgHeight = rowImageStyle.rowImgObjectFillHeight;
            if (imgHeight) {
                styles.push(`height: ${imgHeight}px;`);
            }
        }
        styles.push(`border-radius: ${rowImageStyle.rowImgBorderRadiusTopLeft}${suffix} ${rowImageStyle.rowImgBorderRadiusTopRight}${suffix} ${rowImageStyle.rowImgBorderRadiusBottomRight}${suffix} ${rowImageStyle.rowImgBorderRadiusBottomLeft}${suffix};`);
        if (rowImageStyle.rowImgOverflowIsOn) {
            styles.push(`overflow: hidden;`);
        }
        if (rowImageStyle.rowImgBorderIsOn) {
            styles.push(`border: ${rowImageStyle.rowImgBorderWidth}px ${rowImageStyle.rowImgBorderStyle} ${hexToRgba(rowImageStyle.rowImgBorderColor)};`);
        }
        
        return styles.join(' ');
    });

    let rowButton = $derived.by(() => {
        const styles: string[] = [];
        const buttonTextSize = rowStyle.rowButtonTextSize ?? 100;
        const buttonRadii = [
            rowStyle.rowButtonBorderRadiusTopLeft ?? 0,
            rowStyle.rowButtonBorderRadiusTopRight ?? 0,
            rowStyle.rowButtonBorderRadiusBottomRight ?? 0,
            rowStyle.rowButtonBorderRadiusBottomLeft ?? 0
        ];

        styles.push(`padding-left: ${rowStyle.rowButtonYPadding ?? 0}px;`);
        styles.push(`padding-right: ${rowStyle.rowButtonYPadding ?? 0}px;`);
        styles.push(`padding-top: ${rowStyle.rowButtonXPadding ?? 0}px;`);
        styles.push(`padding-bottom: ${rowStyle.rowButtonXPadding ?? 0}px;`);
        if (buttonTextSize !== 100) {
            styles.push(`font-size: ${buttonTextSize}%;`);
        }
        if (rowStyle.rowButtonTextColorIsOn) {
            styles.push(`color: ${hexToRgba(rowStyle.rowButtonTextColor ?? '#FFFFFF')};`);
        }
        if (rowStyle.rowButtonBgColorIsOn) {
            styles.push(`background-color: ${hexToRgba(rowStyle.rowButtonBgColor ?? '#6200EE')};`);
        } else if (rowStyle.rowButtonBackgroundImage) {
            styles.push('background-color: transparent;');
        }
        if (rowStyle.rowButtonBackgroundImage) {
            let backgroundStyle = `background-image: url('${rowStyle.rowButtonBackgroundImage}'); background-position: center;`;
            if (rowStyle.rowButtonBackgroundRepeat) {
                backgroundStyle += ' background-repeat: repeat;';
            } else {
                backgroundStyle += ` background-repeat: no-repeat; ${rowStyle.rowButtonBackgroundFitIn ? 'background-size: 100% 100%;' : 'background-size: cover;'}`;
            }
            styles.push(backgroundStyle);
        }
        if (rowStyle.rowButtonBorderIsOn) {
            styles.push(`border: ${rowStyle.rowButtonBorderWidth ?? 1}px ${rowStyle.rowButtonBorderStyle ?? 'solid'} ${hexToRgba(rowStyle.rowButtonBorderColor ?? '#000000')};`);
        }
        if (buttonRadii.some((value) => value !== 0)) {
            const suffix = rowStyle.rowButtonBorderRadiusIsPixels ?? true ? 'px' : '%';
            styles.push(`border-radius: ${buttonRadii[0]}${suffix} ${buttonRadii[1]}${suffix} ${buttonRadii[2]}${suffix} ${buttonRadii[3]}${suffix};`);
        }

        return styles.join(' ');
    });

    $effect(() => {
        if (row.deselectChoices && !isEnabled) {
            for (let i = 0; i < row.objects.length; i++) {
                const choice = row.objects[i];

                if (choice.isActive) {
                    if (choice.isSelectableMultiple) {
                        if (choice.isMultipleUseVariable) {
                            const mul = choice.multipleUseVariable;
                            if (mul > 0) {
                                for (let j = 0; j < mul; j++) {
                                    selectedOneLess(choice, row, choiceRef.options);
                                }
                            } else if (mul < 0) {
                                for (let j = mul; j < 0; j++) {
                                    selectedOneMore(choice, row, choiceRef.options);
                                }
                            }
                        }
                    } else {
                        choiceRef.activateObject(choice, row);
                    }
                }
            }
        }
    });
    
    function changeRowId() {
        if (row.id === '') {
            row.id = rowId
        } else {
            if (row.id !== rowId) {
                row.id = checkDupId(row.id, rowMap);
                if (row.groups) {
                    for (let i = 0; i < row.groups.length; i++) {
                        let group = groupMap.get(row.groups[i]);
                        if (typeof group !== 'undefined') {
                            let elementIndex = group.rowElements.indexOf(rowId);
                            if (elementIndex !== -1) group.rowElements[elementIndex] = row.id;
                        }
                    }
                }
                if (row.rowDesignGroups) {
                    for (let i = 0; i < row.rowDesignGroups.length; i++) {
                        let dGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                        if (typeof dGroup !== 'undefined') {
                            let elementIndex = dGroup.elements.indexOf(rowId);
                            if (elementIndex !== -1) dGroup.elements[elementIndex] = row.id;
                        }
                    }
                }
                rowMap.set(row.id, row);
                rowMap.delete(rowId);
                rowId = row.id;
            }
        }
    }

    function createNewObject() {
        let id = generateObjectId(0, app.objectIdLength);
        let idx = row.objects.length;
        row.objects.push({
            index: idx,
            id: id,
            title: app.defaultChoiceTitle,
            text: app.defaultChoiceText,
            debugTitle: '',
            image: '',
            template: app.defaultChoiceTemplate,
            objectWidth: app.defaultChoiceWidth,
            isActive: false,
            multipleUseVariable: 0,
            initMultipleTimesMinus: 0,
            selectedThisManyTimesProp: 0,
            requireds: [],
            addons: [],
            scores: [],
            groups: [],
            objectDesignGroups: []
        });
        if (typeof row.groups !== 'undefined' && row.groups.length > 0) {
            for (let i = 0; i < row.groups.length; i++) {
                const group = groupMap.get(row.groups[i]);
                if (typeof group !== 'undefined') {
                    row.objects[idx].groups.push(group.id);
                    let elementIndex = group.elements.indexOf(id);
                    if (elementIndex === -1) group.elements.push(id);
                }
            }
        }
        choiceMap.set(id, {choice: row.objects[idx], row: row});
    }

    function createNewObjects(num: number) {
        for(let i = 0; i < num; i++) {
            createNewObject();
        }
    }

    function reqContext(e: MouseEvent) {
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
        menuVariables.export = () => exportData(row.requireds, 'req');
        menuVariables.parent = row;
        menuVariables.importType = 'req';
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function copyRequireds() {
        if (row.requireds.length > 0) {
            if (typeof app.tmpRequired === 'undefined') app.tmpRequired = [];
            app.tmpRequired.length = 0;
            for (let i = 0; i < row.requireds.length; i++) {
                const required = JSON.parse(JSON.stringify(row.requireds[i]));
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
                row.requireds.push(tmpRequired);
            }
        }
    }

    function objectWidthClass() {
        let objectWidth = resolveField(row, 'objectWidth', row.objectWidth);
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

    function buttonActivate() {
        const currentRowButtonState = activatedMap.get(row.id);
        const currentPressCount = currentRowButtonState?.buttonPresses ?? 0;

        if (row.buttonUsePressLimit) {
            const limit = row.buttonPressLimit ?? 0;
            if (limit <= 0 || currentPressCount >= limit) {
                return;
            }
        } else if (currentRowButtonState?.isRowButton && typeof currentRowButtonState.rndPoint === 'undefined' && typeof currentRowButtonState.pointNum === 'undefined') {
            activatedMap.delete(row.id);
        }

        if (row.btnPointAddon && row.buttonTypeRadio === 'sumaddon' && typeof row.pointTypeRandom !== 'undefined') {
            const rndMax = row.randomMax || 0;
            const rndMin = row.randomMin || 0;
            const rnd = Math.floor(Math.random() * (rndMax - rndMin) + rndMin);
            const tmpScores = new SvelteMap<string, number>();
            const point = pointTypeMap.get(row.pointTypeRandom);

            if (typeof point !== 'undefined') {
                if (point.belowZeroNotAllowed && point.startingSum + rnd < 0) {
                    return;
                }

                const actRow = activatedMap.get(row.id);
                let pNum = 0;

                point.startingSum += rnd;

                if (typeof actRow !== 'undefined' && actRow.pointNum) {
                    pNum = actRow.pointNum;
                }

                Array.from(activatedMap.entries()).forEach(([id, val]) => {
                    const cMap = choiceMap.get(id);
                    if (typeof cMap !== 'undefined') {
                        const aRow = cMap.row;
                        const aChoice = cMap.choice;
                        if (!checkRequirements(aChoice.requireds)) {
                            if (aChoice.forcedActivated) {
                                delete aChoice.forcedActivated;
                                if (!aChoice.isAllowDeselect) tmpActivatedMap.set(aChoice.id, {multiple: val.multiple});
                            }
                            if (val.multiple === 0) {
                                if (aChoice.isActive) {
                                    const newOptions = {...blankOptions};
                                    newOptions.isOverDlg = true;
                                    newOptions.isOverImg = true;
                                    deselectObject(aChoice, aRow, newOptions);
                                }
                            } else if (val.multiple > 0) {
                                for (let i = 0; i < val.multiple; i++) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...blankOptions};
                                        newOptions.isOverDlg = true;
                                        newOptions.isOverImg = true;
                                        selectedOneLess(aChoice, aRow, newOptions);
                                    }
                                }
                            }
                        }
                    }
                });

                activatedMap.set(row.id, {multiple: 0, isRowButton: true, rndPoint: row.pointTypeRandom, pointNum: pNum + rnd, buttonPresses: row.buttonUsePressLimit ? currentPressCount + 1 : currentRowButtonState?.buttonPresses});
                tmpScores.set(point.id, rnd);

                selectUpdateScore(null, tmpScores, 0, undefined, undefined, blankOptions);
                activateTempChoices(blankOptions);
            }
            return;
        }

        if (row.buttonTypeRadio === 'batchmods') {
            const tmpScores = new SvelteMap<string, number>();
            const appliedGroups = applyBatchModificationList(
                row.buttonBatchModificationIds,
                row.buttonBatchModificationsRandomIsOn,
                row.buttonBatchModificationsRandomCount,
                tmpScores
            );

            if (appliedGroups > 0) {
                if (row.buttonUsePressLimit) {
                    activatedMap.set(row.id, {multiple: 0, isRowButton: true, buttonPresses: currentPressCount + 1});
                }
                if (tmpScores.size > 0) {
                    selectUpdateScore(null, tmpScores, 0, undefined, undefined, blankOptions);
                }
                activateTempChoices(blankOptions);
            }
            return;
        }

        let didActivate = false;
        if (row.buttonRandom) {
            const selectedIndexes: number[] = [];
            const validChoices = row.objects.filter(choice => checkRequirements(choice.requireds) && (!choice.isNotSelectable || row.allowActivateUnselectable));

            if (row.isWeightedRandom) {
                let totalWeight = 0;

                for (let i = 0; i < validChoices.length; i++) {
                    const vChoice = validChoices[i];
                    const weight = vChoice.randomWeight || 100;

                    totalWeight += weight;
                }

                if (typeof row.buttonRandomNumber !== 'undefined') {
                    for (let i = 0; i < row.buttonRandomNumber; i++) {
                        const rnd = Math.floor(Math.random() * totalWeight);
                        let runningTotal = 0;

                        for (let j = 0; j < validChoices.length; j++) {
                            const vChoice = validChoices[j];
                            const weight = vChoice.randomWeight || 100;

                            runningTotal += weight;

                            if (rnd < runningTotal) {
                                if (vChoice.isSelectableMultiple && vChoice.isMultipleUseVariable && vChoice.numMultipleTimesPluss) {
                                    if (vChoice.numMultipleTimesPluss > vChoice.multipleUseVariable) {
                                        selectedOneMore(vChoice, row, choiceRef.options);
                                    } else {
                                        selectedOneLess(vChoice, row, choiceRef.options);
                                    }
                                } else {
                                    choiceRef.activateObject(vChoice, row);
                                }
                                didActivate = true;
                                break;
                            }
                        }
                    }
                }
            } else {
                if (typeof row.buttonRandomNumber !== 'undefined') {
                    for (let i = 0; i < row.buttonRandomNumber; i++) {
                        let retries = 0;
                        let maxRetries = 100;
                        let choice;
                        let index;

                        do {
                            index = Math.floor(Math.random() * validChoices.length);
                            choice = validChoices[index];
                            retries++;
                        } while (
                            (row.onlyUnselectedChoices && (selectedIndexes.indexOf(index) !== -1 || activatedMap.has(choice.id))) &&
                            retries < maxRetries
                        );

                        if (choice && selectedIndexes.indexOf(index) === -1) {
                            selectedIndexes.push(index);

                            if (choice.isSelectableMultiple && choice.isMultipleUseVariable && choice.numMultipleTimesPluss) {
                                if (choice.numMultipleTimesPluss > choice.multipleUseVariable) {
                                    selectedOneMore(choice, row, choiceRef.options);
                                } else {
                                    selectedOneLess(choice, row, choiceRef.options);
                                }
                            } else {
                                choiceRef.activateObject(choice, row);
                            }
                            didActivate = true;
                        }
                    }
                }
            }
        } else if (typeof row.buttonId !== 'undefined') {
            const variable = variableMap.get(row.buttonId);

            if (typeof variable !== 'undefined') {
                if (activatedMap.has(variable.id)) {
                    if (row.buttonType) {
                        variable.isTrue = false;
                        activatedMap.delete(variable.id);
                        didActivate = true;
                    }
                } else {
                    variable.isTrue = true;
                    activatedMap.set(variable.id, {multiple: 0, isVariable: true});
                    didActivate = true;
                }
            }
        }

        if (didActivate && row.buttonUsePressLimit) {
            activatedMap.set(row.id, {multiple: 0, isRowButton: true, buttonPresses: currentPressCount + 1});
        }
    }

    function copyTooltip(e: Event) {
        navigator.clipboard.writeText(row.imageSourceTooltip!).then(() => {
            snackbarVariables.labelText = 'Tooltip copied to clipboard.';
            snackbarVariables.isOpen = true;
        }).catch(() => {
            console.log(row.imageSourceTooltip);
            snackbarVariables.labelText = 'Tooltip text logged to developer console.';
            snackbarVariables.isOpen = true;
        });
    }
</script>

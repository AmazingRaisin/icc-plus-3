<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateTextIsOn ?? false, (e) => data.privateTextIsOn = e} onchange={() => {
                    if (data.privateTextIsOn) {
                        let temp = JSON.parse(JSON.stringify(textStyling));
                        Object.keys(textStyling).forEach(key => {
                            if (app.styling.hasOwnProperty(key)) {
                                let val = app.styling[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        styling = data.styling!;
                    } else {
                        Object.keys(textStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Text</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Text</span>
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
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Row Title</div>
                            <VarField
                                bind:value={() => styling.customRowTitle ?? false, (v) => styling.customRowTitle = v}
                                bind:expression={() => owner.varExpressions?.customRowTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customRowTitle = v; else delete owner.varExpressions.customRowTitle; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customRowTitle}
                                <Textfield class="mb-4" bind:value={() => styling.rowTitle ?? '', (e) => styling.rowTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.rowTitle}
                                    bind:expression={() => owner.varExpressions?.rowTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitle = v; else delete owner.varExpressions.rowTitle; }}
                                    type="select"
                                    label="Row Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.rowTitleTextSize ?? 0, (v) => styling.rowTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.rowTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleTextSize = v; else delete owner.varExpressions.rowTitleTextSize; }}
                                type="number"
                                label="Row Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.rowTitleAlign}
                                bind:expression={() => owner.varExpressions?.rowTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleAlign = v; else delete owner.varExpressions.rowTitleAlign; }}
                                type="select"
                                label="Row Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.rowTitleColor ?? '#000000', (e) => styling.rowTitleColor = e} bind:expression={() => owner.varExpressions?.rowTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleColor = v; else delete owner.varExpressions.rowTitleColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Row Text</div>
                            <VarField
                                bind:value={() => styling.customRowText ?? false, (v) => styling.customRowText = v}
                                bind:expression={() => owner.varExpressions?.customRowText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customRowText = v; else delete owner.varExpressions.customRowText; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customRowText}
                                <Textfield class="mb-4" bind:value={() => styling.rowText ?? '', (e) => styling.rowText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.rowText}
                                    bind:expression={() => owner.varExpressions?.rowText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowText = v; else delete owner.varExpressions.rowText; }}
                                    type="select"
                                    label="Row Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.rowTextTextSize ?? 0, (v) => styling.rowTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.rowTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextTextSize = v; else delete owner.varExpressions.rowTextTextSize; }}
                                type="number"
                                label="Row Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.rowTextAlign}
                                bind:expression={() => owner.varExpressions?.rowTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextAlign = v; else delete owner.varExpressions.rowTextAlign; }}
                                type="select"
                                label="Row Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.rowTextColor ?? '#000000', (e) => styling.rowTextColor = e} bind:expression={() => owner.varExpressions?.rowTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextColor = v; else delete owner.varExpressions.rowTextColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Choice Title</div>
                            <VarField
                                bind:value={() => styling.customObjectTitle ?? false, (v) => styling.customObjectTitle = v}
                                bind:expression={() => owner.varExpressions?.customObjectTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customObjectTitle = v; else delete owner.varExpressions.customObjectTitle; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customObjectTitle}
                                <Textfield class="mb-4" bind:value={() => styling.objectTitle ?? '', (e) => styling.objectTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.objectTitle}
                                    bind:expression={() => owner.varExpressions?.objectTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitle = v; else delete owner.varExpressions.objectTitle; }}
                                    type="select"
                                    label="Choice Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.objectTitleTextSize ?? 0, (v) => styling.objectTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.objectTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleTextSize = v; else delete owner.varExpressions.objectTitleTextSize; }}
                                type="number"
                                label="Choice Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.objectTitleAlign}
                                bind:expression={() => owner.varExpressions?.objectTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleAlign = v; else delete owner.varExpressions.objectTitleAlign; }}
                                type="select"
                                label="Choice Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.objectTitleColor ?? '#000000', (e) => styling.objectTitleColor = e} bind:expression={() => owner.varExpressions?.objectTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleColor = v; else delete owner.varExpressions.objectTitleColor; }} />
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Choice Text</div>
                            <VarField
                                bind:value={() => styling.customObjectText ?? false, (v) => styling.customObjectText = v}
                                bind:expression={() => owner.varExpressions?.customObjectText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customObjectText = v; else delete owner.varExpressions.customObjectText; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customObjectText}
                                <Textfield class="mb-4" bind:value={() => styling.objectText ?? '', (e) => styling.objectText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.objectText}
                                    bind:expression={() => owner.varExpressions?.objectText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectText = v; else delete owner.varExpressions.objectText; }}
                                    type="select"
                                    label="Choice Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.objectTextTextSize ?? 0, (v) => styling.objectTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.objectTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextTextSize = v; else delete owner.varExpressions.objectTextTextSize; }}
                                type="number"
                                label="Choice Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.objectTextAlign}
                                bind:expression={() => owner.varExpressions?.objectTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextAlign = v; else delete owner.varExpressions.objectTextAlign; }}
                                type="select"
                                label="Choice Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.objectTextColor ?? '#000000', (e) => styling.objectTextColor = e} bind:expression={() => owner.varExpressions?.objectTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextColor = v; else delete owner.varExpressions.objectTextColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Addon Title</div>
                            <VarField
                                bind:value={() => styling.customAddonTitle ?? false, (v) => styling.customAddonTitle = v}
                                bind:expression={() => owner.varExpressions?.customAddonTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customAddonTitle = v; else delete owner.varExpressions.customAddonTitle; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customAddonTitle}
                                <Textfield class="mb-4" bind:value={() => styling.addonTitle ?? '', (e) => styling.addonTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.addonTitle}
                                    bind:expression={() => owner.varExpressions?.addonTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitle = v; else delete owner.varExpressions.addonTitle; }}
                                    type="select"
                                    label="Addon Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.addonTitleTextSize ?? 0, (v) => styling.addonTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.addonTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleTextSize = v; else delete owner.varExpressions.addonTitleTextSize; }}
                                type="number"
                                label="Addon Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.addonTitleAlign}
                                bind:expression={() => owner.varExpressions?.addonTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleAlign = v; else delete owner.varExpressions.addonTitleAlign; }}
                                type="select"
                                label="Addon Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.addonTitleColor ?? '#000000', (e) => styling.addonTitleColor = e} bind:expression={() => owner.varExpressions?.addonTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleColor = v; else delete owner.varExpressions.addonTitleColor; }} />
                            </div>
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Addon Text</div>
                            <VarField
                                bind:value={() => styling.customAddonText ?? false, (v) => styling.customAddonText = v}
                                bind:expression={() => owner.varExpressions?.customAddonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customAddonText = v; else delete owner.varExpressions.customAddonText; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customAddonText}
                                <Textfield class="mb-4" bind:value={() => styling.addonText ?? '', (e) => styling.addonText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.addonText}
                                    bind:expression={() => owner.varExpressions?.addonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonText = v; else delete owner.varExpressions.addonText; }}
                                    type="select"
                                    label="Addon Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.addonTextTextSize ?? 0, (v) => styling.addonTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.addonTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextTextSize = v; else delete owner.varExpressions.addonTextTextSize; }}
                                type="number"
                                label="Addon Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.addonTextAlign}
                                bind:expression={() => owner.varExpressions?.addonTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextAlign = v; else delete owner.varExpressions.addonTextAlign; }}
                                type="select"
                                label="Addon Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.addonTextColor ?? '#000000', (e) => styling.addonTextColor = e} bind:expression={() => owner.varExpressions?.addonTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextColor = v; else delete owner.varExpressions.addonTextColor; }} />
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 gy-2">
                            <div class="col-12 px-3">Score and Requirement Text</div>
                            <VarField
                                bind:value={() => styling.customScoreText ?? false, (v) => styling.customScoreText = v}
                                bind:expression={() => owner.varExpressions?.customScoreText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customScoreText = v; else delete owner.varExpressions.customScoreText; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customScoreText}
                                <Textfield class="mb-4" bind:value={() => styling.scoreText ?? '', (e) => styling.scoreText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.scoreText}
                                    bind:expression={() => owner.varExpressions?.scoreText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreText = v; else delete owner.varExpressions.scoreText; }}
                                    type="select"
                                    label="Score Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.scoreTextSize ?? 0, (v) => styling.scoreTextSize = v}
                                bind:expression={() => owner.varExpressions?.scoreTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextSize = v; else delete owner.varExpressions.scoreTextSize; }}
                                type="number"
                                label="Score Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.scoreTextAlign}
                                bind:expression={() => owner.varExpressions?.scoreTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextAlign = v; else delete owner.varExpressions.scoreTextAlign; }}
                                type="select"
                                label="Score Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.scoreTextColor ?? '#000000', (e) => styling.scoreTextColor = e} bind:expression={() => owner.varExpressions?.scoreTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextColor = v; else delete owner.varExpressions.scoreTextColor; }} />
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
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, textFonts, textStyling } from '$lib/store/store.svelte';
    import type { Choice, Row, Styling, textStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    let owner: any = data ?? app;
    const textAlignments = ['center', 'left', 'right', 'justify'];
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || textStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateTextIsOn);
</script>
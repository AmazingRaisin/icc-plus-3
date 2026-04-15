<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateMultiChoiceIsOn ?? false, (e) => data.privateMultiChoiceIsOn = e} onchange={() => {
                    if (data.privateMultiChoiceIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateMultiChoiceIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateMultiChoiceIsOn');
                        let temp = JSON.parse(JSON.stringify(multiChoiceStyling));
                        Object.keys(multiChoiceStyling).forEach(key => {
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                let val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!(data as any).varExpressions) (data as any).varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (inheritedExprOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedExprOwner.varExpressions, key)) {
                                (data as any).varExpressions[key] = inheritedExprOwner.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        (data as any).varExpressions = { ...(data as any).varExpressions };
                        styling = data.styling!;
                    } else {
                        Object.keys(multiChoiceStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Multi Choice</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Multi Choice</span>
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
                        <div class="col-12 px-3 text-center">Tier number</div>
                        <div class="col-sm-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.customMultiTextFont ?? false, (v) => styling.customMultiTextFont = v}
                                bind:expression={() => owner.varExpressions?.customMultiTextFont ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customMultiTextFont = v; else delete owner.varExpressions.customMultiTextFont; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customMultiTextFont')}
                                <Textfield class="mb-4" bind:value={() => styling.multiChoiceTextFont ?? '', (e) => styling.multiChoiceTextFont = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.multiChoiceTextFont}
                                    bind:expression={() => owner.varExpressions?.multiChoiceTextFont ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextFont = v; else delete owner.varExpressions.multiChoiceTextFont; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Multi Choice Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                        </div>
                        <div class="col-sm-6 col-12 gy-2 d-column justify-end">
                            <VarField
                                bind:value={() => styling.multiChoiceTextSize ?? 0, (v) => styling.multiChoiceTextSize = v}
                                bind:expression={() => owner.varExpressions?.multiChoiceTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextSize = v; else delete owner.varExpressions.multiChoiceTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Multi Choice Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={() => styling.multiChoiceTextDynamicSizeIsOn ?? false, (v) => styling.multiChoiceTextDynamicSizeIsOn = v}
                                bind:expression={() => owner.varExpressions?.multiChoiceTextDynamicSizeIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextDynamicSizeIsOn = v; else delete owner.varExpressions.multiChoiceTextDynamicSizeIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Dynamic Text Sizing"
                            />
                            {#if showExprSubOptions('multiChoiceTextDynamicSizeIsOn')}
                                <VarField
                                    bind:value={() => styling.multiChoiceTextDynamicMinScale ?? 0.6, (v) => styling.multiChoiceTextDynamicMinScale = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceTextDynamicMinScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextDynamicMinScale = v; else delete owner.varExpressions.multiChoiceTextDynamicMinScale; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Min Scale"
                                    placeholder="0.6"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceTextDynamicMaxScale ?? 1.5, (v) => styling.multiChoiceTextDynamicMaxScale = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceTextDynamicMaxScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextDynamicMaxScale = v; else delete owner.varExpressions.multiChoiceTextDynamicMaxScale; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Max Scale"
                                    placeholder="1.5"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceTextDynamicScaleFactor ?? 1, (v) => styling.multiChoiceTextDynamicScaleFactor = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceTextDynamicScaleFactor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextDynamicScaleFactor = v; else delete owner.varExpressions.multiChoiceTextDynamicScaleFactor; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Scale Factor"
                                    placeholder="1"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceTextDynamicReverseIsOn ?? false, (v) => styling.multiChoiceTextDynamicReverseIsOn = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceTextDynamicReverseIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceTextDynamicReverseIsOn = v; else delete owner.varExpressions.multiChoiceTextDynamicReverseIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="checkbox"
                                    label="Reverse Scaling"
                                />
                            {/if}
                        </div>
                        <div class="col-12 px-3 text-center">Counter</div>
                        <div class="col-sm-6 col-12 gy-2">
                            <VarField
                                bind:value={styling.multiChoiceCounterPosition}
                                bind:expression={() => owner.varExpressions?.multiChoiceCounterPosition ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterPosition = v; else delete owner.varExpressions.multiChoiceCounterPosition; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Counter Position"
                                options={counterPositions.map(p => ({ value: p.value, label: p.text }))}
                            />
                        </div>
                        <div class="col-sm-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.multiChoiceCounterSize ?? 0, (v) => styling.multiChoiceCounterSize = v}
                                bind:expression={() => owner.varExpressions?.multiChoiceCounterSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterSize = v; else delete owner.varExpressions.multiChoiceCounterSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Counter Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={() => styling.multiChoiceCounterDynamicSizeIsOn ?? false, (v) => styling.multiChoiceCounterDynamicSizeIsOn = v}
                                bind:expression={() => owner.varExpressions?.multiChoiceCounterDynamicSizeIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterDynamicSizeIsOn = v; else delete owner.varExpressions.multiChoiceCounterDynamicSizeIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Dynamic Text Sizing"
                            />
                            {#if showExprSubOptions('multiChoiceCounterDynamicSizeIsOn')}
                                <VarField
                                    bind:value={() => styling.multiChoiceCounterDynamicMinScale ?? 0.6, (v) => styling.multiChoiceCounterDynamicMinScale = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceCounterDynamicMinScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterDynamicMinScale = v; else delete owner.varExpressions.multiChoiceCounterDynamicMinScale; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Min Scale"
                                    placeholder="0.6"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceCounterDynamicMaxScale ?? 1.5, (v) => styling.multiChoiceCounterDynamicMaxScale = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceCounterDynamicMaxScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterDynamicMaxScale = v; else delete owner.varExpressions.multiChoiceCounterDynamicMaxScale; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Max Scale"
                                    placeholder="1.5"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceCounterDynamicScaleFactor ?? 1, (v) => styling.multiChoiceCounterDynamicScaleFactor = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceCounterDynamicScaleFactor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterDynamicScaleFactor = v; else delete owner.varExpressions.multiChoiceCounterDynamicScaleFactor; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="number"
                                    label="Dynamic Scale Factor"
                                    placeholder="1"
                                />
                                <VarField
                                    bind:value={() => styling.multiChoiceCounterDynamicReverseIsOn ?? false, (v) => styling.multiChoiceCounterDynamicReverseIsOn = v}
                                    bind:expression={() => owner.varExpressions?.multiChoiceCounterDynamicReverseIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.multiChoiceCounterDynamicReverseIsOn = v; else delete owner.varExpressions.multiChoiceCounterDynamicReverseIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="checkbox"
                                    label="Reverse Scaling"
                                />
                            {/if}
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
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, textFonts, multiChoiceStyling } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, multiChoiceStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    let owner: any = data ?? app;
    const counterPositions = [{
        text: "Bottom of Choice Title",
        value: 0
    }, {
        text: "Bottom of Choice Scores",
        value: 1
    }, {
        text: "Bottom of Choice Requirements",
        value: 2
    }, {
        text: "Bottom of Choice Text",
        value: 3
    }, {
        text: "Bottom of Choice Addons",
        value: 4
    }];
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || multiChoiceStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateMultiChoiceIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, field));
    }
</script>

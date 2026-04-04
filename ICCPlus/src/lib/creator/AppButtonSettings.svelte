<Dialog
    bind:open
    surface$style="width: 600px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title tabindex={0} autofocus>
        Row Button Settings
    </Title>
    <Content class="p-0">
        <Card class="no-shadow">
            <CardContent>
                <div class="container-fluid">
                    <div class="row text-center">
                        <div class="col-12 pb-4">
                            <Textfield class="mb-4" bind:value={row.buttonText} label="Button Text" variant="filled" />
                            <FormField class="w-100 pb-3">
                                <Switch bind:checked={() => row.buttonUsePressLimit ?? false, (e) => row.buttonUsePressLimit = e} onSMUISwitchChange={() => {
                                    if (row.buttonUsePressLimit) {
                                        row.buttonPressLimit = row.buttonPressLimit ?? 1;
                                    } else {
                                        delete row.buttonUsePressLimit;
                                        delete row.buttonPressLimit;
                                        const existing = activatedMap.get(row.id);
                                        if (existing?.isRowButton) {
                                            const next = { ...existing } as any;
                                            delete next.buttonPresses;
                                            activatedMap.set(row.id, next);
                                        }
                                    }
                                }} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Limit Number of Button Presses
                                {/snippet}
                            </FormField>
                            {#if row.buttonUsePressLimit}
                                <Textfield bind:value={() => row.buttonPressLimit ?? 1, (e) => row.buttonPressLimit = e} label="Maximum Button Presses" type="number" variant="filled" class="mb-4" />
                            {/if}
                            {#each options as option}
                                <FormField class="w-100">
                                    <Radio bind:group={row.buttonTypeRadio} value={option.value} />
                                    {#snippet label()}
                                        {option.name}
                                    {/snippet}
                                </FormField>
                            {/each}
                        </div>
                        <div class="col-12">
                            {#if row.buttonTypeRadio === 'batchmods'}
                                <div class="col-12 pb-4">
                                    <CustomChipInput acValue={row.buttonBatchModificationIds ?? []} acOptions={batchModificationIds} inputLabel="Batch Modification IDs" selectProp={row} />
                                </div>
                                {#if row.buttonBatchModificationIds && row.buttonBatchModificationIds.length > 0}
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.buttonBatchModificationsRandomIsOn ?? false, (e) => row.buttonBatchModificationsRandomIsOn = e} onSMUISwitchChange={() => {
                                            if (row.buttonBatchModificationsRandomIsOn) {
                                                row.buttonBatchModificationsRandomCount = row.buttonBatchModificationsRandomCount ?? 1;
                                            } else {
                                                delete row.buttonBatchModificationsRandomIsOn;
                                                delete row.buttonBatchModificationsRandomCount;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Random Selection
                                        {/snippet}
                                    </FormField>
                                    {#if row.buttonBatchModificationsRandomIsOn}
                                        <Textfield bind:value={() => row.buttonBatchModificationsRandomCount ?? 1, (e) => row.buttonBatchModificationsRandomCount = e} label="Number of Random Batch Modifications" type="number" variant="filled" />
                                    {/if}
                                {/if}
                            {:else if row.buttonTypeRadio === 'choiceselect'}
                                <div class="col-12 pb-4">
                                    {#if !row.buttonRandom}
                                        <Autocomplete
                                            options={getVariables(row)}
                                            bind:value={row.buttonId}
                                            label="Variable"
                                            toggle={true}
                                            showMenuWithNoInput={true}
                                            textfield$variant="filled"
                                            class="w-100"
                                        />
                                    {:else if !row.isWeightedRandom}
                                        <Textfield bind:value={row.buttonRandomNumber} label="Number of random choices that will be selected" type="number" variant="filled" />
                                    {/if}
                                </div>
                                <FormField class="w-100 pb-3">
                                    <Switch bind:checked={() => row.buttonRandom ?? false, (e) => row.buttonRandom = e} onSMUISwitchChange={() => {
                                        if (row.buttonRandom) {
                                            row.buttonRandomNumber = 1;
                                            row.isWeightedRandom = false;
                                            delete row.buttonId;
                                        } else {
                                            delete row.buttonRandom;
                                            delete row.buttonRandomNumber;
                                            delete row.isWeightedRandom
                                            delete row.onlyUnselectedChoices;
                                            delete row.onlyIfNoChoices;
                                            delete row.allowActivateUnselectable;
                                        }
                                    }} color="secondary" class="switch-scale" />
                                    {#snippet label()}
                                        Variable or Random?
                                    {/snippet}
                                </FormField>
                                {#if row.buttonRandom}
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.isWeightedRandom ?? false, (e) => row.isWeightedRandom = e} onSMUISwitchChange={() => {
                                            if (row.isWeightedRandom) {
                                                delete row.buttonRandomNumber;
                                            } else {
                                                row.buttonRandomNumber = 1;
                                                delete row.isWeightedRandom;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Uniform or Weighted?
                                        {/snippet}
                                    </FormField>
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.onlyUnselectedChoices ?? false, (e) => row.onlyUnselectedChoices = e} onSMUISwitchChange={() => {
                                            if (!row.onlyUnselectedChoices) {
                                                delete row.onlyUnselectedChoices;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Only Unselected Choices?
                                        {/snippet}
                                    </FormField>
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.allowActivateUnselectable ?? false, (e) => row.allowActivateUnselectable = e} onSMUISwitchChange={() => {
                                            if (!row.allowActivateUnselectable) {
                                                delete row.allowActivateUnselectable;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Can Activate Unselectable Choices?
                                        {/snippet}
                                    </FormField>
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.onlyIfNoChoices ?? false, (e) => row.onlyIfNoChoices = e} onSMUISwitchChange={() => {
                                            if (!row.onlyIfNoChoices) {
                                                delete row.onlyIfNoChoices;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Button can only be pressed if no choices is selected?
                                        {/snippet}
                                    </FormField>
                                {:else}
                                    <FormField class="w-100 pb-3">
                                        <Switch bind:checked={() => row.buttonType ?? false, (e) => row.buttonType = e} onSMUISwitchChange={() => {
                                            if (!row.buttonType) {
                                                delete row.buttonType;
                                            }
                                        }} color="secondary" class="switch-scale" />
                                        {#snippet label()}
                                            Toggleable?
                                        {/snippet}
                                    </FormField>
                                {/if}
                            {/if}
                            <div class="col-12 pt-4">
                                <VarField
                                    bind:value={() => row.buttonComplementaryIsOn ?? false, (v) => row.buttonComplementaryIsOn = v}
                                    bind:expression={() => row.varExpressions?.buttonComplementaryIsOn ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.buttonComplementaryIsOn = v; else delete row.varExpressions.buttonComplementaryIsOn; }}
                                    type="checkbox"
                                    label="Complementary Button"
                                />
                            </div>
                            {#if showExprSubOptions(row, 'buttonComplementaryIsOn')}
                                <div class="col-12 pt-3">
                                    <VarField
                                        bind:value={() => row.buttonComplementaryText ?? '', (v) => row.buttonComplementaryText = v}
                                        bind:expression={() => row.varExpressions?.buttonComplementaryText ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.buttonComplementaryText = v; else delete row.varExpressions.buttonComplementaryText; }}
                                        type="text"
                                        label="Complementary Button Text"
                                    />
                                </div>
                                <div class="col-12 pt-3">
                                    <VarField
                                        bind:value={() => row.buttonComplementaryScrollRowId ?? '', (v) => row.buttonComplementaryScrollRowId = v}
                                        bind:expression={() => row.varExpressions?.buttonComplementaryScrollRowId ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.buttonComplementaryScrollRowId = v; else delete row.varExpressions.buttonComplementaryScrollRowId; }}
                                        type="text"
                                        label="Complementary Button Scroll To Row ID"
                                    />
                                </div>
                            {/if}
                            <div class="col-12 pt-3">
                                <VarField
                                    bind:value={() => row.buttonVisibleTop ?? false, (v) => row.buttonVisibleTop = v}
                                    bind:expression={() => row.varExpressions?.buttonVisibleTop ?? '', (v) => { if (!row.varExpressions) row.varExpressions = {}; if (v) row.varExpressions.buttonVisibleTop = v; else delete row.varExpressions.buttonVisibleTop; }}
                                    type="checkbox"
                                    label="Visible Top Button"
                                />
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
    import Autocomplete from '$lib/custom/autocomplete';
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import Radio from '@smui/radio';
    import Switch from '@smui/switch';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { activatedMap, getBatchVariableModificationIds, getVariables } from '$lib/store/store.svelte';
    import type { Row } from '$lib/store/types';

    let { open, onclose, row }: { open: boolean; onclose: () => void; row: Row } = $props();
    let batchModificationIds = $derived(getBatchVariableModificationIds(row));

    $effect(() => {
        if (row.buttonTypeRadio === 'batchmods' && !row.buttonBatchModificationIds) {
            row.buttonBatchModificationIds = [];
        }
    });

    $effect(() => {
        if (row.buttonComplementaryIsOn && typeof row.buttonComplementaryText === 'undefined') {
            row.buttonComplementaryText = row.buttonText ?? 'Click';
        }
    });

    function showExprSubOptions(entity: any, field: string) {
        return !!entity?.varExpressions?.[field] || !!entity?.[field];
    }

    let options = [{
        name: 'Batch Modifications',
        value: 'batchmods'
    }, {
        name: 'Other',
        value: 'choiceselect'
    }];
</script>

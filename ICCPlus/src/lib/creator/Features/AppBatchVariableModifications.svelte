<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    {#if showAll}
        <Title class="dialog-title" tabindex={0} autofocus>
            Batch Variable Modifications
        </Title>
    {:else}
        <div class="d-row align-items-center justify-end">
            <Title class="dialog-title pe-4" tabindex={0} autofocus>
                Batch Variable Modifications
            </Title>
            <Wrapper text="Swap Slots">
                <IconButton class="mdi mdi-swap-horizontal-bold" onclickcapture={swapCategory} disabled={curCat === category.idx}/>
            </Wrapper>
            <Select bind:value={curCat} label="Category" alwaysFloat={true}>
                {#each slots as slot, i (i)}
                    <Option value={i}>{i + 1}. {slot.name}</Option>
                {/each}
            </Select>
        </div>
    {/if}
    <Content class="p-0">
        <Card class="no-shadow">
            <CardContent>
                <div class="batch-groups">
                    <button class="batch-groups__add" onclick={addGroup} type="button" aria-label="Add batch variable modification group" title="Add Batch Variable Modification Group">
                        <span class="mdi mdi-plus"></span>
                    </button>
                    {#if visibleGroups.length === 0}
                        <div class="batch-groups__empty">No batch groups yet.</div>
                    {/if}
                    {#each visibleGroups as group}
                        <Card class="batch-group-card">
                            <CardContent>
                                <div class="batch-group-card__header">
                                    <Textfield bind:value={group.id} label="Batch ID" variant="filled" class="batch-group-card__id" onchange={() => normalizeGroupId(group)} />
                                    <Button onclickcapture={() => removeGroup(group)} variant="raised">
                                        <Label>Delete Group</Label>
                                    </Button>
                                </div>
                                <div class="batch-group-card__category">
                                    <CustomAutocomplete
                                        options={bCats}
                                        getOptionLabel={getCategoryLabel}
                                        bindObj={group}
                                        bindVal="category"
                                        label="Category"
                                        toggle={true}
                                        showMenuWithNoInput={true}
                                        textfield$variant="filled"
                                        innerClass="w-100 p-0"
                                    />
                                </div>
                                <BatchVariableModificationEditor bind:modifications={group.modifications} />
                            </CardContent>
                        </Card>
                    {/each}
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
    import CustomAutocomplete from '$lib/store/CustomAutocomplete.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import IconButton from '@smui/icon-button';
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import BatchVariableModificationEditor from './BatchVariableModificationEditor.svelte';
    import { app, categoryMap, checkDupId } from '$lib/store/store.svelte';
    import type { BatchVariableModificationGroup, Category } from '$lib/store/types';

    let {
        open,
        onclose,
        category = {idx: -1, name: '', type: 'batchVarMod'},
        showAll = true,
        slots = []
    }: {
        open: boolean;
        onclose: () => void;
        category?: Category;
        showAll?: boolean;
        slots?: any[];
    } = $props();

    let cIdx = $state(category.idx);
    let curCat = $state(category.idx);
    let visibleGroups = $derived(showAll
        ? app.batchVariableModifications ?? []
        : (app.batchVariableModifications ?? []).filter((group) => group.category === cIdx)
    );
    let bCats = $derived(app.categories.filter((item) => item.type === category.type).map((item) => item.idx));

    function addGroup() {
        if (!app.batchVariableModifications) {
            app.batchVariableModifications = [];
        }
        const nextGroup: BatchVariableModificationGroup = {
            id: checkDupId(`batch_${app.batchVariableModifications.length + 1}`, new Set(app.batchVariableModifications.map((group) => group.id))),
            modifications: [],
            category: showAll ? -1 : cIdx
        };
        app.batchVariableModifications = [...app.batchVariableModifications, nextGroup];
    }

    function removeGroup(group: BatchVariableModificationGroup) {
        if (!app.batchVariableModifications) return;
        app.batchVariableModifications = app.batchVariableModifications.filter((item) => item !== group);
    }

    function normalizeGroupId(group: BatchVariableModificationGroup) {
        if (!app.batchVariableModifications) return;
        const trimmed = (group.id || '').trim() || 'batch_group';
        const ids = new Set(
            app.batchVariableModifications
                .filter((item) => item !== group)
                .map((item) => item.id)
        );
        group.id = checkDupId(trimmed, ids);
    }

    function getCategoryLabel(idx: number) {
        const cat = categoryMap.get(`${category.type}_${idx}`);
        if (typeof cat !== 'undefined') {
            return `${cat.idx + 1}. ${cat.name}`;
        }
        return '';
    }

    function swapCategory() {
        const cat = categoryMap.get(`${category.type}_${curCat}`);
        const catGroups = app.batchVariableModifications?.filter((group) => group.category === cIdx) ?? [];

        if (typeof cat !== 'undefined') {
            const oldGroups = app.batchVariableModifications?.filter((group) => group.category === curCat) ?? [];

            for (let i = 0; i < catGroups.length; i++) {
                catGroups[i].category = curCat;
            }
            for (let i = 0; i < oldGroups.length; i++) {
                oldGroups[i].category = cIdx;
            }
            category.idx = curCat;
            cat.idx = cIdx;

            categoryMap.set(`${category.type}_${cIdx}`, cat);
            categoryMap.set(`${category.type}_${curCat}`, category);
        } else {
            const oldIdx = category.idx;

            for (let i = 0; i < catGroups.length; i++) {
                catGroups[i].category = curCat;
            }
            category.idx = curCat;
            slots[curCat].name = category.name;
            slots[curCat].stored = true;
            slots[oldIdx].name = '';
            slots[oldIdx].stored = false;
            categoryMap.set(`${category.type}_${curCat}`, category);
            categoryMap.delete(`${category.type}_${cIdx}`);
        }
        cIdx = curCat;
    }
</script>

<style>
    .batch-groups {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    .batch-groups__add {
        width: 40px;
        height: 40px;
        border: none;
        border-radius: 999px;
        background: var(--mdc-theme-primary, #6200ee);
        color: #fff;
        font-size: 22px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .batch-groups__empty {
        font-size: 13px;
        color: rgba(0, 0, 0, 0.6);
    }
    .batch-group-card {
        width: 100%;
    }
    .batch-group-card__header {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        margin-bottom: 12px;
        flex-wrap: wrap;
    }
    .batch-group-card__category {
        margin-bottom: 12px;
    }
    .batch-group-card__id {
        flex: 1 1 260px;
    }
</style>

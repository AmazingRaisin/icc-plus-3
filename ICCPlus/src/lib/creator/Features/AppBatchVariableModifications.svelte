<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    {#if showAll}
        <Title class="dialog-title" tabindex={0} autofocus>
            {dialogTitle}
        </Title>
    {:else}
        <div class="d-row align-items-center justify-end">
            <Title class="dialog-title pe-4" tabindex={0} autofocus>
                {dialogTitle}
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
                                    <div class="batch-group-card__id">
                                        <Textfield
                                            bind:value={() => group.id ?? '', (v) => group.id = v}
                                            label="Batch ID"
                                            variant="filled"
                                            onchange={() => normalizeGroupId(group)}
                                        />
                                    </div>
                                    <div class="batch-group-card__delay">
                                        <Textfield
                                            bind:value={() => group.delayMs ?? 0, (v) => {
                                                const parsed = Number(v ?? 0);
                                                if (Number.isFinite(parsed) && parsed > 0) {
                                                    group.delayMs = Math.floor(parsed);
                                                } else {
                                                    delete group.delayMs;
                                                }
                                            }}
                                            label="Delay (ms)"
                                            type="number"
                                            variant="filled"
                                        />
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
                                    <div class="batch-group-card__actions">
                                        <Button onclickcapture={() => removeGroup(group)} variant="raised">
                                            <Label>Delete Batch</Label>
                                        </Button>
                                        <Button onclickcapture={() => duplicateGroup(group)} variant="raised">
                                            <Label>Copy Batch</Label>
                                        </Button>
                                    </div>
                                </div>
                                <BatchVariableModificationEditor bind:modifications={group.modifications} scopeEntity={scopeEntity} />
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
        slots = [],
        groupsSource,
        categoriesSource,
        scopeEntity,
        dialogTitle = 'Batch Variable Modifications'
    }: {
        open: boolean;
        onclose: () => void;
        category?: Category;
        showAll?: boolean;
        slots?: any[];
        groupsSource?: BatchVariableModificationGroup[];
        categoriesSource?: Category[];
        scopeEntity?: any;
        dialogTitle?: string;
    } = $props();

    const isLocal = $derived(Array.isArray(groupsSource));
    let groupList = $derived(isLocal ? (groupsSource ?? []) : (app.batchVariableModifications ?? []));
    let cIdx = $state(category.idx);
    let curCat = $state(category.idx);
    let visibleGroups = $derived(showAll
        ? groupList.filter((group) => !!group && typeof group === 'object')
        : groupList.filter((group) => !!group && typeof group === 'object' && group.category === cIdx)
    );
    const hasLocalCategories = $derived(Array.isArray(categoriesSource));
    let activeCategories = $derived(
        hasLocalCategories
            ? (categoriesSource ?? [])
            : app.categories.filter((item) => item.type === category.type)
    );
    let bCats = $derived(activeCategories.map((item) => item.idx));

    function addGroup() {
        if (!isLocal && !app.batchVariableModifications) app.batchVariableModifications = [];
        const existingIds = isLocal
            ? new Set(groupList.map((group) => group.id))
            : new Set((app.batchVariableModifications ?? []).map((group) => group.id));
        const nextGroup: BatchVariableModificationGroup = {
            id: checkDupId(`batch_${groupList.length + 1}`, existingIds),
            modifications: [],
            category: showAll ? -1 : cIdx
        };
        groupList.push(nextGroup);
    }

    function removeGroup(group: BatchVariableModificationGroup) {
        const index = groupList.indexOf(group);
        if (index === -1) return;
        groupList.splice(index, 1);
    }

    function duplicateGroup(group: BatchVariableModificationGroup) {
        if (!groupList) return;
        const duplicate = JSON.parse(JSON.stringify(group)) as BatchVariableModificationGroup;
        const sourceId = (group.id || 'batch_group').trim() || 'batch_group';
        duplicate.id = checkDupId(
            `${sourceId}_copy`,
            isLocal ? new Set(groupList.map((item) => item.id)) : new Set(groupList.map((item) => item.id))
        );
        const index = groupList.indexOf(group);
        if (index === -1) {
            groupList.push(duplicate);
            return;
        }
        groupList.splice(index + 1, 0, duplicate);
    }

    function normalizeGroupId(group: BatchVariableModificationGroup) {
        const trimmed = (group.id || '').trim() || 'batch_group';
        const normalizedIds = groupList.map((item) => (item.id || '').trim()).filter((item) => item !== '');
        const ids = new Set(normalizedIds);
        const sameIdCount = normalizedIds.filter((id) => id === trimmed).length;
        // Exclude the edited group's own id instance without ignoring true collisions.
        if (sameIdCount <= 1) ids.delete(trimmed);
        group.id = checkDupId(trimmed, ids);
    }

    function getCategoryLabel(idx: number) {
        if (hasLocalCategories) {
            const localCategory = activeCategories.find((item) => item.idx === idx);
            if (typeof localCategory !== 'undefined') {
                return `${localCategory.idx + 1}. ${localCategory.name}`;
            }
            return '';
        }
        const cat = categoryMap.get(`${category.type}_${idx}`);
        if (typeof cat !== 'undefined') {
            return `${cat.idx + 1}. ${cat.name}`;
        }
        return '';
    }

    function swapCategory() {
        if (hasLocalCategories) {
            const sourceCategories = categoriesSource ?? [];
            const selectedCategory = sourceCategories.find((item) => item.idx === curCat);

            if (typeof selectedCategory !== 'undefined') {
                const oldGroups = groupList.filter((group) => group.category === curCat);

                for (let i = 0; i < visibleGroups.length; i++) {
                    visibleGroups[i].category = curCat;
                }
                for (let i = 0; i < oldGroups.length; i++) {
                    oldGroups[i].category = cIdx;
                }

                const previousName = category.name;
                category.idx = curCat;
                category.name = selectedCategory.name;
                selectedCategory.idx = cIdx;
                selectedCategory.name = previousName;

                slots[cIdx].name = selectedCategory.name;
                slots[cIdx].stored = true;
                slots[curCat].name = category.name;
                slots[curCat].stored = true;
            } else {
                const oldIdx = category.idx;

                for (let i = 0; i < visibleGroups.length; i++) {
                    visibleGroups[i].category = curCat;
                }
                category.idx = curCat;
                slots[curCat].name = category.name;
                slots[curCat].stored = true;
                slots[oldIdx].name = '';
                slots[oldIdx].stored = false;
            }
            cIdx = curCat;
            return;
        }

        const cat = categoryMap.get(`${category.type}_${curCat}`);
        const catGroups = groupList.filter((group) => group.category === cIdx);

        if (typeof cat !== 'undefined') {
            const oldGroups = groupList.filter((group) => group.category === curCat);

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
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
    }
    .batch-group-card {
        width: 100%;
    }
    .batch-group-card__header {
        display: flex;
        gap: 12px;
        align-items: stretch;
        margin-bottom: 12px;
        flex-wrap: wrap;
    }
    .batch-group-card__category {
        flex: 1 1 260px;
        min-width: 220px;
    }
    .batch-group-card__delay {
        flex: 0 0 160px;
        min-width: 140px;
    }
    .batch-group-card__id {
        flex: 1 1 260px;
        min-width: 220px;
    }
    .batch-group-card__actions {
        display: flex;
        gap: 8px;
        align-items: center;
        flex: 0 0 auto;
    }
    .batch-group-card__actions :global(.mdc-button) {
        min-height: 40px;
    }
    .batch-group-card__actions :global(.mdc-button__label) {
        white-space: nowrap;
    }
</style>

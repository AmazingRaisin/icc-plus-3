<Dialog
    bind:open
    surface$style="width: 960px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="text-left dialog-title" tabindex={0} autofocus>
        Local {typeString[type]} Categories
    </Title>
    <Content class="pt-3">
        <div class="container-fluid pb-2 mb-2">
            <div class="row gx-0 pb-1">
                <div class="col-12">
                    <div class="category-slot d-flex" onclickcapture={(e) => enterCategory(e, -1)} style="height: 50px; font-size: 2rem;">
                        <div class="col-12 category-text">
                            Show All
                        </div>
                    </div>
                </div>
            </div>
            <div class="row gx-1 gy-1">
                {#each slots as slot, i}
                    <div class="col-md-4 col-12">
                        {#if slot.stored}
                            <div class="category-slot d-colum" onclickcapture={(e) => enterCategory(e, pageNum + i)}>
                                <div class="d-row justify-end">
                                    <Wrapper text="Edit Name" innerClass="icon-button">
                                        <IconButton onclickcapture={() => editName(pageNum + i)} size="button"><i class="mdi mdi-square-edit-outline"></i></IconButton>
                                    </Wrapper>
                                    <Wrapper text="Delete" innerClass="icon-button">
                                        <IconButton onclickcapture={() => deleteCategory(pageNum + i)} size="button"><i class="mdi mdi-delete-forever"></i></IconButton>
                                    </Wrapper>
                                </div>
                                <div class="col-12 category-text">
                                    <span>{slot.name}</span>
                                </div>
                            </div>
                        {:else}
                            <Wrapper text="Create New Category">
                                <button
                                    type="button"
                                    class="create-box col-12"
                                    style="height: 100px; font-size: 40px;"
                                    onclickcapture={() => createNewCategory(pageNum + i)}
                                    aria-label="Create New Category"
                                >
                                    <i class="mdi mdi-plus-thick"></i>
                                </button>
                            </Wrapper>
                        {/if}
                    </div>
                {/each}
            </div>
        </div>
        <div class="row gy-2">
            <div class="col pb-2">
                <div class="d-row align-items-center justify-end">
                    <IconButton onclickcapture={() => currentPage > 1 ? currentPage -= 1 : currentPage = 11}><i class="mdi mdi-menu-left"></i></IconButton>
                    <span class="list-text px-2">Page {currentPage}</span>
                    <IconButton onclickcapture={() => currentPage < 11 ? currentPage += 1 : currentPage = 1}><i class="mdi mdi-menu-right"></i></IconButton>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

{#if currentDialog === 'dlgCommon'}
    <DlgCommon
        open={currentDialog === 'dlgCommon'}
        onclose={() => (currentDialog = 'none')}
        title={confirmDialog.title}
        context={confirmDialog.context}
        isWord={confirmDialog.isEdit}
        defaultRow={1}
        textLabel={confirmDialog.label}
        prevText={confirmDialog.prevText}
        closeHandler={(e, name) => {
            if (e.detail.action === 'accept') {
                confirmDialog.action(name || '');
            }
        }}
    />
{:else if currentDialog === 'appVariables'}
    <AppVariables
        open={currentDialog === 'appVariables'}
        onclose={() => (currentDialog = 'none')}
        category={currentCategory}
        showAll={showAll}
        slots={catSlots}
        variablesSource={variablesSource}
        scopeEntity={scopeEntity}
        dialogTitle="Local Variables"
        categoriesSource={categoriesSource}
    />
{:else if currentDialog === 'appBatchVariableModifications'}
    <AppBatchVariableModifications
        open={currentDialog === 'appBatchVariableModifications'}
        onclose={() => (currentDialog = 'none')}
        category={currentCategory}
        showAll={showAll}
        slots={catSlots}
        groupsSource={groupsSource}
        scopeEntity={scopeEntity}
        dialogTitle="Local Batch Variable Modifications"
        categoriesSource={categoriesSource}
    />
{/if}

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import DlgCommon from '$lib/creator/DlgCommon.svelte';
    import IconButton from '@smui/icon-button';
    import { Wrapper } from '$lib/custom/tooltip';
    import AppVariables from './AppVariables.svelte';
    import AppBatchVariableModifications from './AppBatchVariableModifications.svelte';
    import type { BatchVariableModificationGroup, Category, Variable } from '$lib/store/types';

    let {
        open,
        onclose,
        type,
        scopeEntity,
        categoriesSource,
        variablesSource,
        groupsSource
    }: {
        open: boolean;
        onclose: () => void;
        type: 'variable' | 'batchVarMod';
        scopeEntity: any;
        categoriesSource: Category[];
        variablesSource?: Variable[];
        groupsSource?: BatchVariableModificationGroup[];
    } = $props();

    const slotsPerPage = 9;
    const totalSlots = 99;
    const typeMap = {
        variable: 'appVariables',
        batchVarMod: 'appBatchVariableModifications'
    } as const;
    const typeString = {
        variable: 'Variable',
        batchVarMod: 'Batch Variable Modification'
    } as const;

    const confirmDialog = {
        action: (name: string) => {},
        title: 'Confirm',
        label: '',
        context: '',
        prevText: '',
        isEdit: false
    };

    let catSlots = $state(Array.from({ length: totalSlots }, () => ({ name: '', stored: false })));
    let currentDialog = $state<'none' | 'dlgCommon' | 'appVariables' | 'appBatchVariableModifications'>('none');
    let currentPage = $state(1);
    let pageStart = $derived((currentPage - 1) * slotsPerPage);
    let pageEnd = $derived(Math.min(pageStart + slotsPerPage - 1, totalSlots - 1));
    let slots = $derived(Array.from({ length: pageEnd - pageStart + 1 }, (_, i) => catSlots[pageStart + i]));
    let pageNum = $derived((currentPage - 1) * slotsPerPage);
    let currentCategory = $state<Category>({ idx: -1, name: '', type });
    let showAll = $state(false);

    $effect(() => {
        for (let i = 0; i < catSlots.length; i++) {
            catSlots[i].name = '';
            catSlots[i].stored = false;
        }
        for (let i = 0; i < categoriesSource.length; i++) {
            const category = categoriesSource[i];
            if (category.idx >= 0 && category.idx < catSlots.length) {
                catSlots[category.idx].name = category.name;
                catSlots[category.idx].stored = true;
            }
        }
    });

    function createNewCategory(idx: number) {
        confirmDialog.isEdit = true;
        confirmDialog.title = 'Create New Category';
        confirmDialog.context = '';
        confirmDialog.label = 'Category Name';
        confirmDialog.prevText = `Slot ${idx + 1}`;
        confirmDialog.action = (categoryName) => {
            const safeName = categoryName.trim() === '' ? `Slot ${idx + 1}` : categoryName;
            const existing = categoriesSource.find((category) => category.idx === idx);
            if (existing) {
                existing.name = safeName;
            } else {
                categoriesSource.push({ idx, name: safeName, type });
            }
            catSlots[idx].name = safeName;
            catSlots[idx].stored = true;
        };
        currentDialog = 'dlgCommon';
    }

    function clearCategory(idx: number) {
        const sourceList = type === 'variable' ? variablesSource : groupsSource;
        if (!Array.isArray(sourceList)) return;
        for (let i = 0; i < sourceList.length; i++) {
            if (sourceList[i].category === idx) {
                sourceList[i].category = -1;
            }
        }
    }

    function deleteCategory(idx: number) {
        confirmDialog.isEdit = false;
        confirmDialog.title = 'Warning';
        confirmDialog.context = 'Are you sure you want to delete this category?<br>This action cannot be undone.<br>Items assigned to this category will remain.';
        confirmDialog.label = '';
        confirmDialog.prevText = '';
        confirmDialog.action = (_) => {
            const existingIndex = categoriesSource.findIndex((category) => category.idx === idx);
            if (existingIndex === -1) return;
            clearCategory(idx);
            categoriesSource.splice(existingIndex, 1);
            catSlots[idx].name = '';
            catSlots[idx].stored = false;
        };
        currentDialog = 'dlgCommon';
    }

    function editName(idx: number) {
        const slot = catSlots[idx];
        confirmDialog.isEdit = true;
        confirmDialog.title = 'Edit Category Name';
        confirmDialog.context = '';
        confirmDialog.label = 'Category Name';
        confirmDialog.prevText = slot.name;
        confirmDialog.action = (categoryName) => {
            const safeName = categoryName.trim() === '' ? slot.name : categoryName;
            const existing = categoriesSource.find((category) => category.idx === idx);
            if (!existing) return;
            existing.name = safeName;
            slot.name = safeName;
        };
        currentDialog = 'dlgCommon';
    }

    function enterCategory(e: MouseEvent, idx: number) {
        if (e && e.target) {
            const target = e.target as HTMLElement;
            if (target.classList.contains('icon-button') || target.classList.contains('mdi')) {
                return;
            }
        }

        if (idx === -1) {
            showAll = true;
            currentCategory = { idx: -1, name: '', type };
        } else {
            const category = categoriesSource.find((item) => item.idx === idx);
            if (!category) return;
            showAll = false;
            currentCategory = category;
        }
        currentDialog = typeMap[type];
    }
</script>


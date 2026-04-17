<script lang="ts" module>
    const persistedBatchTargets = new Map<string, { rows: string[]; groups: string[] }>();

    function readPersistedBatchTargets(choiceId: string) {
        const saved = persistedBatchTargets.get(choiceId);
        if (!saved) return { rows: [] as string[], groups: [] as string[] };
        return {
            rows: Array.isArray(saved.rows) ? [...saved.rows] : [],
            groups: Array.isArray(saved.groups) ? [...saved.groups] : []
        };
    }

    function writePersistedBatchTargets(choiceId: string, rows: string[], groups: string[]) {
        persistedBatchTargets.set(choiceId, {
            rows: [...rows],
            groups: [...groups]
        });
    }
</script>

<Dialog
    bind:open
    surface$style="width: 1400px; max-width: calc(100vw - 24px);"
    onSMUIDialogClosed={handleDialogClosed}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        <span class="title--text">Batch Change Choices</span>
        <FormField>
            <Checkbox bind:checked={isTransparent} />
            {#snippet label()}
                Preview Behind Dialog
            {/snippet}
        </FormField>
    </Title>
    <Content>
        <div class="container-fluid">
            <div class="row pb-2">
                <div class="col-12 batch-warning">
                    This menu copies any changes to the choice below into the choices contained within the rows and groups you list here.
                    Warning! This can be destructive, as there are no confirmations for the changes and you can quickly modify a large group
                    of choices in ways you did not want, so be careful with what you change here! This is also a WIP menu, so expect some possible bugs (mainly in the local variable and batch var mods menus).
                </div>
            </div>
            <div class="row g-2 pb-2 batch-target-pickers">
                <div class="col-lg-6 col-12">
                    <CustomChipInput
                        acValue={targetRows}
                        acOptions={[...getRows(), ...getBackpackRows()]}
                        getLabel={getRowLabel}
                        inputLabel="Rows"
                        onSelected={handleRowSelected}
                        onDeselected={handleRowDeselected}
                    />
                </div>
                <div class="col-lg-6 col-12">
                    <CustomChipInput
                        acValue={targetGroups}
                        acOptions={getGroups()}
                        getLabel={getGroupLabel}
                        inputLabel="Groups"
                        onSelected={handleGroupSelected}
                        onDeselected={handleGroupDeselected}
                    />
                </div>
            </div>
            <div class="row">
                <div class="col-12">
                    {#if sourceRow}
                        <AppObject
                            row={sourceRow}
                            choice={sourceChoice}
                            index={0}
                            windowWidth={windowWidth}
                            bCreatorMode={true}
                            viewerMode={false}
                            preloadImages={false}
                            isBackpack={sourceIsBackpack}
                            forceObjectWidthClass="col-12"
                            onOpenChoiceSettings={returnToChoiceSettings}
                            onOpenRequirementTypeChooser={openBatchRequirementChooser}
                            onOpenRequirementMenu={openBatchRequirementMenu}
                            onRequestCloneChoice={requestBatchCloneForChoice}
                            onRequestDeleteChoice={requestBatchDeleteForChoice}
                            disableUniqueIds={true}
                        />
                    {:else}
                        <div class="batch-empty">
                            Source choice row could not be resolved.
                        </div>
                    {/if}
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
<Dialog
    bind:open={batchDeleteConfirmOpen}
    surface$style="width: 560px; max-width: calc(100vw - 32px);"
>
    <Title tabindex={0}>Confirm Batch Delete</Title>
    <Content>
        Warning! Deleting this choice in this menu will also delete all target choices.
    </Content>
    <Actions style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;">
        <Button onclick={cancelBatchDelete} variant="raised">
            <Label>Cancel</Label>
        </Button>
        <Button onclick={confirmBatchDelete} variant="raised" style="--mdc-theme-primary: #d32f2f;">
            <Label>Delete All</Label>
        </Button>
    </Actions>
</Dialog>
<Dialog
    bind:open={batchCloneConfirmOpen}
    surface$style="width: 560px; max-width: calc(100vw - 32px);"
>
    <Title tabindex={0}>Confirm Batch Clone</Title>
    <Content>
        Warning! Cloning will clone every single choice inside the rows and groups listed.
    </Content>
    <Actions style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;">
        <Button onclick={cancelBatchClone} variant="raised">
            <Label>Cancel</Label>
        </Button>
        <Button onclick={confirmBatchClone} variant="raised">
            <Label>Clone All</Label>
        </Button>
    </Actions>
</Dialog>
{#if batchSettingsOpen && batchSettingsChoice}
    <AppObjectSettingsBatch
        open={batchSettingsOpen}
        onclose={() => (batchSettingsOpen = false)}
        choice={batchSettingsChoice}
        onLegacyClean={applyLegacyCleanToTargets}
    />
{/if}
{#if batchRequirementMenuOpen && batchRequirementMenuTarget}
    <AppRequirement
        open={batchRequirementMenuOpen}
        onclose={() => {
            batchRequirementMenuOpen = false;
            batchRequirementMenuTarget = null;
            batchRequirementMenuIsWord = false;
        }}
        data={batchRequirementMenuTarget}
        orReq={batchRequirementMenuIsWord}
    />
{/if}
{#if batchRequirementChooserOpen && batchRequirementTarget}
    <AppRequirementTypeChooser
        open={batchRequirementChooserOpen}
        onclose={() => {
            batchRequirementChooserOpen = false;
            batchRequirementTarget = null;
        }}
        data={batchRequirementTarget}
        onOpenLegacyRequirementMenu={openBatchLegacyRequirementChooser}
    />
{/if}
{#if batchRequirementLegacyChooserOpen && batchRequirementTarget}
    <AppRequirementLegacyChooser
        open={batchRequirementLegacyChooserOpen}
        onclose={() => {
            batchRequirementLegacyChooserOpen = false;
            batchRequirementTarget = null;
        }}
        data={batchRequirementTarget}
    />
{/if}

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Checkbox from '@smui/checkbox';
    import Dialog, { Actions, Content, Title } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import { onDestroy } from 'svelte';
    import AppObject from './AppObject.svelte';
    import AppRequirement from './AppRequirement.svelte';
    import AppObjectSettingsBatch from './AppObjectSettingsBatch.svelte';
    import AppRequirementTypeChooser from './AppRequirementTypeChooser.svelte';
    import AppRequirementLegacyChooser from './AppRequirementLegacyChooser.svelte';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import {
        activatedMap,
        app,
        choiceMap,
        cleanUnknownChoiceFields,
        cloneWithoutTransientImageLoadingState,
        deleteDiscount,
        dlgVariables,
        generateObjectId,
        generateScoreId,
        getBackpackRows,
        getGroupLabel,
        getGroups,
        getRowLabel,
        getRows,
        groupMap,
        objectDesignMap,
        rowMap,
        scoreSet,
        tmpActivatedMap,
        filterStyling,
        textStyling,
        objectImageStyling,
        objectStyling,
        addonImageStyling,
        addonStyling,
        backgroundStyling,
        foregroundStyling,
        multiChoiceStyling
    } from '$lib/store/store.svelte';
    import { getInheritedForegroundSource, getInheritedStyleSource } from './Design/privateStyleInheritance';
    import type { Addon, Choice, Row, SelectableAddon } from '$lib/store/types';

    type DiffPathPart = string | number;
    type DiffOp =
        | { type: 'set'; path: DiffPathPart[]; value: any }
        | { type: 'delete'; path: DiffPathPart[] };

    const ignoredRootKeys = new Set(['isEditModeOn']);

    let {
        open,
        onclose,
        choice
    }: {
        open: boolean;
        onclose: () => void;
        choice: Choice;
    } = $props();

    let targetRows = $state<string[]>([]);
    let targetGroups = $state<string[]>([]);
    let windowWidth = $state(typeof window === 'undefined' ? 1280 : window.innerWidth);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');

    let sourceChoice = $derived.by(() => (choiceMap.get(choice.id)?.choice as Choice | undefined) ?? choice);
    let sourceRow = $derived.by(() => choiceMap.get(sourceChoice.id)?.row as Row | undefined);
    let sourceIsBackpack = $derived.by(() => {
        if (!sourceRow) return false;
        return app.backpack.some((row) => row.id === sourceRow.id);
    });

    let syncTimer: ReturnType<typeof setInterval> | null = null;
    let settingsSyncTimer: ReturnType<typeof setInterval> | null = null;
    let hasActiveSync = false;
    let hasActiveSettingsSync = false;
    let restoreChoiceEditModeOnClose = false;
    let previousSnapshot: any = null;
    let previousBatchSettingsSnapshot: any = null;
    let batchSettingsOpen = $state(false);
    let batchSettingsChoice = $state<Choice | null>(null);
    let batchRequirementTarget = $state<any | null>(null);
    let batchRequirementChooserOpen = $state(false);
    let batchRequirementLegacyChooserOpen = $state(false);
    let batchRequirementMenuOpen = $state(false);
    let batchRequirementMenuTarget = $state<any | null>(null);
    let batchRequirementMenuIsWord = $state(false);
    let batchCloneConfirmOpen = $state(false);
    let pendingBatchCloneChoiceId = $state('');
    let batchDeleteConfirmOpen = $state(false);
    let pendingBatchDeleteChoiceId = $state('');

    const onResize = () => {
        windowWidth = window.innerWidth;
    };

    if (typeof window !== 'undefined') {
        window.addEventListener('resize', onResize);
    }

    $effect(() => {
        if (open && !hasActiveSync) {
            const persisted = readPersistedBatchTargets(sourceChoice.id);
            targetRows = [...persisted.rows];
            targetGroups = [...persisted.groups];
            hasActiveSync = true;
            if (typeof document !== 'undefined') {
                document.body.classList.add('icc-batch-change-open');
            }
            restoreChoiceEditModeOnClose = !sourceChoice.isEditModeOn;
            if (restoreChoiceEditModeOnClose) {
                sourceChoice.isEditModeOn = true;
            }
            previousSnapshot = snapshotSourceChoice();
            syncTimer = setInterval(syncChangesToTargets, 120);
        } else if (!open && hasActiveSync) {
            teardownSync();
        }
    });

    $effect(() => {
        if (batchSettingsOpen && batchSettingsChoice && !hasActiveSettingsSync) {
            previousBatchSettingsSnapshot = snapshotChoice(batchSettingsChoice);
            settingsSyncTimer = setInterval(syncChangesFromBatchSettings, 120);
            hasActiveSettingsSync = true;
        } else if ((!batchSettingsOpen || !batchSettingsChoice) && hasActiveSettingsSync) {
            if (settingsSyncTimer) {
                clearInterval(settingsSyncTimer);
                settingsSyncTimer = null;
            }
            previousBatchSettingsSnapshot = null;
            hasActiveSettingsSync = false;
        }
    });

        onDestroy(() => {
        teardownSync();
        if (typeof document !== 'undefined') {
            document.body.classList.remove('icc-batch-change-open');
        }
        if (typeof window !== 'undefined') {
            window.removeEventListener('resize', onResize);
        }
    });

    function teardownSync() {
        if (syncTimer) {
            clearInterval(syncTimer);
            syncTimer = null;
        }
        if (settingsSyncTimer) {
            clearInterval(settingsSyncTimer);
            settingsSyncTimer = null;
        }
        previousSnapshot = null;
        previousBatchSettingsSnapshot = null;
        hasActiveSettingsSync = false;
        if (restoreChoiceEditModeOnClose) {
            delete sourceChoice.isEditModeOn;
        }
        restoreChoiceEditModeOnClose = false;
        hasActiveSync = false;
        if (typeof document !== 'undefined') {
            document.body.classList.remove('icc-batch-change-open');
        }
    }

    function handleDialogClosed() {
        persistTargets();
        batchCloneConfirmOpen = false;
        pendingBatchCloneChoiceId = '';
        batchDeleteConfirmOpen = false;
        pendingBatchDeleteChoiceId = '';
        batchRequirementMenuOpen = false;
        batchRequirementMenuTarget = null;
        batchRequirementMenuIsWord = false;
        batchRequirementChooserOpen = false;
        batchRequirementLegacyChooserOpen = false;
        batchRequirementTarget = null;
        onclose();
    }

    function returnToChoiceSettings(_rowToOpen: Row, _choiceToOpen: Choice) {
        persistTargets();
        batchSettingsChoice = sourceChoice;
        batchSettingsOpen = true;
    }

    function openBatchRequirementChooser(target: any) {
        batchRequirementMenuOpen = false;
        batchRequirementMenuTarget = null;
        batchRequirementMenuIsWord = false;
        batchRequirementLegacyChooserOpen = false;
        batchRequirementTarget = target;
        batchRequirementChooserOpen = true;
    }

    function openBatchRequirementMenu(target: any, orReq = false) {
        batchRequirementChooserOpen = false;
        batchRequirementLegacyChooserOpen = false;
        batchRequirementTarget = null;
        batchRequirementMenuTarget = target;
        batchRequirementMenuIsWord = !!orReq;
        batchRequirementMenuOpen = true;
    }

    function openBatchLegacyRequirementChooser(target: any) {
        batchRequirementMenuOpen = false;
        batchRequirementMenuTarget = null;
        batchRequirementMenuIsWord = false;
        batchRequirementChooserOpen = false;
        batchRequirementTarget = target;
        batchRequirementLegacyChooserOpen = true;
    }

    function requestBatchCloneForChoice(_rowToClone: Row, choiceToClone: Choice) {
        pendingBatchCloneChoiceId = choiceToClone?.id || sourceChoice.id;
        batchCloneConfirmOpen = true;
    }

    function cancelBatchClone() {
        batchCloneConfirmOpen = false;
        pendingBatchCloneChoiceId = '';
    }

    function requestBatchDeleteForChoice(_rowToDelete: Row, choiceToDelete: Choice) {
        pendingBatchDeleteChoiceId = choiceToDelete?.id || sourceChoice.id;
        batchDeleteConfirmOpen = true;
    }

    function cancelBatchDelete() {
        batchDeleteConfirmOpen = false;
        pendingBatchDeleteChoiceId = '';
    }

    function cleanupChoiceFromCollections(targetChoice: Choice, targetRow: Row) {
        if (targetChoice.backpackBtnRequirement) {
            if (targetChoice.isActive) app.btnBackpackIsOn -= 1;
            app.hideBackpackBtn -= 1;
        }
        if (targetChoice.showAllAddons && targetChoice.isActive) {
            app.showAddons -= 1;
        }
        if (Array.isArray(targetChoice.groups)) {
            for (let i = 0; i < targetChoice.groups.length; i += 1) {
                const group = groupMap.get(targetChoice.groups[i]);
                if (!group || !Array.isArray(group.elements)) continue;
                const elementIndex = group.elements.indexOf(targetChoice.id);
                if (elementIndex !== -1) group.elements.splice(elementIndex, 1);
            }
        }
        if (Array.isArray(targetChoice.objectDesignGroups)) {
            for (let i = 0; i < targetChoice.objectDesignGroups.length; i += 1) {
                const dGroup = objectDesignMap.get(targetChoice.objectDesignGroups[i]);
                if (!dGroup || !Array.isArray(dGroup.elements)) continue;
                const elementIndex = dGroup.elements.indexOf(targetChoice.id);
                if (elementIndex !== -1) dGroup.elements.splice(elementIndex, 1);
            }
        }
        if (Array.isArray(targetChoice.scores)) {
            for (let i = 0; i < targetChoice.scores.length; i += 1) {
                const score = targetChoice.scores[i];
                if (score?.idx) scoreSet.delete(score.idx);
            }
        }
        if (Array.isArray(targetChoice.addons)) {
            for (let i = 0; i < targetChoice.addons.length; i += 1) {
                const addon = targetChoice.addons[i];
                if (!addon?.isSelectable) continue;
                if (Array.isArray(addon.scores)) {
                    for (let j = 0; j < addon.scores.length; j += 1) {
                        const score = addon.scores[j];
                        if (score?.idx) scoreSet.delete(score.idx);
                    }
                }
                if (addon.id) choiceMap.delete(addon.id);
            }
        }

        activatedMap.delete(targetChoice.id);
        tmpActivatedMap.delete(targetChoice.id);

        const idx = Array.isArray(targetRow.objects) ? targetRow.objects.findIndex((item) => item?.id === targetChoice.id) : -1;
        if (idx !== -1) {
            targetRow.objects.splice(idx, 1);
            for (let i = idx; i < targetRow.objects.length; i += 1) {
                targetRow.objects[i].index = i;
            }
        }
        choiceMap.delete(targetChoice.id);
    }

    function closeBatchMenusAfterDelete() {
        batchDeleteConfirmOpen = false;
        pendingBatchDeleteChoiceId = '';
        batchCloneConfirmOpen = false;
        pendingBatchCloneChoiceId = '';
        batchSettingsOpen = false;
        batchRequirementMenuOpen = false;
        batchRequirementMenuTarget = null;
        batchRequirementMenuIsWord = false;
        batchRequirementChooserOpen = false;
        batchRequirementLegacyChooserOpen = false;
        batchRequirementTarget = null;
        teardownSync();
        dlgVariables.currentDialog = 'none';
        onclose();
    }

    function cloneChoiceIntoRow(sourceChoiceData: Choice, sourceRowData: Row) {
        const sourceIndex = Array.isArray(sourceRowData.objects)
            ? sourceRowData.objects.findIndex((item) => item?.id === sourceChoiceData.id)
            : -1;
        if (sourceIndex === -1) return;

        const id = generateObjectId(0, app.objectIdLength);
        const clone: Choice = cloneWithoutTransientImageLoadingState(sourceChoiceData);

        clone.id = id;
        clone.index = sourceIndex + 1;
        clone.isActive = false;
        delete clone.forcedActivated;
        delete clone.appliedDisChoices;

        if (Array.isArray(clone.scores)) {
            for (let i = 0; i < clone.scores.length; i += 1) {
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
        }

        if (Array.isArray(clone.addons)) {
            for (let j = 0; j < clone.addons.length; j += 1) {
                const addon = clone.addons[j];
                addon.parentId = clone.id;
                if (!addon.isSelectable) continue;
                addon.id = generateObjectId(0, 4, true);
                addon.isActive = false;
                delete addon.forcedActivated;
                delete addon.appliedDisChoices;
                if (!Array.isArray(addon.scores)) continue;
                for (let k = 0; k < addon.scores.length; k += 1) {
                    const score = addon.scores[k];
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

        if (clone.backpackBtnRequirement) {
            if (typeof app.hideBackpackBtn !== 'undefined') {
                app.hideBackpackBtn += 1;
            } else {
                delete clone.backpackBtnRequirement;
            }
        }

        sourceRowData.objects.splice(sourceIndex + 1, 0, clone);
        choiceMap.set(id, { choice: sourceRowData.objects[sourceIndex + 1], row: sourceRowData });

        if (Array.isArray(clone.addons)) {
            for (let i = 0; i < clone.addons.length; i += 1) {
                const addon = clone.addons[i];
                if (addon.isSelectable && addon.id) {
                    choiceMap.set(addon.id, { choice: sourceRowData.objects[sourceIndex + 1].addons[i] as SelectableAddon, row: sourceRowData });
                }
            }
        }

        for (let i = sourceIndex + 2; i < sourceRowData.objects.length; i += 1) {
            sourceRowData.objects[i].index += 1;
        }

        if (Array.isArray(clone.groups)) {
            for (let i = 0; i < clone.groups.length; i += 1) {
                const group = groupMap.get(clone.groups[i]);
                if (!group) continue;
                const elementIndex = group.elements.indexOf(id);
                if (elementIndex === -1) group.elements.push(id);
            }
        }
        if (Array.isArray(clone.objectDesignGroups)) {
            for (let i = 0; i < clone.objectDesignGroups.length; i += 1) {
                const dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                if (!dGroup) continue;
                const elementIndex = dGroup.elements.indexOf(id);
                if (elementIndex === -1) dGroup.elements.push(id);
            }
        }
    }

    function confirmBatchClone() {
        const idsToClone = new Set<string>();
        const sourceId = pendingBatchCloneChoiceId || sourceChoice.id;
        if (sourceId) idsToClone.add(sourceId);
        const targets = collectTargetChoices();
        for (let i = 0; i < targets.length; i += 1) {
            const id = targets[i]?.id;
            if (id) idsToClone.add(id);
        }

        const cloneEntries: Array<{ choice: Choice; row: Row; index: number }> = [];
        for (const id of idsToClone) {
            const mapped = choiceMap.get(id);
            if (!mapped?.choice || !mapped?.row) continue;
            const row = mapped.row as Row;
            const idx = Array.isArray(row.objects) ? row.objects.findIndex((item) => item?.id === id) : -1;
            if (idx === -1) continue;
            cloneEntries.push({ choice: mapped.choice as Choice, row, index: idx });
        }

        cloneEntries.sort((a, b) => {
            if (a.row.id === b.row.id) return b.index - a.index;
            return a.row.id.localeCompare(b.row.id);
        });

        for (let i = 0; i < cloneEntries.length; i += 1) {
            cloneChoiceIntoRow(cloneEntries[i].choice, cloneEntries[i].row);
        }

        batchCloneConfirmOpen = false;
        pendingBatchCloneChoiceId = '';
        previousSnapshot = snapshotSourceChoice();
        if (batchSettingsChoice) {
            previousBatchSettingsSnapshot = snapshotChoice(batchSettingsChoice);
        }
    }

    function confirmBatchDelete() {
        const idsToDelete = new Set<string>();
        const sourceId = pendingBatchDeleteChoiceId || sourceChoice.id;
        if (sourceId) idsToDelete.add(sourceId);
        const targets = collectTargetChoices();
        for (let i = 0; i < targets.length; i += 1) {
            const id = targets[i]?.id;
            if (id) idsToDelete.add(id);
        }

        for (const id of idsToDelete) {
            const mapped = choiceMap.get(id);
            if (mapped?.choice && mapped?.row) {
                cleanupChoiceFromCollections(mapped.choice as Choice, mapped.row as Row);
                continue;
            }
            if (id === sourceChoice.id && sourceRow) {
                cleanupChoiceFromCollections(sourceChoice, sourceRow);
            }
        }

        closeBatchMenusAfterDelete();
    }

    function cloneValue<T>(value: T): T {
        if (typeof structuredClone === 'function') {
            try {
                return structuredClone(value);
            } catch (_error) {
                // Fall through to JSON clone for reactive/proxy objects.
            }
        }
        return JSON.parse(JSON.stringify(value)) as T;
    }

    function isObjectLike(value: any): value is Record<string, any> {
        return typeof value === 'object' && value !== null;
    }

    function collectDiffOps(prev: any, next: any, path: DiffPathPart[] = [], out: DiffOp[] = []): DiffOp[] {
        if (prev === next) return out;

        const prevIsObj = isObjectLike(prev);
        const nextIsObj = isObjectLike(next);

        if (!prevIsObj || !nextIsObj) {
            out.push({ type: 'set', path, value: cloneValue(next) });
            return out;
        }

        const prevIsArray = Array.isArray(prev);
        const nextIsArray = Array.isArray(next);
        if (prevIsArray !== nextIsArray) {
            out.push({ type: 'set', path, value: cloneValue(next) });
            return out;
        }

        if (nextIsArray) {
            const minLen = Math.min(prev.length, next.length);
            for (let i = 0; i < minLen; i += 1) {
                collectDiffOps(prev[i], next[i], [...path, i], out);
            }
            if (next.length > prev.length) {
                for (let i = prev.length; i < next.length; i += 1) {
                    out.push({ type: 'set', path: [...path, i], value: cloneValue(next[i]) });
                }
            } else if (prev.length > next.length) {
                for (let i = prev.length - 1; i >= next.length; i -= 1) {
                    out.push({ type: 'delete', path: [...path, i] });
                }
            }
            return out;
        }

        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(next);

        for (let i = 0; i < prevKeys.length; i += 1) {
            const key = prevKeys[i];
            if (!(key in next)) {
                out.push({ type: 'delete', path: [...path, key] });
            }
        }

        for (let i = 0; i < nextKeys.length; i += 1) {
            const key = nextKeys[i];
            if (!(key in prev)) {
                out.push({ type: 'set', path: [...path, key], value: cloneValue(next[key]) });
            } else {
                collectDiffOps(prev[key], next[key], [...path, key], out);
            }
        }

        return out;
    }

    function getParentContainer(root: any, path: DiffPathPart[], createMissing: boolean): any {
        let cur = root;
        for (let i = 0; i < path.length - 1; i += 1) {
            const key = path[i];
            const nextKey = path[i + 1];
            if (!isObjectLike(cur)) return null;
            if (!isObjectLike(cur[key])) {
                if (!createMissing) return null;
                cur[key] = typeof nextKey === 'number' ? [] : {};
            }
            cur = cur[key];
        }
        return cur;
    }

    function applySet(root: any, path: DiffPathPart[], value: any) {
        if (path.length === 0) return;
        const parent = getParentContainer(root, path, true);
        if (!isObjectLike(parent) && !Array.isArray(parent)) return;
        const key = path[path.length - 1];
        (parent as any)[key] = cloneValue(value);
    }

    function applyDelete(root: any, path: DiffPathPart[]) {
        if (path.length === 0) return;
        const parent = getParentContainer(root, path, false);
        if (!isObjectLike(parent) && !Array.isArray(parent)) return;
        const key = path[path.length - 1];
        if (Array.isArray(parent) && typeof key === 'number') {
            if (key >= 0 && key < parent.length) {
                parent.splice(key, 1);
            }
            return;
        }
        delete (parent as any)[key];
    }

    function getChoiceRow(choiceToFind: Choice): Row | undefined {
        const mapped = choiceMap.get(choiceToFind.id);
        return mapped?.row as Row | undefined;
    }

    function hasForeignChoiceMapOwner(id: string, candidate: any): boolean {
        if (!id) return false;
        const mapped = choiceMap.get(id);
        if (!mapped) return false;
        return mapped.choice !== candidate;
    }

    function refreshSelectableAddonScores(addon: Addon) {
        if (!Array.isArray(addon.scores)) return;
        for (let i = 0; i < addon.scores.length; i += 1) {
            const score = addon.scores[i];
            if (!score || typeof score !== 'object') continue;
            score.idx = generateScoreId(0, 5);
            scoreSet.add(score.idx);
            if (addon.isSelectableMultiple) {
                delete score.isActiveMul;
                delete score.isActiveMulMinus;
            } else {
                delete score.isActive;
            }
            delete score.setValue;
        }
    }

    function syncAddonIdentityMap(targetChoice: Choice, addon: Addon, allowGenerateId: boolean) {
        if (!addon || typeof addon !== 'object') return;
        addon.parentId = targetChoice.id;
        if (addon.isSelectable) {
            if (allowGenerateId && (!addon.id || hasForeignChoiceMapOwner(addon.id, addon))) {
                addon.id = generateObjectId(0, app.objectIdLength, true);
            }
            if (!addon.id) return;
            const row = getChoiceRow(targetChoice);
            if (row) {
                choiceMap.set(addon.id, { choice: addon as SelectableAddon, row });
            }
            return;
        }
        if (addon.id) choiceMap.delete(addon.id);
        addon.id = '';
    }

    function cloneAddonForTarget(targetChoice: Choice, sourceAddon: Addon): Addon {
        const cloned = cloneValue(sourceAddon) as Addon;
        cloned.parentId = targetChoice.id;
        if (cloned.isSelectable) {
            cloned.id = generateObjectId(0, app.objectIdLength, true);
            cloned.isActive = false;
            delete cloned.forcedActivated;
            delete cloned.appliedDisChoices;
            refreshSelectableAddonScores(cloned);
        } else {
            cloned.id = '';
        }
        return cloned;
    }

    function ensureAddonSlotsFromSource(targetChoice: Choice, sourceChoiceData: Choice, addonIndex: number) {
        if (!Array.isArray(targetChoice.addons)) {
            targetChoice.addons = [];
        }
        const sourceAddons = Array.isArray(sourceChoiceData.addons) ? sourceChoiceData.addons : [];
        for (let i = 0; i <= addonIndex; i += 1) {
            if (isObjectLike(targetChoice.addons[i])) continue;
            const sourceAddon = sourceAddons[i];
            if (!sourceAddon || !isObjectLike(sourceAddon)) break;
            const clonedAddon = cloneAddonForTarget(targetChoice, sourceAddon as Addon);
            targetChoice.addons[i] = clonedAddon;
            syncAddonIdentityMap(targetChoice, clonedAddon, false);
        }
    }

    function applyAddonOp(targetChoice: Choice, sourceChoiceData: Choice, op: DiffOp): boolean {
        if (op.path[0] !== 'addons') return false;
        if (!Array.isArray(targetChoice.addons)) targetChoice.addons = [];

        if (typeof op.path[1] !== 'number') {
            // Ignore broad addon-root assignments; we only sync at positional index granularity.
            return true;
        }

        const addonIndex = op.path[1];

        if (op.type === 'delete') {
            if (addonIndex >= targetChoice.addons.length) {
                return true;
            }
            if (op.path.length === 2) {
                const removed = targetChoice.addons[addonIndex];
                if (removed?.id) choiceMap.delete(removed.id);
                targetChoice.addons.splice(addonIndex, 1);
                return true;
            }
            applyDelete(targetChoice, op.path);
            const addon = targetChoice.addons[addonIndex];
            if (addon && isObjectLike(addon)) {
                addon.parentId = targetChoice.id;
                syncAddonIdentityMap(targetChoice, addon as Addon, true);
            }
            return true;
        }

        const hadAddonAtIndex = addonIndex < targetChoice.addons.length && isObjectLike(targetChoice.addons[addonIndex]);
        ensureAddonSlotsFromSource(targetChoice, sourceChoiceData, addonIndex);
        if (!(addonIndex < targetChoice.addons.length) || !isObjectLike(targetChoice.addons[addonIndex])) {
            return true;
        }

        if (op.path.length === 2) {
            if (!hadAddonAtIndex) {
                // Missing slot already cloned from source with safe identity handling.
                return true;
            }
            const sourceAddon = Array.isArray(sourceChoiceData.addons) ? sourceChoiceData.addons[addonIndex] : undefined;
            if (!sourceAddon || !isObjectLike(sourceAddon)) {
                return true;
            }
            const previousAddon = targetChoice.addons[addonIndex] as Addon;
            const previousSelectableId = previousAddon.isSelectable && previousAddon.id ? previousAddon.id : '';
            if (previousSelectableId) {
                choiceMap.delete(previousSelectableId);
            }
            const replacementAddon = cloneValue(sourceAddon) as Addon;
            replacementAddon.parentId = targetChoice.id;
            if (replacementAddon.isSelectable) {
                replacementAddon.id = previousSelectableId || generateObjectId(0, app.objectIdLength, true);
                refreshSelectableAddonScores(replacementAddon);
            } else {
                replacementAddon.id = '';
            }
            targetChoice.addons[addonIndex] = replacementAddon;
            syncAddonIdentityMap(targetChoice, replacementAddon, true);
            return true;
        }

        applySet(targetChoice, op.path, op.value);
        const addon = targetChoice.addons[addonIndex];
        if (addon && isObjectLike(addon)) {
            addon.parentId = targetChoice.id;
            syncAddonIdentityMap(targetChoice, addon as Addon, true);
        }
        return true;
    }

    function ensureCategoryByIdx(
        targetCategories: any[],
        sourceCategories: any[],
        idx: number,
        fallbackType: 'variable' | 'batchVarMod'
    ) {
        if (!Number.isInteger(idx) || idx < 0) return;
        const existing = targetCategories.find((category) => category?.idx === idx);
        if (existing) return;
        const sourceCategory = sourceCategories.find((category) => category?.idx === idx);
        if (sourceCategory && typeof sourceCategory === 'object') {
            targetCategories.push(cloneValue(sourceCategory));
            return;
        }
        targetCategories.push({
            idx,
            name: `Slot ${idx + 1}`,
            type: fallbackType
        });
    }

    function normalizeCategoryIdx(raw: any): number | undefined {
        const n = typeof raw === 'number' ? raw : Number(raw);
        if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0) return undefined;
        return n;
    }

    function ensureLocalStructuresForTarget(target: Choice) {
        const source = sourceChoice;

        if (!Array.isArray(target.localVariableCategories)) target.localVariableCategories = [];
        if (!Array.isArray(target.localVariables)) target.localVariables = [];
        if (!Array.isArray(target.localBatchVariableModificationCategories)) target.localBatchVariableModificationCategories = [];
        if (!Array.isArray(target.localBatchVariableModifications)) target.localBatchVariableModifications = [];

        const sourceVariableCategories = Array.isArray(source.localVariableCategories) ? source.localVariableCategories : [];
        const sourceVariables = Array.isArray(source.localVariables) ? source.localVariables : [];
        const sourceBatchCategories = Array.isArray(source.localBatchVariableModificationCategories) ? source.localBatchVariableModificationCategories : [];
        const sourceBatchGroups = Array.isArray(source.localBatchVariableModifications) ? source.localBatchVariableModifications : [];
        const sourceVariableIdSet = new Set<string>();
        const sourceBatchGroupIdSet = new Set<string>();
        for (let i = 0; i < sourceVariables.length; i += 1) {
            const id = typeof sourceVariables[i]?.id === 'string' ? sourceVariables[i].id : '';
            if (id) sourceVariableIdSet.add(id);
        }
        for (let i = 0; i < sourceBatchGroups.length; i += 1) {
            const id = typeof sourceBatchGroups[i]?.id === 'string' ? sourceBatchGroups[i].id : '';
            if (id) sourceBatchGroupIdSet.add(id);
        }

        for (let i = 0; i < sourceVariableCategories.length; i += 1) {
            const category = sourceVariableCategories[i];
            if (!category || typeof category.idx !== 'number') continue;
            ensureCategoryByIdx(target.localVariableCategories, sourceVariableCategories, category.idx, 'variable');
        }

        for (let i = 0; i < sourceBatchCategories.length; i += 1) {
            const category = sourceBatchCategories[i];
            if (!category || typeof category.idx !== 'number') continue;
            ensureCategoryByIdx(target.localBatchVariableModificationCategories, sourceBatchCategories, category.idx, 'batchVarMod');
        }

        const reorderBySourceIds = <T extends { id?: string }>(targetItems: T[], sourceItems: T[]): T[] => {
            const ordered: T[] = [];
            const used = new Set<number>();
            for (let i = 0; i < sourceItems.length; i += 1) {
                const sourceId = sourceItems[i]?.id;
                if (!sourceId) continue;
                const matchIndex = targetItems.findIndex((item, idx) => !used.has(idx) && item?.id === sourceId);
                if (matchIndex === -1) continue;
                ordered.push(targetItems[matchIndex]);
                used.add(matchIndex);
            }
            for (let i = 0; i < targetItems.length; i += 1) {
                if (used.has(i)) continue;
                ordered.push(targetItems[i]);
            }
            return ordered;
        };

        const usedVariableIndexes = new Set<number>();
        for (let i = 0; i < sourceVariables.length; i += 1) {
            const sourceVariable = sourceVariables[i];
            if (!sourceVariable || typeof sourceVariable !== 'object') continue;
            const sourceVariableId = typeof sourceVariable.id === 'string' ? sourceVariable.id : '';
            if (!sourceVariableId) continue;
            const sourceVariableCategoryIdx = normalizeCategoryIdx(sourceVariable.category);

            let targetVariableIndex = target.localVariables.findIndex((item, idx) => !usedVariableIndexes.has(idx) && item?.id === sourceVariableId);
            if (targetVariableIndex === -1) {
                const clonedVariable = cloneValue(sourceVariable);
                if (typeof sourceVariableCategoryIdx === 'number') {
                    clonedVariable.category = sourceVariableCategoryIdx;
                } else {
                    delete clonedVariable.category;
                }
                const renameCandidateIndex = i < target.localVariables.length ? i : -1;
                const renameCandidate = renameCandidateIndex >= 0 ? target.localVariables[renameCandidateIndex] : null;
                const renameCandidateId = typeof renameCandidate?.id === 'string' ? renameCandidate.id : '';
                const canReplaceRenameCandidate = renameCandidateIndex >= 0
                    && !usedVariableIndexes.has(renameCandidateIndex)
                    && !!renameCandidateId
                    && !sourceVariableIdSet.has(renameCandidateId);
                if (canReplaceRenameCandidate) {
                    target.localVariables[renameCandidateIndex] = clonedVariable;
                    targetVariableIndex = renameCandidateIndex;
                } else {
                    target.localVariables.push(clonedVariable);
                    targetVariableIndex = target.localVariables.length - 1;
                }
            } else {
                const targetVariable = target.localVariables[targetVariableIndex];
                const invalidTargetVariable = !targetVariable
                    || typeof targetVariable !== 'object'
                    || typeof targetVariable.id !== 'string'
                    || targetVariable.id === ''
                    || typeof targetVariable.varType !== 'string';
                if (invalidTargetVariable) {
                    const clonedVariable = cloneValue(sourceVariable);
                    if (typeof sourceVariableCategoryIdx === 'number') {
                        clonedVariable.category = sourceVariableCategoryIdx;
                    } else {
                        delete clonedVariable.category;
                    }
                    target.localVariables[targetVariableIndex] = clonedVariable;
                }
            }
            usedVariableIndexes.add(targetVariableIndex);

            const targetVariableCategoryIdx = normalizeCategoryIdx(target.localVariables[targetVariableIndex]?.category);
            if (typeof targetVariableCategoryIdx === 'number') {
                ensureCategoryByIdx(target.localVariableCategories, sourceVariableCategories, targetVariableCategoryIdx, 'variable');
            }
        }
        target.localVariables = reorderBySourceIds(target.localVariables, sourceVariables);

        const usedBatchGroupIndexes = new Set<number>();
        for (let i = 0; i < sourceBatchGroups.length; i += 1) {
            const sourceGroup = sourceBatchGroups[i];
            if (!sourceGroup || typeof sourceGroup !== 'object') continue;
            const sourceGroupId = typeof sourceGroup.id === 'string' ? sourceGroup.id : '';
            if (!sourceGroupId) continue;

            let targetGroupIndex = target.localBatchVariableModifications.findIndex((item, idx) => !usedBatchGroupIndexes.has(idx) && item?.id === sourceGroupId);
            if (targetGroupIndex === -1) {
                const clonedGroup = cloneValue(sourceGroup);
                const renameCandidateIndex = i < target.localBatchVariableModifications.length ? i : -1;
                const renameCandidate = renameCandidateIndex >= 0 ? target.localBatchVariableModifications[renameCandidateIndex] : null;
                const renameCandidateId = typeof renameCandidate?.id === 'string' ? renameCandidate.id : '';
                const canReplaceRenameCandidate = renameCandidateIndex >= 0
                    && !usedBatchGroupIndexes.has(renameCandidateIndex)
                    && !!renameCandidateId
                    && !sourceBatchGroupIdSet.has(renameCandidateId);
                if (canReplaceRenameCandidate) {
                    target.localBatchVariableModifications[renameCandidateIndex] = clonedGroup;
                    targetGroupIndex = renameCandidateIndex;
                } else {
                    target.localBatchVariableModifications.push(clonedGroup);
                    targetGroupIndex = target.localBatchVariableModifications.length - 1;
                }
            } else {
                const targetGroup = target.localBatchVariableModifications[targetGroupIndex];
                const invalidTargetGroup = !targetGroup
                    || typeof targetGroup !== 'object'
                    || typeof targetGroup.id !== 'string'
                    || targetGroup.id === '';
                if (invalidTargetGroup) {
                    target.localBatchVariableModifications[targetGroupIndex] = cloneValue(sourceGroup);
                } else if (!Array.isArray(target.localBatchVariableModifications[targetGroupIndex].modifications)) {
                    target.localBatchVariableModifications[targetGroupIndex].modifications = [];
                }
            }
            usedBatchGroupIndexes.add(targetGroupIndex);

            const groupCategory = target.localBatchVariableModifications[targetGroupIndex]?.category;
            if (typeof groupCategory === 'number') {
                ensureCategoryByIdx(target.localBatchVariableModificationCategories, sourceBatchCategories, groupCategory, 'batchVarMod');
            }
        }
        target.localBatchVariableModifications = reorderBySourceIds(target.localBatchVariableModifications, sourceBatchGroups);
    }

    const privateStylingToggleKeys = [
        'privateFilterIsOn',
        'privateTextIsOn',
        'privateObjectImageIsOn',
        'privateObjectIsOn',
        'privateAddonImageIsOn',
        'privateAddonIsOn',
        'privateBackgroundIsOn',
        'privateForegroundIsOn',
        'privateMultiChoiceIsOn'
    ] as const;

    const isChoiceCollapseKey = (key: string) => key.startsWith('choiceAddonPages') || key.startsWith('choicePage');

    function applyInheritedSectionDefaults(
        target: Choice,
        privateFlag: typeof privateStylingToggleKeys[number],
        defaults: Record<string, any>,
        options?: {
            skipKey?: (key: string) => boolean;
            afterApply?: (styling: Record<string, any>) => void;
        }
    ) {
        if (!target.styling || typeof target.styling !== 'object') target.styling = {};
        const inheritedSource = (getInheritedStyleSource(target, privateFlag as any) || app.styling) as Record<string, any>;
        const styling = target.styling as Record<string, any>;
        const keys = Object.keys(defaults);
        for (let i = 0; i < keys.length; i += 1) {
            const key = keys[i];
            if (options?.skipKey?.(key)) continue;
            let nextValue = cloneValue(defaults[key]);
            if (Object.prototype.hasOwnProperty.call(inheritedSource, key)) {
                const inheritedValue = inheritedSource[key];
                if (typeof inheritedValue !== 'undefined') {
                    nextValue = cloneValue(inheritedValue);
                }
            }
            styling[key] = nextValue;
        }
        if (options?.afterApply) options.afterApply(styling);
    }

    function applyInheritedForegroundDefaults(target: Choice) {
        if (!target.styling || typeof target.styling !== 'object') target.styling = {};
        const inheritedSource = (getInheritedForegroundSource(target) || {}) as Record<string, any>;
        const local = cloneValue(foregroundStyling) as Record<string, any>;
        const keys = Object.keys(local);
        for (let i = 0; i < keys.length; i += 1) {
            const key = keys[i];
            if (Object.prototype.hasOwnProperty.call(inheritedSource, key)) {
                const inheritedValue = inheritedSource[key];
                if (typeof inheritedValue !== 'undefined') {
                    local[key] = cloneValue(inheritedValue);
                }
            }
        }
        // Choice-level private foreground should not inherit global/row background images by default.
        local.backgroundImage = '';
        local.rowBackgroundImage = '';
        (target.styling as Record<string, any>).foreground = {
            ...((target.styling as Record<string, any>).foreground || {}),
            ...local
        };
    }

    function initializePrivateSectionDefaults(target: Choice, privateFlag: typeof privateStylingToggleKeys[number]) {
        switch (privateFlag) {
            case 'privateFilterIsOn':
                applyInheritedSectionDefaults(target, privateFlag, filterStyling);
                return;
            case 'privateTextIsOn':
                applyInheritedSectionDefaults(target, privateFlag, textStyling);
                return;
            case 'privateObjectImageIsOn':
                applyInheritedSectionDefaults(target, privateFlag, objectImageStyling);
                return;
            case 'privateObjectIsOn':
                applyInheritedSectionDefaults(target, privateFlag, objectStyling, { skipKey: isChoiceCollapseKey });
                return;
            case 'privateAddonImageIsOn':
                applyInheritedSectionDefaults(target, privateFlag, addonImageStyling, {
                    afterApply: (styling) => {
                        styling.useAddonImage = true;
                    }
                });
                return;
            case 'privateAddonIsOn':
                applyInheritedSectionDefaults(target, privateFlag, addonStyling, {
                    afterApply: (styling) => {
                        styling.useAddonDesign = true;
                    }
                });
                return;
            case 'privateBackgroundIsOn':
                applyInheritedSectionDefaults(target, privateFlag, backgroundStyling, {
                    afterApply: (styling) => {
                        styling.backgroundImage = '';
                        styling.rowBackgroundImage = '';
                    }
                });
                return;
            case 'privateForegroundIsOn':
                applyInheritedForegroundDefaults(target);
                return;
            case 'privateMultiChoiceIsOn':
                applyInheritedSectionDefaults(target, privateFlag, multiChoiceStyling);
                return;
            default:
                return;
        }
    }

    function ensurePrivateStylingForStyleOp(target: Choice, sourceChoiceData: Choice, op: DiffOp) {
        if (op.path[0] !== 'styling') return;
        if (!sourceChoiceData.isPrivateStyling) return;
        if (!target.isPrivateStyling) {
            target.isPrivateStyling = true;
        }
        if (!target.styling || typeof target.styling !== 'object') {
            target.styling = {};
        }
        for (let i = 0; i < privateStylingToggleKeys.length; i += 1) {
            const key = privateStylingToggleKeys[i];
            if ((sourceChoiceData as any)[key]) {
                const wasEnabled = !!(target as any)[key];
                (target as any)[key] = cloneValue((sourceChoiceData as any)[key]);
                if (!wasEnabled && (target as any)[key]) {
                    initializePrivateSectionDefaults(target, key);
                }
            }
        }
    }

    function ensureLocalStructureArrays(target: Choice) {
        if (!Array.isArray(target.localVariableCategories)) target.localVariableCategories = [];
        if (!Array.isArray(target.localVariables)) target.localVariables = [];
        if (!Array.isArray(target.localBatchVariableModificationCategories)) target.localBatchVariableModificationCategories = [];
        if (!Array.isArray(target.localBatchVariableModifications)) target.localBatchVariableModifications = [];
    }

    function ensureLocalVariableForOp(
        target: Choice,
        sourceChoiceData: Choice,
        sourceVarIndex: number,
        op: DiffOp,
        previousSourceChoiceData?: any
    ): number | null {
        ensureLocalStructureArrays(target);
        const sourceVariableCategories = Array.isArray(sourceChoiceData.localVariableCategories) ? sourceChoiceData.localVariableCategories : [];
        const sourceVariables = Array.isArray(sourceChoiceData.localVariables) ? sourceChoiceData.localVariables : [];
        const sourceVariable = sourceVariables[sourceVarIndex];
        if (!sourceVariable || typeof sourceVariable !== 'object') return null;

        const sourceVariableId = typeof (sourceVariable as any).id === 'string' ? (sourceVariable as any).id : '';
        const previousSourceVariable = Array.isArray(previousSourceChoiceData?.localVariables)
            ? previousSourceChoiceData.localVariables[sourceVarIndex]
            : undefined;
        const previousSourceVariableId = typeof previousSourceVariable?.id === 'string' ? previousSourceVariable.id : '';
        const isIdFieldUpdate = op.type === 'set' && op.path.length >= 3 && op.path[2] === 'id';
        const isWholeVariableReplace = op.type === 'set' && op.path.length === 2;
        const isCategoryFieldUpdate = op.path.length >= 3 && op.path[2] === 'category';
        const shouldCreateWhenMissing = !isCategoryFieldUpdate;
        let targetVariableIndex = -1;
        let replacedVariable = false;
        if (isIdFieldUpdate) {
            const prevIndex = previousSourceVariableId
                ? target.localVariables.findIndex((item) => item?.id === previousSourceVariableId)
                : -1;
            const newIndex = sourceVariableId
                ? target.localVariables.findIndex((item, idx) => idx !== prevIndex && item?.id === sourceVariableId)
                : -1;
            if (prevIndex !== -1 && newIndex !== -1) {
                // Rename collision: keep the source-identity variable and remove the stale duplicate.
                target.localVariables[prevIndex] = cloneValue(sourceVariable);
                if (newIndex < prevIndex) {
                    target.localVariables.splice(newIndex, 1);
                    targetVariableIndex = prevIndex - 1;
                } else {
                    target.localVariables.splice(newIndex, 1);
                    targetVariableIndex = prevIndex;
                }
                replacedVariable = true;
            } else if (prevIndex !== -1) {
                targetVariableIndex = prevIndex;
            } else if (newIndex !== -1) {
                // No previous-id match exists, so overwrite the same-id target variable with source data.
                target.localVariables[newIndex] = cloneValue(sourceVariable);
                targetVariableIndex = newIndex;
                replacedVariable = true;
            }
        }
        if (targetVariableIndex === -1 && sourceVariableId) {
            targetVariableIndex = target.localVariables.findIndex((item) => item?.id === sourceVariableId);
        }
        if (targetVariableIndex === -1 && previousSourceVariableId && previousSourceVariableId !== sourceVariableId) {
            targetVariableIndex = target.localVariables.findIndex((item) => item?.id === previousSourceVariableId);
        }
        let createdVariable = false;
        if (targetVariableIndex === -1) {
            if (!shouldCreateWhenMissing) return null;
            const clonedVariable = cloneValue(sourceVariable);
            target.localVariables.push(clonedVariable);
            targetVariableIndex = target.localVariables.length - 1;
            createdVariable = true;
        }

        const targetVariable = target.localVariables[targetVariableIndex];
        const invalidTargetVariable = !targetVariable
            || typeof targetVariable !== 'object'
            || typeof targetVariable.id !== 'string'
            || targetVariable.id === ''
            || typeof targetVariable.varType !== 'string';
        if (invalidTargetVariable) {
            target.localVariables[targetVariableIndex] = cloneValue(sourceVariable);
            createdVariable = true;
        }

        const shouldSyncCategory = createdVariable || replacedVariable || isWholeVariableReplace || isCategoryFieldUpdate;
        if (shouldSyncCategory) {
            const sourceVariableCategoryIdx = normalizeCategoryIdx((sourceVariable as any).category);
            if (typeof sourceVariableCategoryIdx === 'number') {
                ensureCategoryByIdx(target.localVariableCategories, sourceVariableCategories, sourceVariableCategoryIdx, 'variable');
                target.localVariables[targetVariableIndex].category = sourceVariableCategoryIdx;
            } else if (target.localVariables[targetVariableIndex] && typeof target.localVariables[targetVariableIndex] === 'object') {
                delete target.localVariables[targetVariableIndex].category;
            }
        }
        return targetVariableIndex;
    }

    function ensureLocalBatchGroupForOp(
        target: Choice,
        sourceChoiceData: Choice,
        sourceGroupIndex: number,
        op: DiffOp,
        previousSourceChoiceData?: any
    ): number | null {
        ensureLocalStructureArrays(target);
        const sourceBatchCategories = Array.isArray(sourceChoiceData.localBatchVariableModificationCategories) ? sourceChoiceData.localBatchVariableModificationCategories : [];
        const sourceBatchGroups = Array.isArray(sourceChoiceData.localBatchVariableModifications) ? sourceChoiceData.localBatchVariableModifications : [];
        const sourceGroup = sourceBatchGroups[sourceGroupIndex];
        if (!sourceGroup || typeof sourceGroup !== 'object') return null;

        const sourceGroupId = typeof (sourceGroup as any).id === 'string' ? (sourceGroup as any).id : '';
        const previousSourceGroup = Array.isArray(previousSourceChoiceData?.localBatchVariableModifications)
            ? previousSourceChoiceData.localBatchVariableModifications[sourceGroupIndex]
            : undefined;
        const previousSourceGroupId = typeof previousSourceGroup?.id === 'string' ? previousSourceGroup.id : '';
        const isIdFieldUpdate = op.type === 'set' && op.path.length >= 3 && op.path[2] === 'id';
        const isWholeGroupReplace = op.type === 'set' && op.path.length === 2;
        const isCategoryFieldUpdate = op.path.length >= 3 && op.path[2] === 'category';
        const shouldCreateWhenMissing = !isCategoryFieldUpdate;
        let targetGroupIndex = -1;
        let replacedGroup = false;
        if (isIdFieldUpdate) {
            const prevIndex = previousSourceGroupId
                ? target.localBatchVariableModifications.findIndex((item) => item?.id === previousSourceGroupId)
                : -1;
            const newIndex = sourceGroupId
                ? target.localBatchVariableModifications.findIndex((item, idx) => idx !== prevIndex && item?.id === sourceGroupId)
                : -1;
            if (prevIndex !== -1 && newIndex !== -1) {
                const clonedGroup = cloneValue(sourceGroup);
                if (!Array.isArray((clonedGroup as any).modifications)) {
                    (clonedGroup as any).modifications = [];
                }
                target.localBatchVariableModifications[prevIndex] = clonedGroup;
                if (newIndex < prevIndex) {
                    target.localBatchVariableModifications.splice(newIndex, 1);
                    targetGroupIndex = prevIndex - 1;
                } else {
                    target.localBatchVariableModifications.splice(newIndex, 1);
                    targetGroupIndex = prevIndex;
                }
                replacedGroup = true;
            } else if (prevIndex !== -1) {
                targetGroupIndex = prevIndex;
            } else if (newIndex !== -1) {
                const clonedGroup = cloneValue(sourceGroup);
                if (!Array.isArray((clonedGroup as any).modifications)) {
                    (clonedGroup as any).modifications = [];
                }
                target.localBatchVariableModifications[newIndex] = clonedGroup;
                targetGroupIndex = newIndex;
                replacedGroup = true;
            }
        }
        if (targetGroupIndex === -1 && sourceGroupId) {
            targetGroupIndex = target.localBatchVariableModifications.findIndex((item) => item?.id === sourceGroupId);
        }
        if (targetGroupIndex === -1 && previousSourceGroupId && previousSourceGroupId !== sourceGroupId) {
            targetGroupIndex = target.localBatchVariableModifications.findIndex((item) => item?.id === previousSourceGroupId);
        }
        let createdGroup = false;
        if (targetGroupIndex === -1) {
            if (!shouldCreateWhenMissing) return null;
            const clonedGroup = cloneValue(sourceGroup);
            if (!Array.isArray((clonedGroup as any).modifications)) {
                (clonedGroup as any).modifications = [];
            }
            target.localBatchVariableModifications.push(clonedGroup);
            targetGroupIndex = target.localBatchVariableModifications.length - 1;
            createdGroup = true;
        }

        const targetGroup = target.localBatchVariableModifications[targetGroupIndex];
        const invalidTargetGroup = !targetGroup
            || typeof targetGroup !== 'object'
            || typeof targetGroup.id !== 'string'
            || targetGroup.id === '';
        if (invalidTargetGroup) {
            const clonedGroup = cloneValue(sourceGroup);
            if (!Array.isArray((clonedGroup as any).modifications)) {
                (clonedGroup as any).modifications = [];
            }
            target.localBatchVariableModifications[targetGroupIndex] = clonedGroup;
            createdGroup = true;
        } else if (!Array.isArray(target.localBatchVariableModifications[targetGroupIndex].modifications)) {
            target.localBatchVariableModifications[targetGroupIndex].modifications = [];
        }

        const shouldSyncCategory = createdGroup || replacedGroup || isWholeGroupReplace || isCategoryFieldUpdate;
        if (shouldSyncCategory) {
            const sourceGroupCategoryIdx = normalizeCategoryIdx((sourceGroup as any).category);
            if (typeof sourceGroupCategoryIdx === 'number') {
                ensureCategoryByIdx(target.localBatchVariableModificationCategories, sourceBatchCategories, sourceGroupCategoryIdx, 'batchVarMod');
                target.localBatchVariableModifications[targetGroupIndex].category = sourceGroupCategoryIdx;
            } else if (target.localBatchVariableModifications[targetGroupIndex] && typeof target.localBatchVariableModifications[targetGroupIndex] === 'object') {
                delete target.localBatchVariableModifications[targetGroupIndex].category;
            }
        }
        return targetGroupIndex;
    }

    function ensureLocalStructuresForOp(target: Choice, sourceChoiceData: Choice, op: DiffOp, previousSourceChoiceData?: any): DiffOp | null {
        let mappedPath: DiffPathPart[] | null = null;
        const root = op.path[0];
        if (root === 'localVariables') {
            if (typeof op.path[1] === 'number') {
                if (!(op.type === 'delete' && op.path.length === 2)) {
                    const targetVarIndex = ensureLocalVariableForOp(target, sourceChoiceData, op.path[1], op, previousSourceChoiceData);
                    if (typeof targetVarIndex !== 'number') return null;
                    if (typeof targetVarIndex === 'number' && targetVarIndex !== op.path[1]) {
                        mappedPath = [...op.path];
                        mappedPath[1] = targetVarIndex;
                    }
                }
            }
            return mappedPath ? { ...op, path: mappedPath } : op;
        }
        if (root === 'localBatchVariableModifications') {
            if (typeof op.path[1] === 'number') {
                if (!(op.type === 'delete' && op.path.length === 2)) {
                    const targetGroupIndex = ensureLocalBatchGroupForOp(target, sourceChoiceData, op.path[1], op, previousSourceChoiceData);
                    if (typeof targetGroupIndex !== 'number') return null;
                    if (typeof targetGroupIndex === 'number' && targetGroupIndex !== op.path[1]) {
                        mappedPath = [...op.path];
                        mappedPath[1] = targetGroupIndex;
                    }
                }
            }
            return mappedPath ? { ...op, path: mappedPath } : op;
        }
        if (root === 'localVariableCategories' && typeof op.path[1] === 'number') {
            ensureLocalStructureArrays(target);
            const sourceVariableCategories = Array.isArray(sourceChoiceData.localVariableCategories) ? sourceChoiceData.localVariableCategories : [];
            ensureCategoryByIdx(target.localVariableCategories, sourceVariableCategories, op.path[1], 'variable');
            return op;
        }
        if (root === 'localBatchVariableModificationCategories' && typeof op.path[1] === 'number') {
            ensureLocalStructureArrays(target);
            const sourceBatchCategories = Array.isArray(sourceChoiceData.localBatchVariableModificationCategories) ? sourceChoiceData.localBatchVariableModificationCategories : [];
            ensureCategoryByIdx(target.localBatchVariableModificationCategories, sourceBatchCategories, op.path[1], 'batchVarMod');
        }
        return op;
    }

    function addVariableIdIfValid(target: Set<string>, rawId: any) {
        const id = typeof rawId === 'string' ? rawId.trim() : '';
        if (!id) return;
        target.add(id);
    }

    function collectVariableIdsFromBatchGroups(groups: any[] | undefined, output: Set<string>) {
        if (!Array.isArray(groups)) return;
        for (let i = 0; i < groups.length; i += 1) {
            const group = groups[i];
            const mods = Array.isArray(group?.modifications) ? group.modifications : [];
            for (let j = 0; j < mods.length; j += 1) {
                const mod = mods[j];
                if (mod?.targetType === 'variable') {
                    addVariableIdIfValid(output, mod.targetId);
                }
            }
        }
    }

    function getEntityLocalBatchGroups(entity: any): any[] {
        return Array.isArray(entity?.localBatchVariableModifications) ? entity.localBatchVariableModifications : [];
    }

    function getEntityLocalVariables(entity: any): any[] {
        return Array.isArray(entity?.localVariables) ? entity.localVariables : [];
    }

    function getEntityLocalBatchCategories(entity: any): any[] {
        return Array.isArray(entity?.localBatchVariableModificationCategories) ? entity.localBatchVariableModificationCategories : [];
    }

    function getEntityLocalVariableCategories(entity: any): any[] {
        return Array.isArray(entity?.localVariableCategories) ? entity.localVariableCategories : [];
    }

    function resolveSourceBatchGroupById(
        groupId: string,
        sourceChoiceData: Choice,
        sourceRowData?: Row
    ): { group: any; categories: any[] } | null {
        const choiceGroups = getEntityLocalBatchGroups(sourceChoiceData);
        const choiceGroup = choiceGroups.find((item) => item?.id === groupId);
        if (choiceGroup) {
            return { group: choiceGroup, categories: getEntityLocalBatchCategories(sourceChoiceData) };
        }
        const rowGroups = getEntityLocalBatchGroups(sourceRowData);
        const rowGroup = rowGroups.find((item) => item?.id === groupId);
        if (rowGroup) {
            return { group: rowGroup, categories: getEntityLocalBatchCategories(sourceRowData) };
        }
        return null;
    }

    function resolveSourceVariableById(
        variableId: string,
        sourceChoiceData: Choice,
        sourceRowData?: Row
    ): { variable: any; categories: any[] } | null {
        const choiceVariables = getEntityLocalVariables(sourceChoiceData);
        const choiceVar = choiceVariables.find((item) => item?.id === variableId);
        if (choiceVar) {
            return { variable: choiceVar, categories: getEntityLocalVariableCategories(sourceChoiceData) };
        }
        const rowVariables = getEntityLocalVariables(sourceRowData);
        const rowVar = rowVariables.find((item) => item?.id === variableId);
        if (rowVar) {
            return { variable: rowVar, categories: getEntityLocalVariableCategories(sourceRowData) };
        }
        return null;
    }

    function resolveTargetLocalVariableById(targetChoice: Choice, variableId: string): any | undefined {
        const vars = getEntityLocalVariables(targetChoice);
        return vars.find((item) => item?.id === variableId);
    }

    function shouldSkipByVariableTypeMismatch(
        sourceVariableId: string,
        targetChoice: Choice,
        sourceChoiceData: Choice,
        sourceRowData?: Row
    ): boolean {
        const safeSourceVariableId = typeof sourceVariableId === 'string' ? sourceVariableId.trim() : '';
        if (!safeSourceVariableId) return false;
        const resolvedSource = resolveSourceVariableById(safeSourceVariableId, sourceChoiceData, sourceRowData);
        if (!resolvedSource || !resolvedSource.variable) return false;

        // Always validate against the source variable id. This avoids false mismatches
        // when a single batch update changes both variableId/targetId and operation/value.
        const targetVariable = resolveTargetLocalVariableById(targetChoice, safeSourceVariableId);
        if (!targetVariable) {
            // Missing target variable is allowed (it will be created by existing guards).
            return false;
        }

        const sourceType = resolvedSource.variable?.varType;
        const targetType = targetVariable?.varType;
        if (typeof sourceType !== 'string' || typeof targetType !== 'string') return false;
        return sourceType !== targetType;
    }

    function shouldSkipVariableTypeSensitiveOp(
        targetChoice: Choice,
        sourceChoiceData: Choice,
        sourceRowData: Row | undefined,
        op: DiffOp
    ): boolean {
        if (op.type !== 'set') return false;
        const path = op.path;
        if (!Array.isArray(path) || path.length < 3) return false;

        // Choice variable modifications: variableModifications[i].operation/value
        if (path[0] === 'variableModifications'
            && typeof path[1] === 'number'
            && (path[2] === 'operation' || path[2] === 'value')) {
            const modIndex = path[1] as number;
            const sourceMod = Array.isArray(sourceChoiceData.variableModifications) ? sourceChoiceData.variableModifications[modIndex] : undefined;
            const sourceVariableId = typeof sourceMod?.variableId === 'string' ? sourceMod.variableId : '';
            return shouldSkipByVariableTypeMismatch(sourceVariableId, targetChoice, sourceChoiceData, sourceRowData);
        }

        // Addon variable modifications: addons[a].variableModifications[i].operation/value
        if (path[0] === 'addons'
            && typeof path[1] === 'number'
            && path[2] === 'variableModifications'
            && typeof path[3] === 'number'
            && (path[4] === 'operation' || path[4] === 'value')) {
            const addonIndex = path[1] as number;
            const modIndex = path[3] as number;
            const sourceAddon = Array.isArray(sourceChoiceData.addons) ? sourceChoiceData.addons[addonIndex] : undefined;
            const sourceMod = Array.isArray(sourceAddon?.variableModifications) ? sourceAddon.variableModifications[modIndex] : undefined;
            const sourceVariableId = typeof sourceMod?.variableId === 'string' ? sourceMod.variableId : '';
            return shouldSkipByVariableTypeMismatch(sourceVariableId, targetChoice, sourceChoiceData, sourceRowData);
        }

        // Local batch group modifications:
        // localBatchVariableModifications[g].modifications[m].operation/value/varExpressions.value
        if (path[0] === 'localBatchVariableModifications'
            && typeof path[1] === 'number'
            && path[2] === 'modifications'
            && typeof path[3] === 'number') {
            const field = path[4];
            const isTypeSensitiveField = field === 'operation'
                || field === 'value'
                || (field === 'varExpressions' && path[5] === 'value');
            if (!isTypeSensitiveField) return false;

            const groupIndex = path[1] as number;
            const modIndex = path[3] as number;
            const sourceGroup = Array.isArray(sourceChoiceData.localBatchVariableModifications) ? sourceChoiceData.localBatchVariableModifications[groupIndex] : undefined;
            const sourceMod = Array.isArray(sourceGroup?.modifications) ? sourceGroup.modifications[modIndex] : undefined;
            if (sourceMod?.targetType !== 'variable') return false;
            const sourceVariableId = typeof sourceMod?.targetId === 'string' ? sourceMod.targetId : '';
            return shouldSkipByVariableTypeMismatch(sourceVariableId, targetChoice, sourceChoiceData, sourceRowData);
        }

        return false;
    }

    function collectVariableIdsFromEntityBatchGroupIds(
        entity: any,
        sourceChoiceData: Choice,
        sourceRowData: Row | undefined,
        variableOutput: Set<string>,
        groupOutput: Set<string>
    ) {
        const collectFromIds = (ids: any[] | undefined) => {
            if (!Array.isArray(ids)) return;
            for (let i = 0; i < ids.length; i += 1) {
                const id = typeof ids[i] === 'string' ? ids[i].trim() : '';
                if (!id) continue;
                const resolved = resolveSourceBatchGroupById(id, sourceChoiceData, sourceRowData);
                if (!resolved) continue;
                groupOutput.add(id);
                const mods = Array.isArray(resolved.group?.modifications) ? resolved.group.modifications : [];
                for (let j = 0; j < mods.length; j += 1) {
                    const mod = mods[j];
                    if (mod?.targetType === 'variable') {
                        addVariableIdIfValid(variableOutput, mod.targetId);
                    }
                }
            }
        };
        collectFromIds(entity?.batchModificationIds);
        collectFromIds(entity?.batchModificationIdsOnDeselect);
    }

    function collectVariableIdsFromEntityVarMods(entity: any, output: Set<string>) {
        const mods = Array.isArray(entity?.variableModifications) ? entity.variableModifications : [];
        for (let i = 0; i < mods.length; i += 1) {
            addVariableIdIfValid(output, mods[i]?.variableId);
        }
    }

    function collectReferencedLocalDataForChoice(sourceChoiceData: Choice, sourceRowData?: Row): { variableIds: Set<string>; batchGroupIds: Set<string> } {
        const variableIds = new Set<string>();
        const batchGroupIds = new Set<string>();

        collectVariableIdsFromEntityVarMods(sourceChoiceData, variableIds);
        collectVariableIdsFromEntityBatchGroupIds(sourceChoiceData, sourceChoiceData, sourceRowData, variableIds, batchGroupIds);
        collectVariableIdsFromBatchGroups(sourceChoiceData.localBatchVariableModifications as any[] | undefined, variableIds);

        const sourceAddons = Array.isArray(sourceChoiceData.addons) ? sourceChoiceData.addons : [];
        for (let i = 0; i < sourceAddons.length; i += 1) {
            const addon = sourceAddons[i];
            if (!addon || typeof addon !== 'object') continue;
            collectVariableIdsFromEntityVarMods(addon, variableIds);
            collectVariableIdsFromEntityBatchGroupIds(addon, sourceChoiceData, sourceRowData, variableIds, batchGroupIds);
        }

        return { variableIds, batchGroupIds };
    }

    function ensureReferencedLocalVariablesForChoice(target: Choice, sourceChoiceData: Choice, sourceRowData?: Row) {
        const referenced = collectReferencedLocalDataForChoice(sourceChoiceData, sourceRowData);
        if (referenced.variableIds.size === 0 && referenced.batchGroupIds.size === 0) return;
        if (!Array.isArray(target.localVariables)) target.localVariables = [];
        if (!Array.isArray(target.localVariableCategories)) target.localVariableCategories = [];
        if (!Array.isArray(target.localBatchVariableModifications)) target.localBatchVariableModifications = [];
        if (!Array.isArray(target.localBatchVariableModificationCategories)) target.localBatchVariableModificationCategories = [];

        for (const batchGroupId of referenced.batchGroupIds) {
            const resolvedGroup = resolveSourceBatchGroupById(batchGroupId, sourceChoiceData, sourceRowData);
            if (!resolvedGroup || !resolvedGroup.group || typeof resolvedGroup.group !== 'object') continue;
            const sourceGroup = resolvedGroup.group;
            let targetGroupIndex = target.localBatchVariableModifications.findIndex((item) => item?.id === batchGroupId);
            if (targetGroupIndex === -1) {
                target.localBatchVariableModifications.push(cloneValue(sourceGroup));
                targetGroupIndex = target.localBatchVariableModifications.length - 1;
            } else {
                const targetGroup = target.localBatchVariableModifications[targetGroupIndex];
                if (!targetGroup || typeof targetGroup !== 'object' || typeof targetGroup.id !== 'string' || targetGroup.id === '') {
                    target.localBatchVariableModifications[targetGroupIndex] = cloneValue(sourceGroup);
                } else if (!Array.isArray(target.localBatchVariableModifications[targetGroupIndex].modifications)) {
                    target.localBatchVariableModifications[targetGroupIndex].modifications = [];
                }
            }
            const sourceGroupCategoryIdx = normalizeCategoryIdx(sourceGroup.category);
            if (typeof sourceGroupCategoryIdx === 'number') {
                target.localBatchVariableModifications[targetGroupIndex].category = sourceGroupCategoryIdx;
                ensureCategoryByIdx(target.localBatchVariableModificationCategories, resolvedGroup.categories, sourceGroupCategoryIdx, 'batchVarMod');
            }
        }

        for (const variableId of referenced.variableIds) {
            const targetVarIndex = target.localVariables.findIndex((item) => item?.id === variableId);
            const resolvedVar = resolveSourceVariableById(variableId, sourceChoiceData, sourceRowData);
            if (!resolvedVar || !resolvedVar.variable || typeof resolvedVar.variable !== 'object') continue;
            const sourceVar = resolvedVar.variable;
            const sourceVarCategoryIdx = normalizeCategoryIdx(sourceVar.category);

            if (targetVarIndex === -1) {
                const clonedVariable = cloneValue(sourceVar);
                if (typeof sourceVarCategoryIdx === 'number') {
                    clonedVariable.category = sourceVarCategoryIdx;
                } else {
                    delete clonedVariable.category;
                }
                target.localVariables.push(clonedVariable);
                if (typeof sourceVarCategoryIdx === 'number') {
                    ensureCategoryByIdx(target.localVariableCategories, resolvedVar.categories, sourceVarCategoryIdx, 'variable');
                }
                continue;
            }

            const targetVar = target.localVariables[targetVarIndex];
            if (!targetVar || typeof targetVar !== 'object' || typeof targetVar.varType !== 'string') {
                const clonedVariable = cloneValue(sourceVar);
                if (typeof sourceVarCategoryIdx === 'number') {
                    clonedVariable.category = sourceVarCategoryIdx;
                } else {
                    delete clonedVariable.category;
                }
                target.localVariables[targetVarIndex] = clonedVariable;
            }
            const targetVarCategoryIdx = normalizeCategoryIdx(target.localVariables[targetVarIndex]?.category);
            if (typeof targetVarCategoryIdx === 'number') {
                ensureCategoryByIdx(target.localVariableCategories, resolvedVar.categories, targetVarCategoryIdx, 'variable');
            }
        }
    }

    function opTouchesVariableReferences(op: DiffOp): boolean {
        const root = op.path[0];
        if (root === 'variableModifications'
            || root === 'batchModificationIds'
            || root === 'batchModificationIdsOnDeselect'
            || root === 'localBatchVariableModifications') {
            return true;
        }
        if (root !== 'addons') return false;
        if (op.path.length === 2 && typeof op.path[1] === 'number') return true;
        const field = typeof op.path[2] === 'string' ? op.path[2] : '';
        return field === 'variableModifications'
            || field === 'batchModificationIds'
            || field === 'batchModificationIdsOnDeselect';
    }

    function shouldIgnoreOp(op: DiffOp): boolean {
        const root = op.path[0];
        if (typeof root !== 'string') return false;
        if (ignoredRootKeys.has(root)) return true;
        if (root === 'id') return true;
        return root === 'addons'
            && op.path.length >= 3
            && typeof op.path[1] === 'number'
            && op.path[2] === 'id';
    }

    function getAllChoices() {
        const allChoices: Choice[] = [];
        for (let i = 0; i < app.rows.length; i += 1) {
            const row = app.rows[i];
            for (let j = 0; j < row.objects.length; j += 1) {
                allChoices.push(row.objects[j]);
            }
        }
        for (let i = 0; i < app.backpack.length; i += 1) {
            const row = app.backpack[i];
            for (let j = 0; j < row.objects.length; j += 1) {
                allChoices.push(row.objects[j]);
            }
        }
        return allChoices;
    }

    function collectTargetChoices(): Choice[] {
        const targetById = new Map<string, Choice>();
        const normalizedRowIds = targetRows.map((entry) => normalizeTargetId(entry)).filter(Boolean) as string[];
        const normalizedGroupIds = targetGroups.map((entry) => normalizeTargetId(entry)).filter(Boolean) as string[];

        for (let i = 0; i < normalizedRowIds.length; i += 1) {
            const rowId = normalizedRowIds[i];
            const row = rowMap.get(rowId);
            if (!row) continue;
            for (let j = 0; j < row.objects.length; j += 1) {
                const c = row.objects[j];
                if (c.id !== sourceChoice.id) targetById.set(c.id, c);
            }
        }

        if (normalizedGroupIds.length > 0) {
            const groupSet = new Set(normalizedGroupIds);
            const allChoices = getAllChoices();
            for (let i = 0; i < allChoices.length; i += 1) {
                const c = allChoices[i];
                if (c.id === sourceChoice.id || !Array.isArray(c.groups) || c.groups.length === 0) continue;
                for (let j = 0; j < c.groups.length; j += 1) {
                    if (groupSet.has(c.groups[j])) {
                        targetById.set(c.id, c);
                        break;
                    }
                }
            }
        }

        return Array.from(targetById.values());
    }

    function normalizeTargetId(value: any): string {
        if (typeof value === 'string') return value;
        if (typeof value === 'number') return String(value);
        if (!value || typeof value !== 'object') return '';
        if (typeof value.id === 'string') return value.id;
        if (typeof value.value === 'string') return value.value;
        if (typeof value.chip === 'string') return value.chip;
        if (typeof value.chipId === 'string') return value.chipId;
        return '';
    }

    function normalizeTargetIdList(values: any[]): string[] {
        const next: string[] = [];
        for (let i = 0; i < values.length; i += 1) {
            const id = normalizeTargetId(values[i]);
            if (!id || next.includes(id)) continue;
            next.push(id);
        }
        return next;
    }

    function persistTargets() {
        const normalizedRows = normalizeTargetIdList(targetRows as any[]);
        const normalizedGroups = normalizeTargetIdList(targetGroups as any[]);
        writePersistedBatchTargets(sourceChoice.id, normalizedRows, normalizedGroups);
    }

    function getChipValue(event: CustomEvent): string {
        return normalizeTargetId(event?.detail);
    }

    function addUniqueValue(list: string[], value: string): string[] {
        if (!value || list.includes(value)) return list;
        return [...list, value];
    }

    function removeValue(list: string[], value: string): string[] {
        if (!value) return list;
        return list.filter((entry) => entry !== value);
    }

    function handleRowSelected(event: CustomEvent) {
        targetRows = addUniqueValue(targetRows, getChipValue(event));
        persistTargets();
    }

    function handleRowDeselected(event: CustomEvent) {
        targetRows = removeValue(targetRows, getChipValue(event));
        persistTargets();
    }

    function handleGroupSelected(event: CustomEvent) {
        targetGroups = addUniqueValue(targetGroups, getChipValue(event));
        persistTargets();
    }

    function handleGroupDeselected(event: CustomEvent) {
        targetGroups = removeValue(targetGroups, getChipValue(event));
        persistTargets();
    }

    function snapshotSourceChoice() {
        try {
            return cloneValue(sourceChoice);
        } catch (_error) {
            return null;
        }
    }

    function snapshotChoice(choiceToSnapshot: Choice) {
        try {
            return cloneValue(choiceToSnapshot);
        } catch (_error) {
            return null;
        }
    }

    function syncChangesToTargets() {
        if (!open) return;
        const currentSnapshot = snapshotSourceChoice();
        if (!currentSnapshot) return;
        if (!previousSnapshot) {
            previousSnapshot = currentSnapshot;
            return;
        }

        let diffOps: DiffOp[] = [];
        try {
            diffOps = collectDiffOps(previousSnapshot, currentSnapshot).filter((op) => !shouldIgnoreOp(op));
        } catch (_error) {
            previousSnapshot = currentSnapshot;
            return;
        }
        if (diffOps.length === 0) {
            previousSnapshot = currentSnapshot;
            return;
        }

        const targets = collectTargetChoices();
        if (targets.length > 0) {
            for (let i = 0; i < targets.length; i += 1) {
                const target = targets[i];
                for (let j = 0; j < diffOps.length; j += 1) {
                    const op = diffOps[j];
                    ensurePrivateStylingForStyleOp(target, sourceChoice, op);
                    const targetOp = ensureLocalStructuresForOp(target, sourceChoice, op, previousSnapshot);
                    if (!targetOp) {
                        continue;
                    }
                    const shouldEnsureReferencedVars = opTouchesVariableReferences(op);
                    if (shouldSkipVariableTypeSensitiveOp(target, sourceChoice, sourceRow, op)) {
                        continue;
                    }
                    if (applyAddonOp(target, sourceChoice, targetOp)) {
                        if (shouldEnsureReferencedVars) {
                            ensureReferencedLocalVariablesForChoice(target, sourceChoice, sourceRow);
                        }
                        continue;
                    }
                    if (targetOp.type === 'set') {
                        applySet(target, targetOp.path, targetOp.value);
                    } else {
                        applyDelete(target, targetOp.path);
                    }
                    if (shouldEnsureReferencedVars) {
                        ensureReferencedLocalVariablesForChoice(target, sourceChoice, sourceRow);
                    }
                }
            }
        }

        previousSnapshot = currentSnapshot;
    }

    function syncChangesFromBatchSettings() {
        if (!batchSettingsOpen || !batchSettingsChoice) return;
        const currentSnapshot = snapshotChoice(batchSettingsChoice);
        if (!currentSnapshot) return;
        if (!previousBatchSettingsSnapshot) {
            previousBatchSettingsSnapshot = currentSnapshot;
            return;
        }

        let diffOps: DiffOp[] = [];
        try {
            diffOps = collectDiffOps(previousBatchSettingsSnapshot, currentSnapshot).filter((op) => !shouldIgnoreOp(op));
        } catch (_error) {
            previousBatchSettingsSnapshot = currentSnapshot;
            return;
        }
        if (diffOps.length === 0) {
            previousBatchSettingsSnapshot = currentSnapshot;
            return;
        }

        const touchesLocalStructures = diffOps.some((op) => {
            const root = op.path[0];
            return root === 'localVariables'
                || root === 'localVariableCategories'
                || root === 'localBatchVariableModifications'
                || root === 'localBatchVariableModificationCategories';
        });

        if (touchesLocalStructures && batchSettingsChoice && batchSettingsChoice !== sourceChoice) {
            sourceChoice.localVariableCategories = cloneValue(batchSettingsChoice.localVariableCategories ?? []);
            sourceChoice.localVariables = cloneValue(batchSettingsChoice.localVariables ?? []);
            sourceChoice.localBatchVariableModificationCategories = cloneValue(batchSettingsChoice.localBatchVariableModificationCategories ?? []);
            sourceChoice.localBatchVariableModifications = cloneValue(batchSettingsChoice.localBatchVariableModifications ?? []);
        }

        if (batchSettingsChoice && batchSettingsChoice !== sourceChoice) {
            for (let j = 0; j < diffOps.length; j += 1) {
                const op = diffOps[j];
                if (op.type === 'set') {
                    applySet(sourceChoice, op.path, op.value);
                } else {
                    applyDelete(sourceChoice, op.path);
                }
            }
        }

        const targets = collectTargetChoices();
        if (targets.length > 0) {
            for (let i = 0; i < targets.length; i += 1) {
                const target = targets[i];
                for (let j = 0; j < diffOps.length; j += 1) {
                    const op = diffOps[j];
                    ensurePrivateStylingForStyleOp(target, sourceChoice, op);
                    const targetOp = ensureLocalStructuresForOp(target, sourceChoice, op, previousBatchSettingsSnapshot);
                    if (!targetOp) {
                        continue;
                    }
                    const shouldEnsureReferencedVars = opTouchesVariableReferences(op);
                    if (shouldSkipVariableTypeSensitiveOp(target, sourceChoice, sourceRow, op)) {
                        continue;
                    }
                    if (applyAddonOp(target, sourceChoice, targetOp)) {
                        if (shouldEnsureReferencedVars) {
                            ensureReferencedLocalVariablesForChoice(target, sourceChoice, sourceRow);
                        }
                        continue;
                    }
                    if (targetOp.type === 'set') {
                        applySet(target, targetOp.path, targetOp.value);
                    } else {
                        applyDelete(target, targetOp.path);
                    }
                    if (shouldEnsureReferencedVars) {
                        ensureReferencedLocalVariablesForChoice(target, sourceChoice, sourceRow);
                    }
                }
            }
        }

        previousBatchSettingsSnapshot = currentSnapshot;
        previousSnapshot = snapshotSourceChoice();
    }

    function applyLegacyCleanToTargets() {
        const targets = collectTargetChoices();
        for (let i = 0; i < targets.length; i += 1) {
            cleanUnknownChoiceFields(targets[i]);
        }
        previousSnapshot = snapshotSourceChoice();
        if (batchSettingsChoice) {
            previousBatchSettingsSnapshot = snapshotChoice(batchSettingsChoice);
        }
    }
</script>

<style>
    .batch-warning {
        font-size: 13px;
        line-height: 1.45;
        color: var(--app-text-secondary, #666);
        border: 1px solid var(--app-border, #ccc);
        border-radius: 6px;
        padding: 10px 12px;
        background: var(--app-card-bg, rgba(0, 0, 0, 0.025));
    }

    .batch-empty {
        border: 1px dashed var(--app-border, #bbb);
        border-radius: 6px;
        padding: 16px;
        text-align: center;
        color: var(--app-text-secondary, #666);
    }

    .batch-target-pickers {
        position: relative;
        z-index: 200;
    }

    .batch-target-pickers :global(.smui-autocomplete__menu),
    .batch-target-pickers :global(.mdc-menu-surface) {
        z-index: 5000 !important;
    }

    :global(body.icc-batch-change-open .mdc-menu-surface) {
        z-index: 12050 !important;
    }
</style>

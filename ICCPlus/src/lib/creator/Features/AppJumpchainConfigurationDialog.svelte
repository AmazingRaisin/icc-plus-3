<Dialog
    bind:open
    surface$style="width: min(1400px, calc(100vw - 32px)); max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={handleClose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Jumpchain Configuration
    </Title>
    <Content class="pb-2">
        <div class="row g-2 align-items-end mb-3">
            <div class="col-lg-8 col-md-7 col-12">
                <Textfield
                    bind:value={() => app.jumpchainCyoaId ?? '', (value) => app.jumpchainCyoaId = value}
                    label="CYOA ID"
                    variant="filled"
                    class="w-100"
                />
            </div>
            <div class="col-lg-4 col-md-5 col-12">
                <Button variant="raised" class="w-100" onclickcapture={regenerateCyoaId}>
                    <Label>Generate Random ID</Label>
                </Button>
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-6 col-12">
                <div class="jumpchain-card h-100">
                    <div class="d-row align-items-center justify-space-between mb-2">
                        <h6 class="m-0">Export Rules</h6>
                        <Button variant="unelevated" onclickcapture={createExportRule}>
                            <Label>Add Rule</Label>
                        </Button>
                    </div>
                    {#if app.jumpchainExportRules && app.jumpchainExportRules.length > 0}
                        <div class="d-column gap-2">
                            {#each app.jumpchainExportRules as rule, i (rule.id)}
                                <div class="rule-card">
                                    <div class="row g-2">
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => rule.targetCyoaId ?? '', (value) => rule.targetCyoaId = value}
                                                label="Target CYOA ID"
                                                variant="filled"
                                                class="w-100"
                                            />
                                        </div>
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => rule.name ?? '', (value) => rule.name = value}
                                                label="Export Name (optional)"
                                                variant="filled"
                                                class="w-100"
                                            />
                                        </div>
                                    </div>
                                    <div class="d-row align-items-center justify-space-between pt-2">
                                        <div class="jumpchain-muted-text small">
                                            {getExportRuleDisplayName(rule)}
                                        </div>
                                        <div class="d-row gap-1">
                                            <Button variant="unelevated" onclickcapture={() => openExportRuleEditor(rule.id)}>
                                                <Label>Edit</Label>
                                            </Button>
                                            <Button variant="unelevated" onclickcapture={() => removeExportRule(i)}>
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    {:else}
                        <div class="jumpchain-help-text">No export rules configured yet.</div>
                    {/if}
                </div>
            </div>
            <div class="col-lg-6 col-12">
                <div class="jumpchain-card h-100">
                    <div class="d-row align-items-center justify-space-between mb-2">
                        <h6 class="m-0">Import Rules</h6>
                        <Button variant="unelevated" onclickcapture={createImportRule}>
                            <Label>Add Rule</Label>
                        </Button>
                    </div>
                    {#if app.jumpchainImportRules && app.jumpchainImportRules.length > 0}
                        <div class="d-column gap-2">
                            {#each app.jumpchainImportRules as rule, i (rule.id)}
                                <div class="rule-card">
                                    <div class="row g-2">
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => rule.sourceCyoaId ?? '', (value) => rule.sourceCyoaId = value}
                                                label="Source CYOA ID"
                                                variant="filled"
                                                class="w-100"
                                            />
                                        </div>
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => rule.name ?? '', (value) => rule.name = value}
                                                label="Import Rule Name (optional)"
                                                variant="filled"
                                                class="w-100"
                                            />
                                        </div>
                                    </div>
                                    <div class="d-row justify-end pt-2">
                                        <div class="d-row gap-1">
                                            <Button variant="unelevated" onclickcapture={() => openImportRuleEditor(rule.id)}>
                                                <Label>Edit</Label>
                                            </Button>
                                            <Button variant="unelevated" onclickcapture={() => removeImportRule(i)}>
                                                <Label>Delete</Label>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    {:else}
                        <div class="jumpchain-help-text">No import rules configured yet.</div>
                    {/if}
                </div>
            </div>
        </div>

        <div class="pt-3">
            <Button variant="raised" onclickcapture={() => exclusionsOpen = true}>
                <Label>Jumpchain Exclusions</Label>
            </Button>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<Dialog
    bind:open={ruleEditorOpen}
    surface$style="width: min(1300px, calc(100vw - 32px)); max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={() => ruleEditorOpen = false}
>
    <Title class="dialog-title" tabindex={0}>
        Export Rule Mappings
    </Title>
    <Content class="pb-2">
        {#if editingExportRule}
            <div class="row g-2 mb-3">
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => editingExportRule.targetCyoaId ?? '', (value) => editingExportRule.targetCyoaId = value}
                        label="Target CYOA ID"
                        variant="filled"
                        class="w-100"
                    />
                </div>
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => editingExportRule.name ?? '', (value) => editingExportRule.name = value}
                        label="Export Name"
                        variant="filled"
                        class="w-100"
                    />
                </div>
            </div>
            <div class="jumpchain-help-text mb-3">
                Rows excluded by Jumpchain Exclusions are hidden here. Choice mappings override their row mapping.
            </div>
            {#if exportablePoints.length > 0}
                <details class="map-row mb-2 jumpchain-point-mappings" open>
                    <summary>
                        Point Type Mappings ({exportablePoints.length})
                    </summary>
                    <div class="pt-2">
                        <div class="jumpchain-map-grid">
                            {#each exportablePoints as point}
                                <div class="jumpchain-map-grid__item">
                                    <div class="map-choice">
                                        <div class="text-wrap mb-2">
                                            <code>{point.id}</code> : {point.name || '(No Name)'}
                                        </div>
                                        <Textfield
                                            bind:value={() => getRulePointMapping(editingExportRule, point.id), (value) => setRulePointMapping(editingExportRule, point.id, value)}
                                            label="Target Point Type ID"
                                            variant="filled"
                                            class="w-100"
                                        />
                                    </div>
                                </div>
                            {/each}
                        </div>
                    </div>
                </details>
            {/if}
            {#if exportableRows.length === 0}
                <div class="jumpchain-help-text">No rows available for mapping.</div>
            {:else}
                <div class="d-column gap-2">
                    {#each exportableRows as row}
                        <div class="map-row">
                            <div class="row g-2 align-items-center mb-2">
                                <div class="col-lg-5 col-12">
                                    <div class="text-wrap">
                                        <strong>{row.id}</strong> : {row.title || '(No Title)'}
                                        <span class="jumpchain-muted-text"> ({row.choices.length} mapped choices)</span>
                                    </div>
                                </div>
                                <div class="col-lg-7 col-12">
                                    <Textfield
                                        bind:value={() => getRuleRowMapping(editingExportRule, row.id), (value) => setRuleRowMapping(editingExportRule, row.id, value)}
                                        label="Target Row ID (default for this row)"
                                        variant="filled"
                                        class="w-100"
                                    />
                                </div>
                            </div>
                            <details class="jumpchain-choice-overrides">
                                <summary>Choice Overrides</summary>
                                <div class="pt-2">
                                    <div class="jumpchain-map-grid">
                                        {#each row.choices as rowChoice}
                                            <div class="jumpchain-map-grid__item">
                                                <div class="map-choice">
                                                    <div class="text-wrap mb-2">
                                                        <code>{rowChoice.id}</code> : {rowChoice.title || '(No Title)'}
                                                        {#if rowChoice.isAddon}
                                                            <span class="jumpchain-muted-text"> [Addon]</span>
                                                        {/if}
                                                    </div>
                                                    <Textfield
                                                        bind:value={() => getRuleChoiceMapping(editingExportRule, rowChoice.id), (value) => setRuleChoiceMapping(editingExportRule, rowChoice.id, value)}
                                                        label="Override Target Row ID"
                                                        variant="filled"
                                                        class="w-100"
                                                    />
                                                </div>
                                            </div>
                                        {/each}
                                    </div>
                                </div>
                            </details>
                        </div>
                    {/each}
                </div>
            {/if}
        {:else}
            <div class="jumpchain-help-text">Select an export rule to edit.</div>
        {/if}
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<Dialog
    bind:open={importRuleEditorOpen}
    surface$style="width: min(1300px, calc(100vw - 32px)); max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={() => importRuleEditorOpen = false}
>
    <Title class="dialog-title" tabindex={0}>
        Import Rule Mappings
    </Title>
    <Content class="pb-2">
        {#if editingImportRule}
            <div class="row g-2 mb-3">
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => editingImportRule.sourceCyoaId ?? '', (value) => editingImportRule.sourceCyoaId = value}
                        label="Source CYOA ID"
                        variant="filled"
                        class="w-100"
                    />
                </div>
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => editingImportRule.name ?? '', (value) => editingImportRule.name = value}
                        label="Import Rule Name"
                        variant="filled"
                        class="w-100"
                    />
                </div>
            </div>
            <div class="jumpchain-help-text mb-3">
                Add source-to-target mappings used when importing default jumpchain files from the selected source CYOA.
                Choice mappings override row mappings for choices.
            </div>
            <div class="d-row justify-end mb-2">
                <Button variant="unelevated" onclickcapture={() => addImportRuleElement(editingImportRule)}>
                    <Label>Add Import Element</Label>
                </Button>
            </div>
            {#if getImportRuleElements(editingImportRule).length === 0}
                <div class="jumpchain-help-text">No import elements yet. Add one with the button above.</div>
            {:else}
                <div class="d-column gap-2">
                    {#each getImportRuleElements(editingImportRule) as element, i (element.id)}
                        <div class="map-row">
                            <div class="row g-2 align-items-end">
                                <div class="col-lg-4 col-12">
                                    <Textfield
                                        bind:value={() => element.sourceId ?? '', (value) => setImportElementSource(editingImportRule, i, value)}
                                        label="Source Element ID"
                                        variant="filled"
                                        class="w-100"
                                    />
                                </div>
                                <div class="col-lg-3 col-md-6 col-12">
                                    <div class="jumpchain-select-wrap">
                                        <div class="jumpchain-select-label">Element Type</div>
                                        <select
                                            class="form-select jumpchain-select"
                                            value={element.elementType ?? 'row'}
                                            onchange={(event) => setImportElementType(editingImportRule, i, (event.currentTarget as HTMLSelectElement).value)}
                                        >
                                            <option value="row">Row</option>
                                            <option value="choice">Choice</option>
                                            <option value="point">Point</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-12">
                                    <Textfield
                                        bind:value={() => element.targetId ?? '', (value) => setImportElementTarget(editingImportRule, i, value)}
                                        label="Target Element ID / Title"
                                        variant="filled"
                                        class="w-100"
                                    />
                                </div>
                                <div class="col-lg-1 col-12 d-row justify-end">
                                    <Button variant="unelevated" onclickcapture={() => removeImportRuleElement(editingImportRule, i)}>
                                        <Label>Delete</Label>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}
        {:else}
            <div class="jumpchain-help-text">Select an import rule to edit.</div>
        {/if}
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<Dialog
    bind:open={exclusionsOpen}
    surface$style="width: min(1100px, calc(100vw - 32px)); max-width: calc(100vw - 32px); height: min(960px, calc(100vh - 32px));"
    onSMUIDialogClosed={() => exclusionsOpen = false}
>
    <Title class="dialog-title" tabindex={0}>
        Jumpchain Exclusions
    </Title>
    <Content class="pb-2" style="overflow:auto;">
        <div class="row g-3">
            <div class="col-12">
                <div class="jumpchain-help-text">
                    Excluded rows and choices will not be exported in jumpchain files, and excluded rows/choices will be hidden from export-rule mapping menus.
                </div>
            </div>
            <div class="col-md-4 col-12">
                <CustomChipInput
                    acValue={app.jumpchainExclusions?.rowIds ?? []}
                    acOptions={getRows()}
                    inputLabel="Excluded Row IDs"
                    getLabel={getRowLabel}
                    selectProp={app.jumpchainExclusions}
                />
            </div>
            <div class="col-md-4 col-12">
                <CustomChipInput
                    acValue={app.jumpchainExclusions?.groupIds ?? []}
                    acOptions={getGroups()}
                    inputLabel="Excluded Group IDs"
                    getLabel={getGroupLabel}
                    selectProp={app.jumpchainExclusions}
                />
            </div>
            <div class="col-md-4 col-12">
                <CustomChipInput
                    acValue={app.jumpchainExclusions?.choiceIds ?? []}
                    acOptions={getSelectables()}
                    inputLabel="Excluded Choice IDs"
                    getLabel={getChoiceLabel}
                    selectProp={app.jumpchainExclusions}
                />
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import CustomChipInput from '$lib/store/CustomChipInput.svelte';
    import {
        app,
        generateJumpchainCyoaId,
        getRows,
        getGroups,
        getSelectables,
        getRowLabel,
        getGroupLabel,
        getChoiceLabel,
        replaceText
    } from '$lib/store/store.svelte';
    import type { JumpchainExportRule, JumpchainImportElement, JumpchainImportRule, Row } from '$lib/store/types';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
    let wasOpen = $state(false);
    let exclusionsOpen = $state(false);
    let ruleEditorOpen = $state(false);
    let importRuleEditorOpen = $state(false);
    let editingExportRuleId = $state('');
    let editingImportRuleId = $state('');

    type ExportableChoice = {
        id: string;
        title: string;
        isAddon: boolean;
    };
    type ExportablePoint = {
        id: string;
        name: string;
    };

    type ExportableRow = {
        id: string;
        title: string;
        choices: ExportableChoice[];
    };

    function ensureJumpchainConfigState() {
        if (typeof app.jumpchainCyoaId !== 'string' || app.jumpchainCyoaId.trim() === '') {
            app.jumpchainCyoaId = generateJumpchainCyoaId();
        }
        if (!Array.isArray(app.jumpchainExportRules)) app.jumpchainExportRules = [];
        if (!Array.isArray(app.jumpchainImportRules)) app.jumpchainImportRules = [];
        for (let i = 0; i < app.jumpchainImportRules.length; i++) {
            const rule = app.jumpchainImportRules[i];
            if (!rule || typeof rule !== 'object') continue;
            if (!Array.isArray(rule.elements)) rule.elements = [];
            if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
            if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
            if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};
        }
        if (!app.jumpchainExclusions || typeof app.jumpchainExclusions !== 'object') app.jumpchainExclusions = {};
        if (!Array.isArray(app.jumpchainExclusions.rowIds)) app.jumpchainExclusions.rowIds = [];
        if (!Array.isArray(app.jumpchainExclusions.groupIds)) app.jumpchainExclusions.groupIds = [];
        if (!Array.isArray(app.jumpchainExclusions.choiceIds)) app.jumpchainExclusions.choiceIds = [];
    }

    function stripHtml(input: string): string {
        if (!input) return '';
        const div = document.createElement('div');
        div.innerHTML = input;
        return (div.textContent || '').trim();
    }

    function makeRuleId() {
        return generateJumpchainCyoaId(12);
    }

    function getExportRuleDisplayName(rule: JumpchainExportRule) {
        const name = String(rule.name ?? '').trim();
        if (name !== '') return name;
        const target = String(rule.targetCyoaId ?? '').trim();
        return target !== '' ? target : '(Unnamed Export)';
    }

    function regenerateCyoaId() {
        if (typeof window !== 'undefined') {
            const confirmed = window.confirm('Are you sure? Changing this may break previous jumpchain import/export mappings.');
            if (!confirmed) return;
        }
        app.jumpchainCyoaId = generateJumpchainCyoaId();
    }

    function createExportRule() {
        ensureJumpchainConfigState();
        app.jumpchainExportRules!.push({
            id: makeRuleId(),
            targetCyoaId: '',
            name: '',
            pointMappings: {},
            rowMappings: {},
            choiceMappings: {}
        });
    }

    function removeExportRule(index: number) {
        if (!Array.isArray(app.jumpchainExportRules)) return;
        if (typeof window !== 'undefined') {
            const confirmed = window.confirm('Are you sure you want to delete this export rule?');
            if (!confirmed) return;
        }
        const rule = app.jumpchainExportRules[index];
        app.jumpchainExportRules.splice(index, 1);
        if (rule?.id === editingExportRuleId) {
            editingExportRuleId = '';
            ruleEditorOpen = false;
        }
    }

    function createImportRule() {
        ensureJumpchainConfigState();
        app.jumpchainImportRules!.push({
            id: makeRuleId(),
            sourceCyoaId: '',
            name: '',
            elements: [],
            pointMappings: {},
            rowMappings: {},
            choiceMappings: {}
        });
    }

    function removeImportRule(index: number) {
        if (!Array.isArray(app.jumpchainImportRules)) return;
        if (typeof window !== 'undefined') {
            const confirmed = window.confirm('Are you sure you want to delete this import rule?');
            if (!confirmed) return;
        }
        const rule = app.jumpchainImportRules[index];
        app.jumpchainImportRules.splice(index, 1);
        if (rule?.id === editingImportRuleId) {
            editingImportRuleId = '';
            importRuleEditorOpen = false;
        }
    }

    function openExportRuleEditor(ruleId: string) {
        ensureJumpchainConfigState();
        editingExportRuleId = ruleId;
        ruleEditorOpen = true;
    }

    function openImportRuleEditor(ruleId: string) {
        ensureJumpchainConfigState();
        editingImportRuleId = ruleId;
        importRuleEditorOpen = true;
    }

    let editingExportRule = $derived.by(() => {
        if (!Array.isArray(app.jumpchainExportRules)) return undefined;
        return app.jumpchainExportRules.find((rule) => rule.id === editingExportRuleId);
    });
    let editingImportRule = $derived.by(() => {
        if (!Array.isArray(app.jumpchainImportRules)) return undefined;
        return app.jumpchainImportRules.find((rule) => rule.id === editingImportRuleId);
    });

    function collectExclusions() {
        const rowIds = new Set<string>(app.jumpchainExclusions?.rowIds ?? []);
        const choiceIds = new Set<string>(app.jumpchainExclusions?.choiceIds ?? []);
        const groupIds = new Set<string>(app.jumpchainExclusions?.groupIds ?? []);

        for (let i = 0; i < app.groups.length; i++) {
            const group = app.groups[i];
            if (!groupIds.has(group.id)) continue;
            if (Array.isArray(group.elements)) {
                for (let j = 0; j < group.elements.length; j++) {
                    const id = group.elements[j];
                    if (typeof id === 'string' && id !== '') choiceIds.add(id);
                }
            }
            if (Array.isArray(group.rowElements)) {
                for (let j = 0; j < group.rowElements.length; j++) {
                    const id = group.rowElements[j];
                    if (typeof id === 'string' && id !== '') rowIds.add(id);
                }
            }
        }

        return { rowIds, choiceIds };
    }

    let exportableRows = $derived.by<ExportableRow[]>(() => {
        const { rowIds: excludedRows, choiceIds: excludedChoices } = collectExclusions();
        const rows: ExportableRow[] = [];
        for (let i = 0; i < app.rows.length; i++) {
            const row = app.rows[i] as Row;
            const rowId = String(row.id ?? '');
            if (!rowId || excludedRows.has(rowId)) continue;

            const rowTitle = stripHtml(String(replaceText(String(row.title ?? rowId)) || ''));
            const choices: ExportableChoice[] = [];

            for (let j = 0; j < row.objects.length; j++) {
                const choice = row.objects[j] as any;
                const choiceId = String(choice.id ?? '');
                if (!choiceId || excludedChoices.has(choiceId)) continue;
                choices.push({
                    id: choiceId,
                    title: stripHtml(String(replaceText(String(choice.title ?? choiceId)) || '')),
                    isAddon: false
                });

                if (!Array.isArray(choice.addons)) continue;
                for (let k = 0; k < choice.addons.length; k++) {
                    const addon = choice.addons[k] as any;
                    const addonId = String(addon.id ?? '');
                    if (!addonId || excludedChoices.has(addonId)) continue;
                    choices.push({
                        id: addonId,
                        title: stripHtml(String(replaceText(String(addon.title ?? addonId)) || '')),
                        isAddon: true
                    });
                }
            }

            rows.push({
                id: rowId,
                title: rowTitle,
                choices
            });
        }
        return rows;
    });
    let exportablePoints = $derived.by<ExportablePoint[]>(() => {
        const points: ExportablePoint[] = [];
        const source = Array.isArray(app.pointTypes) ? app.pointTypes : [];
        for (let i = 0; i < source.length; i++) {
            const point = source[i] as any;
            const pointId = String(point.id ?? '');
            if (pointId === '') continue;
            points.push({
                id: pointId,
                name: stripHtml(String(replaceText(String(point.name ?? pointId)) || ''))
            });
        }
        return points;
    });

    function getRulePointMapping(rule: JumpchainExportRule, pointId: string) {
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') return '';
        return String(rule.pointMappings[pointId] ?? '');
    }

    function setRulePointMapping(rule: JumpchainExportRule, pointId: string, value: string) {
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
        const next = String(value ?? '').trim();
        if (next === '') delete rule.pointMappings[pointId];
        else rule.pointMappings[pointId] = next;
    }

    function getRuleRowMapping(rule: JumpchainExportRule, rowId: string) {
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') return '';
        return String(rule.rowMappings[rowId] ?? '');
    }

    function setRuleRowMapping(rule: JumpchainExportRule, rowId: string, value: string) {
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
        const next = String(value ?? '').trim();
        if (next === '') delete rule.rowMappings[rowId];
        else rule.rowMappings[rowId] = next;
    }

    function getRuleChoiceMapping(rule: JumpchainExportRule, choiceId: string) {
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') return '';
        return String(rule.choiceMappings[choiceId] ?? '');
    }

    function setRuleChoiceMapping(rule: JumpchainExportRule, choiceId: string, value: string) {
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};
        const next = String(value ?? '').trim();
        if (next === '') delete rule.choiceMappings[choiceId];
        else rule.choiceMappings[choiceId] = next;
    }

    function ensureImportElements(rule: JumpchainImportRule) {
        if (!Array.isArray(rule.elements)) rule.elements = [];
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};

        if (rule.elements.length > 0) return;

        const pushFromMap = (mapObject: Record<string, string> | undefined, elementType: 'point' | 'row' | 'choice') => {
            if (!mapObject || typeof mapObject !== 'object') return;
            const keys = Object.keys(mapObject);
            for (let i = 0; i < keys.length; i++) {
                const sourceId = String(keys[i] ?? '');
                if (!sourceId) continue;
                rule.elements!.push({
                    id: makeRuleId(),
                    sourceId,
                    elementType,
                    targetId: String(mapObject[sourceId] ?? '')
                });
            }
        };

        pushFromMap(rule.pointMappings, 'point');
        pushFromMap(rule.rowMappings, 'row');
        pushFromMap(rule.choiceMappings, 'choice');
    }

    function syncImportRuleMaps(rule: JumpchainImportRule) {
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};
        rule.pointMappings = {};
        rule.rowMappings = {};
        rule.choiceMappings = {};

        const elements = Array.isArray(rule.elements) ? rule.elements : [];
        for (let i = 0; i < elements.length; i++) {
            const element = elements[i] as JumpchainImportElement;
            const sourceId = String(element?.sourceId ?? '').trim();
            const targetId = String(element?.targetId ?? '').trim();
            if (!sourceId || !targetId) continue;
            if (element.elementType === 'point') rule.pointMappings[sourceId] = targetId;
            else if (element.elementType === 'choice') rule.choiceMappings[sourceId] = targetId;
            else rule.rowMappings[sourceId] = targetId;
        }
    }

    function getImportRuleElements(rule: JumpchainImportRule): JumpchainImportElement[] {
        ensureImportElements(rule);
        return rule.elements as JumpchainImportElement[];
    }

    function addImportRuleElement(rule: JumpchainImportRule) {
        ensureImportElements(rule);
        rule.elements!.push({
            id: makeRuleId(),
            sourceId: '',
            elementType: 'row',
            targetId: ''
        });
        syncImportRuleMaps(rule);
    }

    function removeImportRuleElement(rule: JumpchainImportRule, index: number) {
        ensureImportElements(rule);
        rule.elements!.splice(index, 1);
        syncImportRuleMaps(rule);
    }

    function setImportElementSource(rule: JumpchainImportRule, index: number, value: string) {
        ensureImportElements(rule);
        if (!rule.elements || !rule.elements[index]) return;
        rule.elements[index].sourceId = String(value ?? '');
        syncImportRuleMaps(rule);
    }

    function setImportElementType(rule: JumpchainImportRule, index: number, value: string) {
        ensureImportElements(rule);
        if (!rule.elements || !rule.elements[index]) return;
        if (value === 'point' || value === 'choice' || value === 'row') {
            rule.elements[index].elementType = value;
        } else {
            rule.elements[index].elementType = 'row';
        }
        syncImportRuleMaps(rule);
    }

    function setImportElementTarget(rule: JumpchainImportRule, index: number, value: string) {
        ensureImportElements(rule);
        if (!rule.elements || !rule.elements[index]) return;
        rule.elements[index].targetId = String(value ?? '');
        syncImportRuleMaps(rule);
    }

    function handleClose() {
        ruleEditorOpen = false;
        importRuleEditorOpen = false;
        editingExportRuleId = '';
        editingImportRuleId = '';
        exclusionsOpen = false;
        onclose();
    }

    $effect(() => {
        if (open && !wasOpen) ensureJumpchainConfigState();
        wasOpen = open;
    });
</script>

<style>
    .jumpchain-card {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 10px;
    }
    .rule-card {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 8px;
    }
    .jumpchain-choice-overrides summary {
        cursor: pointer;
        user-select: none;
    }
    .map-row {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 8px;
    }
    .map-row summary {
        cursor: pointer;
        user-select: none;
    }
    .jumpchain-point-mappings summary {
        font-weight: 600;
    }
    .map-choice {
        border: 1px dashed rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 8px;
    }
    .jumpchain-map-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.5rem;
    }
    .jumpchain-map-grid__item {
        min-width: 0;
    }
    .jumpchain-map-grid :global(.mdc-text-field) {
        min-width: 0;
        width: 100%;
    }
    @media (max-width: 991.98px) {
        .jumpchain-map-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
    @media (max-width: 575.98px) {
        .jumpchain-map-grid {
            grid-template-columns: 1fr;
        }
    }
    .text-wrap {
        overflow-wrap: anywhere;
        word-break: break-word;
    }
    .jumpchain-help-text {
        color: var(--app-text-secondary, rgba(127, 127, 127, 0.9));
    }
    .jumpchain-muted-text {
        color: var(--app-text-secondary, rgba(127, 127, 127, 0.9));
    }
    .jumpchain-select-wrap {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    .jumpchain-select-label {
        font-size: 0.85rem;
        color: var(--app-text-secondary, rgba(127, 127, 127, 0.9));
    }
    .jumpchain-select {
        width: 100%;
    }
    .small {
        font-size: 0.85rem;
    }
</style>

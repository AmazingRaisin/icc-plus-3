<input
    type="file"
    accept=".json,application/json"
    bind:this={jumpchainFileInput}
    bind:files={jumpchainFiles}
    onchange={() => loadJumpchainFile(jumpchainFiles)}
    style="display:none;"
/>

<Dialog
    bind:open
    surface$style="width: min(1200px, calc(100vw - 32px)); max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    id="dialog-jumpchain"
>
    <Title class="text-left dialog-title" tabindex={0} autofocus>
        Apply Jumpchain
    </Title>
    <Content class="pt-3">
        <div class="row g-2 mb-3">
            <div class="col-lg-3 col-sm-6 col-12">
                <Button variant="raised" class="w-100" onclickcapture={applyJumpchain} disabled={!jumpchainData}>
                    <BtnIcon class="mdi mdi-source-branch" />
                    <Label>Apply Jumpchain</Label>
                </Button>
            </div>
            <div class="col-lg-3 col-sm-6 col-12">
                <Button variant="unelevated" class="w-100" onclickcapture={openJumpchainFilePicker}>
                    <Label>Upload Jumpchain</Label>
                </Button>
            </div>
            <div class="col-lg-3 col-sm-6 col-12">
                <input
                    type="file"
                    accept=".json,application/json"
                    bind:this={mappingFileInput}
                    bind:files={mappingFiles}
                    onchange={() => loadMappingFile(mappingFiles)}
                    style="display:none;"
                />
                <Button variant="unelevated" class="w-100" onclickcapture={() => mappingFileInput?.click()}>
                    <Label>Load Mapping JSON</Label>
                </Button>
            </div>
            <div class="col-lg-3 col-sm-6 col-12">
                <Button variant="unelevated" class="w-100" onclickcapture={exportMappingJson} disabled={!jumpchainData}>
                    <Label>Save Mapping JSON</Label>
                </Button>
            </div>
            <div class="col-lg-3 col-sm-6 col-12">
                <Button variant="unelevated" class="w-100" onclickcapture={openJumpchainExportMenu}>
                    <Label>Export Jumpchain</Label>
                </Button>
            </div>
        </div>

        {#if jumpchainData}
            <div class="jumpchain-summary mb-3">
                <div><strong>Source:</strong> {jumpchainData.sourceTitle || 'Unknown Project'}</div>
                <div><strong>Rows:</strong> {jumpchainData.rows.length} | <strong>Selected Entries:</strong> {jumpchainEntryCount}</div>
                <div><strong>Leftover Point Types:</strong> {jumpchainData.points.length}</div>
            </div>

            <div class="jumpchain-section mb-3">
                <div class="jumpchain-section-title">Point Assignments</div>
                {#if jumpchainData.points.length === 0}
                    <div class="jumpchain-muted-text">No leftover positive points were exported.</div>
                {:else}
                    {#each jumpchainData.points as point}
                        <div class="row g-2 align-items-center mb-2">
                            <div class="col-lg-5 col-md-12">
                                <div class="jumpchain-source-label">
                                    <strong>{point.id}</strong> : {point.name} ({point.amount})
                                </div>
                            </div>
                            <div class="col-lg-7 col-md-12">
                                <Textfield
                                    bind:value={() => pointMappings[point.id] ?? '', (value) => pointMappings[point.id] = value}
                                    label="Target Point Type ID or Name"
                                    variant="standard"
                                    input$list="jumpchain-point-targets"
                                    class="w-100"
                                />
                            </div>
                        </div>
                    {/each}
                {/if}
            </div>

            <div class="jumpchain-section mb-2">
                <div class="jumpchain-section-title">Row / Choice Assignments</div>
                {#if jumpchainData.rows.length === 0}
                    <div class="jumpchain-muted-text">No selected entries found in this jumpchain file.</div>
                {:else}
                    {#each jumpchainData.rows as sourceRow}
                        <div class="jumpchain-row-map mb-2">
                            <div class="row g-2 align-items-center">
                                <div class="col-lg-5 col-md-12">
                                    <div class="jumpchain-source-label">
                                        <strong>{sourceRow.id}</strong> : {sourceRow.title || '(No Title)'}
                                        <span class="jumpchain-muted-text"> ({sourceRow.choices.length} selected)</span>
                                    </div>
                                </div>
                                <div class="col-lg-7 col-md-12">
                                    <Textfield
                                        bind:value={() => rowMappings[sourceRow.id] ?? '', (value) => rowMappings[sourceRow.id] = value}
                                        label="Target Row ID or Title"
                                        variant="standard"
                                        input$list="jumpchain-row-targets"
                                        class="w-100"
                                    />
                                </div>
                            </div>
                            <details class="jumpchain-choice-overrides mt-2">
                                <summary>Choice Overrides</summary>
                                <div class="pt-2">
                                    {#each sourceRow.choices as sourceChoice}
                                        <div class="jumpchain-choice-map row g-2 align-items-center mb-2">
                                            <div class="col-lg-6 col-md-12">
                                                <div class="jumpchain-source-label">
                                                    <code>{sourceChoice.id}</code> : {sourceChoice.title || '(No Title)'}
                                                    {#if sourceChoice.isAddon}
                                                        <span class="jumpchain-muted-text"> [Addon]</span>
                                                    {/if}
                                                    {#if sourceChoice.multiCount > 1}
                                                        <span class="jumpchain-muted-text"> [x{sourceChoice.multiCount}]</span>
                                                    {/if}
                                                </div>
                                            </div>
                                            <div class="col-lg-6 col-md-12">
                                                <Textfield
                                                    bind:value={() => choiceMappings[sourceChoice.key] ?? '', (value) => choiceMappings[sourceChoice.key] = value}
                                                    label="Override Target Row (Optional)"
                                                    variant="standard"
                                                    input$list="jumpchain-row-targets"
                                                    class="w-100"
                                                />
                                            </div>
                                        </div>
                                    {/each}
                                </div>
                            </details>
                        </div>
                    {/each}
                {/if}
            </div>
        {:else}
            <div class="jumpchain-muted-text">Upload a jumpchain JSON file to map and apply imported points/choices.</div>
        {/if}

        <datalist id="jumpchain-row-targets">
            {#each rowTargetOptions as target}
                <option value={target.id}>{target.title}</option>
            {/each}
        </datalist>
        <datalist id="jumpchain-point-targets">
            {#each pointTargetOptions as target}
                <option value={target.id}>{target.name}</option>
            {/each}
        </datalist>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<Dialog
    bind:open={exportMenuOpen}
    surface$style="width: min(760px, calc(100vw - 32px)); max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={() => exportMenuOpen = false}
>
    <Title class="dialog-title" tabindex={0}>
        Jumpchain Export Selection
    </Title>
    <Content class="pb-2">
        <Textfield
            bind:value={exportMenuSearch}
            label="Search Export Rules"
            variant="filled"
            class="w-100 mb-2"
        />
        {#if filteredExportOptions.length === 0}
            <div class="jumpchain-muted-text">No export rules match this search.</div>
        {:else}
            <div class="d-column gap-2">
                {#each filteredExportOptions as option}
                    <button
                        type="button"
                        class="jumpchain-export-option {selectedExportOptionId === option.id ? 'selected' : ''}"
                        onclickcapture={() => selectedExportOptionId = option.id}
                    >
                        <div class="fw-600">{option.name}</div>
                        {#if option.targetCyoaId}
                            <div class="jumpchain-muted-text small">Target CYOA: {option.targetCyoaId}</div>
                        {:else}
                            <div class="jumpchain-muted-text small">Manual mapping only</div>
                        {/if}
                    </button>
                {/each}
            </div>
        {/if}
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Cancel</Label>
        </Button>
        <Button action="" onclickcapture={confirmJumpchainExport}>
            <Label class="dialog-actions--btn">Export</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import Button, { Label, Icon as BtnIcon } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import type { ActivatedMap, Choice, JumpchainExportRule, JumpchainImportRule, PointType, Row } from '$lib/store/types';
    import {
        app as appRaw,
        activatedMap,
        checkAllScriptRequirements,
        checkRequirements,
        checkScriptRequirement,
        choiceMap,
        generateObjectId,
        getExpressionProxy,
        isElementVisible,
        jumpchainDialog,
        replaceText,
        snackbarVariables
    } from '$lib/store/store.svelte';

    let {
        open,
        onclose,
        autoOpenRequestId = 0,
        autoApplyOnFileLoad = false,
        onAutoFlowHandled = () => {}
    }: {
        open: boolean;
        onclose: () => void;
        autoOpenRequestId?: number;
        autoApplyOnFileLoad?: boolean;
        onAutoFlowHandled?: () => void;
    } = $props();

    type JumpchainPoint = {
        id: string;
        name: string;
        amount: number;
    };

    type JumpchainChoice = {
        key: string;
        id: string;
        title: string;
        text: string;
        image: string;
        imageSourceTooltip: string;
        template: number;
        isAddon: boolean;
        isSelectable: boolean;
        parentId: string;
        parentKey: string;
        parentTitle: string;
        multiCount: number;
    };

    type JumpchainRow = {
        id: string;
        title: string;
        choices: JumpchainChoice[];
    };

    type JumpchainData = {
        type: 'icc-remix-jumpchain';
        version: number;
        exportedAt: string;
        sourceTitle: string;
        sourceCyoaId: string;
        presetMappings: JumpchainPresetMapping[];
        points: JumpchainPoint[];
        rows: JumpchainRow[];
    };

    type JumpchainPresetMapping = {
        targetCyoaId: string;
        exportName: string;
        pointMappings: Record<string, string>;
        rowMappings: Record<string, string>;
        choiceMappings: Record<string, string>;
    };

    type JumpchainExportOption = {
        id: string;
        name: string;
        targetCyoaId: string;
        rule?: JumpchainExportRule;
    };

    type JumpchainMapping = {
        type: 'icc-remix-jumpchain-mapping';
        version: number;
        createdAt: string;
        pointMappings: Record<string, string>;
        rowMappings: Record<string, string>;
        choiceMappings: Record<string, string>;
    };

    let app = $derived(getExpressionProxy(appRaw));
    let jumpchainData = $state<JumpchainData | null>(null);
    let pointMappings = $state<Record<string, string>>({});
    let rowMappings = $state<Record<string, string>>({});
    let choiceMappings = $state<Record<string, string>>({});

    let jumpchainFileInput = $state<HTMLInputElement>();
    let mappingFileInput = $state<HTMLInputElement>();
    let jumpchainFiles: FileList | null = $state(null);
    let mappingFiles: FileList | null = $state(null);
    let lastAutoOpenRequestId = $state(0);
    let exportMenuOpen = $state(false);
    let exportMenuSearch = $state('');
    let selectedExportOptionId = $state('default');

    function openJumpchainFilePicker() {
        jumpchainFileInput?.click();
    }

    $effect(() => {
        jumpchainDialog.openFilePicker = openJumpchainFilePicker;
        return () => {
            if (jumpchainDialog.openFilePicker) {
                jumpchainDialog.openFilePicker = undefined;
            }
        };
    });

    $effect(() => {
        if (typeof window === 'undefined') return;
        const requestId = Number(autoOpenRequestId ?? 0);
        if (!Number.isFinite(requestId) || requestId <= 0) return;
        if (requestId === lastAutoOpenRequestId) return;
        lastAutoOpenRequestId = requestId;
        const timer = window.setTimeout(() => {
            openJumpchainFilePicker();
        }, 0);
        return () => window.clearTimeout(timer);
    });

    function isNormalRowTarget(row: Row | undefined): row is Row {
        if (!row) return false;
        return !row.isInfoRow && !row.isFreeForm && !row.isChoiceFreeForm;
    }

    let rowTargetOptions = $derived.by(() => {
        return (app.rows ?? []).filter(isNormalRowTarget).map((row) => {
            const resolved = getExpressionProxy(row);
            return {
                id: String(row.id ?? ''),
                title: stripHtml(String(replaceText(String(resolved.title ?? row.id ?? '')) || ''))
            };
        });
    });
    let pointTargetOptions = $derived.by(() => {
        return (app.pointTypes ?? []).map((point) => ({
            id: String(point.id ?? ''),
            name: String(point.name ?? '')
        }));
    });
    let jumpchainEntryCount = $derived.by(() => {
        if (!jumpchainData) return 0;
        let total = 0;
        for (let i = 0; i < jumpchainData.rows.length; i++) {
            total += jumpchainData.rows[i].choices.length;
        }
        return total;
    });
    let exportOptions = $derived.by<JumpchainExportOption[]>(() => {
        const options: JumpchainExportOption[] = [{
            id: 'default',
            name: 'Default Export',
            targetCyoaId: '',
        }];
        const rules = Array.isArray(app.jumpchainExportRules) ? app.jumpchainExportRules : [];
        for (let i = 0; i < rules.length; i++) {
            const rule = rules[i];
            if (!rule || typeof rule !== 'object') continue;
            const id = safeString(rule.id).trim() || `rule-${i + 1}`;
            const targetCyoaId = safeString(rule.targetCyoaId).trim();
            const exportName = safeString(rule.name).trim() || (targetCyoaId || `Rule ${i + 1}`);
            options.push({
                id,
                name: exportName,
                targetCyoaId,
                rule
            });
        }
        return options;
    });
    let filteredExportOptions = $derived.by<JumpchainExportOption[]>(() => {
        const query = normalizeLookup(exportMenuSearch);
        if (!query) return exportOptions;
        return exportOptions.filter((option) => {
            return normalizeLookup(option.name).includes(query) || normalizeLookup(option.targetCyoaId).includes(query);
        });
    });

    function notify(message: string) {
        snackbarVariables.labelText = message;
        snackbarVariables.isOpen = true;
    }

    function stripHtml(input: string): string {
        if (!input) return '';
        const div = document.createElement('div');
        div.innerHTML = input;
        return (div.textContent || '').trim();
    }

    function normalizeLookup(input: string): string {
        return stripHtml(input).replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function safeString(input: unknown): string {
        return typeof input === 'string' ? input : '';
    }

    function safeNumber(input: unknown, fallback = 0): number {
        const parsed = Number(input);
        return Number.isFinite(parsed) ? parsed : fallback;
    }

    function safeBoolean(input: unknown, fallback = false): boolean {
        if (typeof input === 'boolean') return input;
        if (typeof input === 'number') return input !== 0;
        if (typeof input === 'string') {
            const normalized = input.trim().toLowerCase();
            if (normalized === 'true' || normalized === '1' || normalized === 'yes' || normalized === 'on') return true;
            if (normalized === 'false' || normalized === '0' || normalized === 'no' || normalized === 'off' || normalized === '') return false;
        }
        return fallback;
    }

    function normalizeCount(input: unknown): number {
        const parsed = Math.floor(Math.abs(safeNumber(input, 1)));
        return parsed > 0 ? parsed : 1;
    }

    function makeChoiceKey(rowId: string, choiceId: string, index: number): string {
        return `${rowId}::${choiceId}::${index}`;
    }

    function makeParentLookupKey(rowId: string, choiceId: string): string {
        return `${rowId}::${choiceId}`;
    }

    const portableImageCache = new Map<string, Promise<string>>();

    function isExternalHttpUrl(input: string): boolean {
        if (!/^https?:\/\//i.test(input)) return false;
        try {
            if (typeof window === 'undefined') return false;
            return new URL(input).origin !== window.location.origin;
        } catch {
            return false;
        }
    }

    function blobToDataUrl(blob: Blob): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
        });
    }

    function xhrToDataUrl(src: string): Promise<string> {
        return new Promise((resolve) => {
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', src, true);
                xhr.responseType = 'blob';
                xhr.onload = async () => {
                    try {
                        // file:// loads often report status 0 in browsers.
                        const ok = xhr.status === 0 || (xhr.status >= 200 && xhr.status < 300);
                        if (!ok || !xhr.response) {
                            resolve('');
                            return;
                        }
                        const dataUrl = await blobToDataUrl(xhr.response);
                        resolve(typeof dataUrl === 'string' ? dataUrl : '');
                    } catch {
                        resolve('');
                    }
                };
                xhr.onerror = () => resolve('');
                xhr.send();
            } catch {
                resolve('');
            }
        });
    }

    function imageElementToDataUrl(src: string): Promise<string> {
        return new Promise((resolve) => {
            if (typeof Image === 'undefined' || typeof document === 'undefined') {
                resolve('');
                return;
            }
            const img = new Image();
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const w = Math.max(1, img.naturalWidth || img.width || 1);
                    const h = Math.max(1, img.naturalHeight || img.height || 1);
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        resolve('');
                        return;
                    }
                    ctx.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL('image/png'));
                } catch {
                    resolve('');
                }
            };
            img.onerror = () => resolve('');
            img.src = src;
        });
    }

    function normalizePortableImageKey(input: string): string {
        let normalized = safeString(input).trim();
        if (!normalized) return '';
        if (normalized.startsWith('./')) normalized = normalized.slice(2);
        if (normalized.startsWith('/')) normalized = normalized.slice(1);
        return normalized;
    }

    function getPortableImageFromProjectMap(input: string): string {
        const raw = safeString(input).trim();
        if (!raw) return '';
        const embeddedMap = (app as any)?.__portableImageMap;
        if (!embeddedMap || typeof embeddedMap !== 'object') return '';

        const candidates: string[] = [];
        const addCandidate = (value: string) => {
            const candidate = safeString(value).trim();
            if (!candidate || candidates.includes(candidate)) return;
            candidates.push(candidate);
        };

        addCandidate(raw);
        addCandidate(normalizePortableImageKey(raw));

        const withoutQuery = raw.split('#')[0].split('?')[0];
        addCandidate(withoutQuery);
        addCandidate(normalizePortableImageKey(withoutQuery));

        for (let i = 0; i < candidates.length; i++) {
            const key = candidates[i];
            const value = embeddedMap[key];
            if (typeof value === 'string' && value.startsWith('data:')) {
                return value;
            }
        }

        return '';
    }

    async function toPortableImageSource(input: string): Promise<string> {
        const source = safeString(input).trim();
        if (!source) return '';
        if (source.startsWith('data:')) return source;
        if (isExternalHttpUrl(source)) return source;

        const embedded = getPortableImageFromProjectMap(source);
        if (embedded.startsWith('data:')) return embedded;

        if (portableImageCache.has(source)) {
            return portableImageCache.get(source)!;
        }

        const work = (async () => {
            let converted = '';
            try {
                if (typeof fetch !== 'undefined') {
                    const res = await fetch(source);
                    if (res.ok) {
                        const blob = await res.blob();
                        converted = await blobToDataUrl(blob);
                    }
                }
            } catch {
                // Ignore and try fallback below.
            }

            if (converted.startsWith('data:')) return converted;
            converted = await xhrToDataUrl(source);
            if (converted.startsWith('data:')) return converted;
            converted = await imageElementToDataUrl(source);
            if (converted.startsWith('data:')) return converted;

            // Never export local/relative paths in jumpchain payloads.
            return '';
        })();

        portableImageCache.set(source, work);
        return work;
    }

    function normalizeStringRecord(recordLike: any): Record<string, string> {
        const output: Record<string, string> = {};
        if (!recordLike || typeof recordLike !== 'object') return output;
        const keys = Object.keys(recordLike);
        for (let i = 0; i < keys.length; i++) {
            const key = safeString(keys[i]);
            if (!key) continue;
            const value = safeString(recordLike[key]).trim();
            if (value) output[key] = value;
        }
        return output;
    }

    function parsePresetMappings(raw: any): JumpchainPresetMapping[] {
        const source = Array.isArray(raw) ? raw : [];
        const mappings: JumpchainPresetMapping[] = [];
        for (let i = 0; i < source.length; i++) {
            const item = source[i];
            if (!item || typeof item !== 'object') continue;
            const targetCyoaId = safeString(item.targetCyoaId).trim();
            if (!targetCyoaId) continue;
            const exportName = safeString(item.exportName).trim() || targetCyoaId;
            mappings.push({
                targetCyoaId,
                exportName,
                pointMappings: normalizeStringRecord(item.pointMappings),
                rowMappings: normalizeStringRecord(item.rowMappings),
                choiceMappings: normalizeStringRecord(item.choiceMappings)
            });
        }
        return mappings;
    }

    function findMatchingPresetMapping(data: JumpchainData): JumpchainPresetMapping | null {
        const targetCyoaId = safeString((app as any)?.jumpchainCyoaId).trim();
        if (!targetCyoaId || !Array.isArray(data.presetMappings) || data.presetMappings.length === 0) return null;
        for (let i = 0; i < data.presetMappings.length; i++) {
            const mapping = data.presetMappings[i];
            if (safeString(mapping.targetCyoaId).trim() === targetCyoaId) return mapping;
        }
        return null;
    }

    function buildPresetMappingFromImportRule(rule: JumpchainImportRule | undefined): JumpchainPresetMapping | null {
        if (!rule || typeof rule !== 'object') return null;
        const sourceCyoaId = safeString(rule.sourceCyoaId).trim();
        if (!sourceCyoaId) return null;

        const pointMappings: Record<string, string> = normalizeStringRecord(rule.pointMappings);
        const rowMappings: Record<string, string> = normalizeStringRecord(rule.rowMappings);
        const choiceMappings: Record<string, string> = normalizeStringRecord(rule.choiceMappings);
        const elements = Array.isArray((rule as any).elements) ? (rule as any).elements : [];
        for (let i = 0; i < elements.length; i++) {
            const element = elements[i];
            if (!element || typeof element !== 'object') continue;
            const sourceId = safeString(element.sourceId).trim();
            const targetId = safeString(element.targetId).trim();
            if (!sourceId || !targetId) continue;
            const elementType = safeString(element.elementType).trim();
            if (elementType === 'point') pointMappings[sourceId] = targetId;
            else if (elementType === 'choice') choiceMappings[sourceId] = targetId;
            else if (elementType === 'row') rowMappings[sourceId] = targetId;
        }

        const targetCyoaId = safeString((app as any)?.jumpchainCyoaId).trim();
        const exportName = safeString(rule.name).trim() || sourceCyoaId;
        return {
            targetCyoaId,
            exportName,
            pointMappings,
            rowMappings,
            choiceMappings
        };
    }

    function findMatchingImportRulePreset(data: JumpchainData): JumpchainPresetMapping | null {
        const sourceCyoaId = safeString(data.sourceCyoaId).trim();
        if (!sourceCyoaId) return null;
        const rules = Array.isArray((app as any)?.jumpchainImportRules) ? (app as any).jumpchainImportRules : [];
        for (let i = 0; i < rules.length; i++) {
            const rule = rules[i] as JumpchainImportRule;
            if (safeString(rule?.sourceCyoaId).trim() !== sourceCyoaId) continue;
            const mapped = buildPresetMappingFromImportRule(rule);
            if (mapped) return mapped;
        }
        return null;
    }

    function parseJumpchainData(raw: any): JumpchainData | null {
        if (!raw || typeof raw !== 'object') return null;

        const pointsSource = Array.isArray(raw.points) ? raw.points : [];
        const rowsSource = Array.isArray(raw.rows) ? raw.rows : [];

        const points: JumpchainPoint[] = pointsSource.map((point: any) => ({
            id: safeString(point?.id),
            name: safeString(point?.name),
            amount: safeNumber(point?.amount ?? point?.value ?? point?.startingSum, 0)
        })).filter((point) => point.id !== '');

        const rows: JumpchainRow[] = [];
        for (let i = 0; i < rowsSource.length; i++) {
            const row = rowsSource[i];
            const rowId = safeString(row?.id ?? row?.rowId);
            if (!rowId) continue;
            const rowTitle = safeString(row?.title ?? row?.rowTitle);
            const rowChoicesSource = Array.isArray(row?.choices) ? row.choices : [];
            const rowChoices: JumpchainChoice[] = [];

            for (let j = 0; j < rowChoicesSource.length; j++) {
                const choice = rowChoicesSource[j];
                const choiceId = safeString(choice?.id || `imported-${j + 1}`);
                rowChoices.push({
                    key: safeString(choice?.key) || makeChoiceKey(rowId, choiceId, j),
                    id: choiceId,
                    title: safeString(choice?.title ?? choice?.name),
                    text: safeString(choice?.text ?? choice?.description),
                    image: safeString(choice?.image),
                    imageSourceTooltip: safeString(choice?.imageSourceTooltip),
                    template: safeNumber(choice?.template, 1),
                    isAddon: Boolean(choice?.isAddon),
                    isSelectable: safeBoolean(choice?.isSelectable, true),
                    parentId: safeString(choice?.parentId),
                    parentKey: safeString(choice?.parentKey),
                    parentTitle: safeString(choice?.parentTitle),
                    multiCount: normalizeCount(choice?.multiCount ?? choice?.multiple)
                });
            }

            rows.push({
                id: rowId,
                title: rowTitle,
                choices: rowChoices
            });
        }

        return {
            type: 'icc-remix-jumpchain',
            version: safeNumber(raw.version, 1),
            exportedAt: safeString(raw.exportedAt) || new Date().toISOString(),
            sourceTitle: safeString(raw.sourceTitle ?? raw.source?.title),
            sourceCyoaId: safeString(raw.sourceCyoaId),
            presetMappings: parsePresetMappings(raw.presetMappings),
            points,
            rows
        };
    }

    function parseJumpchainMapping(raw: any): JumpchainMapping | null {
        if (!raw || typeof raw !== 'object') return null;
        const pointMappingsRaw = raw.pointMappings;
        const rowMappingsRaw = raw.rowMappings;
        const choiceMappingsRaw = raw.choiceMappings;
        if (
            typeof pointMappingsRaw !== 'object' || pointMappingsRaw === null
            || typeof rowMappingsRaw !== 'object' || rowMappingsRaw === null
            || typeof choiceMappingsRaw !== 'object' || choiceMappingsRaw === null
        ) {
            return null;
        }

        const normalizeMap = (mapObj: Record<string, unknown>) => {
            const normalized: Record<string, string> = {};
            const keys = Object.keys(mapObj);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                normalized[key] = safeString(mapObj[key]);
            }
            return normalized;
        };

        return {
            type: 'icc-remix-jumpchain-mapping',
            version: safeNumber(raw.version, 1),
            createdAt: safeString(raw.createdAt) || new Date().toISOString(),
            pointMappings: normalizeMap(pointMappingsRaw),
            rowMappings: normalizeMap(rowMappingsRaw),
            choiceMappings: normalizeMap(choiceMappingsRaw)
        };
    }

    function resolveTargetRow(ref: string): Row | undefined {
        const input = ref.trim();
        if (!input) return undefined;

        const rows = (app.rows ?? []).filter(isNormalRowTarget);
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].id === input) return rows[i];
        }

        const lookup = normalizeLookup(input);
        for (let i = 0; i < rows.length; i++) {
            const resolved = getExpressionProxy(rows[i]);
            const title = normalizeLookup(String(replaceText(String(resolved.title ?? rows[i].title ?? rows[i].id ?? '')) || ''));
            if (title && title === lookup) return rows[i];
        }

        return undefined;
    }

    function resolveTargetPoint(ref: string): PointType | undefined {
        const input = ref.trim();
        if (!input) return undefined;

        const points = app.pointTypes ?? [];
        for (let i = 0; i < points.length; i++) {
            if (points[i].id === input) return points[i];
        }

        const lookup = normalizeLookup(input);
        for (let i = 0; i < points.length; i++) {
            if (normalizeLookup(String(points[i].name ?? '')) === lookup) return points[i];
        }

        return undefined;
    }

    function initializeMappings(data: JumpchainData, preset: JumpchainPresetMapping | null = null) {
        const nextPointMappings: Record<string, string> = {};
        const nextRowMappings: Record<string, string> = {};
        const nextChoiceMappings: Record<string, string> = {};

        for (let i = 0; i < data.points.length; i++) {
            const source = data.points[i];
            const presetPoint = preset?.pointMappings?.[source.id] ?? '';
            nextPointMappings[source.id] = safeString(presetPoint);
        }

        for (let i = 0; i < data.rows.length; i++) {
            const source = data.rows[i];
            const presetRow = preset?.rowMappings?.[source.id] ?? '';
            nextRowMappings[source.id] = safeString(presetRow);

            for (let j = 0; j < source.choices.length; j++) {
                const sourceChoice = source.choices[j];
                const presetChoice = preset?.choiceMappings?.[sourceChoice.id] ?? '';
                nextChoiceMappings[sourceChoice.key] = safeString(presetChoice);
            }
        }

        pointMappings = nextPointMappings;
        rowMappings = nextRowMappings;
        choiceMappings = nextChoiceMappings;
    }

    function ensureRowStateConsistency() {
        const rows = app.rows ?? [];
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            for (let j = 0; j < row.objects.length; j++) {
                row.objects[j].index = j;
            }
            row.currentChoices = row.objects.filter((choice) => choice.isActive).length;
        }
    }

    function collectJumpchainExclusions() {
        const rowIds = new Set<string>();
        const choiceIds = new Set<string>();
        const exclusions = (app as any)?.jumpchainExclusions;
        if (exclusions && typeof exclusions === 'object') {
            const rowSource = Array.isArray(exclusions.rowIds) ? exclusions.rowIds : [];
            const choiceSource = Array.isArray(exclusions.choiceIds) ? exclusions.choiceIds : [];
            for (let i = 0; i < rowSource.length; i++) {
                const id = safeString(rowSource[i]).trim();
                if (id) rowIds.add(id);
            }
            for (let i = 0; i < choiceSource.length; i++) {
                const id = safeString(choiceSource[i]).trim();
                if (id) choiceIds.add(id);
            }

            const groupSource = Array.isArray(exclusions.groupIds) ? exclusions.groupIds : [];
            const excludedGroupIds = new Set<string>();
            for (let i = 0; i < groupSource.length; i++) {
                const id = safeString(groupSource[i]).trim();
                if (id) excludedGroupIds.add(id);
            }
            if (excludedGroupIds.size > 0 && Array.isArray(app.groups)) {
                for (let i = 0; i < app.groups.length; i++) {
                    const group = app.groups[i] as any;
                    if (!group || !excludedGroupIds.has(safeString(group.id).trim())) continue;
                    const groupElements = Array.isArray(group.elements) ? group.elements : [];
                    for (let j = 0; j < groupElements.length; j++) {
                        const id = safeString(groupElements[j]).trim();
                        if (id) choiceIds.add(id);
                    }
                    const groupRows = Array.isArray(group.rowElements) ? group.rowElements : [];
                    for (let j = 0; j < groupRows.length; j++) {
                        const id = safeString(groupRows[j]).trim();
                        if (id) rowIds.add(id);
                    }
                }
            }
        }
        return { rowIds, choiceIds };
    }

    function addonRequirementsMetForExport(addon: any, parentChoice: any): boolean {
        return checkRequirements(addon.requireds)
            && checkAllScriptRequirements(addon, activatedMap, parentChoice)
            && (!addon.requirementScript || checkScriptRequirement(addon.requirementScript, activatedMap, parentChoice));
    }

    function shouldExportAddon(addon: any, parentChoice: any): boolean {
        if (!isElementVisible(addon)) return false;
        if (app.showAllAddons > 0) return true;
        if (addon.hideAddon && !parentChoice.isActive) return false;
        if (addon.showAddon) return true;
        return addonRequirementsMetForExport(addon, parentChoice);
    }

    function buildPresetMappingFromRule(
        rule: JumpchainExportRule | undefined,
        exportedPointIds: Set<string>,
        exportedRowIds: Set<string>,
        exportedChoiceIds: Set<string>
    ): JumpchainPresetMapping | null {
        if (!rule || typeof rule !== 'object') return null;
        const targetCyoaId = safeString(rule.targetCyoaId).trim();
        if (!targetCyoaId) return null;
        const exportName = safeString(rule.name).trim() || targetCyoaId;

        const pointMappings: Record<string, string> = {};
        const rowMappings: Record<string, string> = {};
        const choiceMappings: Record<string, string> = {};
        const rawPointMappings = (rule.pointMappings && typeof rule.pointMappings === 'object') ? rule.pointMappings : {};
        const rawRowMappings = (rule.rowMappings && typeof rule.rowMappings === 'object') ? rule.rowMappings : {};
        const rawChoiceMappings = (rule.choiceMappings && typeof rule.choiceMappings === 'object') ? rule.choiceMappings : {};

        const pointKeys = Object.keys(rawPointMappings);
        for (let i = 0; i < pointKeys.length; i++) {
            const key = pointKeys[i];
            if (!exportedPointIds.has(key)) continue;
            const mappedTarget = safeString((rawPointMappings as any)[key]).trim();
            if (mappedTarget) pointMappings[key] = mappedTarget;
        }

        const rowKeys = Object.keys(rawRowMappings);
        for (let i = 0; i < rowKeys.length; i++) {
            const key = rowKeys[i];
            if (!exportedRowIds.has(key)) continue;
            const mappedTarget = safeString((rawRowMappings as any)[key]).trim();
            if (mappedTarget) rowMappings[key] = mappedTarget;
        }

        const choiceKeys = Object.keys(rawChoiceMappings);
        for (let i = 0; i < choiceKeys.length; i++) {
            const key = choiceKeys[i];
            if (!exportedChoiceIds.has(key)) continue;
            const mappedTarget = safeString((rawChoiceMappings as any)[key]).trim();
            if (mappedTarget) choiceMappings[key] = mappedTarget;
        }

        return {
            targetCyoaId,
            exportName,
            pointMappings,
            rowMappings,
            choiceMappings
        };
    }

    function removePreviousJumpchainImports() {
        const rows = app.rows ?? [];
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            for (let j = row.objects.length - 1; j >= 0; j--) {
                const choice = row.objects[j] as Choice;
                if (!choice.jumpchainImported) continue;

                activatedMap.delete(choice.id);
                choiceMap.delete(choice.id);
                row.objects.splice(j, 1);
            }
            for (let j = 0; j < row.objects.length; j++) {
                const choice = row.objects[j] as Choice;
                if (!Array.isArray(choice.addons) || choice.addons.length === 0) continue;
                for (let k = choice.addons.length - 1; k >= 0; k--) {
                    const addon = choice.addons[k] as any;
                    if (!addon.jumpchainImported) continue;
                    activatedMap.delete(addon.id);
                    choiceMap.delete(addon.id);
                    choice.addons.splice(k, 1);
                }
            }
        }
        ensureRowStateConsistency();
    }

    function buildImportedChoice(sourceRow: JumpchainRow, sourceChoice: JumpchainChoice, targetRow: Row): Choice {
        const id = generateObjectId(0, app.objectIdLength);
        const multiCount = normalizeCount(sourceChoice.multiCount);

        const importedChoice: Choice = {
            index: targetRow.objects.length,
            id,
            title: sourceChoice.title || sourceChoice.id,
            text: sourceChoice.text || '',
            debugTitle: '',
            image: sourceChoice.image || '',
            imageSourceTooltip: sourceChoice.imageSourceTooltip || '',
            template: Number.isFinite(sourceChoice.template) && sourceChoice.template > 0 ? sourceChoice.template : app.defaultChoiceTemplate,
            objectWidth: app.defaultChoiceWidth ?? '',
            isActive: true,
            multipleUseVariable: multiCount > 1 ? multiCount : 0,
            initMultipleTimesMinus: 0,
            selectedThisManyTimesProp: multiCount,
            requireds: [],
            addons: [],
            scores: [],
            groups: [],
            objectDesignGroups: [],
            selectOnce: true,
            forcedActivated: true,
            notDeselectedByClean: true
        };

        if (multiCount > 1) {
            importedChoice.isSelectableMultiple = true;
            importedChoice.isMultipleUseVariable = true;
            importedChoice.numMultipleTimesMinus = 0;
            importedChoice.numMultipleTimesPluss = multiCount;
        }

        importedChoice.jumpchainImported = true;
        importedChoice.jumpchainImportedMeta = {
            sourceRowId: sourceRow.id,
            sourceChoiceId: sourceChoice.id,
            sourceIsAddon: sourceChoice.isAddon,
            sourceParentId: sourceChoice.parentId,
            sourceParentTitle: sourceChoice.parentTitle,
            sourceMultiple: multiCount
        };

        return importedChoice;
    }

    function buildImportedAddon(sourceRow: JumpchainRow, sourceChoice: JumpchainChoice, parentChoice: Choice): any {
        const id = generateObjectId(0, app.objectIdLength);
        const multiCount = normalizeCount(sourceChoice.multiCount);
        const addonIsSelectable = safeBoolean(sourceChoice.isSelectable, true);

        const importedAddon: any = {
            id,
            title: sourceChoice.title || sourceChoice.id,
            text: sourceChoice.text || '',
            image: sourceChoice.image || '',
            imageSourceTooltip: sourceChoice.imageSourceTooltip || '',
            template: Number.isFinite(sourceChoice.template) && sourceChoice.template > 0 ? sourceChoice.template : app.defaultAddonTemplate,
            requireds: [],
            parentId: parentChoice.id,
            isSelectable: addonIsSelectable,
            isActive: true,
            scores: [],
            multipleUseVariable: addonIsSelectable && multiCount > 1 ? multiCount : 0,
            selectOnce: true,
            forcedActivated: true,
            notDeselectedByClean: true
        };

        if (addonIsSelectable && multiCount > 1) {
            importedAddon.isSelectableMultiple = true;
            importedAddon.isMultipleUseVariable = true;
            importedAddon.numMultipleTimesMinus = 0;
            importedAddon.numMultipleTimesPluss = multiCount;
        }

        importedAddon.jumpchainImported = true;
        importedAddon.jumpchainImportedMeta = {
            sourceRowId: sourceRow.id,
            sourceChoiceId: sourceChoice.id,
            sourceIsAddon: true,
            sourceParentId: sourceChoice.parentId,
            sourceParentTitle: sourceChoice.parentTitle,
            sourceMultiple: multiCount
        };

        return importedAddon;
    }

    function applyJumpchain() {
        if (!jumpchainData) {
            notify('Upload a jumpchain file first.');
            return;
        }

        removePreviousJumpchainImports();

        let appliedPoints = 0;
        for (let i = 0; i < jumpchainData.points.length; i++) {
            const point = jumpchainData.points[i];
            const targetRef = pointMappings[point.id] ?? '';
            const targetPoint = resolveTargetPoint(targetRef);
            if (!targetPoint) continue;

            targetPoint.startingSum += point.amount;
            appliedPoints++;
        }

        let importedChoices = 0;
        let skippedChoices = 0;

        for (let i = 0; i < jumpchainData.rows.length; i++) {
            const sourceRow = jumpchainData.rows[i];
            const defaultRowTarget = rowMappings[sourceRow.id] ?? '';
            const importedByKey = new Map<string, { choice: Choice; row: Row }>();
            const importedById = new Map<string, { choice: Choice; row: Row }>();

            for (let j = 0; j < sourceRow.choices.length; j++) {
                const sourceChoice = sourceRow.choices[j];
                if (sourceChoice.isAddon) continue;
                const overrideTarget = choiceMappings[sourceChoice.key] ?? '';
                const resolvedTarget = resolveTargetRow(overrideTarget || defaultRowTarget);
                if (!resolvedTarget) {
                    skippedChoices++;
                    continue;
                }

                const importedChoice = buildImportedChoice(sourceRow, sourceChoice, resolvedTarget);
                resolvedTarget.objects.push(importedChoice);
                choiceMap.set(importedChoice.id, { choice: importedChoice, row: resolvedTarget });
                activatedMap.set(importedChoice.id, { multiple: importedChoice.multipleUseVariable > 1 ? importedChoice.multipleUseVariable : 0 });
                importedByKey.set(sourceChoice.key, { choice: importedChoice, row: resolvedTarget });
                importedById.set(makeParentLookupKey(sourceRow.id, sourceChoice.id), { choice: importedChoice, row: resolvedTarget });
                importedChoices++;
            }

            for (let j = 0; j < sourceRow.choices.length; j++) {
                const sourceChoice = sourceRow.choices[j];
                if (!sourceChoice.isAddon) continue;
                const overrideTarget = choiceMappings[sourceChoice.key] ?? '';
                const resolvedTarget = resolveTargetRow(overrideTarget || defaultRowTarget);
                if (!resolvedTarget) {
                    skippedChoices++;
                    continue;
                }

                const parentByKey = sourceChoice.parentKey ? importedByKey.get(sourceChoice.parentKey) : undefined;
                const parentById = importedById.get(makeParentLookupKey(sourceRow.id, sourceChoice.parentId));
                const parentImport = parentByKey ?? parentById;
                const shouldAttachToParent = parentImport && (overrideTarget.trim() === '' || parentImport.row.id === resolvedTarget.id);

                if (shouldAttachToParent && parentImport) {
                    const importedAddon = buildImportedAddon(sourceRow, sourceChoice, parentImport.choice);
                    parentImport.choice.addons.push(importedAddon);
                    choiceMap.set(importedAddon.id, { choice: importedAddon, row: parentImport.row });
                    activatedMap.set(importedAddon.id, { multiple: importedAddon.multipleUseVariable > 1 ? importedAddon.multipleUseVariable : 0 });
                    importedChoices++;
                    continue;
                }

                const importedChoice = buildImportedChoice(sourceRow, sourceChoice, resolvedTarget);
                resolvedTarget.objects.push(importedChoice);
                choiceMap.set(importedChoice.id, { choice: importedChoice, row: resolvedTarget });
                activatedMap.set(importedChoice.id, { multiple: importedChoice.multipleUseVariable > 1 ? importedChoice.multipleUseVariable : 0 });
                importedChoices++;
            }
        }

        ensureRowStateConsistency();
        notify(`Jumpchain applied. Imported ${importedChoices} entries, mapped ${appliedPoints} point types${skippedChoices > 0 ? `, skipped ${skippedChoices} unmapped entries` : ''}.`);
    }

    function downloadJson(data: any, filename: string) {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
    }

    async function buildCurrentJumpchainData(exportRule?: JumpchainExportRule): Promise<JumpchainData> {
        const pointPayload: JumpchainPoint[] = [];
        const exportedPointIds = new Set<string>();
        for (let i = 0; i < app.pointTypes.length; i++) {
            const point = app.pointTypes[i];
            const amount = safeNumber(point.startingSum, 0);
            if (amount > 0) {
                const pointId = String(point.id ?? '');
                if (pointId !== '') exportedPointIds.add(pointId);
                pointPayload.push({
                    id: pointId,
                    name: String(point.name ?? ''),
                    amount
                });
            }
        }

        const exclusions = collectJumpchainExclusions();
        const exportedRowIds = new Set<string>();
        const exportedChoiceIds = new Set<string>();
        const rowPayloadMap = new Map<string, JumpchainRow>();
        for (let i = 0; i < app.rows.length; i++) {
            const sourceRow = app.rows[i];
            const resolvedRow = getExpressionProxy(sourceRow);
            const rowId = String(sourceRow.id ?? '');
            if (!rowId) continue;
            if (exclusions.rowIds.has(rowId)) continue;

            const ensureRowPayload = () => {
                if (!rowPayloadMap.has(rowId)) {
                    rowPayloadMap.set(rowId, {
                        id: rowId,
                        title: String(replaceText(String(resolvedRow.title ?? sourceRow.id ?? ''), sourceRow) || ''),
                        choices: []
                    });
                }
                return rowPayloadMap.get(rowId)!;
            };

            for (let j = 0; j < sourceRow.objects.length; j++) {
                const rawChoice = sourceRow.objects[j] as any;
                const rawChoiceId = String(rawChoice.id ?? '');
                if (!rawChoiceId || exclusions.choiceIds.has(rawChoiceId)) continue;
                if (!isElementVisible(rawChoice)) continue;
                if (!rawChoice.isActive) continue;
                const resolvedChoice = getExpressionProxy(rawChoice);
                const activeData = activatedMap.get(String(rawChoice.id ?? ''));
                const rowPayload = ensureRowPayload();
                exportedRowIds.add(rowId);
                const parentKey = '';
                const multiCount = resolvedChoice.isSelectableMultiple && resolvedChoice.isMultipleUseVariable
                    ? normalizeCount(resolvedChoice.multipleUseVariable)
                    : (typeof activeData?.multiple === 'number' && activeData.multiple !== 0 ? normalizeCount(activeData.multiple) : 1);
                const choiceKey = makeChoiceKey(rowId, String(resolvedChoice.id ?? rawChoice.id ?? `choice-${j}`), rowPayload.choices.length);
                const parentTitle = '';
                const choiceImage = await toPortableImageSource(String(resolvedChoice.image ?? ''));
                exportedChoiceIds.add(rawChoiceId);

                rowPayload.choices.push({
                    key: choiceKey,
                    id: String(resolvedChoice.id ?? rawChoice.id ?? ''),
                    title: String(replaceText(String(resolvedChoice.title ?? resolvedChoice.id ?? ''), rawChoice) || ''),
                    text: String(replaceText(String(resolvedChoice.text ?? ''), rawChoice) || ''),
                    image: choiceImage,
                    imageSourceTooltip: String(resolvedChoice.imageSourceTooltip ?? ''),
                    template: safeNumber(resolvedChoice.template, 1),
                    isAddon: false,
                    isSelectable: false,
                    parentId: '',
                    parentKey,
                    parentTitle,
                    multiCount
                });

                if (!Array.isArray(rawChoice.addons) || rawChoice.addons.length === 0) continue;
                for (let k = 0; k < rawChoice.addons.length; k++) {
                    const rawAddon = rawChoice.addons[k] as any;
                    const rawAddonId = String(rawAddon?.id ?? '');
                    if (rawAddonId && exclusions.choiceIds.has(rawAddonId)) continue;
                    if (!shouldExportAddon(rawAddon, rawChoice)) continue;
                    const addonIsSelectable = safeBoolean(rawAddon?.isSelectable, false);
                    if (addonIsSelectable && !rawAddon?.isActive) continue;
                    const resolvedAddon = getExpressionProxy(rawAddon);
                    const addonActiveData = activatedMap.get(String(rawAddon.id ?? ''));
                    const resolvedAddonId = String(resolvedAddon.id ?? rawAddon.id ?? `addon-${j}-${k}`) || `addon-${j}-${k}`;
                    if (exclusions.choiceIds.has(resolvedAddonId)) continue;
                    const addonMultiCount = resolvedAddon.isSelectableMultiple && resolvedAddon.isMultipleUseVariable
                        ? normalizeCount(resolvedAddon.multipleUseVariable)
                        : (typeof addonActiveData?.multiple === 'number' && addonActiveData.multiple !== 0 ? normalizeCount(addonActiveData.multiple) : 1);
                    const addonImage = await toPortableImageSource(String(resolvedAddon.image ?? ''));

                    rowPayload.choices.push({
                        key: makeChoiceKey(rowId, resolvedAddonId, rowPayload.choices.length),
                        id: resolvedAddonId,
                        title: String(replaceText(String(resolvedAddon.title ?? resolvedAddon.id ?? ''), rawAddon) || ''),
                        text: String(replaceText(String(resolvedAddon.text ?? ''), rawAddon) || ''),
                        image: addonImage,
                        imageSourceTooltip: String(resolvedAddon.imageSourceTooltip ?? ''),
                        template: safeNumber(resolvedAddon.template, app.defaultAddonTemplate ?? 1),
                        isAddon: true,
                        isSelectable: addonIsSelectable,
                        parentId: String(resolvedChoice.id ?? rawChoice.id ?? ''),
                        parentKey: choiceKey,
                        parentTitle: String(replaceText(String(resolvedChoice.title ?? resolvedChoice.id ?? ''), rawChoice) || ''),
                        multiCount: addonMultiCount
                    });
                    exportedChoiceIds.add(rawAddonId || resolvedAddonId);
                }
            }
        }

        const presetMappings: JumpchainPresetMapping[] = [];
        const presetMapping = buildPresetMappingFromRule(exportRule, exportedPointIds, exportedRowIds, exportedChoiceIds);
        if (presetMapping) presetMappings.push(presetMapping);

        return {
            type: 'icc-remix-jumpchain',
            version: 1,
            exportedAt: new Date().toISOString(),
            sourceTitle: String(app.exportSiteTitle || ''),
            sourceCyoaId: safeString((app as any)?.jumpchainCyoaId).trim(),
            presetMappings,
            points: pointPayload,
            rows: Array.from(rowPayloadMap.values())
        };
    }

    function timestampName(): string {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mi = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}_${hh}-${mi}-${ss}`;
    }

    async function exportCurrentAsJumpchain(exportRule?: JumpchainExportRule) {
        const payload = await buildCurrentJumpchainData(exportRule);
        downloadJson(payload, `Jumpchain_Export_${timestampName()}.json`);
        notify('Jumpchain export downloaded.');
    }

    function openJumpchainExportMenu() {
        if (exportOptions.length <= 1) {
            exportCurrentAsJumpchain();
            return;
        }
        exportMenuSearch = '';
        selectedExportOptionId = 'default';
        exportMenuOpen = true;
    }

    function confirmJumpchainExport() {
        const selectedOption = exportOptions.find((option) => option.id === selectedExportOptionId);
        exportCurrentAsJumpchain(selectedOption?.rule);
        exportMenuOpen = false;
    }

    function exportMappingJson() {
        if (!jumpchainData) {
            notify('Upload a jumpchain file first.');
            return;
        }

        const payload: JumpchainMapping = {
            type: 'icc-remix-jumpchain-mapping',
            version: 1,
            createdAt: new Date().toISOString(),
            pointMappings: { ...pointMappings },
            rowMappings: { ...rowMappings },
            choiceMappings: { ...choiceMappings }
        };
        downloadJson(payload, `Jumpchain_Mapping_${timestampName()}.json`);
        notify('Jumpchain mapping downloaded.');
    }

    async function loadJumpchainFile(fileList: FileList | null) {
        if (!fileList || fileList.length === 0) return;
        const shouldAutoApply = !!autoApplyOnFileLoad && Number(autoOpenRequestId ?? 0) > 0;
        let shouldClearAutoFlow = shouldAutoApply;
        try {
            const text = await fileList[0].text();
            const parsed = JSON.parse(text);
            const normalized = parseJumpchainData(parsed);
            if (!normalized) {
                notify('Invalid jumpchain file.');
                return;
            }

            jumpchainData = normalized;
            const matchedPreset = findMatchingPresetMapping(normalized);
            const matchedImportRule = matchedPreset ? null : findMatchingImportRulePreset(normalized);
            initializeMappings(normalized, matchedPreset ?? matchedImportRule);
            const hasAutoMappings = !!matchedPreset || !!matchedImportRule;
            if (shouldAutoApply && hasAutoMappings) {
                applyJumpchain();
                onclose();
                return;
            }
            if (shouldAutoApply && !hasAutoMappings) {
                jumpchainDialog.currentDialog = 'appJumpchain';
                jumpchainDialog.autoApplyOnFileLoad = false;
                shouldClearAutoFlow = false;
            }
            if (matchedPreset) notify(`Jumpchain data loaded. Applied preset mapping "${matchedPreset.exportName}".`);
            else if (matchedImportRule) notify(`Jumpchain data loaded. Applied import rule mapping "${matchedImportRule.exportName}".`);
            else notify('Jumpchain data loaded.');
        } catch (error) {
            notify('Failed to read jumpchain file.');
            console.error(error);
        } finally {
            if (shouldClearAutoFlow) onAutoFlowHandled();
            if (jumpchainFileInput) jumpchainFileInput.value = '';
            jumpchainFiles = null;
        }
    }

    async function loadMappingFile(fileList: FileList | null) {
        if (!fileList || fileList.length === 0) return;
        if (!jumpchainData) {
            notify('Load a jumpchain file before loading a mapping.');
            if (mappingFileInput) mappingFileInput.value = '';
            mappingFiles = null;
            return;
        }

        try {
            const text = await fileList[0].text();
            const parsed = JSON.parse(text);
            const normalized = parseJumpchainMapping(parsed);
            if (!normalized) {
                notify('Invalid mapping file.');
                return;
            }

            pointMappings = { ...pointMappings, ...normalized.pointMappings };
            rowMappings = { ...rowMappings, ...normalized.rowMappings };
            choiceMappings = { ...choiceMappings, ...normalized.choiceMappings };
            notify('Jumpchain mapping loaded.');
        } catch (error) {
            notify('Failed to read mapping file.');
            console.error(error);
        } finally {
            if (mappingFileInput) mappingFileInput.value = '';
            mappingFiles = null;
        }
    }
</script>

<style>
    .jumpchain-summary {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 12px;
    }

    .jumpchain-section-title {
        font-weight: 600;
        margin-bottom: 8px;
    }

    .jumpchain-row-map {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 8px 10px;
    }

    .jumpchain-row-map summary {
        cursor: pointer;
        user-select: none;
    }

    .jumpchain-choice-overrides summary {
        cursor: pointer;
        user-select: none;
    }

    .jumpchain-choice-map {
        border: 1px dashed rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        padding: 8px;
    }

    .jumpchain-source-label {
        overflow-wrap: anywhere;
        word-break: break-word;
    }
    .jumpchain-muted-text {
        color: var(--app-text-secondary, rgba(127, 127, 127, 0.9));
    }
    .jumpchain-export-option {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        background: transparent;
        padding: 10px;
        text-align: left;
        width: 100%;
        cursor: pointer;
    }
    .jumpchain-export-option.selected {
        border-color: rgba(76, 175, 80, 0.85);
        box-shadow: 0 0 0 1px rgba(76, 175, 80, 0.5) inset;
    }
    .fw-600 {
        font-weight: 600;
    }
    .small {
        font-size: 0.85rem;
    }
</style>

<Dialog
    bind:open
    surface$style="width: 680px; max-width: calc(100vw - 32px);"
    scrimClickAction={isTranslating ? '' : 'close'}
    escapeKeyAction={isTranslating ? '' : 'close'}
    onSMUIDialogClosed={() => {
        if (!isTranslating) onclose();
    }}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Auto Translate CYOA
    </Title>
    <Content>
        <div class="container-fluid p-0">
            <div class="row gy-3">
                <div class="col-12">
                    <Select bind:value={currentLanguage} label="Current Language" variant="standard" disabled={isTranslating}>
                        {#each languageOptions as option (option.value)}
                            <Option value={option.value}>{option.label}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-12">
                    <Select bind:value={translateToLanguage} label="Translate To" variant="standard" disabled={isTranslating}>
                        {#each languageOptions as option (option.value)}
                            <Option value={option.value}>{option.label}</Option>
                        {/each}
                    </Select>
                </div>
                <div class="col-12 translation-action-col">
                    {#if isTranslating}
                        <div class="translation-progress-wrap">
                            <div class="translation-progress-meta">
                                <span>Translation Progress</span>
                                <span>{Math.round(translationProgress * 100)}%</span>
                            </div>
                            <div class="translation-progress-track">
                                <div class="translation-progress-fill" style={`width: ${Math.max(0, Math.min(100, translationProgress * 100))}%;`}></div>
                            </div>
                        </div>
                    {/if}

                    <Button onclickcapture={onStartCancelClick} variant="raised" class={isTranslating ? 'translation-cancel-btn' : ''}>
                        <Label>{isTranslating ? 'Cancel Translation' : 'Start Translation'}</Label>
                    </Button>

                    <div class="translation-custom-workers-wrap">
                        <div class="d-block mb-1"><b>Custom Translation Workers</b></div>
                        <div class="translation-custom-workers-add-row">
                            <input
                                type="text"
                                class="translation-custom-workers-input"
                                placeholder="https://your-worker.example/translate"
                                bind:value={translationCustomWorkerDraft}
                                disabled={isTranslating}
                                onkeydown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        addCustomTranslationWorker();
                                    }
                                }}
                            >
                            <Button onclick={addCustomTranslationWorker} variant="raised" class="translation-workers-add-btn" disabled={isTranslating}>
                                <Label>Add Worker</Label>
                            </Button>
                        </div>
                        {#if translationCustomWorkers.length > 0}
                            <div class="translation-custom-workers-list mt-2">
                                {#each translationCustomWorkers as worker, index (worker)}
                                    <div class="translation-custom-workers-item">
                                        <code>{worker}</code>
                                        <Button onclick={() => removeCustomTranslationWorker(index)} variant="raised" class="translation-workers-delete-btn" disabled={isTranslating}>
                                            <Label>Delete</Label>
                                        </Button>
                                    </div>
                                {/each}
                            </div>
                        {:else}
                            <small class="d-block text-left mt-2 translation-custom-workers-empty">No custom translation workers added yet.</small>
                        {/if}
                        <small class="d-block text-left mt-1">
                            This feature works best in Chrome due to Chrome's built in translate AI
                        </small>
                    </div>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close" disabled={isTranslating}>
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<Dialog
    class="translation-confirm-dialog"
    bind:open={showTranslateWarning}
    surface$style="width: 820px; max-width: calc(100vw - 32px);"
    scrimClickAction={isTranslating ? '' : 'close'}
    escapeKeyAction={isTranslating ? '' : 'close'}
    onSMUIDialogClosed={() => {
        if (!isTranslating) showTranslateWarning = false;
    }}
>
    <Title class="dialog-title" tabindex={0}>
        Confirm Translation
    </Title>
    <Content>
        Warning! Using the translation feature here will replace most text in the CYOA with another language. Make sure you want to do this before pressing "Continue".
    </Content>
    <Actions class="translation-confirm-actions">
        <Button onclickcapture={() => showTranslateWarning = false} disabled={isTranslating}>
            <Label class="dialog-actions--btn">Cancel Translate</Label>
        </Button>
        <Button onclickcapture={startTranslation} variant="raised" disabled={isTranslating}>
            <Label class="dialog-actions--btn">Continue</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import { onDestroy, onMount, tick } from 'svelte';
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Select, { Option } from '$lib/custom/select';
    import { app, snackbarVariables } from '$lib/store/store.svelte';

    type LanguageOption = {
        value: string;
        label: string;
    };
    type TranslationTask = {
        get: () => string;
        set: (value: string) => void;
        protectRefs: boolean;
    };
    type TranslationProviderContext = {
        from: string;
        to: string;
        customWorkerOrder: string[];
        appWorkerOrder: string[];
        libreMirrors: string[];
        browserTranslator: any | null;
        browserTranslatorReady: boolean;
        cache: Map<string, string | null>;
    };

    const TOKEN_PATTERN = /\{\/[^/]+\/\}|&\/[^/]+\/&|&amp;\/[^/]+\/&amp;|\?\/[^/]+\/\?|\[\/[^/]+\/\]|\{[^{}\/]+\}/g;
    const PLACEHOLDER_MARKER = '#$^^^$#';
    const translationSettingsStorageKey = 'iccTranslationSettings';
    const translationWorkerRuntimeListPath = `${import.meta.env.BASE_URL || '/'}translate_worker_list.txt`;
    const translationRequestTimeoutMs = 8000;
    const translationLibreMirrorsFallback = [
        'https://translate.cutie.dating',
        'https://translate.fedilab.app'
    ];

    const languageOptions: LanguageOption[] = [
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
        { value: 'fr', label: 'French' },
        { value: 'de', label: 'German' },
        { value: 'it', label: 'Italian' },
        { value: 'pt', label: 'Portuguese' },
        { value: 'ru', label: 'Russian' },
        { value: 'uk', label: 'Ukrainian' },
        { value: 'pl', label: 'Polish' },
        { value: 'tr', label: 'Turkish' },
        { value: 'ar', label: 'Arabic' },
        { value: 'he', label: 'Hebrew' },
        { value: 'fa', label: 'Persian' },
        { value: 'hi', label: 'Hindi' },
        { value: 'bn', label: 'Bengali' },
        { value: 'ur', label: 'Urdu' },
        { value: 'ja', label: 'Japanese' },
        { value: 'ko', label: 'Korean' },
        { value: 'zh', label: 'Chinese (Simplified)' },
        { value: 'zh-TW', label: 'Chinese (Traditional)' },
        { value: 'vi', label: 'Vietnamese' },
        { value: 'th', label: 'Thai' },
        { value: 'id', label: 'Indonesian' },
        { value: 'ms', label: 'Malay' },
        { value: 'nl', label: 'Dutch' },
        { value: 'sv', label: 'Swedish' },
        { value: 'no', label: 'Norwegian' },
        { value: 'fi', label: 'Finnish' },
        { value: 'cs', label: 'Czech' },
        { value: 'ro', label: 'Romanian' },
        { value: 'hu', label: 'Hungarian' },
        { value: 'el', label: 'Greek' }
    ];

    let { open, onclose }: { open: boolean; onclose: () => void; } = $props();

    let currentLanguage = $state('en');
    let translateToLanguage = $state('es');
    let translationCustomWorkers = $state<string[]>([]);
    let translationCustomWorkerDraft = $state('');
    let isTranslating = $state(false);
    let showTranslateWarning = $state(false);
    let translationProgress = $state(0);

    let translationRunToken = 0;

    function onStartCancelClick() {
        if (isTranslating) {
            cancelTranslation();
            return;
        }

        showTranslateWarning = true;
    }

    function startTranslation() {
        showTranslateWarning = false;

        if (translateToLanguage === '') {
            snackbarVariables.labelText = 'Select a target language first.';
            snackbarVariables.isOpen = true;
            return;
        }

        if (currentLanguage === translateToLanguage) {
            snackbarVariables.labelText = 'Current and target language are the same.';
            snackbarVariables.isOpen = true;
            return;
        }

        const nextToken = translationRunToken + 1;
        translationRunToken = nextToken;
        isTranslating = true;
        translationProgress = 0;
        void runTranslation(nextToken);
    }

    function cancelTranslation() {
        translationRunToken += 1;
        isTranslating = false;
        snackbarVariables.labelText = 'Translation canceled.';
        snackbarVariables.isOpen = true;
    }

    function enqueueStringField(tasks: TranslationTask[], entity: any, key: string, protectRefs = true) {
        if (!entity || typeof entity !== 'object') return;
        if (typeof entity[key] !== 'string') return;
        if (entity[key].trim().length === 0) return;
        tasks.push({
            get: () => (typeof entity[key] === 'string' ? entity[key] : ''),
            set: (value: string) => entity[key] = value,
            protectRefs
        });
    }

    function enqueueRequirementScript(tasks: TranslationTask[], script: any) {
        if (!script || typeof script !== 'object') return;
        enqueueStringField(tasks, script, 'beforeText', true);
        enqueueStringField(tasks, script, 'afterText', true);
        enqueueStringField(tasks, script, 'customText', true);
    }

    function enqueueRequirementScripts(tasks: TranslationTask[], entity: any) {
        if (!entity || typeof entity !== 'object') return;
        if (entity.requirementScript) enqueueRequirementScript(tasks, entity.requirementScript);
        if (Array.isArray(entity.requirementScripts)) {
            for (const script of entity.requirementScripts) {
                enqueueRequirementScript(tasks, script);
            }
        }
    }

    function enqueueLegacyRequired(tasks: TranslationTask[], required: any) {
        if (!required || typeof required !== 'object') return;
        enqueueStringField(tasks, required, 'beforeText', true);
        enqueueStringField(tasks, required, 'afterText', true);
        enqueueStringField(tasks, required, 'customText', true);

        if (Array.isArray(required.requireds)) {
            for (const nested of required.requireds) {
                enqueueLegacyRequired(tasks, nested);
            }
        }
        if (Array.isArray(required.orRequireds)) {
            for (const nested of required.orRequireds) {
                enqueueLegacyRequired(tasks, nested);
            }
        }
    }

    function enqueueLegacyRequireds(tasks: TranslationTask[], entity: any) {
        if (!entity || typeof entity !== 'object') return;
        if (!Array.isArray(entity.requireds)) return;
        for (const required of entity.requireds) {
            enqueueLegacyRequired(tasks, required);
        }
    }

    function enqueueScoreTexts(tasks: TranslationTask[], score: any) {
        if (!score || typeof score !== 'object') return;
        enqueueStringField(tasks, score, 'beforeText', true);
        enqueueStringField(tasks, score, 'afterText', true);
        enqueueRequirementScripts(tasks, score);
        enqueueLegacyRequireds(tasks, score);
    }

    function enqueueStringVariables(tasks: TranslationTask[], vars: any) {
        if (!Array.isArray(vars)) return;
        for (const variable of vars) {
            if (!variable || typeof variable !== 'object') continue;
            if (variable.varType === 'string') {
                enqueueStringField(tasks, variable, 'stringValue', false);
            }
        }
    }

    function collectTranslationTasks(): TranslationTask[] {
        const tasks: TranslationTask[] = [];

        // Global variables (string only).
        enqueueStringVariables(tasks, app.variables);

        // Point type labels.
        if (Array.isArray(app.pointTypes)) {
            for (const point of app.pointTypes) {
                enqueueStringField(tasks, point, 'name', true);
                enqueueStringField(tasks, point, 'beforeText', true);
                enqueueStringField(tasks, point, 'afterText', true);
            }
        }

        // Global requirement text.
        if (Array.isArray(app.globalRequirements)) {
            for (const requirement of app.globalRequirements) {
                enqueueRequirementScripts(tasks, requirement);
                enqueueLegacyRequireds(tasks, requirement);
            }
        }

        const allRows = [...(Array.isArray(app.rows) ? app.rows : []), ...(Array.isArray(app.backpack) ? app.backpack : [])];
        for (const row of allRows) {
            // Row title + description.
            enqueueStringField(tasks, row, 'title', true);
            enqueueStringField(tasks, row, 'titleText', true);
            enqueueStringField(tasks, row, 'buttonText', true);
            enqueueRequirementScripts(tasks, row);
            enqueueLegacyRequireds(tasks, row);
            enqueueStringVariables(tasks, row?.localVariables);

            if (!Array.isArray(row?.objects)) continue;
            for (const choice of row.objects) {
                // Choice title + description.
                enqueueStringField(tasks, choice, 'title', true);
                enqueueStringField(tasks, choice, 'text', true);
                // Show Confirm Dialog / Deselect text.
                enqueueStringField(tasks, choice, 'wordPromptText', true);
                enqueueStringField(tasks, choice, 'wordPromptTextDeselect', true);

                enqueueRequirementScripts(tasks, choice);
                enqueueLegacyRequireds(tasks, choice);
                enqueueStringVariables(tasks, choice?.localVariables);

                if (Array.isArray(choice?.scores)) {
                    for (const score of choice.scores) {
                        enqueueScoreTexts(tasks, score);
                    }
                }

                if (!Array.isArray(choice?.addons)) continue;
                for (const addon of choice.addons) {
                    // Addon title + description.
                    enqueueStringField(tasks, addon, 'title', true);
                    enqueueStringField(tasks, addon, 'text', true);
                    // Selectable addon confirm dialog text.
                    enqueueStringField(tasks, addon, 'wordPromptText', true);
                    enqueueStringField(tasks, addon, 'wordPromptTextDeselect', true);

                    enqueueRequirementScripts(tasks, addon);
                    enqueueLegacyRequireds(tasks, addon);

                    if (Array.isArray(addon?.scores)) {
                        for (const score of addon.scores) {
                            enqueueScoreTexts(tasks, score);
                        }
                    }
                }
            }
        }

        return tasks;
    }

    function protectReferenceTokens(input: string) {
        const tokens: string[] = [];
        const protectedText = input.replace(TOKEN_PATTERN, (match) => {
            tokens.push(match);
            return PLACEHOLDER_MARKER;
        });
        return { protectedText, tokens };
    }

    function escapeRegExp(value: string) {
        return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function rehydrateReferenceTokens(input: string, tokens: string[], original: string): string {
        if (tokens.length === 0) return input;
        let tokenIndex = 0;
        const markerRegex = new RegExp(escapeRegExp(PLACEHOLDER_MARKER), 'g');
        const markerCount = (input.match(markerRegex) ?? []).length;
        if (markerCount < tokens.length) {
            // If the provider altered/removed placeholders, keep original to avoid broken refs.
            return original;
        }
        markerRegex.lastIndex = 0;
        return input.replace(markerRegex, () => {
            if (tokenIndex >= tokens.length) return PLACEHOLDER_MARKER;
            const token = tokens[tokenIndex];
            tokenIndex += 1;
            return typeof token === 'string' ? token : PLACEHOLDER_MARKER;
        });
    }

    function shuffleArray<T>(input: T[]): T[] {
        const arr = input.slice();
        for (let i = arr.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function normalizeLanguageCode(value: string, fallback = '') {
        const trimmed = String(value || '').trim();
        return trimmed || fallback;
    }

    function toLibreLanguageCode(value: string) {
        const normalized = normalizeLanguageCode(value, '').replaceAll('_', '-');
        if (!normalized) return '';
        if (normalized.toLowerCase() === 'auto') return 'auto';
        return normalized.split('-')[0].toLowerCase();
    }

    function parseRuntimeWorkerListText(rawText: string) {
        const entries = String(rawText || '')
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => !!line && !line.startsWith('#'));
        const unique: string[] = [];
        for (let i = 0; i < entries.length; i += 1) {
            const next = entries[i];
            if (!next || unique.includes(next)) continue;
            unique.push(next);
        }
        return unique;
    }

    async function loadRuntimeWorkerListFromFile() {
        const offlineWorkerListText = typeof window !== 'undefined'
            ? (window as any).__ICC_OFFLINE_TRANSLATE_WORKER_LIST_TEXT
            : undefined;
        if (typeof offlineWorkerListText === 'string' && offlineWorkerListText.trim() !== '') {
            return parseRuntimeWorkerListText(offlineWorkerListText);
        }
        try {
            const response = await fetch(translationWorkerRuntimeListPath, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`Worker list fetch failed (${response.status}).`);
            }
            const text = await response.text();
            return parseRuntimeWorkerListText(text);
        } catch (_error) {
            return [];
        }
    }

    function normalizeWorkerTranslateEndpoint(rawValue: string) {
        const raw = String(rawValue || '').trim();
        if (!raw) return '';
        try {
            const url = new URL(raw);
            if (!/\/translate\/?$/.test(url.pathname)) {
                const basePath = url.pathname.replace(/\/+$/, '');
                url.pathname = `${basePath}/translate`;
            }
            return url.toString();
        } catch (_error) {
            return '';
        }
    }

    function restoreTranslationSettings() {
        try {
            const raw = localStorage.getItem(translationSettingsStorageKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;
            const fromArray = Array.isArray(parsed?.customWorkers)
                ? parsed.customWorkers
                    .map((entry: any) => normalizeWorkerTranslateEndpoint(String(entry ?? '')))
                    .filter((entry: string) => !!entry)
                : [];
            translationCustomWorkers = Array.from(new Set(fromArray));
        } catch (_error) {
            translationCustomWorkers = [];
        }
    }

    function persistTranslationSettings() {
        try {
            localStorage.setItem(translationSettingsStorageKey, JSON.stringify({
                customWorkers: translationCustomWorkers.slice()
            }));
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function addCustomTranslationWorker() {
        const next = normalizeWorkerTranslateEndpoint(translationCustomWorkerDraft);
        if (!next) return;
        if (translationCustomWorkers.includes(next)) {
            translationCustomWorkerDraft = '';
            return;
        }
        translationCustomWorkers = [...translationCustomWorkers, next];
        translationCustomWorkerDraft = '';
        persistTranslationSettings();
    }

    function removeCustomTranslationWorker(index: number) {
        if (index < 0 || index >= translationCustomWorkers.length) return;
        translationCustomWorkers = translationCustomWorkers.filter((_, currentIndex) => currentIndex !== index);
        persistTranslationSettings();
    }

    async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number) {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort('timeout'), timeoutMs);
        try {
            return await fetch(url, { ...init, signal: controller.signal });
        } finally {
            clearTimeout(timer);
        }
    }

    async function translateViaWorker(endpoint: string, text: string, from: string, to: string): Promise<string | null> {
        const response = await fetchWithTimeout(endpoint, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                text,
                from: from || 'auto',
                to
            })
        }, translationRequestTimeoutMs);
        if (!response.ok) return null;
        const payload = await response.json();
        if (payload?.status === true && typeof payload?.translatedText === 'string') {
            return payload.translatedText;
        }
        return null;
    }

    async function translateViaLibre(mirror: string, text: string, from: string, to: string): Promise<string | null> {
        const source = toLibreLanguageCode(from || 'auto') || 'auto';
        const target = toLibreLanguageCode(to);
        if (!target) return null;
        const base = String(mirror || '').replace(/\/+$/, '');
        if (!base) return null;
        const response = await fetchWithTimeout(`${base}/translate`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                q: text,
                source,
                target,
                format: 'text'
            })
        }, translationRequestTimeoutMs);
        if (!response.ok) return null;
        const payload = await response.json();
        if (typeof payload?.translatedText === 'string' && payload.translatedText) {
            return payload.translatedText;
        }
        return null;
    }

    async function ensureBrowserTranslator(context: TranslationProviderContext) {
        if (context.browserTranslatorReady) return context.browserTranslator;
        context.browserTranslatorReady = true;
        if (!context.from || context.from.toLowerCase() === 'auto') return null;

        const globalAny = globalThis as any;
        const TranslatorCtor = globalAny?.Translator;
        if (!TranslatorCtor || typeof TranslatorCtor.create !== 'function') return null;

        try {
            if (typeof TranslatorCtor.availability === 'function') {
                const availability = await TranslatorCtor.availability({
                    sourceLanguage: context.from,
                    targetLanguage: context.to
                });
                if (availability === 'unavailable') return null;
            }
            context.browserTranslator = await TranslatorCtor.create({
                sourceLanguage: context.from,
                targetLanguage: context.to
            });
            return context.browserTranslator;
        } catch (_error) {
            context.browserTranslator = null;
            return null;
        }
    }

    async function translateViaBrowserTranslator(context: TranslationProviderContext, text: string): Promise<string | null> {
        const translator = await ensureBrowserTranslator(context);
        if (!translator || typeof translator.translate !== 'function') return null;
        try {
            const translated = await translator.translate(text);
            return typeof translated === 'string' && translated.length > 0 ? translated : null;
        } catch (_error) {
            return null;
        }
    }

    async function createProviderContext() {
        const appWorkers = await loadRuntimeWorkerListFromFile();
        const normalizedCustomWorkers = Array.from(new Set(
            translationCustomWorkers
                .map((entry) => normalizeWorkerTranslateEndpoint(entry))
                .filter((entry) => !!entry)
        ));
        const normalizedAppWorkers = appWorkers
            .map((entry) => normalizeWorkerTranslateEndpoint(entry))
            .filter((entry) => !!entry && !normalizedCustomWorkers.includes(entry));
        return {
            from: normalizeLanguageCode(currentLanguage, 'auto'),
            to: normalizeLanguageCode(translateToLanguage, ''),
            customWorkerOrder: shuffleArray(normalizedCustomWorkers),
            appWorkerOrder: shuffleArray(normalizedAppWorkers),
            libreMirrors: translationLibreMirrorsFallback.slice(),
            browserTranslator: null,
            browserTranslatorReady: false,
            cache: new Map<string, string | null>()
        } satisfies TranslationProviderContext;
    }

    async function translateTextWithProviders(input: string, protectRefs: boolean, context: TranslationProviderContext): Promise<string | null> {
        if (typeof input !== 'string' || input.length === 0) return input;

        const cacheKey = `${protectRefs ? '1' : '0'}::${context.from}::${context.to}::${input}`;
        if (context.cache.has(cacheKey)) {
            return context.cache.get(cacheKey) ?? null;
        }

        let textForProviders = input;
        let protectedTokens: string[] = [];
        if (protectRefs) {
            const protectedResult = protectReferenceTokens(input);
            textForProviders = protectedResult.protectedText;
            protectedTokens = protectedResult.tokens;
        }

        let translatedText: string | null = null;

        // 1) Browser Translator API
        translatedText = await translateViaBrowserTranslator(context, textForProviders);

        // 2) User custom worker list from translation settings
        if (translatedText === null) {
            for (const workerEndpoint of context.customWorkerOrder) {
                try {
                    translatedText = await translateViaWorker(workerEndpoint, textForProviders, context.from, context.to);
                } catch (_error) {
                    translatedText = null;
                }
                if (typeof translatedText === 'string' && translatedText.length > 0) break;
            }
        }

        // 3) Randomized app worker list from translate_worker_list.txt
        if (translatedText === null) {
            for (const workerEndpoint of context.appWorkerOrder) {
                try {
                    translatedText = await translateViaWorker(workerEndpoint, textForProviders, context.from, context.to);
                } catch (_error) {
                    translatedText = null;
                }
                if (typeof translatedText === 'string' && translatedText.length > 0) break;
            }
        }

        // 4) Libre mirrors fallback
        if (translatedText === null) {
            for (const mirror of context.libreMirrors) {
                try {
                    translatedText = await translateViaLibre(mirror, textForProviders, context.from, context.to);
                } catch (_error) {
                    translatedText = null;
                }
                if (typeof translatedText === 'string' && translatedText.length > 0) break;
            }
        }

        if (translatedText === null) {
            context.cache.set(cacheKey, null);
            return null;
        }

        const finalText = protectRefs
            ? rehydrateReferenceTokens(translatedText, protectedTokens, input)
            : translatedText;
        context.cache.set(cacheKey, finalText);
        return finalText;
    }

    async function runTranslation(runToken: number) {
        const tasks = collectTranslationTasks();
        if (tasks.length === 0) {
            isTranslating = false;
            translationProgress = 0;
            snackbarVariables.labelText = 'No translatable text was found.';
            snackbarVariables.isOpen = true;
            return;
        }
        const context = await createProviderContext();
        if (runToken !== translationRunToken) return;

        if (!context.to) {
            isTranslating = false;
            translationProgress = 0;
            snackbarVariables.labelText = 'Invalid target language.';
            snackbarVariables.isOpen = true;
            return;
        }

        let translatedCount = 0;
        let skippedCount = 0;
        let processedCount = 0;
        for (const task of tasks) {
            if (runToken !== translationRunToken) return;

            const sourceValue = task.get();
            const translatedValue = await translateTextWithProviders(sourceValue, task.protectRefs, context);
            if (runToken !== translationRunToken) return;

            if (typeof translatedValue === 'string') {
                task.set(translatedValue);
                translatedCount += 1;
            } else {
                skippedCount += 1;
            }
            processedCount += 1;
            translationProgress = processedCount / tasks.length;

            await tick();
            await new Promise((resolve) => setTimeout(resolve, 0));
        }

        if (runToken !== translationRunToken) return;
        isTranslating = false;
        translationProgress = 1;
        if (skippedCount > 0) {
            snackbarVariables.labelText = `Translation complete. Updated ${translatedCount} text field${translatedCount === 1 ? '' : 's'}, skipped ${skippedCount}.`;
        } else {
            snackbarVariables.labelText = `Translation complete. Updated ${translatedCount} text field${translatedCount === 1 ? '' : 's'}.`;
        }
        snackbarVariables.isOpen = true;
    }

    onDestroy(() => {
        translationRunToken += 1;
    });

    onMount(() => {
        restoreTranslationSettings();
    });
</script>

<style>
    .translation-action-col {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .translation-progress-wrap {
        width: 100%;
    }

    .translation-custom-workers-wrap {
        width: 100%;
        padding-top: 4px;
    }

    .translation-custom-workers-add-row {
        display: flex;
        gap: 8px;
        align-items: center;
    }

    .translation-custom-workers-add-row .translation-custom-workers-input {
        flex: 1 1 auto;
        min-width: 0;
    }

    .translation-custom-workers-input {
        width: 100%;
        border-radius: 4px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 92%, var(--mdc-theme-primary, #666) 8%);
        color: var(--mdc-theme-text-primary-on-background, #111);
        padding: 0.42rem 0.62rem;
        outline: none;
    }

    .translation-custom-workers-input:focus {
        border-color: color-mix(in srgb, var(--mdc-theme-primary, #4c8bf5) 55%, #ffffff 45%);
    }

    .translation-custom-workers-input::placeholder {
        color: color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 58%, transparent);
        opacity: 1;
    }

    .translation-custom-workers-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .translation-custom-workers-item {
        display: flex;
        gap: 8px;
        align-items: center;
        justify-content: flex-start;
        width: 100%;
        min-width: 0;
    }

    .translation-custom-workers-item code {
        flex: 1 1 auto;
        min-width: 0;
        display: block;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: break-all;
        color: #b63e5d;
        background: rgba(0, 0, 0, 0.06);
        border-radius: 4px;
        padding: 4px 6px;
    }

    .translation-custom-workers-empty {
        color: #6b7280;
    }

    :global(.translation-workers-add-btn.mdc-button) {
        flex: 0 0 auto;
        width: auto !important;
        min-width: 106px;
        max-width: 122px;
    }

    :global(.translation-workers-delete-btn.mdc-button) {
        flex: 0 0 auto;
        width: auto !important;
        min-width: 72px;
        max-width: 86px;
    }

    :global(.translation-workers-add-btn .mdc-button__label),
    :global(.translation-workers-delete-btn .mdc-button__label) {
        white-space: nowrap;
    }

    .translation-progress-meta {
        display: flex;
        justify-content: space-between;
        font-size: 0.9rem;
        margin-bottom: 6px;
    }

    .translation-progress-track {
        width: 100%;
        height: 10px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(127, 127, 127, 0.35);
    }

    .translation-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #4c8bf5 0%, #61c3ff 100%);
        transition: width 120ms linear;
    }

    :global(.dark) .translation-progress-track {
        background: rgba(255, 255, 255, 0.2);
    }

    :global(.dark) .translation-custom-workers-input,
    :global(body.dark) .translation-custom-workers-input,
    :global(html.dark) .translation-custom-workers-input,
    :global(.darkmode .translation-custom-workers-input),
    :global(body.darkmode) .translation-custom-workers-input,
    :global([data-bs-theme='dark']) .translation-custom-workers-input {
        background: #20242e !important;
        background-color: #20242e !important;
        color: #e8edf7 !important;
        border-color: #495266 !important;
        -webkit-text-fill-color: #e8edf7 !important;
    }

    :global(.dark) .translation-custom-workers-input::placeholder,
    :global(body.dark) .translation-custom-workers-input::placeholder,
    :global(html.dark) .translation-custom-workers-input::placeholder,
    :global(.darkmode .translation-custom-workers-input::placeholder),
    :global(body.darkmode) .translation-custom-workers-input::placeholder,
    :global([data-bs-theme='dark']) .translation-custom-workers-input::placeholder {
        color: #b8c2d8 !important;
        opacity: 1 !important;
    }

    :global(.dark) .translation-custom-workers-empty {
        color: #c7cfdf;
    }

    :global(.dark) .translation-custom-workers-item code {
        background: rgba(255, 255, 255, 0.1);
        color: #ff9db1;
    }

    :global(.darkmode .translation-custom-workers-item code),
    :global([data-bs-theme='dark']) .translation-custom-workers-item code {
        background: rgba(255, 255, 255, 0.1);
        color: #ff9db1;
    }

    :global(.translation-cancel-btn .mdc-button__label) {
        color: #ffdbdb;
    }

    :global(.translation-confirm-dialog .mdc-dialog__actions) {
        flex-wrap: wrap;
        gap: 8px;
        overflow-x: hidden;
    }

    :global(.translation-confirm-dialog .mdc-dialog__surface) {
        overflow-x: hidden;
    }

    :global(.translation-confirm-dialog .translation-confirm-actions .mdc-dialog__button) {
        margin-left: 0;
        max-width: 100%;
    }

    @media (max-width: 700px) {
        :global(.translation-confirm-dialog .translation-confirm-actions) {
            flex-direction: column;
            align-items: stretch;
        }
    }
</style>

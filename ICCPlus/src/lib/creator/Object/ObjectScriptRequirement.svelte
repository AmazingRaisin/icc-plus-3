<div class="script-requirement">
    <div class="script-editor">
        <textarea
            bind:value={script}
            oninput={handleInput}
            placeholder="e.g. ?/points/? > 5 AND [/choice_id/] == 4"
            class="script-textarea"
            rows="3"
        ></textarea>
        {#if parseError}
            <div class="parse-error">{parseError}</div>
        {/if}
        {#if showSuggestions && suggestions.length > 0}
            <div class="suggestions-popup">
                {#each suggestions as suggestion}
                    <button class="suggestion-item" onclick={() => applySuggestion(suggestion)}>
                        <span class="suggestion-type">{suggestion.type}</span>
                        <span class="suggestion-id">{suggestion.id}</span>
                    </button>
                {/each}
            </div>
        {/if}
    </div>
    <VarField
        bind:value={isDynamic}
        bind:expression={dynamicExpression}
        type="checkbox"
        label="Dynamic (auto-deselect when requirement is broken)"
    />
    {#if showConvertButton && legacyRequireds && legacyRequireds.length > 0}
        <button class="convert-btn" onclick={convertFromLegacy}>
            Convert from Legacy
        </button>
    {/if}
</div>

<script lang="ts">
    import VarField from '$lib/store/VarField.svelte';
    import { validateScript } from '$lib/store/requirementParser';
    import { migrateRequiredsToScript } from '$lib/store/requirementParser';
    import { pointTypeMap, choiceMap, getScopedVariableIds } from '$lib/store/store.svelte';
    import type { Requireds } from '$lib/store/types';

    let {
        script = $bindable(''),
        isDynamic = $bindable(false),
        dynamicExpression = $bindable(''),
        legacyRequireds,
        showConvertButton = false,
        contextEntity
    }: {
        script: string;
        isDynamic?: boolean;
        dynamicExpression?: string;
        legacyRequireds?: Requireds[];
        showConvertButton?: boolean;
        contextEntity?: any;
    } = $props();

    let parseError = $state('');
    let showSuggestions = $state(false);
    let suggestions = $state<{ type: string; id: string }[]>([]);
    let currentSuggestionPrefix = $state('');

    function handleInput() {
        const result = validateScript(script);
        parseError = result.valid ? '' : (result.error || 'Parse error');

        // Simple autocomplete: if user just typed a reference opener
        const lastChars = script.slice(-2);
        if (lastChars === '?/' || lastChars === '[/' || lastChars === '{/' || lastChars === '&/') {
            buildSuggestions(lastChars);
            showSuggestions = true;
        } else {
            showSuggestions = false;
        }
    }

    function buildSuggestions(prefix: string) {
        suggestions = [];
        currentSuggestionPrefix = prefix;
        if (prefix === '?/') {
            for (const [id] of pointTypeMap) {
                suggestions.push({ type: 'point', id });
            }
        } else if (prefix === '[/') {
            for (const [id] of choiceMap) {
                suggestions.push({ type: 'element', id });
            }
        } else if (prefix === '{/' || prefix === '&/') {
            const scopedVariables = getScopedVariableIds(contextEntity);
            for (let i = 0; i < scopedVariables.length; i++) {
                const id = scopedVariables[i];
                suggestions.push({ type: 'variable', id });
            }
        }
        suggestions = suggestions.slice(0, 20);
    }

    function applySuggestion(suggestion: { type: string; id: string }) {
        const variableCloser = currentSuggestionPrefix === '&/' ? `${suggestion.id}/&` : `${suggestion.id}/}`;
        const closers: Record<string, string> = {
            'point': `${suggestion.id}/?`,
            'element': `${suggestion.id}/]`,
            'variable': variableCloser,
        };
        script += closers[suggestion.type] || suggestion.id;
        showSuggestions = false;
        handleInput();
    }

    function convertFromLegacy() {
        if (legacyRequireds && legacyRequireds.length > 0) {
            script = migrateRequiredsToScript(legacyRequireds);
            handleInput();
        }
    }
</script>

<style>
    .script-requirement {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    .script-editor {
        position: relative;
    }
    .script-textarea {
        width: 100%;
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 13px;
        padding: 8px;
        border: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        border-radius: 4px;
        resize: vertical;
        min-height: 60px;
        box-sizing: border-box;
        background-color: var(--app-input-bg, #f5f5f5);
        color: var(--app-text, inherit);
    }
    .parse-error {
        color: #d32f2f;
        font-size: 12px;
        padding: 4px 8px;
        background: #ffebee;
        border-radius: 0 0 4px 4px;
    }
    .suggestions-popup {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        max-height: 200px;
        overflow-y: auto;
        background: var(--mdc-theme-surface, #fff);
        border: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        border-radius: 4px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        z-index: 10;
    }
    .suggestion-item {
        display: flex;
        gap: 8px;
        padding: 6px 12px;
        width: 100%;
        border: none;
        background: none;
        cursor: pointer;
        font-size: 12px;
        text-align: left;
        color: var(--app-text, inherit);
    }
    .suggestion-item:hover {
        background: var(--mdc-theme-text-hint-on-background, #f0f0f0);
    }
    .suggestion-type {
        color: var(--mdc-theme-primary, #6200ee);
        font-weight: 500;
        min-width: 60px;
    }
    .suggestion-id {
        font-family: monospace;
    }
    .convert-btn {
        align-self: flex-start;
        padding: 4px 12px;
        font-size: 12px;
        background: var(--mdc-theme-primary, #6200ee);
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
    .convert-btn:hover {
        opacity: 0.9;
    }
</style>

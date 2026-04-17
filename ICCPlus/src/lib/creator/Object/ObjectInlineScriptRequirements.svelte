<script module lang="ts">
    const scriptScrollByEntity = new WeakMap<object, Map<number, number>>();
</script>

{#if scripts.length > 0 && currentScript}
    <div class="inline-script-container">
        <div class="inline-script-header">
            <span class="inline-script-count">Script {scriptIndex + 1} / {scripts.length}</span>
            <div class="inline-script-nav">
                <button type="button" class="inline-nav-btn" onclick={previousScript} disabled={scripts.length <= 1} aria-label="Previous script">
                    &lt;
                </button>
                <button type="button" class="inline-nav-btn" onclick={nextScript} disabled={scripts.length <= 1} aria-label="Next script">
                    &gt;
                </button>
                <button type="button" class="inline-nav-btn" onclick={() => onOpenMenu?.()} aria-label="Open requirement menu" title="Open requirement menu">
                    ?
                </button>
            </div>
        </div>
        <textarea
            bind:this={textareaElement}
            value={currentScript.script ?? ''}
            class="inline-script-textarea"
            rows="6"
            wrap="soft"
            oninput={handleScriptInput}
            onscroll={handleTextareaScroll}
            placeholder="e.g. ?/points/? > 5 AND [/choice_id/] == 1"
        ></textarea>
        {#if parseError}
            <div class="inline-script-error">{parseError}</div>
        {/if}
        <div class="row g-1 mt-1">
            <div class="col-12">
                <VarField
                    bind:value={() => currentScript.isDynamic ?? false, (v) => { if (currentScript) currentScript.isDynamic = v; }}
                    bind:expression={() => currentScript.varExpressions?.isDynamic ?? '', (v) => setScriptExpression('isDynamic', v)}
                    type="checkbox"
                    label="Dynamic"
                />
            </div>
            <div class="col-12">
                <VarField
                    bind:value={() => currentScript.showRequired ?? false, (v) => {
                        if (!currentScript) return;
                        currentScript.showRequired = v;
                        if (v) {
                            currentScript.customTextIsOn = true;
                            const existingText = typeof currentScript.customText === 'string' ? currentScript.customText.trim() : '';
                            if (!existingText) {
                                currentScript.customText = buildAutoRequirementText(currentScript.script || '');
                            }
                        }
                    }}
                    bind:expression={() => currentScript.varExpressions?.showRequired ?? '', (v) => setScriptExpression('showRequired', v)}
                    type="checkbox"
                    label="Show Requirement Text"
                />
            </div>
            {#if currentScript.showRequired || currentScript.varExpressions?.showRequired}
                <div class="col-12 px-2">
                    <Textfield
                        bind:value={() => currentScript.customText ?? '', (v) => {
                            if (currentScript) {
                                currentScript.customText = v;
                                currentScript.customTextIsOn = true;
                            }
                        }}
                        label="Requirement Text"
                        variant="filled"
                    />
                </div>
                <div class="col-12 px-2" style="font-size: 12px; color: var(--app-text-secondary, #666);">
                    Supports dynamic text syntax like variables and points.
                </div>
                <div class="col-12 px-2">
                    <VarField
                        bind:value={() => currentScript.hideRequired ?? false, (v) => { if (currentScript) currentScript.hideRequired = v; }}
                        bind:expression={() => currentScript.varExpressions?.hideRequired ?? '', (v) => setScriptExpression('hideRequired', v)}
                        type="checkbox"
                        label="Hide when met"
                    />
                </div>
            {/if}
        </div>
    </div>
{/if}

<script lang="ts">
    import { tick, onDestroy } from 'svelte';
    import Textfield from '$lib/custom/textfield';
    import VarField from '$lib/store/VarField.svelte';
    import { validateScript } from '$lib/store/requirementParser';
    import { getRequirementScripts, type RequirementScriptEntity } from '$lib/store/requirementScripts';
    import { buildAutoRequirementText } from '$lib/store/requirementAutoText';

    let {
        entity,
        onOpenMenu
    }: {
        entity: RequirementScriptEntity;
        onOpenMenu?: () => void;
    } = $props();

    let scriptIndex = $state(0);
    let textareaElement = $state<HTMLTextAreaElement | null>(null);

    let scripts = $derived.by(() => getRequirementScripts(entity));
    let currentScript = $derived.by(() => scripts[scriptIndex]);
    let parseError = $derived.by(() => {
        if (!currentScript || !currentScript.script) return '';
        const parsed = validateScript(currentScript.script);
        return parsed.valid ? '' : (parsed.error || 'Parse error');
    });

    $effect(() => {
        if (scripts.length === 0) {
            scriptIndex = 0;
            return;
        }
        if (scriptIndex < 0) scriptIndex = 0;
        if (scriptIndex >= scripts.length) scriptIndex = scripts.length - 1;
    });

    $effect(() => {
        scripts.length;
        scriptIndex;
        tick().then(() => restoreTextareaScroll());
    });

    onDestroy(() => saveTextareaScroll());

    function getScrollStore() {
        if (!entity || typeof entity !== 'object') return null;
        let store = scriptScrollByEntity.get(entity as object);
        if (!store) {
            store = new Map<number, number>();
            scriptScrollByEntity.set(entity as object, store);
        }
        return store;
    }

    function saveTextareaScroll() {
        const store = getScrollStore();
        if (!store || !textareaElement) return;
        store.set(scriptIndex, textareaElement.scrollTop);
    }

    function restoreTextareaScroll() {
        const store = getScrollStore();
        if (!store || !textareaElement) return;
        textareaElement.scrollTop = store.get(scriptIndex) ?? 0;
    }

    function previousScript() {
        if (scripts.length <= 1) return;
        saveTextareaScroll();
        scriptIndex = (scriptIndex - 1 + scripts.length) % scripts.length;
    }

    function nextScript() {
        if (scripts.length <= 1) return;
        saveTextareaScroll();
        scriptIndex = (scriptIndex + 1) % scripts.length;
    }

    function setScriptExpression(prop: 'isDynamic' | 'showRequired' | 'hideRequired', value: string) {
        if (!currentScript) return;
        if (!currentScript.varExpressions) currentScript.varExpressions = {};
        if (value) currentScript.varExpressions[prop] = value;
        else delete currentScript.varExpressions[prop];
    }

    function handleScriptInput(e: Event) {
        if (!currentScript) return;
        currentScript.script = (e.currentTarget as HTMLTextAreaElement).value;
    }

    function handleTextareaScroll() {
        saveTextareaScroll();
    }
</script>

<style>
    .inline-script-container {
        border: 1px solid var(--app-border, #ddd);
        border-radius: 6px;
        padding: 8px;
        margin-bottom: 8px;
        background: var(--app-surface, transparent);
    }
    .inline-script-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 6px;
    }
    .inline-script-count {
        font-size: 12px;
        color: var(--app-text-secondary, #666);
        font-weight: 600;
    }
    .inline-script-nav {
        display: flex;
        gap: 4px;
    }
    .inline-nav-btn {
        min-width: 24px;
        height: 24px;
        border: 1px solid var(--app-border, #bbb);
        border-radius: 4px;
        background: var(--app-input-bg, #f3f3f3);
        color: var(--app-text, inherit);
        cursor: pointer;
        font-size: 12px;
        padding: 0 6px;
    }
    .inline-nav-btn:disabled {
        opacity: 0.45;
        cursor: default;
    }
    .inline-script-textarea {
        width: 100%;
        min-height: 120px;
        max-height: 120px;
        box-sizing: border-box;
        resize: none;
        overflow-y: auto;
        border-radius: 4px;
        border: 1px solid var(--app-border, #ccc);
        padding: 8px;
        background: var(--app-input-bg, #f5f5f5);
        color: var(--app-text, inherit);
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 12px;
        line-height: 1.35;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }
    .inline-script-error {
        margin-top: 4px;
        color: #d32f2f;
        font-size: 12px;
    }
</style>

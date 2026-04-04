<div class="batch-mods">
    {#if modifications.length === 0}
        <div class="batch-mods__empty">No modifications yet.</div>
    {/if}
    {#each modifications as mod, i}
        <div class="batch-mod-row">
            <select bind:value={mod.targetType} class="batch-select" aria-label="Target Type">
                <option value="variable">Variable</option>
                <option value="point">Point Type</option>
            </select>
            <select bind:value={mod.targetId} class="batch-select" aria-label="Target Id">
                <option value="">{mod.targetType === 'point' ? 'Select Point Type' : 'Select Variable'}</option>
                {#each getTargetOptions(mod) as option}
                    <option value={option}>{option}</option>
                {/each}
            </select>
            <select bind:value={mod.operation} class="batch-select" aria-label="Operation">
                {#each getOperationOptions(mod) as operation}
                    <option value={operation.value}>{operation.label}</option>
                {/each}
            </select>
            <div class="batch-field batch-field--toggle">
                <VarField
                    bind:value={() => mod.randomIsOn ?? false, (v) => { if (v) mod.randomIsOn = v; else delete mod.randomIsOn; }}
                    bind:expression={() => mod.varExpressions?.randomIsOn ?? '', (v) => setVarExpression(mod, 'randomIsOn', v)}
                    type="checkbox"
                    label="Random"
                />
            </div>
            {#if showRandomControls(mod)}
                {#if isStringVariable(mod)}
                    <input
                        type="text"
                        class="batch-input batch-input--wide"
                        value={getRandomValuesText(mod)}
                        oninput={(event) => setRandomValues(mod, (event.currentTarget as HTMLInputElement).value)}
                        placeholder="Comma-separated values"
                    />
                {:else}
                    <div class="batch-field">
                        <VarField
                            bind:value={() => mod.randomMin ?? 0, (v) => mod.randomMin = v}
                            bind:expression={() => mod.varExpressions?.randomMin ?? '', (v) => setVarExpression(mod, 'randomMin', v)}
                            type="number"
                            label="Random Min"
                        />
                    </div>
                    <div class="batch-field">
                        <VarField
                            bind:value={() => mod.randomMax ?? 0, (v) => mod.randomMax = v}
                            bind:expression={() => mod.varExpressions?.randomMax ?? '', (v) => setVarExpression(mod, 'randomMax', v)}
                            type="number"
                            label="Random Max"
                        />
                    </div>
                {/if}
            {:else}
                {#if isStringVariable(mod)}
                    <div class="batch-field batch-field--wide">
                        <VarField
                            bind:value={() => typeof mod.value === 'string' ? mod.value : '', (v) => mod.value = v}
                            bind:expression={() => mod.varExpressions?.value ?? '', (v) => setVarExpression(mod, 'value', v)}
                            type="text"
                            label="Value"
                        />
                    </div>
                {:else}
                    <div class="batch-field">
                        <VarField
                            bind:value={() => typeof mod.value === 'number' ? mod.value : 0, (v) => mod.value = v}
                            bind:expression={() => mod.varExpressions?.value ?? '', (v) => setVarExpression(mod, 'value', v)}
                            type="number"
                            label="Value"
                        />
                    </div>
                {/if}
            {/if}
            <button class="batch-remove-btn" onclick={() => removeMod(i)} aria-label="Remove modification" title="Remove modification">
                <span class="mdi mdi-delete-forever"></span>
            </button>
        </div>
    {/each}
    <button class="batch-add-btn" onclick={addMod} type="button">
        <span class="mdi mdi-plus"></span> Add Modification
    </button>
</div>

<script lang="ts">
    import VarField from '$lib/store/VarField.svelte';
    import { app, getScopedVariable, getScopedVariableIds } from '$lib/store/store.svelte';
    import type { BatchVariableModification, VariableType } from '$lib/store/types';

    let { modifications = $bindable([]), scopeEntity }: { modifications: BatchVariableModification[]; scopeEntity?: any } = $props();

    const numericOperations = [
        { value: 'add', label: 'Add' },
        { value: 'subtract', label: 'Subtract' },
        { value: 'multiply', label: 'Multiply' },
        { value: 'divide', label: 'Divide' },
        { value: 'set', label: 'Set' }
    ] as const;
    const stringOperations = [
        { value: 'add', label: 'Add' },
        { value: 'subtract', label: 'Subtract' },
        { value: 'set', label: 'Set' }
    ] as const;

    let variableIds = $derived(getScopedVariableIds(scopeEntity));
    let pointTypeIds = $derived((app.pointTypes ?? []).map((point) => point.id));

    $effect(() => {
        for (let i = 0; i < modifications.length; i++) {
            const mod = modifications[i];
            if (isStringVariable(mod)) {
                if (!(mod.operation === 'add' || mod.operation === 'subtract' || mod.operation === 'set')) {
                    mod.operation = 'set';
                }
                if (!Array.isArray(mod.randomValues)) {
                    mod.randomValues = [];
                }
                if (typeof mod.value !== 'string') {
                    mod.value = typeof mod.value === 'undefined' ? '' : String(mod.value);
                }
            } else {
                if (typeof mod.value === 'undefined') {
                    mod.value = 0;
                } else if (typeof mod.value === 'string') {
                    const parsedValue = Number(mod.value);
                    mod.value = Number.isFinite(parsedValue) ? parsedValue : 0;
                }
            }
        }
    });

    function getVariableType(variableId: string): VariableType {
        return getScopedVariable(variableId, scopeEntity)?.varType ?? 'int';
    }

    function isStringVariable(mod: BatchVariableModification) {
        return mod.targetType === 'variable' && getVariableType(mod.targetId) === 'string';
    }

    function getTargetOptions(mod: BatchVariableModification) {
        return mod.targetType === 'point' ? pointTypeIds : variableIds;
    }

    function getOperationOptions(mod: BatchVariableModification) {
        if (isStringVariable(mod)) {
            return stringOperations;
        }
        return numericOperations;
    }

    function getRandomValuesText(mod: BatchVariableModification) {
        return (mod.randomValues ?? []).join(', ');
    }

    function showRandomControls(mod: BatchVariableModification) {
        return !!mod.randomIsOn || !!mod.varExpressions?.randomIsOn;
    }

    function setRandomValues(mod: BatchVariableModification, value: string) {
        mod.randomValues = value
            .split(',')
            .map((item) => item.trim())
            .filter((item) => item !== '');
    }

    function setVarExpression(mod: BatchVariableModification, field: 'randomIsOn' | 'randomMin' | 'randomMax' | 'value', value: string) {
        if (value) {
            if (!mod.varExpressions) {
                mod.varExpressions = {};
            }
            mod.varExpressions[field] = value;
            return;
        }

        if (!mod.varExpressions) return;
        delete mod.varExpressions[field];
        if (Object.keys(mod.varExpressions).length === 0) {
            delete mod.varExpressions;
        }
    }

    function addMod() {
        modifications = [
            ...modifications,
            {
                targetType: 'variable',
                targetId: '',
                operation: 'add',
                value: 0,
                randomIsOn: false,
                randomMin: 0,
                randomMax: 0,
                randomValues: []
            }
        ];
    }

    function removeMod(index: number) {
        modifications = modifications.filter((_, i) => i !== index);
    }
</script>

<style>
    .batch-mods {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    .batch-mods__empty {
        font-size: 12px;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
    }
    .batch-mod-row {
        display: flex;
        gap: 6px;
        align-items: center;
        flex-wrap: wrap;
    }
    .batch-select,
    .batch-input {
        min-width: 110px;
        padding: 4px 8px;
        font-size: 12px;
        border: 1px solid var(--var-field-border, #ccc);
        border-radius: 4px;
        background: var(--var-field-bg, #fff);
        color: var(--var-field-text, inherit);
    }
    .batch-input {
        width: 180px;
        min-height: 56px;
    }
    .batch-input--wide {
        width: 240px;
    }
    .batch-field {
        flex: 1 1 180px;
        min-width: 180px;
        display: flex;
        align-items: center;
    }
    .batch-field--toggle {
        flex-basis: 220px;
        min-width: 220px;
    }
    .batch-field--wide {
        flex-basis: 240px;
        min-width: 240px;
    }
    .batch-remove-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #d32f2f;
        font-size: 22px;
        padding: 2px 4px;
        line-height: 1;
        border-radius: 4px;
        transition: background 0.15s;
        margin-top: 0;
    }
    .batch-remove-btn:hover {
        background: rgba(211, 47, 47, 0.1);
    }
    .batch-add-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 12px;
        font-size: 12px;
        background: var(--mdc-theme-primary, #6200ee);
        color: #fff;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        align-self: flex-start;
    }
    .batch-add-btn:hover {
        opacity: 0.9;
    }
    .batch-field :global(.var-field) {
        margin-bottom: 0;
    }
    :global(body.darkmode) .batch-mods__empty {
        color: rgba(255, 255, 255, 0.72);
    }
</style>

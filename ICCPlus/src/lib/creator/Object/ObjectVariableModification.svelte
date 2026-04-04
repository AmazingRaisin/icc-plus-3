<div class="var-mods">
    {#each modifications as mod, i}
        <div class="var-mod-row">
            <select bind:value={mod.variableId} class="var-select">
                <option value="">Select Variable</option>
                {#each variableIds as vid}
                    <option value={vid}>{vid}</option>
                {/each}
            </select>
            <select bind:value={mod.operation} class="op-select">
                <option value="add">Add</option>
                <option value="subtract">Subtract</option>
                <option value="multiply">Multiply</option>
                <option value="divide">Divide</option>
                <option value="set">Set</option>
                <option value="random">Random</option>
            </select>
            {#if mod.operation === 'random'}
                <input type="number" bind:value={mod.randomMin} placeholder="Min" class="val-input" />
                <input type="number" bind:value={mod.randomMax} placeholder="Max" class="val-input" />
            {:else}
                <input
                    type={getVarType(mod.variableId) === 'string' ? 'text' : 'number'}
                    bind:value={mod.value}
                    placeholder="Value"
                    class="val-input"
                />
            {/if}
            <input type="number" bind:value={mod.delayMs} min="0" step="1" placeholder="Delay ms" class="delay-input" />
            <button class="remove-btn" onclick={() => removeMod(i)} aria-label="Remove modification" title="Remove modification">
                <span class="mdi mdi-delete-forever"></span>
            </button>
        </div>
    {/each}
    <button class="add-btn" onclick={addMod}>
        <span class="mdi mdi-plus"></span> Add Modification
    </button>
</div>

<script lang="ts">
    import { getScopedVariable, getScopedVariableIds } from '$lib/store/store.svelte';
    import type { VariableModification, VariableType } from '$lib/store/types';

    let { modifications = $bindable([]), scopeEntity }: { modifications: VariableModification[]; scopeEntity?: any } = $props();

    let variableIds = $derived(getScopedVariableIds(scopeEntity));

    function getVarType(varId: string): VariableType {
        const v = getScopedVariable(varId, scopeEntity);
        return v?.varType ?? 'int';
    }

    function addMod() {
        modifications = [...modifications, { variableId: '', operation: 'add', value: 0, delayMs: 0 }];
    }

    function removeMod(index: number) {
        modifications = modifications.filter((_, i) => i !== index);
    }
</script>

<style>
    .var-mods {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    .var-mod-row {
        display: flex;
        gap: 6px;
        align-items: center;
        flex-wrap: wrap;
    }
    .var-select {
        min-width: 120px;
        padding: 4px 8px;
        font-size: 12px;
        border: 1px solid var(--var-field-border, #ccc);
        border-radius: 4px;
        background: var(--var-field-bg, #fff);
        color: var(--var-field-text, inherit);
    }
    .op-select {
        min-width: 90px;
        padding: 4px 8px;
        font-size: 12px;
        border: 1px solid var(--var-field-border, #ccc);
        border-radius: 4px;
        background: var(--var-field-bg, #fff);
        color: var(--var-field-text, inherit);
    }
    .val-input {
        width: 80px;
        padding: 4px 8px;
        font-size: 12px;
        border: 1px solid var(--var-field-border, #ccc);
        border-radius: 4px;
        background: var(--var-field-bg, #fff);
        color: var(--var-field-text, inherit);
    }
    .delay-input {
        width: 92px;
        padding: 4px 8px;
        font-size: 12px;
        border: 1px solid var(--var-field-border, #ccc);
        border-radius: 4px;
        background: var(--var-field-bg, #fff);
        color: var(--var-field-text, inherit);
    }
    .remove-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #d32f2f;
        font-size: 22px;
        padding: 2px 4px;
        line-height: 1;
        border-radius: 4px;
        transition: background 0.15s;
    }
    .remove-btn:hover {
        background: rgba(211, 47, 47, 0.1);
    }
    .add-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 12px;
        font-size: 12px;
        background: var(--mdc-theme-primary, #6200ee);
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        align-self: flex-start;
    }
    .add-btn:hover {
        opacity: 0.9;
    }
</style>

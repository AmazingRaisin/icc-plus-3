<div class="color-var-field">
    {#if isVarMode}
        <div class="var-input-row">
            <input
                type="text"
                bind:value={expression}
                placeholder="e.g. {'{/color_var/}'}"
                class="var-expression-input"
            />
            <button class="var-toggle-btn active" onclick={toggle} title="Switch to color picker" aria-label="Switch to color picker">
                <i class="mdi mdi-code-braces-box"></i>
            </button>
        </div>
    {:else}
        <div class="color-picker-row">
            <ColorPicker bind:hex={value} {components} {sliderDirection} {isDialog} />
            <button class="var-toggle-btn" onclick={toggle} title="Switch to variable expression" aria-label="Switch to variable expression">
                <i class="mdi mdi-code-braces"></i>
            </button>
        </div>
    {/if}
</div>

<script lang="ts">
    import ColorPicker, { ChromeVariant } from '$lib/custom/svelte-awesome-color-picker';

    let {
        value = $bindable('#000000'),
        expression = $bindable(''),
        components = ChromeVariant,
        sliderDirection = 'horizontal',
        isDialog = false
    }: {
        value: string;
        expression: string;
        components?: any;
        sliderDirection?: string;
        isDialog?: boolean;
    } = $props();

    let isVarMode = $state(!!expression);

    // Bound expression can populate after local init on dialog re-open.
    $effect(() => {
        if (expression) {
            isVarMode = true;
        }
    });

    function toggle() {
        const nextMode = !isVarMode;
        isVarMode = nextMode;

        if (!nextMode) {
            expression = '';
            return;
        }

        // Seed current value so expression mode persists after re-open.
        if (!expression && value) {
            expression = value;
        }
    }
</script>

<style>
    .color-var-field {
        display: flex;
        width: 100%;
    }
    .var-input-row {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
    }
    .color-picker-row {
        display: flex;
        align-items: flex-start;
        gap: 4px;
        width: 100%;
        min-width: 0;
    }
    .color-picker-row :global(.wrapper) {
        flex: 1 1 auto;
        width: auto;
        max-width: 100%;
        min-width: 0;
        margin: 0;
        box-sizing: border-box;
    }
    .var-toggle-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        min-width: 28px;
        border: 1px solid #ccc;
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--mdc-theme-text-secondary-on-background, #666);
        font-size: 16px;
        padding: 0;
        transition: background 0.15s, color 0.15s;
    }
    .var-toggle-btn:hover {
        background: var(--mdc-theme-text-hint-on-background, #eee);
        color: var(--mdc-theme-primary, #6200ee);
    }
    .var-toggle-btn.active {
        background: var(--mdc-theme-primary, #6200ee);
        color: white;
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .var-expression-input {
        flex: 1;
        padding: 8px 12px;
        border: none;
        border-bottom: 2px solid var(--mdc-theme-primary, #6200ee);
        border-radius: 4px 4px 0 0;
        font-size: 14px;
        font-family: monospace;
        background: var(--var-field-expr-bg, #f0e8f5);
        color: var(--var-field-text, inherit);
        min-width: 0;
        outline: none;
    }
    .color-picker-row :global(.color-picker) {
        flex: 1 1 auto;
        max-width: 100%;
        min-width: 0;
    }
</style>

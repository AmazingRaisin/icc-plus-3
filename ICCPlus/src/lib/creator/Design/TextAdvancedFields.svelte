<script lang="ts">
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import type { Styling } from '$lib/store/types';

    let { styling, owner, prefix, label }: { styling: Styling; owner: any; prefix: string; label: string } = $props();

    function readValue<T>(key: string, fallback: T): T {
        const value = (styling as any)?.[key];
        return (typeof value === 'undefined' ? fallback : value) as T;
    }

    function writeValue(key: string, value: any) {
        (styling as any)[key] = value;
    }

    function readExpression(key: string): string {
        return owner?.varExpressions?.[key] ?? '';
    }

    function writeExpression(key: string, value: string) {
        if (!owner.varExpressions) owner.varExpressions = {};
        if (value) owner.varExpressions[key] = value;
        else delete owner.varExpressions[key];
        owner.varExpressions = { ...owner.varExpressions };
    }

    function hasExpressionMode(key: string): boolean {
        return !!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, key);
    }

    function showSubOptions(key: string, fallback = false): boolean {
        return !!readValue(key, fallback) || hasExpressionMode(key);
    }
</script>

<div class="col-12 mt-2">
    <VarField
        bind:value={() => readValue(`${prefix}AdvancedStylingIsOn`, false), (v) => writeValue(`${prefix}AdvancedStylingIsOn`, v)}
        bind:expression={() => readExpression(`${prefix}AdvancedStylingIsOn`), (v) => writeExpression(`${prefix}AdvancedStylingIsOn`, v)}
        type="checkbox"
        label="Advanced Styling"
    />
    {#if showSubOptions(`${prefix}AdvancedStylingIsOn`, false)}
        <VarField
            bind:value={() => readValue(`${prefix}OutlineIsOn`, false), (v) => writeValue(`${prefix}OutlineIsOn`, v)}
            bind:expression={() => readExpression(`${prefix}OutlineIsOn`), (v) => writeExpression(`${prefix}OutlineIsOn`, v)}
            type="checkbox"
            label="Text Outline"
        />
        {#if showSubOptions(`${prefix}OutlineIsOn`, false)}
            <div class="col-12 px-3">{label} Outline Color</div>
            <ColorVarField
                bind:value={() => readValue(`${prefix}OutlineColor`, '#000000'), (v) => writeValue(`${prefix}OutlineColor`, v)}
                bind:expression={() => readExpression(`${prefix}OutlineColor`), (v) => writeExpression(`${prefix}OutlineColor`, v)}
                disableGradientMode={true}
            />
            <VarField
                bind:value={() => readValue(`${prefix}OutlineWidth`, 1), (v) => writeValue(`${prefix}OutlineWidth`, v)}
                bind:expression={() => readExpression(`${prefix}OutlineWidth`), (v) => writeExpression(`${prefix}OutlineWidth`, v)}
                type="number"
                label="Outline Width"
                placeholder="1"
            />
        {/if}
        <VarField
            bind:value={() => readValue(`${prefix}ShadowIsOn`, false), (v) => writeValue(`${prefix}ShadowIsOn`, v)}
            bind:expression={() => readExpression(`${prefix}ShadowIsOn`), (v) => writeExpression(`${prefix}ShadowIsOn`, v)}
            type="checkbox"
            label="Text Shadow"
        />
        {#if showSubOptions(`${prefix}ShadowIsOn`, false)}
            <div class="col-12 px-3">{label} Shadow Color</div>
            <ColorVarField
                bind:value={() => readValue(`${prefix}ShadowColor`, '#000000'), (v) => writeValue(`${prefix}ShadowColor`, v)}
                bind:expression={() => readExpression(`${prefix}ShadowColor`), (v) => writeExpression(`${prefix}ShadowColor`, v)}
                shadowCssMode={true}
                bind:shadowCssEnabled={() => readValue(`${prefix}ShadowUseCssIsOn`, false), (v) => writeValue(`${prefix}ShadowUseCssIsOn`, v)}
                bind:shadowCssEnabledExpression={() => readExpression(`${prefix}ShadowUseCssIsOn`), (v) => writeExpression(`${prefix}ShadowUseCssIsOn`, v)}
                bind:shadowCssValue={() => readValue(`${prefix}ShadowCss`, ''), (v) => writeValue(`${prefix}ShadowCss`, v)}
                bind:shadowCssExpression={() => readExpression(`${prefix}ShadowCss`), (v) => writeExpression(`${prefix}ShadowCss`, v)}
                shadowCssLabel="CSS Shadow"
                shadowCssPlaceholder="0 2px 6px rgba(0,0,0,0.4)"
            />
            {#if !showSubOptions(`${prefix}ShadowUseCssIsOn`, false)}
                <VarField
                    bind:value={() => readValue(`${prefix}ShadowX`, 0), (v) => writeValue(`${prefix}ShadowX`, v)}
                    bind:expression={() => readExpression(`${prefix}ShadowX`), (v) => writeExpression(`${prefix}ShadowX`, v)}
                    type="number"
                    label="Shadow X"
                    placeholder="0"
                />
                <VarField
                    bind:value={() => readValue(`${prefix}ShadowY`, 0), (v) => writeValue(`${prefix}ShadowY`, v)}
                    bind:expression={() => readExpression(`${prefix}ShadowY`), (v) => writeExpression(`${prefix}ShadowY`, v)}
                    type="number"
                    label="Shadow Y"
                    placeholder="0"
                />
                <VarField
                    bind:value={() => readValue(`${prefix}ShadowBlur`, 0), (v) => writeValue(`${prefix}ShadowBlur`, v)}
                    bind:expression={() => readExpression(`${prefix}ShadowBlur`), (v) => writeExpression(`${prefix}ShadowBlur`, v)}
                    type="number"
                    label="Shadow Blur"
                    placeholder="0"
                />
            {/if}
        {/if}
    {/if}
</div>

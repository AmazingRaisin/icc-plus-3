<script lang="ts">
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import TextAdvancedFields from './TextAdvancedFields.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { textFonts } from '$lib/store/store.svelte';
    import type { Styling } from '$lib/store/types';

    let {
        styling,
        owner,
        customKey,
        fontKey,
        sizeKey,
        alignKey,
        colorKey,
        prefix,
        label,
        defaultColor = '#FFFFFFFF',
        defaultSize = 100
    }: {
        styling: Styling;
        owner: any;
        customKey: string;
        fontKey: string;
        sizeKey: string;
        alignKey: string;
        colorKey: string;
        prefix: string;
        label: string;
        defaultColor?: string;
        defaultSize?: number;
    } = $props();

    const textAlignments = ['center', 'left', 'right', 'justify'];

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, field));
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
</script>

<div class="col-12 px-3">{label}</div>
<VarField
    bind:value={() => (styling as any)[customKey] ?? false, (v) => (styling as any)[customKey] = v}
    bind:expression={() => readExpression(customKey), (v) => writeExpression(customKey, v)}
    type="checkbox"
    label="Use Local Custom Font?"
/>
{#if showExprSubOptions(customKey)}
    <Textfield
        class="mb-4"
        bind:value={() => (styling as any)[fontKey] ?? '', (e) => (styling as any)[fontKey] = e}
        label="Text Font"
        variant="filled"
    />
{:else}
    <VarField
        bind:value={() => (styling as any)[fontKey] ?? '', (v) => (styling as any)[fontKey] = v}
        bind:expression={() => readExpression(fontKey), (v) => writeExpression(fontKey, v)}
        type="select"
        label={`${label} Font`}
        options={textFonts.map(f => ({ value: f, label: f }))}
    />
{/if}
<VarField
    bind:value={() => (styling as any)[sizeKey] ?? defaultSize, (v) => (styling as any)[sizeKey] = v}
    bind:expression={() => readExpression(sizeKey), (v) => writeExpression(sizeKey, v)}
    type="number"
    label={`${label} Size`}
/>
<VarField
    bind:value={() => (styling as any)[alignKey] ?? 'center', (v) => (styling as any)[alignKey] = v}
    bind:expression={() => readExpression(alignKey), (v) => writeExpression(alignKey, v)}
    type="select"
    label={`${label} Align`}
    options={textAlignments.map(a => ({ value: a, label: a }))}
/>
<div class="text-center">
    <ColorVarField
        bind:value={() => (styling as any)[colorKey] ?? defaultColor, (e) => (styling as any)[colorKey] = e}
        bind:expression={() => readExpression(colorKey), (v) => writeExpression(colorKey, v)}
    />
</div>
<TextAdvancedFields {styling} {owner} {prefix} {label} />

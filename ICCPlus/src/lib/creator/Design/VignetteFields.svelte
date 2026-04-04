<div class="col-12 pt-3">
    <VarField
        bind:value={() => getBool('VignetteIsOn', false), (v) => setVal('VignetteIsOn', v)}
        bind:expression={() => getExpr('VignetteIsOn'), (v) => setExpr('VignetteIsOn', v)}
        type="checkbox"
        label={`${label} Vignette`}
    />
    {#if showField('VignetteIsOn', false)}
        <VarField
            bind:value={() => getStr('VignetteType', 'colored'), (v) => setVal('VignetteType', v)}
            bind:expression={() => getExpr('VignetteType'), (v) => setExpr('VignetteType', v)}
            type="select"
            label="Vignette Type"
            options={[
                { value: 'colored', label: 'Colored' },
                { value: 'transparent', label: 'Transparent' }
            ]}
        />
        <VarField
            bind:value={() => getStr('VignetteAxis', 'both'), (v) => setVal('VignetteAxis', v)}
            bind:expression={() => getExpr('VignetteAxis'), (v) => setExpr('VignetteAxis', v)}
            type="select"
            label="Vignette Axis"
            options={[
                { value: 'both', label: 'Both' },
                { value: 'horizontal', label: 'Horizontal' },
                { value: 'vertical', label: 'Vertical' }
            ]}
        />
        <VarField
            bind:value={() => getStr('VignetteShape', 'circle'), (v) => setVal('VignetteShape', v)}
            bind:expression={() => getExpr('VignetteShape'), (v) => setExpr('VignetteShape', v)}
            type="select"
            label="Vignette Shape"
            options={[
                { value: 'circle', label: 'Circle' },
                { value: 'square', label: 'Square' }
            ]}
        />
        <VarField
            bind:value={() => getBool('VignetteReverseIsOn', false), (v) => setVal('VignetteReverseIsOn', v)}
            bind:expression={() => getExpr('VignetteReverseIsOn'), (v) => setExpr('VignetteReverseIsOn', v)}
            type="checkbox"
            label="Reverse Vignette (Center Strongest)"
        />
        <VarField
            bind:value={() => getBool('VignetteScaleWithViewport', false), (v) => setVal('VignetteScaleWithViewport', v)}
            bind:expression={() => getExpr('VignetteScaleWithViewport'), (v) => setExpr('VignetteScaleWithViewport', v)}
            type="checkbox"
            label="Scale Vignette With Viewport"
        />
        <VarField
            bind:value={() => getBool('VignetteDynamicSize', false), (v) => setVal('VignetteDynamicSize', v)}
            bind:expression={() => getExpr('VignetteDynamicSize'), (v) => setExpr('VignetteDynamicSize', v)}
            type="checkbox"
            label="Dynamic Vignette Size"
        />
        {#if supportsAffectText()}
            <VarField
                bind:value={() => getBool('VignetteAffectText', true), (v) => setVal('VignetteAffectText', v)}
                bind:expression={() => getExpr('VignetteAffectText'), (v) => setExpr('VignetteAffectText', v)}
                type="checkbox"
                label="Vignette Affects Text"
            />
        {/if}
        <VarField
            bind:value={() => getNum('VignetteStrength', 50), (v) => setVal('VignetteStrength', Math.max(0, Math.min(100, v)))}
            bind:expression={() => getExpr('VignetteStrength'), (v) => setExpr('VignetteStrength', v)}
            type="number"
            label="Vignette Strength (0-100)"
        />
        <VarField
            bind:value={() => getNum('VignetteStart', 60), (v) => setVal('VignetteStart', Math.max(0, Math.min(100, v)))}
            bind:expression={() => getExpr('VignetteStart'), (v) => setExpr('VignetteStart', v)}
            type="number"
            label="Vignette Start (0-100)"
        />
        <VarField
            bind:value={() => getNum('VignetteEnd', 100), (v) => setVal('VignetteEnd', Math.max(0, Math.min(100, v)))}
            bind:expression={() => getExpr('VignetteEnd'), (v) => setExpr('VignetteEnd', v)}
            type="number"
            label="Vignette End (0-100)"
        />
        <VarField
            bind:value={() => getNum('VignetteOpacity', 65), (v) => setVal('VignetteOpacity', Math.max(0, Math.min(100, v)))}
            bind:expression={() => getExpr('VignetteOpacity'), (v) => setExpr('VignetteOpacity', v)}
            type="number"
            label="Vignette Opacity (0-100)"
        />
        {#if getStr('VignetteType', 'colored') === 'colored' || hasExpr('VignetteType')}
            <ColorVarField
                bind:value={() => getStr('VignetteColor', '#000000'), (v) => setVal('VignetteColor', v)}
                bind:expression={() => getExpr('VignetteColor'), (v) => setExpr('VignetteColor', v)}
            />
        {/if}
    {/if}
</div>

<script lang="ts">
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import VarField from '$lib/store/VarField.svelte';

    let { styling, expressionOwner, prefix, label = 'Image' }: { styling: any; expressionOwner: any; prefix: string; label?: string } = $props();

    function key(name: string): string {
        return `${prefix}${name}`;
    }

    function supportsAffectText(): boolean {
        return prefix === 'bg' || prefix.endsWith('Bg');
    }

    function getNum(name: string, fallback = 0): number {
        const raw = styling?.[key(name)];
        const n = Number(raw);
        return Number.isFinite(n) ? n : fallback;
    }

    function getStr(name: string, fallback = ''): string {
        const raw = styling?.[key(name)];
        return typeof raw === 'string' ? raw : fallback;
    }

    function getBool(name: string, fallback = false): boolean {
        const raw = styling?.[key(name)];
        return typeof raw === 'boolean' ? raw : fallback;
    }

    function setVal(name: string, value: any): void {
        if (!styling) return;
        styling[key(name)] = value;
    }

    function getExpr(name: string): string {
        return expressionOwner?.varExpressions?.[key(name)] ?? '';
    }

    function hasExpr(name: string): boolean {
        return !!expressionOwner?.varExpressions
            && Object.prototype.hasOwnProperty.call(expressionOwner.varExpressions, key(name));
    }

    function showField(name: string, fallback = false): boolean {
        return getBool(name, fallback) || hasExpr(name);
    }

    function setExpr(name: string, value: string): void {
        if (!expressionOwner) return;
        if (!expressionOwner.varExpressions) expressionOwner.varExpressions = {};
        if (value) expressionOwner.varExpressions[key(name)] = value;
        else delete expressionOwner.varExpressions[key(name)];
        expressionOwner.varExpressions = { ...expressionOwner.varExpressions };
    }
</script>

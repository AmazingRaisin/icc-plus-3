<Dialog
    bind:open
    surface$style="width: 700px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        <span class="title--text">Editor Theme</span>
    </Title>
    <Content>
        <TabBar tabs={['Dark', 'Light']} bind:active={activeTab}>
            {#snippet tab(tab: any)}
                <Tab {tab}>
                    <TabLabel>{tab}</TabLabel>
                </Tab>
            {/snippet}
        </TabBar>
        <div class="container-fluid p-0 mt-2">
            <div class="row gy-2">
                {#each themeVars as tv (tv.key)}
                    <div class="col-sm-6 col-12">
                        <div class="theme-var-row">
                            <label class="theme-var-label">{tv.label}</label>
                            <div class="theme-var-input">
                                <input type="color" value={tv.colorValue} oninput={(e) => updateVar(tv.key, e.currentTarget.value)} class="theme-color-input" />
                                <input type="text" value={tv.value} oninput={(e) => updateVar(tv.key, e.currentTarget.value)} class="theme-text-input" />
                                <button class="theme-reset-btn" onclick={() => resetVar(tv.key)} title="Reset to default" aria-label="Reset {tv.label}">
                                    <i class="mdi mdi-refresh"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                {/each}
            </div>
            <div class="row mt-3">
                <div class="col-sm-4 col-12 pb-2">
                    <Button variant="raised" class="w-100" onclickcapture={exportTheme}>
                        <Label>Export Theme</Label>
                    </Button>
                </div>
                <div class="col-sm-4 col-12 pb-2">
                    <Button variant="raised" class="w-100" onclickcapture={() => importInput.click()}>
                        <Label>Import Theme</Label>
                    </Button>
                    <input type="file" accept=".json" bind:this={importInput} onchange={importTheme} style="display: none;" />
                </div>
                <div class="col-sm-4 col-12 pb-2">
                    <Button variant="raised" class="w-100" onclickcapture={resetAll}>
                        <Label>Reset All</Label>
                    </Button>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Tab, { Label as TabLabel } from '@smui/tab';
    import TabBar from '@smui/tab-bar';
    import { currentTheme, applyThemeVariables } from '$lib/store/store.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();

    let importInput: HTMLInputElement;
    let activeTab = $state(currentTheme.value === 'dark' ? 'Dark' : 'Light');

    interface ThemeVarDef {
        key: string;
        label: string;
        darkDefault: string;
        lightDefault: string;
    }

    const themeVarDefs: ThemeVarDef[] = [
        { key: '--app-bg', label: 'Background', darkDefault: '#1a1a1e', lightDefault: '#ffffff' },
        { key: '--app-card-bg', label: 'Card Background', darkDefault: '#2a2a2e', lightDefault: '#ffffff' },
        { key: '--app-input-bg', label: 'Input Background', darkDefault: '#333333', lightDefault: '#f5f5f5' },
        { key: '--app-toolbar-bg', label: 'Toolbar Background', darkDefault: '#333333', lightDefault: '#f5f5f5' },
        { key: '--app-text', label: 'Text Color', darkDefault: 'rgba(255,255,255,0.87)', lightDefault: 'rgba(0,0,0,0.87)' },
        { key: '--app-text-secondary', label: 'Secondary Text', darkDefault: 'rgba(255,255,255,0.6)', lightDefault: 'rgba(0,0,0,0.6)' },
        { key: '--app-border', label: 'Border Color', darkDefault: 'rgba(255,255,255,0.12)', lightDefault: 'rgba(0,0,0,0.12)' },
        { key: '--mdc-theme-surface', label: 'Surface', darkDefault: '#212125', lightDefault: '#ffffff' },
        { key: '--mdc-theme-primary', label: 'Primary', darkDefault: 'rgb(82,82,120)', lightDefault: '#6200ee' },
        { key: '--var-field-bg', label: 'Field Background', darkDefault: '#333333', lightDefault: '#f5f5f5' },
        { key: '--var-field-text', label: 'Field Text', darkDefault: 'rgba(255,255,255,0.87)', lightDefault: 'inherit' },
        { key: '--var-field-border', label: 'Field Border', darkDefault: 'rgba(255,255,255,0.3)', lightDefault: 'rgba(0,0,0,0.42)' },
    ];

    const STORAGE_KEY_DARK = 'editor-theme-overrides-dark';
    const STORAGE_KEY_LIGHT = 'editor-theme-overrides-light';
    // Legacy key for migration
    const STORAGE_KEY_LEGACY = 'editor-theme-overrides';

    function getEditingMode(): 'dark' | 'light' {
        return activeTab === 'Dark' ? 'dark' : 'light';
    }

    function storageKey(mode: 'dark' | 'light'): string {
        return mode === 'dark' ? STORAGE_KEY_DARK : STORAGE_KEY_LIGHT;
    }

    function getStoredOverrides(mode: 'dark' | 'light'): Record<string, string> {
        try {
            const raw = localStorage.getItem(storageKey(mode));
            if (raw) return JSON.parse(raw);
            // Migrate from legacy key if exists
            const legacy = localStorage.getItem(STORAGE_KEY_LEGACY);
            if (legacy) {
                const parsed = JSON.parse(legacy);
                // Store legacy overrides in the current theme's slot, then remove legacy
                localStorage.setItem(storageKey(currentTheme.value as 'dark' | 'light'), legacy);
                localStorage.removeItem(STORAGE_KEY_LEGACY);
                if (mode === currentTheme.value) return parsed;
            }
            return {};
        } catch {
            return {};
        }
    }

    function saveOverrides(overrides: Record<string, string>, mode: 'dark' | 'light') {
        localStorage.setItem(storageKey(mode), JSON.stringify(overrides));
    }

    function getDefault(def: ThemeVarDef, mode: 'dark' | 'light'): string {
        return mode === 'dark' ? def.darkDefault : def.lightDefault;
    }

    function rgbaToHex(color: string): string {
        if (color.startsWith('#')) return color;
        const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (match) {
            const r = parseInt(match[1]).toString(16).padStart(2, '0');
            const g = parseInt(match[2]).toString(16).padStart(2, '0');
            const b = parseInt(match[3]).toString(16).padStart(2, '0');
            return `#${r}${g}${b}`;
        }
        if (color === 'inherit' || color === '') return '#000000';
        return color;
    }

    let themeVars = $state(buildThemeVars());

    $effect(() => {
        // Rebuild when tab changes
        const _tab = activeTab;
        themeVars = buildThemeVars();
    });

    function buildThemeVars() {
        const mode = getEditingMode();
        const overrides = getStoredOverrides(mode);
        return themeVarDefs.map(def => {
            const val = overrides[def.key] || getDefault(def, mode);
            return {
                key: def.key,
                label: def.label,
                value: val,
                colorValue: rgbaToHex(val)
            };
        });
    }

    function updateVar(key: string, newValue: string) {
        const mode = getEditingMode();
        const overrides = getStoredOverrides(mode);
        overrides[key] = newValue;
        saveOverrides(overrides, mode);
        // Apply immediately if editing current theme
        if (mode === currentTheme.value) {
            document.documentElement.style.setProperty(key, newValue);
        }
        themeVars = buildThemeVars();
    }

    function resetVar(key: string) {
        const mode = getEditingMode();
        const overrides = getStoredOverrides(mode);
        delete overrides[key];
        saveOverrides(overrides, mode);
        if (mode === currentTheme.value) {
            applyThemeVariables(currentTheme.value);
            reapplyOverrides(mode);
        }
        themeVars = buildThemeVars();
    }

    function resetAll() {
        const mode = getEditingMode();
        localStorage.removeItem(storageKey(mode));
        if (mode === currentTheme.value) {
            applyThemeVariables(currentTheme.value);
        }
        themeVars = buildThemeVars();
    }

    function reapplyOverrides(mode: 'dark' | 'light') {
        const overrides = getStoredOverrides(mode);
        for (const [key, value] of Object.entries(overrides)) {
            document.documentElement.style.setProperty(key, value);
        }
    }

    function exportTheme() {
        const mode = getEditingMode();
        const overrides = getStoredOverrides(mode);
        const data = { theme: mode, overrides };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `editor-theme-${mode}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    function importTheme() {
        const file = importInput.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target?.result as string);
                if (data.overrides && typeof data.overrides === 'object') {
                    const mode = getEditingMode();
                    saveOverrides(data.overrides, mode);
                    if (mode === currentTheme.value) {
                        applyThemeVariables(currentTheme.value);
                        reapplyOverrides(mode);
                    }
                    themeVars = buildThemeVars();
                }
            } catch {
                // Invalid file
            }
        };
        reader.readAsText(file);
        importInput.value = '';
    }
</script>
<style>
    .theme-var-row {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 6px 0;
    }
    .theme-var-label {
        font-size: 12px;
        font-weight: 500;
        color: var(--app-text-secondary, rgba(0,0,0,0.6));
    }
    .theme-var-input {
        display: flex;
        align-items: center;
        gap: 6px;
    }
    .theme-color-input {
        width: 36px;
        height: 36px;
        padding: 2px;
        border: 1px solid var(--app-border, #ccc);
        border-radius: 4px;
        cursor: pointer;
        background: transparent;
    }
    .theme-text-input {
        flex: 1;
        padding: 6px 8px;
        border: 1px solid var(--app-border, #ccc);
        border-radius: 4px;
        font-size: 13px;
        font-family: monospace;
        background: var(--app-input-bg, #f5f5f5);
        color: var(--app-text, inherit);
        min-width: 0;
    }
    .theme-text-input:focus {
        outline: none;
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .theme-reset-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        min-width: 32px;
        border: 1px solid var(--app-border, #ccc);
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--app-text-secondary, #666);
        font-size: 18px;
        padding: 0;
        transition: background 0.15s, color 0.15s;
    }
    .theme-reset-btn:hover {
        background: var(--app-border, #eee);
        color: var(--mdc-theme-primary, #6200ee);
    }
</style>

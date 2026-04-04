<div class="element-palette">
    <div class="palette-toolbar">
        {#each toolbarItems as item (item.tooltip)}
            <!-- svelte-ignore a11y_consider_explicit_label -->
            <button class="toolbar-btn" onclick={item.action} title={item.tooltip}>
                {#if item.svgIcon}
                    {@html item.svgIcon}
                {:else}
                    <i class="mdi mdi-{item.icon}"></i>
                {/if}
            </button>
        {/each}
    </div>
    <div class="palette-section-title">Elements</div>
    <div class="palette-grid">
        {#each paletteItems as item (item.type)}
            <div
                class="palette-card"
                draggable="true"
                ondragstart={(e) => handleDragStart(e, item)}
                role="button"
                tabindex="0"
            >
                <div class="palette-card-preview">
                    {@html item.preview}
                </div>
                <span class="palette-card-label">{item.label}</span>
            </div>
        {/each}
    </div>
    <div class="palette-bottom">
        <button class="palette-action-btn" onclick={onbuildform} title="Open Build Form">
            <i class="mdi mdi-format-list-checks"></i>
            <span>Build Form</span>
        </button>
        {#if showBackpack}
            <button class="palette-action-btn" onclick={onopenbackpack} title="Open Backpack">
                <i class="mdi mdi-checkbox-marked-circle-outline"></i>
                <span>Backpack</span>
            </button>
        {/if}
    </div>
</div>

<script lang="ts">
    type PaletteItem = {
        type: string;
        label: string;
        icon: string;
        preview: string;
    };

    type ToolbarItem = {
        action: () => void;
        tooltip: string;
        icon: string;
        svgIcon?: string;
    };

    let { ondrop, toolbarItems = [], onbuildform = () => {}, showBackpack = false, onopenbackpack = () => {} }: {
        ondrop: (type: string) => void;
        toolbarItems?: ToolbarItem[];
        onbuildform?: () => void;
        showBackpack?: boolean;
        onopenbackpack?: () => void;
    } = $props();

    const paletteItems: PaletteItem[] = [
        {
            type: 'row', label: 'Row', icon: 'table-row',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="10" rx="2" fill="#e8eaf6" stroke="#7986cb" stroke-width=".7"/>
                <rect x="1" y="14" width="24" height="29" rx="2" fill="#c5cae9" stroke="#7986cb" stroke-width=".7"/>
                <rect x="28" y="14" width="24" height="29" rx="2" fill="#c5cae9" stroke="#7986cb" stroke-width=".7"/>
                <rect x="55" y="14" width="24" height="29" rx="2" fill="#c5cae9" stroke="#7986cb" stroke-width=".7"/>
                <rect x="4" y="3" width="20" height="2" rx="1" fill="#5c6bc0"/>
                <rect x="4" y="6" width="40" height="1.5" rx=".75" fill="#9fa8da"/>
            </svg>`
        },
        {
            type: 'choice', label: 'Choice', icon: 'card-outline',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="2" width="64" height="40" rx="3" fill="#e8eaf6" stroke="#7986cb" stroke-width=".7"/>
                <rect x="12" y="5" width="56" height="16" rx="2" fill="#c5cae9"/>
                <rect x="12" y="24" width="30" height="2" rx="1" fill="#5c6bc0"/>
                <rect x="12" y="28" width="52" height="1.5" rx=".75" fill="#9fa8da"/>
                <rect x="12" y="32" width="40" height="1.5" rx=".75" fill="#9fa8da"/>
                <rect x="12" y="36" width="20" height="2" rx="1" fill="#66bb6a"/>
            </svg>`
        },
        {
            type: 'freeform-row', label: 'Free Form', icon: 'shape',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="42" rx="2" fill="#fff3e0" stroke="#ffb74d" stroke-width=".7" stroke-dasharray="3 2"/>
                <rect x="5" y="4" width="22" height="16" rx="2" fill="#ffe0b2" stroke="#ffa726" stroke-width=".5"/>
                <rect x="35" y="8" width="18" height="14" rx="2" fill="#ffe0b2" stroke="#ffa726" stroke-width=".5"/>
                <rect x="12" y="26" width="28" height="12" rx="2" fill="#ffe0b2" stroke="#ffa726" stroke-width=".5"/>
                <rect x="55" y="18" width="20" height="20" rx="2" fill="#ffe0b2" stroke="#ffa726" stroke-width=".5"/>
                <path d="M30 12l-4 6h8z" fill="#ffa726" opacity=".6"/>
                <circle cx="64" cy="28" r="5" fill="#ffa726" opacity=".4"/>
            </svg>`
        },
        {
            type: 'freeform-choice-row', label: 'Choice Freeform', icon: 'view-grid-plus',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="42" rx="2" fill="#ede7f6" stroke="#9575cd" stroke-width=".7" stroke-dasharray="3 2"/>
                <rect x="5" y="4" width="70" height="8" rx="2" fill="#d1c4e9" stroke="#9575cd" stroke-width=".5"/>
                <rect x="7" y="14" width="32" height="24" rx="2" fill="#e8eaf6" stroke="#7986cb" stroke-width=".5"/>
                <rect x="41" y="19" width="32" height="19" rx="2" fill="#e8eaf6" stroke="#7986cb" stroke-width=".5"/>
                <rect x="10" y="17" width="14" height="7" rx="1" fill="#c5cae9"/>
                <rect x="44" y="22" width="14" height="6" rx="1" fill="#c5cae9"/>
                <rect x="10" y="27" width="18" height="2" rx="1" fill="#5c6bc0"/>
                <rect x="44" y="30" width="20" height="2" rx="1" fill="#5c6bc0"/>
            </svg>`
        },
        {
            type: 'freeform-choice', label: 'Free Choice', icon: 'image-area',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="2" width="64" height="40" rx="3" fill="#fce4ec" stroke="#f48fb1" stroke-width=".7"/>
                <rect x="12" y="5" width="56" height="28" rx="2" fill="#f8bbd0" stroke="#f48fb1" stroke-width=".5" stroke-dasharray="3 2"/>
                <rect x="16" y="8" width="16" height="10" rx="1" fill="#fff" stroke="#f48fb1" stroke-width=".4"/>
                <rect x="38" y="12" width="14" height="12" rx="1" fill="#fff" stroke="#f48fb1" stroke-width=".4"/>
                <rect x="12" y="36" width="20" height="2" rx="1" fill="#e91e63"/>
                <circle cx="52" cy="37" r="3" fill="#66bb6a" opacity=".6"/>
            </svg>`
        },
        {
            type: 'global-sprite', label: 'Sprite', icon: 'sticker-emoji',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="42" rx="2" fill="#fffde7" stroke="#fdd835" stroke-width=".7"/>
                <rect x="6" y="6" width="68" height="32" rx="2" fill="#fff8e1" stroke="#ffd54f" stroke-width=".5"/>
                <rect x="20" y="10" width="26" height="22" rx="2" fill="#e3f2fd" stroke="#42a5f5" stroke-width=".5"/>
                <rect x="22" y="12" width="22" height="14" rx="1" fill="#bbdefb"/>
                <path d="M24 25l6-6 5 4 4-3 3 5z" fill="#42a5f5" opacity=".5"/>
                <rect x="49" y="13" width="6" height="6" rx="1" fill="#ef5350"/>
                <rect x="57" y="13" width="6" height="6" rx="1" fill="#66bb6a"/>
                <rect x="49" y="22" width="14" height="2" rx="1" fill="#5c6bc0"/>
            </svg>`
        },
        {
            type: 'text-block', label: 'Text Block', icon: 'text-box-outline',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="42" rx="2" fill="#e8f5e9" stroke="#66bb6a" stroke-width=".7"/>
                <rect x="6" y="5" width="36" height="3" rx="1.5" fill="#43a047"/>
                <rect x="6" y="12" width="68" height="2" rx="1" fill="#a5d6a7"/>
                <rect x="6" y="17" width="64" height="2" rx="1" fill="#a5d6a7"/>
                <rect x="6" y="22" width="68" height="2" rx="1" fill="#a5d6a7"/>
                <rect x="6" y="27" width="56" height="2" rx="1" fill="#a5d6a7"/>
                <rect x="6" y="32" width="68" height="2" rx="1" fill="#a5d6a7"/>
                <rect x="6" y="37" width="44" height="2" rx="1" fill="#a5d6a7"/>
            </svg>`
        },
        {
            type: 'image-block', label: 'Image Block', icon: 'image-outline',
            preview: `<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="78" height="42" rx="2" fill="#e3f2fd" stroke="#64b5f6" stroke-width=".7"/>
                <rect x="6" y="5" width="68" height="34" rx="2" fill="#bbdefb" stroke="#42a5f5" stroke-width=".5"/>
                <path d="M20 30l10-12 8 8 6-5 16 9H20z" fill="#42a5f5" opacity=".5"/>
                <circle cx="24" cy="16" r="5" fill="#ffca28" opacity=".7"/>
                <path d="M56 15l-3 4h6z" fill="#64b5f6" opacity=".4"/>
            </svg>`
        },
    ];

    function handleDragStart(e: DragEvent, item: PaletteItem) {
        if (e.dataTransfer) {
            e.dataTransfer.setData('text/plain', item.type);
            e.dataTransfer.effectAllowed = 'copy';
        }
    }
</script>

<style>
    .element-palette {
        width: 220px;
        min-width: 220px;
        background: var(--mdc-theme-surface, #fff);
        border-right: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        display: flex;
        flex-direction: column;
        height: 100vh;
        position: fixed;
        top: 0;
        left: 0;
        overflow-y: auto;
        z-index: 50;
    }
    .palette-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 2px;
        padding: 6px;
        border-bottom: 1px solid var(--mdc-theme-text-hint-on-background, #ddd);
        justify-content: center;
    }
    .toolbar-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
        color: var(--mdc-theme-text-primary-on-background, #333);
        transition: background 0.15s;
    }
    .toolbar-btn:hover {
        background: var(--mdc-theme-text-hint-on-background, #e8e8e8);
    }
    .toolbar-btn :global(.mdi) {
        font-size: 20px;
    }
    .toolbar-btn :global(svg) {
        width: 20px;
        height: 20px;
    }
    .palette-section-title {
        padding: 8px 10px 4px;
        font-size: 11px;
        font-weight: 600;
        color: var(--mdc-theme-text-secondary-on-background, #888);
        text-transform: uppercase;
        letter-spacing: 0.8px;
    }
    .palette-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        padding: 6px 8px;
        flex: 1;
        align-content: start;
    }
    .palette-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 4px 4px 6px;
        border-radius: 8px;
        cursor: grab;
        border: 1px solid var(--mdc-theme-text-hint-on-background, #ddd);
        background: var(--mdc-theme-surface, #fff);
        transition: background 0.15s, box-shadow 0.15s, transform 0.1s;
        user-select: none;
    }
    .palette-card:hover {
        background: var(--mdc-theme-text-hint-on-background, #f0f0f0);
        box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        transform: translateY(-1px);
    }
    .palette-card:active {
        cursor: grabbing;
        transform: translateY(0);
    }
    .palette-card-preview {
        width: 100%;
        height: 52px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        margin-bottom: 2px;
        overflow: hidden;
    }
    .palette-card-preview :global(svg) {
        width: 100%;
        height: 100%;
    }
    .palette-card-label {
        font-size: 10px;
        text-align: center;
        line-height: 1.2;
        color: var(--mdc-theme-text-primary-on-background, #333);
        font-weight: 500;
    }
    .palette-bottom {
        padding: 8px;
        border-top: 1px solid var(--mdc-theme-text-hint-on-background, #ddd);
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    .palette-action-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border: none;
        border-radius: 6px;
        background: var(--mdc-theme-text-hint-on-background, #f0f0f0);
        cursor: pointer;
        color: var(--mdc-theme-text-primary-on-background, #333);
        font-size: 12px;
        transition: background 0.15s;
        width: 100%;
    }
    .palette-action-btn:hover {
        background: var(--mdc-theme-text-disabled-on-background, #ddd);
    }
    .palette-action-btn :global(.mdi) {
        font-size: 18px;
    }
</style>

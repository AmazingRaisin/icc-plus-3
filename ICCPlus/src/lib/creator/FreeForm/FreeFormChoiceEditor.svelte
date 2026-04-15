<div class="freeform-choice-editor" bind:this={container} onpointerdown={() => closeSettings()}>
    <div class="freeform-layout-toolbar">
        <div class="layout-title">
            {activeLayoutLabel}
        </div>
        <div class="layout-toolbar-actions">
            <button type="button" class="layout-nav-btn" onclick={(e) => { e.stopPropagation(); goToPreviousLayout(); }} disabled={layoutCount <= 1} aria-label="Previous Layout">
                <span class="mdi mdi-chevron-left"></span>
            </button>
            <button type="button" class="layout-nav-btn" onclick={(e) => { e.stopPropagation(); goToNextLayout(); }} disabled={layoutCount <= 1} aria-label="Next Layout">
                <span class="mdi mdi-chevron-right"></span>
            </button>
            <button type="button" class="layout-nav-btn add-layout-btn" onclick={(e) => { e.stopPropagation(); addLayout(); }} aria-label="Add Layout">
                <span class="mdi mdi-plus"></span>
            </button>
            <button
                type="button"
                class="layout-nav-btn delete-layout-btn"
                onclick={(e) => { e.stopPropagation(); deleteActiveLayout(); }}
                disabled={!canDeleteActiveLayout}
                aria-label="Delete Layout"
            >
                <span class="mdi mdi-delete"></span>
            </button>
        </div>
    </div>

    <div class="layout-meta">
        <div class="layout-meta-grid">
            <div class="layout-meta-col">
                {#if activeLayout && hasFiniteMaxWidth(activeLayout.maxWidth)}
                    <div class="layout-meta-field">
                        <label class="layout-meta-label">
                            Max Screen Width (px):
                            <input
                                type="range"
                                class="layout-meta-slider"
                                min="240"
                                max="3840"
                                step="1"
                                value={Math.round(Number(activeLayout.maxWidth))}
                                oninput={(e) => updateActiveLayoutMaxWidth((e.currentTarget as HTMLInputElement).value)}
                            />
                            <input
                                type="number"
                                class="layout-meta-input"
                                min="1"
                                step="1"
                                value={activeLayout.maxWidth}
                                oninput={(e) => updateActiveLayoutMaxWidth((e.currentTarget as HTMLInputElement).value)}
                            />
                        </label>
                    </div>
                {:else}
                    <div class="layout-meta-note">Default layout (used when screen is wider than all custom layout widths).</div>
                {/if}
            </div>
            <div class="layout-meta-col">
                <div class="layout-meta-field">
                    <label class="layout-meta-label">
                        Container Height:
                        <input
                            type="range"
                            class="layout-meta-slider"
                            min="100"
                            max="4000"
                            step="1"
                            value={activeContainerHeight}
                            oninput={(e) => updateActiveContainerHeight((e.currentTarget as HTMLInputElement).value)}
                        />
                        <input
                            type="number"
                            class="layout-meta-input"
                            min="100"
                            max="4000"
                            step="1"
                            value={activeContainerHeight}
                            oninput={(e) => updateActiveContainerHeight((e.currentTarget as HTMLInputElement).value)}
                        />
                    </label>
                </div>
            </div>
            <div class="layout-meta-col layout-meta-zoom-col">
                <button type="button" class="layout-nav-btn zoom-out-btn" onclick={(e) => { e.stopPropagation(); toggleZoomOutMode(); }}>
                    {zoomOutMode ? 'Zoom 1:1' : 'Zoom Out'}
                </button>
            </div>
        </div>
    </div>

    <div class="freeform-choice-canvas-host" class:zoomed={zoomOutMode} bind:clientWidth={canvasHostWidth}>
        <div class="freeform-choice-canvas-viewport" style={canvasViewportStyle}>
            <div
                class="freeform-choice-canvas icc-preview-render-root"
                bind:this={canvas}
                bind:clientWidth={canvasWidth}
                role="application"
                style={canvasStyle}
            >
                {#each sortedPlacements as placement, i (placement.id)}
                    {@const choice = getPreviewChoiceById(placement.choiceId)}
                    <div
                        class="freeform-choice-item"
                        class:selected={settingsPlacementId === placement.id}
                        role="presentation"
                        style={getEditorPlacementStyle(placement, i)}
                        onpointerdown={(e) => startDrag(e, placement.id)}
                        oncontextmenu={(e) => openSettings(e, placement.id)}
                    >
                        <div class="freeform-choice-preview">
                            {#if choice}
                                <div class="freeform-choice-preview-content" style={getEditorPreviewScaleStyle(placement)}>
                                    {#key `${placement.id}:${placement.choiceId ?? ''}:${previewRenderToken}`}
                                        <AppObject
                                            row={previewRowForCanvas}
                                            choice={choice}
                                            index={getChoiceRenderIndexById(choice.id, i)}
                                            windowWidth={windowWidth}
                                            bCreatorMode={false}
                                            viewerMode={true}
                                            preloadImages={preloadImages}
                                            isBackpack={isBackpack}
                                            mainDiv={mainDiv}
                                            forceObjectWidthClass="col-12"
                                        />
                                    {/key}
                                </div>
                            {:else}
                                <button
                                    type="button"
                                    class="choice-placeholder"
                                    onclick={(e) => {
                                        e.stopPropagation();
                                        openPlaceholderSettings(e, placement.id);
                                    }}
                                >
                                    <div class="choice-placeholder-title">Canvas Choice</div>
                                    <div class="choice-placeholder-text">
                                        {placement.choiceId ? `ID: ${placement.choiceId}` : 'No choice ID set'}
                                    </div>
                                    <div class="choice-placeholder-hint">Click cog to set Choice ID</div>
                                </button>
                            {/if}
                        </div>
                        <div class="choice-controls" role="presentation" onpointerdown={(e) => e.stopPropagation()} oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <button class="z-handle z-forward-handle" aria-label="Move forward" onclick={() => moveForward(placement.id)}>
                                <span>&gt;</span>
                            </button>
                            <button class="z-handle z-backward-handle" aria-label="Move backward" onclick={() => moveBackward(placement.id)}>
                                <span>&lt;</span>
                            </button>
                            <button class="z-handle settings-handle" aria-label="Placement settings" onclick={(e) => { e.stopPropagation(); openSettingsFromButton(e, placement.id); }}>
                                <span class="mdi mdi-cog"></span>
                            </button>
                        </div>
                        <div class="resize-handle" onpointerdown={(e) => { e.stopPropagation(); startResize(e, placement.id); }}></div>
                        <button class="delete-handle" aria-label="Remove canvas choice" onclick={(e) => { e.stopPropagation(); removePlacement(placement.id); }}>
                            <span class="mdi mdi-close"></span>
                        </button>
                        {#if resizePlacementId === placement.id}
                            <div class="resize-size-label" aria-hidden="true">{getPlacementResizeLabel(placement)}</div>
                        {/if}
                    </div>
                {/each}
            </div>
        </div>
    </div>

    <div class="freeform-controls">
        <label class="snap-label">
            <input type="checkbox" bind:checked={() => data.snapIsOn ?? true, (v) => data.snapIsOn = v} />
            Overlap Snap
        </label>
        <label class="snap-label">
            Threshold:
            <input type="number" bind:value={() => data.snapThreshold ?? 8, (v) => data.snapThreshold = v} min={0} max={64} step="0.5" class="threshold-input" />
        </label>
        <button class="add-choice-btn" onclick={addPlacement}>
            <span class="mdi mdi-plus"></span> Add Canvas Choice
        </button>
    </div>

    {#if selectedPlacement}
        <div
            use:portalToBody
            class="freeform-settings-backdrop"
            onpointerdown={(e) => { e.preventDefault(); e.stopPropagation(); closeSettings(); }}
            oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); closeSettings(); }}
        ></div>
        <div
            bind:this={settingsPanel}
            use:portalToBody
            class="freeform-settings-panel"
            role="dialog"
            aria-label="Freeform choice settings"
            tabindex="-1"
            style="position: absolute; left: {settingsX}px; top: {settingsY}px;"
            onpointerdown={(e) => e.stopPropagation()}
            oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
        >
            <div class="settings-title">
                Choice Settings
                <button type="button" class="settings-close" onclick={closeSettings} aria-label="Close settings">
                    <span class="mdi mdi-close"></span>
                </button>
            </div>

            <label class="settings-row">
                <span>Choice ID</span>
                <select
                    value={selectedPlacement.choiceId ?? ''}
                    onchange={(e) => setChoiceIdForPlacement(selectedPlacement.id, (e.currentTarget as HTMLSelectElement).value)}
                >
                    <option value="">-- Select Choice --</option>
                    {#each normalChoices as rowChoice}
                        <option value={rowChoice.id}>
                            {rowChoice.id}{rowChoice.debugTitle ? ` (${rowChoice.debugTitle})` : ''}
                        </option>
                    {/each}
                </select>
                <input
                    type="text"
                    list={choiceIdListId}
                    value={selectedPlacement.choiceId ?? ''}
                    placeholder="Enter a choice ID from this row"
                    oninput={(e) => setChoiceIdForPlacement(selectedPlacement.id, (e.currentTarget as HTMLInputElement).value)}
                />
                <datalist id={choiceIdListId}>
                    {#each normalChoices as rowChoice}
                        <option value={rowChoice.id}>{rowChoice.id}</option>
                    {/each}
                </datalist>
            </label>

            <div class="settings-choice-status">
                {#if selectedPlacement.choiceId && !selectedPlacementChoice}
                    Choice ID not found in this row.
                {:else if selectedPlacementChoice}
                    Linked: {selectedPlacementChoice.id}
                {:else}
                    Set a choice ID to render a choice in this canvas slot.
                {/if}
            </div>

            <label class="settings-row">
                <span>Position Mode</span>
                <select value={getPositionMode(selectedPlacement)} onchange={(e) => setPositionMode(selectedPlacement.id, (e.target as HTMLSelectElement).value as FreeFormMode)}>
                    <option value="relative">Relative (%)</option>
                    <option value="fixed">Fixed (scales)</option>
                    <option value="absolute">Absolute (px)</option>
                </select>
            </label>

            <label class="settings-row">
                <span>Scale Mode</span>
                <select value={getScaleMode(selectedPlacement)} onchange={(e) => setScaleMode(selectedPlacement.id, (e.target as HTMLSelectElement).value as FreeFormMode)}>
                    <option value="relative">Relative (%)</option>
                    <option value="fixed">Fixed (scales)</option>
                    <option value="absolute">Absolute (px)</option>
                </select>
            </label>

            <div class="settings-grid">
                <label>
                    <span>X ({getPositionUnit(selectedPlacement)})</span>
                    <input type="number" step="0.1" bind:value={selectedPlacement.x} />
                </label>
                <label>
                    <span>Y ({getPositionUnit(selectedPlacement)})</span>
                    <input type="number" step="0.1" bind:value={selectedPlacement.y} />
                </label>
                <label>
                    <span>Width ({getScaleUnit(selectedPlacement)})</span>
                    <input type="number" step="0.1" min="0" bind:value={selectedPlacement.width} />
                </label>
                <label>
                    <span>Height ({getScaleUnit(selectedPlacement)})</span>
                    <input type="number" step="0.1" min="0" bind:value={selectedPlacement.height} />
                </label>
                <label>
                    <span>Scale</span>
                    <input
                        type="number"
                        step="0.05"
                        min="0.05"
                        value={getPlacementScale(selectedPlacement)}
                        oninput={(e) => setPlacementScale(selectedPlacement.id, (e.currentTarget as HTMLInputElement).value)}
                    />
                </label>
                <label class="settings-checkbox">
                    <span>Ignore Interactions</span>
                    <input
                        type="checkbox"
                        checked={!!selectedPlacement.ignoreInteractions}
                        onchange={(e) => setPlacementIgnoreInteractions(selectedPlacement.id, (e.currentTarget as HTMLInputElement).checked)}
                    />
                </label>
            </div>

            <div class="settings-help">
                `Relative` uses container percentages. `Fixed` stores px values that scale with container width. `Absolute` uses raw px.
            </div>
        </div>
    {/if}
</div>

<script lang="ts">
    import AppObject from '../AppObject.svelte';
    import type { Choice, FreeFormChoiceElement, FreeFormChoiceLayout, FreeFormChoicePlacement, Row } from '$lib/store/types';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';
    type CanvasMetrics = { width: number; height: number };
    type PixelRect = { left: number; top: number; width: number; height: number };
    const MIN_PLACEMENT_SIZE_PX = 2;

    let {
        data = $bindable(),
        row,
        windowWidth,
        preloadImages = false,
        isBackpack = false,
        mainDiv
    }: {
        data: FreeFormChoiceElement;
        row: Row;
        windowWidth: number;
        preloadImages?: boolean;
        isBackpack?: boolean;
        mainDiv?: HTMLDivElement;
    } = $props();

    let container: HTMLDivElement;
    let canvas: HTMLDivElement;
    let settingsPanel = $state<HTMLDivElement | undefined>();
    let canvasWidth = $state(0);
    let canvasHostWidth = $state(0);
    let viewportHeight = $state(0);
    let initialized = $state(false);

    let settingsPlacementId = $state<string | null>(null);
    let settingsX = $state(0);
    let settingsY = $state(0);
    let zoomOutMode = $state(false);
    let suppressSettingsOpenUntil = 0;
    let previewRenderToken = $state(0);
    let wasEditorVisible = $state(false);

    let normalChoices = $derived((row.objects ?? []).filter((choice) => !choice.isFreeFormChoice));
    let previewRowForCanvas = $derived.by(() => {
        const base = row as Row;
        return {
            ...base,
            isEditModeOn: false,
            isSimpleEditMode: false
        } as Row;
    });
    let previewChoicesById = $derived.by(() => {
        const map = new Map<string, Choice>();
        const list = normalChoices;
        for (let i = 0; i < list.length; i++) {
            const choice = list[i];
            map.set(choice.id, {
                ...choice,
                isEditModeOn: false
            } as Choice);
        }
        return map;
    });
    let activeLayoutIndex = $derived.by(() => {
        const layouts = data.layouts ?? [];
        if (!layouts.length) return 0;
        const raw = Number(data.activeLayoutIndex ?? 0);
        const index = Number.isFinite(raw) ? Math.floor(raw) : 0;
        return Math.max(0, Math.min(layouts.length - 1, index));
    });
    let activeLayout = $derived((data.layouts ?? [])[activeLayoutIndex] as FreeFormChoiceLayout | undefined);
    let layoutCount = $derived((data.layouts ?? []).length);
    let canDeleteActiveLayout = $derived.by(() => {
        if (!activeLayout) return false;
        if (layoutCount <= 1) return false;
        return hasFiniteMaxWidth(activeLayout.maxWidth);
    });
    let activeLayoutLabel = $derived.by(() => {
        if (!activeLayout) return 'Layout 1 / 1';
        if (hasFiniteMaxWidth(activeLayout.maxWidth)) {
            return `Layout ${activeLayoutIndex + 1} / ${layoutCount} (<= ${Math.round(Number(activeLayout.maxWidth))}px)`;
        }
        return `Layout ${activeLayoutIndex + 1} / ${layoutCount} (Default)`;
    });
    let activeContainerHeight = $derived.by(() => {
        if (!activeLayout) return 400;
        return normalizePositiveNumber(activeLayout.containerHeight, 400);
    });
    let editorCanvasWidth = $derived.by(() => {
        if (activeLayout && hasFiniteMaxWidth(activeLayout.maxWidth)) return Math.round(Number(activeLayout.maxWidth));
        if (activeLayout && hasFiniteMaxWidth(activeLayout.containerWidth)) return Math.round(Number(activeLayout.containerWidth));
        if (canvasHostWidth > 0) return Math.round(canvasHostWidth);
        return Math.max(900, Math.round(windowWidth || 0));
    });
    let zoomScale = $derived.by(() => {
        if (!zoomOutMode) return 1;
        const baseWidth = Math.max(editorCanvasWidth, 1);
        const baseHeight = Math.max(activeContainerHeight, 1);
        const hostInnerWidth = Math.max((canvasHostWidth || baseWidth) - 16, 1);
        const availableWidth = hostInnerWidth;
        const availableHeight = Math.max(Math.min((viewportHeight || 800) * 0.6, 900), 220);
        const scale = Math.min(1, availableWidth / baseWidth, availableHeight / baseHeight);
        return Number.isFinite(scale) && scale > 0 ? scale : 1;
    });
    let canvasStyle = $derived.by(() => {
        const transform = zoomScale !== 1 ? `transform: scale(${zoomScale}); transform-origin: top left;` : '';
        return `width: ${editorCanvasWidth}px; height: ${activeContainerHeight}px; position: relative; ${transform}`;
    });
    let canvasViewportStyle = $derived.by(() => {
        if (!zoomOutMode) return `height: ${activeContainerHeight}px;`;
        const width = Math.max(1, editorCanvasWidth * zoomScale);
        const height = Math.max(1, activeContainerHeight * zoomScale);
        return `width: ${width}px; height: ${height}px;`;
    });
    let sortedPlacements = $derived(
        [...(activeLayout?.choices ?? [])].sort((a, b) => {
            const zA = a.zIndex ?? 0;
            const zB = b.zIndex ?? 0;
            if (zA !== zB) return zA - zB;
            return a.id.localeCompare(b.id);
        })
    );
    let selectedPlacement = $derived.by(() => {
        if (!settingsPlacementId) return null;
        return activeLayout?.choices?.find((p) => p.id === settingsPlacementId) ?? null;
    });
    let selectedPlacementChoice = $derived.by(() => {
        if (!selectedPlacement?.choiceId) return undefined;
        return getChoiceById(selectedPlacement.choiceId);
    });
    let choiceIdListId = $derived(`freeform-choice-ids-${row.id}`);
    const FALLBACK_POINTBAR_RESERVED_HEIGHT = 56;

    $effect(() => {
        if (initialized) return;
        initialized = true;
        ensureLayoutsInitialized();
    });

    $effect(() => {
        if (!activeLayout) return;
        if (hasFiniteMaxWidth(activeLayout.maxWidth)) {
            const maxWidth = Math.round(Number(activeLayout.maxWidth));
            if (activeLayout.containerWidth !== maxWidth) activeLayout.containerWidth = maxWidth;
        } else if (!hasFiniteMaxWidth(activeLayout.containerWidth) && canvasWidth > 0) {
            activeLayout.containerWidth = Math.round(canvasWidth);
        }
    });

    $effect(() => {
        if (!selectedPlacement || !settingsPanel) return;
        if (typeof window === 'undefined') return;
        const panelRect = settingsPanel.getBoundingClientRect();
        const pad = 8;
        const pointBarReservedHeight = getPointBarReservedHeight();
        const minX = window.scrollX + pad;
        const minY = window.scrollY + pad;
        const maxX = Math.max(minX, window.scrollX + window.innerWidth - panelRect.width - pad);
        const maxY = Math.max(minY, window.scrollY + window.innerHeight - panelRect.height - pointBarReservedHeight - pad);
        const nextX = Math.min(Math.max(minX, settingsX), maxX);
        const nextY = Math.min(Math.max(minY, settingsY), maxY);
        if (nextX !== settingsX) settingsX = nextX;
        if (nextY !== settingsY) settingsY = nextY;
    });

    $effect(() => {
        if (typeof window === 'undefined') return;
        const onResize = () => {
            viewportHeight = Math.max(window.innerHeight || 0, 1);
        };
        onResize();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    });

    $effect(() => {
        if (typeof window === 'undefined') return;
        const onGlobalPointerDown = (event: PointerEvent) => {
            if (!settingsPlacementId) return;
            const target = event.target as Node | null;
            if (target && settingsPanel && settingsPanel.contains(target)) return;
            closeSettings();
        };
        window.addEventListener('pointerdown', onGlobalPointerDown, true);
        return () => window.removeEventListener('pointerdown', onGlobalPointerDown, true);
    });

    $effect(() => {
        const isVisible = !!row.isEditModeOn;
        if (isVisible && !wasEditorVisible) {
            previewRenderToken += 1;
            queueMicrotask(() => {
                previewRenderToken += 1;
            });
            if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(() => {
                    previewRenderToken += 1;
                });
            }
        }
        wasEditorVisible = isVisible;
    });

    function normalizePositiveNumber(value: unknown, fallback: number) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0 ? n : fallback;
    }

    function hasFiniteMaxWidth(value: unknown) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0;
    }

    function clonePlacement(placement: FreeFormChoicePlacement): FreeFormChoicePlacement {
        return {
            id: placement.id,
            choiceId: placement.choiceId ?? '',
            x: Number(placement.x ?? 0),
            y: Number(placement.y ?? 0),
            width: Number(placement.width ?? 80),
            height: Number(placement.height ?? 30),
            scale: normalizePositiveNumber(placement.scale, 1),
            ignoreInteractions: !!placement.ignoreInteractions,
            positionMode: placement.positionMode,
            scaleMode: placement.scaleMode,
            zIndex: Number(placement.zIndex ?? 0)
        };
    }

    function getPlacementScale(placement: FreeFormChoicePlacement) {
        return normalizePositiveNumber(placement.scale, 1);
    }

    function sortLayouts(layouts: FreeFormChoiceLayout[]) {
        const defaults = layouts.filter((layout) => !hasFiniteMaxWidth(layout.maxWidth));
        const defaultLayout = defaults[0] ?? {
            id: `${data.id}_layout_default`,
            choices: [],
            containerHeight: 400
        };
        const customLayouts = layouts
            .filter((layout) => layout !== defaultLayout)
            .map((layout) => ({
                ...layout,
                maxWidth: hasFiniteMaxWidth(layout.maxWidth) ? Math.round(Number(layout.maxWidth)) : undefined
            }))
            .sort((a, b) => Number(a.maxWidth) - Number(b.maxWidth));
        return [defaultLayout, ...customLayouts];
    }

    function normalizeSlotSets(layouts: FreeFormChoiceLayout[]) {
        const orderedIds: string[] = [];
        const templateById = new Map<string, FreeFormChoicePlacement>();
        for (const layout of layouts) {
            for (const placement of layout.choices ?? []) {
                if (!placement?.id || templateById.has(placement.id)) continue;
                orderedIds.push(placement.id);
                templateById.set(placement.id, clonePlacement(placement));
            }
        }
        for (const layout of layouts) {
            const byId = new Map<string, FreeFormChoicePlacement>();
            for (const placement of layout.choices ?? []) {
                if (!placement?.id || byId.has(placement.id)) continue;
                byId.set(placement.id, clonePlacement(placement));
            }
            layout.choices = orderedIds.map((id, index) => {
                const existing = byId.get(id);
                if (existing) return existing;
                const template = templateById.get(id);
                if (!template) {
                    return {
                        id,
                        choiceId: '',
                        x: 6 + ((index % 5) * 2),
                        y: 6 + ((index % 5) * 2),
                        width: 88,
                        height: 35,
                        scale: 1,
                        ignoreInteractions: false,
                        zIndex: index
                    };
                }
                return { ...clonePlacement(template), zIndex: index };
            });
        }
    }

    function ensureLayoutsInitialized() {
        const legacyChoices = Array.isArray(data.choices) ? data.choices.map(clonePlacement) : [];
        if (!Array.isArray(data.layouts) || data.layouts.length === 0) {
            data.layouts = [{
                id: `${data.id}_layout_default`,
                choices: legacyChoices,
                containerHeight: normalizePositiveNumber(data.containerHeight, 400),
                containerWidth: hasFiniteMaxWidth(data.containerWidth) ? Math.round(Number(data.containerWidth)) : undefined
            }];
            data.activeLayoutIndex = 0;
            return;
        }

        const normalized: FreeFormChoiceLayout[] = data.layouts.map((layout, index) => ({
            id: layout?.id || `${data.id}_layout_${index}`,
            maxWidth: hasFiniteMaxWidth(layout?.maxWidth) ? Math.round(Number(layout?.maxWidth)) : undefined,
            choices: Array.isArray(layout?.choices) ? layout.choices.map(clonePlacement) : [],
            containerHeight: normalizePositiveNumber(layout?.containerHeight, 400),
            containerWidth: hasFiniteMaxWidth(layout?.containerWidth) ? Math.round(Number(layout?.containerWidth)) : undefined
        }));

        if (!normalized.some((layout) => !hasFiniteMaxWidth(layout.maxWidth))) {
            normalized.unshift({
                id: `${data.id}_layout_default`,
                choices: legacyChoices,
                containerHeight: normalizePositiveNumber(data.containerHeight, 400),
                containerWidth: hasFiniteMaxWidth(data.containerWidth) ? Math.round(Number(data.containerWidth)) : undefined
            });
        }

        const sorted = sortLayouts(normalized);
        normalizeSlotSets(sorted);
        data.layouts = sorted;

        const maxIndex = data.layouts.length - 1;
        const raw = Number(data.activeLayoutIndex ?? 0);
        const clamped = Number.isFinite(raw) ? Math.max(0, Math.min(maxIndex, Math.floor(raw))) : 0;
        data.activeLayoutIndex = clamped;
    }

    function getChoiceById(id: string): Choice | undefined {
        return normalChoices.find((choice) => choice.id === id);
    }

    function getPreviewChoiceById(id: string): Choice | undefined {
        return previewChoicesById.get(id);
    }

    function getChoiceRenderIndex(choice: Choice, fallback: number) {
        const idx = (row.objects ?? []).findIndex((obj) => obj.id === choice.id);
        if (idx >= 0) return idx;
        return choice.index ?? fallback;
    }

    function getChoiceRenderIndexById(choiceId: string, fallback: number) {
        const idx = (row.objects ?? []).findIndex((obj) => obj.id === choiceId);
        if (idx >= 0) return idx;
        const choice = getChoiceById(choiceId);
        return choice?.index ?? fallback;
    }

    function createPlacement(choiceId: string, index: number): FreeFormChoicePlacement {
        return {
            id: `ffc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            choiceId,
            x: 6 + ((index % 5) * 2),
            y: 6 + ((index % 5) * 2),
            width: 88,
            height: 35,
            scale: 1,
            ignoreInteractions: false,
            zIndex: index
        };
    }

    function goToPreviousLayout() {
        ensureLayoutsInitialized();
        if (!data.layouts || data.layouts.length === 0) return;
        if (data.layouts.length <= 1) return;
        data.activeLayoutIndex = activeLayoutIndex === 0 ? data.layouts.length - 1 : activeLayoutIndex - 1;
    }

    function goToNextLayout() {
        ensureLayoutsInitialized();
        if (!data.layouts || data.layouts.length === 0) return;
        if (data.layouts.length <= 1) return;
        data.activeLayoutIndex = activeLayoutIndex >= data.layouts.length - 1 ? 0 : activeLayoutIndex + 1;
    }

    function addLayout() {
        ensureLayoutsInitialized();
        const layouts = [...(data.layouts ?? [])];
        if (layouts.length === 0) return;
        const baseLayout = activeLayout ?? layouts[0];
        const customWidths = layouts
            .map((layout) => hasFiniteMaxWidth(layout.maxWidth) ? Math.round(Number(layout.maxWidth)) : null)
            .filter((value): value is number => value !== null)
            .sort((a, b) => a - b);
        const fallbackWidth = Math.max(320, Math.round(canvasHostWidth || canvasWidth || windowWidth || 1200));
        const nextWidth = customWidths.length > 0 ? customWidths[customWidths.length - 1] : fallbackWidth;
        const newLayoutId = `${data.id}_layout_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const newLayout: FreeFormChoiceLayout = {
            id: newLayoutId,
            maxWidth: nextWidth,
            choices: (baseLayout?.choices ?? []).map(clonePlacement),
            containerHeight: normalizePositiveNumber(baseLayout?.containerHeight, 400),
            containerWidth: nextWidth
        };
        const nextLayouts = sortLayouts([...layouts, newLayout]);
        normalizeSlotSets(nextLayouts);
        data.layouts = nextLayouts;
        data.activeLayoutIndex = Math.max(0, data.layouts.findIndex((layout) => layout.id === newLayoutId));
    }

    function deleteActiveLayout() {
        ensureLayoutsInitialized();
        if (!canDeleteActiveLayout || !activeLayout) return;
        const layouts = [...(data.layouts ?? [])];
        if (layouts.length <= 1) return;
        const removeId = activeLayout.id;
        const currentIndex = activeLayoutIndex;
        const remaining = layouts.filter((layout) => layout.id !== removeId);
        if (remaining.length === 0) return;
        const sorted = sortLayouts(remaining);
        normalizeSlotSets(sorted);
        data.layouts = sorted;
        data.activeLayoutIndex = Math.max(0, Math.min(currentIndex - 1, data.layouts.length - 1));
    }

    function updateActiveLayoutMaxWidth(rawValue: string) {
        if (!activeLayout || !hasFiniteMaxWidth(activeLayout.maxWidth)) return;
        const oldMetrics = getLayoutMetrics(activeLayout);
        const parsed = Math.round(Number(rawValue));
        activeLayout.maxWidth = hasFiniteMaxWidth(parsed) ? parsed : 1;
        if (hasFiniteMaxWidth(activeLayout.maxWidth)) {
            activeLayout.containerWidth = Math.round(Number(activeLayout.maxWidth));
        }
        const newMetrics = getLayoutMetrics(activeLayout);
        preservePlacementPixelsForMetricsChange(oldMetrics, newMetrics);
        const currentId = activeLayout.id;
        data.layouts = sortLayouts([...(data.layouts ?? [])]);
        data.activeLayoutIndex = Math.max(0, data.layouts.findIndex((layout) => layout.id === currentId));
    }

    function updateActiveContainerHeight(rawValue: string) {
        if (!activeLayout) return;
        const oldMetrics = getLayoutMetrics(activeLayout);
        activeLayout.containerHeight = normalizePositiveNumber(rawValue, 400);
        const newMetrics = getLayoutMetrics(activeLayout);
        preservePlacementPixelsForMetricsChange(oldMetrics, newMetrics);
    }

    function addPlacement() {
        ensureLayoutsInitialized();
        const layouts = data.layouts ?? [];
        if (layouts.length === 0) return;
        const topZ = Math.max(-1, ...sortedPlacements.map((placement) => placement.zIndex ?? 0));
        const created = createPlacement('', sortedPlacements.length);
        created.zIndex = topZ + 1;
        for (const layout of layouts) {
            layout.choices = [...(layout.choices ?? []), clonePlacement(created)];
        }
        data.layouts = [...layouts];
    }

    function removePlacement(id: string) {
        ensureLayoutsInitialized();
        const layouts = data.layouts ?? [];
        for (const layout of layouts) {
            layout.choices = (layout.choices ?? []).filter((placement) => placement.id !== id);
        }
        data.layouts = [...layouts];
        if (settingsPlacementId === id) closeSettings();
    }

    function setChoiceIdForPlacement(id: string, choiceId: string) {
        ensureLayoutsInitialized();
        const layouts = data.layouts ?? [];
        for (const layout of layouts) {
            const placement = layout.choices?.find((item) => item.id === id);
            if (placement) placement.choiceId = choiceId;
        }
        data.layouts = [...layouts];
    }

    function setPlacementScale(id: string, rawValue: string) {
        const placement = findPlacement(id);
        if (!placement) return;
        placement.scale = normalizePositiveNumber(rawValue, 1);
    }

    function setPlacementIgnoreInteractions(id: string, isOn: boolean) {
        const placement = findPlacement(id);
        if (!placement) return;
        placement.ignoreInteractions = !!isOn;
    }

    function getPositionMode(placement: FreeFormChoicePlacement): FreeFormMode {
        return placement.positionMode ?? 'relative';
    }

    function getScaleMode(placement: FreeFormChoicePlacement): FreeFormMode {
        return placement.scaleMode ?? 'relative';
    }

    function getPositionUnit(placement: FreeFormChoicePlacement) {
        return getPositionMode(placement) === 'relative' ? '%' : 'px';
    }

    function getScaleUnit(placement: FreeFormChoicePlacement) {
        return getScaleMode(placement) === 'relative' ? '%' : 'px';
    }

    function getCanvasMetrics(): CanvasMetrics {
        return {
            width: Math.max(editorCanvasWidth, 1),
            height: Math.max(activeContainerHeight, 1)
        };
    }

    function getPointerScale() {
        return Math.max(zoomScale || 1, 0.0001);
    }

    function getLayoutMetrics(layout: FreeFormChoiceLayout): CanvasMetrics {
        const fallbackWidth = Math.max(1, Math.round(canvasHostWidth || canvasWidth || windowWidth || 900));
        const width = hasFiniteMaxWidth(layout.maxWidth)
            ? Math.round(Number(layout.maxWidth))
            : (hasFiniteMaxWidth(layout.containerWidth) ? Math.round(Number(layout.containerWidth)) : fallbackWidth);
        const height = normalizePositiveNumber(layout.containerHeight, 400);
        return {
            width: Math.max(1, width),
            height: Math.max(1, height)
        };
    }

    function preservePlacementPixelsForMetricsChange(oldMetrics: CanvasMetrics, newMetrics: CanvasMetrics) {
        if (!activeLayout || !Array.isArray(activeLayout.choices) || activeLayout.choices.length === 0) return;
        if (oldMetrics.width === newMetrics.width && oldMetrics.height === newMetrics.height) return;
        const nextChoices = activeLayout.choices.map((placement) => {
            const next = clonePlacement(placement);
            const scale = getPlacementScale(next);
            const leftPx = toPx(next.x, oldMetrics.width, getPositionMode(next));
            const topPx = toPx(next.y, oldMetrics.height, getPositionMode(next));
            const widthPx = toPx(next.width, oldMetrics.width, getScaleMode(next)) * scale;
            const heightPx = toPx(next.height, oldMetrics.height, getScaleMode(next)) * scale;

            next.x = roundForEditor(toStored(leftPx, newMetrics.width, getPositionMode(next)));
            next.y = roundForEditor(toStored(topPx, newMetrics.height, getPositionMode(next)));

            const baseWidthPx = scale > 0 ? (widthPx / scale) : widthPx;
            const baseHeightPx = scale > 0 ? (heightPx / scale) : heightPx;
            next.width = roundForEditor(toStored(baseWidthPx, newMetrics.width, getScaleMode(next)));
            next.height = roundForEditor(toStored(baseHeightPx, newMetrics.height, getScaleMode(next)));

            return next;
        });
        activeLayout.choices = nextChoices;
    }

    function toPx(value: number, size: number, mode: FreeFormMode) {
        if (mode === 'relative') return (value / 100) * size;
        return value;
    }

    function toStored(px: number, size: number, mode: FreeFormMode) {
        if (mode === 'relative') return size > 0 ? (px / size) * 100 : 0;
        return px;
    }

    function getPlacementPixelRect(placement: FreeFormChoicePlacement, metrics = getCanvasMetrics()): PixelRect {
        const scale = getPlacementScale(placement);
        return {
            left: toPx(placement.x, metrics.width, getPositionMode(placement)),
            top: toPx(placement.y, metrics.height, getPositionMode(placement)),
            width: toPx(placement.width, metrics.width, getScaleMode(placement)) * scale,
            height: toPx(placement.height, metrics.height, getScaleMode(placement)) * scale
        };
    }

    function writePlacementPositionFromPx(placement: FreeFormChoicePlacement, leftPx: number, topPx: number, metrics = getCanvasMetrics()) {
        placement.x = roundForEditor(toStored(leftPx, metrics.width, getPositionMode(placement)));
        placement.y = roundForEditor(toStored(topPx, metrics.height, getPositionMode(placement)));
    }

    function writePlacementSizeFromPx(placement: FreeFormChoicePlacement, widthPx: number, heightPx: number, metrics = getCanvasMetrics()) {
        const scale = getPlacementScale(placement);
        const baseWidthPx = scale > 0 ? (widthPx / scale) : widthPx;
        const baseHeightPx = scale > 0 ? (heightPx / scale) : heightPx;
        placement.width = roundForEditor(toStored(baseWidthPx, metrics.width, getScaleMode(placement)));
        placement.height = roundForEditor(toStored(baseHeightPx, metrics.height, getScaleMode(placement)));
    }

    function roundForEditor(value: number) {
        return Math.round(value * 100) / 100;
    }

    function getEditorPlacementStyle(placement: FreeFormChoicePlacement, i: number) {
        const posMode = getPositionMode(placement);
        const scaleMode = getScaleMode(placement);
        const scale = getPlacementScale(placement);
        const leftUnit = posMode === 'relative' ? '%' : 'px';
        const topUnit = posMode === 'relative' ? '%' : 'px';
        const widthUnit = scaleMode === 'relative' ? '%' : 'px';
        const heightUnit = scaleMode === 'relative' ? '%' : 'px';
        const width = Number(placement.width ?? 0) * scale;
        const height = Number(placement.height ?? 0) * scale;
        return `left: ${placement.x}${leftUnit}; top: ${placement.y}${topUnit}; width: ${width}${widthUnit}; height: ${height}${heightUnit}; z-index: ${placement.zIndex ?? i}; position: absolute; overflow: visible;`;
    }

    function getPlacementResizeLabel(placement: FreeFormChoicePlacement) {
        const pixelRect = getPlacementPixelRect(placement);
        const width = Math.max(0, Math.round(pixelRect.width));
        const height = Math.max(0, Math.round(pixelRect.height));
        return `${width} x ${height}`;
    }

    function getEditorPreviewScaleStyle(placement: FreeFormChoicePlacement) {
        const scale = getPlacementScale(placement);
        const invScalePct = scale > 0 ? (100 / scale) : 100;
        return `width: ${invScalePct}%; height: ${invScalePct}%; transform: scale(${scale}); transform-origin: top left;`;
    }

    function portalToBody(node: HTMLElement) {
        if (typeof document === 'undefined') return;
        document.body.appendChild(node);
        return {
            destroy() {
                if (node.parentNode === document.body) {
                    node.remove();
                }
            }
        };
    }

    function findPlacement(id: string) {
        return activeLayout?.choices?.find((placement) => placement.id === id);
    }

    function setPositionMode(id: string, mode: FreeFormMode) {
        const placement = findPlacement(id);
        if (!placement) return;
        if (getPositionMode(placement) === mode) return;
        const pixelRect = getPlacementPixelRect(placement);
        if (mode === 'relative') delete placement.positionMode;
        else placement.positionMode = mode;
        writePlacementPositionFromPx(placement, pixelRect.left, pixelRect.top);
    }

    function setScaleMode(id: string, mode: FreeFormMode) {
        const placement = findPlacement(id);
        if (!placement) return;
        if (getScaleMode(placement) === mode) return;
        const pixelRect = getPlacementPixelRect(placement);
        if (mode === 'relative') delete placement.scaleMode;
        else placement.scaleMode = mode;
        writePlacementSizeFromPx(placement, pixelRect.width, pixelRect.height);
    }

    function getOrderedPlacementIds() {
        return [...(activeLayout?.choices ?? [])]
            .sort((a, b) => {
                const zA = a.zIndex ?? 0;
                const zB = b.zIndex ?? 0;
                if (zA !== zB) return zA - zB;
                return a.id.localeCompare(b.id);
            })
            .map((p) => p.id);
    }

    function applyPlacementOrder(order: string[]) {
        if (!activeLayout) return;
        const rank = new Map(order.map((id, idx) => [id, idx]));
        const next = [...(activeLayout.choices ?? [])];
        for (const placement of next) {
            placement.zIndex = rank.get(placement.id) ?? 0;
        }
        activeLayout.choices = next;
    }

    function moveForward(id: string) {
        const order = getOrderedPlacementIds();
        const idx = order.indexOf(id);
        if (idx === -1 || idx >= order.length - 1) return;
        [order[idx], order[idx + 1]] = [order[idx + 1], order[idx]];
        applyPlacementOrder(order);
    }

    function moveBackward(id: string) {
        const order = getOrderedPlacementIds();
        const idx = order.indexOf(id);
        if (idx <= 0) return;
        [order[idx], order[idx - 1]] = [order[idx - 1], order[idx]];
        applyPlacementOrder(order);
    }

    function openSettings(e: MouseEvent, id: string) {
        e.preventDefault();
        e.stopPropagation();
        if (settingsPlacementId === id) {
            settingsX = e.pageX + 6;
            settingsY = e.pageY + 6;
            return;
        }
        settingsPlacementId = id;
        settingsX = e.pageX + 6;
        settingsY = e.pageY + 6;
    }

    function openSettingsFromButton(e: MouseEvent, id: string) {
        e.preventDefault();
        e.stopPropagation();
        if (settingsPlacementId === id) {
            settingsX = e.pageX + 6;
            settingsY = e.pageY + 6;
            return;
        }
        settingsPlacementId = id;
        settingsX = e.pageX + 6;
        settingsY = e.pageY + 6;
    }

    function openPlaceholderSettings(e: MouseEvent, id: string) {
        if (Date.now() < suppressSettingsOpenUntil) {
            e.preventDefault();
            return;
        }
        openSettingsFromButton(e, id);
    }

    function closeSettings() {
        settingsPlacementId = null;
    }

    function getPointBarReservedHeight() {
        if (typeof window === 'undefined' || typeof document === 'undefined') return FALLBACK_POINTBAR_RESERVED_HEIGHT;
        const pointBar = document.querySelector('.pointbar-bottom') as HTMLElement | null;
        if (!pointBar) return FALLBACK_POINTBAR_RESERVED_HEIGHT;
        const rect = pointBar.getBoundingClientRect();
        const visibleHeight = Math.max(0, Math.min(window.innerHeight, window.innerHeight - rect.top));
        if (!Number.isFinite(visibleHeight) || visibleHeight <= 0) return FALLBACK_POINTBAR_RESERVED_HEIGHT;
        return Math.max(FALLBACK_POINTBAR_RESERVED_HEIGHT, Math.ceil(visibleHeight));
    }

    function snapEnabled() {
        return data.snapIsOn ?? true;
    }

    function snapThreshold() {
        const raw = Number(data.snapThreshold ?? 8);
        return Number.isFinite(raw) ? Math.max(0, raw) : 8;
    }

    function getSnapTargets(activePlacementId: string, metrics: CanvasMetrics) {
        const xTargets: number[] = [0, metrics.width, metrics.width / 2];
        const yTargets: number[] = [0, metrics.height, metrics.height / 2];
        for (const placement of activeLayout?.choices ?? []) {
            if (placement.id === activePlacementId) continue;
            const rect = getPlacementPixelRect(placement, metrics);
            xTargets.push(rect.left, rect.left + rect.width, rect.left + (rect.width / 2));
            yTargets.push(rect.top, rect.top + rect.height, rect.top + (rect.height / 2));
        }
        return { xTargets, yTargets };
    }

    function applyDragSnap(left: number, top: number, width: number, height: number, activePlacementId: string, metrics: CanvasMetrics) {
        if (!snapEnabled()) return { left, top };
        const threshold = snapThreshold();
        const { xTargets, yTargets } = getSnapTargets(activePlacementId, metrics);

        let snappedLeft = left;
        let snappedTop = top;
        let bestXDelta = threshold + 1;
        let bestYDelta = threshold + 1;

        const xEdges = [
            { value: left, toLeft: (target: number) => target },
            { value: left + width, toLeft: (target: number) => target - width },
            { value: left + (width / 2), toLeft: (target: number) => target - (width / 2) }
        ];
        const yEdges = [
            { value: top, toTop: (target: number) => target },
            { value: top + height, toTop: (target: number) => target - height },
            { value: top + (height / 2), toTop: (target: number) => target - (height / 2) }
        ];

        for (const edge of xEdges) {
            for (const target of xTargets) {
                const delta = Math.abs(edge.value - target);
                if (delta <= threshold && delta < bestXDelta) {
                    bestXDelta = delta;
                    snappedLeft = edge.toLeft(target);
                }
            }
        }
        for (const edge of yEdges) {
            for (const target of yTargets) {
                const delta = Math.abs(edge.value - target);
                if (delta <= threshold && delta < bestYDelta) {
                    bestYDelta = delta;
                    snappedTop = edge.toTop(target);
                }
            }
        }

        return { left: snappedLeft, top: snappedTop };
    }

    function applyResizeSnap(widthPx: number, heightPx: number, leftPx: number, topPx: number, activePlacementId: string, metrics: CanvasMetrics) {
        if (!snapEnabled()) return { widthPx, heightPx };
        const threshold = snapThreshold();
        const { xTargets, yTargets } = getSnapTargets(activePlacementId, metrics);

        let snappedWidth = widthPx;
        let snappedHeight = heightPx;
        let bestXDelta = threshold + 1;
        let bestYDelta = threshold + 1;

        const currentRight = leftPx + widthPx;
        const currentBottom = topPx + heightPx;

        for (const target of xTargets) {
            const delta = Math.abs(currentRight - target);
            if (delta <= threshold && delta < bestXDelta) {
                bestXDelta = delta;
                snappedWidth = target - leftPx;
            }
        }
        for (const target of yTargets) {
            const delta = Math.abs(currentBottom - target);
            if (delta <= threshold && delta < bestYDelta) {
                bestYDelta = delta;
                snappedHeight = target - topPx;
            }
        }

        return { widthPx: snappedWidth, heightPx: snappedHeight };
    }

    let dragPlacementId: string | null = null;
    let resizePlacementId = $state<string | null>(null);
    let startX = 0;
    let startY = 0;
    let startPosX = 0;
    let startPosY = 0;
    let startW = 0;
    let startH = 0;
    let dragMoved = false;
    let resizeMoved = false;

    function startDrag(e: PointerEvent, id: string) {
        if (e.button !== 0) return;
        const placement = findPlacement(id);
        if (!placement) return;
        dragPlacementId = id;
        dragMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getPlacementPixelRect(placement);
        startPosX = pixelRect.left;
        startPosY = pixelRect.top;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onDrag);
        window.addEventListener('pointerup', stopDrag);
    }

    function onDrag(e: PointerEvent) {
        if (!dragPlacementId || !canvas) return;
        const metrics = getCanvasMetrics();
        const pointerScale = getPointerScale();
        const placement = findPlacement(dragPlacementId);
        if (!placement) return;
        if (Math.abs(e.clientX - startX) > 2 || Math.abs(e.clientY - startY) > 2) dragMoved = true;
        const pixelRect = getPlacementPixelRect(placement, metrics);
        let leftPx = Math.max(0, Math.min(metrics.width - pixelRect.width, startPosX + ((e.clientX - startX) / pointerScale)));
        let topPx = Math.max(0, Math.min(metrics.height - pixelRect.height, startPosY + ((e.clientY - startY) / pointerScale)));
        const snapped = applyDragSnap(leftPx, topPx, pixelRect.width, pixelRect.height, placement.id, metrics);
        leftPx = Math.max(0, Math.min(metrics.width - pixelRect.width, snapped.left));
        topPx = Math.max(0, Math.min(metrics.height - pixelRect.height, snapped.top));
        writePlacementPositionFromPx(placement, leftPx, topPx, metrics);
    }

    function stopDrag() {
        if (dragMoved) suppressSettingsOpenUntil = Date.now() + 220;
        dragPlacementId = null;
        dragMoved = false;
        window.removeEventListener('pointermove', onDrag);
        window.removeEventListener('pointerup', stopDrag);
    }

    function startResize(e: PointerEvent, id: string) {
        if (e.button !== 0) return;
        const placement = findPlacement(id);
        if (!placement) return;
        resizePlacementId = id;
        resizeMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getPlacementPixelRect(placement);
        startPosX = pixelRect.left;
        startPosY = pixelRect.top;
        startW = pixelRect.width;
        startH = pixelRect.height;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onResize);
        window.addEventListener('pointerup', stopResize);
    }

    function onResize(e: PointerEvent) {
        if (!resizePlacementId || !canvas) return;
        const metrics = getCanvasMetrics();
        const pointerScale = getPointerScale();
        const placement = findPlacement(resizePlacementId);
        if (!placement) return;
        if (Math.abs(e.clientX - startX) > 2 || Math.abs(e.clientY - startY) > 2) resizeMoved = true;
        const minWidthPx = MIN_PLACEMENT_SIZE_PX;
        const minHeightPx = MIN_PLACEMENT_SIZE_PX;
        const maxWidthPx = Math.max(minWidthPx, metrics.width - startPosX);
        const maxHeightPx = Math.max(minHeightPx, metrics.height - startPosY);

        let widthPx = Math.max(minWidthPx, Math.min(maxWidthPx, startW + ((e.clientX - startX) / pointerScale)));
        let heightPx = Math.max(minHeightPx, Math.min(maxHeightPx, startH + ((e.clientY - startY) / pointerScale)));
        const snapped = applyResizeSnap(widthPx, heightPx, startPosX, startPosY, placement.id, metrics);
        widthPx = Math.max(minWidthPx, Math.min(maxWidthPx, snapped.widthPx));
        heightPx = Math.max(minHeightPx, Math.min(maxHeightPx, snapped.heightPx));
        writePlacementSizeFromPx(placement, widthPx, heightPx, metrics);
    }

    function toggleZoomOutMode() {
        zoomOutMode = !zoomOutMode;
    }

    function stopResize() {
        if (resizeMoved) suppressSettingsOpenUntil = Date.now() + 220;
        resizePlacementId = null;
        resizeMoved = false;
        window.removeEventListener('pointermove', onResize);
        window.removeEventListener('pointerup', stopResize);
    }
</script>

<style>
    .freeform-choice-editor {
        border: 1px solid var(--app-border, #ccc);
        border-radius: 4px;
        overflow: visible;
        position: relative;
        background: var(--app-card-bg, #fff);
        color: var(--app-text, inherit);
    }
    .freeform-layout-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-bottom: 1px solid var(--app-border, #d8d8d8);
        background: var(--app-toolbar-bg, #f7f7f7);
    }
    .layout-title {
        font-weight: 600;
        font-size: 0.9rem;
    }
    .layout-toolbar-actions {
        display: flex;
        align-items: center;
        gap: 6px;
    }
    .layout-nav-btn {
        border: 1px solid rgba(0, 0, 0, 0.3);
        background: var(--mdc-theme-primary, #6200ee);
        color: #fff;
        border-radius: 4px;
        min-width: 30px;
        height: 30px;
        cursor: pointer;
    }
    .layout-nav-btn:disabled {
        opacity: 0.55;
        cursor: default;
    }
    .layout-meta {
        padding: 8px 10px;
        border-bottom: 1px solid var(--app-border, #e5e5e5);
        background: var(--app-card-bg, #fbfbfb);
    }
    .layout-meta-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
        gap: 10px;
        align-items: center;
    }
    .layout-meta-col {
        min-width: 0;
    }
    .layout-meta-zoom-col {
        display: flex;
        justify-content: flex-end;
    }
    .zoom-out-btn {
        min-width: 96px;
        padding: 0 10px;
    }
    .layout-meta-field {
        width: 100%;
    }
    .layout-meta-label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85rem;
        flex-wrap: wrap;
    }
    .layout-meta-slider {
        width: min(260px, 100%);
        max-width: 100%;
    }
    .layout-meta-input {
        width: 120px;
        padding: 4px 6px;
        border: 1px solid var(--app-border, #bbb);
        border-radius: 4px;
        background: var(--app-input-bg, #fff);
        color: var(--app-text, inherit);
    }
    .layout-meta-note {
        font-size: 0.8rem;
        opacity: 0.8;
        line-height: 1.25;
    }
    .freeform-choice-canvas-host {
        overflow-x: auto;
        overflow-y: visible;
        padding: 8px;
        background: var(--app-bg, #f1f1f1);
        border-bottom: 1px solid var(--app-border, #e2e2e2);
    }
    .freeform-choice-canvas-host.zoomed {
        overflow: hidden;
    }
    .freeform-choice-canvas-viewport {
        position: relative;
    }
    .freeform-choice-canvas {
        background: repeating-conic-gradient(
            rgba(127, 127, 127, 0.24) 0% 25%,
            rgba(127, 127, 127, 0.08) 0% 50%
        ) 0 0 / 20px 20px;
        background-color: var(--app-input-bg, #f1f1f1);
        min-height: 200px;
        overflow: hidden;
        border: 1px solid var(--app-border, #cfcfcf);
    }
    .freeform-choice-item {
        border: 1px dashed #999;
        cursor: move;
        user-select: none;
        touch-action: none;
        overflow: visible;
        background: rgba(255, 255, 255, 0.02);
    }
    .freeform-choice-item:hover,
    .freeform-choice-item.selected {
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .freeform-choice-item.selected {
        box-shadow: 0 0 0 1px rgba(98, 0, 238, 0.25);
    }
    .freeform-choice-preview {
        width: 100%;
        height: 100%;
    }
    .freeform-choice-preview-content {
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: visible;
        will-change: transform;
    }
    .choice-placeholder {
        width: 100%;
        height: 100%;
        border: none;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.08);
        color: #222;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        text-align: center;
        font-size: 0.78rem;
        padding: 8px;
    }
    .choice-placeholder-title {
        font-weight: 700;
        font-size: 0.82rem;
    }
    .choice-placeholder-text {
        opacity: 0.9;
        font-family: monospace;
    }
    .choice-placeholder-hint {
        opacity: 0.75;
        font-size: 0.72rem;
    }
    .choice-controls {
        position: absolute;
        right: 2px;
        top: 2px;
        display: flex;
        gap: 2px;
        z-index: 3;
    }
    .z-handle {
        width: 22px;
        height: 22px;
        border: 1px solid #4f647b;
        background: #2e4d70;
        color: #fff;
        border-radius: 3px;
        cursor: pointer;
        line-height: 1;
        padding: 0;
        font-weight: 700;
    }
    .z-forward-handle,
    .z-backward-handle {
        font-family: monospace;
        font-size: 14px;
    }
    .resize-handle {
        position: absolute;
        right: 2px;
        bottom: 2px;
        width: 12px;
        height: 12px;
        cursor: nwse-resize;
        background: rgba(0, 0, 0, 0.35);
        border-radius: 2px;
        z-index: 2;
    }
    .delete-handle {
        position: absolute;
        left: 2px;
        top: 2px;
        width: 22px;
        height: 22px;
        border: 1px solid #8f1111;
        background: #ca2222;
        color: #fff;
        border-radius: 3px;
        cursor: pointer;
        line-height: 1;
        padding: 0;
        z-index: 3;
    }
    .resize-size-label {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 12;
        font-size: 10px;
        font-weight: 600;
        line-height: 1.2;
        padding: 2px 6px;
        border-radius: 8px;
        white-space: nowrap;
        color: #fff;
        background: rgba(20, 20, 20, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.26);
    }
    .freeform-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        padding: 10px;
        background: var(--app-card-bg, #fafafa);
        border-top: 1px solid var(--app-border, #ddd);
    }
    .snap-label {
        font-size: 0.85rem;
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    .threshold-input {
        width: 90px;
        padding: 4px 6px;
        border: 1px solid var(--app-border, #bfbfbf);
        border-radius: 4px;
        background: var(--app-input-bg, #fff);
        color: var(--app-text, inherit);
    }
    .add-choice-btn {
        border: 1px solid rgba(0, 0, 0, 0.3);
        border-radius: 4px;
        background: var(--mdc-theme-primary, #6200ee);
        color: #fff;
        padding: 6px 10px;
        cursor: pointer;
    }
    .freeform-settings-panel {
        position: absolute;
        width: 300px;
        max-width: calc(100% - 16px);
        max-height: calc(100vh - 80px);
        overflow: auto;
        background: var(--app-card-bg, #fff);
        border: 1px solid var(--app-border, #bbb);
        border-radius: 6px;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
        padding: 8px;
        z-index: 79;
    }
    .freeform-settings-backdrop {
        position: fixed;
        inset: 0;
        z-index: 78;
        background: transparent;
    }
    .settings-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 700;
        margin-bottom: 8px;
    }
    .settings-close {
        border: 0;
        background: transparent;
        cursor: pointer;
    }
    .settings-row {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 8px;
        font-size: 0.82rem;
    }
    .settings-row input,
    .settings-row select {
        border: 1px solid var(--app-border, #bfbfbf);
        border-radius: 4px;
        padding: 5px 6px;
        width: 100%;
        box-sizing: border-box;
        background: var(--app-input-bg, #fff);
        color: var(--app-text, inherit);
    }
    .settings-row input::placeholder {
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
    }
    .settings-choice-status {
        font-size: 0.76rem;
        margin-bottom: 8px;
        opacity: 0.85;
    }
    .settings-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 6px;
    }
    .settings-grid label {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.8rem;
        min-width: 0;
    }
    .settings-grid label span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .settings-grid input {
        border: 1px solid var(--app-border, #bfbfbf);
        border-radius: 4px;
        padding: 4px 6px;
        min-width: 0;
        width: 100%;
        box-sizing: border-box;
        background: var(--app-input-bg, #fff);
        color: var(--app-text, inherit);
    }
    .settings-checkbox {
        display: flex;
        flex-direction: row !important;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        grid-column: 1 / -1;
    }
    .settings-grid .settings-checkbox span {
        white-space: normal !important;
        overflow: visible !important;
        text-overflow: clip !important;
    }
    .delete-layout-btn {
        border-color: #8f1111 !important;
        background: #ca2222 !important;
        color: #fff !important;
    }
    .delete-layout-btn:disabled {
        background: #9a2a2a !important;
        color: rgba(255, 255, 255, 0.76) !important;
        border-color: #7e1f1f !important;
    }
    .settings-help {
        margin-top: 8px;
        font-size: 0.74rem;
        opacity: 0.8;
    }
    @media (max-width: 860px) {
        .layout-meta-grid {
            grid-template-columns: minmax(0, 1fr);
        }
        .layout-meta-zoom-col {
            justify-content: flex-start;
        }
    }
</style>

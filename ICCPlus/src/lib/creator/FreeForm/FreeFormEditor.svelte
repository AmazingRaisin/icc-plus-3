<div class="freeform-editor" bind:this={container} onpointerdown={() => closeImageSettings()}>
    <div class="freeform-layout-toolbar">
        <div class="layout-title">{activeLayoutLabel}</div>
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

    <div class="freeform-canvas-host" class:zoomed={zoomOutMode} bind:clientWidth={canvasHostWidth}>
        <div class="freeform-canvas-viewport" style={canvasViewportStyle}>
            <div
                class="freeform-canvas"
                bind:this={canvas}
                bind:clientWidth={canvasWidth}
                role="application"
                style={canvasStyle}
                ondrop={handleDrop}
                ondragover={(e) => e.preventDefault()}
            >
                {#each sortedImages as img, i (img.id)}
                    <div
                        class="freeform-image"
                        class:selected={settingsImageId === img.id}
                        role="presentation"
                        style={getEditorImageStyle(img, i)}
                        onpointerdown={(e) => startDrag(e, img.id)}
                        oncontextmenu={(e) => openImageSettings(e, img.id)}
                    >
                        {#if img.image}
                            <button type="button" class="image-btn" onclick={(e) => openImagePicker(e, img)}>
                                <img src={img.image} alt="" style={`width: 100%; height: 100%; object-fit: ${(img.fitImage ?? false) ? 'fill' : 'contain'}; opacity: ${(img.opacity ?? 100) / 100};${(img as any).imageSamplingNearest ? ' image-rendering: crisp-edges; image-rendering: pixelated;' : ''}`} draggable="false" />
                            </button>
                        {:else}
                            <button type="button" class="placeholder" onclick={(e) => openImagePicker(e, img)}>
                                Click to add Image {i + 1}
                            </button>
                        {/if}
                        <div class="resize-handle" onpointerdown={(e) => { e.stopPropagation(); startResize(e, img.id); }}></div>
                        <div class="image-controls" role="presentation" onpointerdown={(e) => e.stopPropagation()} oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                            <button class="z-handle z-forward-handle" aria-label="Move forward" onclick={() => moveForward(img.id)}>
                                <span>&gt;</span>
                            </button>
                            <button class="z-handle z-backward-handle" aria-label="Move backward" onclick={() => moveBackward(img.id)}>
                                <span>&lt;</span>
                            </button>
                            <button class="z-handle settings-handle" aria-label="Image settings" onclick={(e) => { e.stopPropagation(); openImageSettingsFromButton(e, img.id); }} oncontextmenu={(e) => openImageSettings(e, img.id)}>
                                <span class="mdi mdi-cog"></span>
                            </button>
                            <label class="opacity-label">
                                <span class="mdi mdi-opacity"></span>
                                <input type="range" min="0" max="100" bind:value={() => img.opacity ?? 100, (v) => img.opacity = v} class="opacity-slider" />
                            </label>
                        </div>
                        <button class="delete-handle" aria-label="Remove image" onclick={() => removeImage(img.id)}>
                            <span class="mdi mdi-close"></span>
                        </button>
                        {#if resizeImageId === img.id}
                            <div class="resize-size-label" aria-hidden="true">{getImageResizeLabel(img)}</div>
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
        <button class="add-image-btn" onclick={addImage}>
            <span class="mdi mdi-plus"></span> Add Image
        </button>
    </div>

    {#if selectedImage}
        <div
            bind:this={settingsPanel}
            class="freeform-settings-panel"
            role="dialog"
            aria-label="Freeform image settings"
            tabindex="-1"
            style="left: {settingsX}px; top: {settingsY}px;"
            onpointerdown={(e) => e.stopPropagation()}
            oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
        >
            <div class="settings-title">
                Image Settings
                <button type="button" class="settings-close" onclick={closeImageSettings} aria-label="Close settings">
                    <span class="mdi mdi-close"></span>
                </button>
            </div>

            <label class="settings-row">
                <span>Position Mode</span>
                <select value={getPositionMode(selectedImage)} onchange={(e) => setPositionMode(selectedImage.id, (e.target as HTMLSelectElement).value as FreeFormMode)}>
                    <option value="relative">Relative (%)</option>
                    <option value="fixed">Fixed (scales)</option>
                    <option value="absolute">Absolute (px)</option>
                </select>
            </label>

            <label class="settings-row">
                <span>Scale Mode</span>
                <select value={getScaleMode(selectedImage)} onchange={(e) => setScaleMode(selectedImage.id, (e.target as HTMLSelectElement).value as FreeFormMode)}>
                    <option value="relative">Relative (%)</option>
                    <option value="fixed">Fixed (scales)</option>
                    <option value="absolute">Absolute (px)</option>
                </select>
            </label>

            <div class="settings-grid">
                <label>
                    <span>X ({getPositionUnit(selectedImage)})</span>
                    <input type="number" step="0.1" bind:value={selectedImage.x} />
                </label>
                <label>
                    <span>Y ({getPositionUnit(selectedImage)})</span>
                    <input type="number" step="0.1" bind:value={selectedImage.y} />
                </label>
                <label>
                    <span>Width ({getScaleUnit(selectedImage)})</span>
                    <input type="number" step="0.1" min="0" bind:value={selectedImage.width} />
                </label>
                <label>
                    <span>Height ({getScaleUnit(selectedImage)})</span>
                    <input type="number" step="0.1" min="0" bind:value={selectedImage.height} />
                </label>
                <label class="settings-checkbox">
                    <span>Fit Image</span>
                    <input type="checkbox" bind:checked={selectedImage.fitImage} />
                </label>
            </div>

            <div class="settings-help">
                `Relative` uses container percentages. `Fixed` stores base-canvas px values that scale with layout width. `Absolute` uses raw px.
            </div>
        </div>
    {/if}
</div>

<script lang="ts">
    import type { FreeFormElement, FreeFormImage, FreeFormLayout } from '$lib/store/types';
    import { imgDialog } from '$lib/store/store.svelte';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';
    type CanvasMetrics = { width: number; height: number };
    type PixelRect = { left: number; top: number; width: number; height: number };

    let { data = $bindable(), windowWidth = 0 }: { data: FreeFormElement; windowWidth?: number } = $props();

    let container: HTMLDivElement;
    let canvas: HTMLDivElement;
    let settingsPanel = $state<HTMLDivElement | undefined>();
    let canvasWidth = $state(0);
    let canvasHostWidth = $state(0);
    let viewportHeight = $state(0);
    let initialized = $state(false);

    let settingsImageId = $state<string | null>(null);
    let settingsX = $state(0);
    let settingsY = $state(0);
    let zoomOutMode = $state(true);
    let suppressImageOpenUntil = 0;

    let activeLayoutIndex = $derived.by(() => {
        const layouts = data.layouts ?? [];
        if (!layouts.length) return 0;
        const raw = Number(data.activeLayoutIndex ?? 0);
        const index = Number.isFinite(raw) ? Math.floor(raw) : 0;
        return Math.max(0, Math.min(layouts.length - 1, index));
    });
    let activeLayout = $derived((data.layouts ?? [])[activeLayoutIndex] as FreeFormLayout | undefined);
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
        if (windowWidth > 0) return Math.round(windowWidth);
        return 900;
    });
    let sortedImages = $derived.by(() => {
        const images = activeLayout?.images ?? [];
        return [...images].sort((a, b) => {
            const zA = a.zIndex ?? 0;
            const zB = b.zIndex ?? 0;
            if (zA !== zB) return zA - zB;
            return a.id.localeCompare(b.id);
        });
    });
    let selectedImage = $derived.by(() => {
        if (!settingsImageId) return null;
        return activeLayout?.images?.find((image) => image.id === settingsImageId) ?? null;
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
        }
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
        if (!selectedImage || !container || !settingsPanel) return;
        const containerRect = container.getBoundingClientRect();
        const panelRect = settingsPanel.getBoundingClientRect();
        const pad = 8;
        const maxX = Math.max(pad, containerRect.width - panelRect.width - pad);
        const maxY = Math.max(pad, containerRect.height - panelRect.height - pad);
        const nextX = Math.min(Math.max(pad, settingsX), maxX);
        const nextY = Math.min(Math.max(pad, settingsY), maxY);
        if (nextX !== settingsX) settingsX = nextX;
        if (nextY !== settingsY) settingsY = nextY;
    });

    function normalizePositiveNumber(value: unknown, fallback: number) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0 ? n : fallback;
    }

    function hasFiniteMaxWidth(value: unknown) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0;
    }

    function cloneImage(img: FreeFormImage): FreeFormImage {
        return {
            id: img.id,
            image: img.image ?? '',
            x: Number(img.x ?? 10),
            y: Number(img.y ?? 10),
            width: Number(img.width ?? 20),
            height: Number(img.height ?? 20),
            positionMode: img.positionMode,
            scaleMode: img.scaleMode,
            fitImage: !!img.fitImage,
            zIndex: Number(img.zIndex ?? 0),
            opacity: Number(img.opacity ?? 100)
        };
    }

    function createImage(index: number): FreeFormImage {
        return {
            id: `ff-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            image: '',
            x: 10,
            y: 10,
            width: 20,
            height: 20,
            fitImage: false,
            zIndex: index,
            opacity: 100
        };
    }

    function sortLayouts(layouts: FreeFormLayout[]) {
        const defaults = layouts.filter((layout) => !hasFiniteMaxWidth(layout.maxWidth));
        const defaultLayout = defaults[0] ?? {
            id: `${data.id}_layout_default`,
            images: [],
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

    function normalizeSlotSets(layouts: FreeFormLayout[]) {
        const orderedIds: string[] = [];
        const templateById = new Map<string, FreeFormImage>();
        for (const layout of layouts) {
            for (const image of layout.images ?? []) {
                if (!image?.id || templateById.has(image.id)) continue;
                orderedIds.push(image.id);
                templateById.set(image.id, cloneImage(image));
            }
        }
        for (const layout of layouts) {
            const byId = new Map<string, FreeFormImage>();
            for (const image of layout.images ?? []) {
                if (!image?.id || byId.has(image.id)) continue;
                byId.set(image.id, cloneImage(image));
            }
            layout.images = orderedIds.map((id, index) => {
                const existing = byId.get(id);
                if (existing) return existing;
                const template = templateById.get(id);
                if (template) return { ...cloneImage(template), zIndex: index };
                return {
                    id,
                    image: '',
                    x: 10,
                    y: 10,
                    width: 20,
                    height: 20,
                    fitImage: false,
                    zIndex: index,
                    opacity: 100
                };
            });
        }
    }

    function getDefaultLayoutWidth() {
        const fallback = Math.max(320, Math.round(windowWidth || 0));
        if (fallback > 0) return fallback;
        if (canvasHostWidth > 0) return Math.max(320, Math.round(canvasHostWidth));
        return 1200;
    }

    function ensureLayoutsInitialized() {
        const legacyImages = Array.isArray(data.images) ? data.images.map(cloneImage) : [];
        if (!Array.isArray(data.layouts) || data.layouts.length === 0) {
            data.layouts = [{
                id: `${data.id}_layout_default`,
                images: legacyImages,
                containerHeight: normalizePositiveNumber(data.containerHeight, 400),
                containerWidth: hasFiniteMaxWidth(data.containerWidth) ? Math.round(Number(data.containerWidth)) : getDefaultLayoutWidth()
            }];
            data.activeLayoutIndex = 0;
            if (data.snapIsOn === undefined) data.snapIsOn = true;
            if (!Number.isFinite(Number(data.snapThreshold))) data.snapThreshold = 8;
            return;
        }

        const normalized: FreeFormLayout[] = data.layouts.map((layout, index) => ({
            id: layout?.id || `${data.id}_layout_${index}`,
            maxWidth: hasFiniteMaxWidth(layout?.maxWidth) ? Math.round(Number(layout?.maxWidth)) : undefined,
            images: Array.isArray(layout?.images) ? layout.images.map(cloneImage) : [],
            containerHeight: normalizePositiveNumber(layout?.containerHeight, 400),
            containerWidth: hasFiniteMaxWidth(layout?.containerWidth) ? Math.round(Number(layout?.containerWidth)) : undefined
        }));

        if (!normalized.some((layout) => !hasFiniteMaxWidth(layout.maxWidth))) {
            normalized.unshift({
                id: `${data.id}_layout_default`,
                images: legacyImages,
                containerHeight: normalizePositiveNumber(data.containerHeight, 400),
                containerWidth: hasFiniteMaxWidth(data.containerWidth) ? Math.round(Number(data.containerWidth)) : getDefaultLayoutWidth()
            });
        }

        const sorted = sortLayouts(normalized);
        normalizeSlotSets(sorted);
        data.layouts = sorted;

        const maxIndex = data.layouts.length - 1;
        const raw = Number(data.activeLayoutIndex ?? 0);
        const clamped = Number.isFinite(raw) ? Math.max(0, Math.min(maxIndex, Math.floor(raw))) : 0;
        data.activeLayoutIndex = clamped;

        if (data.snapIsOn === undefined) data.snapIsOn = true;
        if (!Number.isFinite(Number(data.snapThreshold))) data.snapThreshold = 8;
    }

    function goToPreviousLayout() {
        ensureLayoutsInitialized();
        if (!data.layouts || data.layouts.length <= 1) return;
        data.activeLayoutIndex = activeLayoutIndex === 0 ? data.layouts.length - 1 : activeLayoutIndex - 1;
    }

    function goToNextLayout() {
        ensureLayoutsInitialized();
        if (!data.layouts || data.layouts.length <= 1) return;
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
        const fallbackWidth = Math.max(320, Math.round(canvasHostWidth || canvasWidth || windowWidth || getDefaultLayoutWidth()));
        const nextWidth = customWidths.length > 0 ? customWidths[customWidths.length - 1] : fallbackWidth;
        const newLayoutId = `${data.id}_layout_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const newLayout: FreeFormLayout = {
            id: newLayoutId,
            maxWidth: nextWidth,
            images: (baseLayout?.images ?? []).map(cloneImage),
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
        preserveImagePixelsForMetricsChange(oldMetrics, newMetrics);
        const currentId = activeLayout.id;
        data.layouts = sortLayouts([...(data.layouts ?? [])]);
        data.activeLayoutIndex = Math.max(0, data.layouts.findIndex((layout) => layout.id === currentId));
    }

    function updateActiveContainerHeight(rawValue: string) {
        if (!activeLayout) return;
        const oldMetrics = getLayoutMetrics(activeLayout);
        activeLayout.containerHeight = normalizePositiveNumber(rawValue, 400);
        const newMetrics = getLayoutMetrics(activeLayout);
        preserveImagePixelsForMetricsChange(oldMetrics, newMetrics);
    }

    function preserveImagePixelsForMetricsChange(oldMetrics: CanvasMetrics, newMetrics: CanvasMetrics) {
        if (!activeLayout || !Array.isArray(activeLayout.images) || activeLayout.images.length === 0) return;
        if (oldMetrics.width === newMetrics.width && oldMetrics.height === newMetrics.height) return;
        const nextImages = activeLayout.images.map((image) => {
            const next = cloneImage(image);
            const leftPx = toPx(next.x, oldMetrics.width, getPositionMode(next));
            const topPx = toPx(next.y, oldMetrics.height, getPositionMode(next));
            const widthPx = toPx(next.width, oldMetrics.width, getScaleMode(next));
            const heightPx = toPx(next.height, oldMetrics.height, getScaleMode(next));
            next.x = roundForEditor(toStored(leftPx, newMetrics.width, getPositionMode(next)));
            next.y = roundForEditor(toStored(topPx, newMetrics.height, getPositionMode(next)));
            next.width = roundForEditor(toStored(widthPx, newMetrics.width, getScaleMode(next)));
            next.height = roundForEditor(toStored(heightPx, newMetrics.height, getScaleMode(next)));
            return next;
        });
        activeLayout.images = nextImages;
    }

    function getLayoutMetrics(layout: FreeFormLayout): CanvasMetrics {
        const fallbackWidth = Math.max(1, Math.round(canvasHostWidth || canvasWidth || windowWidth || getDefaultLayoutWidth()));
        const width = hasFiniteMaxWidth(layout.maxWidth)
            ? Math.round(Number(layout.maxWidth))
            : (hasFiniteMaxWidth(layout.containerWidth) ? Math.round(Number(layout.containerWidth)) : fallbackWidth);
        const height = normalizePositiveNumber(layout.containerHeight, 400);
        return {
            width: Math.max(1, width),
            height: Math.max(1, height)
        };
    }

    function findImage(id: string) {
        return activeLayout?.images?.find((image) => image.id === id);
    }

    function getPositionMode(img: FreeFormImage): FreeFormMode {
        return img.positionMode ?? 'relative';
    }

    function getScaleMode(img: FreeFormImage): FreeFormMode {
        return img.scaleMode ?? 'relative';
    }

    function getPositionUnit(img: FreeFormImage) {
        return getPositionMode(img) === 'relative' ? '%' : 'px';
    }

    function getScaleUnit(img: FreeFormImage) {
        return getScaleMode(img) === 'relative' ? '%' : 'px';
    }

    function getCanvasMetrics(): CanvasMetrics {
        return {
            width: Math.max(editorCanvasWidth, 1),
            height: Math.max(activeContainerHeight, 1),
        };
    }

    function getPointerScale() {
        return Math.max(zoomScale || 1, 0.0001);
    }

    function toPx(value: number, size: number, mode: FreeFormMode) {
        if (mode === 'relative') return (value / 100) * size;
        return value;
    }

    function toStored(px: number, size: number, mode: FreeFormMode) {
        if (mode === 'relative') return size > 0 ? (px / size) * 100 : 0;
        return px;
    }

    function getImagePixelRect(img: FreeFormImage, metrics = getCanvasMetrics()): PixelRect {
        return {
            left: toPx(img.x, metrics.width, getPositionMode(img)),
            top: toPx(img.y, metrics.height, getPositionMode(img)),
            width: toPx(img.width, metrics.width, getScaleMode(img)),
            height: toPx(img.height, metrics.height, getScaleMode(img)),
        };
    }

    function writeImagePositionFromPx(img: FreeFormImage, leftPx: number, topPx: number, metrics = getCanvasMetrics()) {
        img.x = roundForEditor(toStored(leftPx, metrics.width, getPositionMode(img)));
        img.y = roundForEditor(toStored(topPx, metrics.height, getPositionMode(img)));
    }

    function writeImageSizeFromPx(img: FreeFormImage, widthPx: number, heightPx: number, metrics = getCanvasMetrics()) {
        img.width = roundForEditor(toStored(widthPx, metrics.width, getScaleMode(img)));
        img.height = roundForEditor(toStored(heightPx, metrics.height, getScaleMode(img)));
    }

    function roundForEditor(value: number) {
        return Math.round(value * 100) / 100;
    }

    function getEditorImageStyle(img: FreeFormImage, i: number) {
        const posMode = getPositionMode(img);
        const scaleMode = getScaleMode(img);
        const leftUnit = posMode === 'relative' ? '%' : 'px';
        const topUnit = posMode === 'relative' ? '%' : 'px';
        const widthUnit = scaleMode === 'relative' ? '%' : 'px';
        const heightUnit = scaleMode === 'relative' ? '%' : 'px';
        return `left: ${img.x}${leftUnit}; top: ${img.y}${topUnit}; width: ${img.width}${widthUnit}; height: ${img.height}${heightUnit}; z-index: ${img.zIndex ?? i}; position: absolute;`;
    }

    function getImageResizeLabel(img: FreeFormImage) {
        const pixelRect = getImagePixelRect(img);
        const width = Math.max(0, Math.round(pixelRect.width));
        const height = Math.max(0, Math.round(pixelRect.height));
        return `${width} x ${height}`;
    }

    function setPositionMode(id: string, mode: FreeFormMode) {
        const img = findImage(id);
        if (!img) return;
        if (getPositionMode(img) === mode) return;
        const pixelRect = getImagePixelRect(img);
        if (mode === 'relative') delete img.positionMode;
        else img.positionMode = mode;
        writeImagePositionFromPx(img, pixelRect.left, pixelRect.top);
    }

    function setScaleMode(id: string, mode: FreeFormMode) {
        const img = findImage(id);
        if (!img) return;
        if (getScaleMode(img) === mode) return;
        const pixelRect = getImagePixelRect(img);
        if (mode === 'relative') delete img.scaleMode;
        else img.scaleMode = mode;
        writeImageSizeFromPx(img, pixelRect.width, pixelRect.height);
    }

    function getOrderedImageIds() {
        return [...(activeLayout?.images ?? [])]
            .sort((a, b) => {
                const zA = a.zIndex ?? 0;
                const zB = b.zIndex ?? 0;
                if (zA !== zB) return zA - zB;
                return a.id.localeCompare(b.id);
            })
            .map((img) => img.id);
    }

    function applyImageOrder(order: string[]) {
        if (!activeLayout) return;
        const rank = new Map(order.map((id, idx) => [id, idx]));
        const next = [...(activeLayout.images ?? [])];
        for (const image of next) {
            image.zIndex = rank.get(image.id) ?? 0;
        }
        activeLayout.images = next;
    }

    function addImage() {
        ensureLayoutsInitialized();
        const layouts = data.layouts ?? [];
        if (layouts.length === 0) return;
        const topZ = Math.max(-1, ...sortedImages.map((img) => img.zIndex ?? 0));
        const created = createImage(sortedImages.length);
        created.zIndex = topZ + 1;
        for (const layout of layouts) {
            layout.images = [...(layout.images ?? []), cloneImage(created)];
        }
        data.layouts = [...layouts];
    }

    function removeImage(id: string) {
        ensureLayoutsInitialized();
        const layouts = data.layouts ?? [];
        for (const layout of layouts) {
            layout.images = (layout.images ?? []).filter((img) => img.id !== id);
        }
        data.layouts = [...layouts];
        if (settingsImageId === id) closeImageSettings();
    }

    function moveForward(id: string) {
        const order = getOrderedImageIds();
        const idx = order.indexOf(id);
        if (idx === -1 || idx >= order.length - 1) return;
        [order[idx], order[idx + 1]] = [order[idx + 1], order[idx]];
        applyImageOrder(order);
    }

    function moveBackward(id: string) {
        const order = getOrderedImageIds();
        const idx = order.indexOf(id);
        if (idx <= 0) return;
        [order[idx], order[idx - 1]] = [order[idx - 1], order[idx]];
        applyImageOrder(order);
    }

    function openImageSettings(e: MouseEvent, id: string) {
        e.preventDefault();
        e.stopPropagation();
        if (!container) return;
        const rect = container.getBoundingClientRect();
        settingsImageId = id;
        settingsX = e.clientX - rect.left + 6;
        settingsY = e.clientY - rect.top + 6;
    }

    function openImageSettingsFromButton(e: MouseEvent, id: string) {
        e.preventDefault();
        e.stopPropagation();
        if (!container) return;
        const rect = container.getBoundingClientRect();
        settingsImageId = id;
        settingsX = e.clientX - rect.left + 6;
        settingsY = e.clientY - rect.top + 6;
    }

    function closeImageSettings() {
        settingsImageId = null;
    }

    function shouldSuppressImageOpen() {
        return Date.now() < suppressImageOpenUntil;
    }

    function openImagePicker(e: MouseEvent, img: FreeFormImage) {
        e.stopPropagation();
        if (shouldSuppressImageOpen()) {
            e.preventDefault();
            return;
        }
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = img;
        imgDialog.imgProp = 'image';
    }

    function toggleZoomOutMode() {
        zoomOutMode = !zoomOutMode;
    }

    function snapEnabled() {
        return data.snapIsOn ?? true;
    }

    function snapThreshold() {
        const raw = Number(data.snapThreshold ?? 8);
        return Number.isFinite(raw) ? Math.max(0, raw) : 8;
    }

    function getSnapTargets(activeImageId: string, metrics: CanvasMetrics) {
        const xTargets: number[] = [0, metrics.width, metrics.width / 2];
        const yTargets: number[] = [0, metrics.height, metrics.height / 2];
        for (const img of activeLayout?.images ?? []) {
            if (img.id === activeImageId) continue;
            const rect = getImagePixelRect(img, metrics);
            xTargets.push(rect.left, rect.left + rect.width, rect.left + (rect.width / 2));
            yTargets.push(rect.top, rect.top + rect.height, rect.top + (rect.height / 2));
        }
        return { xTargets, yTargets };
    }

    function applyDragSnap(left: number, top: number, width: number, height: number, activeImageId: string, metrics: CanvasMetrics) {
        if (!snapEnabled()) return { left, top };
        const threshold = snapThreshold();
        const { xTargets, yTargets } = getSnapTargets(activeImageId, metrics);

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

    function applyResizeSnap(widthPx: number, heightPx: number, leftPx: number, topPx: number, activeImageId: string, metrics: CanvasMetrics) {
        if (!snapEnabled()) return { widthPx, heightPx };
        const threshold = snapThreshold();
        const { xTargets, yTargets } = getSnapTargets(activeImageId, metrics);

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

    let dragImageId: string | null = null;
    let resizeImageId = $state<string | null>(null);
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
        const img = findImage(id);
        if (!img) return;
        dragImageId = id;
        dragMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getImagePixelRect(img);
        startPosX = pixelRect.left;
        startPosY = pixelRect.top;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onDrag);
        window.addEventListener('pointerup', stopDrag);
    }

    function onDrag(e: PointerEvent) {
        if (!dragImageId) return;
        const metrics = getCanvasMetrics();
        const pointerScale = getPointerScale();
        const img = findImage(dragImageId);
        if (!img) return;
        if (Math.abs(e.clientX - startX) > 2 || Math.abs(e.clientY - startY) > 2) dragMoved = true;
        const pixelRect = getImagePixelRect(img, metrics);
        let leftPx = Math.max(0, Math.min(metrics.width - pixelRect.width, startPosX + ((e.clientX - startX) / pointerScale)));
        let topPx = Math.max(0, Math.min(metrics.height - pixelRect.height, startPosY + ((e.clientY - startY) / pointerScale)));
        const snapped = applyDragSnap(leftPx, topPx, pixelRect.width, pixelRect.height, img.id, metrics);
        leftPx = Math.max(0, Math.min(metrics.width - pixelRect.width, snapped.left));
        topPx = Math.max(0, Math.min(metrics.height - pixelRect.height, snapped.top));
        writeImagePositionFromPx(img, leftPx, topPx, metrics);
    }

    function stopDrag() {
        if (dragMoved) suppressImageOpenUntil = Date.now() + 220;
        dragImageId = null;
        dragMoved = false;
        window.removeEventListener('pointermove', onDrag);
        window.removeEventListener('pointerup', stopDrag);
    }

    function startResize(e: PointerEvent, id: string) {
        if (e.button !== 0) return;
        const img = findImage(id);
        if (!img) return;
        resizeImageId = id;
        resizeMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getImagePixelRect(img);
        startPosX = pixelRect.left;
        startPosY = pixelRect.top;
        startW = pixelRect.width;
        startH = pixelRect.height;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onResize);
        window.addEventListener('pointerup', stopResize);
    }

    function onResize(e: PointerEvent) {
        if (!resizeImageId) return;
        const metrics = getCanvasMetrics();
        const pointerScale = getPointerScale();
        const img = findImage(resizeImageId);
        if (!img) return;
        if (Math.abs(e.clientX - startX) > 2 || Math.abs(e.clientY - startY) > 2) resizeMoved = true;
        const minWidthPx = getScaleMode(img) === 'relative' ? metrics.width * 0.05 : 5;
        const minHeightPx = getScaleMode(img) === 'relative' ? metrics.height * 0.05 : 5;
        const maxWidthPx = Math.max(minWidthPx, metrics.width - startPosX);
        const maxHeightPx = Math.max(minHeightPx, metrics.height - startPosY);
        let widthPx = Math.max(minWidthPx, Math.min(maxWidthPx, startW + ((e.clientX - startX) / pointerScale)));
        let heightPx = Math.max(minHeightPx, Math.min(maxHeightPx, startH + ((e.clientY - startY) / pointerScale)));
        const snapped = applyResizeSnap(widthPx, heightPx, startPosX, startPosY, img.id, metrics);
        widthPx = Math.max(minWidthPx, Math.min(maxWidthPx, snapped.widthPx));
        heightPx = Math.max(minHeightPx, Math.min(maxHeightPx, snapped.heightPx));
        writeImageSizeFromPx(img, widthPx, heightPx, metrics);
    }

    function stopResize() {
        if (resizeMoved) suppressImageOpenUntil = Date.now() + 220;
        resizeImageId = null;
        resizeMoved = false;
        window.removeEventListener('pointermove', onResize);
        window.removeEventListener('pointerup', stopResize);
    }

    function handleDrop(e: DragEvent) {
        e.preventDefault();
    }
</script>

<style>
    .freeform-editor {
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
    .freeform-canvas-host {
        overflow-x: auto;
        overflow-y: visible;
        padding: 8px;
        background: var(--app-bg, #f1f1f1);
        border-bottom: 1px solid var(--app-border, #e2e2e2);
    }
    .freeform-canvas-host.zoomed {
        overflow: hidden;
    }
    .freeform-canvas-viewport {
        position: relative;
    }
    .freeform-canvas {
        background: repeating-conic-gradient(
            rgba(127, 127, 127, 0.24) 0% 25%,
            rgba(127, 127, 127, 0.08) 0% 50%
        ) 0 0 / 20px 20px;
        background-color: var(--app-input-bg, #f1f1f1);
        min-height: 200px;
        overflow: hidden;
        border: 1px solid var(--app-border, #cfcfcf);
        will-change: transform;
    }
    .freeform-image {
        border: 1px dashed #999;
        cursor: move;
        user-select: none;
        touch-action: none;
    }
    .freeform-image:hover,
    .freeform-image.selected {
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .freeform-image.selected {
        box-shadow: 0 0 0 1px rgba(98, 0, 238, 0.25);
    }
    .placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.05);
        font-size: 12px;
        color: #999;
        border: none;
        cursor: pointer;
        padding: 0;
    }
    .placeholder:hover {
        background: rgba(0, 0, 0, 0.1);
        color: #666;
    }
    .image-btn {
        width: 100%;
        height: 100%;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
    }
    .resize-handle {
        position: absolute;
        right: 2px;
        bottom: 2px;
        width: 12px;
        height: 12px;
        background: rgba(0, 0, 0, 0.35);
        border-radius: 2px;
        cursor: nwse-resize;
        touch-action: none;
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
    .image-controls {
        position: absolute;
        right: 2px;
        top: 2px;
        display: flex;
        gap: 2px;
        align-items: center;
        z-index: 10;
    }
    .z-handle {
        width: 22px;
        height: 22px;
        border-radius: 3px;
        border: 1px solid #4f647b;
        background: #2e4d70;
        color: #fff;
        cursor: pointer;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        line-height: 1;
        font-weight: 700;
    }
    .z-forward-handle,
    .z-backward-handle {
        font-family: monospace;
        font-size: 14px;
    }
    .settings-handle {
        border-color: #5d4037;
        background: #6d4c41;
    }
    .opacity-label {
        display: flex;
        align-items: center;
        gap: 2px;
        font-size: 11px;
        color: #555;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 10px;
        padding: 1px 4px;
    }
    .opacity-slider {
        width: 50px;
        height: 12px;
        cursor: pointer;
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
    .add-image-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 10px;
        border: 1px solid rgba(0, 0, 0, 0.3);
        border-radius: 4px;
        background: var(--mdc-theme-primary, #6200ee);
        color: #fff;
        cursor: pointer;
    }
    .freeform-settings-panel {
        position: absolute;
        z-index: 70;
        width: min(320px, calc(100% - 16px));
        background: var(--app-card-bg, #fff);
        color: var(--app-text, #111);
        border: 1px solid var(--app-border, #d6d6d6);
        border-radius: 8px;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
    }
    .settings-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
    }
    .settings-close {
        border: none;
        background: transparent;
        color: var(--app-text, #111);
        cursor: pointer;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
    }
    .settings-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        align-items: center;
        gap: 6px;
    }
    .settings-row select {
        width: 100%;
        font-size: 12px;
        padding: 3px 4px;
        border: 1px solid var(--app-border, #c8c8c8);
        border-radius: 4px;
        background: var(--app-input-bg, #fff);
        color: var(--app-text, #111);
    }
    .settings-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
    }
    .settings-grid label {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    .settings-checkbox {
        display: flex;
        flex-direction: row !important;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        grid-column: 1 / -1;
    }
    .settings-grid input {
        width: 100%;
        font-size: 12px;
        padding: 3px 4px;
        border: 1px solid var(--app-border, #c8c8c8);
        border-radius: 4px;
        color: var(--app-text, #111);
        background: var(--app-input-bg, #fff);
    }
    .freeform-settings-panel option {
        color: var(--app-text, #111);
        background: var(--app-input-bg, #fff);
    }
    .settings-help {
        color: var(--app-text-secondary, #666);
        line-height: 1.3;
    }
    @media (max-width: 960px) {
        .layout-meta-grid {
            grid-template-columns: minmax(0, 1fr);
        }
        .layout-meta-zoom-col {
            justify-content: flex-start;
        }
    }
</style>

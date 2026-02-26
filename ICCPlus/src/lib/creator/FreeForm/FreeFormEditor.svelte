<div class="freeform-editor" bind:this={container} onpointerdown={() => closeImageSettings()}>
    <div
        class="freeform-canvas"
        bind:this={canvas}
        bind:clientWidth={canvasWidth}
        role="application"
        style="height: {data.containerHeight}px; position: relative;"
        ondrop={handleDrop}
        ondragover={(e) => e.preventDefault()}
    >
        {#each data.images as img, i (img.id)}
            <div
                class="freeform-image"
                class:selected={settingsIndex === i}
                role="presentation"
                style={getEditorImageStyle(img, i)}
                onpointerdown={(e) => startDrag(e, i)}
                oncontextmenu={(e) => openImageSettings(e, i)}
            >
                {#if img.image}
                    <button type="button" class="image-btn" onclick={(e) => { e.stopPropagation(); imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = img; imgDialog.imgProp = 'image'; }}>
                        <img src={img.image} alt="" style="width: 100%; height: 100%; object-fit: contain; opacity: {(img.opacity ?? 100) / 100};" draggable="false" />
                    </button>
                {:else}
                    <button type="button" class="placeholder" onclick={(e) => { e.stopPropagation(); imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = img; imgDialog.imgProp = 'image'; }}>
                        Click to add Image {i + 1}
                    </button>
                {/if}
                <div class="resize-handle" onpointerdown={(e) => { e.stopPropagation(); startResize(e, i); }}></div>
                <div class="image-controls" role="presentation" onpointerdown={(e) => e.stopPropagation()} oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                    <button class="z-handle" aria-label="Move forward" onclick={() => moveForward(i)}>
                        <span class="mdi mdi-arrow-up"></span>
                    </button>
                    <button class="z-handle" aria-label="Move backward" onclick={() => moveBackward(i)}>
                        <span class="mdi mdi-arrow-down"></span>
                    </button>
                    <button class="z-handle settings-handle" aria-label="Image settings" onclick={(e) => { e.stopPropagation(); openImageSettingsFromButton(e, i); }} oncontextmenu={(e) => openImageSettings(e, i)}>
                        <span class="mdi mdi-cog"></span>
                    </button>
                    <label class="opacity-label">
                        <span class="mdi mdi-opacity"></span>
                        <input type="range" min="0" max="100" bind:value={() => img.opacity ?? 100, (v) => img.opacity = v} class="opacity-slider" />
                    </label>
                </div>
                <button class="delete-handle" aria-label="Remove image" onclick={() => removeImage(i)}>
                    <span class="mdi mdi-close"></span>
                </button>
            </div>
        {/each}
    </div>
    <div class="freeform-controls">
        <label class="height-label">
            Container Height:
            <input type="number" bind:value={data.containerHeight} min={100} max={2000} class="height-input" />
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
                <select value={getPositionMode(selectedImage)} onchange={(e) => setPositionMode(settingsIndex, (e.target as HTMLSelectElement).value as FreeFormMode)}>
                    <option value="relative">Relative (%)</option>
                    <option value="fixed">Fixed (scales)</option>
                    <option value="absolute">Absolute (px)</option>
                </select>
            </label>

            <label class="settings-row">
                <span>Scale Mode</span>
                <select value={getScaleMode(selectedImage)} onchange={(e) => setScaleMode(settingsIndex, (e.target as HTMLSelectElement).value as FreeFormMode)}>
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
            </div>

            <div class="settings-help">
                `Relative` uses container % values. `Fixed` stores base-canvas px and scales with the choice. `Absolute` uses px without scaling.
            </div>
        </div>
    {/if}
</div>

<script lang="ts">
    import type { FreeFormElement, FreeFormImage } from '$lib/store/types';
    import { imgDialog } from '$lib/store/store.svelte';

    type FreeFormMode = 'relative' | 'fixed' | 'absolute';
    type CanvasMetrics = { width: number; height: number };
    type PixelRect = { left: number; top: number; width: number; height: number };

    let { data = $bindable() }: { data: FreeFormElement } = $props();

    let container: HTMLDivElement;
    let canvas: HTMLDivElement;
    let settingsPanel = $state<HTMLDivElement | undefined>();
    let canvasWidth = $state(0);

    let settingsIndex = $state(-1);
    let settingsX = $state(0);
    let settingsY = $state(0);

    let selectedImage = $derived(settingsIndex >= 0 ? data.images[settingsIndex] : null);

    $effect(() => {
        if (canvasWidth > 0) {
            data.containerWidth = canvasWidth;
        }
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

    let dragIndex = -1;
    let resizeIndex = -1;
    let startX = 0;
    let startY = 0;
    let startPosX = 0;
    let startPosY = 0;
    let startW = 0;
    let startH = 0;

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
        const rect = canvas?.getBoundingClientRect();
        return {
            width: rect?.width || canvasWidth || data.containerWidth || 1,
            height: rect?.height || data.containerHeight || 1,
        };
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

    function setPositionMode(index: number, mode: FreeFormMode) {
        const img = data.images[index];
        if (!img) return;
        if (getPositionMode(img) === mode) return;
        const pixelRect = getImagePixelRect(img);
        if (mode === 'relative') delete img.positionMode;
        else img.positionMode = mode;
        writeImagePositionFromPx(img, pixelRect.left, pixelRect.top);
    }

    function setScaleMode(index: number, mode: FreeFormMode) {
        const img = data.images[index];
        if (!img) return;
        if (getScaleMode(img) === mode) return;
        const pixelRect = getImagePixelRect(img);
        if (mode === 'relative') delete img.scaleMode;
        else img.scaleMode = mode;
        writeImageSizeFromPx(img, pixelRect.width, pixelRect.height);
    }

    function addImage() {
        const id = 'ff-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
        data.images = [...data.images, {
            id,
            image: '',
            x: 10,
            y: 10,
            width: 20,
            height: 20,
            zIndex: data.images.length,
        }];
    }

    function removeImage(index: number) {
        data.images = data.images.filter((_, i) => i !== index);
        if (settingsIndex === index) closeImageSettings();
        else if (settingsIndex > index) settingsIndex -= 1;
    }

    function moveForward(index: number) {
        data.images[index].zIndex = (data.images[index].zIndex ?? index) + 1;
    }

    function moveBackward(index: number) {
        data.images[index].zIndex = Math.max(0, (data.images[index].zIndex ?? index) - 1);
    }

    function openImageSettings(e: MouseEvent, index: number) {
        e.preventDefault();
        e.stopPropagation();
        if (!container) return;
        const rect = container.getBoundingClientRect();
        settingsIndex = index;
        settingsX = e.clientX - rect.left + 6;
        settingsY = e.clientY - rect.top + 6;
    }

    function openImageSettingsFromButton(e: MouseEvent, index: number) {
        e.preventDefault();
        e.stopPropagation();
        if (!container) return;
        const rect = container.getBoundingClientRect();
        settingsIndex = index;
        settingsX = e.clientX - rect.left + 6;
        settingsY = e.clientY - rect.top + 6;
    }

    function closeImageSettings() {
        settingsIndex = -1;
    }

    function startDrag(e: PointerEvent, index: number) {
        if (e.button !== 0) return;
        dragIndex = index;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getImagePixelRect(data.images[index]);
        startPosX = pixelRect.left;
        startPosY = pixelRect.top;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onDrag);
        window.addEventListener('pointerup', stopDrag);
    }

    function onDrag(e: PointerEvent) {
        if (dragIndex < 0 || !canvas) return;
        const rect = canvas.getBoundingClientRect();
        const metrics = { width: rect.width, height: rect.height };
        const img = data.images[dragIndex];
        if (!img) return;
        const pixelRect = getImagePixelRect(img, metrics);
        const leftPx = Math.max(0, Math.min(rect.width - pixelRect.width, startPosX + (e.clientX - startX)));
        const topPx = Math.max(0, Math.min(rect.height - pixelRect.height, startPosY + (e.clientY - startY)));
        writeImagePositionFromPx(img, leftPx, topPx, metrics);
    }

    function stopDrag() {
        dragIndex = -1;
        window.removeEventListener('pointermove', onDrag);
        window.removeEventListener('pointerup', stopDrag);
    }

    function startResize(e: PointerEvent, index: number) {
        if (e.button !== 0) return;
        resizeIndex = index;
        startX = e.clientX;
        startY = e.clientY;
        const pixelRect = getImagePixelRect(data.images[index]);
        startW = pixelRect.width;
        startH = pixelRect.height;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        window.addEventListener('pointermove', onResize);
        window.addEventListener('pointerup', stopResize);
    }

    function onResize(e: PointerEvent) {
        if (resizeIndex < 0 || !canvas) return;
        const rect = canvas.getBoundingClientRect();
        const metrics = { width: rect.width, height: rect.height };
        const img = data.images[resizeIndex];
        if (!img) return;
        const pixelRect = getImagePixelRect(img, metrics);
        const minWidthPx = getScaleMode(img) === 'relative' ? rect.width * 0.05 : 5;
        const minHeightPx = getScaleMode(img) === 'relative' ? rect.height * 0.05 : 5;
        const maxWidthPx = Math.max(minWidthPx, rect.width - pixelRect.left);
        const maxHeightPx = Math.max(minHeightPx, rect.height - pixelRect.top);
        const widthPx = Math.max(minWidthPx, Math.min(maxWidthPx, startW + (e.clientX - startX)));
        const heightPx = Math.max(minHeightPx, Math.min(maxHeightPx, startH + (e.clientY - startY)));
        writeImageSizeFromPx(img, widthPx, heightPx, metrics);
    }

    function stopResize() {
        resizeIndex = -1;
        window.removeEventListener('pointermove', onResize);
        window.removeEventListener('pointerup', stopResize);
    }

    function handleDrop(e: DragEvent) {
        e.preventDefault();
    }
</script>

<style>
    .freeform-editor {
        border: 1px solid #ccc;
        border-radius: 4px;
        overflow: hidden;
        position: relative;
    }
    .freeform-canvas {
        background: repeating-conic-gradient(#f0f0f0 0% 25%, transparent 0% 50%) 0 0 / 20px 20px;
        min-height: 200px;
        overflow: hidden;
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
        background: rgba(0,0,0,0.05);
        font-size: 12px;
        color: #999;
        border: none;
        cursor: pointer;
        padding: 0;
    }
    .placeholder:hover {
        background: rgba(0,0,0,0.1);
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
        right: 0;
        bottom: 0;
        width: 12px;
        height: 12px;
        background: var(--mdc-theme-primary, #6200ee);
        cursor: se-resize;
        touch-action: none;
    }
    .delete-handle {
        position: absolute;
        top: -8px;
        right: -8px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #d32f2f;
        color: white;
        border: none;
        cursor: pointer;
        font-size: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        line-height: 1;
    }
    .image-controls {
        position: absolute;
        top: -8px;
        left: -8px;
        display: flex;
        gap: 2px;
        align-items: center;
        z-index: 10;
    }
    .z-handle {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #1565c0;
        color: white;
        border: none;
        cursor: pointer;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        line-height: 1;
    }
    .z-handle:hover {
        background: #1976d2;
    }
    .settings-handle {
        background: #5d4037;
    }
    .settings-handle:hover {
        background: #6d4c41;
    }
    .opacity-label {
        display: flex;
        align-items: center;
        gap: 2px;
        font-size: 11px;
        color: #555;
        background: rgba(255,255,255,0.9);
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
        align-items: center;
        gap: 12px;
        padding: 8px;
        background: var(--mdc-theme-surface, #fafafa);
        border-top: 1px solid #eee;
    }
    .height-label {
        font-size: 12px;
        display: flex;
        align-items: center;
        gap: 4px;
    }
    .height-input {
        width: 80px;
        padding: 2px 6px;
        font-size: 12px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    .add-image-btn {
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
    }
    .freeform-settings-panel {
        position: absolute;
        z-index: 50;
        width: min(320px, calc(100% - 16px));
        background: #fff;
        color: #111;
        border: 1px solid #d6d6d6;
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
        color: #111;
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
        border: 1px solid #c8c8c8;
        border-radius: 4px;
        background: #fff;
        color: #111;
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
    .settings-grid input {
        width: 100%;
        font-size: 12px;
        padding: 3px 4px;
        border: 1px solid #c8c8c8;
        border-radius: 4px;
        color: #111;
        background: #fff;
    }
    .freeform-settings-panel option {
        color: #111;
        background: #fff;
    }
    .settings-help {
        color: #666;
        line-height: 1.3;
    }
</style>

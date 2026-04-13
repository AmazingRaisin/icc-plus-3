{#if open}
    <div use:portalToBody class="ocr-cut-overlay" onclick={closeDialog}>
        <div class="ocr-cut-modal" role="dialog" aria-modal="true" tabindex="0" onclick={(e) => e.stopPropagation()}>
            <input
                bind:this={fileInput}
                type="file"
                accept="image/*"
                multiple
                style="display: none;"
                onchange={onFileInputChange}
            />
            <div class="ocr-cut-sidebar">
                <div class="ocr-cut-sidebar-buttons">
                    <div class="ocr-cut-btn-row">
                        <Button onclick={closeDialog} variant="raised" disabled={extracting}>
                            <Label>Exit</Label>
                        </Button>
                        <Button onclick={goBackToGrid} variant="raised" disabled={extracting || viewMode === 'grid'}>
                            <Label>Back</Label>
                        </Button>
                    </div>
                    <Button onclick={openFilePicker} variant="raised" disabled={extracting}>
                        <Label>Upload Image</Label>
                    </Button>
                    <Button onclick={clearCrop} variant="raised" disabled={extracting || viewMode !== 'editor' || !activeItem}>
                        <Label>Cancel</Label>
                    </Button>
                    <div class="ocr-cut-btn-row">
                        <Button onclick={() => zoomBy(0.15)} variant="raised" disabled={extracting || viewMode !== 'editor' || !activeItem}>
                            <Label>Zoom In</Label>
                        </Button>
                        <Button onclick={() => zoomBy(-0.15)} variant="raised" disabled={extracting || viewMode !== 'editor' || !activeItem}>
                            <Label>Zoom Out</Label>
                        </Button>
                    </div>
                    <Button onclick={toggleOcrBoost} variant="raised" disabled={extracting}>
                        <Label>{ocrBoost ? 'OCR Boost: On' : 'OCR Boost: Off'}</Label>
                    </Button>
                    <Button onclick={extractTextFromCrop} variant="raised" disabled={extracting || !canExtract}>
                        <Label>{extracting ? 'Extracting...' : 'Extract Text'}</Label>
                    </Button>
                </div>
                <div class="ocr-cut-sidebar-body">
                    {#if extracting}
                        <div class="ocr-cut-progress">
                            <div class="ocr-cut-progress__label">{progressStatus}</div>
                            <div class="ocr-cut-progress__bar-wrap">
                                <div class="ocr-cut-progress__bar" style={`width: ${Math.round(progressValue * 100)}%;`}></div>
                            </div>
                        </div>
                    {/if}
                    <div class="ocr-cut-result-wrap">
                        <div class="ocr-cut-result-title">Extracted Text</div>
                        <textarea
                            class="ocr-cut-result-input"
                            bind:value={resultText}
                            rows="14"
                            placeholder="Extracted text appears here..."
                            disabled={extracting}
                        ></textarea>
                        <div class="ocr-cut-result-actions">
                            <Button onclick={() => applyText('append')} variant="raised" disabled={extracting || !resultText.trim()}>
                                <Label>Apnd</Label>
                            </Button>
                            <Button onclick={() => applyText('replace')} variant="raised" disabled={extracting || !resultText.trim()}>
                                <Label>Repl</Label>
                            </Button>
                            <Button onclick={() => applyText('insert')} variant="raised" disabled={extracting || !resultText.trim()}>
                                <Label>Inst</Label>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ocr-cut-main">
                {#if viewMode === 'grid'}
                    <div
                        class="ocr-cut-grid-dropzone"
                        ondragover={(event) => {
                            event.preventDefault();
                        }}
                        ondrop={onDropFiles}
                    >
                        {#if items.length === 0}
                            <div class="ocr-cut-empty-state">
                                <b>No images added yet.</b>
                                <div>Use "Upload Image" or drag/drop image files here.</div>
                            </div>
                        {:else}
                            <div class="ocr-cut-grid">
                                {#each items as item (item.id)}
                                    <button type="button" class="ocr-cut-thumb" onclick={() => openItem(item.id)}>
                                        <div class="ocr-cut-thumb-image-wrap">
                                            <img src={item.thumbSrc || item.src} alt={item.name || 'OCR Image'} loading="lazy" />
                                        </div>
                                        <div class="ocr-cut-thumb-footer">
                                            <div class="ocr-cut-thumb-name">{item.name || 'Image'}</div>
                                            <span
                                                role="button"
                                                tabindex="0"
                                                class="ocr-cut-thumb-delete"
                                                title="Delete image"
                                                onclick={(event) => {
                                                    event.stopPropagation();
                                                    removeItem(item.id);
                                                }}
                                                onkeydown={(event) => {
                                                    if (event.key === 'Enter' || event.key === ' ') {
                                                        event.preventDefault();
                                                        event.stopPropagation();
                                                        removeItem(item.id);
                                                    }
                                                }}
                                            >✕</span>
                                        </div>
                                    </button>
                                {/each}
                            </div>
                        {/if}
                    </div>
                {:else}
                    <div class="ocr-cut-editor-wrap">
                        {#if activeItem}
                            <div
                                bind:this={editorStage}
                                bind:clientWidth={stageClientWidth}
                                bind:clientHeight={stageClientHeight}
                                class="ocr-cut-stage"
                                ondblclick={onStageDoubleClick}
                                onwheel={onStageWheel}
                                onpointerdown={onStagePointerDown}
                            >
                                <img
                                    class="ocr-cut-stage-image"
                                    src={activeItem.src}
                                    alt={activeItem.name || 'OCR Target'}
                                    style={stageImageStyle}
                                    draggable="false"
                                />
                                {#if cropBox && cropBoxStyle}
                                    <div class="ocr-cut-crop-box" style={cropBoxStyle} onpointerdown={onCropPointerDown}>
                                        <div class="ocr-cut-crop-box-handle" onpointerdown={onCropResizePointerDown}></div>
                                    </div>
                                {/if}
                            </div>
                        {:else}
                            <div class="ocr-cut-empty-state">
                                <b>No image selected.</b>
                                <div>Go back and pick an image thumbnail.</div>
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        </div>
    </div>
{/if}

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import { createEventDispatcher } from 'svelte';
    import { recognizeEnglishText } from './ocr/tesseractOcr';

    type OcrApplyMode = 'append' | 'replace' | 'insert';
    type OcrImageItem = {
        id: string;
        name: string;
        src: string;
        thumbSrc: string;
        width: number;
        height: number;
    };
    type SharedImageCutState = {
        items: OcrImageItem[];
        activeImageId: string;
        viewMode: 'grid' | 'editor';
    };
    type OcrCropBox = {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    type OcrDragMode = 'none' | 'pan' | 'crop-move' | 'crop-resize';
    type PersistedState = {
        ocrBoost: boolean;
        cropByImage: Record<string, OcrCropBox>;
        zoom: number;
        panX: number;
        panY: number;
    };
    type OcrDrawPlan = {
        outputWidth: number;
        outputHeight: number;
        hasIntersection: boolean;
        sx: number;
        sy: number;
        sw: number;
        sh: number;
        dx: number;
        dy: number;
        dw: number;
        dh: number;
    };

    const sharedImageCutStateKey = '__iccImageCutRuntimeStateV1';
    const ocrRuntimeStateKey = '__iccTextOcrRuntimeStateV1';

    let { open = false, onclose = () => {} }: { open: boolean; onclose?: () => void } = $props();
    const dispatch = createEventDispatcher<{ apply: { mode: OcrApplyMode; text: string } }>();

    let fileInput = $state<HTMLInputElement | null>(null);
    let editorStage = $state<HTMLDivElement | null>(null);
    let stageClientWidth = $state(0);
    let stageClientHeight = $state(0);

    let items = $state<OcrImageItem[]>([]);
    let activeImageId = $state('');
    let viewMode = $state<'grid' | 'editor'>('grid');
    let resultText = $state('');
    let extracting = $state(false);
    let progressStatus = $state('Preparing OCR...');
    let progressValue = $state(0);
    let ocrBoost = $state(false);
    let runtimeRestored = $state(false);
    let loadedCropForImageId = $state('');
    let cropByImage = $state<Record<string, OcrCropBox>>({});
    let cropBox = $state<OcrCropBox | null>(null);
    let zoom = $state(1);
    let panX = $state(0);
    let panY = $state(0);
    let dragMode: OcrDragMode = 'none';
    let dragStartClientX = 0;
    let dragStartClientY = 0;
    let dragStartPanX = 0;
    let dragStartPanY = 0;
    let dragStartCrop: OcrCropBox | null = null;
    const loadedImageCache = new Map<string, HTMLImageElement>();

    let activeItem = $derived(items.find((entry) => entry.id === activeImageId) || null);
    let viewportMetrics = $derived.by(() => {
        if (!activeItem) return null;
        const stageWidth = Number(stageClientWidth || 0);
        const stageHeight = Number(stageClientHeight || 0);
        const sourceWidth = Number(activeItem.width || 0);
        const sourceHeight = Number(activeItem.height || 0);
        if (!(stageWidth > 0 && stageHeight > 0 && sourceWidth > 0 && sourceHeight > 0)) return null;
        const baseScale = Math.min(stageWidth / sourceWidth, stageHeight / sourceHeight);
        const totalScale = baseScale * Math.max(0.02, zoom);
        const renderWidth = sourceWidth * totalScale;
        const renderHeight = sourceHeight * totalScale;
        const imageLeft = ((stageWidth - renderWidth) / 2) + panX;
        const imageTop = ((stageHeight - renderHeight) / 2) + panY;
        return { stageWidth, stageHeight, sourceWidth, sourceHeight, baseScale, totalScale, renderWidth, renderHeight, imageLeft, imageTop };
    });
    let stageImageStyle = $derived.by(() => {
        const metrics = viewportMetrics;
        if (!metrics) return 'display: none;';
        return `left: ${metrics.imageLeft}px; top: ${metrics.imageTop}px; width: ${metrics.renderWidth}px; height: ${metrics.renderHeight}px;`;
    });
    let cropBoxStyle = $derived.by(() => {
        const metrics = viewportMetrics;
        if (!metrics || !cropBox) return '';
        const left = metrics.imageLeft + (cropBox.x * metrics.totalScale);
        const top = metrics.imageTop + (cropBox.y * metrics.totalScale);
        const width = Math.max(1, cropBox.width * metrics.totalScale);
        const height = Math.max(1, cropBox.height * metrics.totalScale);
        return `left: ${left}px; top: ${top}px; width: ${width}px; height: ${height}px;`;
    });
    let canExtract = $derived(
        viewMode === 'editor'
        && !!activeItem
        && !!cropBox
        && cropBox.width > 0
        && cropBox.height > 0
    );

    $effect(() => {
        if (!open) {
            runtimeRestored = false;
            loadedCropForImageId = '';
            stopDrag();
            return;
        }
        if (runtimeRestored) return;
        restoreRuntimeState();
        runtimeRestored = true;
    });

    $effect(() => {
        if (!open || !runtimeRestored) return;
        persistRuntimeState();
    });

    $effect(() => {
        if (!open || viewMode !== 'editor' || !activeItem) return;
        if (loadedCropForImageId === activeItem.id) return;
        loadedCropForImageId = activeItem.id;
        cropBox = cloneCrop(cropByImage[activeItem.id] || null);
    });

    $effect(() => {
        if (typeof window === 'undefined') return;
        const onMove = (event: PointerEvent) => onWindowPointerMove(event);
        const onUp = () => onWindowPointerUp();
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        return () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
        };
    });

    function getRuntimeHost() {
        const host = window as unknown as Record<string, any>;
        if (!host[sharedImageCutStateKey] || typeof host[sharedImageCutStateKey] !== 'object') {
            host[sharedImageCutStateKey] = {};
        }
        return host[sharedImageCutStateKey] as Record<string, any>;
    }

    function persistRuntimeState() {
        const host = getRuntimeHost();
        host.items = Array.isArray(items) ? items.map((item) => ({ ...item })) : [];
        host.activeImageId = String(activeImageId || '');
        host.viewMode = viewMode === 'editor' ? 'editor' : 'grid';
        if (!host[ocrRuntimeStateKey] || typeof host[ocrRuntimeStateKey] !== 'object') {
            host[ocrRuntimeStateKey] = {};
        }
        const ocrState = host[ocrRuntimeStateKey] as Partial<PersistedState>;
        ocrState.ocrBoost = !!ocrBoost;
        ocrState.cropByImage = { ...(cropByImage || {}) };
        ocrState.zoom = Number.isFinite(zoom) ? zoom : 1;
        ocrState.panX = Number.isFinite(panX) ? panX : 0;
        ocrState.panY = Number.isFinite(panY) ? panY : 0;
    }

    function restoreRuntimeState() {
        const host = getRuntimeHost();
        const sharedState = host as Partial<SharedImageCutState>;
        const ocrState = (host[ocrRuntimeStateKey] && typeof host[ocrRuntimeStateKey] === 'object'
            ? host[ocrRuntimeStateKey]
            : {}) as Partial<PersistedState>;
        const restoredItems = Array.isArray(sharedState.items)
            ? sharedState.items
                .filter((entry) => typeof entry?.id === 'string' && typeof entry?.src === 'string')
                .map((entry) => ({
                    id: String(entry.id),
                    name: String(entry.name || ''),
                    src: String(entry.src || ''),
                    thumbSrc: String(entry.thumbSrc || ''),
                    width: Number(entry.width || 0),
                    height: Number(entry.height || 0)
                }))
            : [];
        items = restoredItems;
        activeImageId = String(sharedState.activeImageId || '');
        viewMode = sharedState.viewMode === 'editor' ? 'editor' : 'grid';
        ocrBoost = !!ocrState.ocrBoost;
        cropByImage = ocrState.cropByImage && typeof ocrState.cropByImage === 'object' ? { ...ocrState.cropByImage } : {};
        zoom = Number.isFinite(Number(ocrState.zoom)) ? Number(ocrState.zoom) : 1;
        panX = Number.isFinite(Number(ocrState.panX)) ? Number(ocrState.panX) : 0;
        panY = Number.isFinite(Number(ocrState.panY)) ? Number(ocrState.panY) : 0;
        if (!items.some((entry) => entry.id === activeImageId)) {
            activeImageId = items[0]?.id || '';
            if (!activeImageId) viewMode = 'grid';
        }
        loadedCropForImageId = '';
    }

    function closeDialog() {
        stopDrag();
        onclose?.();
    }

    function openFilePicker() {
        fileInput?.click();
    }

    function goBackToGrid() {
        if (extracting) return;
        stopDrag();
        viewMode = 'grid';
    }

    async function onFileInputChange(event: Event) {
        const input = event.currentTarget as HTMLInputElement;
        await addFiles(input.files);
        input.value = '';
    }

    async function onDropFiles(event: DragEvent) {
        event.preventDefault();
        await addFiles(event.dataTransfer?.files || null);
    }

    async function addFiles(files: FileList | null | undefined) {
        if (!files || files.length === 0) return;
        for (let i = 0; i < files.length; i += 1) {
            const file = files[i];
            if (!file || !file.type.startsWith('image/')) continue;
            const src = await readFileAsDataUrl(file);
            await addImageSource(src, file.name || `Image ${i + 1}`);
        }
        if (!activeImageId && items.length > 0) {
            activeImageId = items[0].id;
        }
    }

    async function addImageSource(src: string, name: string) {
        const dimensions = await getImageDimensions(src);
        const thumbSrc = await createThumbnail(src, dimensions.width, dimensions.height);
        const next: OcrImageItem = {
            id: createId(),
            name,
            src,
            thumbSrc,
            width: dimensions.width,
            height: dimensions.height
        };
        items = [...items, next];
        if (!activeImageId) {
            activeImageId = next.id;
            viewMode = 'grid';
        }
    }

    function removeItem(id: string) {
        const targetId = String(id || '').trim();
        if (!targetId) return;
        const idx = items.findIndex((entry) => entry.id === targetId);
        if (idx < 0) return;
        const nextItems = items.filter((entry) => entry.id !== targetId);
        items = nextItems;
        const nextCropMap = { ...cropByImage };
        delete nextCropMap[targetId];
        cropByImage = nextCropMap;
        if (activeImageId === targetId) {
            activeImageId = nextItems[Math.max(0, idx - 1)]?.id || nextItems[0]?.id || '';
            cropBox = null;
            loadedCropForImageId = '';
            zoom = 1;
            panX = 0;
            panY = 0;
            if (!activeImageId) viewMode = 'grid';
        }
    }

    function openItem(id: string) {
        if (extracting) return;
        if (!items.some((entry) => entry.id === id)) return;
        if (activeImageId !== id) {
            zoom = 1;
            panX = 0;
            panY = 0;
            cropBox = null;
        }
        activeImageId = id;
        viewMode = 'editor';
        loadedCropForImageId = '';
    }

    function clearCrop() {
        if (!activeItem || extracting) return;
        cropBox = null;
        persistActiveCrop();
    }

    function zoomBy(delta: number) {
        const factor = delta > 0 ? (1 + delta) : (1 / (1 + Math.abs(delta)));
        const metrics = viewportMetrics;
        const nextZoom = zoom * factor;
        if (metrics) applyZoom(nextZoom, metrics.stageWidth / 2, metrics.stageHeight / 2);
        else zoom = nextZoom;
    }

    function onStageWheel(event: WheelEvent) {
        if (extracting || viewMode !== 'editor' || !activeItem) return;
        event.preventDefault();
        const stage = editorStage;
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        const localX = event.clientX - rect.left;
        const localY = event.clientY - rect.top;
        const factor = event.deltaY < 0 ? 1.12 : (1 / 1.12);
        applyZoom(zoom * factor, localX, localY);
    }

    function onStageDoubleClick(event: MouseEvent) {
        if (viewMode !== 'editor' || !activeItem) return;
        const metrics = viewportMetrics;
        if (!metrics) return;
        const pointer = getImagePoint(event.clientX, event.clientY);
        if (!pointer) return;
        const insideImage =
            pointer.imageX >= 0
            && pointer.imageY >= 0
            && pointer.imageX <= metrics.sourceWidth
            && pointer.imageY <= metrics.sourceHeight;
        if (!insideImage) return;
        const defaultSize = Math.max(24, Math.min(metrics.sourceWidth, metrics.sourceHeight) * 0.22);
        const width = Math.max(0.5, defaultSize);
        const height = Math.max(0.5, defaultSize);
        const x = pointer.imageX - (width / 2);
        const y = pointer.imageY - (height / 2);
        cropBox = { x, y, width, height };
        persistActiveCrop();
    }

    function onStagePointerDown(event: PointerEvent) {
        if (viewMode !== 'editor' || !activeItem) return;
        if (event.button !== 0 && event.button !== 1) return;
        if (event.button === 1) event.preventDefault();
        dragMode = 'pan';
        dragStartClientX = event.clientX;
        dragStartClientY = event.clientY;
        dragStartPanX = panX;
        dragStartPanY = panY;
        dragStartCrop = cloneCrop(cropBox);
        editorStage?.setPointerCapture?.(event.pointerId);
    }

    function onCropPointerDown(event: PointerEvent) {
        if (!cropBox || viewMode !== 'editor') return;
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        dragMode = 'crop-move';
        dragStartClientX = event.clientX;
        dragStartClientY = event.clientY;
        dragStartCrop = cloneCrop(cropBox);
    }

    function onCropResizePointerDown(event: PointerEvent) {
        if (!cropBox || viewMode !== 'editor') return;
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        dragMode = 'crop-resize';
        dragStartClientX = event.clientX;
        dragStartClientY = event.clientY;
        dragStartCrop = cloneCrop(cropBox);
    }

    function onWindowPointerMove(event: PointerEvent) {
        if (dragMode === 'none') return;
        const metrics = viewportMetrics;
        if (!metrics) return;
        const dx = event.clientX - dragStartClientX;
        const dy = event.clientY - dragStartClientY;
        if (dragMode === 'pan') {
            panX = dragStartPanX + dx;
            panY = dragStartPanY + dy;
            return;
        }
        if (!dragStartCrop || !cropBox) return;
        const deltaImageX = dx / metrics.totalScale;
        const deltaImageY = dy / metrics.totalScale;
        if (dragMode === 'crop-move') {
            cropBox = {
                x: dragStartCrop.x + deltaImageX,
                y: dragStartCrop.y + deltaImageY,
                width: dragStartCrop.width,
                height: dragStartCrop.height
            };
            persistActiveCrop();
            return;
        }
        if (dragMode === 'crop-resize') {
            cropBox = {
                x: dragStartCrop.x,
                y: dragStartCrop.y,
                width: Math.max(0.5, dragStartCrop.width + deltaImageX),
                height: Math.max(0.5, dragStartCrop.height + deltaImageY)
            };
            persistActiveCrop();
        }
    }

    function onWindowPointerUp() {
        if (dragMode === 'none') return;
        dragMode = 'none';
    }

    function stopDrag() {
        dragMode = 'none';
    }

    function getImagePoint(clientX: number, clientY: number) {
        const stage = editorStage;
        const metrics = viewportMetrics;
        if (!stage || !metrics) return null;
        const rect = stage.getBoundingClientRect();
        const localX = clientX - rect.left;
        const localY = clientY - rect.top;
        const imageX = (localX - metrics.imageLeft) / metrics.totalScale;
        const imageY = (localY - metrics.imageTop) / metrics.totalScale;
        return { imageX, imageY, localX, localY };
    }

    function getZoomBounds(metrics: typeof viewportMetrics = viewportMetrics) {
        const minZoom = 0.02;
        if (!metrics || !(metrics.baseScale > 0)) {
            return { minZoom, maxZoom: 4096 };
        }
        const singlePixelZoom = 1 / metrics.baseScale;
        const maxZoom = Math.max(64, singlePixelZoom * 32);
        return { minZoom, maxZoom };
    }

    function applyZoom(nextZoom: number, originLocalX?: number, originLocalY?: number) {
        const metrics = viewportMetrics;
        if (!metrics) {
            const bounds = getZoomBounds(null);
            zoom = clampNumber(nextZoom, bounds.minZoom, bounds.maxZoom);
            return;
        }
        const bounds = getZoomBounds(metrics);
        const clampedZoom = clampNumber(nextZoom, bounds.minZoom, bounds.maxZoom);
        const oldZoom = Math.max(0.0001, zoom);
        if (Math.abs(clampedZoom - oldZoom) < 0.0001) return;

        const originX = Number.isFinite(originLocalX as number) ? Number(originLocalX) : metrics.stageWidth / 2;
        const originY = Number.isFinite(originLocalY as number) ? Number(originLocalY) : metrics.stageHeight / 2;
        const oldTotalScale = metrics.baseScale * oldZoom;
        const nextTotalScale = metrics.baseScale * clampedZoom;
        if (!(oldTotalScale > 0 && nextTotalScale > 0)) {
            zoom = clampedZoom;
            return;
        }

        const imageCoordX = (originX - metrics.imageLeft) / oldTotalScale;
        const imageCoordY = (originY - metrics.imageTop) / oldTotalScale;
        const centeredLeft = (metrics.stageWidth - (metrics.sourceWidth * nextTotalScale)) / 2;
        const centeredTop = (metrics.stageHeight - (metrics.sourceHeight * nextTotalScale)) / 2;
        panX = originX - (imageCoordX * nextTotalScale) - centeredLeft;
        panY = originY - (imageCoordY * nextTotalScale) - centeredTop;
        zoom = clampedZoom;
    }

    function cloneCrop(crop: OcrCropBox | null): OcrCropBox | null {
        if (!crop) return null;
        return {
            x: crop.x,
            y: crop.y,
            width: crop.width,
            height: crop.height
        };
    }

    function persistActiveCrop() {
        if (!activeItem) return;
        const nextMap = { ...cropByImage };
        if (!cropBox) {
            delete nextMap[activeItem.id];
        } else {
            nextMap[activeItem.id] = cloneCrop(cropBox) as OcrCropBox;
        }
        cropByImage = nextMap;
    }

    function clampNumber(value: number, min: number, max: number) {
        const nextValue = Number.isFinite(value) ? value : min;
        return Math.min(max, Math.max(min, nextValue));
    }

    async function ensureLoadedImage(source: string) {
        const key = String(source || '').trim();
        if (!key) return null;
        const cached = loadedImageCache.get(key);
        if (cached && cached.complete && cached.naturalWidth > 0 && cached.naturalHeight > 0) {
            return cached;
        }
        const loaded = await loadImage(key).catch(() => null);
        if (!loaded) return null;
        loadedImageCache.set(key, loaded);
        return loaded;
    }

    function buildDrawPlan(crop: OcrCropBox, sourceWidth: number, sourceHeight: number): OcrDrawPlan {
        const rawX = Number.isFinite(crop?.x) ? Number(crop.x) : 0;
        const rawY = Number.isFinite(crop?.y) ? Number(crop.y) : 0;
        const rawWidth = Number.isFinite(crop?.width) ? Number(crop.width) : 0;
        const rawHeight = Number.isFinite(crop?.height) ? Number(crop.height) : 0;
        const requestX = rawWidth >= 0 ? rawX : rawX + rawWidth;
        const requestY = rawHeight >= 0 ? rawY : rawY + rawHeight;
        const requestWidth = Math.max(0.5, Math.abs(rawWidth));
        const requestHeight = Math.max(0.5, Math.abs(rawHeight));
        const outputWidth = Math.max(1, Math.round(requestWidth));
        const outputHeight = Math.max(1, Math.round(requestHeight));
        const scaleX = outputWidth / requestWidth;
        const scaleY = outputHeight / requestHeight;
        const sx0 = Math.max(0, requestX);
        const sy0 = Math.max(0, requestY);
        const sx1 = Math.min(sourceWidth, requestX + requestWidth);
        const sy1 = Math.min(sourceHeight, requestY + requestHeight);
        const sw = Math.max(0, sx1 - sx0);
        const sh = Math.max(0, sy1 - sy0);
        const hasIntersection = sw > 0 && sh > 0;
        if (!hasIntersection) {
            return { outputWidth, outputHeight, hasIntersection: false, sx: 0, sy: 0, sw: 0, sh: 0, dx: 0, dy: 0, dw: 0, dh: 0 };
        }
        const dx = (sx0 - requestX) * scaleX;
        const dy = (sy0 - requestY) * scaleY;
        const dw = sw * scaleX;
        const dh = sh * scaleY;
        return { outputWidth, outputHeight, hasIntersection: true, sx: sx0, sy: sy0, sw, sh, dx, dy, dw, dh };
    }

    function toggleOcrBoost() {
        if (extracting) return;
        ocrBoost = !ocrBoost;
    }

    async function extractTextFromCrop() {
        if (!activeItem || !cropBox || extracting) return;
        const loaded = await ensureLoadedImage(activeItem.src);
        if (!loaded) return;
        const sourceWidth = Math.max(1, activeItem.width);
        const sourceHeight = Math.max(1, activeItem.height);
        const drawPlan = buildDrawPlan(cropBox, sourceWidth, sourceHeight);
        const canvas = document.createElement('canvas');
        canvas.width = drawPlan.outputWidth;
        canvas.height = drawPlan.outputHeight;
        const context = canvas.getContext('2d');
        if (!context) return;
        if (drawPlan.hasIntersection) {
            context.drawImage(
                loaded,
                drawPlan.sx,
                drawPlan.sy,
                drawPlan.sw,
                drawPlan.sh,
                drawPlan.dx,
                drawPlan.dy,
                drawPlan.dw,
                drawPlan.dh
            );
        }

        extracting = true;
        progressStatus = 'Preparing OCR...';
        progressValue = 0;
        resultText = '';
        try {
            const sourceCanvas = ocrBoost ? boostOcrCanvas(canvas) : canvas;
            const text = await recognizeEnglishText(sourceCanvas, (info) => {
                progressStatus = info.status;
                progressValue = info.progress;
            });
            resultText = stripSingleNewlines(String(text || ''));
        } catch (error) {
            console.error(error);
            resultText = '';
            progressStatus = 'OCR failed. Check console for details.';
        } finally {
            extracting = false;
            progressValue = 1;
        }
    }

    function boostOcrCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, source.width * 2);
        canvas.height = Math.max(1, source.height * 2);
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return source;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const gray = (data[i] * 0.299) + (data[i + 1] * 0.587) + (data[i + 2] * 0.114);
            const highContrast = gray > 140 ? 255 : 0;
            data[i] = highContrast;
            data[i + 1] = highContrast;
            data[i + 2] = highContrast;
            data[i + 3] = 255;
        }
        ctx.putImageData(imageData, 0, 0);
        return canvas;
    }

    function applyText(mode: OcrApplyMode) {
        const text = String(resultText || '').trim();
        if (!text) return;
        dispatch('apply', { mode, text });
    }

    function stripSingleNewlines(text: string): string {
        const normalized = String(text || '').replace(/\r\n?/g, '\n');
        let output = '';
        for (let i = 0; i < normalized.length; i += 1) {
            const ch = normalized[i];
            if (ch !== '\n') {
                output += ch;
                continue;
            }
            const prev = i > 0 ? normalized[i - 1] : '';
            const next = i + 1 < normalized.length ? normalized[i + 1] : '';
            const isSingleNewline = prev !== '\n' && next !== '\n';
            if (!isSingleNewline) {
                output += '\n';
                continue;
            }
            if (!output.endsWith(' ') && next !== ' ') {
                output += ' ';
            }
        }
        return output
            .replace(/[ \t]+\n/g, '\n')
            .replace(/\n[ \t]+/g, '\n')
            .replace(/[ \t]{2,}/g, ' ')
            .trim();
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

    function createId() {
        return `ocr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
    }

    function readFileAsDataUrl(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => reject(reader.error || new Error('Failed to read file.'));
            reader.readAsDataURL(file);
        });
    }

    function getImageDimensions(src: string): Promise<{ width: number; height: number }> {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => {
                resolve({
                    width: Number(image.naturalWidth || image.width || 0),
                    height: Number(image.naturalHeight || image.height || 0)
                });
            };
            image.onerror = () => reject(new Error('Failed to load image.'));
            image.src = src;
        });
    }

    async function createThumbnail(src: string, width: number, height: number): Promise<string> {
        const maxEdge = 320;
        const safeWidth = Math.max(1, width);
        const safeHeight = Math.max(1, height);
        const scale = Math.min(maxEdge / safeWidth, maxEdge / safeHeight, 1);
        const thumbWidth = Math.max(1, Math.round(safeWidth * scale));
        const thumbHeight = Math.max(1, Math.round(safeHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = thumbWidth;
        canvas.height = thumbHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return src;
        const image = await loadImage(src);
        ctx.drawImage(image, 0, 0, thumbWidth, thumbHeight);
        return canvas.toDataURL('image/jpeg', 0.84);
    }

    function loadImage(src: string): Promise<HTMLImageElement> {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Failed to load image.'));
            image.src = src;
        });
    }
</script>

<style>
    .ocr-cut-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.52);
        z-index: 122;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 14px;
    }

    .ocr-cut-modal {
        width: min(1500px, 98vw);
        height: min(900px, 92vh);
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        display: grid;
        grid-template-columns: 320px minmax(0, 1fr);
        overflow: hidden;
        box-shadow: 0 16px 30px rgba(0, 0, 0, 0.35);
    }

    .ocr-cut-sidebar {
        border-right: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.35));
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
    }

    .ocr-cut-sidebar-buttons {
        display: grid;
        grid-template-columns: 1fr;
        gap: 6px;
    }

    .ocr-cut-btn-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
    }

    .ocr-cut-sidebar-body {
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 4px;
    }

    .ocr-cut-result-title {
        text-align: left;
        font-size: 12px;
        opacity: 0.85;
    }

    .ocr-cut-progress {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .ocr-cut-progress__label {
        font-size: 12px;
        opacity: 0.86;
    }

    .ocr-cut-progress__bar-wrap {
        height: 8px;
        border-radius: 999px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        overflow: hidden;
    }

    .ocr-cut-progress__bar {
        height: 100%;
        background: var(--mdc-theme-primary, #5a67d8);
    }

    .ocr-cut-result-wrap {
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1 1 auto;
    }

    .ocr-cut-result-input {
        width: 100%;
        min-height: 260px;
        flex: 1 1 auto;
        resize: vertical;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 6px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 96%, #000 4%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 8px;
        box-sizing: border-box;
    }

    .ocr-cut-result-actions {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
    }

    .ocr-cut-main {
        min-width: 0;
        min-height: 0;
        padding: 10px;
    }

    .ocr-cut-grid-dropzone {
        width: 100%;
        height: 100%;
        min-height: 380px;
        border: 1px dashed var(--bs-border-color, rgba(127, 127, 127, 0.65));
        border-radius: 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 96%, var(--mdc-theme-primary, #666) 4%);
        overflow: auto;
        padding: 10px;
    }

    .ocr-cut-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 10px;
    }

    .ocr-cut-thumb {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
        color: inherit;
        cursor: pointer;
        width: 100%;
        text-align: left;
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .ocr-cut-thumb:hover {
        border-color: var(--mdc-theme-primary, rgba(127, 127, 127, 0.8));
    }

    .ocr-cut-thumb-image-wrap {
        width: 100%;
        aspect-ratio: 4 / 3;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 85%, #000 15%);
        border-radius: 6px;
    }

    .ocr-cut-thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
    }

    .ocr-cut-thumb-footer {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 6px;
        align-items: center;
    }

    .ocr-cut-thumb-name {
        font-size: 11px;
        line-height: 1.25;
        word-break: break-word;
        max-height: 2.6em;
        overflow: hidden;
        text-align: left;
    }

    .ocr-cut-thumb-delete {
        width: 18px;
        height: 18px;
        border-radius: 4px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        background: #b91c1c;
        border: 1px solid rgba(0, 0, 0, 0.35);
        font-size: 12px;
        line-height: 1;
        cursor: pointer;
        user-select: none;
    }

    .ocr-cut-thumb-delete:hover {
        filter: brightness(1.08);
    }

    .ocr-cut-editor-wrap {
        width: 100%;
        height: 100%;
        min-height: 420px;
    }

    .ocr-cut-stage {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 420px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        overflow: hidden;
        background:
            linear-gradient(45deg, rgba(127, 127, 127, 0.14) 25%, transparent 25%) -8px 0/16px 16px,
            linear-gradient(-45deg, rgba(127, 127, 127, 0.14) 25%, transparent 25%) -8px 0/16px 16px,
            linear-gradient(45deg, transparent 75%, rgba(127, 127, 127, 0.14) 75%) -8px 0/16px 16px,
            linear-gradient(-45deg, transparent 75%, rgba(127, 127, 127, 0.14) 75%) -8px 0/16px 16px,
            color-mix(in srgb, var(--mdc-theme-surface, #fff) 94%, #000 6%);
        touch-action: none;
        user-select: none;
        cursor: grab;
    }

    .ocr-cut-stage:active {
        cursor: grabbing;
    }

    .ocr-cut-stage-image {
        position: absolute;
        user-select: none;
        pointer-events: none;
    }

    .ocr-cut-crop-box {
        position: absolute;
        border: 2px solid #3fa2ff;
        background: rgba(63, 162, 255, 0.18);
        box-sizing: border-box;
        cursor: move;
    }

    .ocr-cut-crop-box-handle {
        position: absolute;
        right: -6px;
        bottom: -6px;
        width: 12px;
        height: 12px;
        border-radius: 2px;
        border: 1px solid #111;
        background: #fff;
        cursor: nwse-resize;
    }

    .ocr-cut-empty-state {
        width: 100%;
        height: 100%;
        min-height: 260px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font-size: 14px;
        text-align: center;
        opacity: 0.86;
    }

    @media (max-width: 1200px) {
        .ocr-cut-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    @media (max-width: 980px) {
        .ocr-cut-modal {
            grid-template-columns: 220px minmax(0, 1fr);
        }

        .ocr-cut-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    @media (max-width: 760px) {
        .ocr-cut-modal {
            display: flex;
            flex-direction: column;
            height: min(900px, 95vh);
        }

        .ocr-cut-sidebar {
            border-right: 0;
            border-bottom: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.35));
            max-height: 42vh;
            overflow: auto;
        }

        .ocr-cut-main {
            min-height: 0;
            flex: 1 1 auto;
        }

        .ocr-cut-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .ocr-cut-stage {
            min-height: 320px;
        }
    }
</style>

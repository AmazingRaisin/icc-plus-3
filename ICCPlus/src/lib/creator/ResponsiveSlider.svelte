<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
    class="drag-divider"
    class:dragging
    onpointerdown={startDrag}
    style="left: {sliderLeft}px;"
>
    <div class="drag-handle">
        <div class="drag-dots">
            <span></span><span></span><span></span>
        </div>
    </div>
    <span class="drag-label">{displayWidth}px</span>
</div>

<script lang="ts">
    let { currentWidth = $bindable(1920), maxWidth = 1920, minWidth = 336 }: { currentWidth: number; maxWidth?: number; minWidth?: number } = $props();

    let startX = 0;
    let startWidth = 0;

    // The slider sits at the right edge of the content area.
    // Content is left-aligned (after 220px sidebar), so slider position = viewport width - 220px sidebar - content width
    let dragging = $state(false);
    let sidebarWidth = 220;
    const sliderThickness = 16;
    let sliderLeft = $derived(sidebarWidth + currentWidth - sliderThickness);
    let displayWidth = $derived(Math.max(Math.round(currentWidth - sliderThickness), 0));

    function startDrag(e: PointerEvent) {
        e.preventDefault();
        startX = e.clientX;
        startWidth = currentWidth;
        dragging = true;
        const target = e.currentTarget as HTMLElement;
        target.setPointerCapture(e.pointerId);
        target.addEventListener('pointermove', onDrag);
        target.addEventListener('pointerup', stopDrag);
    }

    function onDrag(e: PointerEvent) {
        // Moving mouse LEFT (negative dx) = shrink content
        // Moving mouse RIGHT (positive dx) = grow content
        const dx = e.clientX - startX;
        // Slider compresses from the right side only
        const newWidth = Math.max(minWidth, Math.min(maxWidth, startWidth + dx));
        currentWidth = Math.round(newWidth);
    }

    function stopDrag(e: PointerEvent) {
        dragging = false;
        const target = e.currentTarget as HTMLElement;
        target.releasePointerCapture(e.pointerId);
        target.removeEventListener('pointermove', onDrag);
        target.removeEventListener('pointerup', stopDrag);
    }
</script>

<style>
    .drag-divider {
        position: fixed;
        top: 0;
        width: 16px;
        height: 100vh;
        cursor: col-resize;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: var(--mdc-theme-surface, #fff);
        border-left: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        border-right: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        user-select: none;
        touch-action: none;
        z-index: 100;
    }
    .drag-divider:hover {
        background: var(--app-input-bg, #f0f0f0);
    }
    .drag-divider:active,
    .drag-divider.dragging {
        background: var(--mdc-theme-surface, #e0e0e0);
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .drag-handle {
        width: 6px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .drag-dots {
        display: flex;
        flex-direction: column;
        gap: 3px;
    }
    .drag-dots span {
        display: block;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--mdc-theme-text-hint-on-background, #aaa);
    }
    .drag-label {
        font-size: 9px;
        color: var(--mdc-theme-text-secondary-on-background, #888);
        writing-mode: vertical-lr;
        text-orientation: mixed;
        margin-top: 8px;
    }
</style>

{#snippet spriteNode(sprite, i, targetLayer)}
    {@const spriteHidden = getOptionBool(sprite.hidden, false)}
    {@const widthHidden = isHiddenByScreenWidth(sprite)}
    {@const editTempHidden = isEditMode && !!editHiddenSpriteIds[sprite.id]}
    {#if ((!spriteHidden && !widthHidden) || isEditMode)}
        <div
            class="global-sprite-item"
            role="presentation"
            class:selected={isEditMode && selectedSpriteId === sprite.id}
            class:temp-hidden={editTempHidden}
            style={getSpriteStyle(sprite, i, targetLayer)}
            onpointerdown={(e) => { if (editTempHidden) { e.stopPropagation(); return; } startDrag(e, sprite.id); }}
            oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
        >
            {#if !editTempHidden && sprite.image}
                <img
                    use:stableImageSrc={sprite.image}
                    onstableimagesrcready={(e) => handleSpriteImageReady(sprite.id, e)}
                    alt=""
                    draggable="false"
                    loading="lazy"
                    class="global-sprite-image"
                    style={getSpriteImageStyle(sprite)}
                />
            {:else if !editTempHidden && isEditMode}
                <button type="button" class="global-sprite-placeholder" onclick={(e) => openImagePicker(e, sprite.id)}>
                    Empty Sprite
                </button>
            {/if}

            {#if isEditMode}
                <div class="sprite-controls" role="presentation" onpointerdown={(e) => e.stopPropagation()} oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                    {#if !editTempHidden}
                        <button type="button" class="sprite-btn sprite-btn-z" aria-label="Move sprite back" onclick={() => moveBackward(sprite.id)}>
                            <span>&lt;</span>
                        </button>
                        <button type="button" class="sprite-btn sprite-btn-z" aria-label="Move sprite forward" onclick={() => moveForward(sprite.id)}>
                            <span>&gt;</span>
                        </button>
                        <button type="button" class="sprite-btn sprite-btn-settings" aria-label="Sprite settings" onclick={(e) => openSpriteSettingsFromButton(e, sprite.id)}>
                            <span class="mdi mdi-cog"></span>
                        </button>
                        <button type="button" class="sprite-btn sprite-btn-clone" aria-label="Clone sprite" onclick={() => cloneSprite(sprite.id)}>
                            <span class="mdi mdi-content-copy"></span>
                        </button>
                        <button type="button" class="sprite-btn sprite-btn-hide" aria-label="Temporarily hide sprite" onclick={() => setEditHiddenSprite(sprite.id, true)}>
                            <span class="mdi mdi-eye-off"></span>
                        </button>
                        <button type="button" class="sprite-btn sprite-btn-delete" aria-label="Delete sprite" onclick={() => removeSprite(sprite.id)}>
                            <span class="mdi mdi-close"></span>
                        </button>
                    {:else}
                        <button type="button" class="sprite-btn sprite-btn-unhide" aria-label="Unhide sprite" onclick={() => setEditHiddenSprite(sprite.id, false)}>
                            <span class="mdi mdi-eye"></span>
                        </button>
                    {/if}
                </div>
                {#if !editTempHidden}
                    <div class="sprite-resize-handle" onpointerdown={(e) => { e.stopPropagation(); startResize(e, sprite.id); }}></div>
                {/if}
            {/if}
        </div>
    {/if}
{/snippet}

<div
    class="global-sprite-layer"
    class:is-edit={isEditMode}
    class:is-hidden={isHiddenMode}
    style={`z-index: ${zIndex}; pointer-events: ${isEditMode ? 'auto' : 'none'};`}
    onpointerdown={handleLayerPointerDown}
>
    {#if !isHiddenMode}
        {#if useSplitMobileSpriteLayers}
            <div class="global-sprite-sub-layer global-sprite-sub-layer-top" style={getMobileTopLayerStyle()}>
                {#each sprites as sprite, i (sprite.id)}
                    {#if getSpriteRenderLayer(sprite, i) === 'top'}
                        {@render spriteNode(sprite, i, 'top')}
                    {/if}
                {/each}
            </div>
            <div class="global-sprite-sub-layer global-sprite-sub-layer-bottom" style={getMobileBottomLayerStyle()}>
                {#each sprites as sprite, i (sprite.id)}
                    {#if getSpriteRenderLayer(sprite, i) === 'bottom'}
                        {@render spriteNode(sprite, i, 'bottom')}
                    {/if}
                {/each}
            </div>
        {:else}
            {#each sprites as sprite, i (sprite.id)}
                {@render spriteNode(sprite, i, 'single')}
            {/each}
        {/if}
    {/if}
</div>

<svelte:window bind:innerWidth={windowInnerWidth} bind:innerHeight={windowInnerHeight} />

{#if isEditMode && settingsSprite}
    <div use:portalToBody class="global-sprite-settings-backdrop" onpointerdown={closeSpriteSettings}></div>
    <div
        use:portalToBody
        class="global-sprite-settings-panel"
        bind:this={settingsPanel}
        role="dialog"
        tabindex="-1"
        style={`left: ${settingsX}px; top: ${settingsY}px;`}
        onpointerdown={(e) => e.stopPropagation()}
        oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
    >
        <div class="settings-title">
            Sprite Settings
            <button type="button" class="settings-close" onclick={closeSpriteSettings} aria-label="Close sprite settings">
                <span class="mdi mdi-close"></span>
            </button>
        </div>

        <button type="button" class="sprite-upload-btn" onclick={(e) => openImagePicker(e, settingsSpriteId)}>
            <span class="mdi mdi-image"></span>
            Upload / Change Image
        </button>

        <div class="settings-grid">
            <VarField
                type="select"
                label="Scale By"
                options={spriteScaleByOptions}
                bind:value={() => getSpriteScaleBy(settingsSprite), (v) => settingsSprite.scaleBy = String(v) as any}
                bind:expression={() => getSpriteExpr(settingsSprite, 'scaleBy'), (v) => setSpriteExpr(settingsSprite, 'scaleBy', v)}
            />
            <VarField
                type="number"
                label="Z-Index"
                bind:value={() => getOptionNumber(settingsSprite.zIndex, 0), (v) => settingsSprite.zIndex = Number(v) || 0}
                bind:expression={() => getSpriteExpr(settingsSprite, 'zIndex'), (v) => setSpriteExpr(settingsSprite, 'zIndex', v)}
            />
            <VarField
                type="number"
                label="Hide When PX <"
                bind:value={() => getOptionNumber((settingsSprite as any).hideWhenPxLess, -1), (v) => (settingsSprite as any).hideWhenPxLess = Number(v)}
                bind:expression={() => getSpriteExpr(settingsSprite, 'hideWhenPxLess'), (v) => setSpriteExpr(settingsSprite, 'hideWhenPxLess', v)}
            />
            <VarField
                type="number"
                label="Hide When PX >"
                bind:value={() => getOptionNumber((settingsSprite as any).hideWhenPxGreater, -1), (v) => (settingsSprite as any).hideWhenPxGreater = Number(v)}
                bind:expression={() => getSpriteExpr(settingsSprite, 'hideWhenPxGreater'), (v) => setSpriteExpr(settingsSprite, 'hideWhenPxGreater', v)}
            />
            <VarField
                type="number"
                label="X (%)"
                bind:value={() => getOptionNumber(settingsSprite.x, 0), (v) => settingsSprite.x = Number(v) || 0}
                bind:expression={() => getSpriteExpr(settingsSprite, 'x'), (v) => setSpriteExpr(settingsSprite, 'x', v)}
            />
            <VarField
                type="number"
                label="Y (%)"
                bind:value={() => getOptionNumber(settingsSprite.y, 0), (v) => settingsSprite.y = Number(v) || 0}
                bind:expression={() => getSpriteExpr(settingsSprite, 'y'), (v) => setSpriteExpr(settingsSprite, 'y', v)}
            />
            <VarField
                type="number"
                label="Width (%)"
                bind:value={() => getOptionNumber(settingsSprite.width, 10), (v) => settingsSprite.width = Number(v) || 0}
                bind:expression={() => getSpriteExpr(settingsSprite, 'width'), (v) => setSpriteExpr(settingsSprite, 'width', v)}
            />
            <VarField
                type="number"
                label="Height (%)"
                bind:value={() => getOptionNumber(settingsSprite.height, 10), (v) => settingsSprite.height = Number(v) || 0}
                bind:expression={() => getSpriteExpr(settingsSprite, 'height'), (v) => setSpriteExpr(settingsSprite, 'height', v)}
            />
        </div>

        <div class="settings-grid settings-grid-bools">
            <VarField
                type="checkbox"
                label="Ignore Interactions"
                bind:value={() => getOptionBool(settingsSprite.ignoreInteractions, false), (v) => settingsSprite.ignoreInteractions = !!v}
                bind:expression={() => getSpriteExpr(settingsSprite, 'ignoreInteractions'), (v) => setSpriteExpr(settingsSprite, 'ignoreInteractions', v)}
            />
            <VarField
                type="checkbox"
                label="Hidden"
                bind:value={() => getOptionBool(settingsSprite.hidden, false), (v) => settingsSprite.hidden = !!v}
                bind:expression={() => getSpriteExpr(settingsSprite, 'hidden'), (v) => setSpriteExpr(settingsSprite, 'hidden', v)}
            />
        </div>

    </div>
{/if}

<script lang="ts">
    import { stableImageSrc } from '$lib/common/stableImage';
    import type { GlobalSprite } from '$lib/store/types';
    import { imgDialog, getImageSamplingNearestForField } from '$lib/store/store.svelte';
    import VarField from '$lib/store/VarField.svelte';

    type SpriteMode = 'view' | 'edit' | 'hide';
    type StableImageReadyDetail = { src: string; width: number; height: number };
    type MobileSpriteRenderLayer = 'top' | 'bottom';
    type MobileAnchorLayerTarget = 'single' | MobileSpriteRenderLayer;

    let {
        sprites = $bindable([]),
        mode = 'view',
        zIndex = 105,
        boundsLeft = 0,
        boundsTop = 0,
        boundsWidth = 0,
        boundsHeight = 0,
        boundsScale = 1,
    }: {
        sprites: GlobalSprite[];
        mode?: SpriteMode;
        zIndex?: number;
        boundsLeft?: number;
        boundsTop?: number;
        boundsWidth?: number;
        boundsHeight?: number;
        boundsScale?: number;
    } = $props();

    let selectedSpriteId = $state('');
    let settingsSpriteId = $state('');
    let settingsX = $state(16);
    let settingsY = $state(16);
    let settingsPanel = $state<HTMLDivElement | undefined>();

    let dragSpriteId = $state('');
    let resizeSpriteId = $state('');
    let startX = 0;
    let startY = 0;
    let startLeftPx = 0;
    let startTopPx = 0;
    let startWidthPx = 0;
    let startAnchorPxX = 0;
    let startAnchorPxY = 0;
    let windowInnerWidth = $state(0);
    let windowInnerHeight = $state(0);
    let mobileStageWidth = $state(0);
    let mobileStageHeight = $state(0);
    let useMobileStableStage = $state(false);

    let isEditMode = $derived(mode === 'edit');
    let isHiddenMode = $derived(mode === 'hide');
    let useSplitMobileSpriteLayers = $derived(useMobileStableStage && !isEditMode);
    let settingsSprite = $derived.by(() => sprites.find((sprite) => sprite.id === settingsSpriteId) ?? null);
    let editHiddenSpriteIds = $state<Record<string, boolean>>({});
    let spriteMobileRenderLayerById = $state<Record<string, MobileSpriteRenderLayer>>({});

    const spriteScaleByOptions = [
        { value: 'top-left', label: 'Top Left' },
        { value: 'top-center', label: 'Top Center' },
        { value: 'top-right', label: 'Top Right' },
        { value: 'middle-left', label: 'Middle Left' },
        { value: 'center', label: 'Center' },
        { value: 'middle-right', label: 'Middle Right' },
        { value: 'bottom-left', label: 'Bottom Left' },
        { value: 'bottom-center', label: 'Bottom Center' },
        { value: 'bottom-right', label: 'Bottom Right' },
    ];
    let spriteAspectRatios = $state<Record<string, number>>({});
    const spriteImageRefs = new Map<string, string>();
    const MOBILE_LAYER_SWITCH_TO_TOP = 0.45;
    const MOBILE_LAYER_SWITCH_TO_BOTTOM = 0.55;

    $effect(() => {
        if (!isEditMode) {
            selectedSpriteId = '';
            settingsSpriteId = '';
            dragSpriteId = '';
            resizeSpriteId = '';
            editHiddenSpriteIds = {};
        }
    });

    $effect(() => {
        if (!isEditMode) return;
        const next: Record<string, boolean> = {};
        for (const sprite of sprites) {
            if (editHiddenSpriteIds[sprite.id]) next[sprite.id] = true;
        }
        if (Object.keys(next).length !== Object.keys(editHiddenSpriteIds).length) {
            editHiddenSpriteIds = next;
        }
    });

    $effect(() => {
        if (!useSplitMobileSpriteLayers) {
            if (Object.keys(spriteMobileRenderLayerById).length > 0) {
                spriteMobileRenderLayerById = {};
            }
            return;
        }

        const prev = spriteMobileRenderLayerById;
        const next: Record<string, MobileSpriteRenderLayer> = {};

        for (let i = 0; i < sprites.length; i++) {
            const sprite = sprites[i];
            const yNorm = getSpriteAnchorNormY(sprite, i);
            const previousLayer = prev[sprite.id];
            let layer: MobileSpriteRenderLayer;

            if (previousLayer === 'bottom') {
                layer = yNorm <= MOBILE_LAYER_SWITCH_TO_TOP ? 'top' : 'bottom';
            } else if (previousLayer === 'top') {
                layer = yNorm >= MOBILE_LAYER_SWITCH_TO_BOTTOM ? 'bottom' : 'top';
            } else {
                layer = yNorm >= 0.5 ? 'bottom' : 'top';
            }

            next[sprite.id] = layer;
        }

        if (!spriteLayerMapsEqual(prev, next)) {
            spriteMobileRenderLayerById = next;
        }
    });

    $effect(() => {
        if (typeof window === 'undefined') return;

        const updateMobileStage = () => {
            const hasCoarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
            const hasTouchPoints = typeof navigator !== 'undefined' && Number(navigator.maxTouchPoints || 0) > 0;
            const shouldUseMobileStage = hasCoarsePointer || hasTouchPoints;
            const viewport = window.visualViewport;
            const viewportOffsetTop = shouldUseMobileStage && viewport
                ? Math.max(viewport.offsetTop || 0, 0)
                : 0;
            const viewportOffsetLeft = shouldUseMobileStage && viewport
                ? Math.max(viewport.offsetLeft || 0, 0)
                : 0;
            const nextWidth = shouldUseMobileStage && viewport
                ? Math.max((viewport.width || document.documentElement?.clientWidth || window.innerWidth || windowInnerWidth || 0) + viewportOffsetLeft, 1)
                : Math.max(document.documentElement?.clientWidth || window.innerWidth || windowInnerWidth || 0, 1);
            const nextHeight = shouldUseMobileStage && viewport
                // Use visual bottom so URL-bar animation updates sprite stage continuously.
                ? Math.max((viewport.height || document.documentElement?.clientHeight || window.innerHeight || windowInnerHeight || 0) + viewportOffsetTop, 1)
                : Math.max(document.documentElement?.clientHeight || window.innerHeight || windowInnerHeight || 0, 1);
            useMobileStableStage = shouldUseMobileStage;
            mobileStageWidth = nextWidth;
            mobileStageHeight = nextHeight;
        };

        updateMobileStage();
        const vv = window.visualViewport;
        vv?.addEventListener('resize', updateMobileStage);
        vv?.addEventListener('scroll', updateMobileStage);
        window.addEventListener('resize', updateMobileStage);
        window.addEventListener('orientationchange', updateMobileStage);

        return () => {
            vv?.removeEventListener('resize', updateMobileStage);
            vv?.removeEventListener('scroll', updateMobileStage);
            window.removeEventListener('resize', updateMobileStage);
            window.removeEventListener('orientationchange', updateMobileStage);
        };
    });

    $effect(() => {
        if (!isEditMode || !settingsSprite || !settingsPanel) return;
        const panelRect = settingsPanel.getBoundingClientRect();
        const pad = 10;
        const viewportWidth = Math.max(window.innerWidth || document.documentElement.clientWidth || 0, 1);
        const viewportHeight = Math.max(window.innerHeight || document.documentElement.clientHeight || 0, 1);
        const maxX = Math.max(pad, viewportWidth - panelRect.width - pad);
        const maxY = Math.max(pad, viewportHeight - panelRect.height - pad);
        const nextX = Math.min(Math.max(pad, settingsX), maxX);
        const nextY = Math.min(Math.max(pad, settingsY), maxY);
        if (nextX !== settingsX) settingsX = nextX;
        if (nextY !== settingsY) settingsY = nextY;
    });

    $effect(() => {
        if (typeof window === 'undefined') return;
        const nextRatios: Record<string, number> = {};
        for (const sprite of sprites) {
            if (!sprite?.id) continue;
            const fallbackW = Math.max(getOptionNumber(sprite.width, 12), 0.5);
            const fallbackH = Math.max(getOptionNumber(sprite.height, 12), 0.5);
            const fallbackRatio = fallbackH > 0 ? (fallbackW / fallbackH) : 1;
            const src = sprite.image || '';
            const currentKnown = spriteAspectRatios[sprite.id];
            const prevSrc = spriteImageRefs.get(sprite.id);

            if (!src) {
                nextRatios[sprite.id] = Number.isFinite(currentKnown) && currentKnown > 0 ? currentKnown : fallbackRatio;
                spriteImageRefs.set(sprite.id, '');
                continue;
            }

            if (prevSrc === src && Number.isFinite(currentKnown) && currentKnown > 0) {
                nextRatios[sprite.id] = currentKnown;
                continue;
            }

            nextRatios[sprite.id] = Number.isFinite(currentKnown) && currentKnown > 0 ? currentKnown : fallbackRatio;
            spriteImageRefs.set(sprite.id, src);
            const img = new Image();
            img.onload = () => {
                if (spriteImageRefs.get(sprite.id) !== src) return;
                const ratio = Math.max((img.naturalWidth || 1) / Math.max(img.naturalHeight || 1, 1), 0.01);
                const existing = spriteAspectRatios[sprite.id];
                if (existing === ratio) return;
                spriteAspectRatios = { ...spriteAspectRatios, [sprite.id]: ratio };
            };
            img.onerror = () => {
                if (spriteImageRefs.get(sprite.id) !== src) return;
                const fallback = fallbackRatio;
                const existing = spriteAspectRatios[sprite.id];
                if (existing === fallback) return;
                spriteAspectRatios = { ...spriteAspectRatios, [sprite.id]: fallback };
            };
            img.src = src;
        }

        // prune removed sprites
        let changed = false;
        for (const key of Object.keys(spriteAspectRatios)) {
            if (!(key in nextRatios)) {
                changed = true;
                delete spriteAspectRatios[key];
                spriteImageRefs.delete(key);
            }
        }
        if (changed) {
            spriteAspectRatios = { ...spriteAspectRatios };
        }
    });

    function getOptionNumber(value: any, fallback = 0): number {
        const n = Number(value);
        return Number.isFinite(n) ? n : fallback;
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

    function getOptionBool(value: any, fallback = false): boolean {
        if (typeof value === 'boolean') return value;
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') {
            const normalized = value.trim().toLowerCase();
            if (!normalized) return fallback;
            if (normalized === '0' || normalized === 'false' || normalized === 'off' || normalized === 'no' || normalized === 'null' || normalized === 'undefined') {
                return false;
            }
            return true;
        }
        return fallback;
    }

    function spriteLayerMapsEqual(a: Record<string, MobileSpriteRenderLayer>, b: Record<string, MobileSpriteRenderLayer>): boolean {
        const aKeys = Object.keys(a);
        const bKeys = Object.keys(b);
        if (aKeys.length !== bKeys.length) return false;
        for (let i = 0; i < aKeys.length; i++) {
            const key = aKeys[i];
            if (a[key] !== b[key]) return false;
        }
        return true;
    }

    function clamp(value: number, min: number, max: number) {
        return Math.min(Math.max(value, min), max);
    }

    function round2(value: number) {
        return Math.round(value * 100) / 100;
    }

    function getBoundsScale() {
        const scale = Number(boundsScale);
        return Number.isFinite(scale) && scale > 0 ? scale : 1;
    }

    function getSplitMobileLayerHeight(): number {
        const bounds = getBoundsPx();
        const scale = getBoundsScale();
        return Math.max(bounds.heightPx * scale, 1);
    }

    function getMobileTopLayerStyle(): string {
        return `top: 0; height: ${getSplitMobileLayerHeight()}px;`;
    }

    function getMobileBottomLayerStyle(): string {
        return `bottom: 0; height: ${getSplitMobileLayerHeight()}px;`;
    }

    function getBoundsPx() {
        const defaultViewportWidth = Math.max(windowInnerWidth || 0, 1);
        const defaultViewportHeight = Math.max(windowInnerHeight || 0, 1);
        const viewportWidth = useMobileStableStage
            ? Math.max(mobileStageWidth || defaultViewportWidth, 1)
            : defaultViewportWidth;
        const viewportHeight = useMobileStableStage
            ? Math.max(mobileStageHeight || defaultViewportHeight, 1)
            : defaultViewportHeight;
        const hasCustomBounds = Number.isFinite(boundsWidth) && Number.isFinite(boundsHeight) && boundsWidth > 0 && boundsHeight > 0;
        const leftPx = hasCustomBounds ? Number(boundsLeft) || 0 : 0;
        const topPx = hasCustomBounds ? Number(boundsTop) || 0 : 0;
        const widthPx = hasCustomBounds ? Math.max(Number(boundsWidth) || 0, 1) : viewportWidth;
        const heightPx = hasCustomBounds ? Math.max(Number(boundsHeight) || 0, 1) : viewportHeight;
        return { leftPx, topPx, widthPx, heightPx };
    }

    function findSpriteById(id: string): GlobalSprite | undefined {
        return sprites.find((sprite) => sprite.id === id);
    }

    function toPx(valuePercent: number, sizePx: number) {
        return (valuePercent / 100) * sizePx;
    }

    function toPercent(valuePx: number, sizePx: number) {
        if (!Number.isFinite(sizePx) || sizePx <= 0) return 0;
        return (valuePx / sizePx) * 100;
    }

    function getSpriteAspectRatio(sprite: GlobalSprite): number {
        const known = spriteAspectRatios[sprite.id];
        if (Number.isFinite(known) && known > 0) return known;
        const fallbackW = Math.max(getOptionNumber(sprite.width, 12), 0.5);
        const fallbackH = Math.max(getOptionNumber(sprite.height, 12), 0.5);
        return fallbackH > 0 ? (fallbackW / fallbackH) : 1;
    }

    function getSpriteScaleBy(sprite: GlobalSprite): string {
        const raw = (sprite as any).scaleBy;
        return raw ? String(raw) : 'top-left';
    }

    function getAnchorFactors(scaleBy: string): { ax: number; ay: number } {
        switch (scaleBy) {
            case 'top-center': return { ax: 0.5, ay: 0 };
            case 'top-right': return { ax: 1, ay: 0 };
            case 'middle-left': return { ax: 0, ay: 0.5 };
            case 'center': return { ax: 0.5, ay: 0.5 };
            case 'middle-right': return { ax: 1, ay: 0.5 };
            case 'bottom-left': return { ax: 0, ay: 1 };
            case 'bottom-center': return { ax: 0.5, ay: 1 };
            case 'bottom-right': return { ax: 1, ay: 1 };
            default: return { ax: 0, ay: 0 };
        }
    }

    function isHiddenByScreenWidth(sprite: GlobalSprite): boolean {
        const hideWhenPxLess = getOptionNumber((sprite as any).hideWhenPxLess, -1);
        const hideWhenPxGreater = getOptionNumber((sprite as any).hideWhenPxGreater, -1);
        const bounds = getBoundsPx();
        // Compare against a snapped integer width so adjacent thresholds
        // (e.g. "< 666" and "> 665") don't create a fractional-width dead zone.
        const widthPx = Math.max(0, Math.floor((Number(bounds.widthPx) || 0) + 0.000001));
        if (Number.isFinite(hideWhenPxLess) && hideWhenPxLess >= 0 && widthPx < hideWhenPxLess) return true;
        if (Number.isFinite(hideWhenPxGreater) && hideWhenPxGreater >= 0 && widthPx > hideWhenPxGreater) return true;

        // Legacy fallback for projects created before the split thresholds.
        const legacyShowOnWidth = getOptionNumber((sprite as any).showOnScreenWidth, -1);
        if (Number.isFinite(legacyShowOnWidth) && legacyShowOnWidth > 0 && hideWhenPxLess < 0 && hideWhenPxGreater < 0) {
            return widthPx > legacyShowOnWidth;
        }
        return false;
    }

    function getSpriteMetrics(sprite: GlobalSprite, index: number) {
        const bounds = getBoundsPx();
        const scale = getBoundsScale();
        const displayedBoundsWidth = bounds.widthPx * scale;
        const displayedBoundsHeight = bounds.heightPx * scale;
        const xPercent = clamp(getOptionNumber(sprite.x, 0), 0, 100);
        const yPercent = clamp(getOptionNumber(sprite.y, 0), 0, 100);
        const widthPercent = Math.max(getOptionNumber(sprite.width, 12), 0.5);
        const aspectRatio = Math.max(getSpriteAspectRatio(sprite), 0.01);
        const logicalWidthPx = Math.max(4, toPx(widthPercent, bounds.widthPx));
        const logicalHeightPx = Math.max(4, logicalWidthPx / aspectRatio);
        const sizeScale = scale * scale;
        const widthPx = logicalWidthPx * sizeScale;
        const heightPx = logicalHeightPx * sizeScale;
        const rawAnchorX = bounds.leftPx + (toPx(xPercent, bounds.widthPx) * scale);
        const rawAnchorY = bounds.topPx + (toPx(yPercent, bounds.heightPx) * scale);
        const scaleBy = getSpriteScaleBy(sprite);
        const anchor = getAnchorFactors(scaleBy);
        const minAnchorX = bounds.leftPx + (anchor.ax * widthPx);
        const maxAnchorX = bounds.leftPx + displayedBoundsWidth - ((1 - anchor.ax) * widthPx);
        const minAnchorY = bounds.topPx + (anchor.ay * heightPx);
        const maxAnchorY = bounds.topPx + displayedBoundsHeight - ((1 - anchor.ay) * heightPx);
        // Keep editing/desktop constrained, but let mobile view-mode follow raw %-based
        // positioning so browser URL-bar viewport-height changes don't collapse lower sprites
        // onto the same bottom clamp path.
        const shouldClampToBounds = isEditMode || !useMobileStableStage;
        const anchorX = shouldClampToBounds
            ? clamp(rawAnchorX, minAnchorX, Math.max(minAnchorX, maxAnchorX))
            : rawAnchorX;
        const anchorY = shouldClampToBounds
            ? clamp(rawAnchorY, minAnchorY, Math.max(minAnchorY, maxAnchorY))
            : rawAnchorY;
        const leftPx = anchorX - (anchor.ax * widthPx);
        const topPx = anchorY - (anchor.ay * heightPx);
        const z = getOptionNumber(sprite.zIndex, index + 1);
        const opacity = clamp(getOptionNumber(sprite.opacity, 100), 0, 100) / 100;
        return {
            bounds,
            scale,
            sizeScale,
            displayedBoundsWidth,
            displayedBoundsHeight,
            xPercent,
            yPercent,
            logicalWidthPx,
            logicalHeightPx,
            widthPx,
            heightPx,
            anchorX,
            anchorY,
            anchor,
            leftPx,
            topPx,
            z,
            opacity,
        };
    }

    function getSpriteAnchorNormY(sprite: GlobalSprite, index: number): number {
        const m = getSpriteMetrics(sprite, index);
        if (!Number.isFinite(m.displayedBoundsHeight) || m.displayedBoundsHeight <= 0) return 0;
        return clamp((m.anchorY - m.bounds.topPx) / m.displayedBoundsHeight, 0, 1);
    }

    function getSpriteRenderLayer(sprite: GlobalSprite, index: number): MobileSpriteRenderLayer {
        if (!useSplitMobileSpriteLayers) return 'top';
        const assigned = spriteMobileRenderLayerById[sprite.id];
        if (assigned === 'top' || assigned === 'bottom') return assigned;
        return getSpriteAnchorNormY(sprite, index) >= 0.5 ? 'bottom' : 'top';
    }

    function getSpriteStyle(sprite: GlobalSprite, index: number, targetLayer: MobileAnchorLayerTarget = 'single') {
        const m = getSpriteMetrics(sprite, index);
        if (!isEditMode && isHiddenByScreenWidth(sprite)) {
            return 'display: none; pointer-events: none;';
        }
        const pointerEvents = isEditMode ? 'auto' : 'none';
        if (targetLayer === 'bottom' && useSplitMobileSpriteLayers) {
            const bottomPx = m.displayedBoundsHeight - (m.topPx + m.heightPx);
            return `left: ${m.leftPx}px; bottom: ${bottomPx}px; width: ${m.widthPx}px; height: ${m.heightPx}px; z-index: ${m.z}; opacity: ${m.opacity}; pointer-events: ${pointerEvents};`;
        }
        return `left: ${m.leftPx}px; top: ${m.topPx}px; width: ${m.widthPx}px; height: ${m.heightPx}px; z-index: ${m.z}; opacity: ${m.opacity}; pointer-events: ${pointerEvents};`;
    }

    function getSpriteImageStyle(sprite: GlobalSprite) {
        if (getImageSamplingNearestForField(sprite, 'image', false)) {
            return 'image-rendering: crisp-edges; image-rendering: pixelated;';
        }
        return '';
    }

    function getSpriteExpr(sprite: GlobalSprite, field: string) {
        return sprite.varExpressions?.[field] ?? '';
    }

    function handleSpriteImageReady(spriteId: string, event: Event) {
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;
        const detail = (event as CustomEvent<StableImageReadyDetail>).detail;
        if (!detail || typeof detail.src !== 'string') return;
        const src = detail.src.trim();
        const currentSrc = String(sprite.image || '').trim();
        if (!src || src !== currentSrc) return;
        const width = Number(detail.width || 0);
        const height = Number(detail.height || 0);
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
        const ratio = Math.max(width / Math.max(height, 1), 0.01);
        const existing = spriteAspectRatios[spriteId];
        if (existing === ratio) return;
        spriteImageRefs.set(spriteId, src);
        spriteAspectRatios = { ...spriteAspectRatios, [spriteId]: ratio };
    }

    function setSpriteExpr(sprite: GlobalSprite, field: string, value: string) {
        if (!sprite.varExpressions) sprite.varExpressions = {};
        if (value) sprite.varExpressions[field] = value;
        else delete sprite.varExpressions[field];
        sprite.varExpressions = { ...sprite.varExpressions };
    }

    function setEditHiddenSprite(spriteId: string, hidden: boolean) {
        if (!isEditMode) return;
        const next = { ...editHiddenSpriteIds };
        if (hidden) next[spriteId] = true;
        else delete next[spriteId];
        editHiddenSpriteIds = next;
        if (hidden && settingsSpriteId === spriteId) settingsSpriteId = '';
    }

    function cloneSprite(spriteId: string) {
        const src = findSpriteById(spriteId);
        if (!src) return;
        const id = `spr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const cloned: GlobalSprite = {
            ...src,
            id,
            x: round2(clamp(getOptionNumber(src.x, 0) + 1, 0, 100)),
            y: round2(clamp(getOptionNumber(src.y, 0) + 1, 0, 100)),
            zIndex: getOptionNumber(src.zIndex, 0) + 1,
            varExpressions: src.varExpressions ? { ...src.varExpressions } : {},
        };
        sprites.push(cloned);
        selectedSpriteId = id;
        settingsSpriteId = '';
        setEditHiddenSprite(id, false);
    }

    function closeSpriteSettings() {
        settingsSpriteId = '';
    }

    function handleLayerPointerDown(event: PointerEvent) {
        if (!isEditMode) return;
        if (event.target === event.currentTarget) {
            closeSpriteSettings();
        }
    }

    function openSpriteSettingsFromButton(event: MouseEvent, spriteId: string) {
        event.preventDefault();
        event.stopPropagation();
        selectedSpriteId = spriteId;
        settingsSpriteId = spriteId;
        settingsX = event.clientX + 6;
        settingsY = event.clientY + 6;
    }

    function openImagePicker(event: MouseEvent, spriteId: string) {
        event.preventDefault();
        event.stopPropagation();
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;
        selectedSpriteId = spriteId;
        settingsSpriteId = spriteId;
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = sprite as any;
        imgDialog.imgProp = 'image';
    }

    function removeSprite(spriteId: string) {
        const idx = sprites.findIndex((sprite) => sprite.id === spriteId);
        if (idx < 0) return;
        sprites.splice(idx, 1);
        if (selectedSpriteId === spriteId) selectedSpriteId = '';
        if (settingsSpriteId === spriteId) settingsSpriteId = '';
        if (editHiddenSpriteIds[spriteId]) {
            const next = { ...editHiddenSpriteIds };
            delete next[spriteId];
            editHiddenSpriteIds = next;
        }
    }

    function moveForward(spriteId: string) {
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;
        sprite.zIndex = getOptionNumber(sprite.zIndex, 0) + 1;
    }

    function moveBackward(spriteId: string) {
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;
        sprite.zIndex = Math.max(0, getOptionNumber(sprite.zIndex, 0) - 1);
    }

    function startDrag(event: PointerEvent, spriteId: string) {
        if (!isEditMode || event.button !== 0) return;
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;

        selectedSpriteId = spriteId;
        dragSpriteId = spriteId;
        resizeSpriteId = '';

        const rect = getSpriteMetrics(sprite, 0);
        startX = event.clientX;
        startY = event.clientY;
        startLeftPx = rect.leftPx;
        startTopPx = rect.topPx;
        startAnchorPxX = rect.anchorX;
        startAnchorPxY = rect.anchorY;

        (event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
        window.addEventListener('pointermove', onDrag);
        window.addEventListener('pointerup', stopPointerOps);
        window.addEventListener('pointercancel', stopPointerOps);
    }

    function onDrag(event: PointerEvent) {
        if (!dragSpriteId) return;
        const sprite = findSpriteById(dragSpriteId);
        if (!sprite) return;

        const m = getSpriteMetrics(sprite, 0);
        const displayedBoundsWidth = m.displayedBoundsWidth;
        const displayedBoundsHeight = m.displayedBoundsHeight;
        const minAnchorX = m.bounds.leftPx + (m.anchor.ax * m.widthPx);
        const maxAnchorX = m.bounds.leftPx + displayedBoundsWidth - ((1 - m.anchor.ax) * m.widthPx);
        const minAnchorY = m.bounds.topPx + (m.anchor.ay * m.heightPx);
        const maxAnchorY = m.bounds.topPx + displayedBoundsHeight - ((1 - m.anchor.ay) * m.heightPx);

        const anchorX = clamp(startAnchorPxX + (event.clientX - startX), minAnchorX, Math.max(minAnchorX, maxAnchorX));
        const anchorY = clamp(startAnchorPxY + (event.clientY - startY), minAnchorY, Math.max(minAnchorY, maxAnchorY));

        sprite.x = round2(toPercent(anchorX - m.bounds.leftPx, displayedBoundsWidth));
        sprite.y = round2(toPercent(anchorY - m.bounds.topPx, displayedBoundsHeight));
    }

    function startResize(event: PointerEvent, spriteId: string) {
        if (!isEditMode || event.button !== 0) return;
        const sprite = findSpriteById(spriteId);
        if (!sprite) return;

        selectedSpriteId = spriteId;
        resizeSpriteId = spriteId;
        dragSpriteId = '';

        const rect = getSpriteMetrics(sprite, 0);
        startX = event.clientX;
        startY = event.clientY;
        startLeftPx = rect.leftPx;
        startTopPx = rect.topPx;
        startWidthPx = rect.widthPx;
        startAnchorPxX = rect.anchorX;
        startAnchorPxY = rect.anchorY;

        (event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
        window.addEventListener('pointermove', onResize);
        window.addEventListener('pointerup', stopPointerOps);
        window.addEventListener('pointercancel', stopPointerOps);
    }

    function onResize(event: PointerEvent) {
        if (!resizeSpriteId) return;
        const sprite = findSpriteById(resizeSpriteId);
        if (!sprite) return;

        const m = getSpriteMetrics(sprite, 0);
        const displayedBoundsWidth = m.displayedBoundsWidth;
        const displayedBoundsHeight = m.displayedBoundsHeight;
        const aspectRatio = Math.max(getSpriteAspectRatio(sprite), 0.01);

        const maxWidthByX = Math.max(8, (m.bounds.leftPx + displayedBoundsWidth) - startLeftPx);
        const maxHeightByY = Math.max(8 / Math.max(aspectRatio, 0.01), (m.bounds.topPx + displayedBoundsHeight) - startTopPx);
        const maxWidthByY = maxHeightByY * aspectRatio;
        const maxWidthPx = Math.max(8, Math.min(maxWidthByX, maxWidthByY));
        const minWidthPx = Math.max(10, displayedBoundsWidth * 0.02);
        const widthPx = clamp(startWidthPx + (event.clientX - startX), minWidthPx, maxWidthPx);
        const heightPx = widthPx / aspectRatio;
        const anchorX = startLeftPx + (m.anchor.ax * widthPx);
        const anchorY = startTopPx + (m.anchor.ay * heightPx);

        const logicalWidthPx = widthPx / Math.max(m.sizeScale, 0.0001);
        sprite.width = round2(toPercent(logicalWidthPx, m.bounds.widthPx));
        sprite.x = round2(toPercent(anchorX - m.bounds.leftPx, displayedBoundsWidth));
        sprite.y = round2(toPercent(anchorY - m.bounds.topPx, displayedBoundsHeight));
    }

    function stopPointerOps() {
        dragSpriteId = '';
        resizeSpriteId = '';
        window.removeEventListener('pointermove', onDrag);
        window.removeEventListener('pointermove', onResize);
        window.removeEventListener('pointerup', stopPointerOps);
        window.removeEventListener('pointercancel', stopPointerOps);
    }
</script>

<style>
    .global-sprite-layer {
        position: fixed;
        inset: 0;
    }
    .global-sprite-sub-layer {
        position: fixed;
        left: 0;
        right: 0;
        pointer-events: none;
    }
    .global-sprite-sub-layer-top {
        top: 0;
    }
    .global-sprite-sub-layer-bottom {
        bottom: 0;
    }
    .global-sprite-layer.is-hidden {
        visibility: hidden;
    }
    .global-sprite-item {
        position: absolute;
        box-sizing: border-box;
        user-select: none;
        touch-action: none;
    }
    .global-sprite-item.selected {
        outline: 1px dashed var(--mdc-theme-primary, #6200ee);
        outline-offset: 1px;
    }
    .global-sprite-item.temp-hidden {
        width: 0 !important;
        height: 0 !important;
        overflow: visible;
    }
    .global-sprite-image {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        pointer-events: none;
    }
    .global-sprite-placeholder {
        width: 100%;
        height: 100%;
        border: 1px dashed #999;
        background: rgba(0, 0, 0, 0.08);
        color: #444;
        font-size: 12px;
        cursor: pointer;
    }
    .sprite-controls {
        position: absolute;
        top: -10px;
        left: -10px;
        display: flex;
        gap: 3px;
        z-index: 2;
    }
    .sprite-btn {
        width: 22px;
        height: 22px;
        border: none;
        border-radius: 50%;
        color: #fff;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        line-height: 1;
        padding: 0;
    }
    .sprite-btn-z {
        background: #1565c0;
    }
    .sprite-btn-settings {
        background: #6d4c41;
    }
    .sprite-btn-clone {
        background: #8e24aa;
    }
    .sprite-btn-hide {
        background: #455a64;
    }
    .sprite-btn-unhide {
        background: #2e7d32;
    }
    .sprite-btn-delete {
        background: #d32f2f;
    }
    .sprite-resize-handle {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 12px;
        height: 12px;
        background: var(--mdc-theme-primary, #6200ee);
        cursor: se-resize;
        touch-action: none;
    }
    .global-sprite-settings-backdrop {
        position: fixed;
        inset: 0;
        z-index: 2147483646;
        background: transparent;
    }
    .global-sprite-settings-panel {
        position: fixed;
        z-index: 2147483647;
        width: min(420px, calc(100vw - 20px));
        max-height: calc(100vh - 20px);
        overflow: auto;
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-on-surface, #111);
        border: 1px solid var(--mdc-theme-text-hint-on-background, #d6d6d6);
        border-radius: 10px;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    .settings-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
    }
    .settings-close {
        border: none;
        background: transparent;
        color: #d32f2f;
        cursor: pointer;
        width: 22px;
        height: 22px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
    }
    .settings-close:hover {
        color: #ef5350;
    }
    .settings-close :global(.mdi) {
        font-size: 18px;
        line-height: 1;
    }
    .sprite-upload-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        border: none;
        border-radius: 6px;
        background: #1565c0;
        color: #fff;
        padding: 7px 10px;
        cursor: pointer;
    }
    .settings-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }
    .settings-grid-bools {
        gap: 4px 8px;
    }
</style>

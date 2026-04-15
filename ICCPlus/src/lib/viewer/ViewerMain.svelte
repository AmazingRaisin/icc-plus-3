<div bind:clientWidth={width} bind:this={thisDiv} class="ab-0" style={background}>
    {#if mobileDefaultBackgroundLayer}
        <div style={mobileDefaultBackgroundLayer}></div>
    {/if}
    {#if globalBackgroundOverlay}
        <div style={globalBackgroundOverlay}></div>
    {/if}
    <div class="fadeOverlay" style={fadeStyle}></div>
    <TopAppBar class="viewer-menu" style={viewerMenuStyle} variant="static">
        <AppBarRow>
            <AppBarSection class="py-0 justify-left">
                <div class="col-8">
                    <IconButton onclick={() => currentComponent.value = 'appMain'} size="mini">
                        <i class="mdi mdi-chevron-left"></i>
                    </IconButton>
                </div>
                <div class="col-2">
                    <Button onclickcapture={() => downloadAsImage(thisDiv)} variant="unelevated">
                        <BtnIcon class="mdi mdi-file-image" />
                        <Label>Download Image</Label>
                    </Button>
                </div>
                <div class="col-2">
                    <input type="file" accept=".json, .zip" bind:this={fileInput} bind:files={valueTypeFiles} onchange={() => loadFromDisk(valueTypeFiles)} style="display: none;">
                    <Button onclickcapture={() => fileInput?.click()} variant="unelevated">
                        <BtnIcon class="mdi mdi-upload" />
                        <Label>Load Project</Label>
                    </Button>
                </div>
            </AppBarSection>
        </AppBarRow>
    </TopAppBar>
    <Drawer bind:open={menuOpen} style="top: 0; z-index: 220;" variant="modal">
        <Content class="navigation-drawer">
            <List>
                <Item onSMUIAction={() => menuOpen = false} class="my-0">
                    <Graphic class="mdi mdi-chevron-left" />
                    <Text class="w-100 list-text text-center">Close Menu</Text>
                </Item>
                <Separator class="my-3" />
                <Item onSMUIAction={() => {currentDialog = 'appJumpchain'; menuOpen = false;}} class="my-0">
                    <Graphic class="mdi mdi-content-save" />
                    <Text class="w-100 list-text text-center">Apply Jumpchain</Text>
                </Item>
                <Item onSMUIAction={toggleTheme} class="my-0">
                    <Graphic class="mdi mdi-theme-light-dark" />
                    <Text class="w-100 list-text text-center">Toggle Dark/Light Theme</Text>
                </Item>
                <Item onSMUIAction={() => viewerSpriteMode = viewerSpriteMode === 'view' ? 'hide' : 'view'} class="my-0">
                    <Graphic class={viewerSpriteMode === 'view' ? 'mdi mdi-sticker-check-outline' : 'mdi mdi-sticker-remove-outline'} />
                    <Text class="w-100 list-text text-center">Sprites: {viewerSpriteMode === 'view' ? 'Visible' : 'Hidden'}</Text>
                </Item>
                <Item onSMUIAction={() => topPointBar = !topPointBar} class="my-0">
                    <Graphic class="mdi mdi-swap-vertical" />
                    <Text class="w-100 list-text text-center">Top/Bottom Point Bar</Text>
                </Item>
                <Item onSMUIAction={() => {confirmDialog.action = () => cleanActivated(); confirmDialog.context = "Are you sure you want to clear selected choices?<br>This action cannot be undone."; currentDialog = "dlgCommon"; menuOpen = false;}} class="my-0">
                    <Graphic class="mdi mdi-select-off" />
                    <Text class="w-100 list-text text-center">Clear Selected Choices</Text>
                </Item>
                {#if app.enableSearch}
                    <Item onSMUIAction={() => {currentDialog = 'appSearchForm'; menuOpen = false;}} class="my-0">
                        <Graphic class="mdi mdi-magnify" />
                        <Text class="w-100 list-text text-center">Search Choice</Text>
                    </Item>
                {/if}
                {#if app.importedChoicesIsOpen}
                    {#if canShowBuildFormButton}
                        <Item onSMUIAction={() => {currentDialog = 'appBuildForm'; menuOpen = false;}} class="my-0">
                            <Graphic class="mdi mdi-format-list-checks" />
                            <Text class="w-100 list-text text-center">Open Build Form</Text>
                        </Item>
                    {/if}
                    <Item onSMUIAction={() => {currentDialog = 'appSaveLoad'; menuOpen = false;}} class="my-0">
                        <Graphic class="mdi mdi-content-save" />
                        <Text class="w-100 list-text text-center">Save/Load Build</Text>
                    </Item>
                {/if}
                <Item onSMUIAction={() => {currentDialog = 'appGlobalSettings'; menuOpen = false;}} class="my-0">
                    <Graphic class="mdi mdi-cog" />
                    <Text class="w-100 list-text text-center">Settings</Text>
                </Item>
            </List>
        </Content>
    </Drawer>
    <Scrim style="z-index: 219;" />
    <div class="s-main" style={mainStyle}>
        {#if mobileDefaultForegroundLayer}
            <div class="icc-foreground-layer icc-global-foreground-layer" style={mobileDefaultForegroundLayer}></div>
        {/if}
        {#if globalForegroundLayer}
            <div class="icc-foreground-layer icc-global-foreground-layer" style={globalForegroundLayer}></div>
        {/if}
        {#if globalForegroundOverlay}
            <div class="icc-foreground-overlay icc-global-foreground-overlay" style={globalForegroundOverlay}></div>
        {/if}
        {#if app.showMusicPlayer}
            <TopAppBar class="music-player" variant="fixed" >
                <AppBarRow class="music-player--row">
                    <AppBarSection class="px-2 justify-left">
                        <IconButton class="music-player--button" onclickcapture={handlePlayButton} size="button" aria-label="Play">
                            <i class={bgmVariables.bgmIsPlaying ? 'mdi mdi-pause' : 'mdi mdi-play'}></i>
                        </IconButton>
                        <IconButton class="music-player--button" onclickcapture={handleStopButton} size="button" aria-label="Stop">
                            <i class="mdi mdi-stop"></i>
                        </IconButton>
                        <IconButton class="music-player--button" onclickcapture={handleMuteButton} size="button" aria-label="Mute">
                            <i class={app.isMute ? 'mdi mdi-volume-off' : 'mdi mdi-volume-high'}></i>
                        </IconButton>
                        <div class="px-1 music-player--volume" style="max-width: 104px; width: 100%">
                            <Slider bind:value={curVolume} min={0} max={100} step={1} class="mx-2" onpointerdown={handleVolumebarDown} onpointerup={handleVolumebarUp} disabled={app.isMute} />
                        </div>
                        <div class="ps-1" style="max-width:150px; overflow: hidden;">
                            <span class="scrolling-text">
                                {bgmVariables.bgmTitle}
                            </span>
                        </div>
                        <div class="px-1 col music-player--progress-bar">
                            <Slider bind:value={curBgmTime} min={0} max={bgmVariables.curBgmLength || 1} step={1} class="mx-2" onpointerdown={handlePlaybarDown} onpointerup={handlePlaybarUp} />
                        </div>
                        <div class="text-center" style="width: 180px">
                            {bgmTime}
                        </div>
                    </AppBarSection>
                </AppBarRow>
            </TopAppBar>
        {/if}
        {#if pointBarIsOn}
            <TopAppBar class="pointBar" style={pointBar} variant={pointBarVariant} color="secondary" >
                <AppBarRow class="justify-center" style={pointBarRowStyle}>
                    <AppBarSection class="py-0 justify-center pointbar-side-slot">
                        {#if app.importedChoicesIsOpen}
                            <Wrapper text={canShowBuildFormButton ? 'L-Click: Open Side Menu<br>R-Click: Open Build Form' : 'Open Side Menu'}>
                                <IconButton class="pointbar-icons" onclickcapture={() => menuOpen = true} oncontextmenu={buildContext} aria-label="Open Import Window" style={pointBarIcon}>
                                    <i class="mdi mdi-format-list-checks"></i>
                                </IconButton>
                            </Wrapper>
                        {:else}
                            <IconButton class="pointbar-icons" onclickcapture={() => menuOpen = true} aria-label="Open Import Window" style={pointBarIcon}>
                                <i class="mdi mdi-format-list-checks"></i>
                            </IconButton>
                        {/if}
                    </AppBarSection>
                    <AppBarSection class="pointbar-center--viewer" style={pointBarCenterShellStyle}>
                        <div style="display: flex; flex: 0 0 auto; flex-wrap: nowrap; align-items: center; width: 100%; {pointBarCenterStyle} {pointBarCenterContentStyle}">
                            {#each app.pointTypes as point}
                                {#if checkPointEnable(point)}
                                    <div class="py-0 justify-center" style={`flex: 0 0 auto; ${pointBarText}`}>
                                        <AppPointBar point={point} barViewportScaleFactor={pointBarViewportScaleFactor} />
                                    </div>
                                {/if}
                            {/each}
                        </div>
                    </AppBarSection>
                    <AppBarSection class="py-0 justify-center pointbar-side-slot">
                        {#if app.backpack.length > 0 && ((typeof app.hideBackpackBtn === "undefined" || app.hideBackpackBtn === 0) || (app.hideBackpackBtn > 0 && app.hideBackpackBtn === app.btnBackpackIsOn))}
                            <IconButton class="pointbar-icons" onclickcapture={() => currentDialog = 'dlgBackpack'} aria-label="Open Backpack Window" style={pointBarIcon}>
                                <i class="mdi mdi-checkbox-marked-circle-outline"></i>
                            </IconButton>
                        {/if}
                    </AppBarSection>
                </AppBarRow>
            </TopAppBar>
        {/if}
        {#if (app.globalSprites?.length ?? 0) > 0}
            <GlobalSpriteLayer
                sprites={app.globalSprites ?? []}
                mode={viewerSpriteMode}
                zIndex={205}
            />
        {/if}
        <div class="container-fluid p-0">
            <div bind:this={mainDiv} class="row gx-0">
                {#each app.rows as row}
                    {#if isElementVisible(row)}
                        <div class={row.width ? 'col-6': 'col-12'}>
                            <AppRow row={row} windowWidth={width} mainDiv={mainDiv} />
                        </div>
                    {/if}
                {/each}
            </div>
        </div>
    </div>
</div>
{#if currentDialog === 'appSaveLoad'}
    <AppSaveLoad open={currentDialog === 'appSaveLoad'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'dlgBackpack'}
    <DlgBackpack open={currentDialog === 'dlgBackpack'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appGlobalSettings'}
    <AppGlobalSettings open={currentDialog === 'appGlobalSettings'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appBuildForm'}
    <AppBuildForm open={currentDialog === 'appBuildForm'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'dlgCommon'}
    <DlgCommon open={currentDialog === 'dlgCommon'} onclose={() => (currentDialog = 'none')} title={confirmDialog.title} context={confirmDialog.context} closeHandler={(e) => {
        if (e.detail.action === 'accept') {
            confirmDialog.action();
        }
    }}/>
{:else if currentDialog === 'appSearchForm'}
    <AppSearchForm open={currentDialog === 'appSearchForm'} onclose={() => (currentDialog = 'none')} />
{/if}
<AppJumpchain
    open={currentDialog === 'appJumpchain' || jumpchainDialog.currentDialog === 'appJumpchain'}
    onclose={handleJumpchainClose}
    autoOpenRequestId={jumpchainDialog.autoOpenRequestId ?? 0}
    autoApplyOnFileLoad={!!jumpchainDialog.autoApplyOnFileLoad}
    onAutoFlowHandled={clearJumpchainAutoState}
/>
{#if wordDialog.currentDialog === 'dlgCommon' && typeof wordDialog.cFunc !== 'undefined' && typeof wordDialog.context !== 'undefined'}
    <DlgCommon open={wordDialog.currentDialog === 'dlgCommon'} onclose={() => (wordDialog.currentDialog = 'none')} closeHandler={wordDialog.cFunc} title={wordDialog.title} context={wordDialog.context} isWord={wordDialog.isWord} prevText={wordDialog.prevText} isDeselect={wordDialog.isDeselect} isForced={wordDialog.isForced} />
{/if}
{#if imgDialog.currentDialog === 'appImageUpload' && typeof imgDialog.data !== 'undefined' && typeof imgDialog.imgProp !== 'undefined'}
    <ImageUpload open={imgDialog.currentDialog === 'appImageUpload'} onclose={() => (imgDialog.currentDialog = 'none')} imgObject={imgDialog.data} imgProp={imgDialog.imgProp} isDeselect={dlgVariables.isDeselect} closeHandler={imgDialog.cFunc} />
{/if}
{#if dlgVariables.currentDialog === 'dlgCommon' && typeof dlgVariables.cFunc !== 'undefined' && typeof dlgVariables.context !== 'undefined'}
    <DlgCommon open={dlgVariables.currentDialog === 'dlgCommon'} onclose={() => (dlgVariables.currentDialog = 'none')} closeHandler={dlgVariables.cFunc} title={dlgVariables.title} context={dlgVariables.context} isWord={dlgVariables.isWord} />
{:else if dlgVariables.currentDialog === 'selectDialog' && typeof dlgVariables.choice !== 'undefined' && typeof dlgVariables.func !== 'undefined'}
    <ObjectSelectDialog open={dlgVariables.currentDialog === 'selectDialog'} onclose={() => (dlgVariables.currentDialog = 'none')} submit={dlgVariables.func} changeNum={dlgVariables.choice.multipleUseVariable} minVal={dlgVariables.choice.numMultipleTimesMinus} maxVal={dlgVariables.choice.numMultipleTimesPluss} />
{/if}
<Tooltip />

<script lang="ts">
    import Button, { Label, Icon as BtnIcon } from '@smui/button';
    import Drawer, { Content, Scrim } from '@smui/drawer';
    import IconButton from '@smui/icon-button';
    import List, { Item, Text, Graphic, Separator } from '@smui/list';
    import Slider from '@smui/slider';
    import Tooltip from '$lib/custom/tooltip';
    import TopAppBar, { Row as AppBarRow, Section as AppBarSection } from '@smui/top-app-bar';
    import { app as appRaw, currentComponent, currentTheme, dlgVariables, bgmVariables, bgmPlayer, downloadAsImage, loadFromDisk, cleanActivated, checkPointEnable, hexToRgba, toBackgroundFillCss, musicPlayer, wordDialog, imgDialog, jumpchainDialog, isElementVisible, wrapAudioPlayer, wrapYoutubePlayer, loadYouTubeAPI, extractYouTubeVideoId, getExpressionProxy, viewerSettings, applyThemeVariables, resolveDynamicTextScale } from '$lib/store/store.svelte';
    import GlobalSpriteLayer from '$lib/common/GlobalSpriteLayer.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { buildVignetteInsetShadow, buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import AppBuildForm from './AppBuildForm.svelte';
    import AppGlobalSettings from './AppGlobalSettings.svelte';
    import AppPointBar from './AppPointBar.svelte';
    import AppSaveLoad from './AppSaveLoad.svelte';
    import AppJumpchain from './AppJumpchain.svelte';
    import AppSearchForm from './AppSearchForm.svelte';
	import AppRow from './AppRow.svelte';
    import DlgBackpack from './DlgBackpack.svelte';
	import ImageUpload from '$lib/store/ImageUpload.svelte';
    import DlgCommon from './DlgCommon.svelte';
    import ObjectSelectDialog from './Object/ObjectSelectDialog.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
	import { get } from 'svelte/store';

    const confirmDialog = {
        action: () => {},
        title: 'Warning',
        context: ''
    };

    function clearJumpchainAutoState() {
        jumpchainDialog.currentDialog = 'none';
        jumpchainDialog.autoApplyOnFileLoad = false;
    }

    function handleJumpchainClose() {
        currentDialog = 'none';
        clearJumpchainAutoState();
    }
    
    let menuOpen = $state(false);
    let topPointBar = $state(false);
    let viewerSpriteMode = $state<'view' | 'hide'>('view');
    let app = $derived(getExpressionProxy(appRaw));
    let currentDialog = $state<'none' | 'appSaveLoad' | 'dlgBackpack' | 'appGlobalSettings' | 'appBuildForm' | 'appSearchForm' | 'appJumpchain' | 'dlgCommon'>('none');
    let canShowBuildFormButton = $derived.by(() => {
        if (!app.importedChoicesIsOpen) return false;

        let requiredCount = 0;
        let activeCount = 0;

        for (const sourceRows of [app.rows ?? [], app.backpack ?? []]) {
            for (const row of sourceRows) {
                for (const choice of row?.objects ?? []) {
                    if (choice.buildFormBtnRequirement) {
                        requiredCount += 1;
                        if (choice.isActive) {
                            activeCount += 1;
                        }
                    }
                }
            }
        }

        return requiredCount === 0 || requiredCount === activeCount;
    });
    let pointBarPosition = $derived(topPointBar ? app.showMusicPlayer ? 'top: 32px;' : 'top: 0;' : 'bottom: 0;');
    let viewerMenuStyle = $derived(topPointBar ? app.showMusicPlayer ? 'margin-top: 88px;' : 'margin-top: 56px;' : app.showMusicPlayer ? 'margin-top: 32px;' : '');
    let fadeStyle = $derived(`opacity: ${app.fadeTransitionIsOn ? 1 : 0}; transition: opacity ${app.fadeTransitionTime}s ease-out; ${toBackgroundFillCss(app.fadeTransitionColor)} pointer-events: ${app.fadeTransitionIsOn ? 'auto' : 'none'}; cursor: ${app.fadeTransitionIsOn ? 'none' : 'auto'};`);
    let width = $state(0);
    let dynamicBgImageSize = $state<{ width: number; height: number } | null>(null);
    let dynamicFgImageSize = $state<{ width: number; height: number } | null>(null);
    let defaultBgImageSize = $state<{ width: number; height: number } | null>(null);
    let defaultFgImageSize = $state<{ width: number; height: number } | null>(null);
    let dynamicBgOffsetY = $state(0);
    let dynamicFgOffsetY = $state(0);
    let dynamicBgMobileCompensateY = $state(0);
    let dynamicFgMobileCompensateY = $state(0);
    let mobileDefaultBgStableViewportHeight = $state(0);
    let mobileDefaultFgStableViewportHeight = $state(0);
    let mobilePointBarStableLayoutHeight = $state(0);
    let mobileViewportOffsetTop = $state(0);
    let mobileViewportBottomDelta = $state(0);
    let mobileBottomPointBarDocTop = $state(0);
    let dynamicBgCanLock = $state(false);
    let dynamicFgCanLock = $state(false);
    let dynamicBgStableMaxShift = $state(0);
    let dynamicFgStableMaxShift = $state(0);
    let dynamicBgStableRenderWidth = $state(0);
    let dynamicFgStableRenderWidth = $state(0);
    let thisDiv = $state<HTMLDivElement>();
    let mainDiv = $state<HTMLDivElement>();
    
    let valueTypeFiles: FileList | null = $state(null);
    let fileInput = $state<HTMLInputElement>();
    
    let pointBarIsOn = $derived(app.pointTypes.length > 0 || app.backpack.length > 0 || app.importedChoicesIsOpen);
    let pointBarScaleBaseWidth = $derived(Math.max(width || 0, 1));
    let pointBarViewportScaleFactor = $derived.by(() => {
        if (!app.styling.barScaleWithViewport) return 1;
        const factor = pointBarScaleBaseWidth / 1920;
        return Number.isFinite(factor) && factor > 0 ? factor : 1;
    });
    let pointBarRenderHeight = $derived.by(() => {
        const baseHeight = Number(app.styling.barHeight ?? 56);
        const safeBaseHeight = Number.isFinite(baseHeight) && baseHeight > 0 ? baseHeight : 56;
        return Math.max(1, safeBaseHeight * pointBarViewportScaleFactor);
    });
    let pointBarReservedSpacePx = $derived(Math.max(1, Math.round(pointBarRenderHeight)));
    let pointBarBgOffsetY = $derived.by(() => {
        if (!app.styling.barBgOffsetIsOn) return 0;
        let y = Number(app.styling.barBgOffsetY ?? 0);
        if (!Number.isFinite(y)) y = 0;
        if (app.styling.barScaleWithViewport) y *= pointBarViewportScaleFactor;
        return y;
    });
    let pointBar = $derived.by(() => {
        const useBottomBarStructuralFallback = useFirefoxBottomPointBarStructuralFallback;
        const pointBarNineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'barBg', { scaleBase: `${pointBarScaleBaseWidth}px` });
        const barBackgroundFillCss = !pointBarNineSliceBg ? toBackgroundFillCss(app.styling.barBackgroundColor) : '';
        let s = `${barBackgroundFillCss ? `${barBackgroundFillCss} ` : ''}margin:${app.styling.barMargin}px; padding:${app.styling.barPadding}px; height:${pointBarRenderHeight}px; min-height:${pointBarRenderHeight}px; z-index: 90;`;
        if (useBottomBarStructuralFallback) {
            s += ` position: absolute; left: 0; right: 0; top: 0; bottom: auto;`;
        } else {
            s += ` ${pointBarPosition}`;
        }
        if (pointBarNineSliceBg) {
            s += ` ${pointBarNineSliceBg}`;
        } else if (app.styling.barBackgroundImage) {
            s += ` background-image: url('${app.styling.barBackgroundImage}');`;
            if (app.styling.isBarBgRepeat) {
                s += ' background-repeat: repeat;';
                if (app.styling.barBgTileSize && app.styling.barBgTileSize > 0) {
                    s += app.styling.barBgTileScale
                        ? ` background-size: calc(${app.styling.barBgTileSize} / 1920 * 100%);`
                        : ` background-size: ${app.styling.barBgTileSize}px;`;
                } else {
                    s += ' background-size: auto;';
                }
                if (app.styling.barBgTileShiftX || app.styling.barBgTileShiftY) {
                    s += ` background-position: ${app.styling.barBgTileShiftX ?? 0}px ${app.styling.barBgTileShiftY ?? 0}px;`;
                }
            } else if (app.styling.isBarBgFitIn) {
                s += ' background-repeat: no-repeat; background-size: contain; background-position: center;';
            } else {
                s += ' background-size: cover;';
            }
        }
        const pointBarTransforms: string[] = [];
        if (pointBarBgOffsetY !== 0) {
            pointBarTransforms.push(`translateY(${pointBarBgOffsetY}px)`);
        }
        if (useBottomBarStructuralFallback) {
            const fallbackY = Number.isFinite(mobileBottomPointBarDocTop) ? mobileBottomPointBarDocTop : 0;
            if (fallbackY !== 0) {
                pointBarTransforms.push(`translateY(${fallbackY}px)`);
            }
        }
        if (useMobilePointBarViewportCompensation && !useBottomBarStructuralFallback) {
            if (topPointBar) {
                if (mobileViewportOffsetTop !== 0) {
                    pointBarTransforms.push(`translateY(${mobileViewportOffsetTop}px)`);
                }
            }
        }
        if (pointBarTransforms.length > 0) {
            s += ` transform: ${pointBarTransforms.join(' ')}; transform-origin: center center;`;
        }
        return s;
    });
    let pointBarTextScale = $derived(resolveDynamicTextScale(app.styling, 'barText', width));
    let pointBarText = $derived(`color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: calc(${app.styling.barTextSize}px * ${pointBarTextScale}); --icc-text-scale: ${pointBarTextScale};`);
    let pointBarIcon = $derived(`color: ${hexToRgba(app.styling.barIconColor)} !important;`);
    let pointBarCenterStyle = $derived.by(() => {
        const raw = String(app.styling.barPointBoxJustify ?? 'space-around');
        const justify = raw === 'start' ? 'flex-start' : raw === 'end' ? 'flex-end' : raw;
        return `justify-content: ${justify};`;
    });
    let pointBarCenterShellStyle = $derived(pointBarCenterContentStyle ? 'overflow-x: hidden;' : '');
    let pointBarCenterContentStyle = $derived.by(() => {
        let contentViewScaleMultiplier = Number(app.styling.barContentViewScaleMultiplier ?? 1);
        if (!Number.isFinite(contentViewScaleMultiplier) || contentViewScaleMultiplier <= 0) contentViewScaleMultiplier = 1;
        let viewScale = app.styling.barContentViewScaleWithViewport
            ? ((app.styling.barScaleWithViewport ? pointBarViewportScaleFactor : 1) * contentViewScaleMultiplier)
            : 1;
        if (!Number.isFinite(viewScale) || viewScale <= 0) viewScale = 1;
        if (viewScale === 1) return '';
        return `width: ${(100 / viewScale)}%; transform: scale(${viewScale}); transform-origin: left center;`;
    });
    let pointBarRowStyle = $derived.by(() => {
        let s = `height:${pointBarRenderHeight}px; min-height:${pointBarRenderHeight}px;`;
        const transforms: string[] = [];
        if (app.styling.barContentOffsetIsOn) {
            let y = Number(app.styling.barContentOffsetY ?? 0);
            if (Number.isFinite(y) && y !== 0) {
                if (app.styling.barScaleWithViewport && app.styling.barContentScaleWithViewport) {
                    y *= pointBarViewportScaleFactor;
                }
                transforms.push(`translateY(${y}px)`);
            }
        }
        if (transforms.length > 0) {
            s += ` transform: ${transforms.join(' ')}; transform-origin: center center;`;
        }
        return s;
    });
    function detectCoarsePointerInput() {
        if (typeof window === 'undefined') return false;
        try {
            if (typeof navigator !== 'undefined' && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 0) return true;
            if (typeof window.matchMedia === 'function' && window.matchMedia('(any-pointer: coarse)').matches) return true;
            return 'ontouchstart' in window;
        } catch {
            return false;
        }
    }
    function detectFirefoxMobileBrowser() {
        if (typeof navigator === 'undefined') return false;
        try {
            const ua = String(navigator.userAgent ?? '').toLowerCase();
            return ua.includes('firefox') || ua.includes('fxios');
        } catch {
            return false;
        }
    }
    function clampNumber(value: number, min: number, max: number): number {
        if (!Number.isFinite(value)) return min;
        return Math.min(Math.max(value, min), max);
    }
    let isMobileCoarsePointer = $derived(detectCoarsePointerInput());
    let isFirefoxMobileBrowser = $derived(detectFirefoxMobileBrowser());
    let hasMobileBackgroundOverrideImage = $derived.by(() => {
        const src = String(app.styling.mobileBackgroundImage ?? '').trim();
        return !!(isMobileCoarsePointer && src);
    });
    let activeGlobalBackgroundImage = $derived.by(() => {
        if (hasMobileBackgroundOverrideImage) {
            return String(app.styling.mobileBackgroundImage ?? '');
        }
        return String(app.styling.backgroundImage ?? '');
    });
    let activeGlobalBackgroundRepeat = $derived.by(() => {
        if (hasMobileBackgroundOverrideImage) {
            return getOptionBool(app.styling.isMobileBackgroundOverrideRepeat, false);
        }
        return getOptionBool(app.styling.isBackgroundRepeat, false);
    });
    let activeGlobalBackgroundFitIn = $derived.by(() => {
        if (hasMobileBackgroundOverrideImage) {
            return getOptionBool(app.styling.isMobileBackgroundOverrideFitIn, false);
        }
        return getOptionBool(app.styling.isBackgroundFitIn, false);
    });
    let activeGlobalBackgroundTileSize = $derived.by(() => {
        const raw = hasMobileBackgroundOverrideImage
            ? (typeof app.styling.mobileBgTileSize === 'undefined' ? app.styling.bgTileSize : app.styling.mobileBgTileSize)
            : app.styling.bgTileSize;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalBackgroundTileShiftX = $derived.by(() => {
        const raw = hasMobileBackgroundOverrideImage
            ? (typeof app.styling.mobileBgTileShiftX === 'undefined' ? app.styling.bgTileShiftX : app.styling.mobileBgTileShiftX)
            : app.styling.bgTileShiftX;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalBackgroundTileShiftY = $derived.by(() => {
        const raw = hasMobileBackgroundOverrideImage
            ? (typeof app.styling.mobileBgTileShiftY === 'undefined' ? app.styling.bgTileShiftY : app.styling.mobileBgTileShiftY)
            : app.styling.bgTileShiftY;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalBackgroundTileScale = $derived.by(() => {
        if (hasMobileBackgroundOverrideImage) {
            if (typeof app.styling.mobileBgTileScale === 'undefined') {
                return getOptionBool(app.styling.bgTileScale, false);
            }
            return getOptionBool(app.styling.mobileBgTileScale, false);
        }
        return getOptionBool(app.styling.bgTileScale, false);
    });
    let activeGlobalBackgroundDynamicFollow = $derived.by(() => {
        // Dynamic follow is disabled on mobile to avoid scroll-bar/jitter issues.
        if (isMobileCoarsePointer) return false;
        return getOptionBool(app.styling.isBackgroundDynamicFollow, false);
    });
    let useBaseNineSliceBackground = $derived.by(() => {
        return getOptionBool(app.styling.bgNineSliceIsOn, false) && !hasMobileBackgroundOverrideImage;
    });
    let canUseDynamicBackgroundFollow = $derived.by(() => {
        return !!(
            activeGlobalBackgroundDynamicFollow &&
            activeGlobalBackgroundImage &&
            !activeGlobalBackgroundFitIn &&
            !useBaseNineSliceBackground
        );
    });
    let canUseDynamicBackgroundLock = $derived(canUseDynamicBackgroundFollow && !activeGlobalBackgroundRepeat);
    let useMobilePointBarViewportCompensation = $derived(isMobileCoarsePointer && isFirefoxMobileBrowser);
    let useFirefoxBottomPointBarStructuralFallback = $derived(useMobilePointBarViewportCompensation && !topPointBar);
    let pointBarVariant = $derived(useFirefoxBottomPointBarStructuralFallback ? 'static' : 'fixed');
    let useMobileDynamicBackgroundStaticOverride = $derived(canUseDynamicBackgroundLock && isMobileCoarsePointer);
    let useMobileBackgroundAutoExpand = $derived.by(() => {
        if (hasMobileBackgroundOverrideImage) {
            return getOptionBool(app.styling.isMobileBackgroundOverrideAutoExpand, false);
        }
        return getOptionBool(app.styling.isMobileBackgroundAutoExpand, false);
    });
    let useMobileFitInAutoExpandMode = $derived.by(() => {
        return !!(isMobileCoarsePointer && activeGlobalBackgroundFitIn && useMobileBackgroundAutoExpand);
    });
    let useMobileDefaultBackgroundCompensation = $derived.by(() => {
        return !!(
            isMobileCoarsePointer &&
            activeGlobalBackgroundImage &&
            !useBaseNineSliceBackground &&
            !activeGlobalBackgroundRepeat &&
            !activeGlobalBackgroundDynamicFollow &&
            (!activeGlobalBackgroundFitIn || useMobileFitInAutoExpandMode)
        );
    });
    let globalForegroundStyle = $derived.by(() => {
        const raw = app.styling.foreground;
        if (!raw || typeof raw !== 'object') return null;
        return getExpressionProxy(raw);
    });
    let globalForegroundColorEnabled = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        const fgColorRaw = String(globalForegroundStyle.backgroundColor ?? '').trim().toLowerCase();
        const fgColorFallbackOn = !!fgColorRaw && fgColorRaw !== '#ffffffff';
        if (typeof globalForegroundStyle.bgColorIsOn === 'undefined') {
            return fgColorFallbackOn;
        }
        return getOptionBool(globalForegroundStyle.bgColorIsOn, false);
    });
    let hasMobileForegroundOverrideImage = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        const src = String(globalForegroundStyle.mobileBackgroundImage ?? '').trim();
        return !!(isMobileCoarsePointer && src);
    });
    let activeGlobalForegroundImage = $derived.by(() => {
        if (!globalForegroundStyle) return '';
        if (hasMobileForegroundOverrideImage) {
            return String(globalForegroundStyle.mobileBackgroundImage ?? '');
        }
        return String(globalForegroundStyle.backgroundImage ?? '');
    });
    let activeGlobalForegroundRepeat = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        if (hasMobileForegroundOverrideImage) {
            return getOptionBool(globalForegroundStyle.isMobileBackgroundOverrideRepeat, false);
        }
        return getOptionBool(globalForegroundStyle.isBackgroundRepeat, false);
    });
    let activeGlobalForegroundFitIn = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        if (hasMobileForegroundOverrideImage) {
            return getOptionBool(globalForegroundStyle.isMobileBackgroundOverrideFitIn, false);
        }
        return getOptionBool(globalForegroundStyle.isBackgroundFitIn, false);
    });
    let activeGlobalForegroundTileSize = $derived.by(() => {
        if (!globalForegroundStyle) return 0;
        const raw = hasMobileForegroundOverrideImage
            ? (typeof globalForegroundStyle.mobileBgTileSize === 'undefined' ? globalForegroundStyle.bgTileSize : globalForegroundStyle.mobileBgTileSize)
            : globalForegroundStyle.bgTileSize;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalForegroundTileShiftX = $derived.by(() => {
        if (!globalForegroundStyle) return 0;
        const raw = hasMobileForegroundOverrideImage
            ? (typeof globalForegroundStyle.mobileBgTileShiftX === 'undefined' ? globalForegroundStyle.bgTileShiftX : globalForegroundStyle.mobileBgTileShiftX)
            : globalForegroundStyle.bgTileShiftX;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalForegroundTileShiftY = $derived.by(() => {
        if (!globalForegroundStyle) return 0;
        const raw = hasMobileForegroundOverrideImage
            ? (typeof globalForegroundStyle.mobileBgTileShiftY === 'undefined' ? globalForegroundStyle.bgTileShiftY : globalForegroundStyle.mobileBgTileShiftY)
            : globalForegroundStyle.bgTileShiftY;
        const n = Number(raw ?? 0);
        return Number.isFinite(n) ? n : 0;
    });
    let activeGlobalForegroundTileScale = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        if (hasMobileForegroundOverrideImage) {
            if (typeof globalForegroundStyle.mobileBgTileScale === 'undefined') {
                return getOptionBool(globalForegroundStyle.bgTileScale, false);
            }
            return getOptionBool(globalForegroundStyle.mobileBgTileScale, false);
        }
        return getOptionBool(globalForegroundStyle.bgTileScale, false);
    });
    let activeGlobalForegroundDynamicFollow = $derived.by(() => {
        // Dynamic follow is disabled on mobile to avoid scroll-bar/jitter issues.
        if (isMobileCoarsePointer) return false;
        if (!globalForegroundStyle) return false;
        return getOptionBool(globalForegroundStyle.isBackgroundDynamicFollow, false);
    });
    let useForegroundNineSliceBackground = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        return getOptionBool(globalForegroundStyle.bgNineSliceIsOn, false) && !hasMobileForegroundOverrideImage;
    });
    let canUseDynamicForegroundFollow = $derived.by(() => {
        return !!(
            activeGlobalForegroundDynamicFollow &&
            activeGlobalForegroundImage &&
            !activeGlobalForegroundFitIn &&
            !useForegroundNineSliceBackground
        );
    });
    let canUseDynamicForegroundLock = $derived(canUseDynamicForegroundFollow && !activeGlobalForegroundRepeat);
    let useMobileDynamicForegroundStaticOverride = $derived(canUseDynamicForegroundLock && isMobileCoarsePointer);
    let useMobileForegroundAutoExpand = $derived.by(() => {
        if (!globalForegroundStyle) return false;
        if (hasMobileForegroundOverrideImage) {
            return getOptionBool(globalForegroundStyle.isMobileBackgroundOverrideAutoExpand, false);
        }
        return getOptionBool(globalForegroundStyle.isMobileBackgroundAutoExpand, false);
    });
    let useMobileForegroundFitInAutoExpandMode = $derived.by(() => {
        return !!(isMobileCoarsePointer && activeGlobalForegroundFitIn && useMobileForegroundAutoExpand);
    });
    let useMobileDefaultForegroundCompensation = $derived.by(() => {
        return !!(
            isMobileCoarsePointer &&
            activeGlobalForegroundImage &&
            !useForegroundNineSliceBackground &&
            !activeGlobalForegroundRepeat &&
            !activeGlobalForegroundDynamicFollow &&
            (!activeGlobalForegroundFitIn || useMobileForegroundFitInAutoExpandMode)
        );
    });

    $effect(() => {
        if (viewerSettings.fastMobilePressDetectionManualOverride) return;
        const shouldEnable = !app.disableFastMobilePressDetectionMode && detectCoarsePointerInput();
        if (viewerSettings.fastMobilePressDetectionEnabled !== shouldEnable) {
            viewerSettings.fastMobilePressDetectionEnabled = shouldEnable;
        }
    });
    $effect(() => {
        if (typeof window === 'undefined') return;
        (window as any).__iccSmoothImageSwap = app.enableSmoothImageSwap !== false;
    });
    function updateDynamicBackgroundPosition() {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || !dynamicBgImageSize || dynamicBgImageSize.width <= 0 || dynamicBgImageSize.height <= 0) {
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            dynamicBgStableMaxShift = 0;
            dynamicBgStableRenderWidth = 0;
            return;
        }

        if (useMobileDynamicBackgroundStaticOverride) {
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            dynamicBgStableMaxShift = 0;
            dynamicBgStableRenderWidth = 0;
            return;
        }

        const renderWidth = Math.max(width || window.innerWidth || 0, 1);
        // Use layout viewport height to avoid mobile URL-bar height jitter snapping the lock range.
        const viewportHeight = Math.max(document.documentElement?.clientHeight || window.innerHeight || 0, 1);
        const scaledHeight = dynamicBgImageSize.height * (renderWidth / dynamicBgImageSize.width);
        if (!Number.isFinite(scaledHeight)) {
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            dynamicBgStableMaxShift = 0;
            dynamicBgStableRenderWidth = 0;
            return;
        }

        const scrollY = Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0);
        const maxShiftRaw = scaledHeight - viewportHeight;
        const isMobileFallback = useMobileDynamicBackgroundStaticOverride;
        let maxShift = maxShiftRaw;

        if (isMobileFallback) {
            const widthChanged = dynamicBgStableRenderWidth <= 0 || Math.abs(renderWidth - dynamicBgStableRenderWidth) > 2;
            if (widthChanged) {
                dynamicBgStableRenderWidth = renderWidth;
                dynamicBgStableMaxShift = Math.max(maxShiftRaw, 0);
            }
            maxShift = Math.max(dynamicBgStableMaxShift, 0);
        } else {
            dynamicBgStableRenderWidth = 0;
            dynamicBgStableMaxShift = 0;
        }

        if (!Number.isFinite(maxShift) || maxShift <= 0) {
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            return;
        }

        dynamicBgCanLock = true;
        const clampedShift = Math.min(scrollY, maxShift);
        dynamicBgOffsetY = -clampedShift;
        // In mobile fallback (`background-attachment: scroll`), the element naturally scrolls.
        // This positive compensation cancels that natural motion after clamped range is reached,
        // matching the desktop "lock at bottom/top" behavior.
        dynamicBgMobileCompensateY = Math.max(0, scrollY - clampedShift);
    }
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || !activeGlobalBackgroundImage) {
            dynamicBgImageSize = null;
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            dynamicBgStableMaxShift = 0;
            dynamicBgStableRenderWidth = 0;
            return;
        }

        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            if (cancelled) return;
            dynamicBgImageSize = {
                width: Math.max(img.naturalWidth || 1, 1),
                height: Math.max(img.naturalHeight || 1, 1)
            };
            updateDynamicBackgroundPosition();
        };
        img.onerror = () => {
            if (cancelled) return;
            dynamicBgImageSize = null;
            dynamicBgOffsetY = 0;
            dynamicBgMobileCompensateY = 0;
            dynamicBgCanLock = false;
            dynamicBgStableMaxShift = 0;
            dynamicBgStableRenderWidth = 0;
        };
        img.src = activeGlobalBackgroundImage;
        return () => {
            cancelled = true;
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || useMobileDynamicBackgroundStaticOverride) {
            return;
        }
        const update = () => updateDynamicBackgroundPosition();
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    });
    $effect(() => {
        width;
        dynamicBgImageSize;
        canUseDynamicBackgroundLock;
        updateDynamicBackgroundPosition();
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useMobileDefaultBackgroundCompensation || !activeGlobalBackgroundImage) {
            defaultBgImageSize = null;
            return;
        }

        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            if (cancelled) return;
            defaultBgImageSize = {
                width: Math.max(img.naturalWidth || 1, 1),
                height: Math.max(img.naturalHeight || 1, 1)
            };
        };
        img.onerror = () => {
            if (cancelled) return;
            defaultBgImageSize = null;
        };
        img.src = activeGlobalBackgroundImage;
        return () => {
            cancelled = true;
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useMobileDefaultBackgroundCompensation) {
            mobileDefaultBgStableViewportHeight = 0;
            return;
        }

        // Track width changes (orientation/device resize) to refresh stable viewport measurement.
        width;

        const getLayoutViewportHeight = () => {
            return Math.max(
                document.documentElement?.clientHeight || window.innerHeight || 0,
                1
            );
        };
        const updateHeight = () => {
            mobileDefaultBgStableViewportHeight = getLayoutViewportHeight();
        };
        const onResize = () => {
            updateHeight();
        };
        updateHeight();

        window.addEventListener('resize', onResize);
        window.addEventListener('orientationchange', onResize);

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('orientationchange', onResize);
        };
    });
    function updateDynamicForegroundPosition() {
        if (typeof window === 'undefined' || !canUseDynamicForegroundLock || !dynamicFgImageSize || dynamicFgImageSize.width <= 0 || dynamicFgImageSize.height <= 0) {
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            dynamicFgStableMaxShift = 0;
            dynamicFgStableRenderWidth = 0;
            return;
        }

        if (useMobileDynamicForegroundStaticOverride) {
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            dynamicFgStableMaxShift = 0;
            dynamicFgStableRenderWidth = 0;
            return;
        }

        const renderWidth = Math.max(width || window.innerWidth || 0, 1);
        const viewportHeight = Math.max(document.documentElement?.clientHeight || window.innerHeight || 0, 1);
        const scaledHeight = dynamicFgImageSize.height * (renderWidth / dynamicFgImageSize.width);
        if (!Number.isFinite(scaledHeight)) {
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            dynamicFgStableMaxShift = 0;
            dynamicFgStableRenderWidth = 0;
            return;
        }

        const scrollY = Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0);
        const maxShiftRaw = scaledHeight - viewportHeight;
        const isMobileFallback = useMobileDynamicForegroundStaticOverride;
        let maxShift = maxShiftRaw;

        if (isMobileFallback) {
            const widthChanged = dynamicFgStableRenderWidth <= 0 || Math.abs(renderWidth - dynamicFgStableRenderWidth) > 2;
            if (widthChanged) {
                dynamicFgStableRenderWidth = renderWidth;
                dynamicFgStableMaxShift = Math.max(maxShiftRaw, 0);
            }
            maxShift = Math.max(dynamicFgStableMaxShift, 0);
        } else {
            dynamicFgStableRenderWidth = 0;
            dynamicFgStableMaxShift = 0;
        }

        if (!Number.isFinite(maxShift) || maxShift <= 0) {
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            return;
        }

        dynamicFgCanLock = true;
        const clampedShift = Math.min(scrollY, maxShift);
        dynamicFgOffsetY = -clampedShift;
        dynamicFgMobileCompensateY = Math.max(0, scrollY - clampedShift);
    }
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicForegroundLock || !activeGlobalForegroundImage) {
            dynamicFgImageSize = null;
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            dynamicFgStableMaxShift = 0;
            dynamicFgStableRenderWidth = 0;
            return;
        }

        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            if (cancelled) return;
            dynamicFgImageSize = {
                width: Math.max(img.naturalWidth || 1, 1),
                height: Math.max(img.naturalHeight || 1, 1)
            };
            updateDynamicForegroundPosition();
        };
        img.onerror = () => {
            if (cancelled) return;
            dynamicFgImageSize = null;
            dynamicFgOffsetY = 0;
            dynamicFgMobileCompensateY = 0;
            dynamicFgCanLock = false;
            dynamicFgStableMaxShift = 0;
            dynamicFgStableRenderWidth = 0;
        };
        img.src = activeGlobalForegroundImage;
        return () => {
            cancelled = true;
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicForegroundLock || useMobileDynamicForegroundStaticOverride) {
            return;
        }
        const update = () => updateDynamicForegroundPosition();
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    });
    $effect(() => {
        width;
        dynamicFgImageSize;
        canUseDynamicForegroundLock;
        updateDynamicForegroundPosition();
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useMobileDefaultForegroundCompensation || !activeGlobalForegroundImage) {
            defaultFgImageSize = null;
            return;
        }

        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            if (cancelled) return;
            defaultFgImageSize = {
                width: Math.max(img.naturalWidth || 1, 1),
                height: Math.max(img.naturalHeight || 1, 1)
            };
        };
        img.onerror = () => {
            if (cancelled) return;
            defaultFgImageSize = null;
        };
        img.src = activeGlobalForegroundImage;
        return () => {
            cancelled = true;
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useMobileDefaultForegroundCompensation) {
            mobileDefaultFgStableViewportHeight = 0;
            return;
        }

        width;

        const getLayoutViewportHeight = () => {
            return Math.max(
                document.documentElement?.clientHeight || window.innerHeight || 0,
                1
            );
        };
        const updateHeight = () => {
            mobileDefaultFgStableViewportHeight = getLayoutViewportHeight();
        };
        const onResize = () => {
            updateHeight();
        };
        updateHeight();

        window.addEventListener('resize', onResize);
        window.addEventListener('orientationchange', onResize);

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('orientationchange', onResize);
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useMobilePointBarViewportCompensation || useFirefoxBottomPointBarStructuralFallback) {
            mobileViewportOffsetTop = 0;
            mobileViewportBottomDelta = 0;
            mobilePointBarStableLayoutHeight = 0;
            return;
        }

        // Keep a stable "max visual bottom" baseline to counter Firefox mobile
        // toolbar animation moving bottom-fixed bars upward temporarily.
        width;
        let stableVisualBottom = 0;
        const refreshStableVisualBottom = () => {
            const viewport = window.visualViewport;
            if (viewport) {
                const offsetTop = Math.max(viewport.offsetTop || 0, 0);
                stableVisualBottom = Math.max(offsetTop + viewport.height, 1);
            } else {
                stableVisualBottom = Math.max(
                    document.documentElement?.clientHeight || window.innerHeight || 0,
                    1
                );
            }
            mobilePointBarStableLayoutHeight = stableVisualBottom;
        };
        refreshStableVisualBottom();
        window.addEventListener('resize', refreshStableVisualBottom);
        window.addEventListener('orientationchange', refreshStableVisualBottom);

        const vv = window.visualViewport;
        const update = () => {
            const viewport = window.visualViewport;
            if (!viewport) {
                mobileViewportOffsetTop = 0;
                mobileViewportBottomDelta = 0;
                return;
            }
            const offsetTop = Math.max(viewport.offsetTop || 0, 0);
            const visualBottom = Math.max(offsetTop + (viewport.height || 0), 1);
            if (!Number.isFinite(stableVisualBottom) || stableVisualBottom <= 0) {
                stableVisualBottom = visualBottom;
            } else if (visualBottom > stableVisualBottom) {
                // Keep the largest seen visual bottom as baseline (toolbar hidden state).
                stableVisualBottom = visualBottom;
            }
            const bottomCompensation = Math.max(stableVisualBottom - visualBottom, 0);
            mobileViewportOffsetTop = Math.round(clampNumber(offsetTop, 0, 96));
            mobileViewportBottomDelta = Math.round(clampNumber(bottomCompensation, 0, 96));
            mobilePointBarStableLayoutHeight = stableVisualBottom;
        };
        update();
        let rafId = 0;
        const tick = () => {
            update();
            rafId = window.requestAnimationFrame(tick);
        };
        rafId = window.requestAnimationFrame(tick);

        vv?.addEventListener('resize', update);
        vv?.addEventListener('scroll', update);
        window.addEventListener('resize', update);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            vv?.removeEventListener('resize', update);
            vv?.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            window.removeEventListener('orientationchange', refreshStableVisualBottom);
            window.removeEventListener('resize', refreshStableVisualBottom);
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !useFirefoxBottomPointBarStructuralFallback) {
            mobileBottomPointBarDocTop = 0;
            return;
        }

        width;
        pointBarRenderHeight;
        const barMarginRaw = Number(app.styling.barMargin ?? 0);
        const barMargin = Number.isFinite(barMarginRaw) ? Math.max(barMarginRaw, 0) : 0;
        let rafId = 0;
        const computeTargetTop = () => {
            const viewport = window.visualViewport;
            const scrollTop = Math.max(window.scrollY || window.pageYOffset || document.documentElement?.scrollTop || 0, 0);
            let viewportTop = scrollTop;
            let viewportHeight = Math.max(window.innerHeight || document.documentElement?.clientHeight || 0, 1);
            if (viewport) {
                const vvPageTop = Number((viewport as { pageTop?: number }).pageTop);
                const vvOffsetTop = Number(viewport.offsetTop || 0);
                viewportTop = Number.isFinite(vvPageTop)
                    ? Math.max(vvPageTop, 0)
                    : Math.max(scrollTop + Math.max(vvOffsetTop, 0), 0);
                viewportHeight = Math.max(viewport.height || viewportHeight, 1);
            }
            const barHeight = Math.max(Number(pointBarRenderHeight) || 56, 1);
            return Math.max(viewportTop + viewportHeight - barHeight - (barMargin * 2), 0);
        };
        const update = () => {
            const targetTop = computeTargetTop();
            const snappedTop = Math.round(targetTop);
            if (mobileBottomPointBarDocTop !== snappedTop) {
                mobileBottomPointBarDocTop = snappedTop;
            }
        };
        const tick = () => {
            update();
            rafId = window.requestAnimationFrame(tick);
        };

        update();
        rafId = window.requestAnimationFrame(tick);
        const vv = window.visualViewport;
        vv?.addEventListener('resize', update);
        vv?.addEventListener('scroll', update);
        window.addEventListener('resize', update);
        window.addEventListener('orientationchange', update);
        window.addEventListener('scroll', update, { passive: true });

        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            vv?.removeEventListener('resize', update);
            vv?.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            window.removeEventListener('orientationchange', update);
            window.removeEventListener('scroll', update);
        };
    });

    function getOptionBool(value: any, fallback = true): boolean {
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

    let background = $derived.by(() => {
        let styles: string[] = [];
        styles.push('height: auto;');
        styles.push('min-height: 100vh;');
        styles.push('min-height: 100lvh;');
        const bgVignette = buildVignetteInsetShadow(app.styling, 'bg', { viewportWidth: width });
        const bgMask = getOptionBool(app.styling.bgVignetteAffectText, true) ? buildVignetteMaskImage(app.styling, 'bg', { viewportWidth: width }) : '';
        const bgMaskComposite = getVignetteMaskComposite(app.styling, 'bg');
        const bgOverlayCss = buildVignetteOverlayLayerCss(app.styling, 'bg', {
            viewportWidth: width,
            size: '100% 100%',
            position: '0 0'
        });
        styles.push('isolation: isolate;');

        const nineSliceBg = useBaseNineSliceBackground
            ? buildNineSliceBackgroundStyle(app.styling, 'bg', { scaleBase: `${Math.max(width || 0, 1)}px` })
            : '';
        if (nineSliceBg) {
            styles.push(nineSliceBg);
        } else {
            if (activeGlobalBackgroundImage && !useMobileDefaultBackgroundCompensation) {
                styles.push(`background-image: url('${activeGlobalBackgroundImage}');`);
            }
            const backgroundFillCss = toBackgroundFillCss(app.styling.backgroundColor);
            if (backgroundFillCss && !useMobileDefaultBackgroundCompensation) {
                styles.push(backgroundFillCss);
            }
            if (activeGlobalBackgroundRepeat) {
                styles.push(`background-repeat: repeat;`);
                if (activeGlobalBackgroundTileSize > 0) {
                    if (activeGlobalBackgroundTileScale) {
                        styles.push(`background-size: calc(${activeGlobalBackgroundTileSize} / 1920 * 100%);`);
                    } else {
                        styles.push(`background-size: ${activeGlobalBackgroundTileSize}px;`);
                    }
                }
                styles.push(`background-position: ${activeGlobalBackgroundTileShiftX}px ${activeGlobalBackgroundTileShiftY}px;`);
                if (activeGlobalBackgroundDynamicFollow) {
                    styles.push('background-attachment: scroll;');
                }
            } else if (activeGlobalBackgroundFitIn) {
                styles.push('background-repeat: no-repeat;');
                if (useMobileFitInAutoExpandMode) {
                    // Mobile: stretch to both viewport dimensions so full image remains visible.
                    styles.push(`background-size: 100% 100%;`);
                    styles.push('background-position: center center;');
                } else {
                    styles.push(`background-size: 100% 100%;`);
                    styles.push('background-position: center top;');
                }
            } else if (canUseDynamicBackgroundLock && useMobileDynamicBackgroundStaticOverride) {
                // Mobile fallback: keep dynamic-follow static to avoid post-scroll snap/jump.
                styles.push('background-repeat: no-repeat;');
                styles.push('background-size: 100% auto;');
                styles.push('background-attachment: scroll;');
                styles.push('background-position: center top;');
            } else if (canUseDynamicBackgroundLock && dynamicBgCanLock) {
                styles.push('background-repeat: no-repeat;');
                styles.push('background-size: 100% auto;');
                styles.push('background-attachment: fixed;');
                styles.push(`background-position: center ${dynamicBgOffsetY}px;`);
            } else {
                if (useMobileDefaultBackgroundCompensation) {
                    // Default mobile background is rendered in a dedicated fixed layer to avoid
                    // scroll-linked jitter from URL-bar viewport animation.
                    styles.push('background-image: none;');
                } else {
                    styles.push(`background-size: cover;`);
                    styles.push('background-attachment: fixed;');
                    styles.push('background-position: center top;');
                }
            }
        }
        if (bgVignette && !bgOverlayCss) {
            styles.push(`box-shadow: ${bgVignette};`);
        }
        if (bgMask) {
            styles.push(`-webkit-mask-image: ${bgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${bgMaskComposite.webkit};`);
            styles.push(`mask-image: ${bgMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${bgMaskComposite.standard};`);
        }
        if (pointBarIsOn) {
            styles.push(`padding-bottom: ${pointBarReservedSpacePx}px;`);
        }

        if(app.useVW) {
            styles.push(`font-size: 0.835vw;`);
        }
        
        return styles.join(' '); 
    });
    let globalBackgroundOverlay = $derived.by(() => {
        const overlayCss = buildVignetteOverlayLayerCss(app.styling, 'bg', {
            viewportWidth: width,
            size: '100% 100%',
            position: '0 0'
        });
        if (!overlayCss) return '';
        return [
            'position: absolute;',
            'inset: 0;',
            'pointer-events: none;',
            'z-index: 0;',
            overlayCss
        ].join(' ');
    });
    let mobileDefaultBackgroundLayer = $derived.by(() => {
        if (!useMobileDefaultBackgroundCompensation || !activeGlobalBackgroundImage) return '';

        const styles: string[] = [];
        styles.push('position: fixed;');
        if (useMobileBackgroundAutoExpand) {
            styles.push('top: 0; left: 0; width: 100%;');
            styles.push('height: 100lvh; min-height: 100vh;');
        } else {
            styles.push('inset: 0;');
        }
        styles.push('pointer-events: none;');
        styles.push('z-index: 0;');
        styles.push(`background-image: url('${activeGlobalBackgroundImage}');`);
        const backgroundFillCss = toBackgroundFillCss(app.styling.backgroundColor);
        if (backgroundFillCss) styles.push(backgroundFillCss);
        styles.push('background-repeat: no-repeat;');
        styles.push('background-position: center top;');
        if (useMobileFitInAutoExpandMode) {
            styles.push('background-size: 100% 100%;');
        } else if (useMobileBackgroundAutoExpand) {
            styles.push('background-size: cover;');
        } else {
            const viewportWidth = Math.max(width || window.innerWidth || 0, 1);
            const viewportHeight = Math.max(
                mobileDefaultBgStableViewportHeight || document.documentElement?.clientHeight || window.innerHeight || 0,
                1
            );
            if (defaultBgImageSize && defaultBgImageSize.width > 0 && defaultBgImageSize.height > 0) {
                const scale = Math.max(viewportWidth / defaultBgImageSize.width, viewportHeight / defaultBgImageSize.height);
                const bgWidth = Math.max(1, Math.round(defaultBgImageSize.width * scale));
                const bgHeight = Math.max(1, Math.round(defaultBgImageSize.height * scale));
                styles.push(`background-size: ${bgWidth}px ${bgHeight}px;`);
            } else {
                styles.push('background-size: cover;');
            }
        }
        styles.push('transform: translateZ(0);');
        styles.push('backface-visibility: hidden;');
        return styles.join(' ');
    });
    let mobileDefaultForegroundLayer = $derived.by(() => {
        if (!useMobileDefaultForegroundCompensation || !activeGlobalForegroundImage || !globalForegroundStyle) return '';

        const styles: string[] = [];
        styles.push('position: fixed;');
        if (useMobileForegroundAutoExpand) {
            styles.push('top: 0; left: 0; width: 100%;');
            styles.push('height: 100lvh; min-height: 100vh;');
        } else {
            styles.push('inset: 0;');
        }
        styles.push('pointer-events: none;');
        styles.push('z-index: 60;');
        styles.push(`background-image: url('${activeGlobalForegroundImage}');`);
        if (globalForegroundColorEnabled) {
            const fillCss = toBackgroundFillCss(globalForegroundStyle.backgroundColor);
            if (fillCss) styles.push(fillCss);
        }
        styles.push('background-repeat: no-repeat;');
        styles.push('background-position: center top;');
        if (useMobileForegroundFitInAutoExpandMode) {
            styles.push('background-size: 100% 100%;');
        } else if (useMobileForegroundAutoExpand) {
            styles.push('background-size: cover;');
        } else {
            const viewportWidth = Math.max(width || window.innerWidth || 0, 1);
            const viewportHeight = Math.max(
                mobileDefaultFgStableViewportHeight || document.documentElement?.clientHeight || window.innerHeight || 0,
                1
            );
            if (defaultFgImageSize && defaultFgImageSize.width > 0 && defaultFgImageSize.height > 0) {
                const scale = Math.max(viewportWidth / defaultFgImageSize.width, viewportHeight / defaultFgImageSize.height);
                const fgWidth = Math.max(1, Math.round(defaultFgImageSize.width * scale));
                const fgHeight = Math.max(1, Math.round(defaultFgImageSize.height * scale));
                styles.push(`background-size: ${fgWidth}px ${fgHeight}px;`);
            } else {
                styles.push('background-size: cover;');
            }
        }
        styles.push('transform: translateZ(0);');
        styles.push('backface-visibility: hidden;');
        return styles.join(' ');
    });
    let globalForegroundStyles = $derived.by(() => {
        if (!globalForegroundStyle) return { layer: '', overlay: '' };
        const fgVignetteOn = getOptionBool(globalForegroundStyle.bgVignetteIsOn, false);
        const hasForeground = !!activeGlobalForegroundImage
            || globalForegroundColorEnabled
            || getOptionBool(globalForegroundStyle.bgNineSliceIsOn, false)
            || fgVignetteOn;
        if (!hasForeground) return { layer: '', overlay: '' };

        const styles: string[] = [
            'position: absolute;',
            'inset: 0;',
            'pointer-events: none;',
            'z-index: 60;'
        ];

        const fgNineSlice = useForegroundNineSliceBackground
            ? buildNineSliceBackgroundStyle(globalForegroundStyle, 'bg', { scaleBase: `${Math.max(width || 0, 1)}px` })
            : '';
        if (fgNineSlice) {
            styles.push(fgNineSlice);
        } else {
            if (activeGlobalForegroundImage && !useMobileDefaultForegroundCompensation) {
                styles.push(`background-image: url('${activeGlobalForegroundImage}');`);
            }
            if (globalForegroundColorEnabled && !useMobileDefaultForegroundCompensation) {
                const globalForegroundFillCss = toBackgroundFillCss(globalForegroundStyle.backgroundColor);
                if (globalForegroundFillCss) {
                    styles.push(globalForegroundFillCss);
                }
            }
            if (activeGlobalForegroundRepeat) {
                styles.push('background-repeat: repeat;');
                if (activeGlobalForegroundTileSize > 0) {
                    if (activeGlobalForegroundTileScale) {
                        styles.push(`background-size: calc(${activeGlobalForegroundTileSize} / 1920 * 100%);`);
                    } else {
                        styles.push(`background-size: ${activeGlobalForegroundTileSize}px;`);
                    }
                } else {
                    styles.push('background-size: auto;');
                }
                styles.push(`background-position: ${activeGlobalForegroundTileShiftX}px ${activeGlobalForegroundTileShiftY}px;`);
                if (activeGlobalForegroundDynamicFollow) {
                    styles.push('background-attachment: scroll;');
                }
            } else if (activeGlobalForegroundFitIn) {
                styles.push('background-repeat: no-repeat;');
                if (useMobileForegroundFitInAutoExpandMode) {
                    styles.push('background-size: 100% 100%;');
                    styles.push('background-position: center center;');
                } else {
                    styles.push('background-size: 100% 100%;');
                    styles.push('background-position: center top;');
                }
            } else if (canUseDynamicForegroundLock && useMobileDynamicForegroundStaticOverride) {
                styles.push('background-repeat: no-repeat;');
                styles.push('background-size: 100% auto;');
                styles.push('background-attachment: scroll;');
                styles.push('background-position: center top;');
            } else if (canUseDynamicForegroundLock && dynamicFgCanLock) {
                styles.push('background-repeat: no-repeat;');
                styles.push('background-size: 100% auto;');
                styles.push('background-attachment: fixed;');
                styles.push(`background-position: center ${dynamicFgOffsetY}px;`);
            } else {
                if (useMobileDefaultForegroundCompensation) {
                    styles.push('background-image: none;');
                } else {
                    styles.push('background-size: cover;');
                    styles.push('background-attachment: fixed;');
                    styles.push('background-position: center top;');
                }
            }
        }
        const fgVignette = buildVignetteInsetShadow(globalForegroundStyle, 'bg', { viewportWidth: width });
        const fgMask = getOptionBool(globalForegroundStyle.bgVignetteAffectText, true)
            ? buildVignetteMaskImage(globalForegroundStyle, 'bg', { viewportWidth: width })
            : '';
        const fgMaskComposite = getVignetteMaskComposite(globalForegroundStyle, 'bg');
        const fgOverlayCss = buildVignetteOverlayLayerCss(globalForegroundStyle, 'bg', {
            viewportWidth: width,
            size: '100% 100%',
            position: '0 0'
        });
        if (fgVignette && !fgOverlayCss) {
            styles.push(`box-shadow: ${fgVignette};`);
        }
        if (fgMask) {
            styles.push(`-webkit-mask-image: ${fgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${fgMaskComposite.webkit};`);
            styles.push(`mask-image: ${fgMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${fgMaskComposite.standard};`);
        }
        const overlay = fgOverlayCss
            ? [
                'position: absolute;',
                'inset: 0;',
                'pointer-events: none;',
                'z-index: 61;',
                fgOverlayCss
            ].join(' ')
            : '';

        return { layer: styles.join(' '), overlay };
    });
    let globalForegroundLayer = $derived.by(() => globalForegroundStyles.layer);
    let globalForegroundOverlay = $derived.by(() => globalForegroundStyles.overlay);
    let mainStyle = $derived.by(() => {
        let styles: string[] = [];
        styles.push('position: relative;');
        styles.push('z-index: 1;');
        styles.push('height: auto;');
        styles.push('min-height: 100vh;');
        styles.push('min-height: 100lvh;');

        if (app.showMusicPlayer) {
            styles.push(`padding-top: 32px;`);
        }

        return styles.join(' ');
    });
    let bgmTime = $derived.by(() => {
        return `${calTime(bgmVariables.curBgmTime)} | ${calTime(bgmVariables.curBgmLength)}`;
    });
    let curBgmTime = $state(0);
    let curVolume = $state(100);
    let isChangingVol = $state(false);

    $effect(() => {
        if (!bgmVariables.isSeeking) {
            curBgmTime = bgmVariables.curBgmTime;
        }
    });

    $effect(() => {
        if (!isChangingVol) {
            curVolume = app.curVolume;
        }
    });

    function buildContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (!canShowBuildFormButton) {
            return;
        }
        currentDialog = 'appBuildForm';
    }

    function calTime(num: number) {
        const h = Math.floor(num / 3600);
        const m = Math.floor((num % 3600) / 60);
        const s = Math.floor(num % 60);
        const rm = String(m).padStart(2, '0');
        const rs = String(s).padStart(2, '0');

        return h > 0 ? `${h}:${rm}:${rs}` : `${rm}:${rs}`;
    }

    function toggleTheme() {
        const t = localStorage.getItem('theme') as string;
        const nextTheme: 'dark' | 'light' = t === 'dark' ? 'light' : 'dark';
        currentTheme.value = nextTheme;
        let themeDarkLink: HTMLLinkElement | null = document.head.querySelector('#theme-dark');
        let themeLightLink: HTMLLinkElement | null = document.head.querySelector('#theme-light');

        if (nextTheme === 'dark') {
            if (themeDarkLink) themeDarkLink.media = 'all';
            if (themeLightLink) themeLightLink.media = 'not all';
        } else {
            if (themeDarkLink) themeDarkLink.media = 'not all';
            if (themeLightLink) themeLightLink.media = 'all';
        }
        applyThemeVariables(nextTheme);
        localStorage.setItem('theme', nextTheme);
    }

    function handlePlayButton() {
        const player = get(musicPlayer);
        if (player) {
            if (bgmVariables.bgmIsPlaying) {
                player.pause();
                bgmVariables.bgmIsPlaying = false;

                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }
            } else {
                let bgmTime = 0;
                let checkTime = 0;

                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }

                player.play();
                bgmVariables.bgmIsPlaying = true;
                bgmVariables.bgmPlayInterval = window.setInterval(() => {
                    if (!bgmVariables.isSeeking && player.isPlaying()) {
                        const curTime = Math.floor(player.getCurrentTime());

                        if (curTime !== bgmVariables.curBgmTime) {
                            if (bgmTime !== curTime) {
                                bgmVariables.curBgmTime = curTime
                            } else {
                                checkTime++;
                                if (checkTime > bgmVariables.curBgmLength) checkTime = 1;
                                bgmVariables.curBgmTime = checkTime;
                            }
                        } else {
                            bgmTime = curTime;
                            checkTime = curTime + 1;
                            bgmVariables.curBgmTime = checkTime;
                        }
                    }
                }, 1000);
            }
        }
    }

    function handleStopButton() {
        const player = get(musicPlayer);

        if (player && bgmVariables.bgmIsPlaying) {
            player.stop();
            bgmVariables.bgmIsPlaying = false;
            bgmVariables.curBgmTime = 0;
            
            if (bgmVariables.bgmPlayInterval !== 0) {
                clearInterval(bgmVariables.bgmPlayInterval);
                bgmVariables.bgmPlayInterval = 0;
            }
        }
    }

    function handleMuteButton() {
        const player = get(musicPlayer);

        app.isMute = !app.isMute;
        if (player) {
            if (app.isMute) {
                player.mute();
            } else {
                player.unMute();
            }
        }
    }

    function handlePlaybarDown() {
        const player = get(musicPlayer);
        
        if (player && bgmVariables.bgmIsPlaying) {
            bgmVariables.isSeeking = true;
        }
    }

    function handlePlaybarUp() {
        if (bgmVariables.bgmIsPlaying) {
            const player = get(musicPlayer);

            if (player && player.seekTo?.(curBgmTime)) {
                bgmVariables.curBgmTime = curBgmTime;
            }
            bgmVariables.isSeeking = false;
        }
        (document.activeElement as HTMLElement)?.blur();
    }

    function handleVolumebarDown() {
        isChangingVol = true;
    }

    function handleVolumebarUp() {
        const player = get(musicPlayer);

        app.curVolume = curVolume;
        if (player) {
            player.setVolume(curVolume);
        }
        isChangingVol = false;
        (document.activeElement as HTMLElement)?.blur();
    }

    // Playlist integration for uploaded music tracks
    let playlistIndex = $state(0);
    let playlistAudio: HTMLAudioElement | null = null;
    let playlistYoutubePlayer: any = null;
    let playlistYoutubeInitPromise: Promise<any> | null = null;
    let playlistActiveSourceType = $state<'audio' | 'youtube'>('audio');
    let playlistIgnoreYoutubeEndedUntil = 0;

    function getPlaylistTracks() {
        return app.musicSettings?.tracks ?? [];
    }

    function getPlaylistTrackSourceType(track: any): 'audio' | 'youtube' {
        if (track?.sourceType === 'audio' || track?.sourceType === 'youtube') return track.sourceType;
        return extractYouTubeVideoId(track?.data ?? '') ? 'youtube' : 'audio';
    }

    function normalizePlaylistTrackData(track: any): string {
        const sourceType = getPlaylistTrackSourceType(track);
        const rawData = String(track?.data ?? '').trim();
        if (sourceType === 'youtube') {
            return extractYouTubeVideoId(rawData) || rawData;
        }
        return rawData;
    }

    async function ensurePlaylistYoutubePlayer() {
        if (playlistYoutubePlayer) return playlistYoutubePlayer;
        if (playlistYoutubeInitPromise) return playlistYoutubeInitPromise;
        playlistYoutubeInitPromise = new Promise(async (resolve) => {
            const YT = await loadYouTubeAPI();
            const existingPlayer = get(bgmPlayer) as any;
            if (existingPlayer?.destroy) {
                try {
                    existingPlayer.destroy();
                } catch (_error) {
                    // Ignore destroy failures.
                }
            }
            const player = new YT.Player('bgm-player', {
                width: 0,
                height: 0,
                events: {
                    onReady: () => {
                        playlistYoutubePlayer = player;
                        bgmPlayer.set(player);
                        resolve(player);
                    },
                    onStateChange: (event: any) => {
                        if (playlistActiveSourceType !== 'youtube') return;
                        if (Date.now() < playlistIgnoreYoutubeEndedUntil) return;
                        if (event?.data === YT.PlayerState.ENDED) {
                            onPlaylistTrackEnded();
                        }
                    }
                }
            });
        });
        const readyPlayer = await playlistYoutubeInitPromise;
        playlistYoutubeInitPromise = null;
        return readyPlayer;
    }

    function stopPlaylistAudioTrack() {
        if (!playlistAudio) return;
        playlistAudio.pause();
        playlistAudio.removeEventListener('ended', onPlaylistTrackEnded);
        playlistAudio = null;
    }

    function stopPlaylistYoutubeTrack() {
        if (!playlistYoutubePlayer || typeof playlistYoutubePlayer.stopVideo !== 'function') return;
        try {
            playlistYoutubePlayer.stopVideo();
        } catch (_error) {
            // Ignore stop failures.
        }
    }

    function startPlaylistProgressTicker(getCurrentTime: () => number, getDuration: () => number, isPlaying: () => boolean) {
        if (bgmVariables.bgmPlayInterval !== 0) {
            clearInterval(bgmVariables.bgmPlayInterval);
        }
        bgmVariables.bgmPlayInterval = window.setInterval(() => {
            if (!bgmVariables.isSeeking && isPlaying()) {
                const current = Number(getCurrentTime());
                const duration = Number(getDuration());
                if (Number.isFinite(current) && current >= 0) {
                    bgmVariables.curBgmTime = Math.floor(current);
                }
                if (Number.isFinite(duration) && duration > 0) {
                    bgmVariables.curBgmLength = Math.floor(duration);
                }
            }
        }, 1000);
    }

    function startPlaylist() {
        const tracks = getPlaylistTracks();
        if (tracks.length === 0) return;

        const mode = app.musicSettings?.playbackMode ?? 'loop-all';
        if (mode === 'shuffle') {
            playlistIndex = Math.floor(Math.random() * tracks.length);
        } else {
            playlistIndex = 0;
        }
        void loadPlaylistTrack(playlistIndex);
    }

    async function loadPlaylistTrack(index: number) {
        const tracks = getPlaylistTracks();
        if (index < 0 || index >= tracks.length) return;

        const track = tracks[index];
        if (!track) return;
        const sourceType = getPlaylistTrackSourceType(track);
        const trackData = normalizePlaylistTrackData(track);
        if (!trackData) return;

        track.sourceType = sourceType;
        track.data = trackData;
        playlistActiveSourceType = sourceType;

        if (sourceType === 'youtube') {
            stopPlaylistAudioTrack();
            const mode = app.musicSettings?.playbackMode ?? 'loop-all';
            const loopThisVideo = mode === 'loop-one';
            const player = await ensurePlaylistYoutubePlayer();
            const wrapped = wrapYoutubePlayer(player);
            musicPlayer.set(wrapped);
            wrapped.load(trackData, { loop: loopThisVideo });
            const mixedVolume = Math.max(0, Math.min(100, (track.volume ?? 100) * (app.curVolume / 100)));
            wrapped.setVolume(mixedVolume);
            if (app.isMute) wrapped.mute();
            else wrapped.unMute();
            if (typeof player.setPlaybackRate === 'function') {
                try {
                    player.setPlaybackRate(track.pitch ?? 1);
                } catch (_error) {
                    // Ignore unsupported playback rates.
                }
            }
            app.showMusicPlayer = true;
            bgmVariables.bgmTitle = track.name || `YouTube ${trackData}`;
            bgmVariables.curBgmTime = 0;
            playlistIgnoreYoutubeEndedUntil = Date.now() + 450;
            Promise.resolve(wrapped.play())
                .then(() => {
                    bgmVariables.bgmIsPlaying = true;
                    startPlaylistProgressTicker(
                        () => wrapped.getCurrentTime(),
                        () => wrapped.getDuration(),
                        () => wrapped.isPlaying()
                    );
                })
                .catch((e) => console.warn('Playlist YouTube playback failed:', e));
            return;
        }

        stopPlaylistYoutubeTrack();
        stopPlaylistAudioTrack();
        playlistAudio = new Audio(trackData);
        playlistAudio.volume = Math.max(0, Math.min(1, (track.volume ?? 100) / 100 * (app.curVolume / 100)));
        playlistAudio.playbackRate = track.pitch ?? 1.0;
        playlistAudio.addEventListener('ended', onPlaylistTrackEnded);

        const wrapped = wrapAudioPlayer(playlistAudio);
        musicPlayer.set(wrapped);

        app.showMusicPlayer = true;
        bgmVariables.bgmTitle = track.name;
        bgmVariables.curBgmTime = 0;

        playlistAudio.play().then(() => {
            bgmVariables.bgmIsPlaying = true;
            startPlaylistProgressTicker(
                () => playlistAudio?.currentTime ?? 0,
                () => playlistAudio?.duration ?? 0,
                () => !!playlistAudio && !playlistAudio.paused
            );
        }).catch(e => console.warn('Playlist playback failed:', e));
    }

    function onPlaylistTrackEnded() {
        const tracks = getPlaylistTracks();
        const mode = app.musicSettings?.playbackMode ?? 'loop-all';

        if (mode === 'loop-one') {
            void loadPlaylistTrack(playlistIndex);
        } else if (mode === 'shuffle') {
            playlistIndex = Math.floor(Math.random() * tracks.length);
            void loadPlaylistTrack(playlistIndex);
        } else if (mode === 'loop-all') {
            playlistIndex = (playlistIndex + 1) % tracks.length;
            void loadPlaylistTrack(playlistIndex);
        } else {
            // ordered - stop at end
            if (playlistIndex + 1 < tracks.length) {
                playlistIndex++;
                void loadPlaylistTrack(playlistIndex);
            } else {
                bgmVariables.bgmIsPlaying = false;
                if (bgmVariables.bgmPlayInterval !== 0) {
                    clearInterval(bgmVariables.bgmPlayInterval);
                    bgmVariables.bgmPlayInterval = 0;
                }
            }
        }
    }

    // Auto-play on mount if configured
    $effect(() => {
        if (app.musicSettings?.autoPlay && getPlaylistTracks().length > 0 && !bgmVariables.isBgmInit) {
            bgmVariables.isBgmInit = true;
            startPlaylist();
        }
    });

</script>

<style>
    :global(.icc-foreground-layer),
    :global(.icc-foreground-overlay) {
        pointer-events: none !important;
        touch-action: none !important;
    }
</style>

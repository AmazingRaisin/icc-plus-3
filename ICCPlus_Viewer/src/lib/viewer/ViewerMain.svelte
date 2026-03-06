<div bind:clientWidth={width} bind:this={thisDiv} class="ab-0" style={background}>
    <div class="fadeOverlay" style={fadeStyle}></div>
    {#if !isPlayableSite}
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
    {/if}
    <Drawer bind:open={menuOpen} style="top: 0;" variant="modal">
        <Content class="navigation-drawer">
            <List>
                <Item onSMUIAction={() => menuOpen = false} class="my-0">
                    <Graphic class="mdi mdi-chevron-left" />
                    <Text class="w-100 list-text text-center">Close Menu</Text>
                </Item>
                <Separator class="my-3" />
                <Item onSMUIAction={toggleTheme} class="my-0">
                    <Graphic class="mdi mdi-theme-light-dark" />
                    <Text class="w-100 list-text text-center">Toogle Dark/Light Theme</Text>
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
    <Scrim />
    <div class="s-main" style={mainStyle}>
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
            <TopAppBar class="pointBar" style={pointBar} variant="fixed" color="secondary" >
                <AppBarRow class="justify-center" style={pointBarRowStyle}>
                    {#if !isPlayableSite}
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
                    {/if}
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
                    {#if !isPlayableSite}
                        <AppBarSection class="py-0 justify-center pointbar-side-slot">
                            {#if app.backpack.length > 0 && ((typeof app.hideBackpackBtn === "undefined" || app.hideBackpackBtn === 0) || (app.hideBackpackBtn > 0 && app.hideBackpackBtn === app.btnBackpackIsOn))}
                                <IconButton class="pointbar-icons" onclickcapture={() => currentDialog = 'dlgBackpack'} aria-label="Open Backpack Window" style={pointBarIcon}>
                                    <i class="mdi mdi-checkbox-marked-circle-outline"></i>
                                </IconButton>
                            {/if}
                        </AppBarSection>
                    {/if}
                </AppBarRow>
            </TopAppBar>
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
    import { app as appRaw, currentComponent, currentTheme, dlgVariables, bgmVariables, downloadAsImage, loadFromDisk, cleanActivated, checkPointEnable, hexToRgba, musicPlayer, wordDialog, imgDialog, isElementVisible, wrapAudioPlayer, getExpressionProxy } from '$lib/store/store.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import AppBuildForm from './AppBuildForm.svelte';
    import AppGlobalSettings from './AppGlobalSettings.svelte';
    import AppPointBar from './AppPointBar.svelte';
    import AppSaveLoad from './AppSaveLoad.svelte';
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
    const isPlayableSite = typeof window !== 'undefined' && Boolean((window as any).__ICCPLUS_PLAYABLE_SITE__);
    
    let menuOpen = $state(false);
    let topPointBar = $state(false);
    let app = $derived(getExpressionProxy(appRaw));
    let currentDialog = $state<'none' | 'appSaveLoad' | 'dlgBackpack' | 'appGlobalSettings' | 'appBuildForm' | 'appSearchForm' | 'dlgCommon'>('none');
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
    let fadeStyle = $derived(`opacity: ${app.fadeTransitionIsOn ? 1 : 0}; transition: opacity ${app.fadeTransitionTime}s ease-out; background-color: ${hexToRgba(app.fadeTransitionColor)}; pointer-events: ${app.fadeTransitionIsOn ? 'auto' : 'none'}; cursor: ${app.fadeTransitionIsOn ? 'none' : 'auto'};`);
    let width = $state(0);
    let dynamicBgImageSize = $state<{ width: number; height: number } | null>(null);
    let dynamicBgOffsetY = $state(0);
    let dynamicBgCanLock = $state(false);
    let thisDiv = $state<HTMLDivElement>();
    let mainDiv = $state<HTMLDivElement>();
    
    let valueTypeFiles: FileList | null = $state(null);
    let fileInput = $state<HTMLInputElement>();
    
    let hasVisiblePointTypes = $derived(app.pointTypes.some(point => checkPointEnable(point)));
    let pointBarIsOn = $derived(isPlayableSite ? hasVisiblePointTypes : (app.pointTypes.length > 0 || app.backpack.length > 0 || app.importedChoicesIsOpen));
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
        const pointBarNineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'barBg', { scaleBase: `${pointBarScaleBaseWidth}px` });
        let s = `${!pointBarNineSliceBg ? `background-color: ${hexToRgba(app.styling.barBackgroundColor)}; ` : ''}margin:${app.styling.barMargin}px; padding:${app.styling.barPadding}px; height:${pointBarRenderHeight}px; min-height:${pointBarRenderHeight}px; ${pointBarPosition}`;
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
        if (pointBarBgOffsetY !== 0) {
            s += ` transform: translateY(${pointBarBgOffsetY}px);`;
        }
        return s;
    });
    let pointBarText = $derived(`color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: ${app.styling.barTextSize}px;`);
    let pointBarIcon = $derived(`color: ${hexToRgba(app.styling.barIconColor)};`);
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
    let canUseDynamicBackgroundFollow = $derived.by(() => {
        return !!(
            app.styling.isBackgroundDynamicFollow &&
            app.styling.backgroundImage &&
            !app.styling.isBackgroundFitIn &&
            !app.styling.bgNineSliceIsOn
        );
    });
    let canUseDynamicBackgroundLock = $derived(canUseDynamicBackgroundFollow && !app.styling.isBackgroundRepeat);
    function updateDynamicBackgroundPosition() {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || !dynamicBgImageSize || dynamicBgImageSize.width <= 0 || dynamicBgImageSize.height <= 0) {
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
            return;
        }

        const renderWidth = Math.max(width || window.innerWidth || 0, 1);
        const viewportHeight = Math.max(window.innerHeight || 0, 1);
        const scaledHeight = dynamicBgImageSize.height * (renderWidth / dynamicBgImageSize.width);
        if (!Number.isFinite(scaledHeight) || scaledHeight <= viewportHeight) {
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
            return;
        }

        dynamicBgCanLock = true;
        const maxShift = scaledHeight - viewportHeight;
        const scrollY = Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0);
        dynamicBgOffsetY = -Math.min(scrollY, maxShift);
    }
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || !app.styling.backgroundImage) {
            dynamicBgImageSize = null;
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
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
            dynamicBgCanLock = false;
        };
        img.src = app.styling.backgroundImage;
        return () => {
            cancelled = true;
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock) {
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
    let background = $derived.by(() => {
        let styles: string[] = [];

        const nineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'bg', { scaleBase: `${Math.max(width || 0, 1)}px` });
        if (nineSliceBg) {
            styles.push(nineSliceBg);
        } else {
            if (app.styling.backgroundImage) {
                styles.push(`background-image: url('${app.styling.backgroundImage}');`);
            }
            styles.push(`background-color: ${hexToRgba(app.styling.backgroundColor)};`);
            if (app.styling.isBackgroundRepeat) {
                styles.push(`background-repeat: repeat;`);
                if (app.styling.bgTileSize && app.styling.bgTileSize > 0) {
                    if (app.styling.bgTileScale) {
                        styles.push(`background-size: calc(${app.styling.bgTileSize} / 1920 * 100%);`);
                    } else {
                        styles.push(`background-size: ${app.styling.bgTileSize}px;`);
                    }
                }
                if (app.styling.bgTileShiftX || app.styling.bgTileShiftY) {
                    styles.push(`background-position: ${app.styling.bgTileShiftX ?? 0}px ${app.styling.bgTileShiftY ?? 0}px;`);
                }
                if (app.styling.isBackgroundDynamicFollow) {
                    styles.push('background-attachment: scroll;');
                }
            } else if (app.styling.isBackgroundFitIn) {
                styles.push(`background-size: 100% 100%;`);
            } else if (canUseDynamicBackgroundLock && dynamicBgCanLock) {
                styles.push('background-repeat: no-repeat;');
                styles.push('background-size: 100% auto;');
                styles.push('background-attachment: fixed;');
                styles.push(`background-position: center ${dynamicBgOffsetY}px;`);
            } else {
                styles.push(`background-size: cover;`);
            }
        }
        if (pointBarIsOn) {
            styles.push(`padding-bottom: ${pointBarReservedSpacePx}px;`);
        }

        if(app.useVW) {
            styles.push(`font-size: 0.835vw;`);
        }
        
        return styles.join(' '); 
    });
    let mainStyle = $derived.by(() => {
        let styles: string[] = [];

        if (app.styling.bgNineSliceIsOn) {
            // Allow the root background to extend with content height when 9-slice is used.
            styles.push(`height: auto; min-height: 100%;`);
        }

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
        currentTheme.value = t === 'dark' ? 'light' : 'dark';
        let themeDarkLink: HTMLLinkElement | null = document.head.querySelector('#theme-dark');
        let themeLightLink: HTMLLinkElement | null = document.head.querySelector('#theme-light');

        if (currentTheme.value === 'dark') {
            if (themeDarkLink) {
                themeDarkLink.media='screen and (prefers-color-scheme: light)';
            }
            if (themeLightLink) {
                themeLightLink.media='screen and (prefers-color-scheme: dark)';
            }
        } else {
            if (themeDarkLink) {
                themeDarkLink.media='screen and (prefers-color-scheme: dark)';
            }
            if (themeLightLink) {
                themeLightLink.media='screen and (prefers-color-scheme: light)';
            }
        }
        localStorage.setItem('theme', currentTheme.value);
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

    function getPlaylistTracks() {
        return app.musicSettings?.tracks ?? [];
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
        loadPlaylistTrack(playlistIndex);
    }

    function loadPlaylistTrack(index: number) {
        const tracks = getPlaylistTracks();
        if (index < 0 || index >= tracks.length) return;

        const track = tracks[index];
        if (!track.data) return;

        if (playlistAudio) {
            playlistAudio.pause();
            playlistAudio.removeEventListener('ended', onPlaylistTrackEnded);
        }

        playlistAudio = new Audio(track.data);
        playlistAudio.volume = Math.max(0, Math.min(1, (track.volume ?? 100) / 100 * (app.curVolume / 100)));
        playlistAudio.playbackRate = track.pitch ?? 1.0;
        playlistAudio.addEventListener('ended', onPlaylistTrackEnded);

        const wrapped = wrapAudioPlayer(playlistAudio);
        musicPlayer.set(wrapped);

        app.showMusicPlayer = true;
        bgmVariables.bgmTitle = track.name;

        playlistAudio.play().then(() => {
            bgmVariables.bgmIsPlaying = true;
            if (bgmVariables.bgmPlayInterval !== 0) {
                clearInterval(bgmVariables.bgmPlayInterval);
            }
            bgmVariables.bgmPlayInterval = window.setInterval(() => {
                if (!bgmVariables.isSeeking && playlistAudio && !playlistAudio.paused) {
                    bgmVariables.curBgmTime = Math.floor(playlistAudio.currentTime);
                }
            }, 1000);
        }).catch(e => console.warn('Playlist playback failed:', e));
    }

    function onPlaylistTrackEnded() {
        const tracks = getPlaylistTracks();
        const mode = app.musicSettings?.playbackMode ?? 'loop-all';

        if (mode === 'loop-one') {
            loadPlaylistTrack(playlistIndex);
        } else if (mode === 'shuffle') {
            playlistIndex = Math.floor(Math.random() * tracks.length);
            loadPlaylistTrack(playlistIndex);
        } else if (mode === 'loop-all') {
            playlistIndex = (playlistIndex + 1) % tracks.length;
            loadPlaylistTrack(playlistIndex);
        } else {
            // ordered - stop at end
            if (playlistIndex + 1 < tracks.length) {
                playlistIndex++;
                loadPlaylistTrack(playlistIndex);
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

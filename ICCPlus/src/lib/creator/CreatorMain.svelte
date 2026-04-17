<div bind:clientWidth={width} class="ab-0" style={rootBackground}>
    {#if globalBackgroundOverlay}
        <div style={globalBackgroundOverlay}></div>
    {/if}
    <div class="fadeOverlay" style={fadeStyle}></div>
    <div class="s-main" style="{app.showMusicPlayer ? 'padding-top: 32px;' : ''} display: flex; min-height: 100vh;">
        {#if bCreatorMode}
            <ElementPalette
                ondrop={handlePaletteDrop}
                toolbarItems={paletteToolbarItems}
                onbuildform={() => currentDialog = 'appBuildForm'}
                showBackpack={app.backpack.length > 0 && ((typeof app.hideBackpackBtn === "undefined" || app.hideBackpackBtn === 0) || (app.hideBackpackBtn > 0 && app.hideBackpackBtn === app.btnBackpackIsOn))}
                onopenbackpack={() => currentDialog = 'dlgBackpack'}
            />
            {#if listMenuOpen || searchMenuOpen}
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div class="list-menu-overlay" onclick={() => { listMenuOpen = false; searchMenuOpen = false; }} onkeydown={(e) => { if (e.key === 'Escape') { listMenuOpen = false; searchMenuOpen = false; } }}></div>
                {#if listMenuOpen}
                    <div class="list-menu-dropdown">
                        <button class="list-menu-item" onclick={() => { currentDialog = 'appRowList'; listMenuOpen = false; }}>
                            <i class="mdi mdi-format-list-bulleted"></i>
                            <span>Open Row List</span>
                        </button>
                        <button class="list-menu-item" onclick={() => { currentDialog = 'appIdSearch'; listMenuOpen = false; }}>
                            <i class="mdi mdi-clipboard-list"></i>
                            <span>ID/Title List</span>
                        </button>
                        <button class="list-menu-item" onclick={() => { isViewerMode = !isViewerMode; listMenuOpen = false; }}>
                            <i class={isViewerMode ? 'mdi mdi-eye-off' : 'mdi mdi-eye'}></i>
                            <span>Viewer Mode: {isViewerMode ? 'On' : 'Off'}</span>
                        </button>
                        <button class="list-menu-item" onclick={() => { toggleSpriteVisuals(); listMenuOpen = false; }}>
                            <i class={spriteVisualsOn ? 'mdi mdi-sticker-check-outline' : 'mdi mdi-sticker-remove-outline'}></i>
                            <span>Sprite Visuals: {spriteVisualsOn ? 'On' : 'Off'}</span>
                        </button>
                        <button class="list-menu-item" onclick={() => { toggleSpriteEditView(); listMenuOpen = false; }}>
                            <i class={spriteActiveMode === 'edit' ? 'mdi mdi-cursor-move' : 'mdi mdi-eye'}></i>
                            <span>Sprite Mode: {spriteActiveMode === 'edit' ? 'Edit' : 'View'}</span>
                        </button>
                    </div>
                {/if}
                {#if searchMenuOpen}
                    <div class="list-menu-dropdown search-menu-dropdown">
                        <button class="list-menu-item" onclick={() => { currentDialog = 'appSearchForm'; searchMenuOpen = false; }}>
                            <i class="mdi mdi-text-search"></i>
                            <span>Search Choice</span>
                        </button>
                        <button class="list-menu-item" onclick={() => { currentDialog = 'appSearchIdForm'; searchMenuOpen = false; }}>
                            <i class="mdi mdi-identifier"></i>
                            <span>Search ID</span>
                        </button>
                    </div>
                {/if}
            {/if}
        {/if}
        {#if bCreatorMode && isViewerMode}
            <Drawer bind:open={viewerMenuOpen} class="creator-viewer-drawer" style={`top: 0;`} variant="modal">
                <Content class="navigation-drawer">
                    <List>
                        <Item onSMUIAction={() => viewerMenuOpen = false} class="my-0">
                            <Graphic class="mdi mdi-chevron-left" />
                            <Text class="w-100 list-text text-center">Close Menu</Text>
                        </Item>
                        <Separator class="my-3" />
                        <Item onSMUIAction={() => { toggleTheme(); viewerMenuOpen = false; }} class="my-0">
                            <Graphic class="mdi mdi-theme-light-dark" />
                            <Text class="w-100 list-text text-center">Toggle Dark/Light Theme</Text>
                        </Item>
                        <Item onSMUIAction={() => { cleanActivated(); viewerMenuOpen = false; }} class="my-0">
                            <Graphic class="mdi mdi-select-off" />
                            <Text class="w-100 list-text text-center">Clear Selected Choices</Text>
                        </Item>
                        {#if app.enableSearch}
                            <Item onSMUIAction={() => { currentDialog = 'appSearchForm'; viewerMenuOpen = false; }} class="my-0">
                                <Graphic class="mdi mdi-magnify" />
                                <Text class="w-100 list-text text-center">Search Choice</Text>
                            </Item>
                        {/if}
                        {#if app.importedChoicesIsOpen}
                            {#if canShowBuildFormButton}
                                <Item onSMUIAction={() => { currentDialog = 'appBuildForm'; viewerMenuOpen = false; }} class="my-0">
                                    <Graphic class="mdi mdi-format-list-checks" />
                                    <Text class="w-100 list-text text-center">Open Build Form</Text>
                                </Item>
                            {/if}
                            <Item onSMUIAction={() => { currentDialog = 'appSaveLoad'; viewerMenuOpen = false; }} class="my-0">
                                <Graphic class="mdi mdi-content-save" />
                                <Text class="w-100 list-text text-center">Save/Load Build</Text>
                            </Item>
                        {/if}
                        <Item onSMUIAction={() => { currentDialog = 'appGlobalSettings'; viewerMenuOpen = false; }} class="my-0">
                            <Graphic class="mdi mdi-cog" />
                            <Text class="w-100 list-text text-center">Settings</Text>
                        </Item>
                    </List>
                </Content>
            </Drawer>
            <Scrim class="creator-viewer-scrim" />
        {/if}
        <div class="creator-content-area" style={creatorContentAreaStyle} ondrop={handleContentDrop} ondragover={handleContentDragOver} role="region">
        {#if creatorContentAreaBackgroundOverlay}
            <div style={creatorContentAreaBackgroundOverlay}></div>
        {/if}
        {#if globalForegroundLayer}
            <div style={globalForegroundLayer}></div>
        {/if}
        {#if globalForegroundOverlay}
            <div style={globalForegroundOverlay}></div>
        {/if}
        {#if app.showMusicPlayer}
            <TopAppBar class="music-player" style={bgmBar} variant="fixed" >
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
        <div style={fullPreviewContentStyle}>
        <div class="container-fluid p-0">
            <div bind:this={mainDiv}  class="row gx-0">
                {#each app.rows as row, i}
                    <div class={row.width ? 'col-6': 'col-12'}>
                        {#if bCreatorMode}
                            <div class="p-2 col-12">
                                <Card style="position: relative; z-index: 62;">
                                    <CardContent class="toolbar toolbar--row justify-space-between px-3 py-2">
                                        <div class="toolbar__title">{@html (typeof row.debugTitle !== 'undefined' ? row.debugTitle : '') + (row.title !== '' ? ' ' + row.title : '')}</div>
                                        <div class="d-row">
                                            <Wrapper text={row.isEditModeOn ? 'Preview' : 'Edit Row'}>
                                                <IconButton class={row.isEditModeOn ? 'mdi mdi-arrow-left' : 'mdi mdi-wrench'} onclickcapture={() => {row.isEditModeOn = !row.isEditModeOn;}} />
                                            </Wrapper>
                                            <Wrapper text="L: Insert Row Above<br>R: Paste Row Above">
                                                <IconButton class="mdi mdi-folder-arrow-up" onclickcapture={() => createNewRow(i)} oncontextmenu={(e: MouseEvent) => {
                                                    pasteAction(e, i);
                                                }} />
                                            </Wrapper>
                                            <Wrapper text="Delete Row">
                                                <IconButton class="mdi mdi-delete-forever" onclickcapture={() => {deleteRow(row, i);}} />
                                            </Wrapper>
                                            <Wrapper text="L: Clone Row<br>R: Context Menu">
                                                <IconButton class="mdi mdi-content-copy" onclickcapture={() => cloneRow(row, i)} oncontextmenu={(e) => rowContext(e, row, i)} />
                                            </Wrapper>
                                            <Wrapper text="Move Row Up">
                                                <IconButton class="mdi mdi-chevron-up" onclickcapture={() => moveRowUp(i)} />
                                            </Wrapper>
                                            <Wrapper text="Move Row Down">
                                                <IconButton class="mdi mdi-chevron-down" onclickcapture={() => moveRowDown(i)} />
                                            </Wrapper>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        {/if}
                        <AppRow row={row} bCreatorMode={bCreatorMode} windowWidth={previewWindowWidth} viewerMode={isViewerMode} mainDiv={mainDiv} />
                    </div>
                {/each}
            </div>
        </div>
        </div>
        {#if pointBarIsOn}
            <div class="pointbar-bottom" style="position: fixed; bottom: 0; {bCreatorMode ? `left: ${CREATOR_SIDEBAR_WIDTH}px; width: ${contentAreaWidth}px;` : 'left: 0; width: 100%;'} z-index: 90; display: flex; align-items: center; justify-content: center; min-height: 48px; {pointBar}">
                <div style="display: flex; align-items: center; width: 100%; height: 100%;">
                    {#if isViewerMode}
                        <div class="py-0 justify-center pointbar-side-slot d-flex align-items-center">
                            {#if showViewerSideMenuButton}
                                {#if canShowBuildFormButton}
                                    <Wrapper text="L-Click: Open Side Menu<br>R-Click: Open Build Form">
                                        <IconButton class="pointbar-icons" onclickcapture={() => viewerMenuOpen = true} oncontextmenu={buildContext} aria-label="Open Side Menu" style={pointBarIcon}>
                                            <i class="mdi mdi-format-list-checks"></i>
                                        </IconButton>
                                    </Wrapper>
                                {:else}
                                    <IconButton class="pointbar-icons" onclickcapture={() => viewerMenuOpen = true} aria-label="Open Side Menu" style={pointBarIcon}>
                                        <i class="mdi mdi-format-list-checks"></i>
                                    </IconButton>
                                {/if}
                            {/if}
                        </div>
                    {/if}
                    <div class="pointbar-center--creator" style={pointBarCenterShellStyle}>
                        <div style="display: flex; flex: 0 0 auto; flex-wrap: nowrap; align-items: center; width: 100%; {pointBarCenterStyle} {pointBarContentStyle}">
                            {#each app.pointTypes as point}
                                {#if checkPointEnable(point)}
                                    <div class="py-0 justify-center" style={`flex: 0 0 auto; ${pointBarText}`}>
                                        <AppPointBar point={point} barViewportScaleFactor={pointBarViewportScaleFactor} />
                                    </div>
                                {/if}
                            {/each}
                        </div>
                    </div>
                    {#if isViewerMode}
                        <div class="py-0 justify-center pointbar-side-slot d-flex align-items-center">
                            {#if showViewerBackpackButton}
                                <IconButton class="pointbar-icons" onclickcapture={() => currentDialog = 'dlgBackpack'} aria-label="Open Backpack Window" style={pointBarIcon}>
                                    <i class="mdi mdi-checkbox-marked-circle-outline"></i>
                                </IconButton>
                            {/if}
                        </div>
                    {/if}
                </div>
            </div>
        {/if}
        {#if (app.globalSprites?.length ?? 0) > 0 || spriteLayerMode === 'edit'}
            <GlobalSpriteLayer
                sprites={app.globalSprites ?? []}
                mode={spriteLayerMode}
                zIndex={120}
                boundsLeft={spriteBoundsLeft}
                boundsTop={spriteBoundsTop}
                boundsWidth={spriteBoundsWidth}
                boundsHeight={spriteBoundsHeight}
                boundsScale={spriteBoundsScale}
            />
        {/if}
        </div>
    </div>
</div>
{#if bCreatorMode}
    <ResponsiveSlider bind:currentWidth={responsiveWidth} minWidth={RESPONSIVE_SLIDER_MIN} maxWidth={Math.max(RESPONSIVE_SLIDER_MIN, width - CREATOR_SIDEBAR_WIDTH)} />
    {#if responsiveWidth < (width - CREATOR_SIDEBAR_WIDTH)}
        <div class="slider-right-panel" style="left: {CREATOR_SIDEBAR_WIDTH + responsiveWidth}px;"></div>
    {/if}
{/if}
{#if currentDialog === 'appFeature'}
    <AppFeature open={currentDialog === 'appFeature'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appDesign'}
    <AppDesign open={currentDialog === 'appDesign'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appSaveLoad'}
    <AppSaveLoad open={currentDialog === 'appSaveLoad'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appBuildForm'}
    <AppBuildForm open={currentDialog === 'appBuildForm'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appIdSearch'}
    <AppIdSearch open={currentDialog === 'appIdSearch'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'dlgBackpack'}
    <DlgBackpack open={currentDialog === 'dlgBackpack'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appRowList'}
    <AppRowList open={currentDialog === 'appRowList'} onclose={() => (currentDialog = 'none')} mainDiv={mainDiv} />
{:else if currentDialog === 'appGlobalSettings'}
    <AppGlobalSettings open={currentDialog === 'appGlobalSettings'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appSearchForm'}
    <AppSearchForm open={currentDialog === 'appSearchForm'} onclose={() => (currentDialog = 'none')} mainDiv={mainDiv} />
{:else if currentDialog === 'appSearchIdForm'}
    <AppSearchForm open={currentDialog === 'appSearchIdForm'} onclose={() => (currentDialog = 'none')} searchById={true} mainDiv={mainDiv} />
{/if}
{#if wordDialog.currentDialog === 'dlgCommon' && typeof wordDialog.cFunc !== 'undefined' && typeof wordDialog.context !== 'undefined'}
    <DlgCommon open={wordDialog.currentDialog === 'dlgCommon'} onclose={() => (wordDialog.currentDialog = 'none')} closeHandler={wordDialog.cFunc} title={wordDialog.title} context={wordDialog.context} isWord={wordDialog.isWord} prevText={wordDialog.prevText} isDeselect={wordDialog.isDeselect} isForced={wordDialog.isForced} />
{/if}
{#if dlgVariables.currentDialog === 'appPointSettings' && typeof dlgVariables.point !== 'undefined'}
    <AppPointSettings open={dlgVariables.currentDialog === 'appPointSettings'} onclose={() => (dlgVariables.currentDialog = 'none')} currentPoint={dlgVariables.point} />
{:else if dlgVariables.currentDialog === 'appButtonSettings' && typeof dlgVariables.row !== 'undefined'}
    <AppButtonSettings open={dlgVariables.currentDialog === 'appButtonSettings'} onclose={() => (dlgVariables.currentDialog = 'none')} row={dlgVariables.row} />
{:else if dlgVariables.currentDialog === 'appCreateMultipleChoices' && typeof dlgVariables.func !== 'undefined'}
    <AppCreateMultipleChoice open={dlgVariables.currentDialog === 'appCreateMultipleChoices'} onclose={() => (dlgVariables.currentDialog = 'none')} submit={dlgVariables.func} />
{:else if dlgVariables.currentDialog === 'appRequirement' && typeof dlgVariables.data !== 'undefined'}
    <AppRequirement open={dlgVariables.currentDialog === 'appRequirement'} onclose={() => (dlgVariables.currentDialog = 'none')} data={dlgVariables.data} orReq={dlgVariables.isWord} />
{:else if dlgVariables.currentDialog === 'appRequirementTypeChooser' && typeof dlgVariables.data !== 'undefined'}
    <AppRequirementTypeChooser open={dlgVariables.currentDialog === 'appRequirementTypeChooser'} onclose={() => (dlgVariables.currentDialog = 'none')} data={dlgVariables.data} />
{:else if dlgVariables.currentDialog === 'appRequirementLegacyChooser' && typeof dlgVariables.data !== 'undefined'}
    <AppRequirementLegacyChooser open={dlgVariables.currentDialog === 'appRequirementLegacyChooser'} onclose={() => (dlgVariables.currentDialog = 'none')} data={dlgVariables.data} />
{:else if dlgVariables.currentDialog === 'appRowSettings' && typeof dlgVariables.row !== 'undefined'}
    <AppRowSettings open={dlgVariables.currentDialog === 'appRowSettings'} onclose={() => (dlgVariables.currentDialog = 'none')} row={dlgVariables.row} />
{:else if dlgVariables.currentDialog === 'appObjectSettings' && typeof dlgVariables.row !== 'undefined' && typeof dlgVariables.choice !== 'undefined'}
    <AppObjectSettings open={dlgVariables.currentDialog === 'appObjectSettings'} onclose={() => (dlgVariables.currentDialog = 'none')} choice={dlgVariables.choice} />
{:else if dlgVariables.currentDialog === 'appObjectList' && typeof dlgVariables.row !== 'undefined'}
    <AppObjectList open={dlgVariables.currentDialog === 'appObjectList'} onclose={() => (dlgVariables.currentDialog = 'none')} row={dlgVariables.row} mainDiv={mainDiv} />
{:else if dlgVariables.currentDialog === 'dlgCommon' && typeof dlgVariables.cFunc !== 'undefined' && typeof dlgVariables.context !== 'undefined'}
    <DlgCommon open={dlgVariables.currentDialog === 'dlgCommon'} onclose={() => (dlgVariables.currentDialog = 'none')} closeHandler={dlgVariables.cFunc} title={dlgVariables.title} context={dlgVariables.context} isWord={dlgVariables.isWord} />
{:else if dlgVariables.currentDialog === 'selectDialog' && typeof dlgVariables.choice !== 'undefined' && typeof dlgVariables.func !== 'undefined'}
    <ObjectSelectDialog open={dlgVariables.currentDialog === 'selectDialog'} onclose={() => (dlgVariables.currentDialog = 'none')} submit={dlgVariables.func} changeNum={dlgVariables.choice.multipleUseVariable} minVal={dlgVariables.choice.numMultipleTimesMinus} maxVal={dlgVariables.choice.numMultipleTimesPluss} />
{/if}
{#if imgDialog.currentDialog === 'appImageUpload' && typeof imgDialog.data !== 'undefined' && typeof imgDialog.imgProp !== 'undefined'}
    <ImageUpload open={imgDialog.currentDialog === 'appImageUpload'} onclose={() => (imgDialog.currentDialog = 'none')} imgObject={imgDialog.data} imgProp={imgDialog.imgProp} isDeselect={imgDialog.isDeselect} closeHandler={imgDialog.cFunc} />
{/if}
<Menu bind:this={menu} onSMUIMenuSurfaceClosed={removeAnchor} anchor={false} anchorElement={menuVariables.anchor || undefined} anchorCorner="BOTTOM_RIGHT" style={menuStyle}>
    <List>
        {#if menuVariables.menu && menuVariables.importType === 'req'}
            <Item onclickcapture={menuVariables.menu}>
                <Text>Menu</Text>
            </Item>
            <Separator style="opacity: .25;" />
        {/if}
        <Item onclickcapture={menuVariables.copy}>
            <Text>Copy</Text>
        </Item>
        <Item onclickcapture={menuVariables.paste}>
            <Text>Paste</Text>
        </Item>
        <Separator style="opacity: .25;" />
        <Item onclickcapture={menuVariables.export}>
            <Text>Export</Text>
        </Item>
        <Item onclickcapture={() => fileInput.click()}>
            <input type="file" accept=".{menuVariables.importType}" bind:this={fileInput} bind:files={valueTypeFiles} onchange={() => importData(valueTypeFiles, menuVariables.importNum, menuVariables.importType, menuVariables.parent)} style="display: none;">
            <Text>Import</Text>
        </Item>
        <Separator style="opacity: .25;" />
        <Item onclickcapture={menuVariables.clear}>
            <Text>Clear</Text>
        </Item>
    </List>
</Menu>
<Tooltip />

<script lang="ts">
    import Card, { Content as CardContent } from '@smui/card';
    import Button, { Icon as BtnIcon } from '@smui/button';
    import Drawer, { Content, Scrim } from '@smui/drawer';
    import List, { Item, Text, Graphic, Separator } from '@smui/list';
    import IconButton from '@smui/icon-button';
    import Menu from '@smui/menu';
    import Slider from '@smui/slider';
    import Tooltip, { Wrapper } from '$lib/custom/tooltip';
    import TopAppBar, { Row as AppBarRow, Section as AppBarSection } from '@smui/top-app-bar';
    import { app as appRaw, currentComponent, rowMap, choiceMap, activatedMap, cleanActivated, generateRowId, dlgVariables, tmpActivatedMap, bgmVariables, bgmPlayer, toggleTheme, generateScoreId, generateObjectId, scoreSet, checkPointEnable, groupMap, objectDesignMap, rowDesignMap, hexToRgba, toBackgroundFillCss, useAltMenu, snackbarVariables, menuVariables, removeAnchor, clearClipboard, deleteDiscount, exportData, importData, musicPlayer, wordDialog, imgDialog, downloadAsImage, setWinWidthOverride, getExpressionProxy, cloneWithoutTransientImageLoadingState, resolveDynamicTextScale } from '$lib/store/store.svelte';
    import { buildNineSliceBackgroundStyle } from '$lib/store/nineSliceBackground';
    import { buildVignetteInsetShadow, buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import type { GlobalSprite, Row, SelectableAddon } from '$lib/store/types';
    import GlobalSpriteLayer from '$lib/common/GlobalSpriteLayer.svelte';
    import AppBuildForm from './AppBuildForm.svelte';
    import AppDesign from './AppDesign.svelte';
	import AppFeature from './AppFeature.svelte';
    import AppSaveLoad from './AppSaveLoad.svelte';
	import AppRow from './AppRow.svelte';
    import AppPointBar from './AppPointBar.svelte';
    import DlgBackpack from './DlgBackpack.svelte';
	import ImageUpload from '$lib/store/ImageUpload.svelte';
	import AppButtonSettings from './AppButtonSettings.svelte';
	import AppCreateMultipleChoice from './AppCreateMultipleChoice.svelte';
    import AppPointSettings from './Features/AppPointSettings.svelte';
    import AppSearchForm from './AppSearchForm.svelte';
    import AppRowList from './AppRowList.svelte';
	import AppRequirement from './AppRequirement.svelte';
    import AppRequirementTypeChooser from './AppRequirementTypeChooser.svelte';
    import AppRequirementLegacyChooser from './AppRequirementLegacyChooser.svelte';
	import AppRowSettings from './AppRowSettings.svelte';
	import AppObjectSettings from './AppObjectSettings.svelte';
	import AppIdSearch from './Features/AppIdSearch.svelte';
	import AppObjectList from './AppObjectList.svelte';
	import AppGlobalSettings from './AppGlobalSettings.svelte';
    import DlgCommon from './DlgCommon.svelte';
    import ObjectSelectDialog from './Object/ObjectSelectDialog.svelte';
	import { get } from 'svelte/store';
    import { tick } from 'svelte';
    import ElementPalette from './ElementPalette.svelte';
    import ResponsiveSlider from './ResponsiveSlider.svelte';

    let app = $derived(getExpressionProxy(appRaw));

    const upperMenuCompoenet = [{
        action: () => {
            createNewRow(-1);
        },
        text: 'Create New Row',
        icon: 'mdi mdi-folder-plus'
    }, {
        action: () => {
            currentDialog = 'appRowList';
        },
        text: 'Open Row List',
        icon: 'mdi mdi-format-list-bulleted'
    }, {
        action: () => {
            currentDialog = 'appFeature';
        },
        text: 'Open Features',
        icon: 'mdi mdi-tools'
    }, {
        action: () => {
            currentDialog = 'appDesign';
        },
        text: 'Modify Design',
        icon: 'mdi mdi-pencil'
    }, {
        action: () => {
            currentDialog = 'appSaveLoad';
        },
        text: 'Save/Load Project',
        icon: 'mdi mdi-content-save'
    }];
    const lowerMenuCompoenet = $state([{
        action: () => {
            currentDialog = 'appSearchForm';
        },
        text: 'Search Choice',
        icon: 'mdi mdi-magnify'
    }, {
        action: () => {
            toggleTheme();
        },
        text: 'Toggle Dark/Light Theme',
        icon: 'mdi mdi-theme-light-dark'
    }, {
        action: () => {
            currentDialog = 'appGlobalSettings';
        },
        text: 'Global Settings',
        icon: 'mdi mdi-cog'
    }, {
        action: () => {
            cleanActivated();
        },
        text: 'Clear Selected Choices',
        icon: 'mdi mdi-select-off'
    }, {
        action: () => {
            currentDialog = 'appIdSearch';
        },
        text: 'See ID/Title List',
        icon: 'mdi mdi-clipboard-list'
    }]);
    
    let currentDialog = $state<'none' | 'appFeature' | 'appDesign' | 'appSaveLoad' | 'appBuildForm' | 'appIdSearch' | 'dlgBackpack' | 'appRowList' | 'appGlobalSettings' | 'appSearchForm' | 'appSearchIdForm'>('none');
    let { bCreatorMode }: { bCreatorMode: boolean } = $props();
    let pointBarPosition = $state('bottom:0');
    let fadeStyle = $derived(`opacity: ${app.fadeTransitionIsOn ? 1 : 0}; transition: opacity ${app.fadeTransitionTime}s ease-out; ${toBackgroundFillCss(app.fadeTransitionColor)} pointer-events: ${app.fadeTransitionIsOn ? 'auto' : 'none'}; cursor: ${app.fadeTransitionIsOn ? 'none' : 'auto'};`);
    let width = $state(0);
    let viewportHeight = $state(typeof window !== 'undefined' ? Math.max(window.innerHeight || 0, 1) : 1080);
    let dynamicBgImageSize = $state<{ width: number; height: number } | null>(null);
    let dynamicFgImageSize = $state<{ width: number; height: number } | null>(null);
    let dynamicBgOffsetY = $state(0);
    let dynamicFgOffsetY = $state(0);
    let dynamicBgCanLock = $state(false);
    let dynamicFgCanLock = $state(false);
    let dynamicBgRafHandle = 0;
    let dynamicBgUpdateQueued = false;
    let dynamicFgRafHandle = 0;
    let dynamicFgUpdateQueued = false;
    let mainDiv = $state<HTMLDivElement>();
    let menu: Menu;
    let valueTypeFiles: FileList | null = $state(null);
    let fileInput: HTMLInputElement;
    const CREATOR_SIDEBAR_WIDTH = 220;
    const PREVIEW_SLIDER_GUTTER = 16;
    const PREVIEW_CONTENT_MIN = 320;
    const RESPONSIVE_SLIDER_MIN = PREVIEW_CONTENT_MIN + PREVIEW_SLIDER_GUTTER;
    let responsiveWidth = $state(typeof window !== 'undefined' ? Math.max(RESPONSIVE_SLIDER_MIN, window.innerWidth - CREATOR_SIDEBAR_WIDTH) : 1200);
    let listMenuOpen = $state(false);
    let searchMenuOpen = $state(false);
    let isViewerMode = $state(false);
    type SpriteLayerMode = 'view' | 'edit' | 'hide';
    let spriteVisualsOn = $state(true);
    let spriteActiveMode = $state<'view' | 'edit'>('view');
    let spriteLayerMode = $derived<SpriteLayerMode>(spriteVisualsOn ? spriteActiveMode : 'hide');
    let spriteLayerModeLabel = $derived(spriteLayerMode === 'view' ? 'View' : spriteLayerMode === 'edit' ? 'Edit' : 'Off');
    let lastRowsRef = $state<Row[] | undefined>(undefined);
    let viewerMenuOpen = $state(false);
    let isFullPreview = $state(false);
    let showViewerBackpackButton = $derived(Boolean(app.exportSiteShowBackpackButton));
    let showViewerSideMenuButton = $derived(Boolean(app.exportSiteShowSideMenuButton));
    let canShowBuildFormButton = $derived.by(() => {
        if (!app.importedChoicesIsOpen) return false;

        let requiredCount = 0;
        let activeCount = 0;

        for (const sourceRows of [app.rows ?? [], app.backpack ?? []]) {
            for (const row of sourceRows) {
                for (const choice of row?.objects ?? []) {
                    if (choice.buildFormBtnRequirement) {
                        requiredCount += 1;
                        if (choice.isActive) activeCount += 1;
                    }
                }
            }
        }

        return requiredCount === 0 || requiredCount === activeCount;
    });
    let contentAreaWidth = $derived(bCreatorMode ? Math.max(PREVIEW_CONTENT_MIN, responsiveWidth - PREVIEW_SLIDER_GUTTER) : responsiveWidth);
    let spriteBoundsLeft = $derived(bCreatorMode ? CREATOR_SIDEBAR_WIDTH : 0);
    let spriteBoundsTop = $derived(0);
    let spriteFullPreviewEmulatedWidth = $derived.by(() => {
        if (!bCreatorMode) return Math.max(width || PREVIEW_CONTENT_MIN, 1);
        if (!isFullPreview) return Math.max(contentAreaWidth || PREVIEW_CONTENT_MIN, 1);
        return Math.max(contentAreaWidth || PREVIEW_CONTENT_MIN, responsiveWidth + CREATOR_SIDEBAR_WIDTH);
    });
    let spritePreviewScale = $derived.by(() => {
        if (!bCreatorMode || !isFullPreview) return 1;
        return Math.max(contentAreaWidth || 1, 1) / Math.max(spriteFullPreviewEmulatedWidth || 1, 1);
    });
    let spriteBoundsWidth = $derived.by(() => {
        if (!bCreatorMode) return Math.max(width || PREVIEW_CONTENT_MIN, 1);
        if (!isFullPreview) return Math.max(contentAreaWidth || PREVIEW_CONTENT_MIN, 1);
        return Math.max(spriteFullPreviewEmulatedWidth || PREVIEW_CONTENT_MIN, 1);
    });
    let spriteBoundsHeight = $derived.by(() => {
        const viewHeight = Math.max(viewportHeight || 0, 1);
        if (!bCreatorMode || !isFullPreview) return viewHeight;
        return Math.max(viewHeight / Math.max(spritePreviewScale || 1, 0.0001), 1);
    });
    let fullPreviewEmulatedWidth = $derived.by(() => {
        if (!bCreatorMode) return width || 0;
        if (!isFullPreview) return contentAreaWidth;
        // In full preview, emulate the standalone page width (creator content width + hidden editor sidebar).
        return Math.max(contentAreaWidth, responsiveWidth + CREATOR_SIDEBAR_WIDTH);
    });
    let previewWindowWidth = $derived.by(() => {
        if (isFullPreview && bCreatorMode) return fullPreviewEmulatedWidth;
        return bCreatorMode ? contentAreaWidth : width;
    });
    let creatorPreviewScale = $derived.by(() => {
        if (!bCreatorMode || !isFullPreview) return 1;
        const emulatedWidth = Math.max(previewWindowWidth || 1, 1);
        return Math.max(contentAreaWidth || 1, 1) / emulatedWidth;
    });
    let spriteBoundsScale = $derived(Math.max(spritePreviewScale || 1, 0.0001));
    let creatorBackgroundRenderWidth = $derived(Math.max((bCreatorMode ? previewWindowWidth : width) || PREVIEW_CONTENT_MIN, PREVIEW_CONTENT_MIN));
    let creatorBackgroundDisplayWidth = $derived(Math.max(creatorBackgroundRenderWidth * creatorPreviewScale, 1));
    let creatorBackgroundDisplayHeight = $derived(Math.max(viewportHeight * creatorPreviewScale, 1));
    let creatorBackgroundViewportLeft = $derived(Math.max(Math.round(CREATOR_SIDEBAR_WIDTH), 0));
    let creatorBackgroundViewportCenterX = $derived(Math.max(Math.round(creatorBackgroundViewportLeft + (creatorBackgroundDisplayWidth / 2)), 0));
    let fullPreviewContentStyle = $derived.by(() => {
        if (!isFullPreview) return '';
        const frameWidth = Math.max(1, contentAreaWidth);
        const emulatedWidth = Math.max(frameWidth, fullPreviewEmulatedWidth);
        const scale = frameWidth / emulatedWidth;
        return `width: ${emulatedWidth}px; transform: scale(${scale}); transform-origin: top left; height: ${100 / scale}%; --icc-preview-scale: ${scale}; --icc-preview-inv-scale: ${1 / scale};`;
    });

    $effect(() => {
        if (bCreatorMode) {
            setWinWidthOverride(previewWindowWidth);
        }
        return () => setWinWidthOverride(null);
    });

    $effect(() => {
        if (!bCreatorMode || width <= 0) return;
        const maxResponsiveWidth = Math.max(RESPONSIVE_SLIDER_MIN, width - CREATOR_SIDEBAR_WIDTH);
        if (responsiveWidth > maxResponsiveWidth) {
            responsiveWidth = maxResponsiveWidth;
        } else if (responsiveWidth < RESPONSIVE_SLIDER_MIN) {
            responsiveWidth = RESPONSIVE_SLIDER_MIN;
        }
    });
    $effect(() => {
        if (typeof window === 'undefined') return;
        const handleResize = () => {
            viewportHeight = Math.max(window.innerHeight || 0, 1);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    });
    $effect(() => {
        if (!isViewerMode) viewerMenuOpen = false;
    });
    $effect(() => {
        if (typeof window === 'undefined') return;
        (window as any).__iccSmoothImageSwap = app.enableSmoothImageSwap !== false;
    });
    $effect(() => {
        const rowsRef = app.rows;
        if (rowsRef !== lastRowsRef) {
            lastRowsRef = rowsRef;
            isViewerMode = !!app.viewerModeDefaultOn;
        }
    });

    let paletteToolbarItems = $derived([{
        action: () => currentComponent.value = 'appMain',
        tooltip: 'Return To Menu',
        icon: 'chevron-left'
    }, {
        action: () => {
            searchMenuOpen = !searchMenuOpen;
            if (searchMenuOpen) listMenuOpen = false;
        },
        tooltip: 'Search',
        icon: 'magnify'
    }, {
        action: () => {
            listMenuOpen = !listMenuOpen;
            if (listMenuOpen) searchMenuOpen = false;
        },
        tooltip: 'Lists',
        icon: 'format-list-bulleted'
    }, {
        action: () => currentDialog = 'appFeature',
        tooltip: 'Open Features',
        icon: 'tools'
    }, {
        action: () => currentDialog = 'appDesign',
        tooltip: 'Modify Design',
        icon: 'pencil'
    }, {
        action: () => currentDialog = 'appSaveLoad',
        tooltip: 'Save/Load Project',
        icon: 'content-save'
    }, {
        action: () => toggleTheme(),
        tooltip: 'Toggle Theme',
        icon: 'theme-light-dark'
    }, {
        action: () => currentDialog = 'appGlobalSettings',
        tooltip: 'Global Settings',
        icon: 'cog'
    }, {
        action: () => { isFullPreview = !isFullPreview; },
        tooltip: isFullPreview ? 'Exit Preview' : 'Full Preview',
        icon: '',
        svgIcon: isFullPreview
            ? '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>'
            : '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>'
    }, {
        action: () => cleanActivated(),
        tooltip: 'Clear Selections',
        icon: 'select-off'
    }]);

    function toggleSpriteVisuals() {
        spriteVisualsOn = !spriteVisualsOn;
    }

    function toggleSpriteEditView() {
        spriteActiveMode = spriteActiveMode === 'view' ? 'edit' : 'view';
    }

    function ensureGlobalSpritesArray(): GlobalSprite[] {
        if (!Array.isArray(app.globalSprites)) {
            app.globalSprites = [];
        }
        return app.globalSprites as GlobalSprite[];
    }

    function addGlobalSpriteAtClientPoint(clientX?: number, clientY?: number) {
        const spriteList = ensureGlobalSpritesArray();
        const boundsLeft = Math.max(Number(spriteBoundsLeft) || 0, 0);
        const boundsTop = Math.max(Number(spriteBoundsTop) || 0, 0);
        const boundsWidth = Math.max(Number(spriteBoundsWidth) || 1, 1);
        const boundsHeight = Math.max(Number(spriteBoundsHeight) || 1, 1);
        const boundsScale = Math.max(Number(spriteBoundsScale) || 1, 0.0001);
        const displayedWidth = Math.max(boundsWidth * boundsScale, 1);
        const displayedHeight = Math.max(boundsHeight * boundsScale, 1);
        const xPxRaw = typeof clientX === 'number' ? clientX : boundsLeft + (displayedWidth * 0.5);
        const yPxRaw = typeof clientY === 'number' ? clientY : boundsTop + (displayedHeight * 0.5);
        const xPx = Math.max(boundsLeft, Math.min(boundsLeft + displayedWidth, xPxRaw));
        const yPx = Math.max(boundsTop, Math.min(boundsTop + displayedHeight, yPxRaw));
        const id = `spr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const sprite: GlobalSprite = {
            id,
            image: '',
            x: Math.max(0, Math.min(100, ((xPx - boundsLeft) / displayedWidth) * 100)),
            y: Math.max(0, Math.min(100, ((yPx - boundsTop) / displayedHeight) * 100)),
            width: 16,
            height: 16,
            zIndex: spriteList.length + 1,
            opacity: 100,
            hidden: false,
            ignoreInteractions: false,
            positionMode: 'default',
            scaleMode: 'default',
            scaleBy: 'top-left',
            hideWhenPxLess: -1,
            hideWhenPxGreater: -1,
            varExpressions: {}
        };
        app.globalSprites = [...spriteList, sprite];
        spriteVisualsOn = true;
        spriteActiveMode = 'edit';
    }

    function handlePaletteDrop(type: string, targetRowIndex?: number, targetRowInsertIndex?: number, dropClientX?: number, dropClientY?: number) {
        const insertIndex = typeof targetRowInsertIndex === 'number'
            ? targetRowInsertIndex
            : (targetRowIndex !== undefined ? targetRowIndex : -1);
        switch (type) {
            case 'row':
                createNewRow(insertIndex);
                break;
            case 'choice':
                addChoiceToRow(false, targetRowIndex);
                break;
            case 'freeform-row':
                createNewFreeFormRow(insertIndex);
                break;
            case 'freeform-choice-row':
                createNewFreeFormChoiceRow(insertIndex);
                break;
            case 'freeform-choice':
                addChoiceToRow(true, targetRowIndex);
                break;
            case 'text-block':
                createNewTextBlockRow(insertIndex);
                break;
            case 'image-block':
                createNewImageBlockRow(insertIndex);
                break;
            case 'global-sprite':
                addGlobalSpriteAtClientPoint(dropClientX, dropClientY);
                break;
        }
    }

    function addChoiceToRow(isFreeForm: boolean, targetRowIndex?: number) {
        const rowIdx = targetRowIndex !== undefined ? targetRowIndex : (app.rows.length > 0 ? app.rows.length - 1 : -1);
        const targetRow = rowIdx >= 0 && rowIdx < app.rows.length ? app.rows[rowIdx] : null;
        if (!targetRow) {
            createNewRow(-1);
            return;
        }
        if (targetRow.isInfoRow || targetRow.isFreeForm) {
            return;
        }
        const isChoiceFreeFormRow = !!targetRow.isChoiceFreeForm;
        const useFreeFormChoice = isFreeForm && !isChoiceFreeFormRow;
        const id = generateObjectId(0, app.objectIdLength);
        const idx = targetRow.objects.length;
        const choice: any = {
            index: idx,
            id: id,
            title: app.defaultChoiceTitle,
            text: app.defaultChoiceText,
            debugTitle: '',
            image: '',
            template: app.defaultChoiceTemplate,
            objectWidth: targetRow.isChoiceFreeForm ? 'col-md-3' : app.defaultChoiceWidth,
            isActive: false,
            multipleUseVariable: 0,
            initMultipleTimesMinus: 0,
            selectedThisManyTimesProp: 0,
            requireds: [],
            addons: [],
            scores: [],
            groups: [],
            objectDesignGroups: []
        };
        if (useFreeFormChoice) {
            choice.isFreeFormChoice = true;
            const defaultLayoutWidth = getDefaultCanvasLayoutWidth();
            choice.freeFormData = {
                id: id + '_ff',
                activeLayoutIndex: 0,
                layouts: [{
                    id: `${id}_ff_layout_default`,
                    images: [],
                    containerHeight: 300,
                    containerWidth: defaultLayoutWidth
                }],
                snapIsOn: true,
                snapThreshold: 8
            };
        }
        targetRow.objects.push(choice);
        choiceMap.set(id, { choice: targetRow.objects[idx], row: targetRow });

    }

    function insertCreatedRow(newRow: Row, insertIndex: number = -1) {
        if (insertIndex < 0 || insertIndex > app.rows.length) {
            newRow.index = app.rows.length;
            app.rows.push(newRow);
            rowMap.set(newRow.id, app.rows[newRow.index]);
            return;
        }

        newRow.index = insertIndex;
        app.rows.splice(insertIndex, 0, newRow);
        for (let i = insertIndex + 1; i < app.rows.length; i++) {
            app.rows[i].index = i;
        }
        rowMap.set(newRow.id, app.rows[insertIndex]);
    }

    function createNewFreeFormRow(insertIndex: number = -1) {
        const id = generateRowId(0, app.rowIdLength);
        const defaultLayoutWidth = getDefaultCanvasLayoutWidth();
        const newRow: Row = {
            index: -1, id, title: '', titleText: '', debugTitle: 'Free Form',
            objectWidth: app.defaultRowWidth, image: '', template: 0,
            isButtonRow: false, isResultRow: false, resultGroupId: '', isInfoRow: false,
            defaultAspectWidth: 1, defaultAspectHeight: 1,
            allowedChoices: -1, currentChoices: 0, rowJustify: '',
            requireds: [], isEditModeOn: false, isRequirementOpen: false,
            objects: [], rowDesignGroups: [],
            isFreeForm: true,
            freeFormData: {
                id: id + '_ff',
                activeLayoutIndex: 0,
                layouts: [{
                    id: `${id}_ff_layout_default`,
                    images: [],
                    containerHeight: 400,
                    containerWidth: defaultLayoutWidth
                }],
                snapIsOn: true,
                snapThreshold: 8
            }
        };
        insertCreatedRow(newRow, insertIndex);
    }

    function createNewFreeFormChoiceRow(insertIndex: number = -1) {
        const id = generateRowId(0, app.rowIdLength);
        const defaultLayoutWidth = getDefaultCanvasLayoutWidth();
        const newRow: Row = {
            index: -1, id, title: app.defaultRowTitle, titleText: app.defaultRowText, debugTitle: 'Free Form Choices',
            objectWidth: app.defaultRowWidth, image: '', template: app.defaultRowTemplate,
            isButtonRow: false, isResultRow: false, resultGroupId: '', isInfoRow: false,
            defaultAspectWidth: 1, defaultAspectHeight: 1,
            allowedChoices: app.defaultRowAllowedChoices, currentChoices: 0, rowJustify: app.defaultRowJustify,
            requireds: [], isEditModeOn: false, isRequirementOpen: false,
            objects: [], rowDesignGroups: [],
            isChoiceFreeForm: true,
            freeFormChoiceData: {
                id: id + '_ffc',
                activeLayoutIndex: 0,
                layouts: [{
                    id: `${id}_ffc_layout_default`,
                    choices: [],
                    containerHeight: 400,
                    containerWidth: defaultLayoutWidth
                }],
                snapIsOn: true,
                snapThreshold: 8
            }
        };
        insertCreatedRow(newRow, insertIndex);
    }

    function getDefaultCanvasLayoutWidth() {
        if (!bCreatorMode) return 1200;
        const rootWidth = Math.max(Number(width) || 0, PREVIEW_CONTENT_MIN + CREATOR_SIDEBAR_WIDTH + PREVIEW_SLIDER_GUTTER);
        const maxResponsiveWidth = Math.max(RESPONSIVE_SLIDER_MIN, rootWidth - CREATOR_SIDEBAR_WIDTH);
        const maxContentWidth = Math.max(PREVIEW_CONTENT_MIN, maxResponsiveWidth - PREVIEW_SLIDER_GUTTER);
        return Math.round(maxContentWidth);
    }

    function createNewTextBlockRow(insertIndex: number = -1) {
        const id = generateRowId(0, app.rowIdLength);
        const newRow: Row = {
            index: -1, id, title: 'Text Block', titleText: 'Enter your text here...',
            debugTitle: 'Text', objectWidth: 'col-12', image: '', template: 1,
            isButtonRow: false, isResultRow: false, resultGroupId: '', isInfoRow: true,
            defaultAspectWidth: 1, defaultAspectHeight: 1,
            allowedChoices: -1, currentChoices: 0, rowJustify: '',
            requireds: [], isEditModeOn: false, isRequirementOpen: false,
            objects: [], rowDesignGroups: []
        };
        insertCreatedRow(newRow, insertIndex);
    }

    function createNewImageBlockRow(insertIndex: number = -1) {
        const id = generateRowId(0, app.rowIdLength);
        const newRow: Row = {
            index: -1, id, title: '', titleText: '', debugTitle: 'Image',
            objectWidth: 'col-12', image: '', template: 1,
            isButtonRow: false, isResultRow: false, resultGroupId: '', isInfoRow: true,
            defaultAspectWidth: 1, defaultAspectHeight: 1,
            allowedChoices: -1, currentChoices: 0, rowJustify: '',
            requireds: [], isEditModeOn: false, isRequirementOpen: false,
            objects: [], rowDesignGroups: []
        };
        insertCreatedRow(newRow, insertIndex);
    }

    function handleContentDrop(e: DragEvent) {
        e.preventDefault();
        const type = e.dataTransfer?.getData('text/plain');
        if (type) {
            let targetRowIndex: number | undefined;
            let targetRowInsertIndex: number | undefined;
            let preferredRowEl: HTMLElement | null = null;
            let fallbackRowEl: HTMLElement | null = null;
            let fallbackRowIndex: number | undefined;
            let el = e.target as HTMLElement | null;
            while (el && el !== e.currentTarget) {
                for (const cls of Array.from(el.classList || [])) {
                    if (!cls.startsWith('row-')) continue;
                    let rowId: string | undefined;
                    let isPreferred = false;
                    if (cls.endsWith('-bg')) {
                        rowId = cls.slice(4, -3);
                        isPreferred = true;
                    } else if (cls.endsWith('-header')) {
                        rowId = cls.slice(4, -7);
                        isPreferred = true;
                    } else {
                        const maybeId = cls.slice(4);
                        if (rowMap.has(maybeId)) rowId = maybeId;
                    }
                    if (!rowId) continue;
                    const idx = app.rows.findIndex(r => r.id === rowId);
                    if (idx >= 0) {
                        if (isPreferred) {
                            targetRowIndex = idx;
                            preferredRowEl = el;
                            break;
                        }
                        if (typeof fallbackRowIndex === 'undefined') {
                            fallbackRowIndex = idx;
                            fallbackRowEl = el;
                        }
                    }
                }
                if (preferredRowEl) break;
                el = el.parentElement;
            }
            if (typeof targetRowIndex === 'undefined' && typeof fallbackRowIndex !== 'undefined') {
                targetRowIndex = fallbackRowIndex;
                preferredRowEl = fallbackRowEl;
            }
            if (typeof targetRowIndex !== 'undefined' && preferredRowEl) {
                const rect = preferredRowEl.getBoundingClientRect();
                targetRowInsertIndex = targetRowIndex + (e.clientY >= rect.top + rect.height / 2 ? 1 : 0);
            }
            handlePaletteDrop(type, targetRowIndex, targetRowInsertIndex, e.clientX, e.clientY);
        }
    }

    function handleContentDragOver(e: DragEvent) {
        e.preventDefault();
        if (e.dataTransfer) {
            e.dataTransfer.dropEffect = 'copy';
        }
    }

    let pointBarIsOn = $derived(
        app.pointTypes.length > 0
        || app.backpack.length > 0
        || app.importedChoicesIsOpen
        || (isViewerMode && (showViewerBackpackButton || showViewerSideMenuButton))
    );
    let pointBarScaleBaseWidth = $derived(Math.max((isFullPreview ? previewWindowWidth : contentAreaWidth) || 0, 1));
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
        let styles: string[] = [];;
        const pointBarNineSliceBg = buildNineSliceBackgroundStyle(app.styling, 'barBg', { scaleBase: `${pointBarScaleBaseWidth}px` });

        styles.push(`max-width: 100%;`);
        styles.push(`height:${pointBarRenderHeight}px;`);
        styles.push(`min-height:${pointBarRenderHeight}px;`);
        
        if (!pointBarNineSliceBg && typeof app.styling.barBackgroundColor !== 'undefined') {
            const barBackgroundFillCss = toBackgroundFillCss(app.styling.barBackgroundColor);
            if (barBackgroundFillCss) {
                styles.push(barBackgroundFillCss);
            }
        }

        if (typeof app.styling.barMargin !== 'undefined') {
            styles.push(`margin:${app.styling.barMargin}px;`);
        }

        if (typeof app.styling.barPadding !== 'undefined') {
            styles.push(`padding:${app.styling.barPadding}px;`)
        }
        if (pointBarNineSliceBg) {
            styles.push(pointBarNineSliceBg);
        } else if (app.styling.barBackgroundImage) {
            styles.push(`background-image: url('${app.styling.barBackgroundImage}');`);
            if (app.styling.isBarBgRepeat) {
                styles.push('background-repeat: repeat;');
                if (app.styling.barBgTileSize && app.styling.barBgTileSize > 0) {
                    if (app.styling.barBgTileScale) {
                        styles.push(`background-size: calc(${app.styling.barBgTileSize} / 1920 * 100vw);`);
                    } else {
                        styles.push(`background-size: ${app.styling.barBgTileSize}px;`);
                    }
                } else {
                    styles.push('background-size: auto;');
                }
                if (app.styling.barBgTileShiftX || app.styling.barBgTileShiftY) {
                    styles.push(`background-position: ${app.styling.barBgTileShiftX ?? 0}px ${app.styling.barBgTileShiftY ?? 0}px;`);
                }
            } else if (app.styling.isBarBgFitIn) {
                styles.push('background-repeat: no-repeat; background-size: contain; background-position: center;');
            } else {
                styles.push('background-size: cover;');
            }
        }
        styles.push(`${pointBarPosition}`);
        if (pointBarBgOffsetY !== 0) {
            styles.push(`transform: translateY(${pointBarBgOffsetY}px);`);
        }

        return styles.join(' ');
    });
    let pointBarTextScale = $derived(resolveDynamicTextScale(app.styling, 'barText', bCreatorMode ? previewWindowWidth : width));
    let pointBarText = $derived(`color: ${hexToRgba(app.styling.barTextColor)}; margin: ${app.styling.barTextMargin}px; padding: ${app.styling.barTextPadding}px; font-family: '${app.styling.barTextFont}'; font-size: calc(${app.styling.barTextSize}px * ${pointBarTextScale}); --icc-text-scale: ${pointBarTextScale};`);
    let pointBarIcon = $derived(`color: ${hexToRgba(app.styling.barIconColor)} !important;`);
    let pointBarCenterStyle = $derived.by(() => {
        const raw = String(app.styling.barPointBoxJustify ?? 'space-around');
        const justify = raw === 'start' ? 'flex-start' : raw === 'end' ? 'flex-end' : raw;
        return `justify-content: ${justify};`;
    });
    let pointBarCenterShellStyle = $derived(pointBarContentStyle.includes('scale(') ? 'overflow-x: hidden;' : '');
    let pointBarContentStyle = $derived.by(() => {
        let contentViewScaleMultiplier = Number(app.styling.barContentViewScaleMultiplier ?? 1);
        if (!Number.isFinite(contentViewScaleMultiplier) || contentViewScaleMultiplier <= 0) contentViewScaleMultiplier = 1;
        let viewScale = app.styling.barContentViewScaleWithViewport
            ? ((app.styling.barScaleWithViewport ? pointBarViewportScaleFactor : 1) * contentViewScaleMultiplier)
            : 1;
        if (!Number.isFinite(viewScale) || viewScale <= 0) viewScale = 1;

        const styles: string[] = [];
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
        if (app.styling.barContentViewScaleWithViewport && viewScale !== 1) {
            styles.push(`width: ${(100 / viewScale)}%;`);
            transforms.push(`scale(${viewScale})`);
        }
        if (transforms.length > 0) {
            styles.push(`transform: ${transforms.join(' ')};`);
            styles.push(`transform-origin: left center;`);
        }
        return styles.join(' ');
    });
    let globalBackgroundStyle = $derived(getExpressionProxy(app.styling, app));
    let globalForegroundStyle = $derived.by(() => {
        const raw = app.styling.foreground;
        if (!raw || typeof raw !== 'object') return null;
        return getExpressionProxy(raw, raw);
    });
    let creatorBgNineSlice = $derived(bCreatorMode ? buildNineSliceBackgroundStyle(globalBackgroundStyle, 'bg', { scaleBase: `${Math.max((isFullPreview ? fullPreviewEmulatedWidth : contentAreaWidth) || 0, 1)}px` }) : '');
    let creatorUsesScopedNineSliceBg = $derived(!!(bCreatorMode && creatorBgNineSlice));
    let canUseDynamicBackgroundFollow = $derived.by(() => {
        return !!(
            globalBackgroundStyle.isBackgroundDynamicFollow &&
            globalBackgroundStyle.backgroundImage &&
            !globalBackgroundStyle.isBackgroundFitIn &&
            !creatorUsesScopedNineSliceBg
        );
    });
    let canUseDynamicBackgroundLock = $derived(canUseDynamicBackgroundFollow && !globalBackgroundStyle.isBackgroundRepeat);
    let canUseDynamicForegroundFollow = $derived.by(() => {
        return !!(
            globalForegroundStyle &&
            getOptionBool(globalForegroundStyle.isBackgroundDynamicFollow, false) &&
            globalForegroundStyle.backgroundImage &&
            !getOptionBool(globalForegroundStyle.isBackgroundFitIn, false) &&
            !getOptionBool(globalForegroundStyle.bgNineSliceIsOn, false)
        );
    });
    let canUseDynamicForegroundLock = $derived.by(() => {
        return !!(canUseDynamicForegroundFollow && globalForegroundStyle && !getOptionBool(globalForegroundStyle.isBackgroundRepeat, false));
    });
    function scheduleDynamicBackgroundPositionUpdate() {
        if (typeof window === 'undefined') {
            updateDynamicBackgroundPosition();
            return;
        }
        if (dynamicBgUpdateQueued) return;
        dynamicBgUpdateQueued = true;
        dynamicBgRafHandle = window.requestAnimationFrame(() => {
            dynamicBgUpdateQueued = false;
            updateDynamicBackgroundPosition();
        });
    }
    function scheduleDynamicForegroundPositionUpdate() {
        if (typeof window === 'undefined') {
            updateDynamicForegroundPosition();
            return;
        }
        if (dynamicFgUpdateQueued) return;
        dynamicFgUpdateQueued = true;
        dynamicFgRafHandle = window.requestAnimationFrame(() => {
            dynamicFgUpdateQueued = false;
            updateDynamicForegroundPosition();
        });
    }
    function updateDynamicBackgroundPosition() {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock || !dynamicBgImageSize || dynamicBgImageSize.width <= 0 || dynamicBgImageSize.height <= 0) {
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
            return;
        }

        const renderWidth = Math.max((bCreatorMode ? creatorBackgroundDisplayWidth : width) || window.innerWidth || 0, 1);
        const viewHeight = Math.max(bCreatorMode ? creatorBackgroundDisplayHeight : viewportHeight, 1);
        const scaledHeight = dynamicBgImageSize.height * (renderWidth / dynamicBgImageSize.width);
        if (!Number.isFinite(scaledHeight) || scaledHeight <= viewHeight) {
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
            return;
        }

        dynamicBgCanLock = true;
        const maxShift = scaledHeight - viewHeight;
        const scrollY = Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0);
        const nextOffset = -Math.min(scrollY, maxShift);
        if (nextOffset !== dynamicBgOffsetY) {
            dynamicBgOffsetY = nextOffset;
        }
    }
    function updateDynamicForegroundPosition() {
        if (typeof window === 'undefined' || !canUseDynamicForegroundLock || !dynamicFgImageSize || dynamicFgImageSize.width <= 0 || dynamicFgImageSize.height <= 0) {
            dynamicFgOffsetY = 0;
            dynamicFgCanLock = false;
            return;
        }

        const renderWidth = Math.max((bCreatorMode ? creatorBackgroundDisplayWidth : width) || window.innerWidth || 0, 1);
        const viewHeight = Math.max(bCreatorMode ? creatorBackgroundDisplayHeight : viewportHeight, 1);
        const scaledHeight = dynamicFgImageSize.height * (renderWidth / dynamicFgImageSize.width);
        if (!Number.isFinite(scaledHeight) || scaledHeight <= viewHeight) {
            dynamicFgOffsetY = 0;
            dynamicFgCanLock = false;
            return;
        }

        dynamicFgCanLock = true;
        const maxShift = scaledHeight - viewHeight;
        const scrollY = Math.max(window.scrollY || document.documentElement.scrollTop || 0, 0);
        const nextOffset = -Math.min(scrollY, maxShift);
        if (nextOffset !== dynamicFgOffsetY) {
            dynamicFgOffsetY = nextOffset;
        }
    }
    $effect(() => {
        if (typeof window === 'undefined' || !globalBackgroundStyle.backgroundImage || creatorUsesScopedNineSliceBg) {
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
            scheduleDynamicBackgroundPositionUpdate();
        };
        img.onerror = () => {
            if (cancelled) return;
            dynamicBgImageSize = null;
            dynamicBgOffsetY = 0;
            dynamicBgCanLock = false;
        };
        img.src = globalBackgroundStyle.backgroundImage;
        return () => {
            cancelled = true;
            if (typeof window !== 'undefined' && dynamicBgRafHandle !== 0) {
                window.cancelAnimationFrame(dynamicBgRafHandle);
                dynamicBgRafHandle = 0;
                dynamicBgUpdateQueued = false;
            }
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !globalForegroundStyle?.backgroundImage || getOptionBool(globalForegroundStyle.bgNineSliceIsOn, false)) {
            dynamicFgImageSize = null;
            dynamicFgOffsetY = 0;
            dynamicFgCanLock = false;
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
            scheduleDynamicForegroundPositionUpdate();
        };
        img.onerror = () => {
            if (cancelled) return;
            dynamicFgImageSize = null;
            dynamicFgOffsetY = 0;
            dynamicFgCanLock = false;
        };
        img.src = globalForegroundStyle.backgroundImage;
        return () => {
            cancelled = true;
            if (typeof window !== 'undefined' && dynamicFgRafHandle !== 0) {
                window.cancelAnimationFrame(dynamicFgRafHandle);
                dynamicFgRafHandle = 0;
                dynamicFgUpdateQueued = false;
            }
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicBackgroundLock) {
            return;
        }
        const update = () => scheduleDynamicBackgroundPositionUpdate();
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            if (dynamicBgRafHandle !== 0) {
                window.cancelAnimationFrame(dynamicBgRafHandle);
                dynamicBgRafHandle = 0;
                dynamicBgUpdateQueued = false;
            }
        };
    });
    $effect(() => {
        if (typeof window === 'undefined' || !canUseDynamicForegroundLock) {
            return;
        }
        const update = () => scheduleDynamicForegroundPositionUpdate();
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            if (dynamicFgRafHandle !== 0) {
                window.cancelAnimationFrame(dynamicFgRafHandle);
                dynamicFgRafHandle = 0;
                dynamicFgUpdateQueued = false;
            }
        };
    });
    $effect(() => {
        width;
        previewWindowWidth;
        creatorPreviewScale;
        contentAreaWidth;
        viewportHeight;
        bCreatorMode;
        dynamicBgImageSize;
        canUseDynamicBackgroundLock;
        scheduleDynamicBackgroundPositionUpdate();
    });
    $effect(() => {
        width;
        previewWindowWidth;
        creatorPreviewScale;
        contentAreaWidth;
        viewportHeight;
        bCreatorMode;
        dynamicFgImageSize;
        canUseDynamicForegroundLock;
        scheduleDynamicForegroundPositionUpdate();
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

    let creatorContentAreaBackground = $derived.by(() => {
        if (!bCreatorMode) return '';
        const styles: string[] = [];
        const bgVignette = buildVignetteInsetShadow(globalBackgroundStyle, 'bg', { viewportWidth: creatorBackgroundRenderWidth });
        const bgMask = getOptionBool(globalBackgroundStyle.bgVignetteAffectText, true) ? buildVignetteMaskImage(globalBackgroundStyle, 'bg', { viewportWidth: creatorBackgroundRenderWidth }) : '';
        const bgMaskComposite = getVignetteMaskComposite(globalBackgroundStyle, 'bg');
        const bgOverlayCss = buildVignetteOverlayLayerCss(globalBackgroundStyle, 'bg', {
            viewportWidth: creatorBackgroundRenderWidth,
            size: '100% 100%',
            position: '0 0'
        });
        if (creatorUsesScopedNineSliceBg) {
            styles.push(creatorBgNineSlice);
        } else {
            if (globalBackgroundStyle.backgroundImage) {
                styles.push(`background-image: url('${globalBackgroundStyle.backgroundImage}');`);
            }
            const globalBackgroundFillCss = toBackgroundFillCss(globalBackgroundStyle.backgroundColor);
            if (globalBackgroundFillCss) {
                styles.push(globalBackgroundFillCss);
            }
            if (globalBackgroundStyle.isBackgroundRepeat) {
                styles.push('background-repeat: repeat;');
                if (globalBackgroundStyle.bgTileSize && globalBackgroundStyle.bgTileSize > 0) {
                    const tileSize = Number(globalBackgroundStyle.bgTileSize);
                    if (globalBackgroundStyle.bgTileScale) {
                        const previewScaleWidth = Math.max(creatorBackgroundRenderWidth || width || 1, 1);
                        styles.push(`background-size: ${(tileSize * previewScaleWidth) / 1920}px;`);
                    } else {
                        styles.push(`background-size: ${tileSize}px;`);
                    }
                }
                const tileShiftX = Number(globalBackgroundStyle.bgTileShiftX ?? 0);
                const tileShiftY = Number(globalBackgroundStyle.bgTileShiftY ?? 0);
                styles.push(`background-position: ${creatorBackgroundViewportLeft + tileShiftX}px ${tileShiftY}px;`);
                if (globalBackgroundStyle.isBackgroundDynamicFollow) {
                    styles.push('background-attachment: scroll;');
                } else {
                    styles.push('background-attachment: fixed;');
                }
            } else if (globalBackgroundStyle.isBackgroundFitIn) {
                styles.push('background-repeat: no-repeat;');
                styles.push(`background-size: ${creatorBackgroundDisplayWidth}px ${creatorBackgroundDisplayHeight}px;`);
                styles.push('background-attachment: fixed;');
                styles.push(`background-position: ${creatorBackgroundViewportLeft}px 0px;`);
            } else if (canUseDynamicBackgroundLock && dynamicBgCanLock) {
                styles.push('background-repeat: no-repeat;');
                styles.push(`background-size: ${creatorBackgroundDisplayWidth}px auto;`);
                styles.push('background-attachment: fixed;');
                styles.push(`background-position: ${creatorBackgroundViewportLeft}px ${dynamicBgOffsetY}px;`);
                styles.push('will-change: background-position;');
            } else {
                styles.push('background-repeat: no-repeat;');
                if (dynamicBgImageSize?.width && dynamicBgImageSize?.height) {
                    const scale = Math.max(
                        creatorBackgroundDisplayWidth / dynamicBgImageSize.width,
                        creatorBackgroundDisplayHeight / dynamicBgImageSize.height
                    );
                    const renderW = Math.max(dynamicBgImageSize.width * scale, 1);
                    const renderH = Math.max(dynamicBgImageSize.height * scale, 1);
                    styles.push(`background-size: ${renderW}px ${renderH}px;`);
                    const centeredLeft = creatorBackgroundViewportCenterX - (renderW / 2);
                    styles.push(`background-position: ${centeredLeft}px 0px;`);
                } else {
                    styles.push(`background-size: ${creatorBackgroundDisplayWidth}px auto;`);
                    styles.push(`background-position: ${creatorBackgroundViewportLeft}px 0px;`);
                }
                styles.push('background-attachment: fixed;');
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
        if (app.useVW) {
            styles.push('font-size: 0.835vw;');
        }
        return styles.join(' ');
    });
    let creatorContentAreaBackgroundOverlay = $derived.by(() => {
        if (!bCreatorMode) return '';
        const overlayCss = buildVignetteOverlayLayerCss(globalBackgroundStyle, 'bg', {
            viewportWidth: creatorBackgroundRenderWidth,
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
    let creatorContentAreaStyle = $derived.by(() => {
        const styles: string[] = [
            `width: ${contentAreaWidth}px;`,
            `max-width: ${contentAreaWidth}px;`,
            'min-width: 320px;',
            bCreatorMode ? `margin-left: ${CREATOR_SIDEBAR_WIDTH}px;` : 'margin: 0 auto;',
            'flex: 0 0 auto;',
            'overflow-x: hidden;',
            'position: relative;',
            'isolation: isolate;'
        ];
        if (bCreatorMode) styles.push('margin-right: auto;');
        if (creatorContentAreaBackground) styles.push(creatorContentAreaBackground);
        return styles.join(' ');
    });
    let background = $derived.by(() => {
        let styles: string[] = [];;
        const bgVignette = buildVignetteInsetShadow(globalBackgroundStyle, 'bg', { viewportWidth: bCreatorMode ? previewWindowWidth : width });
        const bgMask = getOptionBool(globalBackgroundStyle.bgVignetteAffectText, true) ? buildVignetteMaskImage(globalBackgroundStyle, 'bg', { viewportWidth: bCreatorMode ? previewWindowWidth : width }) : '';
        const bgMaskComposite = getVignetteMaskComposite(globalBackgroundStyle, 'bg');
        const bgOverlayCss = buildVignetteOverlayLayerCss(globalBackgroundStyle, 'bg', {
            viewportWidth: bCreatorMode ? previewWindowWidth : width,
            size: '100% 100%',
            position: '0 0'
        });
        styles.push('isolation: isolate;');

        const nineSliceBg = buildNineSliceBackgroundStyle(globalBackgroundStyle, 'bg', { scaleBase: `${Math.max(width || 0, 1)}px` });
        if (creatorUsesScopedNineSliceBg) {
            styles.push('background: none;');
        } else if (nineSliceBg) {
            styles.push(nineSliceBg);
        } else {
            if (globalBackgroundStyle.backgroundImage) {
                styles.push(`background-image: url('${globalBackgroundStyle.backgroundImage}');`);
            }
            const globalBackgroundFillCss = toBackgroundFillCss(globalBackgroundStyle.backgroundColor);
            if (globalBackgroundFillCss) {
                styles.push(globalBackgroundFillCss);
            }
            if (globalBackgroundStyle.isBackgroundRepeat) {
                styles.push(`background-repeat: repeat;`);
                if (globalBackgroundStyle.bgTileSize && globalBackgroundStyle.bgTileSize > 0) {
                    const tileSize = Number(globalBackgroundStyle.bgTileSize);
                    if (globalBackgroundStyle.bgTileScale) {
                        const previewScaleWidth = Math.max((bCreatorMode ? previewWindowWidth : width) || (typeof window !== 'undefined' ? window.innerWidth : 0) || 1, 1);
                        styles.push(`background-size: ${(tileSize * previewScaleWidth) / 1920}px;`);
                    } else {
                        styles.push(`background-size: ${tileSize}px;`);
                    }
                }
                if (globalBackgroundStyle.bgTileShiftX || globalBackgroundStyle.bgTileShiftY) {
                    styles.push(`background-position: ${globalBackgroundStyle.bgTileShiftX ?? 0}px ${globalBackgroundStyle.bgTileShiftY ?? 0}px;`);
                }
                if (globalBackgroundStyle.isBackgroundDynamicFollow) {
                    styles.push('background-attachment: scroll;');
                }
            } else if (globalBackgroundStyle.isBackgroundFitIn) {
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
        if (!creatorUsesScopedNineSliceBg && bgVignette && !bgOverlayCss) {
            styles.push(`box-shadow: ${bgVignette};`);
        }
        if (!creatorUsesScopedNineSliceBg && bgMask) {
            styles.push(`-webkit-mask-image: ${bgMask}; -webkit-mask-repeat: no-repeat; -webkit-mask-size: 100% 100%; -webkit-mask-origin: padding-box; -webkit-mask-clip: padding-box; -webkit-mask-composite: ${bgMaskComposite.webkit};`);
            styles.push(`mask-image: ${bgMask}; mask-repeat: no-repeat; mask-size: 100% 100%; mask-origin: padding-box; mask-clip: padding-box; mask-composite: ${bgMaskComposite.standard};`);
        }
        if (pointBarIsOn && !creatorUsesScopedNineSliceBg) {
            styles.push(`padding-bottom: ${pointBarReservedSpacePx}px;`);
        }

        if(app.useVW) {
            styles.push(`font-size: 0.835vw;`);
        }
        
        return styles.join(' '); 
    });
    let globalForegroundStyles = $derived.by(() => {
        if (!globalForegroundStyle) return { layer: '', overlay: '' };
        const fgColorRaw = String(globalForegroundStyle.backgroundColor ?? '').trim().toLowerCase();
        const fgColorFallbackOn = !!fgColorRaw && fgColorRaw !== '#ffffffff';
        const fgColorOn = typeof globalForegroundStyle.bgColorIsOn === 'undefined'
            ? fgColorFallbackOn
            : getOptionBool(globalForegroundStyle.bgColorIsOn, false);
        const fgNineSliceOn = getOptionBool(globalForegroundStyle.bgNineSliceIsOn, false);
        const fgVignetteOn = getOptionBool(globalForegroundStyle.bgVignetteIsOn, false);
        const hasForeground = !!globalForegroundStyle.backgroundImage
            || fgColorOn
            || fgNineSliceOn
            || fgVignetteOn;
        if (!hasForeground) return { layer: '', overlay: '' };

        const fgViewportWidth = Math.max((bCreatorMode ? previewWindowWidth : width) || 1, 1);
        const styles: string[] = [
            'position: absolute;',
            'inset: 0;',
            'pointer-events: none;',
            'z-index: 60;'
        ];
        const fgNineSlice = fgNineSliceOn
            ? buildNineSliceBackgroundStyle(globalForegroundStyle, 'bg', { scaleBase: `${Math.max((bCreatorMode ? previewWindowWidth : width) || 0, 1)}px` })
            : '';
        if (fgNineSlice) {
            styles.push(fgNineSlice);
        } else {
            if (globalForegroundStyle.backgroundImage) {
                styles.push(`background-image: url('${globalForegroundStyle.backgroundImage}');`);
            }
            if (fgColorOn) {
                const globalForegroundFillCss = toBackgroundFillCss(globalForegroundStyle.backgroundColor);
                if (globalForegroundFillCss) {
                    styles.push(globalForegroundFillCss);
                }
            }
            if (getOptionBool(globalForegroundStyle.isBackgroundRepeat, false)) {
                styles.push('background-repeat: repeat;');
                if (globalForegroundStyle.bgTileSize && globalForegroundStyle.bgTileSize > 0) {
                    const tileSize = Number(globalForegroundStyle.bgTileSize);
                    if (getOptionBool(globalForegroundStyle.bgTileScale, false)) {
                        const scaleWidth = bCreatorMode
                            ? Math.max(creatorBackgroundRenderWidth || width || 1, 1)
                            : fgViewportWidth;
                        styles.push(`background-size: ${(tileSize * scaleWidth) / 1920}px;`);
                    } else {
                        styles.push(`background-size: ${tileSize}px;`);
                    }
                }
                const tileShiftX = Number(globalForegroundStyle.bgTileShiftX ?? 0);
                const tileShiftY = Number(globalForegroundStyle.bgTileShiftY ?? 0);
                if (bCreatorMode) {
                    styles.push(`background-position: ${creatorBackgroundViewportLeft + tileShiftX}px ${tileShiftY}px;`);
                } else if (tileShiftX || tileShiftY) {
                    styles.push(`background-position: ${tileShiftX}px ${tileShiftY}px;`);
                }
                if (getOptionBool(globalForegroundStyle.isBackgroundDynamicFollow, false)) {
                    styles.push('background-attachment: scroll;');
                } else if (bCreatorMode) {
                    styles.push('background-attachment: fixed;');
                }
            } else if (getOptionBool(globalForegroundStyle.isBackgroundFitIn, false)) {
                styles.push('background-repeat: no-repeat;');
                if (bCreatorMode) {
                    styles.push(`background-size: ${creatorBackgroundDisplayWidth}px ${creatorBackgroundDisplayHeight}px;`);
                    styles.push('background-attachment: fixed;');
                    styles.push(`background-position: ${creatorBackgroundViewportLeft}px 0px;`);
                } else {
                    styles.push('background-size: 100% 100%;');
                    styles.push('background-position: center top;');
                }
            } else if (canUseDynamicForegroundLock && dynamicFgCanLock && getOptionBool(globalForegroundStyle.isBackgroundDynamicFollow, false)) {
                styles.push('background-repeat: no-repeat;');
                if (bCreatorMode) {
                    styles.push(`background-size: ${creatorBackgroundDisplayWidth}px auto;`);
                    styles.push('background-attachment: fixed;');
                    styles.push(`background-position: ${creatorBackgroundViewportLeft}px ${dynamicFgOffsetY}px;`);
                    styles.push('will-change: background-position;');
                } else {
                    styles.push('background-size: 100% auto;');
                    styles.push('background-attachment: fixed;');
                    styles.push(`background-position: center ${dynamicFgOffsetY}px;`);
                }
            } else {
                styles.push('background-repeat: no-repeat;');
                if (bCreatorMode) {
                    if (dynamicFgImageSize?.width && dynamicFgImageSize?.height) {
                        const scale = Math.max(
                            creatorBackgroundDisplayWidth / dynamicFgImageSize.width,
                            creatorBackgroundDisplayHeight / dynamicFgImageSize.height
                        );
                        const renderW = Math.max(dynamicFgImageSize.width * scale, 1);
                        const renderH = Math.max(dynamicFgImageSize.height * scale, 1);
                        styles.push(`background-size: ${renderW}px ${renderH}px;`);
                        const centeredLeft = creatorBackgroundViewportCenterX - (renderW / 2);
                        styles.push(`background-position: ${centeredLeft}px 0px;`);
                    } else {
                        styles.push(`background-size: ${creatorBackgroundDisplayWidth}px auto;`);
                        styles.push(`background-position: ${creatorBackgroundViewportLeft}px 0px;`);
                    }
                    styles.push('background-attachment: fixed;');
                } else {
                    styles.push('background-size: cover;');
                    // Match base/global background default behavior.
                    styles.push('background-attachment: fixed;');
                    styles.push('background-position: center top;');
                }
            }
        }
        const fgVignette = buildVignetteInsetShadow(globalForegroundStyle, 'bg', { viewportWidth: fgViewportWidth });
        const fgMask = getOptionBool(globalForegroundStyle.bgVignetteAffectText, true)
            ? buildVignetteMaskImage(globalForegroundStyle, 'bg', { viewportWidth: fgViewportWidth })
            : '';
        const fgMaskComposite = getVignetteMaskComposite(globalForegroundStyle, 'bg');
        const fgOverlayCss = buildVignetteOverlayLayerCss(globalForegroundStyle, 'bg', {
            viewportWidth: fgViewportWidth,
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
    let globalBackgroundOverlay = $derived.by(() => {
        if (bCreatorMode) return '';
        const overlayCss = buildVignetteOverlayLayerCss(globalBackgroundStyle, 'bg', {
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
    let rootBackground = $derived(bCreatorMode ? 'background: none;' : background);
    let mainStyle = $derived.by(() => {
        let styles: string[] = [];

        if (creatorUsesScopedNineSliceBg) {
            // Let the flex row grow with content so the scoped background covers the full page, not only the viewport.
            styles.push(`height: auto; min-height: 100vh;`);
        }

        if (app.showMusicPlayer) {
            styles.push(`padding-top: 32px;`);
        }

        return styles.join(' ');
    });
    let bgmBar = $derived.by(() => {
        if (bCreatorMode) {
            return `left: ${CREATOR_SIDEBAR_WIDTH}px; width: ${contentAreaWidth}px; max-width: ${contentAreaWidth}px;`;
        }
        return 'left: 0; width: 100%; max-width: 100vw;';
    });
    let bgmTime = $derived.by(() => {
        return `${calTime(bgmVariables.curBgmTime)} | ${calTime(bgmVariables.curBgmLength)}`;
    });
    let curBgmTime = $state(0);
    let curVolume = $state(100);
    let isChangingVol = $state(false);
    let menuStyle = $derived.by(() => {
        const anchor = menuVariables.anchor;
        if (anchor && menu) {
            const rect = anchor.getBoundingClientRect();
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            let xPos = rect.left + window.scrollX;
            let yPos = rect.top + window.scrollY;
            let xPosText = `left: ${xPos}px;`;
            let yPosText = `top: ${yPos}px;`;

            if (rect.left + 120 > viewportWidth) {
                xPos = rect.right + window.scrollX;
                xPosText = `left: ${xPos - 120}px; right: auto;`;
            }

            if (rect.top + 300 > viewportHeight) {
                yPos = rect.bottom + window.scrollY;
                yPosText = `top: ${yPos - 300}px; bottom: auto;`;
            }
            
            return `${xPosText} ${yPosText} height: 290px; z-index: 89;`;
        }
        return '';
    });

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

    $effect(() => {
        if (menuVariables.isOpen) {
            menu.setOpen(true);
        }
    });

    $effect(() => {
        if (isFullPreview) {
            window.scrollTo(0, 0);
        }
    });

    function rowContext(e: MouseEvent, row: Row, num: number) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (menuVariables.isOpen) {
            menuVariables.isOpen = false;
            removeAnchor();
        }
        menuVariables.anchor = target.parentElement;
        menuVariables.copy = () => copyRow(row);
        menuVariables.paste = () => pasteRow(num);
        menuVariables.clear = () => clearClipboard(0);
        menuVariables.export = () => exportData(row, 'row');
        menuVariables.importType = 'row';
        menuVariables.importNum = num + 1;
        tick().then(() => {
            menuVariables.isOpen = true;
        });
    }

    function calTime(num: number) {
        const h = Math.floor(num / 3600);
        const m = Math.floor((num % 3600) / 60);
        const s = Math.floor(num % 60);
        const rm = String(m).padStart(2, '0');
        const rs = String(s).padStart(2, '0');

        return h > 0 ? `${h}:${rm}:${rs}` : `${rm}:${rs}`;
    }

    function cloneRow(row: Row, num: number) {
        let id = generateRowId(0, app.rowIdLength);
        let clone: Row = cloneWithoutTransientImageLoadingState(row);
        const choiceIdRemap = new Map<string, string>();

        clone.id = id;
        clone.index = num + 1;
        app.rows.splice(num + 1, 0, clone);
        rowMap.set(id, app.rows[num + 1]);

        for (let i = 0; i < app.rows[num + 1].objects.length; i++) {
            const cChoice = app.rows[num + 1].objects[i];
            const oldChoiceId = cChoice.id;

            cChoice.id = generateObjectId(0, app.objectIdLength);
            choiceIdRemap.set(oldChoiceId, cChoice.id);
            cChoice.index = i;
            cChoice.isActive = false;
            delete cChoice.forcedActivated;
            delete cChoice.appliedDisChoices;

            for (let j = 0; j < cChoice.scores.length; j++) {
                const score = cChoice.scores[j];

                score.idx = generateScoreId(0, 5);
                scoreSet.add(score.idx);
                delete score.isActive;
                delete score.setValue;
                deleteDiscount(score);
            }

            for (let j = 0; j < cChoice.addons.length; j++) {
                const addon = cChoice.addons[j];

                addon.parentId = cChoice.id;
                if (addon.isSelectable) {
                    addon.isActive = false;
                    delete addon.forcedActivated;
                    delete addon.appliedDisChoices;
                    addon.id = generateObjectId(0, 4, true);

                    if (addon.scores) {
                        for (let k = 0; k < addon.scores.length; k++) {
                            const score = addon.scores[k];

                            score.idx = generateScoreId(0, 5);
                            scoreSet.add(score.idx);
                            if (addon.isSelectableMultiple) {
                                delete score.isActiveMul;
                                delete score.isActiveMulMinus;
                            } else {
                                delete score.isActive;
                            }
                            delete score.setValue;
                            deleteDiscount(score);
                        }
                    }
                }
            }

            if (cChoice.backpackBtnRequirement) {
                if (typeof app.hideBackpackBtn !== 'undefined') {
                    app.hideBackpackBtn += 1;
                } else {
                    delete cChoice.backpackBtnRequirement;
                }
            }

            if (cChoice.groups) {
                for (let j = 0; j < cChoice.groups.length; j++) {
                    let group = groupMap.get(cChoice.groups[j]);
                    if (typeof group !== 'undefined') {
                        let elementIndex = group.elements.indexOf(cChoice.id);
                        if (elementIndex === -1) group.elements.push(cChoice.id);
                    }
                }
            }

            if (cChoice.objectDesignGroups) {
                for (let j = 0; j < cChoice.objectDesignGroups.length; j++) {
                    let dGroup = objectDesignMap.get(cChoice.objectDesignGroups[j]);
                    if (typeof dGroup !== 'undefined') {
                        let elementIndex = dGroup.elements.indexOf(cChoice.id);
                        if (elementIndex === -1) dGroup.elements.push(cChoice.id);
                    }
                }
            }

            choiceMap.set(cChoice.id, {choice: app.rows[num + 1].objects[i], row: app.rows[num + 1]});
            if (cChoice.addons) {
                for (let j = 0; j < cChoice.addons.length; j++) {
                    const addon = cChoice.addons[j];

                    if (addon.isSelectable) {
                        choiceMap.set(addon.id, {choice: app.rows[num + 1].objects[i].addons[j] as SelectableAddon, row: app.rows[num + 1]});
                    }
                }
            }
        }

        if (clone.isChoiceFreeForm && clone.freeFormChoiceData) {
            const freeFormChoiceData = clone.freeFormChoiceData;

            if (Array.isArray(freeFormChoiceData.layouts)) {
                for (const layout of freeFormChoiceData.layouts) {
                    if (!Array.isArray(layout?.choices)) continue;
                    for (const placement of layout.choices) {
                        const nextId = choiceIdRemap.get(placement.choiceId);
                        if (nextId) placement.choiceId = nextId;
                    }
                }
            }

            if (Array.isArray(freeFormChoiceData.choices)) {
                for (const placement of freeFormChoiceData.choices) {
                    const nextId = choiceIdRemap.get(placement.choiceId);
                    if (nextId) placement.choiceId = nextId;
                }
            }
        }

        if (clone.groups) {
            for (let i = 0; i < clone.groups.length; i++) {
                let group = groupMap.get(clone.groups[i]);
                if (typeof group !== 'undefined') {
                    let elementIndex = group.rowElements.indexOf(clone.id);
                    if (elementIndex === -1) group.rowElements.push(clone.id);
                }
            }
        }

        if (clone.rowDesignGroups) {
            for (let i = 0; i < clone.rowDesignGroups.length; i++) {
                let dGroup = rowDesignMap.get(clone.rowDesignGroups[i]);
                if (typeof dGroup !== 'undefined') {
                    let elementIndex = dGroup.elements.indexOf(clone.id);
                    if (elementIndex === -1) dGroup.elements.push(clone.id);
                }
            }
        }

        for (let i = num + 1; i < app.rows.length; i++) {
            app.rows[i].index = i;
        }
    }

    function createNewRow(index: number) {
        let id = generateRowId(0, app.rowIdLength);
        let idx = app.rows.length;
        if (index === -1) {
            app.rows.push({
                index: idx,
                id: id,
                title: app.defaultRowTitle,
                titleText: app.defaultRowText,
                debugTitle: '',
                objectWidth: app.defaultRowWidth,
                image: '',
                template: app.defaultRowTemplate,
                isButtonRow: false,
                isResultRow: false,
                resultGroupId: '',
                isInfoRow: false,
                defaultAspectWidth: 1,
                defaultAspectHeight: 1,
                allowedChoices: app.defaultRowAllowedChoices,
                currentChoices: 0,
                rowJustify: app.defaultRowJustify,
                requireds: [],
                isEditModeOn: false,
                isRequirementOpen: false,
                objects: [],
                rowDesignGroups: []
            });
            rowMap.set(id, app.rows[idx]);
        } else {
            app.rows.splice(index, 0, {
                index: index,
                id: id,
                title: app.defaultRowTitle,
                titleText: app.defaultRowText,
                debugTitle: '',
                objectWidth: app.defaultRowWidth,
                image: '',
                template: app.defaultRowTemplate,
                isButtonRow: false,
                buttonType: true,
                buttonId: '',
                buttonText: 'Click',
                buttonRandom: false,
                buttonRandomNumber: 1,
                isResultRow: false,
                resultGroupId: '',
                isInfoRow: false,
                defaultAspectWidth: 1,
                defaultAspectHeight: 1,
                allowedChoices: app.defaultRowAllowedChoices,
                currentChoices: 0,
                rowJustify: app.defaultRowJustify,
                requireds: [],
                isEditModeOn: false,
                isRequirementOpen: false,
                objects: [],
                rowDesignGroups: []
            });
            for (let i = index + 1; i < app.rows.length; i++) {
                app.rows[i].index = i;
            }
            rowMap.set(id, app.rows[index]);
        }
    }

    function copyRow(row: Row) {
        if (typeof app.tmpRow === 'undefined') app.tmpRow = [];
        app.tmpRow.length = 0;
        app.tmpRow.push(cloneWithoutTransientImageLoadingState(row));
        snackbarVariables.labelText = 'Copied to clipboard.';
        snackbarVariables.isOpen = true;
    }

    function pasteAction(e: MouseEvent, num: number) {
        e.preventDefault();
        pasteRow(num);
        (e.currentTarget as HTMLElement)?.blur();
    }

    function pasteRow(num: number) {
        if (typeof app.tmpRow === 'undefined' || app.tmpRow.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            let id = generateRowId(0, app.rowIdLength);
            let clone: Row = cloneWithoutTransientImageLoadingState(app.tmpRow[0]);
            let index = app.rows.length;

            clone.id = id;
            if (num === -1) {
                app.rows.push(clone);
            } else {
                app.rows.splice(num + 1, 0, clone);
                index = num + 1;
            }
            rowMap.set(id, app.rows[index]);

            for (let i = 0; i < app.rows[index].objects.length; i++) {
                const cChoice = app.rows[index].objects[i];

                cChoice.id = generateObjectId(0, app.objectIdLength);
                cChoice.index = i;
                cChoice.isActive = false;
                delete cChoice.forcedActivated;
                delete cChoice.appliedDisChoices;

                for (let j = 0; j < cChoice.scores.length; j++) {
                    const score = cChoice.scores[j];

                    score.idx = generateScoreId(0, 5);
                    scoreSet.add(score.idx);
                    delete score.isActive;
                    delete score.setValue;
                    deleteDiscount(score);
                }

                for (let j = 0; j < cChoice.addons.length; j++) {
                    const addon = cChoice.addons[j];

                    addon.parentId = cChoice.id;
                    if (addon.isSelectable) {
                        addon.id = generateObjectId(0, 4, true);
                        addon.isActive = false;
                        delete addon.forcedActivated;
                        delete addon.appliedDisChoices;

                        if (addon.scores) {
                            for (let k = 0; k < addon.scores.length; k++) {
                                const score = addon.scores[k];

                                score.idx = generateScoreId(0, 5);
                                scoreSet.add(score.idx);
                                if (addon.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);
                            }
                        }
                    }
                }

                if (cChoice.backpackBtnRequirement) {
                    if (typeof app.hideBackpackBtn !== 'undefined') {
                        app.hideBackpackBtn += 1;
                    } else {
                        delete cChoice.backpackBtnRequirement;
                    }
                }

                if (cChoice.groups) {
                    for (let j = 0; j < cChoice.groups.length; j++) {
                        let group = groupMap.get(cChoice.groups[j]);
                        if (typeof group !== 'undefined') {
                            let elementIndex = group.elements.indexOf(cChoice.id);
                            if (elementIndex === -1) group.elements.push(cChoice.id);
                        }
                    }
                }

                if (cChoice.objectDesignGroups) {
                    for (let j = 0; j < cChoice.objectDesignGroups.length; j++) {
                        let dGroup = objectDesignMap.get(cChoice.objectDesignGroups[j]);
                        if (typeof dGroup !== 'undefined') {
                            let elementIndex = dGroup.elements.indexOf(cChoice.id);
                            if (elementIndex === -1) dGroup.elements.push(cChoice.id);
                        }
                    }
                }

                choiceMap.set(cChoice.id, {choice: app.rows[index].objects[i], row: app.rows[index]});
                if (cChoice.addons) {
                    for (let j = 0; j < cChoice.addons.length; j++) {
                        const addon = cChoice.addons[j];

                        if (addon.isSelectable) {
                            choiceMap.set(addon.id, {choice: app.rows[index].objects[i].addons[j] as SelectableAddon, row: app.rows[index]});
                        }
                    }
                }
            }

            if (clone.groups) {
                for (let i = 0; i < clone.groups.length; i++) {
                    let group = groupMap.get(clone.groups[i]);
                    if (typeof group !== 'undefined') {
                        let elementIndex = group.rowElements.indexOf(clone.id);
                        if (elementIndex === -1) group.rowElements.push(clone.id);
                    }
                }
            }

            if (clone.rowDesignGroups) {
                for (let i = 0; i < clone.rowDesignGroups.length; i++) {
                    let dGroup = rowDesignMap.get(clone.rowDesignGroups[i]);
                    if (typeof dGroup !== 'undefined') {
                        let elementIndex = dGroup.elements.indexOf(clone.id);
                        if (elementIndex === -1) dGroup.elements.push(clone.id);
                    }
                }
            }

            if (num === -1) {
                const idx = app.rows.length - 1;
                app.rows[idx].index = idx;
            } else {
                for (let i = num + 1; i < app.rows.length; i++) {
                    app.rows[i].index = i;
                }
            }
        }
    }

    function deleteRow(row: Row, num: number) {
        function deleteProc() {
            for (let i = 0; i < row.objects.length; i++) {
                const choice = row.objects[i];

                if (choice.backpackBtnRequirement) {
                    if (choice.isActive) {
                        app.btnBackpackIsOn -= 1;
                    }
                    app.hideBackpackBtn -= 1;
                }

                if (choice.groups) {
                    for (let j = 0; j < choice.groups.length; j++) {
                        let group = groupMap.get(choice.groups[j]);
                        if (typeof group !== 'undefined') {
                            let elementIndex = group.elements.indexOf(choice.id);
                            if (elementIndex !== -1) group.elements.splice(elementIndex, 1);
                        }
                    }
                }
                if (choice.objectDesignGroups) {
                    for (let j = 0; j < choice.objectDesignGroups.length; j++) {
                        let dGroup = objectDesignMap.get(choice.objectDesignGroups[j]);
                        if (typeof dGroup !== 'undefined') {
                            let elementIndex = dGroup.elements.indexOf(choice.id);
                            if (elementIndex !== -1) dGroup.elements.splice(elementIndex, 1);
                        }
                    }
                }

                activatedMap.delete(choice.id);
                tmpActivatedMap.delete(choice.id);
                choiceMap.delete(choice.id);
            }

            if (row.groups) {
                for (let i = 0; i < row.groups.length; i++) {
                    let group = groupMap.get(row.groups[i]);
                    if (typeof group !== 'undefined') {
                        let elementIndex = group.rowElements.indexOf(row.id);
                        if (elementIndex !== -1) group.rowElements.splice(elementIndex, 1);
                    }
                }
            }
            if (row.rowDesignGroups) {
                for (let i = 0; i < row.rowDesignGroups.length; i++) {
                    let dGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                    if (typeof dGroup !== 'undefined') {
                        let elementIndex = dGroup.elements.indexOf(row.id);
                        if (elementIndex !== -1) dGroup.elements.splice(elementIndex, 1);
                    }
                }
            }

            app.rows.splice(num, 1);
            rowMap.delete(row.id);
            for (let i = num; i < app.rows.length; i++) {
                app.rows[i].index = i;
            }
        }
        if (app.checkDeleteRow) {
            dlgVariables.currentDialog = 'dlgCommon';
            dlgVariables.row = row;
            dlgVariables.context = 'Are you sure you want to delete this row?<br>Be sure to deselect all choices before deleting this row.';
            dlgVariables.title = '';
            dlgVariables.cFunc = (e: CustomEvent) => {
                if (e.detail.action === 'accept') {
                    deleteProc();
                }
            }
        } else {
            deleteProc();
        }
    }

    function moveRowUp(num: number) {
        if (num > 0) {
            [app.rows[num - 1], app.rows[num]] = [app.rows[num], app.rows[num - 1]];
            app.rows[num - 1].index -= 1;
            app.rows[num].index += 1;
        }
    }

    function moveRowDown(num: number) {
        if (num < app.rows.length - 1) {
            [app.rows[num], app.rows[num + 1]] = [app.rows[num + 1], app.rows[num]];
            app.rows[num].index -= 1;
            app.rows[num + 1].index += 1;
        }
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

    function buildContext(e: MouseEvent) {
        const target = e.currentTarget as HTMLElement;
        e.preventDefault();
        target.blur();
        if (!canShowBuildFormButton) return;
        currentDialog = 'appBuildForm';
    }

</script>
<style>
    .list-menu-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 99;
    }
    .list-menu-dropdown {
        position: fixed;
        top: 52px;
        left: 70px;
        z-index: 100;
        background: var(--mdc-theme-surface, #fff);
        border: 1px solid var(--mdc-theme-text-hint-on-background, #ccc);
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        flex-direction: column;
        min-width: 160px;
        overflow: hidden;
    }
    .search-menu-dropdown {
        left: 38px;
    }
    .list-menu-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border: none;
        background: none;
        cursor: pointer;
        font-size: 13px;
        color: var(--mdc-theme-text-primary-on-background, #333);
        transition: background 0.15s;
        text-align: left;
    }
    .list-menu-item:hover {
        background: var(--mdc-theme-text-hint-on-background, #f0f0f0);
    }
    .list-menu-item :global(.mdi) {
        font-size: 18px;
    }
    .slider-right-panel {
        position: fixed;
        top: 0;
        right: 0;
        height: 100vh;
        background: var(--mdc-theme-surface, #f5f5f5);
        z-index: 99;
        pointer-events: none;
    }
    :global(.creator-viewer-drawer.mdc-drawer--modal) {
        left: 220px !important;
        z-index: 70 !important;
    }
    :global(.creator-viewer-scrim) {
        left: 220px !important;
        width: calc(100% - 220px) !important;
        z-index: 69 !important;
    }
</style>

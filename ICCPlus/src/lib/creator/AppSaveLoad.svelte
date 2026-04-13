<Dialog
    bind:open
    surface$style="width: 700px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    id="dialog"
>
        <Title class="text-left dialog-title" tabindex={0} autofocus>
            Save/Load Project
        </Title>
        <Content class="pt-3">
            <div class="container-fluid pb-2 mb-2" style="border: 1px solid">
                {#if autoSaveSlot.stored}
                    <div class="row gx-0" style="border-bottom: 1px solid">
                            <div class="col-sm-1 col-2 d-flex align-items-center justify-center">
                                <IconButton onclickcapture={() => {confirmDialog.action = () => loadAutoSave(); confirmDialog.context = "Are you sure you want to load this project?<br>Any unsaved changes will be lost."; currentDialog = "dlgCommon";}}><i class="mdi mdi-alpha-a-box-outline"></i></IconButton>
                            </div>
                            <div class="col-sm-11 col-10">
                                <div class="col-12 pt-1">
                                    <div>{autoSaveSlot.name}</div>
                                    <div>{autoSaveSlot.time}</div>
                                </div>
                            </div>
                    </div>
                {/if}
                {#each slots as slot, i}
                    {#if slot.stored}
                        <div class="row gx-0" style="border-bottom: 1px solid">
                            <div class="col-sm-1 col-2 d-flex align-items-center justify-center">
                                <IconButton onclickcapture={() => {confirmDialog.action = () => loadApp(pageNum + i); confirmDialog.context = "Are you sure you want to load this project?<br>Any unsaved changes will be lost."; currentDialog = "dlgCommon";}}><i class="mdi mdi-play"></i></IconButton>
                            </div>
                            <div class="col-sm-10 col-8">
                                <div class="col-12 pt-1">
                                    <div>{slot.name}</div>
                                    <div>{slot.time}</div>
                                </div>
                            </div>
                            <div class="col-sm-1 col-2 d-flex align-items-center justify-center">
                                <IconButton onclickcapture={() => {confirmDialog.action = () => removeSave(pageNum + i); confirmDialog.context = "Are you sure you want to delete this project?<br>This action cannot be undone."; currentDialog = "dlgCommon";}}><i class="mdi mdi-trash-can"></i></IconButton>
                            </div>
                        </div>
                    {:else}
                        <div class="row gx-0" style="border-bottom: 1px solid">
                            <div class="col-sm-1 col-2 d-flex align-items-center justify-center">
                                <IconButton onclickcapture={() => saveApp(pageNum + i)}><i class="mdi mdi-content-save"></i></IconButton>
                            </div>
                            <div class="col-sm-11 col-10">
                                <div class="col-12">
                                    <Textfield bind:value={slot.name} onclickcapture={() => slot.name = ''} onblur={() => {if (slot.name === '') slot.name = `Slot ${pageNum + i + 1}`}} input$onkeydown={(e) => {if(e.key === 'Enter') saveApp(pageNum + i)}} class="textbox-mini" variant="standard" />
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>
            <div class="row gy-2">
                <div class="col pb-2 d-row align-items-center">
                    <Button onclickcapture={() => currentDialog = 'appProjectStats'} >
                        <Label>Project Stats</Label>
                    </Button>
                </div>
                <div class="col pb-2">
                    <div class="d-row align-items-center justify-end">
                        <IconButton onclickcapture={() => currentPage > 1 ? currentPage -= 1 : currentPage = 11}><i class="mdi mdi-menu-left"></i></IconButton>
                        <span class="list-text px-2">Page {currentPage}</span>
                        <IconButton onclickcapture={() => currentPage < 11 ? currentPage += 1 : currentPage = 1}><i class="mdi mdi-menu-right"></i></IconButton>
                    </div>
                </div>
            </div>
            <div class="row gy-2">
                <div class="col-sm-6 col-12">
                    <Button onclickcapture={saveToDisk} variant="raised" >
                        <i class="mdi mdi-download mdc-button__icon"></i>
                        <Label>Save to Disk (JSON)</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12">
                    <input type="file" accept=".json, .zip" bind:this={fileInput} bind:files={valueTypeFiles} onchange={() => loadFromDisk(valueTypeFiles)} style="display: none;">
                    <Button onclickcapture={() => fileInput.click()} variant="raised">
                        <i class="mdi mdi-upload mdc-button__icon"></i>
                        <Label>Load from Disk</Label>
                    </Button>
                </div>
                <div class="col-12">
                    <Button onclickcapture={imageSeparation} variant="raised" >
                        <i class="mdi mdi-folder-arrow-down mdc-button__icon"></i>
                        <Label>Export Project with Separate Images</Label>
                    </Button>
                </div>
            </div>
            <div class="row gy-2 mt-2 pt-2" style="border-top: 1px solid">
                <div class="col-sm-6 col-12">
                    <Button onclickcapture={() => exportPlayableSite(false)} variant="raised" >
                        <i class="mdi mdi-web mdc-button__icon"></i>
                        <Label>Export Playable Website</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12">
                    <Button onclickcapture={() => exportPlayableSite(true)} variant="raised" >
                        <i class="mdi mdi-content-save-all mdc-button__icon"></i>
                        <Label>Save Project (Website + Editor Data)</Label>
                    </Button>
                </div>
            </div>
        </Content>
        <Actions>
            <Button action="close">
                <Label class="dialog-actions--btn">Close</Label>
            </Button>
        </Actions>
</Dialog>
{#if currentDialog === 'dlgCommon'}
    <DlgCommon open={currentDialog === 'dlgCommon'} onclose={() => (currentDialog = 'none')} title={confirmDialog.title} context={confirmDialog.context} closeHandler={(e) => {
        if (e.detail.action === 'accept') {
            confirmDialog.action();
        }
    }}/>
{:else if currentDialog === 'appProjectStats'}
    <AppProjectStats open={currentDialog === 'appProjectStats'} onclose={() => (currentDialog = 'none')} />
{/if}

<script lang="ts">
    import AppProjectStats from './AppProjectStats.svelte';
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import DlgCommon from './DlgCommon.svelte';
    import IconButton from '@smui/icon-button';
    import Textfield from '$lib/custom/textfield';
    import JsZip from 'jszip';
    import type { App } from '$lib/store/types';
	import { app, autoSaveSlot, saveSlots, saveToSlot, deleteSlot, snackbarVariables, isDataURL, getDataURL, getTimestamp, removeNulls, initializeApp, loadFromDisk, AppSchema, appVersion, getSelectedObjectId, loadFromSlot, stripTransientImageLoadingState, attachVariableModificationSaveState, flushPendingModificationTimers } from '$lib/store/store.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();

    const confirmDialog = {
        action: () => {},
        title: 'Warning',
        context: ''
    };
    const defaultExportSiteTitle = 'ICC Remix 1';
    const slotsPerPage = 9;
    const totalSlots = 99;

    let currentDialog = $state<'none' | 'dlgCommon' | 'appProjectStats'>('none');
    let currentPage = $state(1);
    let pageStart = $derived((currentPage - 1) * slotsPerPage);
    let pageEnd = $derived((Math.min(pageStart + slotsPerPage - 1, totalSlots)));
    let slots = $derived(Array.from({ length: pageEnd - pageStart + 1}, (_, i) => saveSlots[pageStart + i]));
    let pageNum = $derived((currentPage - 1) * 9);
    
    let valueTypeFiles: FileList | null = $state(null);
    let fileInput: HTMLInputElement;

    function normalizeExportSiteTitle(value: unknown) {
        const title = typeof value === 'string' ? value.trim() : '';
        return title || defaultExportSiteTitle;
    }

    function escapeHtmlText(value: string) {
        return value
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function escapeHtmlAttr(value: string) {
        return value
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function replaceTemplateToken(html: string, token: string, value: string) {
        return html.split(token).join(value);
    }

    function getOfflineViewerTemplateArrayBuffer() {
        const offlineTemplateBase64 = typeof window !== 'undefined'
            ? (window as any).__ICC_OFFLINE_VIEWER_TEMPLATE_BASE64
            : undefined;
        if (typeof offlineTemplateBase64 !== 'string' || offlineTemplateBase64.trim() === '') {
            return null;
        }
        try {
            const binary = atob(offlineTemplateBase64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i += 1) {
                bytes[i] = binary.charCodeAt(i);
            }
            return bytes.buffer;
        } catch (_error) {
            return null;
        }
    }

    async function loadViewerTemplateBuffer() {
        const offlineBuffer = getOfflineViewerTemplateArrayBuffer();
        if (offlineBuffer) return offlineBuffer;

        const response = await fetch('./viewer-template.zip', { cache: 'no-store' });
        if (!response.ok) {
            throw new Error('Failed to fetch viewer template. Make sure viewer-template.zip exists in the public directory.');
        }
        return await response.arrayBuffer();
    }

    function buildFaviconTag(faviconHref: string) {
        const href = typeof faviconHref === 'string' ? faviconHref.trim() : '';
        if (href === '') return '';
        return `<link rel="icon" href="${escapeHtmlAttr(href)}">`;
    }

    async function patchPlayableIndexHtml(
        zip: JsZip,
        siteTitle: string,
        faviconHref: string,
        projectSizeBytes: number,
        projectDataScriptTag: string
    ) {
        const indexFile = zip.file('index.html');
        if (!indexFile) return;

        let indexHtml = await indexFile.async('string');
        const escapedTitle = escapeHtmlText(normalizeExportSiteTitle(siteTitle));
        const faviconTag = buildFaviconTag(faviconHref);
        const projectSize = String(Math.max(0, projectSizeBytes));
        const hasTemplateTokens = indexHtml.includes('{{ICC_SITE_TITLE}}')
            || indexHtml.includes('{{ICC_PROJECT_SIZE}}')
            || indexHtml.includes('{{ICC_FAVICON_TAG}}')
            || indexHtml.includes('{{ICC_PROJECT_DATA_SCRIPT}}');

        if (hasTemplateTokens) {
            indexHtml = replaceTemplateToken(indexHtml, '{{ICC_SITE_TITLE}}', escapedTitle);
            indexHtml = replaceTemplateToken(indexHtml, '{{ICC_PROJECT_SIZE}}', projectSize);
            indexHtml = replaceTemplateToken(indexHtml, '{{ICC_FAVICON_TAG}}', faviconTag);
            indexHtml = replaceTemplateToken(indexHtml, '{{ICC_PROJECT_DATA_SCRIPT}}', projectDataScriptTag);
        } else {
            indexHtml = indexHtml.replace(
                /<title>[\s\S]*?<\/title>/i,
                `<title>${escapedTitle}</title>`
            );
            indexHtml = indexHtml.replace(
                /(<div[^>]*id=["']projectSize["'][^>]*>)[\s\S]*?(<\/div>)/i,
                `$1${projectSize}$2`
            );

            if (faviconTag) {
                indexHtml = indexHtml.replace(/<link\b[^>]*rel=["'][^"']*icon[^"']*["'][^>]*>\s*/gi, '');
                indexHtml = indexHtml.replace('</head>', `${faviconTag}\n</head>`);
            }
            indexHtml = indexHtml.replace('</head>', `${projectDataScriptTag}\n</head>`);
        }

        zip.file('index.html', indexHtml);
    }

    function addAsset(str: string, dataUrl: string, assetMap: Map<string, string>, zip: JsZip) {
        const existing = assetMap.get(dataUrl);
        if (typeof existing !== 'undefined') return existing;

        assetMap.set(dataUrl, str);
        zip.file(str, getDataURL(dataUrl), { base64: true });
        return str;
    }

    function addImage(str: string, dataUrl: string, imgMap: Map<string, string>, zip: JsZip) {
        return addAsset(str, dataUrl, imgMap, zip);
    }

    function addAudio(str: string, dataUrl: string, audioMap: Map<string, string>, zip: JsZip) {
        return addAsset(str, dataUrl, audioMap, zip);
    }

    function isBase64DataUrl(str: string) {
        return /^data:[^;,]+(?:;[^,]*)*;base64,/i.test(str);
    }

    function getDataUrlMime(str: string) {
        const match = str.match(/^data:([^;,]+)(?:;[^,]*)*,/i);
        return match ? match[1].toLowerCase() : '';
    }

    function normalizePrivateStylingFlags(tempApp: App) {
        stripTransientImageLoadingState(tempApp);

        const normalizeEntity = (entity: any, isRow: boolean) => {
            if (!entity || !entity.isPrivateStyling) return;
            entity.privateFilterIsOn = !!entity.privateFilterIsOn;
            entity.privateTextIsOn = !!entity.privateTextIsOn;
            entity.privateObjectImageIsOn = !!entity.privateObjectImageIsOn;
            entity.privateObjectIsOn = !!entity.privateObjectIsOn;
            entity.privateAddonImageIsOn = !!entity.privateAddonImageIsOn;
            entity.privateAddonIsOn = !!entity.privateAddonIsOn;
            entity.privateBackgroundIsOn = !!entity.privateBackgroundIsOn;
            entity.privateForegroundIsOn = !!entity.privateForegroundIsOn;
            entity.privateMultiChoiceIsOn = !!entity.privateMultiChoiceIsOn;
            if (isRow) {
                entity.privateRowImageIsOn = !!entity.privateRowImageIsOn;
                entity.privateRowIsOn = !!entity.privateRowIsOn;
            }
        };

        const normalizeChoiceTree = (choice: any) => {
            normalizeEntity(choice, false);
            if (!choice?.addons || !Array.isArray(choice.addons)) return;
            for (let i = 0; i < choice.addons.length; i++) {
                normalizeEntity(choice.addons[i], false);
            }
        };

        const normalizeRows = (rows: any[] | undefined) => {
            if (!rows || !Array.isArray(rows)) return;
            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                normalizeEntity(row, true);
                if (!row?.objects || !Array.isArray(row.objects)) continue;
                for (let j = 0; j < row.objects.length; j++) {
                    normalizeChoiceTree(row.objects[j]);
                }
            }
        };

        normalizeRows(tempApp.rows);
        normalizeRows(tempApp.backpack);
    }

    function extractAndSeparateImages(tempApp: App, imgMap: Map<string, string>, audioMap: Map<string, string>, zip: JsZip) {
        delete (tempApp as any).__portableImageMap;

        if (tempApp.exportSiteFavicon && isDataURL(tempApp.exportSiteFavicon)) {
            const mime = getMime(tempApp.exportSiteFavicon);
            const ext = getExt(mime);
            const path = `images/Favicon.${ext}`;

            tempApp.exportSiteFavicon = addImage(path, tempApp.exportSiteFavicon, imgMap, zip);
        }

        const extractStylingImages = (
            styling: any,
            keys: Array<[string, string]>,
            suffix: string = ''
        ) => {
            if (!styling || typeof styling !== 'object') return;
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i][0];
                const val = keys[i][1];
                const dataURL = styling[key];

                if (dataURL && isDataURL(dataURL)) {
                    const mime = getMime(dataURL);
                    const ext = getExt(mime);
                    const path = `images/${val}${suffix}.${ext}`;
                    styling[key] = addImage(path, dataURL, imgMap, zip);
                }
            }
        };
        const extractStylingWithForegroundImages = (
            styling: any,
            keys: Array<[string, string]>
        ) => {
            extractStylingImages(styling, keys);
            if (styling?.foreground && typeof styling.foreground === 'object') {
                extractStylingImages(styling.foreground, keys, '_Fg');
            }
        };
        const extractFreeFormImages = (freeFormData: any, prefix: string) => {
            if (!freeFormData || typeof freeFormData !== 'object') return;
            const extractImageNode = (node: any, suffix: string) => {
                const dataURL = node?.image;
                if (!dataURL || !isDataURL(dataURL)) return;
                const mime = getMime(dataURL);
                const ext = getExt(mime);
                const path = `images/${prefix}_${suffix}.${ext}`;
                node.image = addImage(path, dataURL, imgMap, zip);
            };

            if (Array.isArray(freeFormData.images)) {
                for (let i = 0; i < freeFormData.images.length; i++) {
                    extractImageNode(freeFormData.images[i], `FFI${i + 1}`);
                }
            }

            if (!Array.isArray(freeFormData.layouts)) return;
            for (let l = 0; l < freeFormData.layouts.length; l++) {
                const layout = freeFormData.layouts[l];
                if (!Array.isArray(layout?.images)) continue;
                for (let i = 0; i < layout.images.length; i++) {
                    extractImageNode(layout.images[i], `FFL${l + 1}I${i + 1}`);
                }
            }
        };

        const stylingKeys: Array<[string, string]> = [
            ['backgroundImage', 'Bg'],
            ['rowBackgroundImage', 'RBg'],
            ['objectBackgroundImage', 'OBg'],
            ['addonBackgroundImage', 'ABg'],
            ['rowBorderImage', 'RB'],
            ['objectBorderImage', 'OB'],
            ['addonBorderImage', 'AB']
        ];

        extractStylingWithForegroundImages(tempApp.styling, stylingKeys);

        for (let i = 0; i < tempApp.rows.length; i++) {
            const row = tempApp.rows[i];
            const rowStylingKeys: Array<[string, string]> = [
                ['rowBackgroundImage', `R${i + 1}_RBg`],
                ['objectBackgroundImage', `R${i + 1}_OBg`],
                ['addonBackgroundImage', `R${i + 1}_ABg`],
                ['rowBorderImage', `R${i + 1}_RB`],
                ['objectBorderImage', `R${i + 1}_OB`],
                ['addonBorderImage', `R${i + 1}_AB`]
            ];

            if (typeof row.styling !== 'undefined') {
                extractStylingWithForegroundImages(row.styling, rowStylingKeys);
            }

            if (row.image && isDataURL(row.image)) {
                const mime = getMime(row.image);
                const ext = getExt(mime);
                const path = `images/R${i + 1}.${ext}`;

                row.image = addImage(path, row.image, imgMap, zip);
            }
            extractFreeFormImages((row as any).freeFormData, `R${i + 1}`);

            if (typeof row.objects !== 'undefined') {
                for (let j = 0; j < row.objects.length; j++) {
                    const choice = row.objects[j];
                    const choiceStylingKeys: Array<[string, string]> = [
                        ['objectBackgroundImage', `R${i + 1}C${j + 1}_OBg`],
                        ['objectBorderImage', `R${i + 1}C${j + 1}_OB`],
                        ['addonBackgroundImage', `R${i + 1}C${j + 1}_ABg`],
                        ['addonBorderImage', `R${i + 1}C${j + 1}_AB`]
                    ];

                    if (typeof choice.styling !== 'undefined') {
                        extractStylingWithForegroundImages(choice.styling, choiceStylingKeys);
                    }

                    if (choice.image && isDataURL(choice.image)) {
                        const mime = getMime(choice.image);
                        const ext = getExt(mime);
                        const path = `images/R${i + 1}C${j + 1}.${ext}`;

                        choice.image = addImage(path, choice.image, imgMap, zip);
                    }

                    if (choice.changeBgImage && choice.bgImage && isDataURL(choice.bgImage)) {
                        const mime = getMime(choice.bgImage);
                        const ext = getExt(mime);
                        const path = `images/R${i + 1}C${j + 1}_Change.${ext}`;

                        choice.bgImage = addImage(path, choice.bgImage, imgMap, zip);
                    }

                    if (typeof choice.addons !== 'undefined') {
                        for (let k = 0; k < choice.addons.length; k++) {
                            const addon = choice.addons[k];

                            if (addon.image && isDataURL(addon.image)) {
                                const mime = getMime(addon.image);
                                const ext = getExt(mime);
                                const path = `images/R${i + 1}C${j + 1}A${k + 1}.${ext}`;

                                addon.image = addImage(path, addon.image, imgMap, zip);
                            }
                        }
                    }
                }
            }
        }

        if (typeof tempApp.backpack !== 'undefined') {
            for (let i = 0; i < tempApp.backpack.length; i++) {
                const row = tempApp.backpack[i];
                const rowStylingKeys: Array<[string, string]> = [
                    ['rowBackgroundImage', `BR${i + 1}_RBg`],
                    ['objectBackgroundImage', `BR${i + 1}_OBg`],
                    ['addonBackgroundImage', `BR${i + 1}_ABg`],
                    ['rowBorderImage', `BR${i + 1}_RB`],
                    ['objectBorderImage', `BR${i + 1}_OB`],
                    ['addonBorderImage', `BR${i + 1}_AB`]
                ];

                if (typeof row.styling !== 'undefined') {
                    extractStylingWithForegroundImages(row.styling, rowStylingKeys);
                }

                if (row.image && isDataURL(row.image)) {
                    const mime = getMime(row.image);
                    const ext = getExt(mime);
                    const path = `images/BR${i + 1}.${ext}`;

                    row.image = addImage(path, row.image, imgMap, zip);
                }
                extractFreeFormImages((row as any).freeFormData, `BR${i + 1}`);

                if (typeof row.objects !== 'undefined') {
                    for (let j = 0; j < row.objects.length; j++) {
                        const choice = row.objects[j];
                        const choiceStylingKeys: Array<[string, string]> = [
                            ['objectBackgroundImage', `BR${i + 1}C${j + 1}_OBg`],
                            ['objectBorderImage', `BR${i + 1}C${j + 1}_OB`],
                            ['addonBackgroundImage', `BR${i + 1}C${j + 1}_ABg`],
                            ['addonBorderImage', `BR${i + 1}C${j + 1}_AB`]
                        ];

                        if (typeof choice.styling !== 'undefined') {
                            extractStylingWithForegroundImages(choice.styling, choiceStylingKeys);
                        }

                        if (choice.image && isDataURL(choice.image)) {
                            const mime = getMime(choice.image);
                            const ext = getExt(mime);
                            const path = `images/BR${i + 1}C${j + 1}.${ext}`;

                            choice.image = addImage(path, choice.image, imgMap, zip);
                        }

                        if (choice.changeBgImage && choice.bgImage && isDataURL(choice.bgImage)) {
                            const mime = getMime(choice.bgImage);
                            const ext = getExt(mime);
                            const path = `images/R${i + 1}C${j + 1}_Change.${ext}`;

                            choice.bgImage = addImage(path, choice.bgImage, imgMap, zip);
                        }

                        if (typeof choice.addons !== 'undefined') {
                            for (let k = 0; k < choice.addons.length; k++) {
                                const addon = choice.addons[k];

                                if (addon.image && isDataURL(addon.image)) {
                                    const mime = getMime(addon.image);
                                    const ext = getExt(mime);
                                    const path = `images/BR${i + 1}C${j + 1}A${k + 1}.${ext}`;

                                    addon.image = addImage(path, addon.image, imgMap, zip);
                                }
                            }
                        }
                    }
                }
            }
        }

        if (typeof tempApp.rowDesignGroups !== 'undefined') {
            for (let i = 0; i < tempApp.rowDesignGroups.length; i++) {
                const dGroup = tempApp.rowDesignGroups[i];
                const rowStylingKeys: Array<[string, string]> = [
                    ['rowBackgroundImage', `RD${i + 1}_RBg`],
                    ['objectBackgroundImage', `RD${i + 1}_OBg`],
                    ['addonBackgroundImage', `RD${i + 1}_ABg`],
                    ['rowBorderImage', `RD${i + 1}_RB`],
                    ['objectBorderImage', `RD${i + 1}_OB`],
                    ['addonBorderImage', `RD${i + 1}_AB`]
                ];

                if (typeof dGroup.styling !== 'undefined') {
                    extractStylingWithForegroundImages(dGroup.styling, rowStylingKeys);
                }
            }
        }

        if (typeof tempApp.objectDesignGroups !== 'undefined') {
            for (let i = 0; i < tempApp.objectDesignGroups.length; i++) {
                const dGroup = tempApp.objectDesignGroups[i];
                const choiceStylingKeys: Array<[string, string]> = [
                    ['objectBackgroundImage', `OD${i + 1}_OBg`],
                    ['addonBackgroundImage', `OD${i + 1}_ABg`],
                    ['objectBorderImage', `OD${i + 1}_OB`],
                    ['addonBorderImage', `OD${i + 1}_AB`]
                ];

                if (typeof dGroup.styling !== 'undefined') {
                    extractStylingWithForegroundImages(dGroup.styling, choiceStylingKeys);
                }
            }
        }

        // Fallback sweep: externalize any embedded image/audio data URLs that
        // were not handled by the explicit extraction logic above.
        const seen = new Set<any>();
        const counters = { image: 1, audio: 1 };

        const nextAutoPath = (kind: 'image' | 'audio', ext: string) => {
            const dir = kind === 'image' ? 'images' : 'audio';
            const prefix = kind === 'image' ? 'AutoImg' : 'AutoAudio';
            let idx = kind === 'image' ? counters.image : counters.audio;
            let path = `${dir}/${prefix}_${idx}.${ext}`;
            while (zip.file(path)) {
                idx += 1;
                path = `${dir}/${prefix}_${idx}.${ext}`;
            }
            if (kind === 'image') counters.image = idx + 1;
            else counters.audio = idx + 1;
            return path;
        };

        const visit = (node: any): any => {
            if (typeof node === 'string') {
                if (!isBase64DataUrl(node)) return node;
                const mime = getDataUrlMime(node);
                if (!mime) return node;

                if (mime.startsWith('image/')) {
                    const ext = getExt(mime);
                    const path = nextAutoPath('image', ext);
                    return addImage(path, node, imgMap, zip);
                }

                if (mime.startsWith('audio/')) {
                    const ext = getExt(mime);
                    const path = nextAutoPath('audio', ext);
                    return addAudio(path, node, audioMap, zip);
                }

                return node;
            }

            if (!node || typeof node !== 'object') return node;
            if (seen.has(node)) return node;
            seen.add(node);

            if (Array.isArray(node)) {
                for (let i = 0; i < node.length; i++) {
                    node[i] = visit(node[i]);
                }
                return node;
            }

            const keys = Object.keys(node);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                node[key] = visit(node[key]);
            }
            return node;
        };

        visit(tempApp);
    }

    function imageSeparation() {
        try {
            const zip = new JsZip();
            flushPendingModificationTimers();
            const tempApp: App = removeNulls(JSON.parse(JSON.stringify(app)));
            const imgMap: Map<string, string> = new Map();
            const audioMap: Map<string, string> = new Map();

            tempApp.version = appVersion;
            normalizePrivateStylingFlags(tempApp);
            attachVariableModificationSaveState(tempApp);
            extractAndSeparateImages(tempApp, imgMap, audioMap, zip);

            const saveData = JSON.stringify(tempApp);
            const blob = new Blob([saveData], { type: 'application/json' });

            zip.file('project.json', blob);
            zip.generateAsync({ type: 'blob' }).then(function (blob) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                const filename = `CYOA_${getTimestamp()}.zip`;

                a.href = url;
                a.download = filename;
                a.click();

                setTimeout(() => URL.revokeObjectURL(url), 1000);
                snackbarVariables.labelText = `The latest viewer version is ${appVersion}.`;
                snackbarVariables.isOpen = true;
            });
        } catch (error) {
            snackbarVariables.labelText = 'Failed to export project.';
            snackbarVariables.isOpen = true;
            console.error(error);
        }
    }

    async function exportPlayableSite(includeSaveData: boolean) {
        try {
            snackbarVariables.labelText = 'Preparing export...';
            snackbarVariables.isOpen = true;

            const templateBuffer = await loadViewerTemplateBuffer();
            const zip = await JsZip.loadAsync(templateBuffer);
            const selectedObjectIds = getSelectedObjectId().split(',');

            flushPendingModificationTimers();
            const tempApp: App = removeNulls(JSON.parse(JSON.stringify(app)));
            tempApp.version = appVersion;
            tempApp.activated = selectedObjectIds;
            tempApp.exportMode = true;
            tempApp.exportSiteTitle = normalizeExportSiteTitle(tempApp.exportSiteTitle);
            tempApp.hideScoresUpdated = tempApp.exportSiteHideScoresUpdated ?? true;
            normalizePrivateStylingFlags(tempApp);
            attachVariableModificationSaveState(tempApp);

            const imgMap: Map<string, string> = new Map();
            const audioMap: Map<string, string> = new Map();
            extractAndSeparateImages(tempApp, imgMap, audioMap, zip);
            delete (tempApp as any).__portableImageMap;

            const projectData = JSON.stringify(tempApp);
            const safeProjectData = projectData.replace(/<\//g, '<\\/');
            const projectDataScriptTag = `<script>window.__CYOA_PROJECT__=${safeProjectData};<\/script>`;
            zip.file('project.json', projectData);
            await patchPlayableIndexHtml(
                zip,
                tempApp.exportSiteTitle,
                tempApp.exportSiteFavicon ?? '',
                new Blob([projectData], { type: 'application/json' }).size,
                projectDataScriptTag
            );

            if (includeSaveData) {
                const editorApp: App = removeNulls(JSON.parse(JSON.stringify(app)));
                editorApp.version = appVersion;
                editorApp.activated = selectedObjectIds;
                normalizePrivateStylingFlags(editorApp);
                attachVariableModificationSaveState(editorApp);
                const editorData = JSON.stringify(editorApp);
                zip.file('project-editor.json', editorData);
            }

            const blob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const prefix = includeSaveData ? 'CYOA_Save' : 'CYOA_Export';
            const filename = `${prefix}_${getTimestamp()}.zip`;

            a.href = url;
            a.download = filename;
            a.click();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
            snackbarVariables.labelText = includeSaveData
                ? 'Project saved with editor data.'
                : 'Playable website exported.';
            snackbarVariables.isOpen = true;
        } catch (error) {
            snackbarVariables.labelText = 'Failed to export playable site.';
            snackbarVariables.isOpen = true;
            console.error(error);
        }
    }

    function getMime(str: string) {
        const match = str.match(/^data:(image\/[^;]+);/);

        return match ? match[1] : str;
    }

    function getExt(str: string) {
        const ext = str.split('/')[1];
        const mt: Record<string, string> = {
            'svg+xml': 'svg',
            'vnd.microsoft.icon': 'ico',
            'x-icon': 'ico',
            'mpeg': 'mp3',
            'x-m4a': 'm4a',
            'x-wav': 'wav',
            'ogg; codecs=opus': 'ogg'
        };
        return mt[ext] ? mt[ext] : ext;
    }

    async function loadApp(index: number) {
        const key = `${location.pathname.replace(/\/index\.html$/, '/')}slot-${index}`;
        const data = await loadFromSlot(key, 'cyoaStore');
        const cleanedData = removeNulls(data.app);
        const parsed = AppSchema.safeParse(cleanedData);

        if (parsed.success) {
            const migrated = initializeApp(parsed.data);
            snackbarVariables.labelText = migrated ? 'Migration completed successfully.' : 'Data loaded successfully.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Failed to load data.';
            snackbarVariables.isOpen = true;
            console.error(parsed.error);
        }
    }

    async function loadAutoSave() {
        const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;
        const data = await loadFromSlot(key, 'cyoaStore');
        const cleanedData = removeNulls(data.app);
        const parsed = AppSchema.safeParse(cleanedData);
        
        if (parsed.success) {
            const migrated = initializeApp(parsed.data);
            snackbarVariables.labelText = migrated ? 'Migration completed successfully.' : 'Data loaded successfully.';
            snackbarVariables.isOpen = true;
        } else {
            snackbarVariables.labelText = 'Failed to load data.';
            snackbarVariables.isOpen = true;
            console.error(parsed.error);
        }
    }

    function saveToDisk() {
        flushPendingModificationTimers();
        app.activated = getSelectedObjectId().split(',');
        const tempApp = JSON.parse(JSON.stringify(app));
        tempApp.version = appVersion;
        normalizePrivateStylingFlags(tempApp);
        attachVariableModificationSaveState(tempApp);

        const saveData = JSON.stringify(tempApp);
        const blob = new Blob([saveData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const filename = `project_${getTimestamp()}.json`;
        
        a.href = url;
        a.download = filename;
        a.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
        snackbarVariables.labelText = `The latest viewer version is ${appVersion}.`;
        snackbarVariables.isOpen = true;
    }

    function saveApp(index: number) {
        flushPendingModificationTimers();
        app.activated = getSelectedObjectId().split(',');
        const tempApp = JSON.parse(JSON.stringify(app));
        tempApp.version = appVersion;
        normalizePrivateStylingFlags(tempApp);
        attachVariableModificationSaveState(tempApp);

        const key = `${location.pathname.replace(/\/index\.html$/, '/')}slot-${index}`;
        const userLocale = navigator.language;
        const now = new Date();
        const formatter = new Intl.DateTimeFormat(userLocale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const currentTimeString = formatter.format(now);
        const slotData = {
            stored: true,
            name: saveSlots[index].name || `Slot-${index + 1}`,
            time: currentTimeString,
            app: tempApp
        }

        saveToSlot(slotData, key, index, 'cyoaStore');
    }

    function removeSave(index: number) {
        const key = `${location.pathname.replace(/\/index\.html$/, '/')}slot-${index}`;

        deleteSlot(key, index, 'cyoaStore');
    }

</script>

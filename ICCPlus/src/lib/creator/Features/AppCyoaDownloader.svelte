<Dialog
    bind:open
    surface$style="width: 760px; max-width: calc(100vw - 32px);"
    scrimClickAction={isDownloading ? '' : 'close'}
    escapeKeyAction={isDownloading ? '' : 'close'}
    onSMUIDialogClosed={() => {
        if (!isDownloading) onclose();
    }}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        CYOA Downloader
    </Title>
    <Content>
        <div class="container-fluid p-0">
            <div class="row gy-3">
                <div class="col-12">
                    <Textfield
                        bind:value={cyoaUrl}
                        label="CYOA URL"
                        variant="standard"
                        disabled={isDownloading}
                        input$onkeydown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                void onStartCancelClick();
                            }
                        }}
                    />
                </div>

                <div class="col-12">
                    <small class="d-block text-left">
                        Uses the same custom CORS proxies as Image Search settings.
                    </small>
                    <small class="d-block text-left">
                        You can add/remove proxies here or in Image Search settings.
                    </small>
                    <small class="d-block text-left">
                        Detected custom proxies: <b>{customProxyCount}</b>
                    </small>
                </div>

                <div class="col-12 downloader-action-col">
                    {#if isDownloading}
                        <div class="downloader-progress-wrap">
                            <div class="downloader-progress-meta">
                                <span>{downloadStatusText}</span>
                                <span>{Math.round(downloadProgress * 100)}%</span>
                            </div>
                            <div class="downloader-progress-track">
                                <div class="downloader-progress-fill" style={`width: ${Math.max(0, Math.min(100, downloadProgress * 100))}%;`}></div>
                            </div>
                        </div>
                    {/if}

                    <Button onclickcapture={onStartCancelClick} variant="raised" class={isDownloading ? 'downloader-cancel-btn' : ''}>
                        <Label>{isDownloading ? 'Cancel Download' : 'Start Download'}</Label>
                    </Button>

                    <div class="downloader-custom-proxy-wrap">
                        <div class="d-block mb-1"><b>Custom CORS Proxies</b></div>
                        <div class="downloader-custom-proxy-add-row">
                            <input
                                type="text"
                                class="downloader-custom-proxy-input"
                                placeholder="https://your-proxy.example/?url="
                                bind:value={imageSearchCustomCorsProxyDraft}
                                disabled={isDownloading}
                                onkeydown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        addCustomImageSearchProxy();
                                    }
                                }}
                            >
                            <Button onclick={addCustomImageSearchProxy} variant="raised" class="downloader-proxy-add-btn" disabled={isDownloading}>
                                <Label>Add Proxy</Label>
                            </Button>
                        </div>
                        {#if imageSearchCustomCorsProxies.length > 0}
                            <div class="downloader-custom-proxy-list mt-2">
                                {#each imageSearchCustomCorsProxies as proxy, index (proxy)}
                                    <div class="downloader-custom-proxy-item">
                                        <code>{proxy}</code>
                                        <Button onclick={() => removeCustomImageSearchProxy(index)} variant="raised" class="downloader-proxy-delete-btn" disabled={isDownloading}>
                                            <Label>Delete</Label>
                                        </Button>
                                    </div>
                                {/each}
                            </div>
                        {:else}
                            <small class="d-block text-left mt-2 downloader-custom-proxy-empty">No custom CORS proxies added yet.</small>
                        {/if}
                    </div>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close" disabled={isDownloading}>
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import { tick } from 'svelte';
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import { app, AppSchema, initializeApp, removeNulls, snackbarVariables, textFonts } from '$lib/store/store.svelte';

    type ImageReference = {
        holder: Record<string, any>;
        key: string;
        source: string;
        resolvedUrl: string;
    };
    type ProxyImageCandidate = {
        url: string;
        parseAsAllOriginsGetWrapper: boolean;
    };

    const imageSearchSettingsStorageKey = 'iccImageSearchSettings';
    const knownImageFieldKeys = new Set<string>([
        'image',
        'bgImage',
        'backgroundImage',
        'rowBackgroundImage',
        'objectBackgroundImage',
        'addonBackgroundImage',
        'rowBorderImage',
        'objectBorderImage',
        'addonBorderImage',
        'favicon',
        'negativeImage',
        'barPointIconImage',
        'bgNineTopLeftImage',
        'bgNineTopImage',
        'bgNineTopRightImage',
        'bgNineLeftImage',
        'bgNineCenterImage',
        'bgNineRightImage',
        'bgNineBottomLeftImage',
        'bgNineBottomImage',
        'bgNineBottomRightImage',
        'rowBgNineTopLeftImage',
        'rowBgNineTopImage',
        'rowBgNineTopRightImage',
        'rowBgNineLeftImage',
        'rowBgNineCenterImage',
        'rowBgNineRightImage',
        'rowBgNineBottomLeftImage',
        'rowBgNineBottomImage',
        'rowBgNineBottomRightImage',
        'objectBgNineTopLeftImage',
        'objectBgNineTopImage',
        'objectBgNineTopRightImage',
        'objectBgNineLeftImage',
        'objectBgNineCenterImage',
        'objectBgNineRightImage',
        'objectBgNineBottomLeftImage',
        'objectBgNineBottomImage',
        'objectBgNineBottomRightImage',
        'addonBgNineTopLeftImage',
        'addonBgNineTopImage',
        'addonBgNineTopRightImage',
        'addonBgNineLeftImage',
        'addonBgNineCenterImage',
        'addonBgNineRightImage',
        'addonBgNineBottomLeftImage',
        'addonBgNineBottomImage',
        'addonBgNineBottomRightImage',
        'backpackBgNineTopLeftImage',
        'backpackBgNineTopImage',
        'backpackBgNineTopRightImage',
        'backpackBgNineLeftImage',
        'backpackBgNineCenterImage',
        'backpackBgNineRightImage',
        'backpackBgNineBottomLeftImage',
        'backpackBgNineBottomImage',
        'backpackBgNineBottomRightImage',
        'barBgNineTopLeftImage',
        'barBgNineTopImage',
        'barBgNineTopRightImage',
        'barBgNineLeftImage',
        'barBgNineCenterImage',
        'barBgNineRightImage',
        'barBgNineBottomLeftImage',
        'barBgNineBottomImage',
        'barBgNineBottomRightImage',
        'barItemBgNineTopLeftImage',
        'barItemBgNineTopImage',
        'barItemBgNineTopRightImage',
        'barItemBgNineLeftImage',
        'barItemBgNineCenterImage',
        'barItemBgNineRightImage',
        'barItemBgNineBottomLeftImage',
        'barItemBgNineBottomImage',
        'barItemBgNineBottomRightImage',
    ]);

    let { open, onclose }: { open: boolean; onclose: () => void; } = $props();

    let cyoaUrl = $state('');
    let isDownloading = $state(false);
    let downloadProgress = $state(0);
    let downloadStatusText = $state('Idle');
    let imageSearchCustomCorsProxies = $state<string[]>([]);
    let imageSearchCustomCorsProxyDraft = $state('');
    let customProxyCount = $derived(getConfiguredCustomProxyPrefixes().length);

    let downloadRunToken = 0;
    let activeAbortController: AbortController | null = null;

    $effect(() => {
        if (!open) return;
        restoreCustomProxySettings();
    });

    function onStartCancelClick() {
        if (isDownloading) {
            cancelDownload();
            return;
        }
        void startDownload();
    }

    function cancelDownload() {
        if (!isDownloading) return;
        downloadRunToken += 1;
        if (activeAbortController) {
            activeAbortController.abort();
        }
        isDownloading = false;
        downloadStatusText = 'Download canceled.';
        snackbarVariables.labelText = 'CYOA download canceled.';
        snackbarVariables.isOpen = true;
    }

    async function startDownload() {
        const normalizedProjectJsonUrl = normalizeProjectJsonUrl(cyoaUrl);
        if (!normalizedProjectJsonUrl) {
            snackbarVariables.labelText = 'Enter a valid CYOA URL first.';
            snackbarVariables.isOpen = true;
            return;
        }

        const customProxyPrefixes = getConfiguredCustomProxyPrefixes();
        if (customProxyPrefixes.length <= 0) {
            snackbarVariables.labelText = 'CYOA download requires a custom CORS proxy. Add one in this menu (or Image Search settings), then try again.';
            snackbarVariables.isOpen = true;
            return;
        }

        const runToken = downloadRunToken + 1;
        downloadRunToken = runToken;
        isDownloading = true;
        downloadProgress = 0;
        downloadStatusText = 'Downloading project.json...';
        activeAbortController = new AbortController();

        try {
            const downloadedProject = await downloadProjectJsonViaCustomProxies(normalizedProjectJsonUrl, customProxyPrefixes, activeAbortController.signal);
            if (!isRunActive(runToken)) return;

            downloadProgress = 0.1;
            downloadStatusText = 'Loading project into editor...';
            const cleanedData = removeNulls(downloadedProject);
            const parsed = AppSchema.safeParse(cleanedData);
            if (!parsed.success) {
                throw new Error('Downloaded project.json is invalid for this editor.');
            }

            if (parsed.data && typeof parsed.data === 'object') {
                (parsed.data as any).viewerModeDefaultOn = true;
            }
            initializeApp(parsed.data);
            app.viewerModeDefaultOn = true;
            await tick();
            if (!isRunActive(runToken)) return;

            const sourcePageUrl = deriveSourcePageUrl(normalizedProjectJsonUrl);
            let downloadedFontStylesheets = 0;
            let downloadedFontAssets = 0;
            if (sourcePageUrl) {
                downloadStatusText = 'Downloading font styles...';
                const fontImport = await importFontsFromSourcePage(sourcePageUrl, customProxyPrefixes, activeAbortController.signal);
                if (!isRunActive(runToken)) return;
                downloadedFontStylesheets = fontImport.stylesheetCount;
                downloadedFontAssets = fontImport.assetCount;
            }

            downloadProgress = 0.2;
            downloadStatusText = 'Scanning image references...';
            const references = collectImageReferences(app, normalizedProjectJsonUrl);
            const refsByResolvedUrl = groupReferencesByResolvedUrl(references);
            const uniqueUrls = [...refsByResolvedUrl.keys()];

            if (uniqueUrls.length <= 0) {
                downloadProgress = 1;
                downloadStatusText = 'Done (no external images found).';
                if (downloadedFontStylesheets > 0 || downloadedFontAssets > 0) {
                    snackbarVariables.labelText = `CYOA download complete. Imported ${downloadedFontStylesheets} font stylesheet${downloadedFontStylesheets === 1 ? '' : 's'} and ${downloadedFontAssets} font asset${downloadedFontAssets === 1 ? '' : 's'}. No external images were found.`;
                } else {
                    snackbarVariables.labelText = 'CYOA download complete. Project loaded and no external images were found.';
                }
                snackbarVariables.isOpen = true;
                return;
            }

            let downloadedImages = 0;
            let failedImages = 0;
            const imageProgressStart = 0.2;
            const imageProgressSpan = 0.8;

            for (let i = 0; i < uniqueUrls.length; i += 1) {
                if (!isRunActive(runToken)) return;
                const imageUrl = uniqueUrls[i];
                downloadStatusText = `Downloading images (${i + 1}/${uniqueUrls.length})...`;

                const dataUrl = await downloadBinaryDataUrlViaCustomProxies(imageUrl, customProxyPrefixes, activeAbortController.signal);
                if (!isRunActive(runToken)) return;

                if (dataUrl) {
                    const refs = refsByResolvedUrl.get(imageUrl) || [];
                    for (let j = 0; j < refs.length; j += 1) {
                        refs[j].holder[refs[j].key] = dataUrl;
                    }
                    downloadedImages += 1;
                } else {
                    failedImages += 1;
                }

                downloadProgress = imageProgressStart + (((i + 1) / uniqueUrls.length) * imageProgressSpan);
                if (i % 3 === 0) {
                    await tick();
                }
            }

            if (!isRunActive(runToken)) return;
            downloadProgress = 1;
            downloadStatusText = 'Download complete.';
            if (failedImages > 0) {
                snackbarVariables.labelText = `CYOA download complete. Loaded ${downloadedImages} image${downloadedImages === 1 ? '' : 's'}, failed ${failedImages}. Font stylesheets: ${downloadedFontStylesheets}, font assets: ${downloadedFontAssets}.`;
            } else {
                snackbarVariables.labelText = `CYOA download complete. Loaded ${downloadedImages} image${downloadedImages === 1 ? '' : 's'}. Font stylesheets: ${downloadedFontStylesheets}, font assets: ${downloadedFontAssets}.`;
            }
            snackbarVariables.isOpen = true;
        } catch (error: any) {
            if (!isRunActive(runToken)) return;
            const aborted = isAbortError(error);
            if (!aborted) {
                const message = String(error?.message || 'Failed to download CYOA.');
                snackbarVariables.labelText = message;
                snackbarVariables.isOpen = true;
            }
        } finally {
            if (runToken === downloadRunToken) {
                isDownloading = false;
                activeAbortController = null;
            }
        }
    }

    function isRunActive(runToken: number) {
        return runToken === downloadRunToken;
    }

    function isAbortError(error: any) {
        return !!error && (error.name === 'AbortError' || String(error?.message || '').toLowerCase().includes('aborted'));
    }

    function normalizeProjectJsonUrl(raw: string) {
        const input = String(raw || '').trim();
        if (!input) return null;
        let withScheme = input;
        if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(withScheme)) {
            withScheme = `https://${withScheme}`;
        }
        try {
            const parsed = new URL(withScheme);
            if (!parsed.pathname.toLowerCase().endsWith('.json')) {
                const trimmedPath = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
                parsed.pathname = `${trimmedPath}project.json`;
                parsed.search = '';
            }
            return parsed.href;
        } catch (_error) {
            return null;
        }
    }

    function deriveSourcePageUrl(projectJsonUrl: string) {
        try {
            const parsed = new URL(projectJsonUrl);
            const path = parsed.pathname || '/';
            if (path.toLowerCase().endsWith('/project.json')) {
                parsed.pathname = path.slice(0, -'project.json'.length);
            } else if (/\.json$/i.test(path)) {
                parsed.pathname = path.replace(/[^/]+$/, '');
            }
            if (!parsed.pathname.endsWith('/')) parsed.pathname += '/';
            parsed.search = '';
            parsed.hash = '';
            return parsed.href;
        } catch (_error) {
            return null;
        }
    }

    function getConfiguredCustomProxyPrefixes() {
        const deduped: string[] = [];
        for (let i = 0; i < imageSearchCustomCorsProxies.length; i += 1) {
            const next = normalizeProxyPrefix(imageSearchCustomCorsProxies[i]);
            if (!next || deduped.includes(next)) continue;
            deduped.push(next);
        }
        return deduped;
    }

    function normalizeProxyPrefix(raw: unknown) {
        return String(raw ?? '').trim();
    }

    function parseStoredCustomProxyPrefixes(rawSettings: any) {
        const fromArray = Array.isArray(rawSettings?.customCorsProxies)
            ? rawSettings.customCorsProxies.map((entry: any) => normalizeProxyPrefix(entry)).filter((entry: string) => !!entry)
            : [];
        const fromLegacySingle = normalizeProxyPrefix(rawSettings?.customCorsProxy ?? '');
        const merged = fromArray.length > 0
            ? fromArray
            : (fromLegacySingle ? [fromLegacySingle] : []);
        return Array.from(new Set(merged));
    }

    function restoreCustomProxySettings() {
        try {
            const raw = localStorage.getItem(imageSearchSettingsStorageKey);
            if (!raw) {
                imageSearchCustomCorsProxies = [];
                return;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') {
                imageSearchCustomCorsProxies = [];
                return;
            }
            imageSearchCustomCorsProxies = parseStoredCustomProxyPrefixes(parsed);
        } catch (_error) {
            imageSearchCustomCorsProxies = [];
        }
    }

    function persistCustomProxySettings() {
        try {
            const raw = localStorage.getItem(imageSearchSettingsStorageKey);
            const parsed = raw ? JSON.parse(raw) : {};
            const next = (!parsed || typeof parsed !== 'object') ? {} : parsed;
            next.customCorsProxies = getConfiguredCustomProxyPrefixes();
            localStorage.setItem(imageSearchSettingsStorageKey, JSON.stringify(next));
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function addCustomImageSearchProxy() {
        const next = normalizeProxyPrefix(imageSearchCustomCorsProxyDraft);
        if (!next) return;
        if (imageSearchCustomCorsProxies.includes(next)) {
            imageSearchCustomCorsProxyDraft = '';
            return;
        }
        imageSearchCustomCorsProxies = [...imageSearchCustomCorsProxies, next];
        imageSearchCustomCorsProxyDraft = '';
        persistCustomProxySettings();
    }

    function removeCustomImageSearchProxy(index: number) {
        if (index < 0 || index >= imageSearchCustomCorsProxies.length) return;
        imageSearchCustomCorsProxies = imageSearchCustomCorsProxies.filter((_, currentIndex) => currentIndex !== index);
        persistCustomProxySettings();
    }

    function buildProxyUrl(prefix: string, targetUrl: string) {
        if (prefix.includes('api.allorigins.win/get?url=')) {
            return `${prefix}${encodeURIComponent(targetUrl)}&disableCache=true`;
        }
        if (prefix.endsWith('=') || prefix.endsWith('?')) {
            return `${prefix}${encodeURIComponent(targetUrl)}`;
        }
        return `${prefix}${targetUrl}`;
    }

    async function downloadProjectJsonViaCustomProxies(projectJsonUrl: string, proxyPrefixes: string[], signal: AbortSignal) {
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            const prefix = proxyPrefixes[i];
            const proxiedUrl = buildProxyUrl(prefix, projectJsonUrl);
            try {
                const response = await fetch(proxiedUrl, { cache: 'no-store', signal });
                if (!response.ok) continue;
                if (prefix.includes('api.allorigins.win/get?url=')) {
                    const wrapped = await response.json();
                    const code = Number((wrapped as any)?.status?.http_code ?? 0);
                    if (!Number.isFinite(code) || code < 200 || code >= 300) continue;
                    const contents = typeof (wrapped as any)?.contents === 'string' ? (wrapped as any).contents : '';
                    if (!contents.trim()) continue;
                    return JSON.parse(contents);
                }
                return await response.json();
            } catch (error: any) {
                if (isAbortError(error)) throw error;
            }
        }
        throw new Error('Failed to download project.json through custom CORS proxies.');
    }

    async function downloadTextViaCustomProxies(targetUrl: string, proxyPrefixes: string[], signal: AbortSignal) {
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            const prefix = proxyPrefixes[i];
            const proxiedUrl = buildProxyUrl(prefix, targetUrl);
            try {
                const response = await fetch(proxiedUrl, { cache: 'no-store', signal });
                if (!response.ok) continue;
                if (prefix.includes('api.allorigins.win/get?url=')) {
                    const wrapped = await response.json();
                    const code = Number((wrapped as any)?.status?.http_code ?? 0);
                    if (!Number.isFinite(code) || code < 200 || code >= 300) continue;
                    const contents = typeof (wrapped as any)?.contents === 'string' ? (wrapped as any).contents : '';
                    if (!contents.trim()) continue;
                    return contents;
                }
                return await response.text();
            } catch (error: any) {
                if (isAbortError(error)) throw error;
            }
        }
        return null;
    }

    function buildProxyImageCandidates(prefix: string, targetUrl: string): ProxyImageCandidate[] {
        const primary: ProxyImageCandidate = {
            url: buildProxyUrl(prefix, targetUrl),
            parseAsAllOriginsGetWrapper: prefix.includes('api.allorigins.win/get?url='),
        };
        if (primary.parseAsAllOriginsGetWrapper) {
            return [
                primary,
                {
                    url: `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
                    parseAsAllOriginsGetWrapper: false,
                },
            ];
        }
        return [primary];
    }

    async function downloadBinaryDataUrlViaCustomProxies(targetUrl: string, proxyPrefixes: string[], signal: AbortSignal) {
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            const candidates = buildProxyImageCandidates(proxyPrefixes[i], targetUrl);
            for (let j = 0; j < candidates.length; j += 1) {
                try {
                    const response = await fetch(candidates[j].url, { cache: 'no-store', signal });
                    if (!response.ok) continue;
                    const blob = candidates[j].parseAsAllOriginsGetWrapper
                        ? await parseAllOriginsImageWrapperToBlob(response)
                        : await response.blob();
                    if (!blob || blob.size <= 0) continue;
                    return await blobToDataUrl(blob);
                } catch (error: any) {
                    if (isAbortError(error)) throw error;
                }
            }
        }
        return null;
    }

    async function parseAllOriginsImageWrapperToBlob(response: Response) {
        const wrapped = await response.json();
        const code = Number((wrapped as any)?.status?.http_code ?? 0);
        if (!Number.isFinite(code) || code < 200 || code >= 300) {
            throw new Error(`AllOrigins wrapper status ${code || 'unknown'}.`);
        }
        const contents = typeof (wrapped as any)?.contents === 'string' ? (wrapped as any).contents : '';
        if (!contents.trim()) {
            throw new Error('AllOrigins wrapper returned empty image content.');
        }
        if (!contents.startsWith('data:')) {
            throw new Error('AllOrigins wrapper did not return a data URL.');
        }
        const wrappedData = await fetch(contents);
        if (!wrappedData.ok) {
            throw new Error(`Wrapped image data is invalid (${wrappedData.status}).`);
        }
        return await wrappedData.blob();
    }

    function blobToDataUrl(blob: Blob) {
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => reject(new Error('Failed to convert image blob to data URL.'));
            reader.readAsDataURL(blob);
        });
    }

    async function importFontsFromSourcePage(sourcePageUrl: string, proxyPrefixes: string[], signal: AbortSignal) {
        const result = {
            stylesheetCount: 0,
            assetCount: 0,
        };
        const html = await downloadTextViaCustomProxies(sourcePageUrl, proxyPrefixes, signal);
        if (!html) return result;

        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const inlineStyles: Array<{ cssText: string; baseUrl: string }> = [];
        const stylesheetUrls: string[] = [];

        const styleEls = Array.from(doc.querySelectorAll('style'));
        for (let i = 0; i < styleEls.length; i += 1) {
            const cssText = String(styleEls[i].textContent || '');
            if (!cssText.trim()) continue;
            if (!/@font-face/i.test(cssText)) continue;
            inlineStyles.push({ cssText, baseUrl: sourcePageUrl });
        }

        const linkEls = Array.from(doc.querySelectorAll('link[rel~="stylesheet"][href]'));
        for (let i = 0; i < linkEls.length; i += 1) {
            const href = String(linkEls[i].getAttribute('href') || '').trim();
            if (!href) continue;
            try {
                const resolved = new URL(href, sourcePageUrl).href;
                if (!stylesheetUrls.includes(resolved)) stylesheetUrls.push(resolved);
            } catch (_error) {
                // Skip invalid stylesheet urls.
            }
        }

        const cssSources: Array<{ cssText: string; baseUrl: string }> = [...inlineStyles];
        const seenCssUrls = new Set<string>();
        for (let i = 0; i < stylesheetUrls.length; i += 1) {
            const url = stylesheetUrls[i];
            if (seenCssUrls.has(url)) continue;
            seenCssUrls.add(url);
            const cssText = await resolveStylesheetWithImports(url, proxyPrefixes, signal, new Set<string>(), 0);
            if (!cssText || !/@font-face/i.test(cssText)) continue;
            cssSources.push({ cssText, baseUrl: url });
        }

        if (cssSources.length <= 0) return result;

        const existingCustomFonts = new Set<string>((app.customFonts || []).map((entry) => String(entry || '').trim()).filter((entry) => !!entry));
        const discoveredFontFamilies = new Set<string>();

        for (let i = 0; i < cssSources.length; i += 1) {
            const source = cssSources[i];
            const inlined = await inlineFontAssetUrlsInCss(source.cssText, source.baseUrl, proxyPrefixes, signal);
            if (inlined.cssText.trim().length <= 0) continue;

            result.assetCount += inlined.assetCount;
            const cssDataUrl = cssTextToDataUrl(inlined.cssText);
            if (!existingCustomFonts.has(cssDataUrl)) {
                existingCustomFonts.add(cssDataUrl);
                app.customFonts.push(cssDataUrl);
                appendCustomFontStylesheetLink(cssDataUrl);
                result.stylesheetCount += 1;
            }

            const families = extractFontFamiliesFromCss(inlined.cssText);
            for (let j = 0; j < families.length; j += 1) {
                discoveredFontFamilies.add(families[j]);
            }
        }

        discoveredFontFamilies.forEach((family) => {
            if (!family) return;
            if (!textFonts.includes(family)) {
                textFonts.push(family);
            }
        });

        return result;
    }

    async function resolveStylesheetWithImports(
        stylesheetUrl: string,
        proxyPrefixes: string[],
        signal: AbortSignal,
        seen: Set<string>,
        depth: number,
    ): Promise<string> {
        if (depth > 4) return '';
        if (seen.has(stylesheetUrl)) return '';
        seen.add(stylesheetUrl);

        const cssText = await downloadTextViaCustomProxies(stylesheetUrl, proxyPrefixes, signal);
        if (!cssText) return '';

        const importRegex = /@import\s+(?:url\()?['"]?([^'")\s]+)['"]?\)?\s*;/gi;
        const imports: string[] = [];
        let match: RegExpExecArray | null = null;
        while ((match = importRegex.exec(cssText)) !== null) {
            const raw = String(match[1] || '').trim();
            if (!raw) continue;
            try {
                imports.push(new URL(raw, stylesheetUrl).href);
            } catch (_error) {
                // Skip invalid imports.
            }
        }

        let combinedImports = '';
        for (let i = 0; i < imports.length; i += 1) {
            const importedCss = await resolveStylesheetWithImports(imports[i], proxyPrefixes, signal, seen, depth + 1);
            if (importedCss.trim()) {
                combinedImports += `\n${importedCss}`;
            }
        }

        const withoutImports = cssText.replace(importRegex, '');
        return `${combinedImports}\n${withoutImports}`;
    }

    function isLikelyFontAssetUrl(url: string) {
        return /\.(woff2?|ttf|otf|eot|fon|dfont|svg)(?:[?#].*)?$/i.test(url);
    }

    async function inlineFontAssetUrlsInCss(
        cssText: string,
        cssBaseUrl: string,
        proxyPrefixes: string[],
        signal: AbortSignal,
    ): Promise<{ cssText: string; assetCount: number }> {
        const urlRegex = /url\(([^)]+)\)/gi;
        let output = '';
        let lastIndex = 0;
        let replacedAssets = 0;
        let match: RegExpExecArray | null = null;

        while ((match = urlRegex.exec(cssText)) !== null) {
            const fullMatch = match[0];
            const tokenRaw = String(match[1] || '').trim();
            const matchIndex = match.index;
            const matchEnd = matchIndex + fullMatch.length;
            output += cssText.slice(lastIndex, matchIndex);

            const token = tokenRaw.replace(/^['"]|['"]$/g, '').trim();
            if (!token || token.startsWith('data:') || token.startsWith('blob:') || token.startsWith('#')) {
                output += fullMatch;
                lastIndex = matchEnd;
                continue;
            }

            let resolved: string | null = null;
            try {
                resolved = new URL(token, cssBaseUrl).href;
            } catch (_error) {
                resolved = null;
            }

            if (!resolved || !isLikelyFontAssetUrl(resolved)) {
                output += fullMatch;
                lastIndex = matchEnd;
                continue;
            }

            const dataUrl = await downloadBinaryDataUrlViaCustomProxies(resolved, proxyPrefixes, signal);
            if (dataUrl) {
                output += `url("${dataUrl}")`;
                replacedAssets += 1;
            } else {
                output += fullMatch;
            }
            lastIndex = matchEnd;
        }

        output += cssText.slice(lastIndex);
        return {
            cssText: output,
            assetCount: replacedAssets,
        };
    }

    function cssTextToDataUrl(cssText: string) {
        const encoder = new TextEncoder();
        const bytes = encoder.encode(cssText);
        let binary = '';
        for (let i = 0; i < bytes.length; i += 1) {
            binary += String.fromCharCode(bytes[i]);
        }
        return `data:text/css;charset=utf-8;base64,${btoa(binary)}`;
    }

    function extractFontFamiliesFromCss(cssText: string) {
        const families: string[] = [];
        const blockRegex = /@font-face\s*{[^}]*}/gi;
        let blockMatch: RegExpExecArray | null = null;
        while ((blockMatch = blockRegex.exec(cssText)) !== null) {
            const block = String(blockMatch[0] || '');
            const familyMatch = /font-family\s*:\s*([^;]+);/i.exec(block);
            if (!familyMatch) continue;
            let family = String(familyMatch[1] || '').trim();
            family = family.replace(/^['"]|['"]$/g, '').trim();
            if (!family) continue;
            if (!families.includes(family)) families.push(family);
        }
        return families;
    }

    function appendCustomFontStylesheetLink(fontUrl: string) {
        const existing = document.getElementById(fontUrl) as HTMLLinkElement | null;
        if (existing) {
            existing.href = fontUrl;
            return;
        }
        const link = document.createElement('link');
        link.id = fontUrl;
        link.rel = 'stylesheet';
        link.href = fontUrl;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    }

    function collectImageReferences(root: any, projectJsonUrl: string) {
        const refs: ImageReference[] = [];
        const seenObjects = new WeakSet<object>();

        const walk = (value: any) => {
            if (!value || typeof value !== 'object') return;
            if (seenObjects.has(value)) return;
            seenObjects.add(value);

            if (Array.isArray(value)) {
                for (let i = 0; i < value.length; i += 1) {
                    walk(value[i]);
                }
                return;
            }

            const entries = Object.entries(value);
            for (let i = 0; i < entries.length; i += 1) {
                const [key, nextValue] = entries[i];
                if (typeof nextValue === 'string') {
                    const ref = buildImageReference(value as Record<string, any>, key, nextValue, projectJsonUrl);
                    if (ref) refs.push(ref);
                } else if (nextValue && typeof nextValue === 'object') {
                    walk(nextValue);
                }
            }
        };

        walk(root);
        return refs;
    }

    function buildImageReference(holder: Record<string, any>, key: string, source: string, projectJsonUrl: string) {
        const text = String(source || '').trim();
        if (!text) return null;
        if (text.startsWith('data:') || text.startsWith('blob:')) return null;
        if (text.startsWith('#')) return null;
        if (text.startsWith('{/') || text.startsWith('&/') || text.startsWith('?/') || text.startsWith('[/')) return null;

        const normalizedKey = String(key || '').trim();
        const keyLooksImage = knownImageFieldKeys.has(normalizedKey)
            || /(image|img|icon|favicon|thumbnail|sprite|overlay|nine)/i.test(normalizedKey);
        const valueLooksImagePath = /^https?:\/\//i.test(text)
            || /^\/\//.test(text)
            || /^(\.?\.?\/)?(images?|img|media|assets)\//i.test(text)
            || /\.(png|jpe?g|gif|webp|avif|bmp|svg|ico)(?:[?#].*)?$/i.test(text);

        // Only download clearly image-like values to avoid corrupting color/text fields.
        if (!keyLooksImage || !valueLooksImagePath) return null;

        try {
            const resolvedUrl = new URL(text, projectJsonUrl).href;
            if (!/^https?:\/\//i.test(resolvedUrl)) return null;
            return {
                holder,
                key,
                source,
                resolvedUrl,
            } as ImageReference;
        } catch (_error) {
            return null;
        }
    }

    function groupReferencesByResolvedUrl(refs: ImageReference[]) {
        const grouped = new Map<string, ImageReference[]>();
        for (let i = 0; i < refs.length; i += 1) {
            const ref = refs[i];
            const list = grouped.get(ref.resolvedUrl) || [];
            list.push(ref);
            grouped.set(ref.resolvedUrl, list);
        }
        return grouped;
    }
</script>

<style>
    .downloader-action-col {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    .downloader-progress-wrap {
        width: 100%;
    }
    .downloader-progress-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.85rem;
        margin-bottom: 6px;
    }
    .downloader-progress-track {
        width: 100%;
        height: 10px;
        border-radius: 6px;
        background: rgba(0, 0, 0, 0.15);
        overflow: hidden;
    }
    .downloader-progress-fill {
        height: 100%;
        border-radius: 6px;
        background: var(--mdc-theme-primary, #6200ee);
        transition: width 120ms linear;
    }
    :global(.downloader-cancel-btn .mdc-button__label) {
        color: #ffb3b3;
    }
    .downloader-custom-proxy-wrap {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 10px;
        padding: 10px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
    }
    .downloader-custom-proxy-add-row {
        display: flex;
        gap: 8px;
        align-items: center;
    }
    :global(button.downloader-proxy-add-btn) {
        width: auto !important;
        min-width: 72px !important;
        flex: 0 0 auto !important;
        padding-left: 10px !important;
        padding-right: 10px !important;
    }
    .downloader-custom-proxy-input {
        flex: 1 1 auto;
        min-width: 0;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        padding: 7px 10px;
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
    }
    .downloader-custom-proxy-input::placeholder {
        color: var(--app-text-secondary, rgba(120, 120, 120, 0.9));
    }
    .downloader-custom-proxy-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }
    .downloader-custom-proxy-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        padding: 6px 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
    }
    .downloader-custom-proxy-item code {
        flex: 1 1 auto;
        min-width: 0;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    :global(button.downloader-proxy-delete-btn) {
        width: auto !important;
        min-width: 72px !important;
        flex: 0 0 auto !important;
        padding-left: 10px !important;
        padding-right: 10px !important;
    }
    .downloader-custom-proxy-empty {
        color: var(--app-text-secondary, rgba(120, 120, 120, 0.9));
    }
</style>

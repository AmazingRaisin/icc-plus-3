<div id="bgm-player" style="display:none"></div>
<ViewerMain />
<Snackbar bind:this={snackbar} labelText={snackbarVariables.labelText} timeoutMs={snackbarVariables.timeoutMs}>
    <SnackbarLabel class="text-center" />
</Snackbar>

<script lang="ts">
    import Snackbar, {Label as SnackbarLabel } from '@smui/snackbar';
    import ViewerMain from '$lib/viewer/ViewerMain.svelte';
    import { app, AppSchema, bgmPlayer, currentTheme, initBuildSaves, initializeApp, removeNulls, snackbarVariables, applyThemeVariables } from '$lib/store/store.svelte';
    import { buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import { onDestroy, onMount } from 'svelte';

    type LoadingState = {
        progressMode: 'ind1' | 'ind2' | 'ind3';
        showProgressBar: boolean;
        progressPercent: number;
    };

    const loadingState: LoadingState = {
        progressMode: 'ind1',
        showProgressBar: false,
        progressPercent: 0
    };

    let boxEl: HTMLElement | null;
    let indicatorEl: HTMLElement | null;
    let loadingVignetteEl: HTMLElement | null;
    let sizeEl: HTMLElement | null;
    let indicatorMessageEl: HTMLElement | null;
    let indicatorProgressTextEl: HTMLElement | null;
    let indicatorProgressWrapEl: HTMLElement | null;
    let indicatorProgressBarEl: HTMLElement | null;
    let snackbar: Snackbar;

    $effect(() => {
        if (snackbarVariables.isOpen) {
            snackbar.close();
            snackbar.open();
            snackbarVariables.isOpen = false;
        }
    });

    function autoModeWatcher() {
		let t = localStorage.getItem('theme') as string | null;
        let themeDarkLink: HTMLLinkElement | null = document.head.querySelector('#theme-dark');
        let themeLightLink: HTMLLinkElement | null = document.head.querySelector('#theme-light');

        const applyThemeLinkMode = (mode: 'dark' | 'light' | 'auto') => {
            if (mode === 'dark') {
                if (themeDarkLink) themeDarkLink.media = 'all';
                if (themeLightLink) themeLightLink.media = 'not all';
                return;
            }
            if (mode === 'light') {
                if (themeDarkLink) themeDarkLink.media = 'not all';
                if (themeLightLink) themeLightLink.media = 'all';
                return;
            }
            if (themeDarkLink) themeDarkLink.media = 'screen and (prefers-color-scheme: dark)';
            if (themeLightLink) themeLightLink.media = 'screen and (prefers-color-scheme: light)';
        };

        if (t === 'dark' || t === 'light') {
            applyThemeLinkMode(t);
            currentTheme.value = t;
        } else {
            applyThemeLinkMode('auto');
            const prefersDark = typeof window !== 'undefined'
                && typeof window.matchMedia === 'function'
                && window.matchMedia('(prefers-color-scheme: dark)').matches;
            currentTheme.value = prefersDark ? 'dark' : 'light';
        }
        applyThemeVariables(currentTheme.value);
	}

    function clamp(value: number, min: number, max: number): number {
        if (!Number.isFinite(value)) return min;
        return Math.max(min, Math.min(max, value));
    }

    function toBool(value: any, fallback = false): boolean {
        if (typeof value === 'boolean') return value;
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') {
            const normalized = value.trim().toLowerCase();
            if (!normalized) return fallback;
            return !(['0', 'false', 'off', 'no', 'null', 'undefined'].includes(normalized));
        }
        return fallback;
    }

    function toNumber(value: any, fallback: number): number {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    }

    function toText(value: any, fallback: string): string {
        return typeof value === 'string' && value.trim() !== '' ? value : fallback;
    }

    function applyProjectMetadata(rawProject: any): void {
        const siteTitle = toText(rawProject?.exportSiteTitle, 'ICC Remix 1');
        document.title = siteTitle;

        const faviconHref = typeof rawProject?.exportSiteFavicon === 'string'
            ? rawProject.exportSiteFavicon.trim()
            : '';
        let faviconEl = document.querySelector('link[rel~="icon"]') as HTMLLinkElement | null;

        if (!faviconHref) {
            if (faviconEl) faviconEl.remove();
            return;
        }

        if (!faviconEl) {
            faviconEl = document.createElement('link');
            faviconEl.rel = 'icon';
            document.head.appendChild(faviconEl);
        }
        faviconEl.href = faviconHref;
    }

    function isGradientCssString(value: any): boolean {
        if (typeof value !== 'string') return false;
        const normalized = value.trim().toLowerCase();
        if (!normalized) return false;
        return /^(linear-gradient|repeating-linear-gradient|radial-gradient|repeating-radial-gradient|conic-gradient|repeating-conic-gradient)\s*\(/.test(normalized);
    }

    function escapeCssUrl(url: string): string {
        return String(url ?? '')
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\r?\n/g, '');
    }

    function setRootVar(name: string, value: string): void {
        document.documentElement.style.setProperty(name, value);
    }

    function detectProgressMode(className: string): 'ind1' | 'ind2' | 'ind3' {
        if (className.includes('ind2')) return 'ind2';
        if (className.includes('ind3')) return 'ind3';
        return 'ind1';
    }

    function ensureLoadingElements(): void {
        boxEl = document.getElementById('lm');
		sizeEl = document.getElementById('projectSize');
        indicatorEl = document.getElementById('indicator');
        loadingVignetteEl = document.getElementById('loading-vignette');

        if (!loadingVignetteEl) {
            loadingVignetteEl = document.createElement('div');
            loadingVignetteEl.id = 'loading-vignette';
            document.body.appendChild(loadingVignetteEl);
        }

        if (indicatorEl && !indicatorEl.querySelector('.loader-message')) {
            const legacyMessage = indicatorEl.textContent?.trim() || 'Loading';
            indicatorEl.innerHTML = `
                <div class="loader-message"></div>
                <div class="loader-progress-text"></div>
                <div class="loader-progress"><div class="loader-progress-bar"></div></div>
            `;
            const msgEl = indicatorEl.querySelector('.loader-message') as HTMLElement | null;
            if (msgEl) msgEl.textContent = legacyMessage;
        }

        indicatorMessageEl = indicatorEl?.querySelector('.loader-message') ?? null;
        indicatorProgressTextEl = indicatorEl?.querySelector('.loader-progress-text') ?? null;
        indicatorProgressWrapEl = indicatorEl?.querySelector('.loader-progress') ?? null;
        indicatorProgressBarEl = indicatorEl?.querySelector('.loader-progress-bar') ?? null;
        loadingState.progressMode = detectProgressMode(indicatorEl?.className ?? 'ind1');
    }

    function setLoadingUiVisible(isVisible: boolean): void {
        if (indicatorEl) {
            indicatorEl.style.visibility = isVisible ? 'visible' : 'hidden';
            indicatorEl.style.opacity = isVisible ? '1' : '0';
            indicatorEl.style.pointerEvents = isVisible ? '' : 'none';
        }
        if (loadingVignetteEl) {
            loadingVignetteEl.style.opacity = isVisible ? '1' : '0';
        }
    }

    function applyBlackLoadingFallback(): void {
        setRootVar('--loader-bg-color', '#000000');
        setRootVar('--loader-bg-image', 'none');
        setRootVar('--loader-bg-repeat', 'no-repeat');
        setRootVar('--loader-bg-size', 'cover');
        setRootVar('--loader-bg-position', 'center');
        setRootVar('--loader-bg-mask-image', 'none');
        setRootVar('--loader-bg-mask-webkit-composite', 'source-in');
        setRootVar('--loader-bg-mask-composite', 'intersect');
        if (loadingVignetteEl) {
            loadingVignetteEl.style.cssText = '';
        }
        setLoadingUiVisible(false);
    }

    function applyLoadingDesign(rawProject: any): void {
        const styling = rawProject?.styling && typeof rawProject.styling === 'object'
            ? rawProject.styling
            : {};

        const bgColorRaw = toText(styling.loadingPageBgColor, '#FFFFFF');
        const bgColorIsGradient = isGradientCssString(bgColorRaw);
        const bgColor = bgColorIsGradient ? 'transparent' : bgColorRaw;
        const bgImage = typeof styling.loadingPageBgImage === 'string' ? styling.loadingPageBgImage.trim() : '';
        const isBgRepeat = toBool(styling.loadingPageBgRepeat, false);
        const isBgFitIn = toBool(styling.loadingPageBgFitIn, false);
        const tileScale = toBool(styling.loadingPageBgTileScale, false);
        const tileSize = Math.max(0, toNumber(styling.loadingPageBgTileSize, 0));
        const tileShiftX = toNumber(styling.loadingPageBgTileShiftX, 0);
        const tileShiftY = toNumber(styling.loadingPageBgTileShiftY, 0);

        setRootVar('--loader-bg-color', bgColor);
        const backgroundLayers: string[] = [];
        if (bgColorIsGradient) {
            backgroundLayers.push(bgColorRaw);
        }
        if (bgImage) {
            backgroundLayers.push(`url('${escapeCssUrl(bgImage)}')`);
        }
        setRootVar('--loader-bg-image', backgroundLayers.length > 0 ? backgroundLayers.join(', ') : 'none');

        if (bgImage) {
            if (isBgRepeat) {
                setRootVar('--loader-bg-repeat', 'repeat');
                if (tileSize > 0) {
                    setRootVar('--loader-bg-size', tileScale ? `calc(${tileSize} / 1920 * 100%)` : `${tileSize}px`);
                } else {
                    setRootVar('--loader-bg-size', 'auto');
                }
                setRootVar('--loader-bg-position', `${tileShiftX}px ${tileShiftY}px`);
            } else if (isBgFitIn) {
                setRootVar('--loader-bg-repeat', 'no-repeat');
                setRootVar('--loader-bg-size', 'contain');
                setRootVar('--loader-bg-position', 'center');
            } else {
                setRootVar('--loader-bg-repeat', 'no-repeat');
                setRootVar('--loader-bg-size', 'cover');
                setRootVar('--loader-bg-position', 'center');
            }
        } else {
            setRootVar('--loader-bg-repeat', 'no-repeat');
            setRootVar('--loader-bg-size', 'cover');
            setRootVar('--loader-bg-position', 'center');
        }

        const widgetSize = clamp(toNumber(styling.loadingPageWidgetSize, 160), 80, 420);
        const widgetBorderWidth = clamp(toNumber(styling.loadingPageWidgetBorderWidth, 3), 1, 24);
        const spinSeconds = clamp(toNumber(styling.loadingPageWidgetSpinSeconds, 2), 0.3, 20);
        const progressHeight = clamp(toNumber(styling.loadingPageProgressBarHeight, 8), 2, 28);
        setRootVar('--loader-widget-size', `${widgetSize}px`);
        setRootVar('--loader-widget-border-width', `${widgetBorderWidth}px`);
        setRootVar('--loader-spin-duration', `${spinSeconds}s`);
        setRootVar('--loader-progress-height', `${progressHeight}px`);
        setRootVar('--loader-widget-border-color', toText(styling.loadingPageWidgetBorderColor, '#111111'));
        setRootVar('--loader-widget-bg-color', toText(styling.loadingPageWidgetBgColor, '#FFFFFF'));
        setRootVar('--loader-text-color', toText(styling.loadingPageWidgetTextColor, '#111111'));
        setRootVar('--loader-spinner-color', toText(styling.loadingPageWidgetSpinnerColor, '#111111'));
        setRootVar('--loader-widget-shadow-color', toText(styling.loadingPageWidgetShadowColor, '#00000033'));
        setRootVar('--loader-progress-track-color', toText(styling.loadingPageProgressTrackColor, '#E5E5E5'));
        setRootVar('--loader-progress-fill-color', toText(styling.loadingPageProgressFillColor, '#111111'));
        setRootVar('--loader-progress-text-color', toText(styling.loadingPageProgressTextColor, '#111111'));

        if (indicatorMessageEl) {
            indicatorMessageEl.textContent = toText(styling.loadingPageWidgetMessage, 'Loading');
        }

        loadingState.showProgressBar = toBool(styling.loadingPageShowProgressBar, false);
        if (indicatorProgressWrapEl) {
            indicatorProgressWrapEl.style.display = loadingState.showProgressBar ? 'block' : 'none';
        }
        if (indicatorProgressTextEl) {
            indicatorProgressTextEl.style.display = '';
        }
        if (indicatorProgressBarEl) {
            const retainedPercent = clamp(loadingState.progressPercent, 0, 100);
            indicatorProgressBarEl.style.width = loadingState.showProgressBar ? `${retainedPercent.toFixed(2)}%` : '0%';
        }

        if (loadingVignetteEl) {
            const overlayCss = buildVignetteOverlayLayerCss(styling, 'loadingPageBg', { viewportWidth: window.innerWidth });
            loadingVignetteEl.style.cssText = overlayCss || '';
        }

        const maskImage = buildVignetteMaskImage(styling, 'loadingPageBg', { viewportWidth: window.innerWidth });
        if (maskImage) {
            const composite = getVignetteMaskComposite(styling, 'loadingPageBg');
            setRootVar('--loader-bg-mask-image', maskImage);
            setRootVar('--loader-bg-mask-webkit-composite', composite.webkit);
            setRootVar('--loader-bg-mask-composite', composite.standard);
        } else {
            setRootVar('--loader-bg-mask-image', 'none');
            setRootVar('--loader-bg-mask-webkit-composite', 'source-in');
            setRootVar('--loader-bg-mask-composite', 'intersect');
        }

        setLoadingUiVisible(true);
    }

    function updateLoadingProgress(loaded: number, total: number): void {
        const clampedLoaded = Math.max(0, loaded);
        const clampedTotal = Math.max(0, total);
        const hasTotal = clampedTotal > 0;
        const effectiveTotal = hasTotal ? clampedTotal : Math.max(clampedLoaded, 1);
        const percent = clamp((clampedLoaded / effectiveTotal) * 100, 0, 100);
        loadingState.progressPercent = percent;
        const loadedMb = formatMegabytes(clampedLoaded);
        const totalMb = formatMegabytes(clampedTotal);

        if (loadingState.showProgressBar) {
            if (indicatorProgressTextEl) {
                indicatorProgressTextEl.textContent = hasTotal
                    ? `${loadedMb} MB / ${totalMb} MB`
                    : `${loadedMb} MB`;
            }
            if (indicatorProgressBarEl) {
                indicatorProgressBarEl.style.width = hasTotal ? `${percent.toFixed(2)}%` : '0%';
            }
            return;
        }

        if (indicatorProgressTextEl) {
            if (loadingState.progressMode === 'ind2' && hasTotal) {
                indicatorProgressTextEl.textContent = `${percent.toFixed(1)} %`;
            } else if (loadingState.progressMode === 'ind3' && hasTotal) {
                indicatorProgressTextEl.textContent = `${loadedMb} MB / ${totalMb} MB`;
            } else {
                indicatorProgressTextEl.textContent = `${loadedMb} MB`;
            }
        }
        if (indicatorProgressBarEl) {
            indicatorProgressBarEl.style.width = '0%';
        }
    }

    function formatMegabytes(bytes: number): string {
        const mb = Math.max(0, bytes) / 1e6;
        if (mb >= 100) return mb.toFixed(1);
        if (mb >= 10) return mb.toFixed(2);
        return mb.toFixed(3);
    }

    function updateImageProgress(done: number, total: number): void {
        if (indicatorMessageEl) indicatorMessageEl.textContent = 'Images';
        if (indicatorProgressTextEl) indicatorProgressTextEl.textContent = `${done} / ${total}`;
        if (indicatorProgressBarEl && loadingState.showProgressBar && total > 0) {
            const percent = clamp((done / total) * 100, 0, 100);
            loadingState.progressPercent = percent;
            indicatorProgressBarEl.style.width = `${percent.toFixed(2)}%`;
        }
    }

    async function loadImagesSequentially(images: Set<string>) {
        const urls = Array.from(images);

        for (let i = 0; i < urls.length; i++) {
            const url = urls[i];

            try {
                await new Promise((resolve, reject) => {
                    const img = new Image();
                    
                    img.onload = resolve;
                    img.onerror = reject;
                    img.src = url;
                });
            } catch (error) {
                console.error(error);
            } finally {
                updateImageProgress(i + 1, urls.length);
            }
        }
    }

    async function initializeProjectData(rawData: any): Promise<boolean> {
        const cleanedData = removeNulls(rawData);
        const parsed = AppSchema.safeParse(cleanedData);

        if (!parsed.success) {
            snackbarVariables.labelText = 'Failed to load data.';
            snackbarVariables.isOpen = true;
            console.error(parsed.error);
            return false;
        }

        applyProjectMetadata(parsed.data);
        applyLoadingDesign(parsed.data);
        initializeApp(parsed.data);

        if (app.preloadExternalImages && app.externalImages.size > 0) {
            await loadImagesSequentially(app.externalImages);
        }

        return true;
    }

    async function loadProjectJsonViaXhr(totalHint = 0): Promise<any> {
        return await new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('GET', 'project.json', true);

            xhr.onprogress = (e) => {
                const total = totalHint > 0 ? totalHint : (e.lengthComputable && e.total > 0 ? e.total : 0);
                updateLoadingProgress(e.loaded, total);
            };

            xhr.onerror = () => {
                reject(new Error('Failed to load project.json.'));
            };

            xhr.onload = () => {
                const hasResponseText = typeof xhr.responseText === 'string' && xhr.responseText.length > 0;
                const xhrOk = (xhr.status >= 200 && xhr.status < 300) || (xhr.status === 0 && hasResponseText);
                if (!xhrOk) {
                    reject(new Error(`Failed to load project.json (status ${xhr.status}).`));
                    return;
                }
                try {
                    const loadedBytes = new Blob([xhr.responseText]).size;
                    const total = totalHint > 0 ? totalHint : loadedBytes;
                    updateLoadingProgress(loadedBytes, total);
                    resolve(JSON.parse(xhr.responseText));
                } catch (error) {
                    reject(error);
                }
            };

            xhr.send();
        });
    }

    function revealLoadedApp(): void {
        setTimeout(() => {
            const styleEl = document.createElement('style');
            document.head.appendChild(styleEl);
            setTimeout(() => {
                if (boxEl) {
                    boxEl.style.height = '';
                    boxEl.style.opacity = '1';
                    boxEl.style.overflow = '';
                    boxEl.style.pointerEvents = '';
                }
                if (indicatorEl) indicatorEl.remove();
                if (sizeEl) sizeEl.remove();
                if (loadingVignetteEl) loadingVignetteEl.remove();
                if (styleEl.sheet) {
                    styleEl.sheet.insertRule('body::before,#loading-vignette{opacity:0;transition:opacity 2s}', 0);
                }
            }, 1000);
        }, 1000);
    }

    async function loadProject() {
        ensureLoadingElements();
        const isPlayableSite = Boolean((window as any).__ICCPLUS_PLAYABLE_SITE__);
        const totalSize = sizeEl ? parseInt(sizeEl.innerHTML) : 0;
        const declaredTotalSize = Number.isFinite(totalSize) && totalSize > 0 ? totalSize : 0;

        if (boxEl) {
            boxEl.style.pointerEvents = 'none';
            boxEl.style.overflow = 'hidden';
        }

        const injectedProject = typeof (window as any).__CYOA_PROJECT__ === 'object'
            ? (window as any).__CYOA_PROJECT__
            : null;
        const injectedProjectSize = injectedProject
            ? new Blob([JSON.stringify(injectedProject)]).size
            : 0;
        const totalSizeHint = declaredTotalSize > 0 ? declaredTotalSize : injectedProjectSize;
        if (isPlayableSite && !injectedProject) {
            // Keep exported sites fully black until project loading style is known.
            applyBlackLoadingFallback();
        } else {
            applyLoadingDesign(injectedProject ?? {});
        }
        if (totalSizeHint > 0) {
            updateLoadingProgress(0, totalSizeHint);
        }

        const isFileProtocol = typeof window !== 'undefined' && window.location?.protocol === 'file:';
        const shouldPreferFetch = Boolean((window as any).__ICCPLUS_PLAYABLE_SITE__) && !isFileProtocol;
        const shouldPreferXhrProgress = shouldPreferFetch;

        if (injectedProject && !shouldPreferFetch) {
            try {
                const injectedBytes = injectedProjectSize;
                const injectedTotal = totalSizeHint > 0 ? totalSizeHint : injectedBytes;
                if (injectedTotal > 0) {
                    updateLoadingProgress(injectedTotal, injectedTotal);
                }
                if (boxEl) {
                    boxEl.style.height = '0';
                }
                const ok = await initializeProjectData(injectedProject);
                if (ok) revealLoadedApp();
            } catch (error) {
                console.error(error);
            }
        } else if (shouldPreferXhrProgress || typeof window.fetch !== 'function') {
            try {
                const json = await loadProjectJsonViaXhr(totalSizeHint);
                if (boxEl) {
                    boxEl.style.height = '0';
                }
                const ok = await initializeProjectData(json);
                if (ok) revealLoadedApp();
            } catch (error) {
                console.error(error);
                if (boxEl) {
                    boxEl.style.height = '0';
                }
                const fallbackData = injectedProject ? injectedProject : JSON.parse(JSON.stringify(app));
                if (injectedProject) {
                    const injectedBytes = injectedProjectSize;
                    const injectedTotal = totalSizeHint > 0 ? totalSizeHint : injectedBytes;
                    if (injectedTotal > 0) {
                        updateLoadingProgress(injectedTotal, injectedTotal);
                    }
                }
                const ok = await initializeProjectData(fallbackData);
                if (ok) revealLoadedApp();
            }
        } else if (typeof window.fetch === 'function') {
            try {
                const response = await fetch('project.json');
                const headerSize = Number(response.headers.get('content-length') || 0);
                const fetchTotal = totalSizeHint > 0
                    ? totalSizeHint
                    : (Number.isFinite(headerSize) && headerSize > 0 ? headerSize : 0);
                if (response && response.body) {
                    const reader = response.body.getReader();
                    const decoder = new TextDecoder();
                    let receivedLength = 0;
                    let data = '';

                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        receivedLength += value.length;
                        data += decoder.decode(value, { stream: true });
                        updateLoadingProgress(receivedLength, fetchTotal > 0 ? fetchTotal : receivedLength);
                    }
                    updateLoadingProgress(receivedLength, fetchTotal > 0 ? fetchTotal : receivedLength);

                    if (boxEl) {
                        boxEl.style.height = '0';
                    }
                    const json = JSON.parse(data);
                    const ok = await initializeProjectData(json);
                    if (ok) revealLoadedApp();
                } else if (response.ok) {
                    const text = await response.text();
                    const textBytes = new Blob([text]).size;
                    updateLoadingProgress(textBytes, fetchTotal > 0 ? fetchTotal : textBytes);
                    if (boxEl) {
                        boxEl.style.height = '0';
                    }
                    const json = JSON.parse(text);
                    const ok = await initializeProjectData(json);
                    if (ok) revealLoadedApp();
                }
            } catch (error) {
                console.error(error);
                try {
                    const json = await loadProjectJsonViaXhr(totalSizeHint);
                    if (boxEl) {
                        boxEl.style.height = '0';
                    }
                    const ok = await initializeProjectData(json);
                    if (ok) revealLoadedApp();
                } catch (xhrError) {
                    console.error(xhrError);
                    if (boxEl) {
                        boxEl.style.height = '0';
                    }
                    const fallbackData = injectedProject ? injectedProject : JSON.parse(JSON.stringify(app));
                    if (injectedProject) {
                        const injectedBytes = injectedProjectSize;
                        const injectedTotal = totalSizeHint > 0 ? totalSizeHint : injectedBytes;
                        if (injectedTotal > 0) {
                            updateLoadingProgress(injectedTotal, injectedTotal);
                        }
                    }
                    const ok = await initializeProjectData(fallbackData);
                    if (ok) revealLoadedApp();
                }
            }
        }
    }

    onMount(() => {
        window.debugApp = app;
        autoModeWatcher();
        initBuildSaves();
        loadProject();
        
        onDestroy(() => {
            bgmPlayer.update(p => {
                p?.destroy();
                return null;
            });
        });
    });
</script>

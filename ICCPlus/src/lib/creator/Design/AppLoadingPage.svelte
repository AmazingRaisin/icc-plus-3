<Dialog
    bind:open
    escapeKeyAction={currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        <span class="title--text">Loading Page</span>
        <FormField>
            <Checkbox bind:checked={isTransparent} />
            {#snippet label()}
                Preview Behind Dialog
            {/snippet}
        </FormField>
    </Title>
    <Content class="p-0">
        <Card class="no-shadow">
            <CardContent>
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-12 d-flex justify-content-end pb-2">
                            <Button variant="raised" onclick={openLoadingPreview}>
                                <Label>Preview Loading Screen</Label>
                            </Button>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6 col-12 gy-2">
                            <div class="px-3 pb-1"><strong>Background</strong></div>
                            <div class="col-12 px-3">Background Color</div>
                            <ColorVarField
                                bind:value={() => styling.loadingPageBgColor ?? '#FFFFFF', (e) => styling.loadingPageBgColor = e}
                                bind:expression={() => getVarExpression('loadingPageBgColor'), (e) => setVarExpression('loadingPageBgColor', e)}
                            />
                            <FormField class="w-100">
                                <Checkbox bind:checked={() => styling.loadingPageBgRepeat ?? false, (e) => styling.loadingPageBgRepeat = e} onchange={() => {
                                    if (styling.loadingPageBgRepeat) styling.loadingPageBgFitIn = false;
                                }} />
                                {#snippet label()}
                                    Tile Background Image
                                {/snippet}
                            </FormField>
                            <FormField class="w-100">
                                <Checkbox bind:checked={() => styling.loadingPageBgFitIn ?? false, (e) => styling.loadingPageBgFitIn = e} onchange={() => {
                                    if (styling.loadingPageBgFitIn) styling.loadingPageBgRepeat = false;
                                }} />
                                {#snippet label()}
                                    Fit Image Inside Screen
                                {/snippet}
                            </FormField>
                            {#if styling.loadingPageBgRepeat}
                                <Textfield bind:value={() => styling.loadingPageBgTileSize ?? 0, (e) => styling.loadingPageBgTileSize = e} label="Tile Size (px, 0 = auto)" type="number" variant="filled" />
                                <Textfield bind:value={() => styling.loadingPageBgTileShiftX ?? 0, (e) => styling.loadingPageBgTileShiftX = e} label="Tile Shift X (px)" type="number" variant="filled" />
                                <Textfield bind:value={() => styling.loadingPageBgTileShiftY ?? 0, (e) => styling.loadingPageBgTileShiftY = e} label="Tile Shift Y (px)" type="number" variant="filled" />
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.loadingPageBgTileScale ?? false, (e) => styling.loadingPageBgTileScale = e} />
                                    {#snippet label()}
                                        Scale Tiles With Viewport
                                    {/snippet}
                                </FormField>
                            {/if}
                            <div class="px-5 pt-2">
                                {#if resolveImagePreview('loadingPageBgImage')}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'loadingPageBgImage';}} class="btn--image-background">
                                        <img src={resolveImagePreview('loadingPageBgImage')} alt="Loading Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'loadingPageBgImage';}} variant="raised">
                                    <Label>{styling.loadingPageBgImage ? 'Change Background Image' : 'Set Background Image'}</Label>
                                </Button>
                                {#if styling.loadingPageBgImage}
                                    <Button onclickcapture={() => styling.loadingPageBgImage = ''} variant="outlined" class="ml-2">
                                        <Label>Remove</Label>
                                    </Button>
                                {/if}
                            </div>
                            <div class="px-3 pt-4 pb-1"><strong>Vignette</strong></div>
                            <FormField class="w-100">
                                <Checkbox bind:checked={() => styling.loadingPageBgVignetteIsOn ?? false, (e) => styling.loadingPageBgVignetteIsOn = e} />
                                {#snippet label()}
                                    Enable Vignette
                                {/snippet}
                            </FormField>
                            {#if styling.loadingPageBgVignetteIsOn}
                                <VarField
                                    bind:value={() => styling.loadingPageBgVignetteType ?? 'colored', (e) => styling.loadingPageBgVignetteType = String(e)}
                                    bind:expression={() => getVarExpression('loadingPageBgVignetteType'), (e) => setVarExpression('loadingPageBgVignetteType', e)}
                                    type="select"
                                    label="Vignette Type"
                                    options={[
                                        { value: 'colored', label: 'Colored' },
                                        { value: 'transparent', label: 'Transparent' }
                                    ]}
                                />
                                <VarField
                                    bind:value={() => styling.loadingPageBgVignetteAxis ?? 'both', (e) => styling.loadingPageBgVignetteAxis = String(e)}
                                    bind:expression={() => getVarExpression('loadingPageBgVignetteAxis'), (e) => setVarExpression('loadingPageBgVignetteAxis', e)}
                                    type="select"
                                    label="Vignette Axis"
                                    options={[
                                        { value: 'both', label: 'Both' },
                                        { value: 'horizontal', label: 'Horizontal' },
                                        { value: 'vertical', label: 'Vertical' }
                                    ]}
                                />
                                <VarField
                                    bind:value={() => styling.loadingPageBgVignetteShape ?? 'circle', (e) => styling.loadingPageBgVignetteShape = String(e)}
                                    bind:expression={() => getVarExpression('loadingPageBgVignetteShape'), (e) => setVarExpression('loadingPageBgVignetteShape', e)}
                                    type="select"
                                    label="Vignette Shape"
                                    options={[
                                        { value: 'circle', label: 'Circle' },
                                        { value: 'square', label: 'Square' }
                                    ]}
                                />
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.loadingPageBgVignetteReverseIsOn ?? false, (e) => styling.loadingPageBgVignetteReverseIsOn = e} />
                                    {#snippet label()}
                                        Reverse Vignette (Center Strongest)
                                    {/snippet}
                                </FormField>
                                <Textfield bind:value={() => styling.loadingPageBgVignetteStrength ?? 50, (e) => styling.loadingPageBgVignetteStrength = clampValue(e, 0, 100)} label="Vignette Strength (0-100)" type="number" variant="filled" />
                                <Textfield bind:value={() => styling.loadingPageBgVignetteStart ?? 60, (e) => styling.loadingPageBgVignetteStart = clampValue(e, 0, 100)} label="Vignette Start (0-100)" type="number" variant="filled" />
                                <Textfield bind:value={() => styling.loadingPageBgVignetteEnd ?? 100, (e) => styling.loadingPageBgVignetteEnd = clampValue(e, 0, 100)} label="Vignette End (0-100)" type="number" variant="filled" />
                                <Textfield bind:value={() => styling.loadingPageBgVignetteOpacity ?? 65, (e) => styling.loadingPageBgVignetteOpacity = clampValue(e, 0, 100)} label="Vignette Opacity (0-100)" type="number" variant="filled" />
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.loadingPageBgVignetteScaleWithViewport ?? false, (e) => styling.loadingPageBgVignetteScaleWithViewport = e} />
                                    {#snippet label()}
                                        Scale Vignette With Viewport
                                    {/snippet}
                                </FormField>
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.loadingPageBgVignetteDynamicSize ?? false, (e) => styling.loadingPageBgVignetteDynamicSize = e} />
                                    {#snippet label()}
                                        Dynamic Vignette Size
                                    {/snippet}
                                </FormField>
                                {#if (styling.loadingPageBgVignetteType ?? 'colored') === 'colored'}
                                    <div class="col-12 px-3">Vignette Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageBgVignetteColor ?? '#000000', (e) => styling.loadingPageBgVignetteColor = e}
                                        bind:expression={() => getVarExpression('loadingPageBgVignetteColor'), (e) => setVarExpression('loadingPageBgVignetteColor', e)}
                                    />
                                {/if}
                            {/if}
                        </div>
                        <div class="col-lg-6 col-12 gy-2">
                            <div class="px-3 pb-1"><strong>Loading Widget</strong></div>
                            <div class="row g-2 px-2">
                                <div class="col-md-6 col-12">
                                    <Textfield bind:value={() => styling.loadingPageWidgetMessage ?? 'Loading', (e) => styling.loadingPageWidgetMessage = e} label="Loading Message" variant="filled" />
                                </div>
                                <div class="col-md-6 col-12">
                                    <Textfield bind:value={() => styling.loadingPageWidgetSize ?? 160, (e) => styling.loadingPageWidgetSize = Math.max(80, e)} label="Widget Size (px)" type="number" variant="filled" />
                                </div>
                                <div class="col-md-6 col-12">
                                    <Textfield bind:value={() => styling.loadingPageWidgetBorderWidth ?? 3, (e) => styling.loadingPageWidgetBorderWidth = Math.max(1, e)} label="Widget Border Width (px)" type="number" variant="filled" />
                                </div>
                                <div class="col-md-6 col-12">
                                    <Textfield bind:value={() => styling.loadingPageWidgetSpinSeconds ?? 2, (e) => styling.loadingPageWidgetSpinSeconds = Math.max(0.3, e)} label="Spinner Rotation Time (s)" type="number" input$step={0.1} variant="filled" />
                                </div>
                            </div>
                            <div class="px-3 pt-2 pb-1"><strong>Widget Colors</strong></div>
                            <div class="row g-2 px-2">
                                <div class="col-md-6 col-12">
                                    <div class="loading-page-color-label">Widget Background Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageWidgetBgColor ?? '#FFFFFF', (e) => styling.loadingPageWidgetBgColor = e}
                                        bind:expression={() => getVarExpression('loadingPageWidgetBgColor'), (e) => setVarExpression('loadingPageWidgetBgColor', e)}
                                    />
                                </div>
                                <div class="col-md-6 col-12">
                                    <div class="loading-page-color-label">Widget Border Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageWidgetBorderColor ?? '#111111', (e) => styling.loadingPageWidgetBorderColor = e}
                                        bind:expression={() => getVarExpression('loadingPageWidgetBorderColor'), (e) => setVarExpression('loadingPageWidgetBorderColor', e)}
                                        disableGradientMode={true}
                                    />
                                </div>
                                <div class="col-md-6 col-12">
                                    <div class="loading-page-color-label">Widget Text Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageWidgetTextColor ?? '#111111', (e) => styling.loadingPageWidgetTextColor = e}
                                        bind:expression={() => getVarExpression('loadingPageWidgetTextColor'), (e) => setVarExpression('loadingPageWidgetTextColor', e)}
                                        disableGradientMode={true}
                                    />
                                </div>
                                <div class="col-md-6 col-12">
                                    <div class="loading-page-color-label">Spinner Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageWidgetSpinnerColor ?? '#111111', (e) => styling.loadingPageWidgetSpinnerColor = e}
                                        bind:expression={() => getVarExpression('loadingPageWidgetSpinnerColor'), (e) => setVarExpression('loadingPageWidgetSpinnerColor', e)}
                                        disableGradientMode={true}
                                    />
                                </div>
                                <div class="col-md-6 col-12">
                                    <div class="loading-page-color-label">Widget Shadow Color</div>
                                    <ColorVarField
                                        bind:value={() => styling.loadingPageWidgetShadowColor ?? '#00000033', (e) => styling.loadingPageWidgetShadowColor = e}
                                        bind:expression={() => getVarExpression('loadingPageWidgetShadowColor'), (e) => setVarExpression('loadingPageWidgetShadowColor', e)}
                                        disableGradientMode={true}
                                    />
                                </div>
                            </div>
                            <div class="px-3 pt-3 pb-1"><strong>Progress Bar</strong></div>
                            <FormField class="w-100">
                                <Checkbox bind:checked={() => styling.loadingPageShowProgressBar ?? false, (e) => styling.loadingPageShowProgressBar = e} />
                                {#snippet label()}
                                    Enable Loading Progress Bar
                                {/snippet}
                            </FormField>
                            {#if styling.loadingPageShowProgressBar}
                                <div class="row g-2 px-2">
                                    <div class="col-md-6 col-12">
                                        <Textfield bind:value={() => styling.loadingPageProgressBarHeight ?? 8, (e) => styling.loadingPageProgressBarHeight = Math.max(2, e)} label="Progress Bar Height (px)" type="number" variant="filled" />
                                    </div>
                                    <div class="col-md-6 col-12">
                                        <div class="loading-page-color-label">Progress Track Color</div>
                                        <ColorVarField
                                            bind:value={() => styling.loadingPageProgressTrackColor ?? '#E5E5E5', (e) => styling.loadingPageProgressTrackColor = e}
                                            bind:expression={() => getVarExpression('loadingPageProgressTrackColor'), (e) => setVarExpression('loadingPageProgressTrackColor', e)}
                                        />
                                    </div>
                                    <div class="col-md-6 col-12">
                                        <div class="loading-page-color-label">Progress Fill Color</div>
                                        <ColorVarField
                                            bind:value={() => styling.loadingPageProgressFillColor ?? '#111111', (e) => styling.loadingPageProgressFillColor = e}
                                            bind:expression={() => getVarExpression('loadingPageProgressFillColor'), (e) => setVarExpression('loadingPageProgressFillColor', e)}
                                        />
                                    </div>
                                    <div class="col-md-6 col-12">
                                        <div class="loading-page-color-label">Progress Text Color</div>
                                        <ColorVarField
                                            bind:value={() => styling.loadingPageProgressTextColor ?? '#111111', (e) => styling.loadingPageProgressTextColor = e}
                                            bind:expression={() => getVarExpression('loadingPageProgressTextColor'), (e) => setVarExpression('loadingPageProgressTextColor', e)}
                                            disableGradientMode={true}
                                        />
                                    </div>
                                </div>
                            {/if}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
{#if showLoadingPreview}
    <div class="loading-preview-backdrop" onclick={closeLoadingPreview}>
        <div class="loading-preview-window" onclick={(event) => event.stopPropagation()}>
            <div class="loading-preview-header">
                <div class="loading-preview-title">Loading Screen Preview</div>
                <Button variant="outlined" onclick={closeLoadingPreview}>
                    <Label>Close Preview</Label>
                </Button>
            </div>
            <div class="loading-preview-stage" style={previewVarStyle}>
                <div class="loading-preview-background" style={previewBackgroundStyle}></div>
                <div class="loading-preview-vignette" style={previewVignetteStyle}></div>
                <div class="loading-preview-indicator">
                    <div class="loading-preview-message">{toText(styling.loadingPageWidgetMessage, 'Loading')}</div>
                    <div class="loading-preview-progress-text">{previewProgressText}</div>
                    {#if toBool(styling.loadingPageShowProgressBar, false)}
                        <div class="loading-preview-progress">
                            <div class="loading-preview-progress-bar" style={`width: ${previewPercent.toFixed(2)}%;`}></div>
                        </div>
                    {/if}
                </div>
            </div>
        </div>
    </div>
{/if}
{#if currentDialog === 'appImageUpload'}
    <ImageUpload open={currentDialog === 'appImageUpload'} onclose={() => (currentDialog = 'none')} imgObject={styling} imgProp={imgProp} canHaveURL={true} />
{/if}

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import ImageUpload from '$lib/store/ImageUpload.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import { buildVignetteMaskImage, buildVignetteOverlayLayerCss, getVignetteMaskComposite } from '$lib/store/vignette';
    import { app, resolveField } from '$lib/store/store.svelte';
    import type { Styling } from '$lib/store/types';
    import { onDestroy } from 'svelte';

    let { open, onclose }: { open: boolean; onclose: () => void; } = $props();
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(app.styling);
    let isTransparent = $state(false);
    let showLoadingPreview = $state(false);
    let previewLoadedBytes = $state(0);
    const previewTotalBytes = 185 * 1e6;
    const previewMode: 'ind1' | 'ind2' | 'ind3' = 'ind3';
    let previewInterval: ReturnType<typeof setInterval> | null = null;
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let previewPercent = $derived(clampValue((previewLoadedBytes / previewTotalBytes) * 100, 0, 100));
    let previewProgressText = $derived.by(() => {
        const loadedMb = (Math.max(0, previewLoadedBytes) / 1e6).toFixed(1);
        const totalMb = (previewTotalBytes / 1e6).toFixed(1);
        if (toBool(styling.loadingPageShowProgressBar, false)) return `${loadedMb}/${totalMb} MB`;
        if (previewMode === 'ind2') return `${previewPercent.toFixed(1)} %`;
        if (previewMode === 'ind3') return `${loadedMb}/${totalMb} MB`;
        return `${loadedMb} MB`;
    });
    let previewVarStyle = $derived.by(() => {
        const widgetSize = clampValue(toNumber(styling.loadingPageWidgetSize, 160), 80, 420);
        const borderWidth = clampValue(toNumber(styling.loadingPageWidgetBorderWidth, 3), 1, 24);
        const spinSeconds = clampValue(toNumber(styling.loadingPageWidgetSpinSeconds, 2), 0.3, 20);
        const progressHeight = clampValue(toNumber(styling.loadingPageProgressBarHeight, 8), 2, 28);
        return [
            `--loader-widget-size: ${widgetSize}px`,
            `--loader-widget-border-width: ${borderWidth}px`,
            `--loader-spin-duration: ${spinSeconds}s`,
            `--loader-progress-height: ${progressHeight}px`,
            `--loader-widget-border-color: ${toText(styling.loadingPageWidgetBorderColor, '#111111')}`,
            `--loader-widget-bg-color: ${toText(styling.loadingPageWidgetBgColor, '#FFFFFF')}`,
            `--loader-text-color: ${toText(styling.loadingPageWidgetTextColor, '#111111')}`,
            `--loader-spinner-color: ${toText(styling.loadingPageWidgetSpinnerColor, '#111111')}`,
            `--loader-widget-shadow-color: ${toText(styling.loadingPageWidgetShadowColor, '#00000033')}`,
            `--loader-progress-track-color: ${toText(styling.loadingPageProgressTrackColor, '#E5E5E5')}`,
            `--loader-progress-fill-color: ${toText(styling.loadingPageProgressFillColor, '#111111')}`,
            `--loader-progress-text-color: ${toText(styling.loadingPageProgressTextColor, '#111111')}`
        ].join(';');
    });
    let previewBackgroundStyle = $derived.by(() => {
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
        const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;

        const styles: string[] = [
            `background-color: ${bgColor}`
        ];

        const backgroundLayers: string[] = [];
        if (bgColorIsGradient) {
            backgroundLayers.push(bgColorRaw);
        }
        if (bgImage) {
            backgroundLayers.push(`url('${escapeCssUrl(bgImage)}')`);
        }
        styles.push(`background-image: ${backgroundLayers.length > 0 ? backgroundLayers.join(', ') : 'none'}`);

        if (isBgRepeat) {
            styles.push('background-repeat: repeat');
            if (tileSize > 0) {
                styles.push(`background-size: ${tileScale ? `calc(${tileSize} / 1920 * 100%)` : `${tileSize}px`}`);
            } else {
                styles.push('background-size: auto');
            }
            styles.push(`background-position: ${tileShiftX}px ${tileShiftY}px`);
        } else if (isBgFitIn) {
            styles.push('background-repeat: no-repeat');
            styles.push('background-size: contain');
            styles.push('background-position: center');
        } else {
            styles.push('background-repeat: no-repeat');
            styles.push('background-size: cover');
            styles.push('background-position: center');
        }

        const maskImage = buildVignetteMaskImage(styling, 'loadingPageBg', { viewportWidth });
        if (maskImage) {
            const composite = getVignetteMaskComposite(styling, 'loadingPageBg');
            styles.push(`-webkit-mask-image: ${maskImage}`);
            styles.push('-webkit-mask-repeat: no-repeat');
            styles.push('-webkit-mask-size: 100% 100%');
            styles.push('-webkit-mask-position: 0 0');
            styles.push(`-webkit-mask-composite: ${composite.webkit}`);
            styles.push(`mask-image: ${maskImage}`);
            styles.push('mask-repeat: no-repeat');
            styles.push('mask-size: 100% 100%');
            styles.push('mask-position: 0 0');
            styles.push(`mask-composite: ${composite.standard}`);
        } else {
            styles.push('-webkit-mask-image: none');
            styles.push('mask-image: none');
        }

        return styles.join(';');
    });
    let previewVignetteStyle = $derived.by(() => {
        const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const overlayCss = buildVignetteOverlayLayerCss(styling, 'loadingPageBg', { viewportWidth });
        return overlayCss || 'display: none;';
    });

    $effect(() => {
        if (typeof styling.loadingPageBgColor === 'undefined') styling.loadingPageBgColor = '#FFFFFF';
        if (typeof styling.loadingPageBgImage === 'undefined') styling.loadingPageBgImage = '';
        if (typeof styling.loadingPageBgRepeat === 'undefined') styling.loadingPageBgRepeat = false;
        if (typeof styling.loadingPageBgFitIn === 'undefined') styling.loadingPageBgFitIn = false;
        if (typeof styling.loadingPageBgTileSize === 'undefined') styling.loadingPageBgTileSize = 0;
        if (typeof styling.loadingPageBgTileShiftX === 'undefined') styling.loadingPageBgTileShiftX = 0;
        if (typeof styling.loadingPageBgTileShiftY === 'undefined') styling.loadingPageBgTileShiftY = 0;
        if (typeof styling.loadingPageBgTileScale === 'undefined') styling.loadingPageBgTileScale = false;
        if (typeof styling.loadingPageBgVignetteIsOn === 'undefined') styling.loadingPageBgVignetteIsOn = false;
        if (typeof styling.loadingPageBgVignetteType === 'undefined') styling.loadingPageBgVignetteType = 'colored';
        if (typeof styling.loadingPageBgVignetteAxis === 'undefined') styling.loadingPageBgVignetteAxis = 'both';
        if (typeof styling.loadingPageBgVignetteShape === 'undefined') styling.loadingPageBgVignetteShape = 'circle';
        if (typeof styling.loadingPageBgVignetteReverseIsOn === 'undefined') styling.loadingPageBgVignetteReverseIsOn = false;
        if (typeof styling.loadingPageBgVignetteStrength === 'undefined') styling.loadingPageBgVignetteStrength = 50;
        if (typeof styling.loadingPageBgVignetteStart === 'undefined') styling.loadingPageBgVignetteStart = 60;
        if (typeof styling.loadingPageBgVignetteEnd === 'undefined') styling.loadingPageBgVignetteEnd = 100;
        if (typeof styling.loadingPageBgVignetteColor === 'undefined') styling.loadingPageBgVignetteColor = '#000000';
        if (typeof styling.loadingPageBgVignetteOpacity === 'undefined') styling.loadingPageBgVignetteOpacity = 65;
        if (typeof styling.loadingPageBgVignetteScaleWithViewport === 'undefined') styling.loadingPageBgVignetteScaleWithViewport = false;
        if (typeof styling.loadingPageBgVignetteDynamicSize === 'undefined') styling.loadingPageBgVignetteDynamicSize = false;
        if (typeof styling.loadingPageWidgetMessage === 'undefined') styling.loadingPageWidgetMessage = 'Loading';
        if (typeof styling.loadingPageWidgetSize === 'undefined') styling.loadingPageWidgetSize = 160;
        if (typeof styling.loadingPageWidgetBorderWidth === 'undefined') styling.loadingPageWidgetBorderWidth = 3;
        if (typeof styling.loadingPageWidgetBorderColor === 'undefined') styling.loadingPageWidgetBorderColor = '#111111';
        if (typeof styling.loadingPageWidgetBgColor === 'undefined') styling.loadingPageWidgetBgColor = '#FFFFFF';
        if (typeof styling.loadingPageWidgetTextColor === 'undefined') styling.loadingPageWidgetTextColor = '#111111';
        if (typeof styling.loadingPageWidgetSpinnerColor === 'undefined') styling.loadingPageWidgetSpinnerColor = '#111111';
        if (typeof styling.loadingPageWidgetShadowColor === 'undefined') styling.loadingPageWidgetShadowColor = '#00000033';
        if (typeof styling.loadingPageWidgetSpinSeconds === 'undefined') styling.loadingPageWidgetSpinSeconds = 2;
        if (typeof styling.loadingPageShowProgressBar === 'undefined') styling.loadingPageShowProgressBar = false;
        if (typeof styling.loadingPageProgressBarHeight === 'undefined') styling.loadingPageProgressBarHeight = 8;
        if (typeof styling.loadingPageProgressTrackColor === 'undefined') styling.loadingPageProgressTrackColor = '#E5E5E5';
        if (typeof styling.loadingPageProgressFillColor === 'undefined') styling.loadingPageProgressFillColor = '#111111';
        if (typeof styling.loadingPageProgressTextColor === 'undefined') styling.loadingPageProgressTextColor = '#111111';
    });

    onDestroy(() => {
        stopLoadingPreview();
    });

    function resolveImagePreview(field: string): string {
        return String(resolveField(styling, field, styling[field as keyof Styling] ?? '') ?? '');
    }

    function clampValue(value: number, min: number, max: number): number {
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

    function isGradientCssString(value: any): boolean {
        if (typeof value !== 'string') return false;
        const normalized = value.trim().toLowerCase();
        if (!normalized) return false;
        return /^(linear-gradient|repeating-linear-gradient|radial-gradient|repeating-radial-gradient|conic-gradient|repeating-conic-gradient)\s*\(/.test(normalized);
    }

    function getVarExpression(key: string): string {
        return styling?.varExpressions?.[key] ?? '';
    }

    function setVarExpression(key: string, value: string): void {
        if (!styling) return;
        if (!styling.varExpressions) styling.varExpressions = {};
        if (value) styling.varExpressions[key] = value;
        else delete styling.varExpressions[key];
        styling.varExpressions = { ...styling.varExpressions };
    }

    function escapeCssUrl(url: string): string {
        return String(url ?? '')
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\r?\n/g, '');
    }

    function openLoadingPreview(event?: MouseEvent): void {
        event?.preventDefault();
        event?.stopPropagation();
        showLoadingPreview = true;
        previewLoadedBytes = 0;
        startLoadingPreview();
    }

    function closeLoadingPreview(event?: MouseEvent): void {
        event?.preventDefault();
        event?.stopPropagation();
        showLoadingPreview = false;
        stopLoadingPreview();
    }

    function startLoadingPreview(): void {
        stopLoadingPreview();
        previewInterval = setInterval(() => {
            previewLoadedBytes += previewTotalBytes / 90;
            if (previewLoadedBytes >= previewTotalBytes) {
                previewLoadedBytes = 0;
            }
        }, 100);
    }

    function stopLoadingPreview(): void {
        if (!previewInterval) return;
        clearInterval(previewInterval);
        previewInterval = null;
    }
</script>

<style>
    .loading-page-color-label {
        font-size: 0.85rem;
        margin: 2px 0 4px;
        opacity: 0.85;
    }

    .loading-preview-backdrop {
        position: fixed;
        inset: 0;
        z-index: 30010;
        background: rgba(0, 0, 0, 0.58);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }

    .loading-preview-window {
        width: min(1200px, 100%);
        max-height: calc(100vh - 40px);
        background: #ffffff;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
        display: flex;
        flex-direction: column;
    }

    .loading-preview-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.12);
        background: #f8f8f8;
    }

    .loading-preview-title {
        font-size: 1rem;
        font-weight: 600;
    }

    .loading-preview-stage {
        position: relative;
        min-height: clamp(300px, 60vh, 680px);
        overflow: hidden;
    }

    .loading-preview-background {
        position: absolute;
        inset: 0;
        z-index: 1;
    }

    .loading-preview-vignette {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 2;
    }

    .loading-preview-indicator {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 3;
        width: var(--loader-widget-size, 160px);
        height: var(--loader-widget-size, 160px);
        padding: 14px 10px 12px;
        background: var(--loader-widget-bg-color, #ffffff);
        border: var(--loader-widget-border-width, 3px) solid var(--loader-widget-border-color, #111111);
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: var(--loader-text-color, #111111);
        font-family: sans-serif;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        box-shadow: 0 0 20px var(--loader-widget-shadow-color, rgba(0, 0, 0, 0.2));
        box-sizing: border-box;
    }

    .loading-preview-indicator::before {
        content: '';
        position: absolute;
        top: calc(-1 * var(--loader-widget-border-width, 3px));
        left: calc(-1 * var(--loader-widget-border-width, 3px));
        width: calc(100% + (2 * var(--loader-widget-border-width, 3px)));
        height: calc(100% + (2 * var(--loader-widget-border-width, 3px)));
        border: var(--loader-widget-border-width, 3px) solid transparent;
        border-top-color: var(--loader-spinner-color, #111111);
        border-right-color: var(--loader-spinner-color, #111111);
        border-radius: 50%;
        animation: loading-preview-spin var(--loader-spin-duration, 2s) linear infinite;
        box-sizing: border-box;
    }

    .loading-preview-message {
        max-width: calc(var(--loader-widget-size, 160px) * 0.68);
        font-size: 0.92rem;
        line-height: 1.2;
        font-weight: 600;
    }

    .loading-preview-progress-text {
        margin-top: 8px;
        width: 100%;
        max-width: calc(var(--loader-widget-size, 160px) * 0.68);
        color: var(--loader-progress-text-color, #111111);
        font-size: 0.72rem;
        line-height: 1.2;
        letter-spacing: 0.2px;
        text-transform: none;
    }

    .loading-preview-progress {
        margin-top: 8px;
        width: 100%;
        max-width: calc(var(--loader-widget-size, 160px) * 0.68);
        height: var(--loader-progress-height, 8px);
        border-radius: calc(var(--loader-progress-height, 8px) / 2);
        background: var(--loader-progress-track-color, #e5e5e5);
        overflow: hidden;
    }

    .loading-preview-progress-bar {
        height: 100%;
        border-radius: inherit;
        background: var(--loader-progress-fill-color, #111111);
        transition: width 120ms linear;
    }

    @keyframes loading-preview-spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
</style>

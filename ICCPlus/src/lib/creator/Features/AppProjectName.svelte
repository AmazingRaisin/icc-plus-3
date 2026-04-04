<Dialog
    bind:open
    surface$style="width: 700px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={handleClose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Exported Project Options
    </Title>
    <Content>
        <div class="container-fluid pb-2">
            <div class="col-12 pb-2">
                Configure exported playable site options such as tab title, favicon, and optional point bar buttons.
            </div>
            <Textfield
                bind:value={app.exportSiteTitle}
                label="Exported Site Tab Title"
                variant="filled"
                onblur={commitTitle}
            />
            <div class="col-12 pt-2">
                Cannot be empty. Default: {defaultExportSiteTitle}
            </div>
            <div class="col-12 pt-3">
                Exported Site Favicon (optional)
            </div>
            {#if app.exportSiteFavicon}
                <div class="col-12 py-2">
                    <img src={app.exportSiteFavicon} alt="Favicon preview" style="width: 48px; height: 48px; object-fit: contain; border: 1px solid var(--app-border, #ccc); border-radius: 4px;">
                </div>
                <div class="col-sm-6 col-12 py-1">
                    <Button onclickcapture={openFaviconDialog} variant="raised">
                        <Label>Change Favicon</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12 py-1">
                    <Button onclickcapture={() => app.exportSiteFavicon = ''} variant="raised">
                        <Label>Remove Favicon</Label>
                    </Button>
                </div>
            {:else}
                <div class="col-12 py-2">
                    <Button onclickcapture={openFaviconDialog} variant="raised">
                        <Label>Set Favicon</Label>
                    </Button>
                </div>
            {/if}
            <div class="col-12 pt-1">
                Square images are recommended (for example 32x32 or 64x64).
            </div>
            <div class="col-12 pt-3">
                Exported Site Point Bar Buttons (disabled by default)
            </div>
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => app.exportSiteShowBackpackButton ?? false, (v) => app.exportSiteShowBackpackButton = v} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Enable Backpack Button in Exported Site Point Bar
                    {/snippet}
                </FormField>
            </div>
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => app.exportSiteShowSideMenuButton ?? false, (v) => app.exportSiteShowSideMenuButton = v} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Enable Side Menu Button in Exported Site Point Bar
                    {/snippet}
                </FormField>
            </div>
            <div class="col-12 pt-2">
                Exported Site Popup Behavior
            </div>
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => app.exportSiteHideScoresUpdated ?? true, (v) => app.exportSiteHideScoresUpdated = v} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Hide 'Scores Updated On' Popup in Exported Site
                    {/snippet}
                </FormField>
            </div>
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => app.disableFastMobilePressDetectionMode ?? false, (v) => app.disableFastMobilePressDetectionMode = v} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Disable Fast Mobile Press Detection Mode
                    {/snippet}
                </FormField>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import Textfield from '$lib/custom/textfield';
    import { app, defaultExportSiteTitle, imgDialog, isDataURL, snackbarVariables } from '$lib/store/store.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
    let wasOpen = $state(false);
    const faviconSizePx = 64;

    function normalizeTitle(value: unknown) {
        const title = typeof value === 'string' ? value.trim() : '';
        return title || defaultExportSiteTitle;
    }

    function commitTitle() {
        app.exportSiteTitle = normalizeTitle(app.exportSiteTitle);
    }

    function handleClose() {
        commitTitle();
        onclose();
    }

    async function normalizeFaviconImage() {
        const src = app.exportSiteFavicon;
        if (!src || !isDataURL(src)) return;

        try {
            const normalized = await new Promise<string>((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    try {
                        const width = img.naturalWidth || img.width || 0;
                        const height = img.naturalHeight || img.height || 0;
                        if (!width || !height) {
                            resolve(src);
                            return;
                        }

                        const side = Math.min(width, height);
                        const sx = Math.floor((width - side) / 2);
                        const sy = Math.floor((height - side) / 2);
                        const canvas = document.createElement('canvas');
                        canvas.width = faviconSizePx;
                        canvas.height = faviconSizePx;
                        const ctx = canvas.getContext('2d');
                        if (!ctx) {
                            resolve(src);
                            return;
                        }

                        ctx.clearRect(0, 0, faviconSizePx, faviconSizePx);
                        ctx.drawImage(img, sx, sy, side, side, 0, 0, faviconSizePx, faviconSizePx);
                        resolve(canvas.toDataURL('image/png'));
                    } catch (error) {
                        reject(error);
                    }
                };
                img.onerror = () => reject(new Error('Failed to load favicon image'));
                img.src = src;
            });

            if (app.exportSiteFavicon === src) {
                app.exportSiteFavicon = normalized;
            }
        } catch (error) {
            console.error(error);
            snackbarVariables.labelText = 'Failed to auto-resize favicon. Original image was kept.';
            snackbarVariables.isOpen = true;
        }
    }

    function openFaviconDialog() {
        imgDialog.cFunc = (e) => {
            if (e.detail.action === 'close') {
                void normalizeFaviconImage();
            }
            imgDialog.cFunc = undefined;
        };
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = app as any;
        imgDialog.imgProp = 'exportSiteFavicon';
    }

    $effect(() => {
        if (open && !wasOpen) {
            app.exportSiteTitle = normalizeTitle(app.exportSiteTitle);
            if (typeof app.exportSiteShowBackpackButton !== 'boolean') app.exportSiteShowBackpackButton = true;
            if (typeof app.exportSiteShowSideMenuButton !== 'boolean') app.exportSiteShowSideMenuButton = true;
            if (typeof app.exportSiteHideScoresUpdated !== 'boolean') app.exportSiteHideScoresUpdated = true;
            if (typeof app.disableFastMobilePressDetectionMode !== 'boolean') app.disableFastMobilePressDetectionMode = false;
        }
        wasOpen = open;
    });
</script>

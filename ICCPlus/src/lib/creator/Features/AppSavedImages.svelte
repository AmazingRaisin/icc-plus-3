<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="dialog-title text-left" tabindex={0} autofocus>
        Saved Images{showAll ? ' (Show All)' : (category?.name ? ` - ${category.name}` : '')}
    </Title>
    <Content>
        <div class="container-fluid pb-2">
            <div class="col-12 pb-2 text-left">
                Create reusable image assets by ID/name for use in image options.
            </div>
            <div class="saved-images-wrap">
                <div class="d-row align-items-center justify-space-between mb-3">
                    <h6 class="m-0">Saved Images</h6>
                    <Button onclickcapture={createSavedImage} variant="raised">
                        <Label>Add Saved Image</Label>
                    </Button>
                </div>
                <div class="saved-images-grid">
                    {#each catSavedImages as savedImage (savedImage)}
                        <div class="saved-image-card">
                            <div class="toolbar grey lighten-3 justify-space-around">
                                <IconButton class="mdi mdi-image-edit" onclickcapture={() => openImageEditor(savedImage)} />
                                <IconButton class="mdi mdi-content-copy" onclickcapture={() => duplicateSavedImage(savedImage)} />
                                <IconButton class="mdi mdi-delete-forever" onclickcapture={() => removeSavedImage(savedImage)} />
                            </div>
                            <div class="p-2">
                                <Textfield
                                    bind:value={savedImage.id}
                                    label="ID / Name"
                                    variant="filled"
                                    onfocus={() => (lastId = savedImage.id)}
                                    onchange={() => normalizeSavedImageId(savedImage)}
                                />
                            </div>
                            <button type="button" class="saved-image-preview" onclickcapture={() => openImageEditor(savedImage)}>
                                {#if savedImage.image}
                                    <img src={savedImage.image} alt={savedImage.id} loading="lazy" />
                                {:else}
                                    <div class="saved-image-placeholder">No Image</div>
                                {/if}
                            </button>
                        </div>
                    {/each}
                    <button type="button" class="create-box saved-image-create" onclickcapture={createSavedImage} aria-label="Create Saved Image">
                        <i class="mdi mdi-plus-thick"></i>
                    </button>
                </div>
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
    import IconButton from '@smui/icon-button';
    import Textfield from '$lib/custom/textfield';
    import { app, imgDialog } from '$lib/store/store.svelte';
    import type { Category, SavedImage } from '$lib/store/types';

    let {
        open,
        onclose,
        category = { idx: -1, name: '', type: 'savedImage' },
        showAll = false
    }: {
        open: boolean;
        onclose: () => void;
        category?: Category;
        showAll?: boolean;
        slots?: any[];
    } = $props();

    let lastId = $state('');
    let cIdx = $derived(category?.idx ?? -1);
    let catSavedImages = $derived(
        showAll
            ? (app.savedImages ?? [])
            : (app.savedImages ?? []).filter((item) => (item.category ?? -1) === cIdx)
    );

    function getSavedImageIndex(savedImage: SavedImage) {
        if (!Array.isArray(app.savedImages)) return -1;
        return app.savedImages.indexOf(savedImage);
    }

    function getUniqueSavedImageId(baseId: string, current?: SavedImage) {
        const base = baseId.trim() || 'saved-image';
        const used = new Set(
            (app.savedImages ?? [])
                .filter((item) => item !== current)
                .map((item) => (item.id || '').trim())
                .filter((id) => id !== '')
        );
        if (!used.has(base)) return base;
        let suffix = 2;
        let candidate = `${base}_${suffix}`;
        while (used.has(candidate)) {
            suffix += 1;
            candidate = `${base}_${suffix}`;
        }
        return candidate;
    }

    function normalizeSavedImageId(savedImage: SavedImage) {
        const sourceIndex = getSavedImageIndex(savedImage);
        const fallback = lastId?.trim() || `saved-image-${Math.max(1, sourceIndex + 1)}`;
        savedImage.id = getUniqueSavedImageId(savedImage.id || fallback, savedImage);
    }

    function createSavedImage() {
        if (!Array.isArray(app.savedImages)) app.savedImages = [];
        const nextIndex = app.savedImages.length + 1;
        const id = getUniqueSavedImageId(`saved-image-${nextIndex}`);
        app.savedImages.push({
            id,
            image: '',
            category: showAll ? -1 : cIdx
        });
    }

    function duplicateSavedImage(savedImage: SavedImage) {
        if (!Array.isArray(app.savedImages)) app.savedImages = [];
        const sourceIndex = getSavedImageIndex(savedImage);
        const baseId = (savedImage.id || '').trim() || `saved-image-${Math.max(1, sourceIndex + 1)}`;
        const duplicated: SavedImage = {
            ...savedImage,
            id: getUniqueSavedImageId(baseId),
            image: savedImage.image || '',
            category: Number.isFinite(Number(savedImage.category)) ? Number(savedImage.category) : (showAll ? -1 : cIdx)
        };
        if (sourceIndex >= 0) {
            app.savedImages.splice(sourceIndex + 1, 0, duplicated);
        } else {
            app.savedImages.push(duplicated);
        }
    }

    function removeSavedImage(savedImage: SavedImage) {
        if (!Array.isArray(app.savedImages)) return;
        const sourceIndex = getSavedImageIndex(savedImage);
        if (sourceIndex >= 0) app.savedImages.splice(sourceIndex, 1);
    }

    function openImageEditor(savedImage: SavedImage) {
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = savedImage;
        imgDialog.imgProp = 'image';
    }
</script>

<style>
    .saved-images-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 12px;
    }
    .saved-image-card {
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        overflow: hidden;
        background: rgba(0, 0, 0, 0.02);
    }
    .saved-image-preview {
        display: block;
        width: 100%;
        min-height: 160px;
        border: 0;
        background: transparent;
        padding: 0 8px 8px;
        cursor: pointer;
    }
    .saved-image-preview img {
        width: 100%;
        max-height: 240px;
        object-fit: contain;
        border-radius: 6px;
    }
    .saved-image-placeholder {
        height: 160px;
        border: 1px dashed rgba(127, 127, 127, 0.45);
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(127, 127, 127, 0.8);
        font-size: 14px;
    }
    .saved-image-create {
        min-height: 286px;
        font-size: 36px;
    }
</style>

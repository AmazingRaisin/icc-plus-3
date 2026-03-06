<Dialog
    bind:open
    escapeKeyAction={currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateBackgroundIsOn ?? false, (e) => data.privateBackgroundIsOn = e} onchange={() => {
                    if (data.privateBackgroundIsOn) {
                        let temp = JSON.parse(JSON.stringify(backgroundStyling));
                        Object.keys(backgroundStyling).forEach(key => {
                            if (app.styling.hasOwnProperty(key)) {
                                let val = app.styling[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        if (isChoice) {
                            temp.backgroundImage = '';
                            temp.rowBackgroundImage = '';
                        }
                        data.styling = {...(data.styling || {}), ...temp};
                        styling = data.styling!;
                    } else {
                        Object.keys(backgroundStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Background</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Background</span>
        {/if}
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
                <div class:disabled={isDisabled} class="container-fluid">
                    <div class="row">
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class:transparent={typeof data === 'undefined'}>
                                <VarField
                                    bind:value={() => styling.bgColorIsOn ?? false, (v) => styling.bgColorIsOn = v}
                                    bind:expression={() => owner.varExpressions?.bgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.bgColorIsOn = v; else delete owner.varExpressions.bgColorIsOn; }}
                                    type="checkbox"
                                    label="Color of the background"
                                />
                            </div>
                            <div class:disabled={typeof data !== 'undefined' && !styling.bgColorIsOn}>
                                <ColorVarField bind:value={() => styling.backgroundColor ?? '#000000', (e) => styling.backgroundColor = e} bind:expression={() => owner.varExpressions?.backgroundColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.backgroundColor = v; else delete owner.varExpressions.backgroundColor; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isBackgroundRepeat ?? false, (v) => { styling.isBackgroundRepeat = v; if (v) { styling.isBackgroundFitIn = false; } }}
                                bind:expression={() => owner.varExpressions?.isBackgroundRepeat ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isBackgroundRepeat = v; else delete owner.varExpressions.isBackgroundRepeat; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if styling.isBackgroundRepeat}
                                <VarField
                                    bind:value={() => styling.bgTileSize ?? 0, (v) => styling.bgTileSize = v}
                                    bind:expression={() => owner.varExpressions?.bgTileSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.bgTileSize = v; else delete owner.varExpressions.bgTileSize; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileShiftX ?? 0, (v) => styling.bgTileShiftX = v}
                                    bind:expression={() => owner.varExpressions?.bgTileShiftX ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.bgTileShiftX = v; else delete owner.varExpressions.bgTileShiftX; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileShiftY ?? 0, (v) => styling.bgTileShiftY = v}
                                    bind:expression={() => owner.varExpressions?.bgTileShiftY ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.bgTileShiftY = v; else delete owner.varExpressions.bgTileShiftY; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.bgTileScale ?? false, (v) => styling.bgTileScale = v}
                                    bind:expression={() => owner.varExpressions?.bgTileScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.bgTileScale = v; else delete owner.varExpressions.bgTileScale; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isBackgroundFitIn ?? false, (v) => { styling.isBackgroundFitIn = v; if (v) { styling.isBackgroundRepeat = false; styling.isBackgroundDynamicFollow = false; } }}
                                bind:expression={() => owner.varExpressions?.isBackgroundFitIn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isBackgroundFitIn = v; else delete owner.varExpressions.isBackgroundFitIn; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <VarField
                                bind:value={() => styling.isBackgroundDynamicFollow ?? false, (v) => { styling.isBackgroundDynamicFollow = v; if (v) { styling.isBackgroundFitIn = false; } }}
                                bind:expression={() => owner.varExpressions?.isBackgroundDynamicFollow ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isBackgroundDynamicFollow = v; else delete owner.varExpressions.isBackgroundDynamicFollow; }}
                                type="checkbox"
                                label="Dynamic image follow"
                            />
                            <div class="px-5">
                                {#if styling.backgroundImage}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'backgroundImage'}} class="btn--image-background">
                                        <img src={styling.backgroundImage} alt="Addon Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'backgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <NineSliceBackgroundFields {styling} {owner} prefix="bg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <VarField
                                bind:value={() => styling.rowBgColorIsOn ?? false, (v) => styling.rowBgColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.rowBgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgColorIsOn = v; else delete owner.varExpressions.rowBgColorIsOn; }}
                                type="checkbox"
                                label="Color of the row background"
                            />
                            <div class:disabled={!styling.rowBgColorIsOn}>
                                <ColorVarField bind:value={() => styling.rowBgColor ?? '#000000', (e) => styling.rowBgColor = e} bind:expression={() => owner.varExpressions?.rowBgColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgColor = v; else delete owner.varExpressions.rowBgColor; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isRowBackgroundRepeat ?? false, (v) => { styling.isRowBackgroundRepeat = v; if (v) styling.isRowBackgroundFitIn = false; }}
                                bind:expression={() => owner.varExpressions?.isRowBackgroundRepeat ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isRowBackgroundRepeat = v; else delete owner.varExpressions.isRowBackgroundRepeat; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if styling.isRowBackgroundRepeat}
                                <VarField
                                    bind:value={() => styling.rowBgTileSize ?? 0, (v) => styling.rowBgTileSize = v}
                                    bind:expression={() => owner.varExpressions?.rowBgTileSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgTileSize = v; else delete owner.varExpressions.rowBgTileSize; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileShiftX ?? 0, (v) => styling.rowBgTileShiftX = v}
                                    bind:expression={() => owner.varExpressions?.rowBgTileShiftX ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgTileShiftX = v; else delete owner.varExpressions.rowBgTileShiftX; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileShiftY ?? 0, (v) => styling.rowBgTileShiftY = v}
                                    bind:expression={() => owner.varExpressions?.rowBgTileShiftY ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgTileShiftY = v; else delete owner.varExpressions.rowBgTileShiftY; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.rowBgTileScale ?? false, (v) => styling.rowBgTileScale = v}
                                    bind:expression={() => owner.varExpressions?.rowBgTileScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowBgTileScale = v; else delete owner.varExpressions.rowBgTileScale; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isRowBackgroundFitIn ?? false, (v) => { styling.isRowBackgroundFitIn = v; if (v) styling.isRowBackgroundRepeat = false; }}
                                bind:expression={() => owner.varExpressions?.isRowBackgroundFitIn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isRowBackgroundFitIn = v; else delete owner.varExpressions.isRowBackgroundFitIn; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <div class="px-5">
                                {#if styling.rowBackgroundImage}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBackgroundImage'}} class="btn--image-background">
                                        <img src={styling.rowBackgroundImage} alt="Addon Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'rowBackgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <NineSliceBackgroundFields {styling} {owner} prefix="rowBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <VarField
                                bind:value={() => styling.objectBgColorIsOn ?? false, (v) => styling.objectBgColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.objectBgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgColorIsOn = v; else delete owner.varExpressions.objectBgColorIsOn; }}
                                type="checkbox"
                                label="Color of the choice background"
                            />
                            <div class:disabled={!styling.objectBgColorIsOn}>
                                <ColorVarField bind:value={() => styling.objectBgColor ?? '#000000', (e) => styling.objectBgColor = e} bind:expression={() => owner.varExpressions?.objectBgColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgColor = v; else delete owner.varExpressions.objectBgColor; }} />
                            </div>
                            <VarField
                                bind:value={() => styling.isObjectBackgroundRepeat ?? false, (v) => { styling.isObjectBackgroundRepeat = v; if (v) styling.isObjectBackgroundFitIn = false; }}
                                bind:expression={() => owner.varExpressions?.isObjectBackgroundRepeat ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isObjectBackgroundRepeat = v; else delete owner.varExpressions.isObjectBackgroundRepeat; }}
                                type="checkbox"
                                label="Does it repeat?"
                            />
                            {#if styling.isObjectBackgroundRepeat}
                                <VarField
                                    bind:value={() => styling.objectBgTileSize ?? 0, (v) => styling.objectBgTileSize = v}
                                    bind:expression={() => owner.varExpressions?.objectBgTileSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgTileSize = v; else delete owner.varExpressions.objectBgTileSize; }}
                                    type="number"
                                    label="Tile Size (px)"
                                    placeholder="0 = auto"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileShiftX ?? 0, (v) => styling.objectBgTileShiftX = v}
                                    bind:expression={() => owner.varExpressions?.objectBgTileShiftX ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgTileShiftX = v; else delete owner.varExpressions.objectBgTileShiftX; }}
                                    type="number"
                                    label="Tile Shift X (px)"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileShiftY ?? 0, (v) => styling.objectBgTileShiftY = v}
                                    bind:expression={() => owner.varExpressions?.objectBgTileShiftY ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgTileShiftY = v; else delete owner.varExpressions.objectBgTileShiftY; }}
                                    type="number"
                                    label="Tile Shift Y (px)"
                                />
                                <VarField
                                    bind:value={() => styling.objectBgTileScale ?? false, (v) => styling.objectBgTileScale = v}
                                    bind:expression={() => owner.varExpressions?.objectBgTileScale ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectBgTileScale = v; else delete owner.varExpressions.objectBgTileScale; }}
                                    type="checkbox"
                                    label="Scale tiles with viewport"
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.isObjectBackgroundFitIn ?? false, (v) => { styling.isObjectBackgroundFitIn = v; if (v) styling.isObjectBackgroundRepeat = false; }}
                                bind:expression={() => owner.varExpressions?.isObjectBackgroundFitIn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.isObjectBackgroundFitIn = v; else delete owner.varExpressions.isObjectBackgroundFitIn; }}
                                type="checkbox"
                                label="Does it fit in?"
                            />
                            <div class="px-5">
                                {#if styling.objectBackgroundImage}
                                    <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBackgroundImage'}} class="btn--image-background">
                                        <img src={styling.objectBackgroundImage} alt="Addon Background" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                    </button>
                                {/if}
                                <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'objectBackgroundImage'}} variant="raised">
                                    <Label>Change Image</Label>
                                </Button>
                            </div>
                            <NineSliceBackgroundFields {styling} {owner} prefix="objectBg" openImageUpload={(key) => { currentDialog = 'appImageUpload'; imgProp = key; }} />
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
    import NineSliceBackgroundFields from './NineSliceBackgroundFields.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, backgroundStyling } from '$lib/store/store.svelte';
    import type { Choice, Row, Styling, backgroundStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data, isChoice = false }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup, isChoice?: boolean } = $props();
    let owner: any = data ?? app;
    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let imgProp = $state('');
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || backgroundStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateBackgroundIsOn);
</script>

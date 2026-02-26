<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        <span class="title--text">Point Bar</span>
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
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="col-12 px-3">Style of text inside the point-bar</div>
                            <VarField
                                bind:value={() => styling.barTextPadding ?? 0, (v) => styling.barTextPadding = v}
                                bind:expression={() => app.varExpressions?.barTextPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextPadding = v; else delete app.varExpressions.barTextPadding; }}
                                type="number"
                                label="Bar Text Padding"
                                placeholder="Bar Text Padding"
                            />
                            <VarField
                                bind:value={() => styling.barTextMargin ?? 0, (v) => styling.barTextMargin = v}
                                bind:expression={() => app.varExpressions?.barTextMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextMargin = v; else delete app.varExpressions.barTextMargin; }}
                                type="number"
                                label="Bar Text Margin"
                                placeholder="Bar Text Margin"
                            />
                            <VarField
                                bind:value={() => styling.customBarTextFont ?? false, (v) => styling.customBarTextFont = v}
                                bind:expression={() => app.varExpressions?.customBarTextFont ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.customBarTextFont = v; else delete app.varExpressions.customBarTextFont; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if styling.customBarTextFont}
                                <Textfield class="mb-4" bind:value={() => styling.barTextFont ?? '', (e) => styling.barTextFont = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.barTextFont}
                                    bind:expression={() => app.varExpressions?.barTextFont ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextFont = v; else delete app.varExpressions.barTextFont; }}
                                    type="select"
                                    label="Bar Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <div class="col-12 px-3">Style of text inside the point-bar</div>
                            <VarField
                                bind:value={() => styling.barPadding ?? 0, (v) => styling.barPadding = v}
                                bind:expression={() => app.varExpressions?.barPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPadding = v; else delete app.varExpressions.barPadding; }}
                                type="number"
                                label="Bar Padding"
                                placeholder="Bar Padding"
                            />
                            <VarField
                                bind:value={() => styling.barMargin ?? 0, (v) => styling.barMargin = v}
                                bind:expression={() => app.varExpressions?.barMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barMargin = v; else delete app.varExpressions.barMargin; }}
                                type="number"
                                label="Bar Margin"
                                placeholder="Bar Margin"
                            />
                            <VarField
                                bind:value={() => styling.barTextSize ?? 0, (v) => styling.barTextSize = v}
                                bind:expression={() => app.varExpressions?.barTextSize ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextSize = v; else delete app.varExpressions.barTextSize; }}
                                type="number"
                                label="Bar Text Size"
                                placeholder="Bar Text Size"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Bar Text Color</div>
                            <ColorVarField bind:value={() => styling.barTextColor ?? '#000000', (e) => styling.barTextColor = e} bind:expression={() => app.varExpressions?.barTextColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barTextColor = v; else delete app.varExpressions.barTextColor; }} />
                            <div class="col-12 px-3">Bar Points Color Positive</div>
                            <ColorVarField bind:value={() => styling.barPointPos ?? '#000000', (e) => styling.barPointPos = e} bind:expression={() => app.varExpressions?.barPointPos ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointPos = v; else delete app.varExpressions.barPointPos; }} />
                            <div class="col-12 px-3">Bar Points Color Negative</div>
                            <ColorVarField bind:value={() => styling.barPointNeg ?? '#000000', (e) => styling.barPointNeg = e} bind:expression={() => app.varExpressions?.barPointNeg ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointNeg = v; else delete app.varExpressions.barPointNeg; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Bar Background Color</div>
                            <ColorVarField bind:value={() => styling.barBackgroundColor ?? '#000000', (e) => styling.barBackgroundColor = e} bind:expression={() => app.varExpressions?.barBackgroundColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBackgroundColor = v; else delete app.varExpressions.barBackgroundColor; }} />
                            <div class="col-12 px-3">Bar Icon Color</div>
                            <ColorVarField bind:value={() => styling.barIconColor ?? '#000000', (e) => styling.barIconColor = e} bind:expression={() => app.varExpressions?.barIconColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barIconColor = v; else delete app.varExpressions.barIconColor; }} />
                        </div>
                    </div>
                    <div class="row mt-3">
                        <div class="col-12 px-3"><strong>Enhanced Point Bar Styling</strong></div>
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="mb-4">
                                <div class="col-12 px-3">Bar Background Image</div>
                                {#if styling.barBackgroundImage}
                                    <img src={styling.barBackgroundImage} alt="" style="max-height: 60px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                {/if}
                                <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barBackgroundImage'; }} variant="raised">
                                    <Label>{styling.barBackgroundImage ? 'Change' : 'Select'} Background Image</Label>
                                </Button>
                                {#if styling.barBackgroundImage}
                                    <Button onclickcapture={() => styling.barBackgroundImage = ''} variant="outlined" class="ml-2">
                                        <Label>Remove</Label>
                                    </Button>
                                    <VarField
                                        bind:value={() => styling.isBarBgRepeat ?? false, (v) => { styling.isBarBgRepeat = v; if (v) styling.isBarBgFitIn = false; }}
                                        bind:expression={() => app.varExpressions?.isBarBgRepeat ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.isBarBgRepeat = v; else delete app.varExpressions.isBarBgRepeat; }}
                                        type="checkbox"
                                        label="Does it repeat?"
                                    />
                                    {#if styling.isBarBgRepeat}
                                        <VarField
                                            bind:value={() => styling.barBgTileSize ?? 0, (v) => styling.barBgTileSize = v}
                                            bind:expression={() => app.varExpressions?.barBgTileSize ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileSize = v; else delete app.varExpressions.barBgTileSize; }}
                                            type="number"
                                            label="Tile Size (px)"
                                            placeholder="0 = auto"
                                        />
                                        <VarField
                                            bind:value={() => styling.barBgTileShiftX ?? 0, (v) => styling.barBgTileShiftX = v}
                                            bind:expression={() => app.varExpressions?.barBgTileShiftX ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileShiftX = v; else delete app.varExpressions.barBgTileShiftX; }}
                                            type="number"
                                            label="Tile Shift X (px)"
                                        />
                                        <VarField
                                            bind:value={() => styling.barBgTileShiftY ?? 0, (v) => styling.barBgTileShiftY = v}
                                            bind:expression={() => app.varExpressions?.barBgTileShiftY ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileShiftY = v; else delete app.varExpressions.barBgTileShiftY; }}
                                            type="number"
                                            label="Tile Shift Y (px)"
                                        />
                                        <VarField
                                            bind:value={() => styling.barBgTileScale ?? false, (v) => styling.barBgTileScale = v}
                                            bind:expression={() => app.varExpressions?.barBgTileScale ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barBgTileScale = v; else delete app.varExpressions.barBgTileScale; }}
                                            type="checkbox"
                                            label="Scale tiles with viewport"
                                        />
                                    {/if}
                                    <VarField
                                        bind:value={() => styling.isBarBgFitIn ?? false, (v) => { styling.isBarBgFitIn = v; if (v) styling.isBarBgRepeat = false; }}
                                        bind:expression={() => app.varExpressions?.isBarBgFitIn ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.isBarBgFitIn = v; else delete app.varExpressions.isBarBgFitIn; }}
                                        type="checkbox"
                                        label="Does it fit in?"
                                    />
                                {/if}
                                <NineSliceBackgroundFields {styling} owner={app} prefix="barBg" openImageUpload={(key) => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = key; }} />
                            </div>
                            <div class="mb-4">
                                <div class="col-12 px-3">Point Icon Image</div>
                                {#if styling.barPointIconImage}
                                    <img src={styling.barPointIconImage} alt="" style="max-height: 40px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                {/if}
                                <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barPointIconImage'; }} variant="raised">
                                    <Label>{styling.barPointIconImage ? 'Change' : 'Select'} Icon Image</Label>
                                </Button>
                                {#if styling.barPointIconImage}
                                    <Button onclickcapture={() => styling.barPointIconImage = ''} variant="outlined" class="ml-2">
                                        <Label>Remove</Label>
                                    </Button>
                                {/if}
                            </div>
                            <VarField
                                bind:value={styling.barPointIconPosition}
                                bind:expression={() => app.varExpressions?.barPointIconPosition ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconPosition = v; else delete app.varExpressions.barPointIconPosition; }}
                                type="select"
                                label="Icon Position"
                                options={[{ value: 'before', label: 'Before Text' }, { value: 'after', label: 'After Text' }]}
                            />
                            <VarField
                                bind:value={() => styling.barPointIconWidth ?? 16, (v) => styling.barPointIconWidth = v}
                                bind:expression={() => app.varExpressions?.barPointIconWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconWidth = v; else delete app.varExpressions.barPointIconWidth; }}
                                type="number"
                                label="Icon Width"
                                placeholder="Point Icon Width"
                            />
                            <VarField
                                bind:value={() => styling.barPointIconHeight ?? 16, (v) => styling.barPointIconHeight = v}
                                bind:expression={() => app.varExpressions?.barPointIconHeight ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointIconHeight = v; else delete app.varExpressions.barPointIconHeight; }}
                                type="number"
                                label="Icon Height"
                                placeholder="Point Icon Height"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Point Container Background</div>
                            <ColorVarField bind:value={() => styling.barPointContainerBgColor ?? '#00000000', (e) => styling.barPointContainerBgColor = e} bind:expression={() => app.varExpressions?.barPointContainerBgColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBgColor = v; else delete app.varExpressions.barPointContainerBgColor; }} />
                            <div class="col-12 px-3">Point Container Border Color</div>
                            <ColorVarField bind:value={() => styling.barPointContainerBorderColor ?? '#00000000', (e) => styling.barPointContainerBorderColor = e} bind:expression={() => app.varExpressions?.barPointContainerBorderColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderColor = v; else delete app.varExpressions.barPointContainerBorderColor; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.barPointContainerBorderWidth ?? 0, (v) => styling.barPointContainerBorderWidth = v}
                                bind:expression={() => app.varExpressions?.barPointContainerBorderWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderWidth = v; else delete app.varExpressions.barPointContainerBorderWidth; }}
                                type="number"
                                label="Container Border Width"
                                placeholder="Container Border Width"
                            />
                            <VarField
                                bind:value={() => styling.barPointContainerPadding ?? 0, (v) => styling.barPointContainerPadding = v}
                                bind:expression={() => app.varExpressions?.barPointContainerPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerPadding = v; else delete app.varExpressions.barPointContainerPadding; }}
                                type="number"
                                label="Container Padding"
                                placeholder="Container Padding"
                            />
                            <VarField
                                bind:value={() => styling.barPointContainerBorderRadius ?? 0, (v) => styling.barPointContainerBorderRadius = v}
                                bind:expression={() => app.varExpressions?.barPointContainerBorderRadius ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barPointContainerBorderRadius = v; else delete app.varExpressions.barPointContainerBorderRadius; }}
                                type="number"
                                label="Container Border Radius"
                                placeholder="Container Border Radius"
                            />
                        </div>
                    </div>
                    <div class="row mt-3">
                        <div class="col-12 px-3"><strong>Point Item Box</strong></div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Item Background Color</div>
                            <ColorVarField bind:value={() => styling.barItemBgColor ?? '#00000000', (e) => styling.barItemBgColor = e} bind:expression={() => app.varExpressions?.barItemBgColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBgColor = v; else delete app.varExpressions.barItemBgColor; }} />
                            <div class="col-12 px-3">Item Border Color</div>
                            <ColorVarField bind:value={() => styling.barItemBorderColor ?? '#00000000', (e) => styling.barItemBorderColor = e} bind:expression={() => app.varExpressions?.barItemBorderColor ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderColor = v; else delete app.varExpressions.barItemBorderColor; }} />
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="mb-4">
                                <div class="col-12 px-3">Item Background Image</div>
                                {#if styling.barItemBgImage}
                                    <img src={styling.barItemBgImage} alt="" style="max-height: 60px; max-width: 100%; display: block; margin-bottom: 4px;" />
                                {/if}
                                <Button onclickcapture={() => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = 'barItemBgImage'; }} variant="raised">
                                    <Label>{styling.barItemBgImage ? 'Change' : 'Select'} Item Bg Image</Label>
                                </Button>
                                {#if styling.barItemBgImage}
                                    <Button onclickcapture={() => styling.barItemBgImage = ''} variant="outlined" class="ml-2">
                                        <Label>Remove</Label>
                                    </Button>
                                {/if}
                                <NineSliceBackgroundFields {styling} owner={app} prefix="barItemBg" openImageUpload={(key) => { imgDialog.currentDialog = 'appImageUpload'; imgDialog.data = styling; imgDialog.imgProp = key; }} />
                            </div>
                            <VarField
                                bind:value={styling.barItemBorderStyle}
                                bind:expression={() => app.varExpressions?.barItemBorderStyle ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderStyle = v; else delete app.varExpressions.barItemBorderStyle; }}
                                type="select"
                                label="Border Style"
                                options={borderStyles.map(s => ({ value: s, label: s }))}
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.barItemBorderWidth ?? 0, (v) => styling.barItemBorderWidth = v}
                                bind:expression={() => app.varExpressions?.barItemBorderWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderWidth = v; else delete app.varExpressions.barItemBorderWidth; }}
                                type="number"
                                label="Item Border Width"
                                placeholder="Item Border Width"
                            />
                            <VarField
                                bind:value={() => styling.barItemBorderRadius ?? 0, (v) => styling.barItemBorderRadius = v}
                                bind:expression={() => app.varExpressions?.barItemBorderRadius ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemBorderRadius = v; else delete app.varExpressions.barItemBorderRadius; }}
                                type="number"
                                label="Item Border Radius"
                                placeholder="Item Border Radius"
                            />
                            <VarField
                                bind:value={() => styling.barItemPadding ?? 0, (v) => styling.barItemPadding = v}
                                bind:expression={() => app.varExpressions?.barItemPadding ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemPadding = v; else delete app.varExpressions.barItemPadding; }}
                                type="number"
                                label="Item Padding"
                                placeholder="Item Padding"
                            />
                            <VarField
                                bind:value={() => styling.barItemMargin ?? 0, (v) => styling.barItemMargin = v}
                                bind:expression={() => app.varExpressions?.barItemMargin ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemMargin = v; else delete app.varExpressions.barItemMargin; }}
                                type="number"
                                label="Item Margin"
                                placeholder="Item Margin"
                            />
                            <VarField
                                bind:value={() => styling.barItemMinWidth ?? 0, (v) => styling.barItemMinWidth = v}
                                bind:expression={() => app.varExpressions?.barItemMinWidth ?? '', (v) => { if (!app.varExpressions) app.varExpressions = {}; if (v) app.varExpressions.barItemMinWidth = v; else delete app.varExpressions.barItemMinWidth; }}
                                type="number"
                                label="Item Min Width"
                                placeholder="Item Min Width"
                            />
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
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import NineSliceBackgroundFields from './NineSliceBackgroundFields.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { app, textFonts, pointBarStyling, imgDialog } from '$lib/store/store.svelte';
    import type { Choice, Row, Styling, pointBarStyling as StyleType } from '$lib/store/types';

    let { open, onclose }: { open: boolean; onclose: () => void; } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let styling = $state<Styling>(app.styling);
</script>

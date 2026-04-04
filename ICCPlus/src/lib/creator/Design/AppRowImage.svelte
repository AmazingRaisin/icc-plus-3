<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateRowImageIsOn ?? false, (e) => data.privateRowImageIsOn = e} onchange={() => {
                    if (data.privateRowImageIsOn) {
                        let temp = JSON.parse(JSON.stringify(rowImageStyling));
                        Object.keys(rowImageStyling).forEach(key => {
                            if (app.styling.hasOwnProperty(key)) {
                                let val = app.styling[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!data.styling!.varExpressions) data.styling!.varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (app.styling.varExpressions && Object.prototype.hasOwnProperty.call(app.styling.varExpressions, key)) {
                                data.styling!.varExpressions![key] = app.styling.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call(data.styling!.varExpressions!, key)) {
                                delete data.styling!.varExpressions![key];
                            }
                        });
                        data.styling!.varExpressions = { ...data.styling!.varExpressions };
                        styling = data.styling!;
                    } else {
                        Object.keys(rowImageStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Row Image Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Row Image Design</span>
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
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="col-12 px-3">Style and Width of the border</div>
                            <VarField
                                bind:value={styling.rowImgBorderStyle}
                                bind:expression={() => styling.varExpressions?.rowImgBorderStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderStyle = v; else delete styling.varExpressions.rowImgBorderStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                type="select"
                                label="Row Image Border Style"
                                        options={borderStyles.map(s => ({ value: s, label: s }))}
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderWidth ?? 0, (v) => styling.rowImgBorderWidth = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderWidth = v; else delete styling.varExpressions.rowImgBorderWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Row Image Border Width"
                                    placeholder="Thickness of the border"
                            />
                            <div class="col-12 px-3">Size and Margin of the row image</div>
                            <VarField
                                bind:value={() => styling.rowImageWidth ?? 0, (v) => styling.rowImageWidth = v}
                                bind:expression={() => styling.varExpressions?.rowImageWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImageWidth = v; else delete styling.varExpressions.rowImageWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Row Image Width"
                                    placeholder="Width of the image inside of the row"
                            />
                            <VarField
                                bind:value={() => styling.rowImageMarginTop ?? 0, (v) => styling.rowImageMarginTop = v}
                                bind:expression={() => styling.varExpressions?.rowImageMarginTop ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImageMarginTop = v; else delete styling.varExpressions.rowImageMarginTop; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Row Image Margin Top"
                                    placeholder="Space Between Top of row and Image"
                            />
                            <VarField
                                bind:value={() => styling.rowImageMarginBottom ?? 0, (v) => styling.rowImageMarginBottom = v}
                                bind:expression={() => styling.varExpressions?.rowImageMarginBottom ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImageMarginBottom = v; else delete styling.varExpressions.rowImageMarginBottom; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Row Image Margin Bottom"
                                    placeholder="Space Between Title and Image"
                            />
                            <div class="col-12 px-3">Works only with side templates (Image Left/Right + center/bottom variants)</div>
                            <VarField
                                bind:value={() => styling.rowImageBoxWidth ?? 0, (v) => styling.rowImageBoxWidth = Math.max(0, Math.min(100, v))}
                                bind:expression={() => styling.varExpressions?.rowImageBoxWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImageBoxWidth = v; else delete styling.varExpressions.rowImageBoxWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Row Image Box Width"
                                    placeholder="Width of the image box inside of row"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="col-12 px-3">Rounded corners on the image</div>
                            <VarField
                                bind:value={() => styling.rowImgBorderRadiusTopLeft ?? 0, (v) => styling.rowImgBorderRadiusTopLeft = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderRadiusTopLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderRadiusTopLeft = v; else delete styling.varExpressions.rowImgBorderRadiusTopLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderRadiusTopRight ?? 0, (v) => styling.rowImgBorderRadiusTopRight = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderRadiusTopRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderRadiusTopRight = v; else delete styling.varExpressions.rowImgBorderRadiusTopRight; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderRadiusBottomRight ?? 0, (v) => styling.rowImgBorderRadiusBottomRight = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderRadiusBottomRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderRadiusBottomRight = v; else delete styling.varExpressions.rowImgBorderRadiusBottomRight; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderRadiusBottomLeft ?? 0, (v) => styling.rowImgBorderRadiusBottomLeft = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderRadiusBottomLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderRadiusBottomLeft = v; else delete styling.varExpressions.rowImgBorderRadiusBottomLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderRadiusIsPixels ?? false, (v) => styling.rowImgBorderRadiusIsPixels = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderRadiusIsPixels ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderRadiusIsPixels = v; else delete styling.varExpressions.rowImgBorderRadiusIsPixels; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Border-Radius Percent or Pixels?"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBorderIsOn ?? false, (v) => styling.rowImgBorderIsOn = v}
                                bind:expression={() => styling.varExpressions?.rowImgBorderIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderIsOn = v; else delete styling.varExpressions.rowImgBorderIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Enable Border"
                            />
                            <VarField
                                bind:value={() => styling.rowImgOverflowIsOn ?? false, (v) => styling.rowImgOverflowIsOn = v}
                                bind:expression={() => styling.varExpressions?.rowImgOverflowIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgOverflowIsOn = v; else delete styling.varExpressions.rowImgOverflowIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Cut off overflow images"
                            />
                            <VarField
                                bind:value={() => styling.rowImgBypassFiltersIsOn ?? false, (v) => styling.rowImgBypassFiltersIsOn = v}
                                bind:expression={() => styling.varExpressions?.rowImgBypassFiltersIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBypassFiltersIsOn = v; else delete styling.varExpressions.rowImgBypassFiltersIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Bypass Filters"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <div class="col-12 px-3">Border Color</div>
                            <div class:disabled={!showExprSubOptions('rowImgBorderIsOn')}>
                                <ColorVarField bind:value={() => styling.rowImgBorderColor ?? '#000000', (e) => styling.rowImgBorderColor = e} bind:expression={() => styling.varExpressions?.rowImgBorderColor ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgBorderColor = v; else delete styling.varExpressions.rowImgBorderColor; styling.varExpressions = {...styling.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="row pt-4">
                            <div class="col-12">
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.rowImgObjectFillIsOn ?? false, (e) => styling.rowImgObjectFillIsOn = e} onchange={() => {
                                        if (styling.rowImgObjectFillIsOn) {
                                            styling.rowImgObjectFillStyle = 'none';
                                        } else {
                                            styling.rowImgObjectFillStyle = '';
                                            styling.rowImgObjectFillHeight = 0;
                                        }
                                    }} />
                                    {#snippet label()}
                                        Enable object-fit
                                    {/snippet}
                                </FormField>
                                <div class="col-12 px-3">How the images fit inside of the row.</div>
                                <div class="col-12{showExprSubOptions('rowImgObjectFillIsOn') ? '' : ' disabled'}">
                                    <VarField
                                        bind:value={styling.rowImgObjectFillStyle}
                                        bind:expression={() => styling.varExpressions?.rowImgObjectFillStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgObjectFillStyle = v; else delete styling.varExpressions.rowImgObjectFillStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                        type="select"
                                        label="Object Fill Style"
                                        options={fitStyles.map(i => ({ value: i.value, label: i.text }))}
                                    />
                                    <div class="col-12 px-3">If you don’t want to set the image height, just leave it as 0.</div>
                                    <VarField
                                        bind:value={() => styling.rowImgObjectFillHeight ?? 0, (v) => styling.rowImgObjectFillHeight = v}
                                        bind:expression={() => styling.varExpressions?.rowImgObjectFillHeight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.rowImgObjectFillHeight = v; else delete styling.varExpressions.rowImgObjectFillHeight; styling.varExpressions = {...styling.varExpressions}; }}
                                        type="number"
                                        label="Image Height"
                                    placeholder="Image Height"
                                    />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <VignetteFields {styling} expressionOwner={styling} prefix="rowImg" label="Row Image" />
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
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import VignetteFields from './VignetteFields.svelte';
    import { app, rowImageStyling } from '$lib/store/store.svelte';
    import type { Row, Styling, rowImageStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | RowDesignGroup | ObjectDesignGroup } = $props();
    const borderStyles = ['solid', 'dotted', 'dashed', 'double', 'groove', 'ridge', 'inset', 'outset', 'hidden'];
    const fitStyles = [{
        value: "fill",
        text: "Fill: The replaced content is sized to fill the element's content box. If necessary, the object will be stretched or squished to fit"
    }, {
        value: "contain",
        text: "Contain: The replaced content is scaled to maintain its aspect ratio while fitting within the element's content box"
    }, {
        value: "cover",
        text: "Cover: The replaced content is sized to maintain its aspect ratio while filling the element's entire content box. The object will be clipped to fit"
    }, {
        value: "scale-down",
        text: "Scale-down: The content is sized as if none or contain were specified (would result in a smaller concrete object size)"
    }, {
        value: "none",
        text: "None: The replaced content is not resized"
    }];
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || rowImageStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.rowImgBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateRowImageIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!styling?.varExpressions && Object.prototype.hasOwnProperty.call(styling.varExpressions, field));
    }
</script>

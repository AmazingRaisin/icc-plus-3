<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateObjectImageIsOn?? false, (e) => data.privateObjectImageIsOn = e} onchange={() => {
                    if (data.privateObjectImageIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateObjectImageIsOn');
                        const inheritedStyleExprOwner = getInheritedStyleExpressionOwner(data, 'privateObjectImageIsOn');
                        let temp = JSON.parse(JSON.stringify(objectImageStyling));
                        Object.keys(objectImageStyling).forEach(key => {
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                let val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!data.styling!.varExpressions) data.styling!.varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (inheritedStyleExprOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedStyleExprOwner.varExpressions, key)) {
                                data.styling!.varExpressions![key] = inheritedStyleExprOwner.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call(data.styling!.varExpressions!, key)) {
                                delete data.styling!.varExpressions![key];
                            }
                        });
                        data.styling!.varExpressions = { ...data.styling!.varExpressions };
                        styling = data.styling!;
                    } else {
                        Object.keys(objectImageStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }}/>
                {#snippet label()}
                    <span class="title--text">Choice Image Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Choice Image Design</span>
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
                                bind:value={styling.objectImgBorderStyle}
                                bind:expression={() => styling.varExpressions?.objectImgBorderStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderStyle = v; else delete styling.varExpressions.objectImgBorderStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                type="select"
                                label="Choice Image Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                            />
                            <VarField
                                bind:value={() => styling.objectImgBorderWidth ?? 0, (v) => styling.objectImgBorderWidth = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderWidth = v; else delete styling.varExpressions.objectImgBorderWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Choice Image Border Width"
                                    placeholder="Thickness of the border"
                            />
                            <div class="col-12 px-3">Size and Margin of the choice image</div>
                            <VarField
                                bind:value={() => styling.objectImageWidth ?? 0, (v) => styling.objectImageWidth = v}
                                bind:expression={() => styling.varExpressions?.objectImageWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImageWidth = v; else delete styling.varExpressions.objectImageWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Choice Image Width"
                                    placeholder="Width of the image inside of the row"
                            />
                            <VarField
                                bind:value={() => styling.objectImageMarginTop ?? 0, (v) => styling.objectImageMarginTop = v}
                                bind:expression={() => styling.varExpressions?.objectImageMarginTop ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImageMarginTop = v; else delete styling.varExpressions.objectImageMarginTop; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Choice Image Margin Top"
                                    placeholder="Space Between Top of row and Image"
                            />
                            <VarField
                                bind:value={() => styling.objectImageMarginBottom ?? 0, (v) => styling.objectImageMarginBottom = v}
                                bind:expression={() => styling.varExpressions?.objectImageMarginBottom ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImageMarginBottom = v; else delete styling.varExpressions.objectImageMarginBottom; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Choice Image Margin Bottom"
                                    placeholder="Space Between Title and Image"
                            />
                            <div class="col-12 px-3">Works only with side templates (Image Left/Right + center/bottom variants)</div>
                            <VarField
                                bind:value={() => styling.objectImageBoxWidth ?? 0, (v) => styling.objectImageBoxWidth = Math.max(0, Math.min(100, v))}
                                bind:expression={() => styling.varExpressions?.objectImageBoxWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImageBoxWidth = v; else delete styling.varExpressions.objectImageBoxWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Choice Image Box Width"
                                    placeholder="Width of the image box inside of row"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2">
                            <div class="col-12 px-3">Rounded corners on the image</div>
                            <VarField
                                bind:value={() => styling.objectImgBorderRadiusTopLeft ?? 0, (v) => styling.objectImgBorderRadiusTopLeft = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderRadiusTopLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderRadiusTopLeft = v; else delete styling.varExpressions.objectImgBorderRadiusTopLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                            />
                            <VarField
                                bind:value={() => styling.objectImgBorderRadiusTopRight ?? 0, (v) => styling.objectImgBorderRadiusTopRight = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderRadiusTopRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderRadiusTopRight = v; else delete styling.varExpressions.objectImgBorderRadiusTopRight; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                            />
                            <VarField
                                bind:value={() => styling.objectImgBorderRadiusBottomRight ?? 0, (v) => styling.objectImgBorderRadiusBottomRight = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderRadiusBottomRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderRadiusBottomRight = v; else delete styling.varExpressions.objectImgBorderRadiusBottomRight; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                            />
                            <VarField
                                bind:value={() => styling.objectImgBorderRadiusBottomLeft ?? 0, (v) => styling.objectImgBorderRadiusBottomLeft = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderRadiusBottomLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderRadiusBottomLeft = v; else delete styling.varExpressions.objectImgBorderRadiusBottomLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                type="number"
                                label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                            />
                            <VarField
                                bind:value={() => styling.objectImgBorderRadiusIsPixels ?? false, (v) => styling.objectImgBorderRadiusIsPixels = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderRadiusIsPixels ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderRadiusIsPixels = v; else delete styling.varExpressions.objectImgBorderRadiusIsPixels; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Border-Radius Percent or Pixels?"
                            />
                            <VarField
                                bind:value={() => styling.objectImgOverflowIsOn ?? false, (v) => styling.objectImgOverflowIsOn = v}
                                bind:expression={() => styling.varExpressions?.objectImgOverflowIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgOverflowIsOn = v; else delete styling.varExpressions.objectImgOverflowIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Cut off overflow images"
                            />
                            <VarField
                                bind:value={() => styling.objectImgBypassFiltersIsOn ?? false, (v) => styling.objectImgBypassFiltersIsOn = v}
                                bind:expression={() => styling.varExpressions?.objectImgBypassFiltersIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBypassFiltersIsOn = v; else delete styling.varExpressions.objectImgBypassFiltersIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Bypass Filters"
                            />
                        </div>
                        <div class="col-lg-4 col-12 gy-2 text-center">
                            <VarField
                                bind:value={() => styling.objectImgBorderIsOn ?? false, (v) => styling.objectImgBorderIsOn = v}
                                bind:expression={() => styling.varExpressions?.objectImgBorderIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderIsOn = v; else delete styling.varExpressions.objectImgBorderIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Enable Border"
                            />
                            <div class="col-12 px-3">Border Color</div>
                            <div class:disabled={!showExprSubOptions('objectImgBorderIsOn')}>
                                <ColorVarField bind:value={() => styling.objectImgBorderColor ?? '#000000', (e) => styling.objectImgBorderColor = e} bind:expression={() => styling.varExpressions?.objectImgBorderColor ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgBorderColor = v; else delete styling.varExpressions.objectImgBorderColor; styling.varExpressions = {...styling.varExpressions}; }} />
                            </div>
                        </div>
                    </div>
                    <div class="row pt-4">
                        <div class="col-12">
                            <FormField class="w-100">
                                <Checkbox bind:checked={() => styling.objectImgObjectFillIsOn ?? false, (e) => styling.objectImgObjectFillIsOn = e} onchange={() => {
                                    if (styling.objectImgObjectFillIsOn) {
                                        styling.objectImgObjectFillStyle = 'none';
                                    } else {
                                        styling.objectImgObjectFillStyle = '';
                                        styling.objectImgObjectFillHeight = 0;
                                    }
                                }} />
                                {#snippet label()}
                                    Enable object-fit
                                {/snippet}
                            </FormField>
                            <div class="col-12 px-3">How the images fit inside of the choice.</div>
                            <div class="col-12 px-3">A textfield where you can decide the Size of the container will appear in Row Settings when the switch is on.</div>
                            <div class="col-12{showExprSubOptions('objectImgObjectFillIsOn') ? '' : ' disabled'}">
                                <VarField
                                    bind:value={styling.objectImgObjectFillStyle}
                                    bind:expression={() => styling.varExpressions?.objectImgObjectFillStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgObjectFillStyle = v; else delete styling.varExpressions.objectImgObjectFillStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="select"
                                    label="Object Fill Style"
                                    options={fitStyles.map(i => ({ value: i.value, label: i.text }))}
                                />
                                <div class="col-12 px-3">If you don’t want to set the image height, just leave it as 0.</div>
                                <VarField
                                    bind:value={() => styling.objectImgObjectFillHeight ?? 0, (v) => styling.objectImgObjectFillHeight = v}
                                    bind:expression={() => styling.varExpressions?.objectImgObjectFillHeight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.objectImgObjectFillHeight = v; else delete styling.varExpressions.objectImgObjectFillHeight; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Image Height"
                                    placeholder="Image Height"
                                />
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <VignetteFields {styling} expressionOwner={styling} prefix="objectImg" label="Choice Image" />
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
    import { app, objectImageStyling } from '$lib/store/store.svelte';
    import { getInheritedStyleExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, objectImageStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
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
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || objectImageStyling : app.styling);
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.objectImgBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateObjectImageIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!styling?.varExpressions && Object.prototype.hasOwnProperty.call(styling.varExpressions, field));
    }
</script>

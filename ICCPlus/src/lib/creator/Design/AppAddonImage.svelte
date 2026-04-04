<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateAddonImageIsOn ?? false, (e) => data.privateAddonImageIsOn = e} onchange={() => {
                    if (data.privateAddonImageIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateAddonImageIsOn');
                        const inheritedStyleExprOwner = getInheritedStyleExpressionOwner(data, 'privateAddonImageIsOn');
                        let temp = JSON.parse(JSON.stringify(addonImageStyling));
                        Object.keys(addonImageStyling).forEach(key => {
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
                        data.styling!.useAddonImage = true;
                        styling = data.styling!;
                    } else {
                        Object.keys(addonImageStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }}/>
                {#snippet label()}
                    <span class="title--text">Addon Image Design</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Addon Image Design</span>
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
                <div class="container-fluid">
                    {#if typeof data === 'undefined'}
                        <div class="col-12 pb-3">
                            <VarField
                                bind:value={() => styling.useAddonImage ?? false, (v) => styling.useAddonImage = v}
                                bind:expression={() => styling.varExpressions?.useAddonImage ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.useAddonImage = v; else delete styling.varExpressions.useAddonImage; styling.varExpressions = {...styling.varExpressions}; }}
                                type="checkbox"
                                label="Use a Seperate Design?"
                            />
                        </div>
                    {/if}
                    <div class:disabled={isDisabled}>
                        <div class="row">
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Style and Width of the border</div>
                                <VarField
                                    bind:value={styling.addonImgBorderStyle}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderStyle = v; else delete styling.varExpressions.addonImgBorderStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="select"
                                    label="Addon Image Border Style"
                                    options={borderStyles.map(s => ({ value: s, label: s }))}
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderWidth ?? 0, (v) => styling.addonImgBorderWidth = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderWidth = v; else delete styling.varExpressions.addonImgBorderWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Addon Image Border Width"
                                    placeholder="Thickness of the border"
                                />
                                <div class="col-12 px-3">Size and Margin of the addon image</div>
                                <VarField
                                    bind:value={() => styling.addonImageWidth ?? 0, (v) => styling.addonImageWidth = v}
                                    bind:expression={() => styling.varExpressions?.addonImageWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImageWidth = v; else delete styling.varExpressions.addonImageWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Addon Image Width"
                                    placeholder="Width of the image inside of the row"
                                />
                                <VarField
                                    bind:value={() => styling.addonImageMarginTop ?? 0, (v) => styling.addonImageMarginTop = v}
                                    bind:expression={() => styling.varExpressions?.addonImageMarginTop ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImageMarginTop = v; else delete styling.varExpressions.addonImageMarginTop; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Addon Image Margin Top"
                                    placeholder="Space Between Top of row and Image"
                                />
                                <VarField
                                    bind:value={() => styling.addonImageMarginBottom ?? 0, (v) => styling.addonImageMarginBottom = v}
                                    bind:expression={() => styling.varExpressions?.addonImageMarginBottom ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImageMarginBottom = v; else delete styling.varExpressions.addonImageMarginBottom; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Addon Image Margin Bottom"
                                    placeholder="Space Between Title and Image"
                                />
                                <div class="col-12 px-3">Works only with side templates (Image Left/Right + center/bottom variants)</div>
                                <VarField
                                    bind:value={() => styling.addonImageBoxWidth ?? 0, (v) => styling.addonImageBoxWidth = Math.max(0, Math.min(100, v))}
                                    bind:expression={() => styling.varExpressions?.addonImageBoxWidth ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImageBoxWidth = v; else delete styling.varExpressions.addonImageBoxWidth; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Addon Image Box Width"
                                    placeholder="Width of the image box inside of row"
                                />
                            </div>
                            <div class="col-lg-4 col-12 gy-2">
                                <div class="col-12 px-3">Rounded corners on the image</div>
                                <VarField
                                    bind:value={() => styling.addonImgBorderRadiusTopLeft ?? 0, (v) => styling.addonImgBorderRadiusTopLeft = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderRadiusTopLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderRadiusTopLeft = v; else delete styling.varExpressions.addonImgBorderRadiusTopLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Left"
                                    placeholder="Border-radius Top Left"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderRadiusTopRight ?? 0, (v) => styling.addonImgBorderRadiusTopRight = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderRadiusTopRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderRadiusTopRight = v; else delete styling.varExpressions.addonImgBorderRadiusTopRight; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Top Right"
                                    placeholder="Border-radius Top Right"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderRadiusBottomRight ?? 0, (v) => styling.addonImgBorderRadiusBottomRight = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderRadiusBottomRight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderRadiusBottomRight = v; else delete styling.varExpressions.addonImgBorderRadiusBottomRight; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Right"
                                    placeholder="Border-radius Bottom Right"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderRadiusBottomLeft ?? 0, (v) => styling.addonImgBorderRadiusBottomLeft = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderRadiusBottomLeft ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderRadiusBottomLeft = v; else delete styling.varExpressions.addonImgBorderRadiusBottomLeft; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="number"
                                    label="Border Radius Bottom Left"
                                    placeholder="Border-radius Bottom Left"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderRadiusIsPixels ?? false, (v) => styling.addonImgBorderRadiusIsPixels = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderRadiusIsPixels ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderRadiusIsPixels = v; else delete styling.varExpressions.addonImgBorderRadiusIsPixels; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="checkbox"
                                    label="Border-Radius Percent or Pixels?"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBorderIsOn ?? false, (v) => styling.addonImgBorderIsOn = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBorderIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderIsOn = v; else delete styling.varExpressions.addonImgBorderIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="checkbox"
                                    label="Enable Border"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgOverflowIsOn ?? false, (v) => styling.addonImgOverflowIsOn = v}
                                    bind:expression={() => styling.varExpressions?.addonImgOverflowIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgOverflowIsOn = v; else delete styling.varExpressions.addonImgOverflowIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="checkbox"
                                    label="Cut off overflow images"
                                />
                                <VarField
                                    bind:value={() => styling.addonImgBypassFiltersIsOn ?? false, (v) => styling.addonImgBypassFiltersIsOn = v}
                                    bind:expression={() => styling.varExpressions?.addonImgBypassFiltersIsOn ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBypassFiltersIsOn = v; else delete styling.varExpressions.addonImgBypassFiltersIsOn; styling.varExpressions = {...styling.varExpressions}; }}
                                    type="checkbox"
                                    label="Bypass Filters"
                                />
                            </div>
                            <div class="col-lg-4 col-12 gy-2 text-center">
                                <div class="col-12 px-3">Border Color</div>
                                <div class:disabled={!showExprSubOptions('addonImgBorderIsOn')}>
                                    <ColorVarField bind:value={() => styling.addonImgBorderColor ?? '#000000', (e) => styling.addonImgBorderColor = e} bind:expression={() => styling.varExpressions?.addonImgBorderColor ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgBorderColor = v; else delete styling.varExpressions.addonImgBorderColor; styling.varExpressions = {...styling.varExpressions}; }} />
                                </div>
                            </div>
                        </div>
                        <div class="row pt-4">
                            <div class="col-12">
                                <FormField class="w-100">
                                    <Checkbox bind:checked={() => styling.addonImgObjectFillIsOn ?? false, (e) => styling.addonImgObjectFillIsOn = e} onchange={() => {
                                        if (styling.addonImgObjectFillIsOn) {
                                            styling.addonImgObjectFillStyle = 'none';
                                        } else {
                                            styling.addonImgObjectFillStyle = '';
                                            styling.addonImgObjectFillHeight = 0;
                                        }
                                    }}/>
                                    {#snippet label()}
                                        Enable object-fit
                                    {/snippet}
                                </FormField>
                                <div class="col-12 px-3">How the images fit inside of the addon.</div>
                                <div class="col-12 px-3">A textfield where you can decide the Size of the container will appear in Row Settings when the switch is on.</div>
                                <div class="col-12{showExprSubOptions('addonImgObjectFillIsOn') ? '' : ' disabled'}">
                                    <VarField
                                        bind:value={styling.addonImgObjectFillStyle}
                                        bind:expression={() => styling.varExpressions?.addonImgObjectFillStyle ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgObjectFillStyle = v; else delete styling.varExpressions.addonImgObjectFillStyle; styling.varExpressions = {...styling.varExpressions}; }}
                                        type="select"
                                        label="Object Fill Style"
                                    options={fitStyles.map(i => ({ value: i.value, label: i.text }))}
                                    />
                                    <div class="col-12 px-3">If you don’t want to set the image height, just leave it as 0.</div>
                                    <VarField
                                        bind:value={() => styling.addonImgObjectFillHeight ?? 0, (v) => styling.addonImgObjectFillHeight = v}
                                        bind:expression={() => styling.varExpressions?.addonImgObjectFillHeight ?? '', (v) => { if (!styling.varExpressions) styling.varExpressions = {}; if (v) styling.varExpressions.addonImgObjectFillHeight = v; else delete styling.varExpressions.addonImgObjectFillHeight; styling.varExpressions = {...styling.varExpressions}; }}
                                        type="number"
                                        label="Image Height"
                                    placeholder="Image Height"
                                    />
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <VignetteFields {styling} expressionOwner={styling} prefix="addonImg" label="Addon Image" />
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
    import { app, addonImageStyling } from '$lib/store/store.svelte';
    import { getInheritedStyleExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, addonImageStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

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
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || addonImageStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let borderRadiusSuffix = $derived.by(() => {
        if (styling.addonImgBorderRadiusIsPixels) return 'px';
        else return '%';
    });
    let isDisabled = $derived(typeof data === 'undefined' ? !showExprSubOptions('useAddonImage') : !data.privateAddonImageIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!styling?.varExpressions && Object.prototype.hasOwnProperty.call(styling.varExpressions, field));
    }
</script>

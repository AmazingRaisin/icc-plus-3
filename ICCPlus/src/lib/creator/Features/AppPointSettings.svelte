<Dialog
    bind:open
    escapeKeyAction={currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 800px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Point Settings
    </Title>
    <Content class="pb-0">
        <div class="row gx-0 p-4">
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => currentPoint.pointColorsIsOn ?? false, (e) => currentPoint.pointColorsIsOn = e} onSMUISwitchChange={() => {
                        if (currentPoint.pointColorsIsOn) {
                            currentPoint.positiveColor = hex;
                            currentPoint.negativeColor = hex;
                        } else {
                            delete currentPoint.pointColorsIsOn;
                            delete currentPoint.positiveColor;
                            delete currentPoint.negativeColor;
                        }
                    }} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set colors for positive or negative in the choice.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.pointColorsIsOn}
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Positive Color
                        <ColorPicker bind:hex={() => currentPoint.positiveColor ?? hex, (e) => {currentPoint.positiveColor = e}} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorPicker bind:hex={() => currentPoint.negativeColor ?? hex, (e) => {currentPoint.negativeColor = e}} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
            {/if}
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => currentPoint.pointPrivateColorIsOn ?? false, (e) => currentPoint.pointPrivateColorIsOn = e} onSMUISwitchChange={() => {
                        if (currentPoint.pointPrivateColorIsOn) {
                            currentPoint.privateColor = hex;
                            currentPoint.privateNegativeColor = hex;
                        } else {
                            delete currentPoint.pointPrivateColorIsOn;
                            delete currentPoint.privateColor;
                            delete currentPoint.privateNegativeColor;
                        }
                    }} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set colors for positive or negative in the point bar.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.pointPrivateColorIsOn}
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Positive Color
                        <ColorPicker bind:hex={() => currentPoint.privateColor ?? hex, (e) => {currentPoint.privateColor = e}} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorPicker bind:hex={() => currentPoint.privateNegativeColor ?? hex, (e) => {currentPoint.privateNegativeColor = e}} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
            {/if}
            <div class="col-12">
                <FormField>
                    <Switch bind:checked={() => currentPoint.iconIsOn ?? false, (e) => currentPoint.iconIsOn = e} onSMUISwitchChange={() => {
                        if (!currentPoint.iconIsOn) {
                            delete currentPoint.iconIsOn;
                            delete currentPoint.image;
                            delete currentPoint.iconWidth;
                            delete currentPoint.iconHeight;
                            delete currentPoint.imageOnSide;
                            delete currentPoint.imageSidePlacement;
                        }
                    }} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set icon for positive or negative.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.iconIsOn}
                <div class="col-12 ps-3">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.negativeIconIsOn ?? false, (e) => currentPoint.negativeIconIsOn = e} onSMUISwitchChange={() => {
                            if (!currentPoint.negativeIconIsOn) {
                                delete currentPoint.negativeIconIsOn;
                                delete currentPoint.negativeImage;
                                delete currentPoint.negativeIconWidth;
                                delete currentPoint.negativeIconHeight;
                                delete currentPoint.negativeImageOnSide;
                                delete currentPoint.negativeImageSidePlacement;
                            }
                        }} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Use seperate icon for negative.
                        {/snippet}
                    </FormField>
                </div>
                <div class="col-12 ps-3">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.useSeperatePosition ?? false, (e) => currentPoint.useSeperatePosition = e} onSMUISwitchChange={() => {
                            if (!currentPoint.useSeperatePosition) {
                                delete currentPoint.useSeperatePosition;
                                delete currentPoint.imageOnSideInChoice;
                                delete currentPoint.imageSidePlacementInChoice;
                                delete currentPoint.negativeImageOnSideInChoice;
                                delete currentPoint.negativeImageSidePlacementInChoice;
                            }
                        }} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Use seperate icon position for choice.
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.negativeIconIsOn}
                    <div class="col-12 text-center">Icon for positive</div>
                {/if}
                <div class="col-md-6 col-12">
                    <div class="p-3">
                        {#if currentPoint.image}
                            <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'image'}} class="btn--image-background">
                                <img src={currentPoint.image} alt="Icon for Positive Number" loading="lazy" class="btn--image" style="max-height: 140px;" />
                            </button>
                        {/if}
                        <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'image'}} variant="raised">
                            <Label>Change Image</Label>
                        </Button>
                    </div>
                </div>
                <div class="col-md-6 col-12">
                    <div class="d-column p-3">
                        <VarField
                            bind:value={() => currentPoint.imageOnSide ?? false, (v) => currentPoint.imageOnSide = v}
                            bind:expression={() => currentPoint.varExpressions?.imageOnSide ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.imageOnSide = v; else delete currentPoint.varExpressions.imageOnSide; }}
                            type="checkbox"
                            label="Image is on Left/Right side."
                        />
                        <VarField
                            bind:value={() => currentPoint.imageSidePlacement ?? false, (v) => currentPoint.imageSidePlacement = v}
                            bind:expression={() => currentPoint.varExpressions?.imageSidePlacement ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.imageSidePlacement = v; else delete currentPoint.varExpressions.imageSidePlacement; }}
                            type="checkbox"
                            label="Image is on Before/After text."
                        />
                        {#if currentPoint.useSeperatePosition}
                            <VarField
                                bind:value={() => currentPoint.imageOnSideInChoice ?? false, (v) => currentPoint.imageOnSideInChoice = v}
                                bind:expression={() => currentPoint.varExpressions?.imageOnSideInChoice ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.imageOnSideInChoice = v; else delete currentPoint.varExpressions.imageOnSideInChoice; }}
                                type="checkbox"
                                label="Image is on Left/Right side. (C)"
                            />
                            <VarField
                                bind:value={() => currentPoint.imageSidePlacementInChoice ?? false, (v) => currentPoint.imageSidePlacementInChoice = v}
                                bind:expression={() => currentPoint.varExpressions?.imageSidePlacementInChoice ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.imageSidePlacementInChoice = v; else delete currentPoint.varExpressions.imageSidePlacementInChoice; }}
                                type="checkbox"
                                label="Image is on Before/After text. (C)"
                            />
                        {/if}
                        <VarField
                            bind:value={() => currentPoint.iconWidth ?? 0, (v) => { currentPoint.iconWidth = Math.max(v, 0); }}
                            bind:expression={() => currentPoint.varExpressions?.iconWidth ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.iconWidth = v; else delete currentPoint.varExpressions.iconWidth; }}
                            type="number"
                            label="Image Width (px)"
                            placeholder="Image Width (px)"
                        />
                        <VarField
                            bind:value={() => currentPoint.iconHeight ?? 0, (v) => { currentPoint.iconHeight = Math.max(v, 0); }}
                            bind:expression={() => currentPoint.varExpressions?.iconHeight ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.iconHeight = v; else delete currentPoint.varExpressions.iconHeight; }}
                            type="number"
                            label="Image Height (px)"
                            placeholder="Image Height (px)"
                        />
                    </div>
                </div>
                {#if currentPoint.negativeIconIsOn}
                    <div class="col-12 text-center">Icon for negative</div>
                    <div class="col-md-6 col-12">
                        <div class="p-3">
                            {#if currentPoint.negativeImage}
                                <button type="button" onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'negativeImage'}} class="btn--image-background">
                                    <img src={currentPoint.negativeImage} alt="Icon for Negative Number" loading="lazy" class="btn--image" style="max-height: 140px;" />
                                </button>
                            {/if}
                            <Button onclickcapture={() => {currentDialog = 'appImageUpload'; imgProp = 'negativeImage'}} variant="raised">
                                <Label>Change Image</Label>
                            </Button>
                        </div>
                    </div>
                    <div class="col-md-6 col-12">
                        <div class="d-column p-3">
                            <VarField
                                bind:value={() => currentPoint.negativeImageOnSide ?? false, (v) => currentPoint.negativeImageOnSide = v}
                                bind:expression={() => currentPoint.varExpressions?.negativeImageOnSide ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeImageOnSide = v; else delete currentPoint.varExpressions.negativeImageOnSide; }}
                                type="checkbox"
                                label="Image is on Left/Right side."
                            />
                            <VarField
                                bind:value={() => currentPoint.negativeImageSidePlacement ?? false, (v) => currentPoint.negativeImageSidePlacement = v}
                                bind:expression={() => currentPoint.varExpressions?.negativeImageSidePlacement ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeImageSidePlacement = v; else delete currentPoint.varExpressions.negativeImageSidePlacement; }}
                                type="checkbox"
                                label="Image is on Before/After text."
                            />
                            {#if currentPoint.useSeperatePosition}
                                <VarField
                                    bind:value={() => currentPoint.negativeImageOnSideInChoice ?? false, (v) => currentPoint.negativeImageOnSideInChoice = v}
                                    bind:expression={() => currentPoint.varExpressions?.negativeImageOnSideInChoice ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeImageOnSideInChoice = v; else delete currentPoint.varExpressions.negativeImageOnSideInChoice; }}
                                    type="checkbox"
                                    label="Image is on Left/Right side. (C)"
                                />
                                <VarField
                                    bind:value={() => currentPoint.negativeImageSidePlacementInChoice ?? false, (v) => currentPoint.negativeImageSidePlacementInChoice = v}
                                    bind:expression={() => currentPoint.varExpressions?.negativeImageSidePlacementInChoice ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeImageSidePlacementInChoice = v; else delete currentPoint.varExpressions.negativeImageSidePlacementInChoice; }}
                                    type="checkbox"
                                    label="Image is on Before/After text. (C)"
                                />
                            {/if}
                            <VarField
                                bind:value={() => currentPoint.negativeIconWidth ?? 0, (v) => { currentPoint.negativeIconWidth = Math.max(v, 0); }}
                                bind:expression={() => currentPoint.varExpressions?.negativeIconWidth ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeIconWidth = v; else delete currentPoint.varExpressions.negativeIconWidth; }}
                                type="number"
                                label="Image Width (px)"
                                placeholder="Image Width (px)"
                            />
                            <VarField
                                bind:value={() => currentPoint.negativeIconHeight ?? 0, (v) => { currentPoint.negativeIconHeight = Math.max(v, 0); }}
                                bind:expression={() => currentPoint.varExpressions?.negativeIconHeight ?? '', (v) => { if (!currentPoint.varExpressions) currentPoint.varExpressions = {}; if (v) currentPoint.varExpressions.negativeIconHeight = v; else delete currentPoint.varExpressions.negativeIconHeight; }}
                                type="number"
                                label="Image Height (px)"
                                placeholder="Image Height (px)"
                            />
                        </div>
                    </div>
                {/if}
            {/if}
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
{#if currentDialog === 'appImageUpload'}
    <ImageUpload open={currentDialog === 'appImageUpload'} onclose={() => (currentDialog = 'none')} imgObject={currentPoint} imgProp={imgProp} />
{/if}
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import ColorPicker, { ChromeVariant } from '$lib/custom/svelte-awesome-color-picker';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import VarField from '$lib/store/VarField.svelte';
    import ImageUpload from '$lib/store/ImageUpload.svelte';
    import type { PointType } from '$lib/store/types';

    let { open, onclose, currentPoint }: { open: boolean; onclose: () => void; currentPoint: PointType } = $props();

    let currentDialog = $state<'none' | 'appImageUpload'>('none');
    let hex = $state('#000000FF');
    let imgProp = $state('');
</script>
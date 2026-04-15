<Dialog
    bind:open
    escapeKeyAction="close"
    surface$style="width: 880px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Point Settings
    </Title>
    <Content class="pb-0">
        <div class="row gx-3 p-4">
            <div class="col-12">
                <div class="fs-5 mb-2">Choice Display</div>
                <FormField>
                    <Switch bind:checked={() => currentPoint.pointColorsIsOn ?? false, (e) => currentPoint.pointColorsIsOn = e} onSMUISwitchChange={toggleChoiceColors} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set colors for positive or negative in the choice.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.pointColorsIsOn}
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Positive Color
                        <ColorVarField
                            bind:value={() => currentPoint.positiveColor ?? defaultColor, (e) => currentPoint.positiveColor = e}
                            bind:expression={() => readColorExpr('positiveColor'), (v) => writeColorExpr('positiveColor', v)}
                        />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorVarField
                            bind:value={() => currentPoint.negativeColor ?? defaultColor, (e) => currentPoint.negativeColor = e}
                            bind:expression={() => readColorExpr('negativeColor'), (v) => writeColorExpr('negativeColor', v)}
                        />
                    </div>
                </div>
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => currentPoint.pointChoiceTextSize ?? 100, (e) => currentPoint.pointChoiceTextSize = normalizeNonNegative(e, 100)}
                        label="Text Size (%)"
                        type="number"
                        input$min={0}
                        variant="filled"
                    />
                </div>
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointChoiceTextDynamicSizeIsOn ?? false, (e) => currentPoint.pointChoiceTextDynamicSizeIsOn = e} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Dynamic Text Sizing
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointChoiceTextDynamicSizeIsOn}
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointChoiceTextDynamicMinScale ?? 0.6, (e) => currentPoint.pointChoiceTextDynamicMinScale = normalizeNonNegative(e, 0.6)}
                            label="Dynamic Min Scale"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointChoiceTextDynamicMaxScale ?? 1.5, (e) => currentPoint.pointChoiceTextDynamicMaxScale = normalizeNonNegative(e, 1.5)}
                            label="Dynamic Max Scale"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointChoiceTextDynamicScaleFactor ?? 1, (e) => currentPoint.pointChoiceTextDynamicScaleFactor = normalizeNonNegative(e, 1)}
                            label="Dynamic Scale Factor"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.pointChoiceTextDynamicReverseIsOn ?? false, (e) => currentPoint.pointChoiceTextDynamicReverseIsOn = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Reverse Scaling
                            {/snippet}
                        </FormField>
                    </div>
                {/if}
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointChoiceTextOutlineIsOn ?? false, (e) => currentPoint.pointChoiceTextOutlineIsOn = e} onSMUISwitchChange={toggleChoiceOutline} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Outline
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointChoiceTextOutlineIsOn}
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointChoiceTextOutlineWidth ?? 1, (e) => currentPoint.pointChoiceTextOutlineWidth = normalizeNonNegative(e, 1)}
                            label="Outline Width (px)"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12 text-center">
                        <div class="d-column">
                            Outline Color
                            <ColorVarField
                                bind:value={() => currentPoint.pointChoiceTextOutlineColor ?? defaultColor, (e) => currentPoint.pointChoiceTextOutlineColor = e}
                                bind:expression={() => readColorExpr('pointChoiceTextOutlineColor'), (v) => writeColorExpr('pointChoiceTextOutlineColor', v)}
                                disableGradientMode={true}
                            />
                        </div>
                    </div>
                {/if}
                <div class="col-12">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointChoiceTextShadowIsOn ?? false, (e) => currentPoint.pointChoiceTextShadowIsOn = e} onSMUISwitchChange={toggleChoiceShadow} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Shadow
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointChoiceTextShadowIsOn}
                    {#if !currentPoint.pointChoiceTextShadowUseCssIsOn}
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointChoiceTextShadowX ?? 1, (e) => currentPoint.pointChoiceTextShadowX = normalizeNumber(e, 1)}
                                label="Shadow X"
                                type="number"
                                variant="filled"
                            />
                        </div>
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointChoiceTextShadowY ?? 1, (e) => currentPoint.pointChoiceTextShadowY = normalizeNumber(e, 1)}
                                label="Shadow Y"
                                type="number"
                                variant="filled"
                            />
                        </div>
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointChoiceTextShadowBlur ?? 2, (e) => currentPoint.pointChoiceTextShadowBlur = normalizeNonNegative(e, 2)}
                                label="Shadow Blur"
                                type="number"
                                input$min={0}
                                variant="filled"
                            />
                        </div>
                    {/if}
                    <div class="col-12 text-center">
                        <div class="d-column">
                            Shadow Color
                            <ColorVarField
                                bind:value={() => currentPoint.pointChoiceTextShadowColor ?? defaultShadowColor, (e) => currentPoint.pointChoiceTextShadowColor = e}
                                bind:expression={() => readColorExpr('pointChoiceTextShadowColor'), (v) => writeColorExpr('pointChoiceTextShadowColor', v)}
                                shadowCssMode={true}
                                bind:shadowCssEnabled={() => currentPoint.pointChoiceTextShadowUseCssIsOn ?? false, (v) => currentPoint.pointChoiceTextShadowUseCssIsOn = v}
                                bind:shadowCssEnabledExpression={() => readColorExpr('pointChoiceTextShadowUseCssIsOn'), (v) => writeColorExpr('pointChoiceTextShadowUseCssIsOn', v)}
                                bind:shadowCssValue={() => currentPoint.pointChoiceTextShadowCss ?? '', (v) => currentPoint.pointChoiceTextShadowCss = v}
                                bind:shadowCssExpression={() => readColorExpr('pointChoiceTextShadowCss'), (v) => writeColorExpr('pointChoiceTextShadowCss', v)}
                                shadowCssPlaceholder="0 2px 6px rgba(0,0,0,0.4)"
                            />
                        </div>
                    </div>
                {/if}
            {/if}
            <div class="col-12">
                <hr class="my-2" />
            </div>
            <div class="col-12">
                <div class="fs-5 mb-2">Point Bar Display</div>
                <FormField>
                    <Switch bind:checked={() => currentPoint.pointPrivateColorIsOn ?? false, (e) => currentPoint.pointPrivateColorIsOn = e} onSMUISwitchChange={togglePrivateColors} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set colors for positive or negative in the point bar.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.pointPrivateColorIsOn}
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Positive Color
                        <ColorVarField
                            bind:value={() => currentPoint.privateColor ?? defaultColor, (e) => currentPoint.privateColor = e}
                            bind:expression={() => readColorExpr('privateColor'), (v) => writeColorExpr('privateColor', v)}
                        />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorVarField
                            bind:value={() => currentPoint.privateNegativeColor ?? defaultColor, (e) => currentPoint.privateNegativeColor = e}
                            bind:expression={() => readColorExpr('privateNegativeColor'), (v) => writeColorExpr('privateNegativeColor', v)}
                        />
                    </div>
                </div>
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => currentPoint.pointPrivateTextSize ?? 16, (e) => currentPoint.pointPrivateTextSize = normalizeNonNegative(e, 16)}
                        label="Text Size (px)"
                        type="number"
                        input$min={0}
                        variant="filled"
                    />
                </div>
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointPrivateTextDynamicSizeIsOn ?? false, (e) => currentPoint.pointPrivateTextDynamicSizeIsOn = e} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Dynamic Text Sizing
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointPrivateTextDynamicSizeIsOn}
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointPrivateTextDynamicMinScale ?? 0.6, (e) => currentPoint.pointPrivateTextDynamicMinScale = normalizeNonNegative(e, 0.6)}
                            label="Dynamic Min Scale"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointPrivateTextDynamicMaxScale ?? 1.5, (e) => currentPoint.pointPrivateTextDynamicMaxScale = normalizeNonNegative(e, 1.5)}
                            label="Dynamic Max Scale"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointPrivateTextDynamicScaleFactor ?? 1, (e) => currentPoint.pointPrivateTextDynamicScaleFactor = normalizeNonNegative(e, 1)}
                            label="Dynamic Scale Factor"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.pointPrivateTextDynamicReverseIsOn ?? false, (e) => currentPoint.pointPrivateTextDynamicReverseIsOn = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Reverse Scaling
                            {/snippet}
                        </FormField>
                    </div>
                {/if}
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointPrivateTextOutlineIsOn ?? false, (e) => currentPoint.pointPrivateTextOutlineIsOn = e} onSMUISwitchChange={togglePrivateOutline} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Outline
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointPrivateTextOutlineIsOn}
                    <div class="col-md-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.pointPrivateTextOutlineWidth ?? 1, (e) => currentPoint.pointPrivateTextOutlineWidth = normalizeNonNegative(e, 1)}
                            label="Outline Width (px)"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12 text-center">
                        <div class="d-column">
                            Outline Color
                            <ColorVarField
                                bind:value={() => currentPoint.pointPrivateTextOutlineColor ?? defaultColor, (e) => currentPoint.pointPrivateTextOutlineColor = e}
                                bind:expression={() => readColorExpr('pointPrivateTextOutlineColor'), (v) => writeColorExpr('pointPrivateTextOutlineColor', v)}
                                disableGradientMode={true}
                            />
                        </div>
                    </div>
                {/if}
                <div class="col-12">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.pointPrivateTextShadowIsOn ?? false, (e) => currentPoint.pointPrivateTextShadowIsOn = e} onSMUISwitchChange={togglePrivateShadow} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Shadow
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.pointPrivateTextShadowIsOn}
                    {#if !currentPoint.pointPrivateTextShadowUseCssIsOn}
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointPrivateTextShadowX ?? 1, (e) => currentPoint.pointPrivateTextShadowX = normalizeNumber(e, 1)}
                                label="Shadow X"
                                type="number"
                                variant="filled"
                            />
                        </div>
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointPrivateTextShadowY ?? 1, (e) => currentPoint.pointPrivateTextShadowY = normalizeNumber(e, 1)}
                                label="Shadow Y"
                                type="number"
                                variant="filled"
                            />
                        </div>
                        <div class="col-md-4 col-12">
                            <Textfield
                                bind:value={() => currentPoint.pointPrivateTextShadowBlur ?? 2, (e) => currentPoint.pointPrivateTextShadowBlur = normalizeNonNegative(e, 2)}
                                label="Shadow Blur"
                                type="number"
                                input$min={0}
                                variant="filled"
                            />
                        </div>
                    {/if}
                    <div class="col-12 text-center">
                        <div class="d-column">
                            Shadow Color
                            <ColorVarField
                                bind:value={() => currentPoint.pointPrivateTextShadowColor ?? defaultShadowColor, (e) => currentPoint.pointPrivateTextShadowColor = e}
                                bind:expression={() => readColorExpr('pointPrivateTextShadowColor'), (v) => writeColorExpr('pointPrivateTextShadowColor', v)}
                                shadowCssMode={true}
                                bind:shadowCssEnabled={() => currentPoint.pointPrivateTextShadowUseCssIsOn ?? false, (v) => currentPoint.pointPrivateTextShadowUseCssIsOn = v}
                                bind:shadowCssEnabledExpression={() => readColorExpr('pointPrivateTextShadowUseCssIsOn'), (v) => writeColorExpr('pointPrivateTextShadowUseCssIsOn', v)}
                                bind:shadowCssValue={() => currentPoint.pointPrivateTextShadowCss ?? '', (v) => currentPoint.pointPrivateTextShadowCss = v}
                                bind:shadowCssExpression={() => readColorExpr('pointPrivateTextShadowCss'), (v) => writeColorExpr('pointPrivateTextShadowCss', v)}
                                shadowCssPlaceholder="0 2px 6px rgba(0,0,0,0.4)"
                            />
                        </div>
                    </div>
                {/if}
            {/if}
            <div class="col-12">
                <hr class="my-2" />
            </div>
            <div class="col-12">
                <div class="fs-5 mb-2">Point Icon Display</div>
                <FormField>
                    <Switch bind:checked={() => currentPoint.iconIsOn ?? false, (e) => currentPoint.iconIsOn = e} onSMUISwitchChange={togglePointIcon} color="secondary" class="switch-scale" />
                    {#snippet label()}
                        Set icon for positive or negative.
                    {/snippet}
                </FormField>
            </div>
            {#if currentPoint.iconIsOn}
                <div class="col-lg-6 col-12">
                    <div class="fw-semibold">Positive Icon</div>
                    {#if currentPoint.image}
                        <img src={currentPoint.image} alt="" style="max-height: 56px; max-width: 100%; display: block; margin-top: 6px;" />
                    {/if}
                    <div class="d-flex flex-wrap gap-2 mt-2">
                        <Button onclickcapture={() => openIconImageDialog('image')} variant="raised">
                            <Label>{currentPoint.image ? 'Change Icon' : 'Set Icon'}</Label>
                        </Button>
                        {#if currentPoint.image}
                            <Button onclickcapture={() => delete currentPoint.image} variant="outlined">
                                <Label>Remove</Label>
                            </Button>
                        {/if}
                    </div>
                </div>
                <div class="col-lg-3 col-sm-6 col-12">
                    <Textfield
                        bind:value={() => currentPoint.iconWidth ?? 16, (e) => currentPoint.iconWidth = normalizeNonNegative(e, 16)}
                        label="Icon Width (px)"
                        type="number"
                        input$min={0}
                        variant="filled"
                    />
                </div>
                <div class="col-lg-3 col-sm-6 col-12">
                    <Textfield
                        bind:value={() => currentPoint.iconHeight ?? 16, (e) => currentPoint.iconHeight = normalizeNonNegative(e, 16)}
                        label="Icon Height (px)"
                        type="number"
                        input$min={0}
                        variant="filled"
                    />
                </div>
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.imageSidePlacement ?? false, (e) => currentPoint.imageSidePlacement = e} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Positive: Place icon after score text.
                        {/snippet}
                    </FormField>
                </div>
                <div class="col-md-6 col-12 d-flex align-items-center">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.imageOnSide ?? false, (e) => currentPoint.imageOnSide = e} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Positive: Place icon on the right side.
                        {/snippet}
                    </FormField>
                </div>
                <div class="col-12">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.negativeIconIsOn ?? false, (e) => currentPoint.negativeIconIsOn = e} onSMUISwitchChange={toggleNegativeIcon} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Use seperate icon for negative.
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.negativeIconIsOn}
                    <div class="col-lg-6 col-12">
                        <div class="fw-semibold">Negative Icon</div>
                        {#if currentPoint.negativeImage}
                            <img src={currentPoint.negativeImage} alt="" style="max-height: 56px; max-width: 100%; display: block; margin-top: 6px;" />
                        {/if}
                        <div class="d-flex flex-wrap gap-2 mt-2">
                            <Button onclickcapture={() => openIconImageDialog('negativeImage')} variant="raised">
                                <Label>{currentPoint.negativeImage ? 'Change Icon' : 'Set Icon'}</Label>
                            </Button>
                            {#if currentPoint.negativeImage}
                                <Button onclickcapture={() => delete currentPoint.negativeImage} variant="outlined">
                                    <Label>Remove</Label>
                                </Button>
                            {/if}
                        </div>
                    </div>
                    <div class="col-lg-3 col-sm-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.negativeIconWidth ?? 16, (e) => currentPoint.negativeIconWidth = normalizeNonNegative(e, 16)}
                            label="Negative Icon Width (px)"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-lg-3 col-sm-6 col-12">
                        <Textfield
                            bind:value={() => currentPoint.negativeIconHeight ?? 16, (e) => currentPoint.negativeIconHeight = normalizeNonNegative(e, 16)}
                            label="Negative Icon Height (px)"
                            type="number"
                            input$min={0}
                            variant="filled"
                        />
                    </div>
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.negativeImageSidePlacement ?? false, (e) => currentPoint.negativeImageSidePlacement = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Negative: Place icon after score text.
                            {/snippet}
                        </FormField>
                    </div>
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.negativeImageOnSide ?? false, (e) => currentPoint.negativeImageOnSide = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Negative: Place icon on the right side.
                            {/snippet}
                        </FormField>
                    </div>
                {/if}
                <div class="col-12">
                    <FormField>
                        <Switch bind:checked={() => currentPoint.useSeperatePosition ?? false, (e) => currentPoint.useSeperatePosition = e} onSMUISwitchChange={toggleSeparateChoicePosition} color="secondary" class="switch-scale" />
                        {#snippet label()}
                            Use seperate icon position for choice.
                        {/snippet}
                    </FormField>
                </div>
                {#if currentPoint.useSeperatePosition}
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.imageSidePlacementInChoice ?? false, (e) => currentPoint.imageSidePlacementInChoice = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Choice (positive): Place icon after score text.
                            {/snippet}
                        </FormField>
                    </div>
                    <div class="col-md-6 col-12 d-flex align-items-center">
                        <FormField>
                            <Switch bind:checked={() => currentPoint.imageOnSideInChoice ?? false, (e) => currentPoint.imageOnSideInChoice = e} color="secondary" class="switch-scale" />
                            {#snippet label()}
                                Choice (positive): Place icon on the right side.
                            {/snippet}
                        </FormField>
                    </div>
                    {#if currentPoint.negativeIconIsOn}
                        <div class="col-md-6 col-12 d-flex align-items-center">
                            <FormField>
                                <Switch bind:checked={() => currentPoint.negativeImageSidePlacementInChoice ?? false, (e) => currentPoint.negativeImageSidePlacementInChoice = e} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Choice (negative): Place icon after score text.
                                {/snippet}
                            </FormField>
                        </div>
                        <div class="col-md-6 col-12 d-flex align-items-center">
                            <FormField>
                                <Switch bind:checked={() => currentPoint.negativeImageOnSideInChoice ?? false, (e) => currentPoint.negativeImageOnSideInChoice = e} color="secondary" class="switch-scale" />
                                {#snippet label()}
                                    Choice (negative): Place icon on the right side.
                                {/snippet}
                            </FormField>
                        </div>
                    {/if}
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

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import { imgDialog } from '$lib/store/store.svelte';
    import type { PointType } from '$lib/store/types';

    let { open, onclose, currentPoint }: { open: boolean; onclose: () => void; currentPoint: PointType } = $props();

    const defaultColor = '#000000FF';
    const defaultShadowColor = '#00000080';
    let colorExpr = $state<Record<string, string>>({});

    function readColorExpr(key: string): string {
        return colorExpr[key] ?? '';
    }

    function writeColorExpr(key: string, value: string) {
        if (value) colorExpr[key] = value;
        else delete colorExpr[key];
        colorExpr = { ...colorExpr };
    }

    function normalizeNumber(value: number, fallback = 0) {
        return Number.isFinite(value) ? value : fallback;
    }

    function normalizeNonNegative(value: number, fallback = 0) {
        return Math.max(0, normalizeNumber(value, fallback));
    }

    function clearChoiceTextSettings() {
        delete currentPoint.pointChoiceTextSize;
        delete currentPoint.pointChoiceTextOutlineIsOn;
        delete currentPoint.pointChoiceTextOutlineWidth;
        delete currentPoint.pointChoiceTextOutlineColor;
        delete currentPoint.pointChoiceTextShadowIsOn;
        delete currentPoint.pointChoiceTextShadowX;
        delete currentPoint.pointChoiceTextShadowY;
        delete currentPoint.pointChoiceTextShadowBlur;
        delete currentPoint.pointChoiceTextShadowColor;
        delete currentPoint.pointChoiceTextShadowUseCssIsOn;
        delete currentPoint.pointChoiceTextShadowCss;
    }

    function clearPrivateTextSettings() {
        delete currentPoint.pointPrivateTextSize;
        delete currentPoint.pointPrivateTextOutlineIsOn;
        delete currentPoint.pointPrivateTextOutlineWidth;
        delete currentPoint.pointPrivateTextOutlineColor;
        delete currentPoint.pointPrivateTextShadowIsOn;
        delete currentPoint.pointPrivateTextShadowX;
        delete currentPoint.pointPrivateTextShadowY;
        delete currentPoint.pointPrivateTextShadowBlur;
        delete currentPoint.pointPrivateTextShadowColor;
        delete currentPoint.pointPrivateTextShadowUseCssIsOn;
        delete currentPoint.pointPrivateTextShadowCss;
    }

    function clearChoicePositionSettings() {
        delete currentPoint.imageOnSideInChoice;
        delete currentPoint.imageSidePlacementInChoice;
        delete currentPoint.negativeImageOnSideInChoice;
        delete currentPoint.negativeImageSidePlacementInChoice;
    }

    function clearNegativeIconSettings() {
        delete currentPoint.negativeIconIsOn;
        delete currentPoint.negativeImage;
        delete currentPoint.negativeImageOnSide;
        delete currentPoint.negativeImageSidePlacement;
        delete currentPoint.negativeIconWidth;
        delete currentPoint.negativeIconHeight;
        delete currentPoint.negativeImageOnSideInChoice;
        delete currentPoint.negativeImageSidePlacementInChoice;
    }

    function clearIconSettings() {
        delete currentPoint.iconIsOn;
        delete currentPoint.image;
        delete currentPoint.imageOnSide;
        delete currentPoint.imageSidePlacement;
        delete currentPoint.iconWidth;
        delete currentPoint.iconHeight;
        delete currentPoint.useSeperatePosition;
        clearChoicePositionSettings();
        clearNegativeIconSettings();
    }

    function openIconImageDialog(prop: 'image' | 'negativeImage') {
        imgDialog.currentDialog = 'appImageUpload';
        imgDialog.data = currentPoint as any;
        imgDialog.imgProp = prop;
    }

    function toggleChoiceColors() {
        if (currentPoint.pointColorsIsOn) {
            if (!currentPoint.positiveColor) currentPoint.positiveColor = defaultColor;
            if (!currentPoint.negativeColor) currentPoint.negativeColor = defaultColor;
            return;
        }
        delete currentPoint.pointColorsIsOn;
        delete currentPoint.positiveColor;
        delete currentPoint.negativeColor;
        clearChoiceTextSettings();
    }

    function togglePrivateColors() {
        if (currentPoint.pointPrivateColorIsOn) {
            if (!currentPoint.privateColor) currentPoint.privateColor = defaultColor;
            if (!currentPoint.privateNegativeColor) currentPoint.privateNegativeColor = defaultColor;
            return;
        }
        delete currentPoint.pointPrivateColorIsOn;
        delete currentPoint.privateColor;
        delete currentPoint.privateNegativeColor;
        clearPrivateTextSettings();
    }

    function toggleChoiceOutline() {
        if (currentPoint.pointChoiceTextOutlineIsOn) {
            if (typeof currentPoint.pointChoiceTextOutlineWidth === 'undefined') currentPoint.pointChoiceTextOutlineWidth = 1;
            if (!currentPoint.pointChoiceTextOutlineColor) currentPoint.pointChoiceTextOutlineColor = defaultColor;
            return;
        }
        delete currentPoint.pointChoiceTextOutlineIsOn;
        delete currentPoint.pointChoiceTextOutlineWidth;
        delete currentPoint.pointChoiceTextOutlineColor;
    }

    function toggleChoiceShadow() {
        if (currentPoint.pointChoiceTextShadowIsOn) {
            if (typeof currentPoint.pointChoiceTextShadowX === 'undefined') currentPoint.pointChoiceTextShadowX = 1;
            if (typeof currentPoint.pointChoiceTextShadowY === 'undefined') currentPoint.pointChoiceTextShadowY = 1;
            if (typeof currentPoint.pointChoiceTextShadowBlur === 'undefined') currentPoint.pointChoiceTextShadowBlur = 2;
            if (!currentPoint.pointChoiceTextShadowColor) currentPoint.pointChoiceTextShadowColor = defaultShadowColor;
            if (typeof currentPoint.pointChoiceTextShadowUseCssIsOn === 'undefined') currentPoint.pointChoiceTextShadowUseCssIsOn = false;
            return;
        }
        delete currentPoint.pointChoiceTextShadowIsOn;
        delete currentPoint.pointChoiceTextShadowX;
        delete currentPoint.pointChoiceTextShadowY;
        delete currentPoint.pointChoiceTextShadowBlur;
        delete currentPoint.pointChoiceTextShadowColor;
        delete currentPoint.pointChoiceTextShadowUseCssIsOn;
        delete currentPoint.pointChoiceTextShadowCss;
    }

    function togglePrivateOutline() {
        if (currentPoint.pointPrivateTextOutlineIsOn) {
            if (typeof currentPoint.pointPrivateTextOutlineWidth === 'undefined') currentPoint.pointPrivateTextOutlineWidth = 1;
            if (!currentPoint.pointPrivateTextOutlineColor) currentPoint.pointPrivateTextOutlineColor = defaultColor;
            return;
        }
        delete currentPoint.pointPrivateTextOutlineIsOn;
        delete currentPoint.pointPrivateTextOutlineWidth;
        delete currentPoint.pointPrivateTextOutlineColor;
    }

    function togglePrivateShadow() {
        if (currentPoint.pointPrivateTextShadowIsOn) {
            if (typeof currentPoint.pointPrivateTextShadowX === 'undefined') currentPoint.pointPrivateTextShadowX = 1;
            if (typeof currentPoint.pointPrivateTextShadowY === 'undefined') currentPoint.pointPrivateTextShadowY = 1;
            if (typeof currentPoint.pointPrivateTextShadowBlur === 'undefined') currentPoint.pointPrivateTextShadowBlur = 2;
            if (!currentPoint.pointPrivateTextShadowColor) currentPoint.pointPrivateTextShadowColor = defaultShadowColor;
            if (typeof currentPoint.pointPrivateTextShadowUseCssIsOn === 'undefined') currentPoint.pointPrivateTextShadowUseCssIsOn = false;
            return;
        }
        delete currentPoint.pointPrivateTextShadowIsOn;
        delete currentPoint.pointPrivateTextShadowX;
        delete currentPoint.pointPrivateTextShadowY;
        delete currentPoint.pointPrivateTextShadowBlur;
        delete currentPoint.pointPrivateTextShadowColor;
        delete currentPoint.pointPrivateTextShadowUseCssIsOn;
        delete currentPoint.pointPrivateTextShadowCss;
    }

    function togglePointIcon() {
        if (currentPoint.iconIsOn) {
            if (typeof currentPoint.imageOnSide === 'undefined') currentPoint.imageOnSide = false;
            if (typeof currentPoint.imageSidePlacement === 'undefined') currentPoint.imageSidePlacement = false;
            if (typeof currentPoint.iconWidth === 'undefined') currentPoint.iconWidth = 16;
            if (typeof currentPoint.iconHeight === 'undefined') currentPoint.iconHeight = 16;
            return;
        }
        clearIconSettings();
    }

    function toggleNegativeIcon() {
        if (currentPoint.negativeIconIsOn) {
            if (typeof currentPoint.negativeImageOnSide === 'undefined') currentPoint.negativeImageOnSide = !!currentPoint.imageOnSide;
            if (typeof currentPoint.negativeImageSidePlacement === 'undefined') currentPoint.negativeImageSidePlacement = !!currentPoint.imageSidePlacement;
            if (typeof currentPoint.negativeIconWidth === 'undefined') currentPoint.negativeIconWidth = currentPoint.iconWidth ?? 16;
            if (typeof currentPoint.negativeIconHeight === 'undefined') currentPoint.negativeIconHeight = currentPoint.iconHeight ?? 16;
            if (currentPoint.useSeperatePosition) {
                if (typeof currentPoint.negativeImageOnSideInChoice === 'undefined') currentPoint.negativeImageOnSideInChoice = !!currentPoint.negativeImageOnSide;
                if (typeof currentPoint.negativeImageSidePlacementInChoice === 'undefined') currentPoint.negativeImageSidePlacementInChoice = !!currentPoint.negativeImageSidePlacement;
            }
            return;
        }
        clearNegativeIconSettings();
    }

    function toggleSeparateChoicePosition() {
        if (currentPoint.useSeperatePosition) {
            if (typeof currentPoint.imageOnSideInChoice === 'undefined') currentPoint.imageOnSideInChoice = !!currentPoint.imageOnSide;
            if (typeof currentPoint.imageSidePlacementInChoice === 'undefined') currentPoint.imageSidePlacementInChoice = !!currentPoint.imageSidePlacement;
            if (currentPoint.negativeIconIsOn) {
                if (typeof currentPoint.negativeImageOnSideInChoice === 'undefined') currentPoint.negativeImageOnSideInChoice = !!currentPoint.negativeImageOnSide;
                if (typeof currentPoint.negativeImageSidePlacementInChoice === 'undefined') currentPoint.negativeImageSidePlacementInChoice = !!currentPoint.negativeImageSidePlacement;
            }
            return;
        }
        delete currentPoint.useSeperatePosition;
        clearChoicePositionSettings();
    }
</script>

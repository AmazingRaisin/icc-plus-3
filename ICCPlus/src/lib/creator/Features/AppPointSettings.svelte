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
                        <ColorPicker bind:hex={() => currentPoint.positiveColor ?? defaultColor, (e) => currentPoint.positiveColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorPicker bind:hex={() => currentPoint.negativeColor ?? defaultColor, (e) => currentPoint.negativeColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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
                            <ColorPicker bind:hex={() => currentPoint.pointChoiceTextOutlineColor ?? defaultColor, (e) => currentPoint.pointChoiceTextOutlineColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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
                    <div class="col-12 text-center">
                        <div class="d-column">
                            Shadow Color
                            <ColorPicker bind:hex={() => currentPoint.pointChoiceTextShadowColor ?? defaultShadowColor, (e) => currentPoint.pointChoiceTextShadowColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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
                        <ColorPicker bind:hex={() => currentPoint.privateColor ?? defaultColor, (e) => currentPoint.privateColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
                    </div>
                </div>
                <div class="col-md-6 col-12 text-center">
                    <div class="d-column">
                        Negative Color
                        <ColorPicker bind:hex={() => currentPoint.privateNegativeColor ?? defaultColor, (e) => currentPoint.privateNegativeColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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
                            <ColorPicker bind:hex={() => currentPoint.pointPrivateTextOutlineColor ?? defaultColor, (e) => currentPoint.pointPrivateTextOutlineColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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
                    <div class="col-12 text-center">
                        <div class="d-column">
                            Shadow Color
                            <ColorPicker bind:hex={() => currentPoint.pointPrivateTextShadowColor ?? defaultShadowColor, (e) => currentPoint.pointPrivateTextShadowColor = e} components={ChromeVariant} sliderDirection="horizontal" isDialog={false} />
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

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import ColorPicker, { ChromeVariant } from '$lib/custom/svelte-awesome-color-picker';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import type { PointType } from '$lib/store/types';

    let { open, onclose, currentPoint }: { open: boolean; onclose: () => void; currentPoint: PointType } = $props();

    const defaultColor = '#000000FF';
    const defaultShadowColor = '#00000080';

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
            return;
        }
        delete currentPoint.pointChoiceTextShadowIsOn;
        delete currentPoint.pointChoiceTextShadowX;
        delete currentPoint.pointChoiceTextShadowY;
        delete currentPoint.pointChoiceTextShadowBlur;
        delete currentPoint.pointChoiceTextShadowColor;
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
            return;
        }
        delete currentPoint.pointPrivateTextShadowIsOn;
        delete currentPoint.pointPrivateTextShadowX;
        delete currentPoint.pointPrivateTextShadowY;
        delete currentPoint.pointPrivateTextShadowBlur;
        delete currentPoint.pointPrivateTextShadowColor;
    }
</script>

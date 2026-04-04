<div class="color-var-field">
    {#if isVarMode}
        <div class="var-input-row">
            <input
                type="text"
                bind:value={expression}
                placeholder="e.g. {'{/color_var/}'}"
                class="var-expression-input"
            />
            <button class="var-toggle-btn active" onclick={toggleVarMode} title="Switch to picker mode" aria-label="Switch to picker mode">
                <i class="mdi mdi-code-braces-box"></i>
            </button>
        </div>
    {:else}
        <div class="color-picker-row">
            <div
                class="picker-host {isGradientMode ? 'is-gradient' : 'is-picker'}"
                style={`--cvf-picker-width:${Math.max(220, pickerFrameWidth)}px; --cvf-picker-height:${Math.max(240, pickerFrameHeight)}px;`}
            >
                {#if isGradientMode}
                    <div class="gradient-box">
                        {#if shadowCssMode}
                            <div class="gradient-control gradient-css-control shadow-css-control">
                                <div class="gradient-control-head">
                                    <span class="gradient-label">{shadowCssLabel}</span>
                                    <button
                                        class="var-toggle-btn mini {gradientParamsExprMode ? 'active' : ''}"
                                        onclick={() => toggleGradientExprMode('params')}
                                        title={gradientParamsExprMode ? 'Use fixed shadow CSS' : 'Use expression for shadow CSS'}
                                        aria-label={gradientParamsExprMode ? 'Use fixed shadow CSS' : 'Use expression for shadow CSS'}
                                    >
                                        <i class={gradientParamsExprMode ? 'mdi mdi-code-braces-box' : 'mdi mdi-code-braces'}></i>
                                    </button>
                                </div>
                                {#if gradientParamsExprMode}
                                    <textarea
                                        bind:value={gradientParamsExpression}
                                        class="gradient-textarea"
                                        placeholder="e.g. {'{/shadow_css/}'}"
                                        oninput={commitGradientBindings}
                                    ></textarea>
                                {:else}
                                    <textarea
                                        bind:value={gradientParams}
                                        class="gradient-textarea"
                                        placeholder={shadowCssPlaceholder}
                                        oninput={commitGradientBindings}
                                    ></textarea>
                                {/if}
                            </div>
                        {:else}
                            <div class="gradient-control">
                                <div class="gradient-control-head">
                                    <span class="gradient-label">Gradient Type</span>
                                    <button
                                        class="var-toggle-btn mini {gradientTypeExprMode ? 'active' : ''}"
                                        onclick={() => toggleGradientExprMode('type')}
                                        title={gradientTypeExprMode ? 'Use fixed gradient type' : 'Use expression for gradient type'}
                                        aria-label={gradientTypeExprMode ? 'Use fixed gradient type' : 'Use expression for gradient type'}
                                    >
                                        <i class={gradientTypeExprMode ? 'mdi mdi-code-braces-box' : 'mdi mdi-code-braces'}></i>
                                    </button>
                                </div>
                                {#if gradientTypeExprMode}
                                    <input
                                        type="text"
                                        bind:value={gradientTypeExpression}
                                        class="gradient-input gradient-single-line"
                                        placeholder="e.g. {'{/gradient_type/}'}"
                                        oninput={commitGradientBindings}
                                    />
                                {:else}
                                    <select bind:value={gradientType} class="gradient-select gradient-single-line" onchange={commitGradientBindings}>
                                        {#each gradientTypeOptions as type}
                                            <option value={type}>{type}</option>
                                        {/each}
                                    </select>
                                {/if}
                            </div>
                            <div class="gradient-control gradient-css-control">
                                <div class="gradient-control-head">
                                    <span class="gradient-label">Gradient CSS</span>
                                    <button
                                        class="var-toggle-btn mini {gradientParamsExprMode ? 'active' : ''}"
                                        onclick={() => toggleGradientExprMode('params')}
                                        title={gradientParamsExprMode ? 'Use fixed gradient CSS' : 'Use expression for gradient CSS'}
                                        aria-label={gradientParamsExprMode ? 'Use fixed gradient CSS' : 'Use expression for gradient CSS'}
                                    >
                                        <i class={gradientParamsExprMode ? 'mdi mdi-code-braces-box' : 'mdi mdi-code-braces'}></i>
                                    </button>
                                </div>
                                {#if gradientParamsExprMode}
                                    <textarea
                                        bind:value={gradientParamsExpression}
                                        class="gradient-textarea"
                                        placeholder="e.g. {'{/gradient_params/}'}"
                                        oninput={commitGradientBindings}
                                    ></textarea>
                                {:else}
                                    <textarea
                                        bind:value={gradientParams}
                                        class="gradient-textarea"
                                        placeholder="to bottom, red, yellow"
                                        oninput={commitGradientBindings}
                                    ></textarea>
                                {/if}
                            </div>
                        {/if}
                        <button
                            class="mode-toggle-btn inside"
                            onclick={toggleGradientMode}
                            title="Switch to color picker"
                            aria-label="Switch to color picker"
                        >
                            <i class="mdi mdi-palette"></i>
                        </button>
                    </div>
                {:else}
                    <div class="picker-measure" bind:this={pickerMeasureEl}>
                        <ColorPicker
                            bind:hex={value}
                            {components}
                            {sliderDirection}
                            {isDialog}
                            textInputExtraAction={{
                                icon: 'mdi mdi-gradient-horizontal',
                                title: disableGradientMode
                                    ? (shadowCssMode ? 'Shadow CSS mode is disabled for this field' : 'Gradient mode is disabled for this field')
                                    : (shadowCssMode ? 'Switch to shadow CSS mode' : 'Switch to gradient mode'),
                                ariaLabel: disableGradientMode
                                    ? (shadowCssMode ? 'Shadow CSS mode is disabled for this field' : 'Gradient mode is disabled for this field')
                                    : (shadowCssMode ? 'Switch to shadow CSS mode' : 'Switch to gradient mode'),
                                disabled: disableGradientMode,
                                onClick: toggleGradientMode
                            }}
                        />
                    </div>
                {/if}
            </div>
            <button
                class="var-toggle-btn expression-toggle {isGradientMode ? 'is-hidden' : ''}"
                onclick={toggleVarMode}
                title="Switch to variable expression"
                aria-label="Switch to variable expression"
            >
                <i class="mdi mdi-code-braces"></i>
            </button>
        </div>
    {/if}
</div>

<script lang="ts">
    import ColorPicker, { ChromeVariant } from '$lib/custom/svelte-awesome-color-picker';

    const gradientTypeOptions = [
        'linear-gradient',
        'repeating-linear-gradient',
        'radial-gradient',
        'repeating-radial-gradient',
        'conic-gradient',
        'repeating-conic-gradient'
    ] as const;
    const gradientTypeSet = new Set<string>(gradientTypeOptions);
    const gradientExprPrefix = '@iccGradient:';

    type SliderDir = 'horizontal' | 'vertical';
    type GradientExprPart = { mode: 'value' | 'expr'; value: string };
    type GradientExprPayload = { type: GradientExprPart; params: GradientExprPart };

    let {
        value = $bindable('#000000'),
        expression = $bindable(''),
        components = ChromeVariant,
        sliderDirection = 'horizontal',
        isDialog = false,
        disableGradientMode = false,
        shadowCssMode = false,
        shadowCssEnabled = $bindable(false),
        shadowCssEnabledExpression = $bindable(''),
        shadowCssValue = $bindable(''),
        shadowCssExpression = $bindable(''),
        shadowCssLabel = 'Shadow CSS',
        shadowCssPlaceholder = '0 8px 16px rgba(0,0,0,0.35)'
    }: {
        value: string;
        expression: string;
        components?: any;
        sliderDirection?: SliderDir;
        isDialog?: boolean;
        disableGradientMode?: boolean;
        shadowCssMode?: boolean;
        shadowCssEnabled?: boolean;
        shadowCssEnabledExpression?: string;
        shadowCssValue?: string;
        shadowCssExpression?: string;
        shadowCssLabel?: string;
        shadowCssPlaceholder?: string;
    } = $props();

    let isVarMode = $state(false);
    let isGradientMode = $state(false);
    let gradientType = $state<string>('linear-gradient');
    let gradientParams = $state<string>('to bottom, #ff0000, #ffff00');
    let gradientTypeExprMode = $state(false);
    let gradientTypeExpression = $state('');
    let gradientParamsExprMode = $state(false);
    let gradientParamsExpression = $state('');
    let lastSolidColor = $state<string>('#000000');
    let suppressExternalSync = $state(false);
    let pickerMeasureEl = $state<HTMLDivElement | undefined>(undefined);
    let pickerFrameWidth = $state(260);
    let pickerFrameHeight = $state(322);

    function normalizeGradientType(typeValue?: string): string {
        const raw = String(typeValue ?? '').trim().toLowerCase();
        return gradientTypeSet.has(raw) ? raw : 'linear-gradient';
    }

    function parseGradientValue(rawValue?: string) {
        const valueText = String(rawValue ?? '').trim();
        const match = valueText.match(/^([a-z-]+)\(([\s\S]*)\)$/i);
        if (!match) return null;
        const type = normalizeGradientType(match[1]);
        if (!gradientTypeSet.has(type)) return null;
        return {
            type,
            params: String(match[2] ?? '')
        };
    }

    function composeGradientValue(typeValue: string, paramsValue: string): string {
        return `${normalizeGradientType(typeValue)}(${String(paramsValue ?? '')})`;
    }

    function encodeGradientExpression(payload: GradientExprPayload): string {
        try {
            return `${gradientExprPrefix}${encodeURIComponent(JSON.stringify(payload))}`;
        } catch {
            return '';
        }
    }

    function decodeGradientExpression(rawExpr?: string): GradientExprPayload | null {
        if (typeof rawExpr !== 'string' || !rawExpr.startsWith(gradientExprPrefix)) return null;
        const encoded = rawExpr.slice(gradientExprPrefix.length);
        if (!encoded) return null;
        try {
            const parsed = JSON.parse(decodeURIComponent(encoded));
            const typeMode = parsed?.type?.mode === 'expr' ? 'expr' : 'value';
            const paramsMode = parsed?.params?.mode === 'expr' ? 'expr' : 'value';
            return {
                type: {
                    mode: typeMode,
                    value: String(parsed?.type?.value ?? '')
                },
                params: {
                    mode: paramsMode,
                    value: String(parsed?.params?.value ?? '')
                }
            };
        } catch {
            return null;
        }
    }

    function withSuppressedSync(fn: () => void) {
        suppressExternalSync = true;
        fn();
        queueMicrotask(() => {
            suppressExternalSync = false;
        });
    }

    function syncFromBindings() {
        if (disableGradientMode) {
            isGradientMode = false;
        }
        if (shadowCssMode) {
            const cssModeFromExpression = typeof shadowCssEnabledExpression === 'string' && shadowCssEnabledExpression.length > 0;
            const cssModeActive = !disableGradientMode && (!!shadowCssEnabled || cssModeFromExpression);
            if (cssModeActive) {
                const hasShadowCssExpr = typeof shadowCssExpression === 'string' && shadowCssExpression.length > 0;
                isVarMode = false;
                isGradientMode = true;
                gradientTypeExprMode = false;
                gradientTypeExpression = '';
                gradientParamsExprMode = gradientParamsExprMode || hasShadowCssExpr;
                if (hasShadowCssExpr) {
                    gradientParamsExpression = String(shadowCssExpression ?? '');
                } else if (!gradientParamsExprMode) {
                    gradientParamsExpression = '';
                }
                gradientParams = String(shadowCssValue ?? '');
                if (value) {
                    lastSolidColor = value;
                }
                return;
            }

            if (expression) {
                isVarMode = true;
                return;
            }

            isVarMode = false;
            isGradientMode = false;
            gradientTypeExprMode = false;
            gradientTypeExpression = '';
            gradientParamsExprMode = false;
            gradientParamsExpression = '';
            gradientParams = String(shadowCssValue ?? '');
            if (value) {
                lastSolidColor = value;
            }
            return;
        }

        const decodedGradientExpression = decodeGradientExpression(expression);
        if (!disableGradientMode && decodedGradientExpression) {
            isVarMode = false;
            isGradientMode = true;
            gradientTypeExprMode = decodedGradientExpression.type.mode === 'expr';
            gradientTypeExpression = decodedGradientExpression.type.mode === 'expr' ? decodedGradientExpression.type.value : '';
            gradientParamsExprMode = decodedGradientExpression.params.mode === 'expr';
            gradientParamsExpression = decodedGradientExpression.params.mode === 'expr' ? decodedGradientExpression.params.value : '';
            if (!gradientTypeExprMode) {
                gradientType = normalizeGradientType(decodedGradientExpression.type.value);
            }
            if (!gradientParamsExprMode) {
                gradientParams = String(decodedGradientExpression.params.value ?? '');
            }
            const parsedValue = parseGradientValue(value);
            if (parsedValue) {
                gradientType = parsedValue.type;
                gradientParams = parsedValue.params;
            }
            return;
        }

        if (expression) {
            isVarMode = true;
            return;
        }

        isVarMode = false;
        const parsedGradient = parseGradientValue(value);
        if (!disableGradientMode && parsedGradient) {
            isGradientMode = true;
            gradientType = parsedGradient.type;
            gradientParams = parsedGradient.params;
            gradientTypeExprMode = false;
            gradientTypeExpression = '';
            gradientParamsExprMode = false;
            gradientParamsExpression = '';
            return;
        }

        isGradientMode = false;
        gradientTypeExprMode = false;
        gradientTypeExpression = '';
        gradientParamsExprMode = false;
        gradientParamsExpression = '';
        if (value) {
            lastSolidColor = value;
        }
    }

    $effect(() => {
        value;
        expression;
        shadowCssMode;
        shadowCssEnabled;
        shadowCssEnabledExpression;
        shadowCssValue;
        shadowCssExpression;
        if (!suppressExternalSync) {
            syncFromBindings();
        }
    });

    function refreshPickerFrameSize() {
        if (!pickerMeasureEl) return;
        const pickerSurface = pickerMeasureEl.querySelector('.picker') as HTMLElement | null;
        const wrapperElement = pickerMeasureEl.querySelector('.wrapper') as HTMLElement | null;
        const measuredElement = pickerMeasureEl.querySelector('.color-picker') as HTMLElement | null;
        const widthRect = pickerSurface?.getBoundingClientRect();
        const heightRect = (wrapperElement ?? measuredElement ?? pickerMeasureEl).getBoundingClientRect();
        const nextWidth = Math.round(widthRect?.width ?? 0);
        const nextHeight = Math.round(heightRect.height);
        if (nextWidth > 0) {
            pickerFrameWidth = nextWidth;
        }
        if (nextHeight > 0) {
            pickerFrameHeight = nextHeight;
        }
    }

    $effect(() => {
        if (!pickerMeasureEl) return;
        refreshPickerFrameSize();
        if (typeof ResizeObserver === 'undefined') return;
        const observer = new ResizeObserver(() => {
            refreshPickerFrameSize();
        });
        observer.observe(pickerMeasureEl);
        return () => {
            observer.disconnect();
        };
    });

    function commitGradientBindings() {
        if (isVarMode || !isGradientMode) return;
        if (shadowCssMode) {
            withSuppressedSync(() => {
                shadowCssEnabled = true;
                shadowCssValue = String(gradientParams ?? '');
                shadowCssExpression = gradientParamsExprMode ? String(gradientParamsExpression ?? '') : '';
            });
            return;
        }

        const payload: GradientExprPayload = {
            type: {
                mode: gradientTypeExprMode ? 'expr' : 'value',
                value: gradientTypeExprMode ? gradientTypeExpression : normalizeGradientType(gradientType)
            },
            params: {
                mode: gradientParamsExprMode ? 'expr' : 'value',
                value: gradientParamsExprMode ? gradientParamsExpression : gradientParams
            }
        };

        const concreteGradient = composeGradientValue(
            normalizeGradientType(gradientType),
            String(gradientParams ?? '')
        );

        withSuppressedSync(() => {
            value = concreteGradient;
            if (gradientTypeExprMode || gradientParamsExprMode) {
                expression = encodeGradientExpression(payload);
            } else {
                expression = '';
            }
        });
    }

    function toggleGradientExprMode(target: 'type' | 'params') {
        if (shadowCssMode && target === 'type') return;
        if (target === 'type') {
            gradientTypeExprMode = !gradientTypeExprMode;
            if (!gradientTypeExprMode) {
                gradientTypeExpression = '';
            }
        } else {
            gradientParamsExprMode = !gradientParamsExprMode;
            if (!gradientParamsExprMode) {
                gradientParamsExpression = '';
            }
        }
        commitGradientBindings();
    }

    function toggleGradientMode() {
        if (isVarMode || disableGradientMode) return;
        const nextMode = !isGradientMode;
        if (nextMode) {
            refreshPickerFrameSize();
            queueMicrotask(refreshPickerFrameSize);
        }
        isGradientMode = nextMode;
        if (shadowCssMode) {
            if (nextMode) {
                const hasShadowCssExpr = typeof shadowCssExpression === 'string' && shadowCssExpression.length > 0;
                gradientTypeExprMode = false;
                gradientTypeExpression = '';
                gradientParamsExprMode = gradientParamsExprMode || hasShadowCssExpr;
                if (hasShadowCssExpr) {
                    gradientParamsExpression = String(shadowCssExpression ?? '');
                } else if (!gradientParamsExprMode) {
                    gradientParamsExpression = '';
                }
                gradientParams = String(shadowCssValue ?? '');
                commitGradientBindings();
                return;
            }

            gradientTypeExprMode = false;
            gradientTypeExpression = '';
            gradientParamsExprMode = false;
            gradientParamsExpression = '';
            withSuppressedSync(() => {
                shadowCssEnabled = false;
                shadowCssEnabledExpression = '';
            });
            return;
        }
        if (nextMode) {
            const parsedGradient = parseGradientValue(value);
            if (parsedGradient) {
                gradientType = parsedGradient.type;
                gradientParams = parsedGradient.params;
            } else {
                gradientType = 'linear-gradient';
                gradientParams = `to bottom, ${lastSolidColor || '#000000'}, ${lastSolidColor || '#000000'}`;
            }
            gradientTypeExprMode = false;
            gradientTypeExpression = '';
            gradientParamsExprMode = false;
            gradientParamsExpression = '';
            commitGradientBindings();
            return;
        }

        gradientTypeExprMode = false;
        gradientTypeExpression = '';
        gradientParamsExprMode = false;
        gradientParamsExpression = '';
        withSuppressedSync(() => {
            expression = '';
            value = lastSolidColor || '#000000';
        });
    }

    function toggleVarMode() {
        const nextMode = !isVarMode;
        isVarMode = nextMode;

        if (!nextMode) {
            withSuppressedSync(() => {
                expression = '';
            });
            syncFromBindings();
            return;
        }

        withSuppressedSync(() => {
            if (!expression && value) {
                expression = value;
            }
        });
    }
</script>

<style>
.color-var-field {
        display: flex;
        width: 100%;
        margin: 4px 0;
    }
    .var-input-row {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
    }
    .color-picker-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: flex-start;
        column-gap: 4px;
        width: 100%;
        min-width: 0;
    }
    .picker-host {
        position: relative;
        flex: 0 0 min(100%, 272px);
        min-width: 0;
        width: min(100%, 272px);
        max-width: 100%;
        justify-self: center;
    }
    .picker-host.is-picker {
        flex: 0 0 min(100%, 272px);
        min-width: 0;
        width: min(100%, 272px);
    }
    .picker-host.is-gradient {
        flex: 0 0 min(100%, 272px);
        min-width: 0;
        width: min(100%, 272px);
    }
    .picker-measure {
        display: block;
        width: 100%;
        max-width: 100%;
        min-width: 0;
    }
    .picker-measure :global(.wrapper) {
        flex: 1 1 auto;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        margin: 0 !important;
        --picker-width: min(100%, 272px);
        --text-input-margin: 5px 0 6px;
        box-sizing: border-box;
    }
    .var-toggle-btn,
    .mode-toggle-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        min-width: 28px;
        border: 1px solid #ccc;
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--mdc-theme-text-secondary-on-background, #666);
        font-size: 16px;
        padding: 0;
        transition: background 0.15s, color 0.15s;
    }
    .var-toggle-btn.mini {
        width: 26px;
        height: 26px;
        min-width: 26px;
        font-size: 14px;
    }
    .var-toggle-btn:hover,
    .mode-toggle-btn:hover {
        background: var(--mdc-theme-text-hint-on-background, #eee);
        color: var(--mdc-theme-primary, #6200ee);
    }
    .var-toggle-btn.active {
        background: var(--mdc-theme-primary, #6200ee);
        color: white;
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .var-toggle-btn.expression-toggle.is-hidden {
        visibility: hidden;
        pointer-events: none;
    }
    .var-expression-input {
        flex: 1;
        padding: 8px 12px;
        border: none;
        border-bottom: 2px solid var(--mdc-theme-primary, #6200ee);
        border-radius: 4px 4px 0 0;
        font-size: 14px;
        font-family: monospace;
        background: var(--var-field-expr-bg, #f0e8f5);
        color: var(--var-field-text, inherit);
        min-width: 0;
        outline: none;
    }
    .picker-measure :global(.color-picker) {
        flex: 1 1 auto;
        max-width: 100%;
        min-width: 0;
        width: 100%;
        display: block;
    }
    .gradient-box {
        position: relative;
        width: 100%;
        height: max(322px, var(--cvf-picker-height, 322px));
        min-height: 240px;
        max-width: 100%;
        border: 1px solid var(--app-outline, rgba(0, 0, 0, 0.15));
        border-radius: 8px;
        padding: 10px 10px 42px;
        background: var(--app-card-bg, rgba(0, 0, 0, 0.02));
        display: flex;
        flex-direction: column;
        gap: 10px;
        box-sizing: border-box;
    }
    .gradient-control {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-height: 0;
    }
    .gradient-css-control {
        flex: 1 1 auto;
    }
    .gradient-control-head {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
    }
    .gradient-label {
        flex: 1 1 auto;
        font-size: 12px;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.62));
        text-align: center;
        padding-left: 28px;
    }
    .gradient-input,
    .gradient-select,
    .gradient-textarea {
        width: 100%;
        min-width: 0;
        border: 1px solid var(--app-outline, rgba(0, 0, 0, 0.24));
        border-radius: 6px;
        background: var(--app-input-bg, rgba(0, 0, 0, 0.03));
        color: var(--app-text, inherit);
        padding: 6px 8px;
        font-size: 12px;
        line-height: 1.2;
        outline: none;
        box-sizing: border-box;
    }
    .gradient-single-line {
        min-height: 34px;
    }
    .gradient-textarea {
        flex: 1 1 auto;
        min-height: 0;
        resize: none;
        overflow: auto;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
        font-family: monospace;
    }
    .gradient-input:focus,
    .gradient-select:focus,
    .gradient-textarea:focus {
        border-color: var(--mdc-theme-primary, #6200ee);
        box-shadow: 0 0 0 1px var(--mdc-theme-primary, #6200ee) inset;
    }
    .mode-toggle-btn.inside {
        position: absolute;
        z-index: 4;
        right: 10px;
        bottom: 10px;
    }
    .gradient-box .mode-toggle-btn.inside {
        background: var(--app-card-bg, rgba(0, 0, 0, 0.03));
    }
</style>

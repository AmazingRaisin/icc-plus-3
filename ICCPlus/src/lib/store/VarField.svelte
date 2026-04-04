<div class="var-field" class:var-mode={isVarMode}>
    {#if isVarMode}
        <div class="var-input-wrapper">
            <div class="var-filled-field var-expr-field">
                <input
                    type="text"
                    bind:value={() => getExpressionInputValue(), (v) => setExpressionInputValue(v)}
                    placeholder=" "
                    class="var-filled-input var-expression-input"
                />
                <span class="var-floating-label">{label ? `${label} (expr)` : 'Expression'}</span>
                <div class="var-underline var-underline-active"></div>
                <button class="var-toggle-btn" onclick={toggleMode} title="Switch to normal input" aria-label="Switch to normal input">
                    <i class="mdi mdi-code-braces-box"></i>
                </button>
            </div>
        </div>
    {:else}
        <div class="var-input-wrapper">
            {#if type === 'checkbox'}
                <div class="var-input-row">
                    <button class="var-custom-check" class:var-custom-check--on={value} onclick={() => value = !value} type="button" aria-pressed={!!value} aria-label={label}>
                        <span class="var-custom-check__box">
                            {#if value}
                                <i class="mdi mdi-check"></i>
                            {/if}
                        </span>
                        <span class="var-custom-check__label">{label}</span>
                    </button>
                    <button class="var-toggle-btn" onclick={toggleMode} title="Switch to variable expression" aria-label="Switch to variable expression">
                        <i class="mdi mdi-code-braces"></i>
                    </button>
                </div>
            {:else if type === 'select'}
                <div class="var-filled-field var-select-field" bind:this={selectFieldEl}>
                    {#if label}
                        <span class="var-select-label">{label}</span>
                    {/if}
                    <button
                        type="button"
                        class="var-filled-input var-select-input var-select-trigger"
                        class:has-label={!!label}
                        class:var-select-trigger--open={isSelectOpen}
                        onclick={() => isSelectOpen = !isSelectOpen}
                        aria-haspopup="listbox"
                        aria-expanded={isSelectOpen}
                    >
                        <span class="var-select-trigger__text">{selectedOptionLabel}</span>
                        <i class="mdi mdi-menu-down var-select-trigger__icon"></i>
                    </button>
                    {#if isSelectOpen}
                        <div class="var-select-menu" role="listbox">
                            {#each options as opt}
                                <button
                                    type="button"
                                    class="var-select-option"
                                    class:var-select-option--selected={String(value) === String(opt.value)}
                                    onclick={() => selectOption(opt.value)}
                                >
                                    {opt.label}
                                </button>
                            {/each}
                        </div>
                    {/if}
                    <div class="var-underline"></div>
                    <button class="var-toggle-btn" onclick={toggleMode} title="Switch to variable expression" aria-label="Switch to variable expression">
                        <i class="mdi mdi-code-braces"></i>
                    </button>
                </div>
            {:else if type === 'number'}
                <div class="var-filled-field var-number-field">
                    <button class="var-number-btn var-number-btn--minus" onclick={() => value = (value as number) - 1} type="button" aria-label="Decrease">
                        <i class="mdi mdi-minus"></i>
                    </button>
                    <input
                        type="number"
                        bind:value={() => value as number, (v) => value = v}
                        class="var-filled-input var-number-input"
                        placeholder=" "
                    />
                    {#if label}<span class="var-floating-label var-number-label">{label}</span>{/if}
                    <div class="var-underline"></div>
                    <button class="var-number-btn var-number-btn--plus" onclick={() => value = (value as number) + 1} type="button" aria-label="Increase">
                        <i class="mdi mdi-plus"></i>
                    </button>
                    <button class="var-toggle-btn" onclick={toggleMode} title="Switch to variable expression" aria-label="Switch to variable expression">
                        <i class="mdi mdi-code-braces"></i>
                    </button>
                </div>
            {:else}
                <div class="var-filled-field">
                    <input
                        type="text"
                        bind:value={() => value as string, (v) => value = v}
                        class="var-filled-input"
                        placeholder=" "
                    />
                    {#if label}<span class="var-floating-label">{label}</span>{/if}
                    <div class="var-underline"></div>
                    <button class="var-toggle-btn" onclick={toggleMode} title="Switch to variable expression" aria-label="Switch to variable expression">
                        <i class="mdi mdi-code-braces"></i>
                    </button>
                </div>
            {/if}
        </div>
    {/if}
</div>

<script lang="ts">
    type SelectOption = { value: string | number; label: string };

    let {
        value = $bindable(),
        expression = $bindable(''),
        type = 'number',
        label = '',
        placeholder = '',
        options = []
    }: {
        value: any;
        expression: string;
        type?: 'checkbox' | 'select' | 'number' | 'text';
        label?: string;
        placeholder?: string;
        options?: SelectOption[];
    } = $props();

    let isVarMode = $state(!!expression);
    let isExpressionPlaceholder = $state(false);
    let placeholderExpressionSeed = $state('');
    let isSelectOpen = $state(false);
    let selectFieldEl: HTMLDivElement | undefined = $state();
    let selectedOptionLabel = $derived.by(() => {
        const match = options.find((opt) => String(opt.value) === String(value));
        return match?.label ?? '';
    });

    // On re-mount, bound props may arrive after local init.
    // If an expression exists, ensure the UI reflects expression mode.
    $effect(() => {
        if (expression) {
            isVarMode = true;
            // Keep visual-empty mode only when the parent still holds the same placeholder seed
            // we intentionally wrote during a backspace-to-empty action.
            if (isExpressionPlaceholder && expression === placeholderExpressionSeed) {
                return;
            }
            isExpressionPlaceholder = false;
            placeholderExpressionSeed = '';
        } else {
            // Parent cleared the expression key: return this field to normal mode.
            isVarMode = false;
            isExpressionPlaceholder = false;
            placeholderExpressionSeed = '';
        }
    });

    $effect(() => {
        if (type !== 'select' || options.length === 0) return;
        const hasMatch = options.some((opt) => String(opt.value) === String(value));
        if (!hasMatch) {
            value = options[0].value;
        }
    });

    $effect(() => {
        if (!isSelectOpen || type !== 'select') {
            return;
        }

        const onPointerDown = (event: PointerEvent) => {
            if (!selectFieldEl) return;
            const target = event.target as Node | null;
            if (!target || selectFieldEl.contains(target)) return;
            isSelectOpen = false;
        };

        window.addEventListener('pointerdown', onPointerDown);
        return () => {
            window.removeEventListener('pointerdown', onPointerDown);
        };
    });

    function selectOption(nextValue: string | number) {
        value = nextValue;
        isSelectOpen = false;
    }

    function getExpressionInputValue(): string {
        return isExpressionPlaceholder ? '' : expression;
    }

    function setExpressionInputValue(next: string) {
        if (next === '') {
            // Keep expression-mode key alive for parent UIs while allowing a visually empty field.
            const seed = buildExpressionSeed();
            expression = seed;
            placeholderExpressionSeed = seed;
            isExpressionPlaceholder = true;
            return;
        }
        expression = next;
        isExpressionPlaceholder = false;
        placeholderExpressionSeed = '';
    }

    function buildExpressionSeed(): string {
        if (type === 'checkbox') {
            return value ? '1' : '0';
        }
        if (type === 'select') {
            const optionIndex = options.findIndex((opt) => String(opt.value) === String(value));
            if (optionIndex >= 0) return `${optionIndex}`;
            if (typeof value === 'number' && Number.isFinite(value)) return `${value}`;
            if (typeof value === 'string' && value !== '') return value;
            return '0';
        }
        if (type === 'number') {
            const n = Number(value);
            return Number.isFinite(n) ? `${n}` : '0';
        }

        const text = `${value ?? ''}`;
        return text !== '' ? text : '""';
    }

    function toggleMode() {
        const nextMode = !isVarMode;
        isVarMode = nextMode;

        if (!nextMode) {
            // Exiting expression mode should clear the expression so mode persists after re-open.
            expression = '';
            isExpressionPlaceholder = false;
            placeholderExpressionSeed = '';
            return;
        }

        // Seed an initial expression for empty fields so expression mode can persist after re-open.
        if (!expression) {
            const seed = buildExpressionSeed();
            expression = seed;
            placeholderExpressionSeed = seed;
            isExpressionPlaceholder = true;
        } else {
            isExpressionPlaceholder = false;
            placeholderExpressionSeed = '';
        }
    }
</script>

<style>
    .var-field {
        display: flex;
        align-items: flex-start;
        width: 100%;
        margin-bottom: 4px;
    }
    .var-input-wrapper {
        display: flex;
        flex-direction: column;
        width: 100%;
    }
    .var-input-row {
        display: flex;
        align-items: center;
        gap: 4px;
        width: 100%;
        position: relative;
        min-height: 36px;
        padding-right: 36px;
    }
    /* Filled field container (matches SMUI filled textfield) */
    .var-filled-field {
        position: relative;
        background: var(--var-field-bg, var(--app-input-bg, #f5f5f5));
        border-radius: 4px 4px 0 0;
        height: 56px;
        display: flex;
        align-items: center;
        width: 100%;
    }
    .var-expr-field {
        background: var(--var-field-expr-bg, #f0e8f5);
    }
    .var-filled-input {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 36px;
        padding: 20px 12px 6px;
        background: transparent;
        border: none;
        outline: none;
        font-size: 14px;
        width: calc(100% - 36px);
        color: var(--var-field-text, var(--app-text, inherit));
        box-sizing: border-box;
    }
    .var-expression-input {
        font-family: monospace;
    }
    /* Floating label */
    .var-floating-label {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
        color: var(--var-field-label, var(--app-text-secondary, rgba(0, 0, 0, 0.6)));
        pointer-events: none;
        transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), font-size 150ms cubic-bezier(0.4, 0, 0.2, 1);
        transform-origin: left top;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        right: 36px;
    }
    .var-filled-input:focus ~ .var-floating-label,
    .var-filled-input:not(:placeholder-shown) ~ .var-floating-label {
        transform: translateY(-130%);
        font-size: 12px;
    }
    /* Underline */
    .var-underline {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: var(--var-field-border, var(--app-border, rgba(0, 0, 0, 0.42)));
        transition: height 150ms;
    }
    .var-underline-active {
        height: 2px;
        background: var(--mdc-theme-primary, #6200ee);
    }
    .var-filled-input:focus ~ .var-underline {
        height: 2px;
        background: var(--mdc-theme-primary, #6200ee);
    }
    /* Select field */
    .var-select-field {
        height: auto;
        min-height: 56px;
        flex-direction: column;
        align-items: stretch;
        justify-content: flex-end;
    }
    .var-select-label {
        position: absolute;
        left: 12px;
        top: 8px;
        font-size: 12px;
        color: var(--var-field-label, rgba(0, 0, 0, 0.6));
        pointer-events: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        right: 36px;
    }
    .var-select-input {
        position: relative;
        padding: 20px 12px 6px;
        background: transparent;
        border: none;
        outline: none;
        font-size: 14px;
        width: calc(100% - 36px);
        color: var(--var-field-text, var(--app-text, inherit));
        cursor: pointer;
    }
    .var-select-input:not(.has-label) {
        padding: 8px 12px;
    }
    .var-select-trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        text-align: left;
        font-family: inherit;
    }
    .var-select-trigger__text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .var-select-trigger__icon {
        font-size: 18px;
        color: var(--var-field-label, var(--app-text-secondary, rgba(0, 0, 0, 0.6)));
        transition: transform 120ms ease;
    }
    .var-select-trigger--open .var-select-trigger__icon {
        transform: rotate(180deg);
    }
    .var-select-menu {
        position: absolute;
        left: 0;
        right: 36px;
        top: calc(100% + 2px);
        z-index: 20;
        max-height: 220px;
        overflow: auto;
        border-radius: 4px;
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.2));
        background: var(--app-native-option-bg, var(--app-card-bg, #fff));
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.22);
        padding: 4px 0;
    }
    .var-select-option {
        width: 100%;
        border: none;
        background: transparent;
        color: var(--app-native-option-text, var(--app-text, rgba(0, 0, 0, 0.87)));
        text-align: left;
        padding: 8px 12px;
        font-size: 14px;
        cursor: pointer;
    }
    .var-select-option:hover,
    .var-select-option:focus {
        background: var(--app-option-active-bg, var(--app-input-hover-bg, #ececec));
        color: var(--app-option-active-text, var(--app-text, rgba(0, 0, 0, 0.87)));
        outline: none;
    }
    .var-select-option--selected {
        background: var(--app-input-hover-bg, rgba(0, 0, 0, 0.08));
    }
    /* Toggle button */
    .var-toggle-btn {
        position: absolute;
        right: 4px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        min-width: 28px;
        border: 1px solid var(--var-field-border, var(--app-border, #ccc));
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--var-field-label, var(--app-text-secondary, #666));
        font-size: 16px;
        padding: 0;
        transition: background 0.15s, color 0.15s;
        z-index: 1;
    }
    .var-toggle-btn:hover {
        background: var(--var-field-border, var(--app-input-hover-bg, #eee));
        color: var(--mdc-theme-primary, #6200ee);
    }
    .var-mode .var-toggle-btn {
        background: var(--mdc-theme-primary, #6200ee);
        color: white;
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    /* Checkbox */
    .var-checkbox-label {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        flex: 1;
        padding-left: 4px;
        color: var(--var-field-text, var(--app-text, inherit));
        overflow: hidden;
        min-width: 0;
    }
    .var-checkbox-label span {
        overflow: hidden;
        text-overflow: ellipsis;
        word-wrap: break-word;
        overflow-wrap: break-word;
    }
    /* Custom styled checkbox */
    .var-custom-check {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
        flex: 1;
        min-width: 0;
        color: var(--var-field-text, var(--app-text, inherit));
        font-size: 14px;
        text-align: left;
    }
    .var-custom-check__box {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        min-width: 22px;
        height: 22px;
        border: 2px solid var(--var-field-border, var(--app-border, rgba(0,0,0,0.42)));
        border-radius: 4px;
        background: transparent;
        transition: background 0.15s, border-color 0.15s;
        font-size: 16px;
        color: #fff;
        margin-top: 1px;
    }
    .var-custom-check--on .var-custom-check__box {
        background: var(--mdc-theme-primary, #6200ee);
        border-color: var(--mdc-theme-primary, #6200ee);
    }
    .var-custom-check__label {
        overflow: hidden;
        text-overflow: ellipsis;
        word-wrap: break-word;
        overflow-wrap: break-word;
        text-align: left;
    }
    /* Number field with +/- buttons */
    .var-number-field {
        padding-left: 36px;
    }
    .var-number-btn {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        min-width: 28px;
        border: 1px solid var(--var-field-border, var(--app-border, #ccc));
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--var-field-label, var(--app-text-secondary, #666));
        font-size: 16px;
        padding: 0;
        transition: background 0.15s, color 0.15s;
        z-index: 1;
    }
    .var-number-btn:hover {
        background: var(--var-field-border, var(--app-input-hover-bg, #eee));
        color: var(--mdc-theme-primary, #6200ee);
    }
    .var-number-btn--minus {
        left: 4px;
    }
    .var-number-btn--plus {
        right: 36px;
    }
    .var-number-input {
        text-align: left;
        left: 36px;
        right: 68px;
        width: auto;
        padding-left: 8px;
        padding-right: 4px;
    }
    .var-number-label {
        left: 44px;
        right: 68px;
        text-align: left;
    }
    /* Hide native number input spinners */
    .var-number-input::-webkit-outer-spin-button,
    .var-number-input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }
    .var-number-input[type=number] {
        -moz-appearance: textfield;
    }
</style>

<svelte:options runes />

<div
  bind:this={element}
  use:useActions={use}
  class={classMap({
    'smui-chip-input': true,
    'smui-chip-input--disabled': disabled,
    [className]: true,
  })}
  {...exclude(restProps, [
    'chipSet$',
    'chip$',
    'chipText$',
    'chipTrailingAction$',
    'autocomplete$',
    'textfield$',
    'label$',
    'input$',
    'loading$',
    'ripple$',
  ])}
>
  <div class="d-row w-100 justify-content-between">
    <Set
      bind:chips
      class={classMap({
        [chipSet$class]: true,
        'smui-chip-input__chip-set': true,
        'smui-chip-input__chip-set--has-chips': chips.length > 0,
        'smui-chip-input__chip-set--empty': chips.length === 0,
        'smui-chip-input__chip-set--collapsed': chips.length > 0 && !isExpanded,
        'smui-chip-input__chip-set--expanded': chips.length > 0 && isExpanded,
        'align-items-center': true,
        'flex-nowrap': !isExpanded
      })}
      input
      nonInteractive={disabled}
      {...chipSetProps}
      {...prefixFilter(restProps, 'chipSet$')}
    >
      {#snippet chip(chip)}
        <Chip
          {chip}
          {...prefixFilter(restProps, 'chip$')}
          onSMUIChipInteraction={(e) => {
            //handleChipInteraction(chip);
            restProps.chip$onSMUIChipInteraction?.(e);
          }}
          onSMUIChipRemoval={(e) => {
            handleChipRemoval(chip);
            restProps.chip$onSMUIChipRemoval?.(e);
          }}
          class="mdc-chip--small"
        >
          <ChipText {...prefixFilter(restProps, 'chipText$')}
            >{getChipLabel(chip)}</ChipText
          >
          <TrailingAction {...prefixFilter(restProps, 'chipTrailingAction$')}>
            {@render chipTrailingAction?.()}
          </TrailingAction>
        </Chip>
      {/snippet}
    </Set>
    {#if chips.length > 1}
      <div class="smui-chip-input__toggle-wrap">
        <IconButton class="smui-chip-input__toggle-btn" toggle pressed={isExpanded} onclick={() => isExpanded = !isExpanded} size="button">
            <Icon class="mdi mdi-chevron-up" on></Icon>
            <Icon class="mdi mdi-chevron-down"></Icon>
        </IconButton>
      </div>
    {/if}
  </div>
  <Autocomplete
    bind:this={autocomplete}
    class={classMap({
      [autocomplete$class]: true,
      'smui-chip-input__autocomplete': true,
    })}
    combobox={autocomplete$combobox}
    showMenuWithNoInput={false}
    bind:value
    bind:text
    multiple={autocomplete$multiple}
    multipleValue={autocomplete$multipleValue}
    parentElement={element}
    {...prefixFilter(restProps, 'autocomplete$')}
    onSMUIAutocompleteSelected={(e) => {
      handleAutocompleteSelected(e);
      restProps.autocomplete$onSMUIAutocompleteSelected?.(e);
    }}
    onSMUIAutocompleteDeselected={(e) => {
      restProps.autocomplete$onSMUIAutocompleteDeselected?.(e);
    }}
    onfocusout={(e) => {
      handleAutocompleteFocusout(e);
      restProps.autocomplete$onfocusout?.(e);
    }}
  >
    <Textfield
      class={classMap({
        [textfield$class]: true,
        'smui-chip-input__textfield': true,
      })}
      {input}
      {floatingLabel}
      {lineRipple}
      {...prefixFilter(restProps, 'textfield$')}
    >
      {#snippet label()}
        <FloatingLabel
          bind:this={floatingLabel}
          {...prefixFilter(restProps, 'label$')}
          >{@render labelSnippet?.()}</FloatingLabel
        >
      {/snippet}
      <Input
        bind:this={input}
        bind:value={text}
        {...prefixFilter(restProps, 'input$')}
        onkeydown={(e) => {
          handleInputKeydown(e);
          restProps.input$onkeydown?.(e);
        }}
      />
    </Textfield>
    {#snippet loading()}
      <ListText
        class={classMap({
          [loading$class]: true,
          'smui-chip-input__loading': true,
        })}
        {...prefixFilter(restProps, 'loading$')}
      >
        {@render loading?.()}
      </ListText>
    {/snippet}
  </Autocomplete>
  <LineRipple bind:this={lineRipple} {...prefixFilter(restProps, 'ripple$')} />
</div>

<script lang="ts">
  import { type ComponentProps, type Snippet } from 'svelte';
  import type { SmuiAttrs } from '@smui/common';
  import type { ActionArray } from '@smui/common/internal';
  import {
    classMap,
    exclude,
    prefixFilter,
    useActions,
    dispatch,
  } from '@smui/common/internal';
  import Autocomplete from '$lib/custom/autocomplete';
  import Textfield, { Input } from '@smui/textfield';
  import FloatingLabel from '@smui/floating-label';
  import LineRipple from '@smui/line-ripple';
  import Chip, { Set, TrailingAction, Text as ChipText } from '@smui/chips';
  import { Text as ListText } from '@smui/list';
  import IconButton, { Icon } from '@smui/icon-button';

  type OwnProps = {
    /**
     * An array of Action or [Action, ActionProps] to be applied to the element.
     */
    use?: ActionArray;
    /**
     * A space separated list of CSS classes.
     */
    class?: string;
    /**
     * An array of chip objects.
     */
    chips: any[];
    /**
     * Function that takes a chip object and returns a unique string.
     *
     * If your chips are strings or convert to unique strings (like numbers),
     * you don't need this.
     */
    key?: (chip: any) => string;
    /**
     * Get the label that will go on the chip itself.
     */
    getChipLabel?: (chip: any) => string;
    /**
     * Get the text that will go in the autocomplete when the chip is clicked.
     */
    getChipText?: (chip: any) => string;
    /**
     * The value of the autocomplete input.
     */
    value: any;
    /**
     * The text of the autocomplete input.
     */
    text?: any;
    /**
     * Whether the input is disabled.
     */
    disabled?: boolean;
    /**
     * The keys that result in a chip being added when pressed.
     */
    addChipKeys?: string[];
    /**
     * A space separated list of CSS classes.
     */
    chipSet$class?: string;
    /**
     * A space separated list of CSS classes.
     */
    autocomplete$class?: string;
    /**
     * Allow the user to enter their own value as well as pick from the options.
     */
    autocomplete$combobox?: boolean;
    /**
     * A space separated list of CSS classes.
     */
    textfield$class?: string;
    /**
     * A space separated list of CSS classes.
     */
    loading$class?: string;

    /**
     * A spot for the chips' trailing action.
     */
    chipTrailingAction?: Snippet;
    /**
     * A spot for the label.
     */
    label?: Snippet;
    /**
     * A spot for the item text when the results are loading.
     */
    loading?: Snippet;
    autocomplete$multiple?: boolean;
    autocomplete$multipleValue?: string[];
    inputLabel?: string;
  };
  let {
    use = [],
    class: className = '',
    chips = $bindable(),
    key,
    getChipLabel = (chip: any) => `${chip}`,
    getChipText = (chip: any) => `${chip}`,
    value = $bindable(),
    text = $bindable(''),
    disabled = false,
    addChipKeys = [','],
    chipSet$class = '',
    autocomplete$class = '',
    autocomplete$combobox = false,
    textfield$class = '',
    loading$class = '',
    chipTrailingAction,
    label: labelSnippet,
    loading,
    autocomplete$multiple = false,
    autocomplete$multipleValue,
    ...restProps
  }: OwnProps &
    SmuiAttrs<'div', keyof OwnProps> & {
      [k in keyof ComponentProps<
        typeof Set
      > as `chipSet\$${k}`]?: ComponentProps<typeof Set>[k];
    } & {
      [k in keyof ComponentProps<typeof Chip> as `chip\$${k}`]?: ComponentProps<
        typeof Chip
      >[k];
    } & {
      [k in keyof ComponentProps<
        typeof ChipText
      > as `chipText\$${k}`]?: ComponentProps<typeof ChipText>[k];
    } & {
      [k in keyof ComponentProps<
        typeof TrailingAction
      > as `chipTrailingAction\$${k}`]?: ComponentProps<
        typeof TrailingAction
      >[k];
    } & {
      [k in keyof ComponentProps<
        typeof Autocomplete
      > as `autocomplete\$${k}`]?: ComponentProps<typeof Autocomplete>[k];
    } & {
      [k in keyof ComponentProps<
        typeof Textfield
      > as `textfield\$${k}`]?: ComponentProps<typeof Textfield>[k];
    } & {
      [k in keyof ComponentProps<
        typeof FloatingLabel
      > as `label\$${k}`]?: ComponentProps<typeof FloatingLabel>[k];
    } & {
      [k in keyof ComponentProps<
        typeof Input
      > as `input\$${k}`]?: ComponentProps<typeof Input>[k];
    } & {
      [k in keyof ComponentProps<
        typeof ListText
      > as `loading\$${k}`]?: ComponentProps<typeof ListText>[k];
    } & {
      [k in keyof ComponentProps<
        typeof LineRipple
      > as `ripple\$${k}`]?: ComponentProps<typeof LineRipple>[k];
    } & {
      chipSet$chips?: never;
      chipSet$chip?: never;
      chipSet$key?: never;
      chipSet$input?: never;
      chipSet$nonInteractive?: never;
      chip$chip?: never;
      autocomplete$value?: never;
      autocomplete$text?: never;
      textfield$input?: never;
      textfield$floatingLabel?: never;
      textfield$lineRipple?: never;
      input$value?: never;
    } = $props();

  let element: HTMLDivElement = $state(document.createElement('div'));
  let autocomplete: Autocomplete | undefined = $state();
  let input: Input | undefined = $state();
  let floatingLabel: FloatingLabel | undefined = $state();
  let lineRipple: LineRipple | undefined = $state();
  let isExpanded: boolean = $state(false);

  let previousValue = value;
  $effect(() => {
    if (previousValue !== value) {
      if (previousValue && value == null) {
        text = '';
      }
      previousValue = value;
    }
  });

  $effect(() => {
    if (
      text === '' &&
      floatingLabel &&
      input &&
      document.activeElement !== input.getElement()
    ) {
      floatingLabel.float(false);
    }
  });

  const chipSetProps = $derived({
    ...(key != null ? { key } : {}),
  });

  function handleAutocompleteSelected(event: CustomEvent<any>) {
    event.preventDefault();

    // Clear the text to not trigger an entry event on blur.
    text = '';
    if (document.activeElement !== input?.getElement()) {
      floatingLabel?.float(false);
    }
    const selectEvent = dispatch(
      getElement(),
      'SMUIChipInputSelect',
      event.detail,
      { bubbles: true, cancelable: true },
    );

    if (!selectEvent.defaultPrevented) {
      if (chips.findIndex((chip) => chip === event.detail) === -1) {
        chips.push(event.detail);
      }
    }
  }

  function handleInputKeydown(event: KeyboardEvent) {
    if (
      autocomplete$combobox &&
      (event.key === 'Enter' || addChipKeys.includes(event.key)) &&
      text &&
      input?.getElement().validity.valid
    ) {
      event.preventDefault();

      const entryEvent = dispatch(
        getElement(),
        'SMUIChipInputEntry',
        { text },
        { bubbles: true, cancelable: true },
      );

      if (!entryEvent.defaultPrevented) {
        if (chips.findIndex((chip) => chip === text) === -1) {
          chips.push(text);
        }
        text = '';
      }
    }
  }

  function handleAutocompleteFocusout(event: FocusEvent) {
    if (
      !autocomplete ||
      !autocomplete.getElement() ||
      autocomplete.getElement().contains(event.relatedTarget as Node | null)
    ) {
      return;
    }

    if (autocomplete$combobox && text && input?.getElement().validity.valid) {
      const entryEvent = dispatch(
        getElement(),
        'SMUIChipInputEntry',
        { text },
        { bubbles: true, cancelable: true },
      );

      if (!entryEvent.defaultPrevented) {
        if (chips.findIndex((chip) => chip === text) === -1) {
          chips.push(text);
        }
        text = '';
        floatingLabel?.float(false);
      }
    }
  }

  function handleChipInteraction(chip: any) {
    if (!disabled) {
      chips = chips.filter((curChip) =>
        key ? key(curChip) !== key(chip) : curChip !== chip,
      );
      text = getChipText(chip);
      input?.focus();
    }
  }

  function handleChipRemoval(chip: any) {
    dispatch(getElement(), 'SMUIChipInputRemove', { chip });
  }

  export function focus() {
    input?.focus();
  }

  export function blur() {
    input?.blur();
  }

  export function getElement() {
    return element;
  }
</script>

<style>
  .smui-chip-input {
    width: 100%;
  }

  :global(.smui-chip-input__chip-set) {
    flex: 1 1 auto;
    min-width: 0;
    box-sizing: border-box;
  }

  :global(.smui-chip-input__chip-set--has-chips) {
    min-height: 34px;
    padding: 3px 6px;
    border-radius: 8px;
    border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
    background: var(--app-input-bg, var(--var-field-bg, #f5f5f5));
    gap: 4px;
  }

  :global(.smui-chip-input__chip-set--empty) {
    min-height: 0;
    padding: 0;
    border: none;
    background: transparent;
  }

  :global(.smui-chip-input__chip-set--collapsed) {
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  :global(.smui-chip-input__chip-set--collapsed::-webkit-scrollbar) {
    display: none;
    width: 0;
    height: 0;
  }

  :global(.smui-chip-input__chip-set--expanded) {
    overflow: visible;
  }

  :global(.smui-chip-input__chip-set .mdc-chip),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip) {
    background: var(--app-input-hover-bg, #ececec) !important;
    border-radius: 999px;
    color: var(--app-text, rgba(0, 0, 0, 0.87)) !important;
  }

  :global(.smui-chip-input__chip-set .mdc-chip__text),
  :global(.smui-chip-input__chip-set .mdc-chip__text-label),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip__text-label) {
    color: var(--app-text, rgba(0, 0, 0, 0.87)) !important;
  }

  :global(.smui-chip-input__chip-set .mdc-chip__icon--trailing),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip__icon--trailing),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip__action--trailing) {
    color: var(--app-text-secondary, rgba(0, 0, 0, 0.6)) !important;
  }

  :global(.smui-chip-input__chip-set .mdc-chip:hover),
  :global(.smui-chip-input__chip-set .mdc-chip:focus-within),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip:hover),
  :global(.smui-chip-input__chip-set .mdc-evolution-chip:focus-within) {
    background: var(--app-input-focus-bg, #dbdbdb) !important;
  }

  .smui-chip-input__toggle-wrap {
    display: flex;
    align-items: center;
    padding-left: 4px;
  }

  :global(.smui-chip-input__toggle-btn) {
    border-radius: 8px;
    background: var(--app-input-bg, var(--var-field-bg, #f5f5f5));
    color: var(--app-text, rgba(0, 0, 0, 0.87)) !important;
  }

  :global(.smui-chip-input__toggle-btn:hover),
  :global(.smui-chip-input__toggle-btn:focus-within) {
    background: var(--app-input-hover-bg, #ececec);
  }
</style>

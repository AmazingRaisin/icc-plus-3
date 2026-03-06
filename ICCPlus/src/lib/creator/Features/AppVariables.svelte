<Dialog
    bind:open
    surface$style="width: 1920px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    {#if showAll}
        <Title class="dialog-title" tabindex={0} autofocus>
            Variables
        </Title>
    {:else}
        <div class="d-row align-items-center justify-end">
            <Title class="dialog-title pe-4" tabindex={0} autofocus>
                Variables
            </Title>
            <Wrapper text="Swap Slots">
                <IconButton class="mdi mdi-swap-horizontal-bold" onclickcapture={swapCategory} disabled={curCat === category.idx}/>
            </Wrapper>
            <Select bind:value={curCat} label="Category" alwaysFloat={true}>
                {#each slots as slot, i (i)}
                    <Option value={i}>{i + 1}. {slot.name}</Option>
                {/each}
            </Select>
        </div>
    {/if}
    <Content id="dialog--variables" class="pb-2">
        <div style="position: relative; height: {$virtualizer.getTotalSize()}px; width: 100%;">
            {#each $virtualizer.getVirtualItems() as vRow (vRow.index)}
                <div class="py-3" data-index={vRow.index} use:observeResize={vRow.index} style="position: absolute; top: {vRow.start}px; width: 100%;">
                    <div class="row g-3 pb-3">
                        {#each variableRows[vRow.index] as variable, i}
                            <div class="col-xl-4 col-12">
                                <div class="point-slot">
                                    <div class="toolbar grey lighten-3 justify-space-around">
                                        <Wrapper text="Move Up">
                                            <IconButton class="mdi mdi-chevron-left" onclickcapture={() => moveVariableUp(variable, vRow.index * 3 + i)} />
                                        </Wrapper>
                                        <Wrapper text="Delete Word">
                                            <IconButton class="mdi mdi-delete-forever" onclickcapture={() => deleteVariable(variable)} />
                                        </Wrapper>
                                        <Wrapper text="Move Down">
                                            <IconButton class="mdi mdi-chevron-right" onclickcapture={() => moveVariableDown(variable, vRow.index * 3 + i)} />
                                        </Wrapper>
                                    </div>
                                    <div class="row gy-4 p-3">
                                        <div class="col-12">
                                            <CustomAutocomplete
                                                options={vCats}
                                                getOptionLabel={getCategoryLabel}
                                                bindObj={variable}
                                                bindVal="category"
                                                label="Category"
                                                toggle={true}
                                                showMenuWithNoInput={true}
                                                textfield$variant="filled"
                                                innerClass="w-100 p-0"
                                            />
                                        </div>
                                        <div class="col-sm-6 col-12">
                                            <Textfield bind:value={variable.id} onfocus={() => variableId = variable.id} onchange={() => changeVariableId(variable)} label="Id" variant="filled" />
                                        </div>
                                        <div class="col-sm-6 col-12">
                                            <Select bind:value={variable.varType} label="Type" variant="filled">
                                                <Option value="boolean">Boolean</Option>
                                                <Option value="string">String</Option>
                                                <Option value="int">Int</Option>
                                                <Option value="float">Float</Option>
                                            </Select>
                                        </div>
                                        {#if variable.varType === 'boolean'}
                                            <div class="col-12">
                                                {#if variable.isRandomInit}
                                                    <Textfield value={(variable.boolValue ?? variable.isTrue ?? false) ? 'true' : 'false'} label="Random Preview" variant="filled" disabled />
                                                {:else}
                                                    <VarField
                                                        bind:value={() => variable.boolValue ?? false, (v) => { variable.boolValue = v; variable.isTrue = v; resolveVariableExpressions(); }}
                                                        bind:expression={() => variable.valueExpression ?? '', (v) => setVariableValueExpression(variable, v)}
                                                        type="checkbox"
                                                        label="Value: {variable.boolValue ? 'true' : 'false'}"
                                                    />
                                                {/if}
                                            </div>
                                            {#if !hasValueExpression(variable)}
                                                <div class="col-12">
                                                    <FormField>
                                                        <Switch bind:checked={() => variable.isRandomInit ?? false, (e) => { variable.isRandomInit = e; }} onSMUISwitchChange={() => toggleVariableRandomInit(variable)} color="secondary" class="switch-scale" />
                                                        {#snippet label()}
                                                            Random Init (50/50 true/false)
                                                        {/snippet}
                                                    </FormField>
                                                </div>
                                            {/if}
                                        {:else if variable.varType === 'string'}
                                            <div class="col-12">
                                                {#if variable.isRandomInit}
                                                    <Textfield value={variable.stringValue ?? ''} label="Random Preview" variant="filled" disabled />
                                                {:else}
                                                    <VarField
                                                        bind:value={() => variable.stringValue ?? '', (v) => { variable.stringValue = v; resolveVariableExpressions(); }}
                                                        bind:expression={() => variable.valueExpression ?? '', (v) => setVariableValueExpression(variable, v)}
                                                        type="text"
                                                        label="String Value"
                                                        placeholder="String Value"
                                                    />
                                                {/if}
                                            </div>
                                            {#if !hasValueExpression(variable)}
                                                <div class="col-12">
                                                    <FormField>
                                                        <Switch bind:checked={() => variable.isRandomInit ?? false, (e) => { variable.isRandomInit = e; }} onSMUISwitchChange={() => toggleVariableRandomInit(variable)} color="secondary" class="switch-scale" />
                                                        {#snippet label()}
                                                            Random Init
                                                        {/snippet}
                                                    </FormField>
                                                </div>
                                            {/if}
                                            {#if variable.isRandomInit}
                                                <div class="col-12">
                                                    <Textfield
                                                        bind:value={() => getRandomStringValuesText(variable), (v) => updateRandomStringValues(variable, v)}
                                                        label="Random String Options (comma-separated)"
                                                        variant="filled"
                                                    />
                                                </div>
                                            {/if}
                                        {:else if variable.varType === 'int' || variable.varType === 'float'}
                                            <div class="col-12">
                                                {#if variable.isRandomInit}
                                                    <Textfield value={variable.numValue ?? 0} label="Random Preview" type="number" variant="filled" disabled />
                                                {:else}
                                                    <VarField
                                                        bind:value={() => variable.numValue ?? 0, (v) => { variable.numValue = v; resolveVariableExpressions(); }}
                                                        bind:expression={() => variable.valueExpression ?? '', (v) => setVariableValueExpression(variable, v)}
                                                        type="number"
                                                        label="Number Value"
                                                        placeholder="Number Value"
                                                    />
                                                {/if}
                                            </div>
                                            {#if !hasValueExpression(variable)}
                                                <div class="col-12">
                                                    <FormField>
                                                        <Switch bind:checked={() => variable.isRandomInit ?? false, (e) => { variable.isRandomInit = e; }} onSMUISwitchChange={() => toggleVariableRandomInit(variable)} color="secondary" class="switch-scale" />
                                                        {#snippet label()}
                                                            Random Init
                                                        {/snippet}
                                                    </FormField>
                                                </div>
                                            {/if}
                                            {#if !hasValueExpression(variable) && variable.isRandomInit}
                                                <div class="col-sm-6 col-12">
                                                    <VarField
                                                        bind:value={() => variable.randomMinValue ?? 0, (v) => variable.randomMinValue = v}
                                                        bind:expression={() => variable.varExpressions?.randomMinValue ?? '', (v) => { if (!variable.varExpressions) variable.varExpressions = {}; if (v) variable.varExpressions.randomMinValue = v; else delete variable.varExpressions.randomMinValue; }}
                                                        type="number"
                                                        label="Random Min"
                                                        placeholder="Random Min"
                                                    />
                                                </div>
                                                <div class="col-sm-6 col-12">
                                                    <VarField
                                                        bind:value={() => variable.randomMaxValue ?? 100, (v) => variable.randomMaxValue = v}
                                                        bind:expression={() => variable.varExpressions?.randomMaxValue ?? '', (v) => { if (!variable.varExpressions) variable.varExpressions = {}; if (v) variable.varExpressions.randomMaxValue = v; else delete variable.varExpressions.randomMaxValue; }}
                                                        type="number"
                                                        label="Random Max"
                                                        placeholder="Random Max"
                                                    />
                                                </div>
                                            {/if}
                                        {/if}
                                    </div>
                                </div>
                            </div>
                        {/each}
                        {#if vRow.index === variableRows.length - 1}
                            <div class="col-xl-4 col-12">
                                <button type="button" class="create-box col-12" style="min-height: 210px; font-size: 40px;" onclickcapture={createNewVariable} aria-label="Create New Word">
                                    <i class="mdi mdi-plus-thick"></i>
                                </button>
                            </div>
                        {/if}
                    </div>
                </div>
            {/each}
        </div>
    </Content>
    <Actions>
        <div class="container-fluid">
            <div class="row">
                <div class="col-sm-6 col-12">
                    <Button action="" onclickcapture={createNewVariable}>
                        <Label class="dialog-actions--btn">Create New Variable</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12">
                    <Button action="close">
                        <Label class="dialog-actions--btn">Close</Label>
                    </Button>
                </div>
            </div>
        </div>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import IconButton from '@smui/icon-button';
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import FormField from '@smui/form-field';
    import Switch from '@smui/switch';
    import VarField from '$lib/store/VarField.svelte';
    import { Wrapper } from '$lib/custom/tooltip';
    import { app, checkDupId, variableMap, generateVariableId, scrollToLastRow, categoryMap, resolveVariableExpressions } from '$lib/store/store.svelte';
    import type { Category, Variable, VariableType } from '$lib/store/types';
    import { createVirtualizer } from '@tanstack/svelte-virtual';
    import { onMount } from 'svelte';
    import CustomAutocomplete from '$lib/store/CustomAutocomplete.svelte';
    
    let { open, onclose, category = {idx: -1, name: '', type: 'variable'}, showAll, slots }: { open: boolean; onclose: () => void; category?: Category; showAll: boolean; slots: any } = $props();
    let variableId = '';
    let cIdx = $state(category.idx);
    let curCat = $state(category.idx);
    let catVariable = $derived(showAll ? app.variables : app.variables.filter(item => item.category === cIdx));
    let variableRows = $derived.by(() => {
        const result: any[][] = [];
        for (let i = 0; i < catVariable.length; i += 3) {
            result.push(catVariable.slice(i, i + 3));
        }
        if (result.length === 0) result.push([]);
        return result;
    });
    const rowCount = () => variableRows.length;
    let virtualListEl = $state<HTMLDivElement>(document.getElementById('dialog--variables') as HTMLDivElement);
    let virtualizer = $state(createVirtualizer({
        count: rowCount(),
        getScrollElement: () => virtualListEl,
        estimateSize: () => 252,
        overscan: 1,
        measureElement: (el) => Math.max(el.getBoundingClientRect().height, 252) //+72px
    }));
    let vCats = $derived(app.categories.filter(item => item.type === category.type).map(item => item.idx));


    onMount(() => {
        virtualListEl = document.getElementById('dialog--variables') as HTMLDivElement;
        $virtualizer.setOptions({
            getScrollElement: () => virtualListEl,
            estimateSize: () => 252,
            measureElement: (el) => Math.max(el.getBoundingClientRect().height, 252)
        });
    });

    function observeResize(el: HTMLDivElement, index: number) {

        const observer = new ResizeObserver(() => {
            $virtualizer.measureElement(el);
        });
        observer.observe(el);

        return {
            destroy() {
                observer.disconnect();
            }
        };
    }

    function hasValueExpression(variable: Variable) {
        return !!variable.valueExpression?.trim();
    }

    function setVariableValueExpression(variable: Variable, value: string) {
        if (value) {
            variable.valueExpression = value;
            delete variable.isRandomInit;
            delete variable.randomMinValue;
            delete variable.randomMaxValue;
            delete variable.randomStringValues;
        } else {
            delete variable.valueExpression;
        }
        resolveVariableExpressions();
    }

    function getRandomStringValuesText(variable: Variable) {
        return (variable.randomStringValues ?? []).join(', ');
    }

    function pickRandomStringValue(variable: Variable) {
        const values = (variable.randomStringValues ?? [])
            .map((value) => value.trim())
            .filter((value) => value !== '');

        if (values.length === 0) {
            variable.stringValue = '';
        } else {
            const index = Math.floor(Math.random() * values.length);
            variable.stringValue = values[index];
        }
        resolveVariableExpressions();
    }

    function updateRandomStringValues(variable: Variable, value: string) {
        variable.randomStringValues = value
            .split(',')
            .map((item) => item.trim())
            .filter((item) => item !== '');
        pickRandomStringValue(variable);
    }

    function toggleVariableRandomInit(variable: Variable) {
        if (variable.isRandomInit) {
            delete variable.valueExpression;
            if (variable.varType === 'string') {
                if (!Array.isArray(variable.randomStringValues)) {
                    const current = (variable.stringValue ?? '').trim();
                    variable.randomStringValues = current ? [current] : [];
                }
                pickRandomStringValue(variable);
            } else if (variable.varType === 'int' || variable.varType === 'float') {
                variable.randomMinValue = variable.randomMinValue ?? 0;
                variable.randomMaxValue = variable.randomMaxValue ?? 100;
            }
        } else {
            delete variable.isRandomInit;
            if (variable.varType === 'string') {
                delete variable.randomStringValues;
            } else if (variable.varType === 'int' || variable.varType === 'float') {
                delete variable.randomMinValue;
                delete variable.randomMaxValue;
                if (variable.varExpressions) {
                    delete variable.varExpressions.randomMinValue;
                    delete variable.varExpressions.randomMaxValue;
                }
            }
        }
        resolveVariableExpressions();
    }

    function changeVariableId(variable: Variable) {
        if (variable.id === '') {
            variable.id = variableId;
        } else {
            if (variable.id !== variableId) {
                variable.id = checkDupId(variable.id, variableMap);
                variableMap.set(variable.id, variable);
                variableMap.delete(variableId);
                variableId = variable.id;
            }
        }
    }

    function createNewVariable() {
        let id = generateVariableId(0, 4);
        app.variables.push({id: id, varType: 'boolean', isTrue: false, boolValue: false, category: cIdx});
        variableMap.set(id, app.variables[app.variables.length - 1]);

        $virtualizer.setOptions({
            count: rowCount()
        });
        scrollToLastRow($virtualizer, virtualListEl, app.variables.length - 1);
    }

    function deleteVariable(variable: Variable) {
        app.variables.splice(app.variables.indexOf(variable), 1);
        variableMap.delete(variable.id);

        $virtualizer.setOptions({
            count: rowCount()
        });
    }

    function moveVariableUp(variable: Variable, num: number) {
        if (num > 0) {
            const prevIdx = app.variables.indexOf(catVariable[num - 1]);
            const curIdx = app.variables.indexOf(variable);
            [app.variables[prevIdx], app.variables[curIdx]] = [app.variables[curIdx], app.variables[prevIdx]];
        }
    }

    function moveVariableDown(variable: Variable, num: number) {
        if (num < catVariable.length - 1) {
            const nextIdx = app.variables.indexOf(catVariable[num + 1]);
            const curIdx = app.variables.indexOf(variable);
            [app.variables[curIdx], app.variables[nextIdx]] = [app.variables[nextIdx], app.variables[curIdx]];
        }
    }

    function getCategoryLabel(idx: number) {
        const cat = categoryMap.get(`variable_${idx}`);
        if (typeof cat !== 'undefined') {
            return `${cat.idx + 1}. ${cat.name}`;
        }
        return '';
    }

    function swapCategory() {
        const cat = categoryMap.get(`${category.type}_${curCat}`);
        if (typeof cat !== 'undefined') {
            const oldVariable = app.variables.filter(item => item.category === curCat);

            for (let i = 0; i < catVariable.length; i++) {
                catVariable[i].category = curCat;
            }
            for (let i = 0; i < oldVariable.length; i++) {
                oldVariable[i].category = cIdx;
            }
            category.idx = curCat;
            cat.idx = cIdx;

            categoryMap.set(`${category.type}_${cIdx}`, cat);
            categoryMap.set(`${category.type}_${curCat}`, category);
        } else {
            const oldIdx = category.idx;

            for (let i = 0; i < catVariable.length; i++) {
                catVariable[i].category = curCat;
            }
            category.idx = curCat;
            slots[curCat].name = category.name;
            slots[curCat].stored = true;
            slots[oldIdx].name = '';
            slots[oldIdx].stored = false;
            categoryMap.set(`${category.type}_${curCat}`, category);
            categoryMap.delete(`${category.type}_${cIdx}`);
        }
        cIdx = curCat;
    }
</script>

<Dialog
    bind:open
    surface$style="width: 1920px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    {#if showAll}
        <Title class="dialog-title" tabindex={0} autofocus>
            {dialogTitle}
        </Title>
    {:else}
        <div class="d-row align-items-center justify-end">
            <Title class="dialog-title pe-4" tabindex={0} autofocus>
                {dialogTitle}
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
        <div class="variables-grid-container">
            {#each variableRows as row, rowIdx (rowIdx)}
                <div class="py-1">
                    <div class="row g-3 pb-1">
                        {#each row as variable, i}
                            <div class="col-xl-4 col-12">
                                <div class="point-slot">
                                    <div class="toolbar grey lighten-3 justify-space-around">
                                        <Wrapper text="Move Up">
                                            <IconButton class="mdi mdi-chevron-left" onclickcapture={() => moveVariableUp(variable, rowIdx * 3 + i)} />
                                        </Wrapper>
                                        <Wrapper text="Delete Word">
                                            <IconButton class="mdi mdi-delete-forever" onclickcapture={() => deleteVariable(variable)} />
                                        </Wrapper>
                                        <Wrapper text="Duplicate Variable">
                                            <IconButton class="mdi mdi-content-copy" onclickcapture={() => duplicateVariable(variable)} />
                                        </Wrapper>
                                        <Wrapper text="Move Down">
                                            <IconButton class="mdi mdi-chevron-right" onclickcapture={() => moveVariableDown(variable, rowIdx * 3 + i)} />
                                        </Wrapper>
                                    </div>
                                    <div class="row gy-3 p-3">
                                        <div class="col-md-8 col-12">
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
                                        <div class="col-md-4 col-12">
                                            <Select bind:value={variable.varType} label="Type" variant="filled">
                                                <Option value="boolean">Boolean</Option>
                                                <Option value="string">String</Option>
                                                <Option value="int">Int</Option>
                                                <Option value="float">Float</Option>
                                            </Select>
                                        </div>
                                        <div class={!hasValueExpression(variable) ? 'col-sm-6 col-12' : 'col-12'}>
                                            <Textfield
                                                bind:value={() => variable.id ?? '', (v) => variable.id = v}
                                                onfocus={() => variableId = variable.id ?? ''}
                                                onchange={() => changeVariableId(variable)}
                                                label="Id"
                                                variant="filled"
                                            />
                                        </div>
                                        {#if !hasValueExpression(variable)}
                                            <div class="col-sm-6 col-12 d-flex align-items-center">
                                                <FormField>
                                                    <Switch bind:checked={() => variable.isRandomInit ?? false, (e) => { variable.isRandomInit = e; }} onSMUISwitchChange={() => toggleVariableRandomInit(variable)} color="secondary" class="switch-scale" />
                                                    {#snippet label()}
                                                        Random Init
                                                    {/snippet}
                                                </FormField>
                                            </div>
                                        {/if}
                                        {#if variable.varType === 'boolean'}
                                            {#if !variable.isRandomInit}
                                                <div class="col-12">
                                                    <VarField
                                                        bind:value={() => variable.boolValue ?? false, (v) => { variable.boolValue = v; variable.isTrue = v; resolveVariableExpressions(); }}
                                                        bind:expression={() => variable.valueExpression ?? '', (v) => setVariableValueExpression(variable, v)}
                                                        type="checkbox"
                                                        label="Value: {variable.boolValue ? 'true' : 'false'}"
                                                    />
                                                </div>
                                            {/if}
                                        {:else if variable.varType === 'string'}
                                            <div class="col-12">
                                                {#if variable.isRandomInit && !hasValueExpression(variable)}
                                                    <Textfield
                                                        bind:value={() => getRandomStringValuesText(variable), (v) => updateRandomStringValues(variable, v)}
                                                        label="Random String Options (comma-separated)"
                                                        variant="filled"
                                                    />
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
                                        {:else if variable.varType === 'int' || variable.varType === 'float'}
                                            {#if variable.isRandomInit && !hasValueExpression(variable)}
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
                                            {:else}
                                                <div class="col-12">
                                                    <VarField
                                                        bind:value={() => variable.numValue ?? 0, (v) => { variable.numValue = v; resolveVariableExpressions(); }}
                                                        bind:expression={() => variable.valueExpression ?? '', (v) => setVariableValueExpression(variable, v)}
                                                        type="number"
                                                        label="Number Value"
                                                        placeholder="Number Value"
                                                    />
                                                </div>
                                            {/if}
                                        {/if}
                                    </div>
                                </div>
                            </div>
                        {/each}
                        {#if rowIdx === variableRows.length - 1}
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
    import { app, checkDupId, variableMap, generateVariableId, categoryMap, resolveVariableExpressions } from '$lib/store/store.svelte';
    import type { Category, Variable, VariableType } from '$lib/store/types';
    import CustomAutocomplete from '$lib/store/CustomAutocomplete.svelte';
    
    let {
        open,
        onclose,
        category = {idx: -1, name: '', type: 'variable'},
        showAll,
        slots,
        variablesSource,
        categoriesSource,
        scopeEntity,
        dialogTitle = 'Variables'
    }: {
        open: boolean;
        onclose: () => void;
        category?: Category;
        showAll: boolean;
        slots: any;
        variablesSource?: Variable[];
        categoriesSource?: Category[];
        scopeEntity?: any;
        dialogTitle?: string;
    } = $props();
    let variableId = '';
    const isLocal = $derived(Array.isArray(variablesSource));
    let variableList = $derived(isLocal ? (variablesSource ?? []) : app.variables);
    let cIdx = $state(category.idx);
    let curCat = $state(category.idx);
    let catVariable = $derived(
        showAll
            ? variableList.filter((item) => !!item && typeof item === 'object')
            : variableList.filter((item) => !!item && typeof item === 'object' && item.category === cIdx)
    );
    let variableRows = $derived.by(() => {
        const result: any[][] = [];
        for (let i = 0; i < catVariable.length; i += 3) {
            result.push(catVariable.slice(i, i + 3));
        }
        if (result.length === 0) result.push([]);
        return result;
    });
    const hasLocalCategories = $derived(Array.isArray(categoriesSource));
    let activeCategories = $derived(
        hasLocalCategories
            ? (categoriesSource ?? [])
            : app.categories.filter(item => item.type === category.type)
    );
    let vCats = $derived(activeCategories.map(item => item.idx));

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
                if (isLocal) {
                    const source = variablesSource ?? [];
                    const ids = new Set(source.map((item) => item.id));
                    const sameIdCount = source.filter((item) => item.id === variable.id).length;
                    // Exclude the edited variable's own id instance without ignoring true collisions.
                    if (sameIdCount <= 1) ids.delete(variable.id);
                    variable.id = checkDupId(variable.id, ids);
                } else {
                    variable.id = checkDupId(variable.id, variableMap);
                    variableMap.set(variable.id, variable);
                    variableMap.delete(variableId);
                }
                variableId = variable.id;
            }
        }
    }

    function createNewVariable() {
        const ids = isLocal
            ? new Set((variablesSource ?? []).map((item) => item.id))
            : variableMap;
        let id = checkDupId(generateVariableId(0, 4), ids);
        const newVariable: Variable = {id, varType: 'boolean', isTrue: false, boolValue: false, category: cIdx};
        if (isLocal) {
            if (!Array.isArray(variablesSource)) return;
            variablesSource.push(newVariable);
        } else {
            app.variables.push(newVariable);
            variableMap.set(id, app.variables[app.variables.length - 1]);
        }
        const content = document.getElementById('dialog--variables');
        if (content) {
            requestAnimationFrame(() => {
                content.scrollTo({
                    top: content.scrollHeight,
                    behavior: 'smooth'
                });
            });
        }
    }

    function deleteVariable(variable: Variable) {
        if (isLocal) {
            if (!Array.isArray(variablesSource)) return;
            variablesSource.splice(variablesSource.indexOf(variable), 1);
        } else {
            app.variables.splice(app.variables.indexOf(variable), 1);
            variableMap.delete(variable.id);
        }
    }

    function duplicateVariable(variable: Variable) {
        const index = variableList.indexOf(variable);
        if (index < 0) return;

        const duplicate = JSON.parse(JSON.stringify(variable)) as Variable;
        duplicate.id = checkDupId(
            `${variable.id}_copy`,
            isLocal ? new Set((variablesSource ?? []).map((item) => item.id)) : variableMap
        );

        variableList.splice(index + 1, 0, duplicate);
        if (!isLocal) {
            variableMap.set(duplicate.id, duplicate);
        }
    }

    function moveVariableUp(variable: Variable, num: number) {
        if (num > 0) {
            const prevIdx = variableList.indexOf(catVariable[num - 1]);
            const curIdx = variableList.indexOf(variable);
            [variableList[prevIdx], variableList[curIdx]] = [variableList[curIdx], variableList[prevIdx]];
        }
    }

    function moveVariableDown(variable: Variable, num: number) {
        if (num < catVariable.length - 1) {
            const nextIdx = variableList.indexOf(catVariable[num + 1]);
            const curIdx = variableList.indexOf(variable);
            [variableList[curIdx], variableList[nextIdx]] = [variableList[nextIdx], variableList[curIdx]];
        }
    }

    function getCategoryLabel(idx: number) {
        if (hasLocalCategories) {
            const localCategory = activeCategories.find((item) => item.idx === idx);
            if (typeof localCategory !== 'undefined') {
                return `${localCategory.idx + 1}. ${localCategory.name}`;
            }
            return '';
        }
        const cat = categoryMap.get(`variable_${idx}`);
        if (typeof cat !== 'undefined') {
            return `${cat.idx + 1}. ${cat.name}`;
        }
        return '';
    }

    function swapCategory() {
        if (hasLocalCategories) {
            const sourceVariables = variableList;
            const sourceCategories = categoriesSource ?? [];
            const selectedCategory = sourceCategories.find((item) => item.idx === curCat);

            if (typeof selectedCategory !== 'undefined') {
                const oldVariables = sourceVariables.filter(item => item.category === curCat);

                for (let i = 0; i < catVariable.length; i++) {
                    catVariable[i].category = curCat;
                }
                for (let i = 0; i < oldVariables.length; i++) {
                    oldVariables[i].category = cIdx;
                }

                const previousName = category.name;
                category.idx = curCat;
                category.name = selectedCategory.name;
                selectedCategory.idx = cIdx;
                selectedCategory.name = previousName;

                slots[cIdx].name = selectedCategory.name;
                slots[cIdx].stored = true;
                slots[curCat].name = category.name;
                slots[curCat].stored = true;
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
            }
            cIdx = curCat;
            return;
        }

        const cat = categoryMap.get(`${category.type}_${curCat}`);
        const sourceVariables = variableList;
        if (typeof cat !== 'undefined') {
            const oldVariable = sourceVariables.filter(item => item.category === curCat);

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

<Dialog
    bind:open
    surface$style="width: 1000px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title tabindex={0} autofocus>
        Create Requirement
    </Title>
    <Content>
        <div class="container-fluid">
            <div class="row pb-3">
                <div class="col-12 px-0">Requirements are conditions that will decide if the player can select the choice or not. Write a script using the syntax below, or expand "Legacy Requirements" to use the classic builder.</div>
            </div>
            {#if hasScript}
                <div class="row pb-3">
                    <div class="col-12">
                        <div style="font-weight: 500; margin-bottom: 8px;">Requirement Scripts</div>
                        <!-- svelte-ignore a11y_no_static_element_interactions -->
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <div class="syntax-toggle" onclick={() => syntaxOpen = !syntaxOpen}>
                            <i class="mdi mdi-chevron-{syntaxOpen ? 'up' : 'down'}"></i>
                            <span>Syntax Reference</span>
                        </div>
                        {#if syntaxOpen}
                        <div style="font-size: 12px; color: var(--app-text-secondary, #666); margin-bottom: 8px; border: 1px solid var(--app-border, #ddd); border-radius: 6px; padding: 10px;">
                            <p style="margin: 0 0 4px;">Syntax references:</p>
                            <ul style="margin: 0 0 4px; padding-left: 20px;">
                                <li><code>?/point_id/?</code> — Point type value (e.g. <code>?/strength/?</code>)</li>
                                <li><code>[/element_id/]</code> — Selection count for a choice or addon ID (e.g. <code>[/fire_magic/]</code>)</li>
                                <li><code>{'{/variable_id/}'}</code> — Variable value (e.g. <code>{'{/is_brave/}'}</code>)</li>
                            </ul>
                            <p style="margin: 0 0 4px;">Operators: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>AND</code>, <code>OR</code>, <code>NOT</code></p>
                            <p style="margin: 0 0 4px;">Examples:</p>
                            <ul style="margin: 0 0 4px; padding-left: 20px;">
                                <li>Numeric: <code>?/strength/? &gt; 10</code></li>
                                <li>Boolean variable: <code>{'{/is_brave/}'}</code></li>
                                <li>Selection check: <code>[/fire_magic/] &gt;= 1</code></li>
                                <li>Compound: <code>?/strength/? &gt; 5 AND [/sword/] &gt;= 1</code></li>
                            </ul>
                            <p style="margin: 0;">Math functions (use <code>@</code> prefix): <code>@floor()</code>, <code>@ceil()</code>, <code>@round()</code>, <code>@min()</code>, <code>@max()</code>, <code>@sqrt()</code>, <code>@pow()</code>, <code>@abs()</code>, <code>@int()</code>, <code>@clamp()</code></p>
                        </div>
                        {/if}
                        {#each allScripts as rs, idx (idx)}
                            <div style="border: 1px solid var(--app-border, #ddd); border-radius: 6px; padding: 12px; margin-bottom: 8px; position: relative;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                    <span style="font-size: 12px; font-weight: 500; color: var(--app-text-secondary, #666);">Script {idx + 1}</span>
                                    <button style="background: none; border: none; cursor: pointer; color: #d32f2f; font-size: 22px; padding: 2px 4px; border-radius: 4px; transition: background 0.15s;" onmouseenter={(e) => e.currentTarget.style.background='rgba(211,47,47,0.1)'} onmouseleave={(e) => e.currentTarget.style.background='none'} onclick={() => removeScript(idx)} aria-label="Delete script {idx + 1}" title="Delete script {idx + 1}">
                                        <i class="mdi mdi-delete-forever"></i>
                                    </button>
                                </div>
                                <ObjectScriptRequirement
                                    bind:script={() => rs.script, (e) => { rs.script = e; syncScripts(); }}
                                    bind:isDynamic={() => rs.isDynamic ?? false, (e) => { rs.isDynamic = e; syncScripts(); }}
                                    legacyRequireds={idx === 0 ? data.requireds : []}
                                    showConvertButton={idx === 0 && data.requireds.length > 0}
                                />
                                <div class="row mt-1 gy-2">
                                    <div class="col-12">
                                        <VarField
                                            bind:value={() => rs.showRequired, (v) => {
                                                rs.showRequired = v;
                                                if (v) {
                                                    rs.customTextIsOn = true;
                                                    if (typeof rs.customText === 'undefined') {
                                                        rs.customText = `${rs.beforeText || ''}${rs.script || ''}${rs.afterText || ''}`;
                                                    }
                                                }
                                                syncScripts();
                                            }}
                                            bind:expression={() => rs.varExpressions?.showRequired ?? '', (v) => { if (!rs.varExpressions) rs.varExpressions = {}; if (v) rs.varExpressions.showRequired = v; else delete rs.varExpressions.showRequired; syncScripts(); }}
                                            type="checkbox"
                                            label="Show Requirement Text to Player"
                                        />
                                    </div>
                                    {#if rs.showRequired || rs.varExpressions?.showRequired}
                                        <div class="col-12">
                                            <Textfield
                                                bind:value={() => rs.customText ?? '', (e) => { rs.customText = e; rs.customTextIsOn = true; syncScripts(); }}
                                                label="Requirement Text"
                                                variant="filled"
                                                style="width: 100%;"
                                            />
                                            <div style="font-size: 12px; color: var(--app-text-secondary, #666); margin-top: 4px;">
                                                Supports dynamic text syntax like variables and points (same as other text fields).
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <FormField class="w-100">
                                                <Checkbox bind:checked={() => rs.hideRequired ?? false, (e) => { rs.hideRequired = e; syncScripts(); }} />
                                                {#snippet label()}
                                                    Hide when met
                                                {/snippet}
                                            </FormField>
                                        </div>
                                    {/if}
                                </div>
                            </div>
                        {/each}
                        <button style="background: var(--mdc-theme-primary, #6200ee); color: white; border: none; border-radius: 4px; padding: 6px 16px; cursor: pointer; font-size: 13px;" onclick={addScript}>
                            <i class="mdi mdi-plus"></i> Add Script
                        </button>
                    </div>
                </div>
            {/if}
            <div class="row pb-2">
                <div class="col-12">
                    <!-- svelte-ignore a11y_no_static_element_interactions -->
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <div class="legacy-toggle" onclick={() => showLegacy = !showLegacy}>
                        <i class="mdi mdi-{showLegacy ? 'chevron-down' : 'chevron-right'}"></i>
                        <span>Legacy Requirements ({data.requireds.length})</span>
                    </div>
                </div>
            </div>
            {#if showLegacy}
                <div class="row pb-2">
                    <div class="col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => pasteRequired()}>
                            <Label>Paste the copied requirement</Label>
                        </Button>
                    </div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('gid', true, '')}>
                            <Label>Add Global Requirement</Label>
                        </Button>
                    </div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('word', true, '')}>
                            <Label>Add Word Requirement</Label>
                        </Button>
                    </div>
                </div>
                <div class="row pb-2">
                    <div class="col-12 px-3 pb-2">Choice Requirements</div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('id', true, '')}>
                            <Label>Add selected Choice requirement</Label>
                        </Button>
                    </div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('id', false, '')}>
                            <Label>Add non-selected Choice requirement</Label>
                        </Button>
                    </div>
                </div>
                <div class="row pb-2">
                    <div class="col-sm-6 col-12">
                        <div class="col-12 px-1 pb-2">Point Requirements</div>
                        <div class="col-12 pb-3">
                            <Select bind:value={pointRequire} label="Point Operator" variant="filled" alwaysFloat={true}>
                                {#each pointRequireList as requirement (requirement.text)}
                                    <Option value={requirement.value}>{requirement.text}</Option>
                                {/each}
                            </Select>
                        </div>
                        <div class="col-12 pb-3">
                            <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('points', true, pointRequire)}>
                                <Label>Add Point Requirement</Label>
                            </Button>
                        </div>
                    </div>
                    <div class="col-sm-6 col-12">
                        <div class="col-12 px-1 pb-2">Point Comparison Requirements</div>
                        <div class="col-12 pb-3">
                            <Select bind:value={pointComparisonRequire} label="Point Comparison Operator" variant="filled" alwaysFloat={true}>
                                {#each pointRequireList as requirement (requirement.text)}
                                    <Option value={requirement.value}>{requirement.text}</Option>
                                {/each}
                            </Select>
                        </div>
                        <div class="col-12 pb-3">
                            <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('pointCompare', true, pointRequire)}>
                                <Label>Add Point Comparison Requirement</Label>
                            </Button>
                        </div>
                    </div>
                </div>
                <div class="row pb-2">
                    <div class="col-12 px-3 pb-2">Or Requirements</div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('or', true, '')}>
                            <Label>'X of these is met' Requirement</Label>
                        </Button>
                    </div>
                    <div class="col-sm-6 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('or', false, '')}>
                            <Label>'X of these is not met' Requirement</Label>
                        </Button>
                    </div>
                </div>
                <div class="row">
                    <div class="col-12 px-3 pb-2">'Selected X or more From' Requirements</div>
                    <div class="col-12 pb-3">
                        <Textfield bind:value={numberOfSelection} label="Number of Selections" variant="filled" type="number" />
                    </div>
                    <div class="col-sm-4 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('selFromGroups', true, '')}>
                            <Label>From Groups</Label>
                        </Button>
                    </div>
                    <div class="col-sm-4 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('selFromRows', true, '')}>
                            <Label>From Rows</Label>
                        </Button>
                    </div>
                    <div class="col-sm-4 col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addNewRequired('selFromWhole', true, '')}>
                            <Label>From All</Label>
                        </Button>
                    </div>
                </div>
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
    import Checkbox from '@smui/checkbox';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import ObjectScriptRequirement from './Object/ObjectScriptRequirement.svelte';
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, snackbarVariables } from '$lib/store/store.svelte';
	import type { Addon, Choice, Requireds, Row, Score, GlobalRequirement, RequirementScript } from '$lib/store/types';

    let { open, onclose, data, orReq = false }: { open: boolean; onclose: () => void; data: Row | Choice | Addon | Score | Requireds | GlobalRequirement; orReq?: boolean } = $props();

    let showLegacy = $state(false);
    let syntaxOpen = $state(false);
    let hasScript = $derived('requirementScript' in data || !('reqId' in data));
    let scriptData = $derived.by(() => {
        if ('requirementScript' in data) return data as (Row | Choice | Addon | Score | GlobalRequirement) & { requirementScript?: RequirementScript; requirementScripts?: RequirementScript[] };
        return data as any;
    });

    // Build a unified list of scripts from both single and array
    let allScripts = $state<RequirementScript[]>([]);
    $effect(() => {
        const scripts: RequirementScript[] = [];
        if (scriptData.requirementScript) {
            scripts.push(scriptData.requirementScript);
        }
        if (scriptData.requirementScripts) {
            for (const rs of scriptData.requirementScripts) {
                scripts.push(rs);
            }
        }
        if (scripts.length === 0) {
            scripts.push({ script: '', showRequired: false, beforeText: '', afterText: '' });
        }
        allScripts = scripts;
    });

    function syncScripts() {
        if (allScripts.length > 0) {
            scriptData.requirementScript = allScripts[0];
        }
        if (allScripts.length > 1) {
            scriptData.requirementScripts = allScripts.slice(1);
        } else {
            delete scriptData.requirementScripts;
        }
    }

    function addScript() {
        allScripts = [...allScripts, { script: '', showRequired: false, beforeText: '', afterText: '' }];
        syncScripts();
    }

    function removeScript(idx: number) {
        allScripts = allScripts.filter((_, i) => i !== idx);
        if (allScripts.length === 0) {
            allScripts = [{ script: '', showRequired: false, beforeText: '', afterText: '' }];
        }
        syncScripts();
    }

    const pointRequireList = [{
        text: '> More than',
        value: '1'
    }, {
        text: '≥ More or equal',
        value: '2'
    }, {
        text: '= Equal to',
        value: '3'
    }, {
        text: '≤ Less or equal',
        value: '4'
    }, {
        text: '< Less than',
        value: '5'
    }];
    let pointRequire = $state('1');
    let pointComparisonRequire = $state('1');
    let numberOfOrRequireds = $state(4);
    let numberOfSelection = $state(1);

    function addNewRequired(type: string, bType: boolean, operator: string) {
        if (orReq) {
            const req = data as Requireds;
            if (req.orRequireds) {
                req.orRequireds.push({
                    required: bType,
                    requireds: [],
                    orRequired: [],
                    orRequireds: [],
                    id: '',
                    type: type,
                    reqId: '',
                    reqId1: '',
                    reqId2: '',
                    reqId3: '',
                    reqPoints: 0,
                    showRequired: app.defaultUseShowReq,
                    operator: operator,
                    afterText: app.defaultAfterReq,
                    beforeText: app.defaultBeforeReq,
                    orNum: 1,
                    selNum: numberOfSelection,
                    selFromOperators: '1',
                    more: []
                });
            }
        } else {
            data.requireds.push({
                required: bType,
                requireds: [],
                orRequired: type === 'word' ? [{req: ''}] : [],
                orRequireds: [],
                id: '',
                type: type,
                reqId: '',
                reqId1: '',
                reqId2: '',
                reqId3: '',
                reqPoints: 0,
                showRequired: app.defaultUseShowReq,
                operator: operator,
                afterText: app.defaultAfterReq,
                beforeText: app.defaultBeforeReq,
                orNum: 1,
                selNum: numberOfSelection,
                selFromOperators: '1',
                more: []
            });
        }

    }

    function pasteRequired() {
        if (typeof app.tmpRequired === 'undefined' || app.tmpRequired.length === 0) {
            snackbarVariables.labelText = 'The clipboard is empty.';
            snackbarVariables.isOpen = true;
        } else {
            const tmpRequired = JSON.parse(JSON.stringify(app.tmpRequired));
            if (tmpRequired.length > 1) {
                for (var i = 0; i < tmpRequired.length; i++) {
                    data.requireds.push(tmpRequired[i]);
                }
            } else {
                if ('reqId' in data) {
                    tmpRequired[0].requireds = [];
                    data.requireds.push(tmpRequired[0]);
                } else {
                    data.requireds.push(tmpRequired[0]);
                }
            }
        }
    }
</script>
<style>
    .syntax-toggle {
        display: flex;
        align-items: center;
        gap: 4px;
        cursor: pointer;
        padding: 4px;
        font-size: 12px;
        font-weight: 500;
        color: var(--mdc-theme-text-secondary-on-background, #666);
        user-select: none;
        background: none;
        border: none;
        margin-bottom: 4px;
    }
    .syntax-toggle:hover {
        color: var(--mdc-theme-text-primary-on-background, #333);
    }
    .syntax-toggle .mdi {
        font-size: 16px;
    }
    .legacy-toggle {
        display: flex;
        align-items: center;
        gap: 4px;
        cursor: pointer;
        padding: 8px 4px;
        font-size: 14px;
        font-weight: 500;
        color: var(--mdc-theme-text-secondary-on-background, #666);
        user-select: none;
    }
    .legacy-toggle:hover {
        color: var(--mdc-theme-text-primary-on-background, #333);
    }
    .legacy-toggle .mdi {
        font-size: 20px;
    }
</style>

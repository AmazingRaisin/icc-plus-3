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
                                <li><code>&amp;/variable_id/&amp;</code> — Alias for variable value syntax</li>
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
                                    bind:dynamicExpression={() => rs.varExpressions?.isDynamic ?? '', (v) => { if (!rs.varExpressions) rs.varExpressions = {}; if (v) rs.varExpressions.isDynamic = v; else delete rs.varExpressions.isDynamic; syncScripts(); }}
                                    legacyRequireds={idx === 0 ? data.requireds : []}
                                    showConvertButton={idx === 0 && data.requireds.length > 0}
                                    contextEntity={data}
                                />
                                <div class="row mt-1 gy-2">
                                    <div class="col-12">
                                        <VarField
                                            bind:value={() => rs.showRequired, (v) => {
                                                rs.showRequired = v;
                                                if (v) {
                                                    rs.customTextIsOn = true;
                                                    const existingText = typeof rs.customText === 'string' ? rs.customText.trim() : '';
                                                    if (!existingText) {
                                                        rs.customText = buildAutoRequirementText(rs.script || '');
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
    import { app, snackbarVariables, choiceMap, pointTypeMap } from '$lib/store/store.svelte';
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

    function isWordBoundaryChar(ch: string | undefined): boolean {
        if (!ch) return true;
        return !/[A-Za-z0-9_]/.test(ch);
    }

    function isWrappedByOuterParens(input: string): boolean {
        const text = input.trim();
        if (!text.startsWith('(') || !text.endsWith(')')) return false;
        let depth = 0;
        let inString = false;
        for (let i = 0; i < text.length; i += 1) {
            const ch = text[i];
            if (ch === "'" && text[i - 1] !== '\\') {
                inString = !inString;
                continue;
            }
            if (inString) continue;
            if (ch === '(') depth += 1;
            else if (ch === ')') {
                depth -= 1;
                if (depth === 0 && i < text.length - 1) {
                    return false;
                }
            }
            if (depth < 0) return false;
        }
        return depth === 0;
    }

    function trimOuterParens(input: string): string {
        let text = input.trim();
        while (isWrappedByOuterParens(text)) {
            text = text.slice(1, -1).trim();
        }
        return text;
    }

    function splitTopLevelLogical(script: string): { conditions: string[]; operators: string[] } | null {
        const text = script.trim();
        if (!text) return null;
        const conditions: string[] = [];
        const operators: string[] = [];
        let depth = 0;
        let inString = false;
        let start = 0;

        for (let i = 0; i < text.length; i += 1) {
            const ch = text[i];
            if (ch === "'" && text[i - 1] !== '\\') {
                inString = !inString;
                continue;
            }
            if (inString) continue;
            if (ch === '(') {
                depth += 1;
                continue;
            }
            if (ch === ')') {
                depth -= 1;
                if (depth < 0) return null;
                continue;
            }
            if (depth !== 0) continue;

            const upper = text.slice(i).toUpperCase();
            if (upper.startsWith('AND') && isWordBoundaryChar(text[i - 1]) && isWordBoundaryChar(text[i + 3])) {
                conditions.push(text.slice(start, i).trim());
                operators.push('AND');
                i += 2;
                start = i + 1;
                continue;
            }
            if (upper.startsWith('OR') && isWordBoundaryChar(text[i - 1]) && isWordBoundaryChar(text[i + 2])) {
                conditions.push(text.slice(start, i).trim());
                operators.push('OR');
                i += 1;
                start = i + 1;
            }
        }

        conditions.push(text.slice(start).trim());
        if (depth !== 0 || inString) return null;
        if (conditions.some((c) => !c)) return null;
        return { conditions, operators };
    }

    function getElementLabelById(id: string): { title: string; noun: 'choice' | 'addon' } {
        const mapped = choiceMap.get(id)?.choice as any;
        const title = typeof mapped?.title === 'string' && mapped.title.trim().length > 0 ? mapped.title.trim() : id;
        const noun: 'choice' | 'addon' = typeof mapped?.parentId === 'string' && mapped.parentId.trim().length > 0 ? 'addon' : 'choice';
        return { title, noun };
    }

    function getPointNameById(id: string): string {
        const name = pointTypeMap.get(id)?.name;
        if (typeof name === 'string' && name.trim().length > 0) return name.trim();
        return id;
    }

    function normalizeOperatorText(op: string): string {
        switch (op) {
            case '==': return 'equal to';
            case '!=': return 'not equal to';
            case '>': return 'greater than';
            case '<': return 'less than';
            case '>=': return 'greater than or equal to';
            case '<=': return 'less than or equal to';
            default: return '';
        }
    }

    function invertOperator(op: string): string {
        switch (op) {
            case '>': return '<';
            case '<': return '>';
            case '>=': return '<=';
            case '<=': return '>=';
            default: return op;
        }
    }

    function getChoiceStateLabel(value: number): string | null {
        const state = Math.trunc(value);
        if (!Number.isFinite(state)) return null;
        switch (state) {
            case 1: return 'disabled';
            case 2: return 'hidden';
            case 3: return 'unselected';
            case 4: return 'selected';
            default: return null;
        }
    }

    type OperandDesc = {
        kind: 'choice' | 'point' | 'variable' | 'number' | 'string' | 'boolean' | 'unknown',
        text: string,
        noun?: 'choice' | 'addon',
        num?: number
    };

    function describeOperand(rawInput: string): OperandDesc {
        const raw = trimOuterParens(rawInput);
        const choiceMatch = raw.match(/^\[\/([^/]+)\/\]$/);
        if (choiceMatch) {
            const label = getElementLabelById(choiceMatch[1]);
            return { kind: 'choice', text: label.title, noun: label.noun };
        }
        const pointMatch = raw.match(/^\?\/([^/]+)\/\?$/);
        if (pointMatch) {
            return { kind: 'point', text: getPointNameById(pointMatch[1]) };
        }
        const variableMatch = raw.match(/^(?:\{\/([^/]+)\/\}|&\/([^/]+)\/&)$/);
        if (variableMatch) {
            const id = (variableMatch[1] || variableMatch[2] || '').trim();
            return { kind: 'variable', text: id };
        }
        const numberMatch = raw.match(/^-?\d+(?:\.\d+)?$/);
        if (numberMatch) {
            const parsed = Number(raw);
            return { kind: 'number', text: raw, num: Number.isFinite(parsed) ? parsed : undefined };
        }
        const stringMatch = raw.match(/^'(.*)'$/);
        if (stringMatch) {
            return { kind: 'string', text: `"${stringMatch[1]}"` };
        }
        if (/^(true|false)$/i.test(raw)) {
            return { kind: 'boolean', text: raw.toLowerCase() };
        }
        return { kind: 'unknown', text: raw };
    }

    function buildSimpleConditionText(conditionInput: string): string | null {
        let condition = trimOuterParens(conditionInput);
        if (!condition) return null;
        let negate = false;
        if (/^NOT\b/i.test(condition)) {
            negate = true;
            condition = condition.replace(/^NOT\b/i, '').trim();
            condition = trimOuterParens(condition);
        }

        const opMatch = condition.match(/(==|!=|>=|<=|>|<)/);
        if (!opMatch) {
            const onlyOperand = describeOperand(condition);
            if (onlyOperand.kind === 'unknown') return null;
            const base = onlyOperand.kind === 'choice' ? `${onlyOperand.text} ${onlyOperand.noun ?? 'choice'}` : onlyOperand.text;
            return negate ? `not (${base})` : base;
        }

        const op = opMatch[1];
        const splitIndex = condition.indexOf(op);
        if (splitIndex < 0) return null;
        const leftRaw = condition.slice(0, splitIndex).trim();
        const rightRaw = condition.slice(splitIndex + op.length).trim();
        if (!leftRaw || !rightRaw) return null;

        const left = describeOperand(leftRaw);
        const right = describeOperand(rightRaw);
        if (left.kind === 'unknown' || right.kind === 'unknown') return null;

        let result = '';
        const isChoiceStateCondition =
            (left.kind === 'choice' && right.kind === 'number' && typeof right.num === 'number')
            || (right.kind === 'choice' && left.kind === 'number' && typeof left.num === 'number');
        if (isChoiceStateCondition) {
            const choiceOperand = left.kind === 'choice' ? left : right;
            const numberOperand = left.kind === 'number' ? left : right;
            const normalizedOp = left.kind === 'number' ? invertOperator(op) : op;
            const noun = choiceOperand.noun ?? 'choice';
            const stateLabel = getChoiceStateLabel(numberOperand.num ?? Number.NaN);
            if (stateLabel && normalizedOp === '==') {
                result = `${choiceOperand.text} ${noun} ${stateLabel}`;
            } else if (stateLabel && normalizedOp === '!=') {
                result = `${choiceOperand.text} ${noun} not ${stateLabel}`;
            } else {
                const opText = normalizeOperatorText(normalizedOp);
                if (!opText) return null;
                if (stateLabel) {
                    result = `${choiceOperand.text} ${noun} state ${opText} ${stateLabel} (${numberOperand.text})`;
                } else {
                    result = `${choiceOperand.text} ${noun} state ${opText} ${numberOperand.text}`;
                }
            }
        } else {
            const opText = normalizeOperatorText(op);
            if (!opText) return null;
            result = `${left.text} ${opText} ${right.text}`;
        }

        return negate ? `not (${result})` : result;
    }

    function buildAutoRequirementText(scriptInput: string): string {
        const script = scriptInput.trim();
        if (!script) return '';
        const split = splitTopLevelLogical(script);
        if (!split) return '';
        if (split.conditions.length === 0 || split.conditions.length > 2) return '';
        if (split.operators.length > 1) return '';

        const first = buildSimpleConditionText(split.conditions[0]);
        if (!first) return '';
        if (split.conditions.length === 1) {
            return `Required: ${first}`;
        }
        const second = buildSimpleConditionText(split.conditions[1]);
        if (!second) return '';
        const connector = split.operators[0]?.toLowerCase() === 'or' ? 'or' : 'and';
        return `Required: ${first} ${connector} ${second}`;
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

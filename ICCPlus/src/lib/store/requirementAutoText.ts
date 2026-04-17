import { choiceMap, pointTypeMap } from '$lib/store/store.svelte';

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

export function buildAutoRequirementText(scriptInput: string): string {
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

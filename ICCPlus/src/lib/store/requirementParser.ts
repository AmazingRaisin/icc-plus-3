/**
 * Requirement Scripting Parser for ICC-Plus
 *
 * Supports syntax:
 *   ?/point_id/? - point type references
 *   [/element_id/] - element state references (1=disabled,2=hidden,3=unselected,4=selected)
 *   {/variable_id/} - variable references
 *   Operators: ==, !=, <, >, <=, >=, AND, OR, NOT
 *   Built-in functions:
 *     ATLEAST(n, ...), SELFROM_GROUPS(...), SELFROM_ROWS(...), SELFROM_ALL(...), GID(id)
 *     FLOOR(x), CEIL(x), ROUND(x), MIN(...), MAX(...), SQRT(x), POW(a,b), ABS(x), INT(x), CLAMP(v,min,max)
 *   Literals: numbers, 'strings', TRUE, FALSE
 */

import type { Requireds } from './types';

// ============ Token Types ============

type TokenType =
    | 'POINT_REF' | 'ELEMENT_REF' | 'VARIABLE_REF'
    | 'NUMBER' | 'STRING' | 'TRUE' | 'FALSE'
    | 'AND' | 'OR' | 'NOT'
    | 'ADD' | 'SUB' | 'MUL' | 'DIV' | 'MOD'
    | 'LPAREN' | 'RPAREN' | 'COMMA'
    | 'EQ' | 'NEQ' | 'LT' | 'GT' | 'LTE' | 'GTE'
    | 'IDENTIFIER' | 'EOF';

interface Token {
    type: TokenType;
    value: string;
    pos: number;
}

// ============ AST Node Types ============

type ASTNode =
    | { type: 'binary'; op: string; left: ASTNode; right: ASTNode }
    | { type: 'unary'; op: string; operand: ASTNode }
    | { type: 'comparison'; op: string; left: ASTNode; right: ASTNode }
    | { type: 'pointRef'; id: string }
    | { type: 'elementRef'; id: string }
    | { type: 'variableRef'; id: string }
    | { type: 'number'; value: number }
    | { type: 'string'; value: string }
    | { type: 'boolean'; value: boolean }
    | { type: 'call'; name: string; args: ASTNode[] };

// ============ Evaluator Context ============

export interface EvalContext {
    getPointValue: (id: string) => number;
    getElementState: (id: string) => number;
    getVariableValue: (id: string) => string | number | boolean;
}

// ============ Tokenizer ============

function tokenize(script: string): Token[] {
    script = script.replace(/&amp;\/([^/]+)\/&amp;/g, '&/$1/&');
    const tokens: Token[] = [];
    let i = 0;

    while (i < script.length) {
        // Skip whitespace
        if (/\s/.test(script[i])) { i++; continue; }

        const pos = i;

        // Point reference: ?/id/?
        if (script[i] === '?' && script[i + 1] === '/') {
            i += 2;
            let id = '';
            while (i < script.length && !(script[i] === '/' && script[i + 1] === '?')) {
                id += script[i]; i++;
            }
            if (i < script.length) i += 2; // skip /?
            tokens.push({ type: 'POINT_REF', value: id, pos });
            continue;
        }

        // Element reference: [/id/]
        if (script[i] === '[' && script[i + 1] === '/') {
            i += 2;
            let id = '';
            while (i < script.length && !(script[i] === '/' && script[i + 1] === ']')) {
                id += script[i]; i++;
            }
            if (i < script.length) i += 2; // skip /]
            tokens.push({ type: 'ELEMENT_REF', value: id, pos });
            continue;
        }

        // Variable reference: {/id/} or &/id/&
        if ((script[i] === '{' && script[i + 1] === '/') || (script[i] === '&' && script[i + 1] === '/')) {
            const opener = script[i];
            const closer = opener === '{' ? '}' : '&';
            i += 2;
            let id = '';
            while (i < script.length && !(script[i] === '/' && script[i + 1] === closer)) {
                id += script[i]; i++;
            }
            if (i < script.length) i += 2; // skip /}
            tokens.push({ type: 'VARIABLE_REF', value: id, pos });
            continue;
        }

        // String literal: 'text'
        if (script[i] === "'") {
            i++;
            let val = '';
            while (i < script.length && script[i] !== "'") {
                if (script[i] === '\\' && i + 1 < script.length) {
                    i++; val += script[i]; i++;
                } else {
                    val += script[i]; i++;
                }
            }
            if (i < script.length) i++; // skip closing '
            tokens.push({ type: 'STRING', value: val, pos });
            continue;
        }

        // Number
        if (/[0-9]/.test(script[i]) || (script[i] === '-' && i + 1 < script.length && /[0-9]/.test(script[i + 1]) && (tokens.length === 0 || ['LPAREN', 'COMMA', 'AND', 'OR', 'NOT', 'EQ', 'NEQ', 'LT', 'GT', 'LTE', 'GTE', 'ADD', 'SUB', 'MUL', 'DIV', 'MOD'].includes(tokens[tokens.length - 1].type)))) {
            let num = '';
            if (script[i] === '-') { num += '-'; i++; }
            while (i < script.length && /[0-9.]/.test(script[i])) {
                num += script[i]; i++;
            }
            tokens.push({ type: 'NUMBER', value: num, pos });
            continue;
        }

        // Arithmetic operators
        if (script[i] === '+') { tokens.push({ type: 'ADD', value: '+', pos }); i++; continue; }
        if (script[i] === '-') { tokens.push({ type: 'SUB', value: '-', pos }); i++; continue; }
        if (script[i] === '*') { tokens.push({ type: 'MUL', value: '*', pos }); i++; continue; }
        if (script[i] === '/') { tokens.push({ type: 'DIV', value: '/', pos }); i++; continue; }
        if (script[i] === '%') { tokens.push({ type: 'MOD', value: '%', pos }); i++; continue; }

        // Comparison operators
        if (script[i] === '=' && script[i + 1] === '=') { tokens.push({ type: 'EQ', value: '==', pos }); i += 2; continue; }
        if (script[i] === '!' && script[i + 1] === '=') { tokens.push({ type: 'NEQ', value: '!=', pos }); i += 2; continue; }
        if (script[i] === '<' && script[i + 1] === '=') { tokens.push({ type: 'LTE', value: '<=', pos }); i += 2; continue; }
        if (script[i] === '>' && script[i + 1] === '=') { tokens.push({ type: 'GTE', value: '>=', pos }); i += 2; continue; }
        if (script[i] === '<') { tokens.push({ type: 'LT', value: '<', pos }); i++; continue; }
        if (script[i] === '>') { tokens.push({ type: 'GT', value: '>', pos }); i++; continue; }

        // Parentheses and comma
        if (script[i] === '(') { tokens.push({ type: 'LPAREN', value: '(', pos }); i++; continue; }
        if (script[i] === ')') { tokens.push({ type: 'RPAREN', value: ')', pos }); i++; continue; }
        if (script[i] === ',') { tokens.push({ type: 'COMMA', value: ',', pos }); i++; continue; }

        // Keywords and identifiers (optionally prefixed with @ for function style)
        if ((script[i] === '@' && i + 1 < script.length && /[A-Za-z_]/.test(script[i + 1])) || /[A-Za-z_]/.test(script[i])) {
            if (script[i] === '@') i++;
            let word = '';
            while (i < script.length && /[A-Za-z0-9_]/.test(script[i])) {
                word += script[i]; i++;
            }
            const upper = word.toUpperCase();
            if (upper === 'AND') tokens.push({ type: 'AND', value: 'AND', pos });
            else if (upper === 'OR') tokens.push({ type: 'OR', value: 'OR', pos });
            else if (upper === 'NOT') tokens.push({ type: 'NOT', value: 'NOT', pos });
            else if (upper === 'TRUE') tokens.push({ type: 'TRUE', value: 'TRUE', pos });
            else if (upper === 'FALSE') tokens.push({ type: 'FALSE', value: 'FALSE', pos });
            else tokens.push({ type: 'IDENTIFIER', value: word, pos });
            continue;
        }

        // Unknown character - skip
        i++;
    }

    tokens.push({ type: 'EOF', value: '', pos: i });
    return tokens;
}

// ============ Parser (Recursive Descent) ============

class Parser {
    private tokens: Token[];
    private pos: number = 0;

    constructor(tokens: Token[]) {
        this.tokens = tokens;
    }

    private peek(): Token {
        return this.tokens[this.pos];
    }

    private advance(): Token {
        const t = this.tokens[this.pos];
        this.pos++;
        return t;
    }

    private expect(type: TokenType): Token {
        const t = this.peek();
        if (t.type !== type) {
            throw new Error(`Expected ${type} at position ${t.pos}, got ${t.type} (${t.value})`);
        }
        return this.advance();
    }

    parse(): ASTNode {
        const node = this.parseOr();
        if (this.peek().type !== 'EOF') {
            throw new Error(`Unexpected token at position ${this.peek().pos}: ${this.peek().value}`);
        }
        return node;
    }

    private parseOr(): ASTNode {
        let left = this.parseAnd();
        while (this.peek().type === 'OR') {
            this.advance();
            const right = this.parseAnd();
            left = { type: 'binary', op: 'OR', left, right };
        }
        return left;
    }

    private parseAnd(): ASTNode {
        let left = this.parseNot();
        while (this.peek().type === 'AND') {
            this.advance();
            const right = this.parseNot();
            left = { type: 'binary', op: 'AND', left, right };
        }
        return left;
    }

    private parseNot(): ASTNode {
        if (this.peek().type === 'NOT') {
            this.advance();
            const operand = this.parseNot();
            return { type: 'unary', op: 'NOT', operand };
        }
        return this.parseComparison();
    }

    private parseComparison(): ASTNode {
        const left = this.parseAddSub();
        const t = this.peek();
        if (['EQ', 'NEQ', 'LT', 'GT', 'LTE', 'GTE'].includes(t.type)) {
            const op = this.advance().value;
            const right = this.parseAddSub();
            return { type: 'comparison', op, left, right };
        }
        return left;
    }

    private parseAddSub(): ASTNode {
        let left = this.parseMulDivMod();
        while (this.peek().type === 'ADD' || this.peek().type === 'SUB') {
            const op = this.advance().value;
            const right = this.parseMulDivMod();
            left = { type: 'binary', op, left, right };
        }
        return left;
    }

    private parseMulDivMod(): ASTNode {
        let left = this.parseArithmeticUnary();
        while (this.peek().type === 'MUL' || this.peek().type === 'DIV' || this.peek().type === 'MOD') {
            const op = this.advance().value;
            const right = this.parseArithmeticUnary();
            left = { type: 'binary', op, left, right };
        }
        return left;
    }

    private parseArithmeticUnary(): ASTNode {
        if (this.peek().type === 'ADD') {
            this.advance();
            return this.parseArithmeticUnary();
        }
        if (this.peek().type === 'SUB') {
            this.advance();
            const operand = this.parseArithmeticUnary();
            return { type: 'unary', op: 'NEG', operand };
        }
        return this.parseAtom();
    }

    private parseAtom(): ASTNode {
        const t = this.peek();

        if (t.type === 'LPAREN') {
            this.advance();
            const node = this.parseOr();
            this.expect('RPAREN');
            return node;
        }

        if (t.type === 'POINT_REF') {
            this.advance();
            return { type: 'pointRef', id: t.value };
        }

        if (t.type === 'ELEMENT_REF') {
            this.advance();
            return { type: 'elementRef', id: t.value };
        }

        if (t.type === 'VARIABLE_REF') {
            this.advance();
            return { type: 'variableRef', id: t.value };
        }

        if (t.type === 'NUMBER') {
            this.advance();
            return { type: 'number', value: parseFloat(t.value) };
        }

        if (t.type === 'STRING') {
            this.advance();
            return { type: 'string', value: t.value };
        }

        if (t.type === 'TRUE') {
            this.advance();
            return { type: 'boolean', value: true };
        }

        if (t.type === 'FALSE') {
            this.advance();
            return { type: 'boolean', value: false };
        }

        // Function call: IDENTIFIER(args...)
        if (t.type === 'IDENTIFIER' && this.tokens[this.pos + 1]?.type === 'LPAREN') {
            const name = this.advance().value;
            this.advance(); // skip (
            const args: ASTNode[] = [];
            if (this.peek().type !== 'RPAREN') {
                args.push(this.parseOr());
                while (this.peek().type === 'COMMA') {
                    this.advance();
                    args.push(this.parseOr());
                }
            }
            this.expect('RPAREN');
            return { type: 'call', name: name.toUpperCase(), args };
        }

        throw new Error(`Unexpected token at position ${t.pos}: ${t.type} (${t.value})`);
    }
}

// ============ AST Cache ============

const astCache = new Map<string, ASTNode>();
const MAX_CACHE_SIZE = 500;

function parseScript(script: string): ASTNode {
    const cached = astCache.get(script);
    if (cached) return cached;

    const tokens = tokenize(script);
    const parser = new Parser(tokens);
    const ast = parser.parse();

    if (astCache.size >= MAX_CACHE_SIZE) {
        // Evict oldest entry
        const firstKey = astCache.keys().next().value;
        if (firstKey !== undefined) astCache.delete(firstKey);
    }
    astCache.set(script, ast);
    return ast;
}

// ============ Evaluator ============

function evaluateNode(node: ASTNode, ctx: EvalContext): string | number | boolean {
    switch (node.type) {
        case 'number': return node.value;
        case 'string': return node.value;
        case 'boolean': return node.value;
        case 'pointRef': return ctx.getPointValue(node.id);
        case 'elementRef': return ctx.getElementState(node.id);
        case 'variableRef': return ctx.getVariableValue(node.id);

        case 'binary': {
            if (node.op === 'AND') {
                return !!evaluateNode(node.left, ctx) && !!evaluateNode(node.right, ctx);
            }
            if (node.op === 'OR') {
                return !!evaluateNode(node.left, ctx) || !!evaluateNode(node.right, ctx);
            }
            if (node.op === '+') {
                return toNumber(evaluateNode(node.left, ctx)) + toNumber(evaluateNode(node.right, ctx));
            }
            if (node.op === '-') {
                return toNumber(evaluateNode(node.left, ctx)) - toNumber(evaluateNode(node.right, ctx));
            }
            if (node.op === '*') {
                return toNumber(evaluateNode(node.left, ctx)) * toNumber(evaluateNode(node.right, ctx));
            }
            if (node.op === '/') {
                const divisor = toNumber(evaluateNode(node.right, ctx));
                if (divisor === 0) return 0;
                return toNumber(evaluateNode(node.left, ctx)) / divisor;
            }
            if (node.op === '%') {
                const divisor = toNumber(evaluateNode(node.right, ctx));
                if (divisor === 0) return 0;
                return toNumber(evaluateNode(node.left, ctx)) % divisor;
            }
            return false;
        }

        case 'unary': {
            if (node.op === 'NOT') {
                return !evaluateNode(node.operand, ctx);
            }
            if (node.op === 'NEG') {
                return -toNumber(evaluateNode(node.operand, ctx));
            }
            return false;
        }

        case 'comparison': {
            const l = evaluateNode(node.left, ctx);
            const r = evaluateNode(node.right, ctx);
            const ln = typeof l === 'number' ? l : (typeof l === 'string' ? parseFloat(l) || 0 : (l ? 1 : 0));
            const rn = typeof r === 'number' ? r : (typeof r === 'string' ? parseFloat(r) || 0 : (r ? 1 : 0));

            // For == and !=, allow string comparison too
            if (node.op === '==') return typeof l === 'string' || typeof r === 'string' ? String(l) === String(r) : ln === rn;
            if (node.op === '!=') return typeof l === 'string' || typeof r === 'string' ? String(l) !== String(r) : ln !== rn;
            if (node.op === '<') return ln < rn;
            if (node.op === '>') return ln > rn;
            if (node.op === '<=') return ln <= rn;
            if (node.op === '>=') return ln >= rn;
            return false;
        }

        case 'call': {
            return evaluateCall(node.name, node.args, ctx);
        }
    }
}

function toNumber(value: string | number | boolean): number {
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    if (typeof value === 'boolean') return value ? 1 : 0;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
}

function evaluateCall(name: string, args: ASTNode[], ctx: EvalContext): string | number | boolean {
    switch (name) {
        case 'ATLEAST': {
            if (args.length < 2) return false;
            const n = Number(evaluateNode(args[0], ctx));
            let count = 0;
            for (let i = 1; i < args.length; i++) {
                if (evaluateNode(args[i], ctx)) count++;
            }
            return count >= n;
        }

        case 'SELFROM_GROUPS': {
            // SELFROM_GROUPS('id1,id2,...', 'op', num)
            if (args.length < 3) return false;
            const idsStr = String(evaluateNode(args[0], ctx));
            const op = String(evaluateNode(args[1], ctx));
            const num = Number(evaluateNode(args[2], ctx));
            const ids = idsStr.split(',');
            let count = 0;
            for (const id of ids) {
                if (ctx.getElementState(id.trim()) === 4) count++;
            }
            return compareOp(count, op, num);
        }

        case 'SELFROM_ROWS': {
            // SELFROM_ROWS('id1,id2,...', 'op', num)
            if (args.length < 3) return false;
            const idsStr = String(evaluateNode(args[0], ctx));
            const op = String(evaluateNode(args[1], ctx));
            const num = Number(evaluateNode(args[2], ctx));
            const ids = idsStr.split(',');
            let count = 0;
            for (const id of ids) {
                if (ctx.getElementState(id.trim()) === 4) count++;
            }
            return compareOp(count, op, num);
        }

        case 'SELFROM_ALL': {
            // SELFROM_ALL('op', num)
            if (args.length < 2) return false;
            const op = String(evaluateNode(args[0], ctx));
            const num = Number(evaluateNode(args[1], ctx));
            // This requires special handling in the store since we need access to all elements
            // Return true as placeholder - the store will handle this
            return compareOp(0, op, num);
        }

        case 'GID': {
            // GID(id) - check if group has any selected element
            if (args.length < 1) return false;
            const id = String(evaluateNode(args[0], ctx));
            // Group check - returns state as number; 4 = has selected member
            return ctx.getElementState('gid:' + id) === 4;
        }

        case 'FLOOR': {
            if (args.length < 1) return 0;
            return Math.floor(toNumber(evaluateNode(args[0], ctx)));
        }

        case 'CEIL': {
            if (args.length < 1) return 0;
            return Math.ceil(toNumber(evaluateNode(args[0], ctx)));
        }

        case 'ROUND': {
            if (args.length < 1) return 0;
            return Math.round(toNumber(evaluateNode(args[0], ctx)));
        }

        case 'MIN': {
            if (args.length < 1) return 0;
            let min = Infinity;
            for (let i = 0; i < args.length; i++) {
                min = Math.min(min, toNumber(evaluateNode(args[i], ctx)));
            }
            return Number.isFinite(min) ? min : 0;
        }

        case 'MAX': {
            if (args.length < 1) return 0;
            let max = -Infinity;
            for (let i = 0; i < args.length; i++) {
                max = Math.max(max, toNumber(evaluateNode(args[i], ctx)));
            }
            return Number.isFinite(max) ? max : 0;
        }

        case 'SQRT': {
            if (args.length < 1) return 0;
            const value = toNumber(evaluateNode(args[0], ctx));
            return Math.sqrt(Math.max(0, value));
        }

        case 'POW': {
            if (args.length < 2) return 0;
            const base = toNumber(evaluateNode(args[0], ctx));
            const exp = toNumber(evaluateNode(args[1], ctx));
            const result = Math.pow(base, exp);
            return Number.isFinite(result) ? result : 0;
        }

        case 'ABS': {
            if (args.length < 1) return 0;
            return Math.abs(toNumber(evaluateNode(args[0], ctx)));
        }

        case 'INT': {
            if (args.length < 1) return 0;
            return Math.trunc(toNumber(evaluateNode(args[0], ctx)));
        }

        case 'CLAMP': {
            if (args.length < 3) return 0;
            const value = toNumber(evaluateNode(args[0], ctx));
            const minArg = toNumber(evaluateNode(args[1], ctx));
            const maxArg = toNumber(evaluateNode(args[2], ctx));
            const min = Math.min(minArg, maxArg);
            const max = Math.max(minArg, maxArg);
            return Math.min(max, Math.max(min, value));
        }

        default:
            return false;
    }
}

function compareOp(count: number, op: string, num: number): boolean {
    switch (op) {
        case '>': return count > num;
        case '>=': return count >= num;
        case '<': return count < num;
        case '<=': return count <= num;
        case '==': return count === num;
        case '!=': return count !== num;
        default: return count >= num;
    }
}

/**
 * Evaluate a requirement script string against a context
 */
export function evaluateScript(script: string, context: EvalContext): boolean {
    if (!script || script.trim() === '') return true; // empty script = no requirement
    try {
        const ast = parseScript(script);
        const result = evaluateNode(ast, context);
        return !!result;
    } catch (e) {
        console.warn('Requirement script evaluation error:', e, 'Script:', script);
        return true; // fail open on parse errors
    }
}

/**
 * Validate a script and return any parse errors
 */
export function validateScript(script: string): { valid: boolean; error?: string } {
    if (!script || script.trim() === '') return { valid: true };
    try {
        const tokens = tokenize(script);
        const parser = new Parser(tokens);
        parser.parse();
        return { valid: true };
    } catch (e: any) {
        return { valid: false, error: e.message || 'Parse error' };
    }
}

// ============ Migration ============

export type RequirementMigrationOptions = {
    preserveLegacyTypes?: Set<string> | string[];
    wordRequirementToScript?: (req: Requireds) => string;
    idRequirementToScript?: (req: Requireds) => string;
};

function mapPointOperator(op: string): string {
    switch (op) {
        case '1': return '>';
        case '2': return '>=';
        case '3': return '==';
        case '4': return '<=';
        case '5': return '<';
        case '6': return '!=';
        default: return '>=';
    }
}

function mapSelFromOperator(op: string, selNum: number): string {
    switch (op) {
        case '1':
            // Legacy behavior: when selNum is 0, this effectively means "== 0".
            return selNum === 0 ? '==' : '>=';
        case '2': return '==';
        case '3': return '<=';
        default:
            return selNum === 0 ? '==' : '>=';
    }
}

function shouldPreserveLegacyType(reqType: string, options?: RequirementMigrationOptions): boolean {
    if (!options?.preserveLegacyTypes) return false;
    if (Array.isArray(options.preserveLegacyTypes)) {
        return options.preserveLegacyTypes.includes(reqType);
    }
    return options.preserveLegacyTypes.has(reqType);
}

function escapeScriptString(value: string): string {
    return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function migrateRequiredNode(req: Requireds, options?: RequirementMigrationOptions): string {
    if (shouldPreserveLegacyType(req.type, options)) return '';

    const parts: string[] = [];

    switch (req.type) {
        case 'id': {
            if (options?.idRequirementToScript) {
                const script = options.idRequirementToScript(req).trim();
                if (script) {
                    parts.push(script);
                    break;
                }
            }
            if (req.required) {
                parts.push(`[/${req.reqId}/] == 4`);
            } else {
                parts.push(`[/${req.reqId}/] != 4`);
            }
            break;
        }

        case 'points': {
            const op = mapPointOperator(req.operator || '2');
            parts.push(`?/${req.reqId}/? ${op} ${req.reqPoints}`);
            break;
        }

        case 'pointCompare': {
            const op = mapPointOperator(req.operator || '2');
            parts.push(`?/${req.reqId1}/? ${op} ?/${req.reqId2}/?`);
            break;
        }

        case 'or': {
            if (req.orRequireds && req.orRequireds.length > 0) {
                const orParts = req.orRequireds.map(sub => migrateRequiredNode(sub, options)).filter((part) => part !== '');
                if (orParts.length === 0) break;
                if (req.orNum && req.orNum > 1) {
                    parts.push(`ATLEAST(${req.orNum}, ${orParts.join(', ')})`);
                } else {
                    parts.push(`(${orParts.join(' OR ')})`);
                }
            }
            break;
        }

        case 'selFromGroups': {
            const selNum = req.selNum || 0;
            const op = mapSelFromOperator(req.selFromOperators || '1', selNum);
            const ids = (req.selGroups || []).join(',');
            parts.push(`SELFROM_GROUPS('${ids}', '${op}', ${selNum})`);
            break;
        }

        case 'selFromRows': {
            const selNum = req.selNum || 0;
            const op = mapSelFromOperator(req.selFromOperators || '1', selNum);
            const ids = (req.selRows || []).join(',');
            parts.push(`SELFROM_ROWS('${ids}', '${op}', ${selNum})`);
            break;
        }

        case 'selFromWhole': {
            const selNum = req.selNum || 0;
            const op = mapSelFromOperator(req.selFromOperators || '1', selNum);
            parts.push(`SELFROM_ALL('${op}', ${selNum})`);
            break;
        }

        case 'gid':
            parts.push(`GID('${req.reqId}')`);
            break;

        case 'word': {
            if (options?.wordRequirementToScript) {
                const script = options.wordRequirementToScript(req).trim();
                if (script) parts.push(script);
                break;
            }
            const values = (req.orRequired ?? [])
                .map((entry) => typeof entry.req === 'string' ? entry.req : '')
                .filter((value, index, all) => all.indexOf(value) === index);
            if (values.length === 0) {
                values.push(typeof req.reqPoints === 'undefined' ? '' : String(req.reqPoints));
            }
            const comparisons = values.map((value) => `{/${req.reqId}/} == '${escapeScriptString(value)}'`);
            if (comparisons.length > 1) {
                parts.push(`(${comparisons.join(' OR ')})`);
            } else if (comparisons.length === 1) {
                parts.push(comparisons[0]);
            }
            break;
        }

        default:
            // Unknown type - try basic id check
            if (req.reqId) {
                parts.push(`[/${req.reqId}/] == 4`);
            }
            break;
    }

    // Handle sub-requireds (ANDed with parent)
    if (req.requireds && req.requireds.length > 0) {
        for (const sub of req.requireds) {
            const subScript = migrateRequiredNode(sub, options);
            if (subScript) parts.push(subScript);
        }
    }

    // Handle more[] entries
    if (req.more && req.more.length > 0) {
        for (const m of req.more) {
            if (m.type === 'points' && m.id) {
                const op = mapPointOperator(m.operator || '2');
                parts.push(`?/${m.id}/? ${op} ${m.points || 0}`);
            }
        }
    }

    return parts.join(' AND ');
}

/**
 * Migrate an array of legacy Requireds to a requirement script string.
 * Multiple requireds are ANDed together.
 */
export function migrateRequiredsToScript(requireds: Requireds[], options?: RequirementMigrationOptions): string {
    if (!requireds || requireds.length === 0) return '';

    const parts = requireds.map(req => {
        const script = migrateRequiredNode(req, options);
        return script;
    }).filter(s => s.length > 0);

    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0];
    return parts.join(' AND ');
}

/**
 * Clear the AST cache (useful for testing)
 */
export function clearASTCache(): void {
    astCache.clear();
}

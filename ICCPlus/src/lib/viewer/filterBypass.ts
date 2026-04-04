function extractFilterFunctions(filterValue: string): Array<{ name: string; args: string }> {
    const parsed: Array<{ name: string; args: string }> = [];
    const raw = String(filterValue ?? '').trim();
    let i = 0;
    while (i < raw.length) {
        while (i < raw.length && /\s/.test(raw[i])) i += 1;
        if (i >= raw.length) break;
        const nameStart = i;
        while (i < raw.length && /[a-zA-Z-]/.test(raw[i])) i += 1;
        const name = raw.slice(nameStart, i).trim().toLowerCase();
        while (i < raw.length && /\s/.test(raw[i])) i += 1;
        if (!name || raw[i] !== '(') {
            while (i < raw.length && !/\s/.test(raw[i])) i += 1;
            continue;
        }
        i += 1;
        const argsStart = i;
        let depth = 1;
        while (i < raw.length && depth > 0) {
            if (raw[i] === '(') depth += 1;
            else if (raw[i] === ')') depth -= 1;
            i += 1;
        }
        const args = raw.slice(argsStart, Math.max(argsStart, i - 1)).trim();
        parsed.push({ name, args });
    }
    return parsed;
}

function parsePercent(value: string): number | null {
    const match = value.trim().match(/^(-?\d+(?:\.\d+)?)%$/);
    if (!match) return null;
    const parsed = Number(match[1]);
    return Number.isFinite(parsed) ? parsed : null;
}

function parseNumber(value: string): number | null {
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : null;
}

function toInverseFilter(entry: { name: string; args: string }): string {
    if (entry.name === 'brightness' || entry.name === 'contrast' || entry.name === 'opacity') {
        const percent = parsePercent(entry.args);
        if (!percent || percent <= 0) return '';
        const inverse = 10000 / percent;
        return `${entry.name}(${Number(inverse.toFixed(4))}%)`;
    }
    if (entry.name === 'saturate') {
        const amount = parseNumber(entry.args);
        if (!amount || amount <= 0) return '';
        return `saturate(${Number((1 / amount).toFixed(6))})`;
    }
    if (entry.name === 'hue-rotate') {
        const match = entry.args.match(/^(-?\d+(?:\.\d+)?)deg$/);
        if (!match) return '';
        const deg = Number(match[1]);
        if (!Number.isFinite(deg)) return '';
        return `hue-rotate(${Number((-deg).toFixed(4))}deg)`;
    }
    if (entry.name === 'invert') {
        const percent = parsePercent(entry.args);
        if (!percent || percent <= 0) return '';
        return `invert(${Number(percent.toFixed(4))}%)`;
    }
    return '';
}

export function extractFilterValue(filterDeclaration: string): string {
    const raw = String(filterDeclaration ?? '').trim();
    if (!raw) return '';
    const withoutPrefix = raw.replace(/^\s*filter\s*:\s*/i, '');
    return withoutPrefix.replace(/;\s*$/i, '').trim();
}

export function buildInverseFilterValue(filterValue: string): string {
    const parsed = extractFilterFunctions(filterValue);
    if (parsed.length === 0) return '';
    const inverseParts: string[] = [];
    for (let i = parsed.length - 1; i >= 0; i -= 1) {
        const inverse = toInverseFilter(parsed[i]);
        if (inverse) inverseParts.push(inverse);
    }
    return inverseParts.join(' ').trim();
}

export function buildInverseFilterDeclaration(filterDeclaration: string): string {
    const value = extractFilterValue(filterDeclaration);
    if (!value) return '';
    const inverse = buildInverseFilterValue(value);
    if (!inverse) return '';
    return `filter: ${inverse};`;
}

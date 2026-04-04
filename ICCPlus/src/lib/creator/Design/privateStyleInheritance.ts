import { app, choiceMap } from '$lib/store/store.svelte';
import type { Row, Styling } from '$lib/store/types';

function isChoiceLike(data: any): boolean {
    return !!data
        && typeof data === 'object'
        && Array.isArray(data.scores)
        && Array.isArray(data.addons)
        && typeof data.id === 'string';
}

function getParentRowIfChoice(data: any): Row | null {
    if (!isChoiceLike(data)) return null;
    return choiceMap.get(data.id)?.row ?? null;
}

function getInheritedRow(data: any, privateFlag: keyof Row): Row | null {
    const parentRow = getParentRowIfChoice(data);
    if (!parentRow) return null;
    if (!parentRow.isPrivateStyling) return null;
    if (!(parentRow as any)[privateFlag]) return null;
    if (!parentRow.styling) return null;
    return parentRow;
}

export function getInheritedStyleSource(data: any, privateFlag: keyof Row): Styling {
    const inheritedRow = getInheritedRow(data, privateFlag);
    return inheritedRow?.styling ?? app.styling;
}

export function getInheritedExpressionOwner(data: any, privateFlag: keyof Row): any {
    const inheritedRow = getInheritedRow(data, privateFlag);
    return inheritedRow ?? app;
}

export function getInheritedStyleExpressionOwner(data: any, privateFlag: keyof Row): any {
    const styleSource = getInheritedStyleSource(data, privateFlag) as any;
    if (!styleSource.varExpressions) styleSource.varExpressions = {};
    return styleSource;
}

export function getInheritedForegroundSource(data: any): Styling {
    const inheritedRow = getInheritedRow(data, 'privateForegroundIsOn');
    const rowForeground = inheritedRow?.styling?.foreground;
    if (rowForeground && typeof rowForeground === 'object') return rowForeground as Styling;

    if (!app.styling.foreground || typeof app.styling.foreground !== 'object') {
        app.styling.foreground = {};
    }
    return app.styling.foreground as Styling;
}


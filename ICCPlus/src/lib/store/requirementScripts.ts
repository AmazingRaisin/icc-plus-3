import type { RequirementScript } from '$lib/store/types';

export type RequirementScriptEntity = {
    requirementScript?: RequirementScript;
    requirementScripts?: RequirementScript[];
};

export function createDefaultRequirementScript(): RequirementScript {
    return {
        script: '',
        showRequired: false,
        beforeText: '',
        afterText: ''
    };
}

export function getRequirementScripts(entity: RequirementScriptEntity | null | undefined): RequirementScript[] {
    if (!entity) return [];
    const scripts: RequirementScript[] = [];
    if (entity.requirementScript) scripts.push(entity.requirementScript);
    if (Array.isArray(entity.requirementScripts) && entity.requirementScripts.length > 0) {
        scripts.push(...entity.requirementScripts);
    }
    return scripts;
}

export function getRequirementScriptCount(entity: RequirementScriptEntity | null | undefined): number {
    return getRequirementScripts(entity).length;
}

export function appendRequirementScript(entity: RequirementScriptEntity): RequirementScript {
    const script = createDefaultRequirementScript();

    if (!entity.requirementScript) {
        if (Array.isArray(entity.requirementScripts) && entity.requirementScripts.length > 0) {
            entity.requirementScript = entity.requirementScripts.shift();
            if (!entity.requirementScript) {
                entity.requirementScript = script;
                return script;
            }
            entity.requirementScripts.push(script);
            return script;
        }
        entity.requirementScript = script;
        return script;
    }

    if (!Array.isArray(entity.requirementScripts)) {
        entity.requirementScripts = [];
    }
    entity.requirementScripts.push(script);
    return script;
}

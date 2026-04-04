{#if scriptReq}
    {#if isShowScriptReq}
        {#key scriptReqTitle}
            <div class="col req text-prewrap" style={scoreText}>
                {@html DOMPurify.sanitize(scriptReqTitle, sanitizeArg)}
            </div>
        {/key}
    {/if}
{:else if isShowReq}
    {#if required.type === 'gid'}
        {#each globalRequireds as globalRequired}
            {#if globalRequired.showRequired}
                {#key replaceText(getChoiceTitle(globalRequired), contextEntity)}
                    <div class="col req text-prewrap" style={scoreText}>
                        {@html DOMPurify.sanitize(replaceText(getChoiceTitle(globalRequired), contextEntity), sanitizeArg)}
                    </div>
                {/key}
            {/if}
        {/each}
    {:else}
        {#key reqTitle}
            <div class="col req text-prewrap" style={scoreText}>
                {@html DOMPurify.sanitize(reqTitle, sanitizeArg)}
            </div>
        {/key}
    {/if}
{/if}

<script lang="ts">
    import DOMPurify from 'dompurify';
    import type { Requireds, RequirementScript } from '$lib/store/types';
    import { app as appRaw, globalReqMap, replaceText, sanitizeArg, checkReq, checkRequirements, getChoiceTitle, checkScriptRequirement, resolveField, getExpressionProxy } from '$lib/store/store.svelte';

    const { required: requiredRaw, scoreText, requirementScript: requirementScriptRaw, contextEntity }: { required: Requireds; scoreText?: string; requirementScript?: RequirementScript; contextEntity?: any; } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let required = $derived(getExpressionProxy(requiredRaw));
    let requirementScript = $derived(requirementScriptRaw ? getExpressionProxy(requirementScriptRaw, contextEntity) : requirementScriptRaw);

    let scriptReq = $derived.by(() => {
        if (!requirementScript) return '';
        return String(resolveField(requirementScript, 'script', requirementScript.script ?? '', contextEntity) ?? '');
    });
    let isShowScriptReq = $derived.by(() => {
        if (!requirementScript) return false;
        const showRequired = !!resolveField(requirementScript, 'showRequired', requirementScript.showRequired ?? false, contextEntity);
        if (!showRequired) return false;
        const hideRequired = !!resolveField(requirementScript, 'hideRequired', requirementScript.hideRequired ?? false, contextEntity);
        const hideRequired2 = !!resolveField(requirementScript, 'hideRequired2', requirementScript.hideRequired2 ?? false, contextEntity);
        if (hideRequired) {
            return !checkScriptRequirement(requirementScript, undefined, contextEntity);
        }
        if (hideRequired2) {
            return checkScriptRequirement(requirementScript, undefined, contextEntity);
        }
        return true;
    });
    let scriptReqTitle = $derived.by(() => {
        if (!requirementScript) return '';
        const customTextIsOn = !!resolveField(requirementScript, 'customTextIsOn', requirementScript.customTextIsOn ?? false, contextEntity);
        const customText = String(resolveField(requirementScript, 'customText', requirementScript.customText ?? '', contextEntity) ?? '');
        if (customTextIsOn && customText) {
            return replaceText(customText, contextEntity);
        }
        const beforeText = String(resolveField(requirementScript, 'beforeText', requirementScript.beforeText ?? '', contextEntity) ?? '');
        const script = String(resolveField(requirementScript, 'script', requirementScript.script ?? '', contextEntity) ?? '');
        const afterText = String(resolveField(requirementScript, 'afterText', requirementScript.afterText ?? '', contextEntity) ?? '');
        return replaceText(`${beforeText}${script}${afterText}`, contextEntity);
    });

    let globalRequireds = $derived.by(() => {
        let globalReq = globalReqMap.get(required.reqId);
        if (typeof globalReq !== 'undefined' && typeof app.globalRequirements !== 'undefined') {
            return globalReq.requireds.map((req) => getExpressionProxy(req));
        }
        return [];
    });
    let isShowReq = $derived.by(() => {
        let result = false;
        if (required.showRequired) {
            result = true;
            if (required.hideRequired2) {
                result = checkRequirements(required.requireds);
            }
            if (required.hideRequired) {
                if (required.requireds.length > 0) {
                    result = checkRequirements(required.requireds) && !checkReq(required);
                } else {
                    result = !checkReq(required);
                }
            }
        }
        return result;
    });
    let reqTitle = $derived(replaceText(getChoiceTitle(required), contextEntity));
</script>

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
                {#key replaceText(getChoiceTitle(globalRequired))}
                    <div class="col req text-prewrap" style={scoreText}>
                        {@html DOMPurify.sanitize(replaceText(getChoiceTitle(globalRequired)), sanitizeArg)}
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
    import { app as appRaw, globalReqMap, replaceText, sanitizeArg, checkReq, checkRequirements, getChoiceTitle, checkScriptRequirement, getExpressionProxy } from '$lib/store/store.svelte';

    const { required: requiredRaw, scoreText, requirementScript: requirementScriptRaw }: { required: Requireds; scoreText?: string; requirementScript?: RequirementScript; } = $props();
    let app = $derived(getExpressionProxy(appRaw));
    let required = $derived(getExpressionProxy(requiredRaw));
    let requirementScript = $derived(requirementScriptRaw ? getExpressionProxy(requirementScriptRaw) : requirementScriptRaw);

    let scriptReq = $derived(requirementScript && requirementScript.script);
    let isShowScriptReq = $derived.by(() => {
        if (!requirementScript || !requirementScript.showRequired) return false;
        if (requirementScript.hideRequired) {
            return !checkScriptRequirement(requirementScript);
        }
        if (requirementScript.hideRequired2) {
            return checkScriptRequirement(requirementScript);
        }
        return true;
    });
    let scriptReqTitle = $derived.by(() => {
        if (!requirementScript) return '';
        if (requirementScript.customTextIsOn && requirementScript.customText) {
            return replaceText(requirementScript.customText);
        }
        return replaceText(`${requirementScript.beforeText}${requirementScript.script}${requirementScript.afterText}`);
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
    let reqTitle = $derived(replaceText(getChoiceTitle(required)));
</script>

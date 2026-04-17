<Dialog bind:open onSMUIDialogClosed={handleDialogClosed} surface$style="width: 430px; max-width: calc(100vw - 32px);">
    <Title>Create Requirement</Title>
    <Content>
        <div class="chooser-copy">
            Choose what to create for this element.
        </div>
        <div class="chooser-actions">
            <Button variant="raised" class="w-100" onclickcapture={createScriptRequirement}>
                <Label>Create Requirement Script</Label>
            </Button>
            <Button variant="raised" class="w-100 mt-2" onclickcapture={openLegacyRequirementMenu}>
                <Label>Create Legacy Requirement</Label>
            </Button>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label>Cancel</Label>
        </Button>
    </Actions>
</Dialog>

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Actions, Content, Title } from '@smui/dialog';
    import { tick } from 'svelte';
    import { appendRequirementScript, type RequirementScriptEntity } from '$lib/store/requirementScripts';
    import { dlgVariables } from '$lib/store/store.svelte';
    import type { Addon, Choice, Row, Score } from '$lib/store/types';

    let {
        open,
        onclose,
        data,
        onOpenLegacyRequirementMenu
    }: {
        open: boolean;
        onclose: () => void;
        data: Row | Choice | Addon | Score | any;
        onOpenLegacyRequirementMenu?: (target: Row | Choice | Addon | Score | any) => void;
    } = $props();

    let openLegacyAfterClose = $state(false);

    function createScriptRequirement() {
        appendRequirementScript(data as RequirementScriptEntity);
        openLegacyAfterClose = false;
        open = false;
    }

    function openLegacyRequirementMenu() {
        openLegacyAfterClose = true;
        open = false;
    }

    function handleDialogClosed() {
        const target = data;
        const shouldOpenLegacy = openLegacyAfterClose;
        openLegacyAfterClose = false;
        onclose();
        if (shouldOpenLegacy) {
            tick().then(() => {
                if (onOpenLegacyRequirementMenu) {
                    onOpenLegacyRequirementMenu(target);
                    return;
                }
                dlgVariables.data = target;
                dlgVariables.isWord = false;
                dlgVariables.currentDialog = 'appRequirementLegacyChooser';
            });
        }
    }
</script>

<style>
    .chooser-copy {
        font-size: 14px;
        margin-bottom: 12px;
    }
    .chooser-actions {
        display: block;
    }
</style>

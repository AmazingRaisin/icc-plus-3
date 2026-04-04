<Dialog
    bind:open
    surface$style="width: 900px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={handleClose}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        Miscellaneous Options
    </Title>
    <Content>
        <div class="container-fluid pb-2">
            <div class="col-12 pb-2">
                Configure project-wide behavior settings.
            </div>
            <div class="row g-3">
                <div class="col-md-6 col-12">
                    <Textfield
                        bind:value={() => app.reselectDepth ?? defaultReselectDepth, (v) => app.reselectDepth = v}
                        label="Reselect Depth"
                        type="number"
                        input$min={0}
                        input$step="1"
                        variant="filled"
                        onchange={commitDepth}
                    />
                    <div class="col-12 pt-2">
                        Limits how many nested reselect calls can happen in a single chain. Set to 0 to disable reselection chaining.
                    </div>
                </div>
                <div class="col-md-6 col-12 d-column justify-space-between">
                    <div class="col-12 pb-2">
                        Manage additional project-level tools in separate menus.
                    </div>
                    <div class="d-column gap-2">
                        <Button onclickcapture={() => savedImagesOpen = true} variant="raised">
                            <Label>Saved Images</Label>
                        </Button>
                        <Button onclickcapture={() => jumpchainConfigOpen = true} variant="raised">
                            <Label>Jumpchain Configuration</Label>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
<AppSavedImagesDialog open={savedImagesOpen} onclose={() => (savedImagesOpen = false)} />
<AppJumpchainConfigurationDialog open={jumpchainConfigOpen} onclose={() => (jumpchainConfigOpen = false)} />

<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Textfield from '$lib/custom/textfield';
    import AppSavedImagesDialog from './AppSavedImagesDialog.svelte';
    import AppJumpchainConfigurationDialog from './AppJumpchainConfigurationDialog.svelte';
    import { app, defaultReselectDepth } from '$lib/store/store.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
    let wasOpen = $state(false);
    let savedImagesOpen = $state(false);
    let jumpchainConfigOpen = $state(false);

    function normalizeDepth(value: unknown): number {
        const parsed = Number(value);
        if (!Number.isFinite(parsed)) return defaultReselectDepth;
        return Math.max(0, Math.floor(parsed));
    }

    function commitDepth() {
        app.reselectDepth = normalizeDepth(app.reselectDepth);
    }

    function handleClose() {
        commitDepth();
        savedImagesOpen = false;
        jumpchainConfigOpen = false;
        onclose();
    }

    $effect(() => {
        if (open && !wasOpen) {
            app.reselectDepth = normalizeDepth(app.reselectDepth);
        }
        wasOpen = open;
    });
</script>

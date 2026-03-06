<Dialog
    bind:open
    escapeKeyAction={currentDialog === 'none' ? 'close' : ''}
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
>
    <Title class="text-left dialog-title" tabindex={0} autofocus>
        Features
    </Title>
    <Content>
        <div class="row p-2">
            {#each featureMenuComponent as feature, i}
                <div class="{featureMenuComponent.length % 2 === 1 && i === featureMenuComponent.length - 1 ? 'col-12' : 'col-sm-6 col-12'} d-column justify-space-between py-2">
                    <p class="mb-3">{feature.text}</p>
                    <Button onclickcapture={feature.action} variant="raised" >
                        <Label>{feature.name}</Label>
                    </Button>
                </div>
            {/each}
        </div>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
{#if currentDialog === 'appPoints'}
    <AppCategories open={currentDialog === 'appPoints'} onclose={() => (currentDialog = 'none')} type='point' />
{:else if currentDialog === 'appVariables'}
    <AppCategories open={currentDialog === 'appVariables'} onclose={() => (currentDialog = 'none')} type='variable' />
{:else if currentDialog === 'appGroups'}
    <AppCategories open={currentDialog === 'appGroups'} onclose={() => (currentDialog = 'none')} type='group' />
{:else if currentDialog === 'appBackpack'}
    <AppBackpack open={currentDialog === 'appBackpack'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appTemplates'}
    <AppTemplates open={currentDialog === 'appTemplates'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appDefaults'}
    <AppDefaults open={currentDialog === 'appDefaults'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appSymbols'}
    <AppSymbols open={currentDialog === 'appSymbols'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appIdSearch'}
    <AppIdSearch open={currentDialog === 'appIdSearch'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appDesignGroups'}
    <AppCategories open={currentDialog === 'appDesignGroups'} onclose={() => (currentDialog = 'none')} type='designGroup' />
{:else if currentDialog === 'appGlobalRequirements'}
    <AppCategories open={currentDialog === 'appGlobalRequirements'} onclose={() => (currentDialog = 'none')} type='globalReq' />
{:else if currentDialog === 'appMusic'}
    <AppMusic open={currentDialog === 'appMusic'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appProjectName'}
    <AppProjectName open={currentDialog === 'appProjectName'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appMiscellaneousOptions'}
    <AppMiscellaneousOptions open={currentDialog === 'appMiscellaneousOptions'} onclose={() => (currentDialog = 'none')} />
{:else if currentDialog === 'appBatchVariableModifications'}
    <AppCategories open={currentDialog === 'appBatchVariableModifications'} onclose={() => (currentDialog = 'none')} type='batchVarMod' />
{/if}

<script lang="ts">
    import AppCategories from './Features/AppCategories.svelte';
    import AppPoints from './Features/AppPoints.svelte';
    import AppVariables from './Features/AppVariables.svelte';
    import AppGroups from './Features/AppGroups.svelte';
    import AppBackpack from './Features/AppBackpack.svelte';
    import AppTemplates from './Features/AppTemplates.svelte';
    import AppDefaults from './Features/AppDefaults.svelte';
    import AppSymbols from './Features/AppSymbols.svelte';
    import AppIdSearch from './Features/AppIdSearch.svelte';
    import AppDesignGroups from './Features/AppDesignGroups.svelte';
    import AppGlobalRequirements from './Features/AppGlobalRequirements.svelte';
    import AppMusic from './Features/AppMusic.svelte';
    import AppProjectName from './Features/AppProjectName.svelte';
    import AppMiscellaneousOptions from './Features/AppMiscellaneousOptions.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Button, { Label } from '@smui/button';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
    const featureMenuComponent = [{
        action: () => { currentDialog = 'appPoints' },
        name: 'Manage Points',
        text: 'Point systems can be created and used to handle the player\'s ability to buy things and to keep a record of selected choices in a group or row.'
    }, {
        action: () => { currentDialog = 'appVariables' },
        name: 'Manage Variables',
        text: 'Variables support all types (string, int, boolean, float). They can be used by adding them to buttons, which in turn can modify their values, and the variable-id can be used in requirements.'
    }, {
        action: () => { currentDialog = 'appGroups' },
        name: 'Manage Groups',
        text: 'Rows and objects can be added into groups, and rows that show the selected choices can then use a group to decide which choices to show.'
    }, {
        action: () => { currentDialog = 'appBackpack' },
        name: 'Manage Backpack and Choice Import',
        text: 'The backpack is where rows can show which choices have been selected can be placed, and the import is where selected choices can be imported.'
    }, {
        action: () => { currentDialog = 'appDefaults' },
        name: 'Manage Defaults',
        text: 'In defaults, you can write in default text that you want the choices and rows to be filled with when created.'
    }, {
        action: () => { currentDialog = 'appTemplates' },
        name: 'Style Template',
        text: 'In styles, you can find the premade design-templates, that either can be used as-is or to create a new design from.'
    }, {
        action: () => { currentDialog = 'appSymbols' },
        name: 'Symbols and Image Compression',
        text: 'Symbols will show off some of the alt-codes that can be used in your project where you can place text. This is also where you can compress all the images in your project.'
    }, {
        action: () => { currentDialog = 'appDesignGroups' },
        name: 'Manage Design Groups',
        text: 'In Design Groups, you can manage Private Styling in a granular way.'
    }, {
        action: () => { currentDialog = 'appMusic' },
        name: 'Manage Music & Sound Effects',
        text: 'Upload audio files for background music playlists and sound effects that can be triggered when choices are selected or deselected.'
    }, {
        action: () => { currentDialog = 'appProjectName' },
        name: 'Exported Project Options',
        text: 'Configure exported playable site settings like tab title, favicon, and optional point bar buttons (backpack / side menu).'
    }, {
        action: () => { currentDialog = 'appMiscellaneousOptions' },
        name: 'Miscellaneous Options',
        text: 'Project-wide safety and utility settings, including the maximum depth allowed for chained reselections.'
    }, {
        action: () => { currentDialog = 'appBatchVariableModifications' },
        name: 'Batch Variable Modification',
        text: 'Create reusable batches of point and variable changes that choices and row buttons can trigger in order.'
    }];
    let currentDialog = $state<'none' | 'appPoints' | 'appVariables' | 'appGroups' | 'appBackpack' | 'appTemplates' | 'appDefaults' | 'appSymbols' | 'appIdSearch' | 'appDesignGroups' | 'appGlobalRequirements' | 'appMusic' | 'appProjectName' | 'appMiscellaneousOptions' | 'appBatchVariableModifications'>('none');

</script>

<Dialog bind:open onSMUIDialogClosed={handleDialogClosed} surface$style="width: 900px; max-width: calc(100vw - 32px);">
    <Title>Create Legacy Requirement</Title>
    <Content>
        <div class="container-fluid">
            <div class="row pb-2">
                <div class="col-12 px-0">Pick a legacy requirement type to add.</div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Global / Word Requirements</div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('gid', true, '')}>
                        <Label>Add Global Requirement</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('word', true, '')}>
                        <Label>Add Word Requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Choice Requirements</div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('id', true, '')}>
                        <Label>Add selected Choice requirement</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('id', false, '')}>
                        <Label>Add non-selected Choice requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-sm-6 col-12">
                    <div class="col-12 px-1 pb-2">Point Requirements</div>
                    <div class="col-12 pb-3">
                        <Select bind:value={pointRequire} label="Point Operator" variant="filled" alwaysFloat={true}>
                            {#each pointRequireList as requirement (requirement.text)}
                                <Option value={requirement.value}>{requirement.text}</Option>
                            {/each}
                        </Select>
                    </div>
                    <div class="col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('points', true, pointRequire)}>
                            <Label>Add Point Requirement</Label>
                        </Button>
                    </div>
                </div>
                <div class="col-sm-6 col-12">
                    <div class="col-12 px-1 pb-2">Point Comparison Requirements</div>
                    <div class="col-12 pb-3">
                        <Select bind:value={pointComparisonRequire} label="Point Comparison Operator" variant="filled" alwaysFloat={true}>
                            {#each pointRequireList as requirement (requirement.text)}
                                <Option value={requirement.value}>{requirement.text}</Option>
                            {/each}
                        </Select>
                    </div>
                    <div class="col-12 pb-3">
                        <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('pointCompare', true, pointComparisonRequire)}>
                            <Label>Add Point Comparison Requirement</Label>
                        </Button>
                    </div>
                </div>
            </div>
            <div class="row pb-2">
                <div class="col-12 px-3 pb-2">Or Requirements</div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('or', true, '')}>
                        <Label>'X of these is met' Requirement</Label>
                    </Button>
                </div>
                <div class="col-sm-6 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('or', false, '')}>
                        <Label>'X of these is not met' Requirement</Label>
                    </Button>
                </div>
            </div>
            <div class="row">
                <div class="col-12 px-3 pb-2">'Selected X or more From' Requirements</div>
                <div class="col-12 pb-3">
                    <Textfield bind:value={numberOfSelection} label="Number of Selections" variant="filled" type="number" />
                </div>
                <div class="col-sm-4 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('selFromGroups', true, '')}>
                        <Label>From Groups</Label>
                    </Button>
                </div>
                <div class="col-sm-4 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('selFromRows', true, '')}>
                        <Label>From Rows</Label>
                    </Button>
                </div>
                <div class="col-sm-4 col-12 pb-3">
                    <Button variant="raised" class="w-100" onclickcapture={() => addLegacyRequired('selFromWhole', true, '')}>
                        <Label>From All</Label>
                    </Button>
                </div>
            </div>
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
    import Select, { Option } from '$lib/custom/select';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import { app } from '$lib/store/store.svelte';

    let {
        open,
        onclose,
        data
    }: {
        open: boolean;
        onclose: () => void;
        data: any;
    } = $props();

    const pointRequireList = [{
        text: '> More than',
        value: '1'
    }, {
        text: '≥ More or equal',
        value: '2'
    }, {
        text: '= Equal to',
        value: '3'
    }, {
        text: '≤ Less or equal',
        value: '4'
    }, {
        text: '< Less than',
        value: '5'
    }];
    let pointRequire = $state('1');
    let pointComparisonRequire = $state('1');
    let numberOfSelection = $state(1);

    function addLegacyRequired(type: string, required: boolean, operator: string) {
        if (!data || !Array.isArray(data.requireds)) return;

        data.requireds.push({
            required,
            requireds: [],
            orRequired: type === 'word' ? [{ req: '' }] : [],
            orRequireds: [],
            id: '',
            type,
            reqId: '',
            reqId1: '',
            reqId2: '',
            reqId3: '',
            reqPoints: 0,
            showRequired: app.defaultUseShowReq,
            operator,
            afterText: app.defaultAfterReq,
            beforeText: app.defaultBeforeReq,
            orNum: 1,
            selNum: Number(numberOfSelection) || 1,
            selFromOperators: '1',
            more: []
        });

        open = false;
    }

    function handleDialogClosed() {
        onclose();
    }
</script>

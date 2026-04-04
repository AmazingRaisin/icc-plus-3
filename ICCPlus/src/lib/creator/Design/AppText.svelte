<Dialog
    bind:open
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateTextIsOn ?? false, (e) => data.privateTextIsOn = e} onchange={() => {
                    if (data.privateTextIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateTextIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateTextIsOn');
                        let temp = JSON.parse(JSON.stringify(textStyling));
                        Object.keys(textStyling).forEach(key => {
                            if (Object.prototype.hasOwnProperty.call(inheritedStyleSource, key)) {
                                let val = inheritedStyleSource[key as keyof StyleType];
                                if (typeof val !== 'undefined') temp[key as keyof StyleType] = val;
                            }
                        });
                        data.styling = {...(data.styling || {}), ...temp};
                        if (!(data as any).varExpressions) (data as any).varExpressions = {};
                        Object.keys(temp).forEach((key) => {
                            if (inheritedExprOwner?.varExpressions && Object.prototype.hasOwnProperty.call(inheritedExprOwner.varExpressions, key)) {
                                (data as any).varExpressions[key] = inheritedExprOwner.varExpressions[key];
                            } else if (Object.prototype.hasOwnProperty.call((data as any).varExpressions, key)) {
                                delete (data as any).varExpressions[key];
                            }
                        });
                        (data as any).varExpressions = { ...(data as any).varExpressions };
                        styling = data.styling!;
                    } else {
                        Object.keys(textStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Text</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Text</span>
        {/if}
        <FormField>
            <Checkbox bind:checked={isTransparent} />
            {#snippet label()}
                Preview Behind Dialog
            {/snippet}
        </FormField>
    </Title>
    <Content class="p-0">
        <Card class="no-shadow">
            <CardContent>
                <div class:disabled={isDisabled} class="container-fluid">
                    <div class="row">
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Row Title</div>
                            <VarField
                                bind:value={() => styling.customRowTitle ?? false, (v) => styling.customRowTitle = v}
                                bind:expression={() => owner.varExpressions?.customRowTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customRowTitle = v; else delete owner.varExpressions.customRowTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customRowTitle')}
                                <Textfield class="mb-4" bind:value={() => styling.rowTitle ?? '', (e) => styling.rowTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.rowTitle}
                                    bind:expression={() => owner.varExpressions?.rowTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitle = v; else delete owner.varExpressions.rowTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Row Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.rowTitleTextSize ?? 0, (v) => styling.rowTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.rowTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleTextSize = v; else delete owner.varExpressions.rowTitleTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Row Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.rowTitleAlign}
                                bind:expression={() => owner.varExpressions?.rowTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleAlign = v; else delete owner.varExpressions.rowTitleAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Row Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.rowTitleColor ?? '#000000', (e) => styling.rowTitleColor = e} bind:expression={() => owner.varExpressions?.rowTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTitleColor = v; else delete owner.varExpressions.rowTitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="rowTitle" label="Row Title" />
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Row Text</div>
                            <VarField
                                bind:value={() => styling.customRowText ?? false, (v) => styling.customRowText = v}
                                bind:expression={() => owner.varExpressions?.customRowText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customRowText = v; else delete owner.varExpressions.customRowText; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customRowText')}
                                <Textfield class="mb-4" bind:value={() => styling.rowText ?? '', (e) => styling.rowText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.rowText}
                                    bind:expression={() => owner.varExpressions?.rowText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowText = v; else delete owner.varExpressions.rowText; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Row Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.rowTextTextSize ?? 0, (v) => styling.rowTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.rowTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextTextSize = v; else delete owner.varExpressions.rowTextTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Row Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.rowTextAlign}
                                bind:expression={() => owner.varExpressions?.rowTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextAlign = v; else delete owner.varExpressions.rowTextAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Row Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.rowTextColor ?? '#000000', (e) => styling.rowTextColor = e} bind:expression={() => owner.varExpressions?.rowTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowTextColor = v; else delete owner.varExpressions.rowTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="rowText" label="Row Text" />
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Choice Title</div>
                            <VarField
                                bind:value={() => styling.customObjectTitle ?? false, (v) => styling.customObjectTitle = v}
                                bind:expression={() => owner.varExpressions?.customObjectTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customObjectTitle = v; else delete owner.varExpressions.customObjectTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customObjectTitle')}
                                <Textfield class="mb-4" bind:value={() => styling.objectTitle ?? '', (e) => styling.objectTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.objectTitle}
                                    bind:expression={() => owner.varExpressions?.objectTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitle = v; else delete owner.varExpressions.objectTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Choice Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.objectTitleTextSize ?? 0, (v) => styling.objectTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.objectTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleTextSize = v; else delete owner.varExpressions.objectTitleTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Choice Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.objectTitleAlign}
                                bind:expression={() => owner.varExpressions?.objectTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleAlign = v; else delete owner.varExpressions.objectTitleAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Choice Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.objectTitleColor ?? '#000000', (e) => styling.objectTitleColor = e} bind:expression={() => owner.varExpressions?.objectTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTitleColor = v; else delete owner.varExpressions.objectTitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="objectTitle" label="Choice Title" />
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Choice Text</div>
                            <VarField
                                bind:value={() => styling.customObjectText ?? false, (v) => styling.customObjectText = v}
                                bind:expression={() => owner.varExpressions?.customObjectText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customObjectText = v; else delete owner.varExpressions.customObjectText; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customObjectText')}
                                <Textfield class="mb-4" bind:value={() => styling.objectText ?? '', (e) => styling.objectText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.objectText}
                                    bind:expression={() => owner.varExpressions?.objectText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectText = v; else delete owner.varExpressions.objectText; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Choice Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.objectTextTextSize ?? 0, (v) => styling.objectTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.objectTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextTextSize = v; else delete owner.varExpressions.objectTextTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Choice Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.objectTextAlign}
                                bind:expression={() => owner.varExpressions?.objectTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextAlign = v; else delete owner.varExpressions.objectTextAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Choice Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.objectTextColor ?? '#000000', (e) => styling.objectTextColor = e} bind:expression={() => owner.varExpressions?.objectTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.objectTextColor = v; else delete owner.varExpressions.objectTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="objectText" label="Choice Text" />
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Addon Title</div>
                            <VarField
                                bind:value={() => styling.customAddonTitle ?? false, (v) => styling.customAddonTitle = v}
                                bind:expression={() => owner.varExpressions?.customAddonTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customAddonTitle = v; else delete owner.varExpressions.customAddonTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customAddonTitle')}
                                <Textfield class="mb-4" bind:value={() => styling.addonTitle ?? '', (e) => styling.addonTitle = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.addonTitle}
                                    bind:expression={() => owner.varExpressions?.addonTitle ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitle = v; else delete owner.varExpressions.addonTitle; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Addon Title Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.addonTitleTextSize ?? 0, (v) => styling.addonTitleTextSize = v}
                                bind:expression={() => owner.varExpressions?.addonTitleTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleTextSize = v; else delete owner.varExpressions.addonTitleTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Addon Title Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.addonTitleAlign}
                                bind:expression={() => owner.varExpressions?.addonTitleAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleAlign = v; else delete owner.varExpressions.addonTitleAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Addon Title Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.addonTitleColor ?? '#000000', (e) => styling.addonTitleColor = e} bind:expression={() => owner.varExpressions?.addonTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTitleColor = v; else delete owner.varExpressions.addonTitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="addonTitle" label="Addon Title" />
                        </div>
                        <div class="col-lg-4 gy-2">
                            <div class="col-12 px-3">Addon Text</div>
                            <VarField
                                bind:value={() => styling.customAddonText ?? false, (v) => styling.customAddonText = v}
                                bind:expression={() => owner.varExpressions?.customAddonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customAddonText = v; else delete owner.varExpressions.customAddonText; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customAddonText')}
                                <Textfield class="mb-4" bind:value={() => styling.addonText ?? '', (e) => styling.addonText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.addonText}
                                    bind:expression={() => owner.varExpressions?.addonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonText = v; else delete owner.varExpressions.addonText; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Addon Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.addonTextTextSize ?? 0, (v) => styling.addonTextTextSize = v}
                                bind:expression={() => owner.varExpressions?.addonTextTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextTextSize = v; else delete owner.varExpressions.addonTextTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Addon Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.addonTextAlign}
                                bind:expression={() => owner.varExpressions?.addonTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextAlign = v; else delete owner.varExpressions.addonTextAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Addon Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.addonTextColor ?? '#000000', (e) => styling.addonTextColor = e} bind:expression={() => owner.varExpressions?.addonTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.addonTextColor = v; else delete owner.varExpressions.addonTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="addonText" label="Addon Text" />
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-6 gy-2">
                            <div class="col-12 px-3">Score and Requirement Text</div>
                            <VarField
                                bind:value={() => styling.customScoreText ?? false, (v) => styling.customScoreText = v}
                                bind:expression={() => owner.varExpressions?.customScoreText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customScoreText = v; else delete owner.varExpressions.customScoreText; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customScoreText')}
                                <Textfield class="mb-4" bind:value={() => styling.scoreText ?? '', (e) => styling.scoreText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.scoreText}
                                    bind:expression={() => owner.varExpressions?.scoreText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreText = v; else delete owner.varExpressions.scoreText; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Score Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.scoreTextSize ?? 0, (v) => styling.scoreTextSize = v}
                                bind:expression={() => owner.varExpressions?.scoreTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextSize = v; else delete owner.varExpressions.scoreTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Score Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.scoreTextAlign}
                                bind:expression={() => owner.varExpressions?.scoreTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextAlign = v; else delete owner.varExpressions.scoreTextAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Score Text Align"
                                    options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <div class="text-center">
                                <ColorVarField bind:value={() => styling.scoreTextColor ?? '#000000', (e) => styling.scoreTextColor = e} bind:expression={() => owner.varExpressions?.scoreTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.scoreTextColor = v; else delete owner.varExpressions.scoreTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="scoreText" label="Score Text" />
                        </div>
                        <div class="col-lg-6 gy-2">
                            <div class="col-12 px-3">Row Button Text</div>
                            <VarField
                                bind:value={() => styling.customRowButtonText ?? false, (v) => styling.customRowButtonText = v}
                                bind:expression={() => owner.varExpressions?.customRowButtonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.customRowButtonText = v; else delete owner.varExpressions.customRowButtonText; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Use Local Custom Font?"
                            />
                            {#if showExprSubOptions('customRowButtonText')}
                                <Textfield class="mb-4" bind:value={() => styling.rowButtonText ?? '', (e) => styling.rowButtonText = e} label="Text Font" variant="filled" />
                            {:else}
                                <VarField
                                    bind:value={styling.rowButtonText}
                                    bind:expression={() => owner.varExpressions?.rowButtonText ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowButtonText = v; else delete owner.varExpressions.rowButtonText; owner.varExpressions = {...owner.varExpressions}; }}
                                    type="select"
                                    label="Row Button Text Font"
                                    options={textFonts.map(f => ({ value: f, label: f }))}
                                />
                            {/if}
                            <VarField
                                bind:value={() => styling.rowButtonTextSize ?? 100, (v) => styling.rowButtonTextSize = v}
                                bind:expression={() => owner.varExpressions?.rowButtonTextSize ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowButtonTextSize = v; else delete owner.varExpressions.rowButtonTextSize; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Row Button Text Size"
                                placeholder="Text Size"
                            />
                            <VarField
                                bind:value={styling.rowButtonTextAlign}
                                bind:expression={() => owner.varExpressions?.rowButtonTextAlign ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowButtonTextAlign = v; else delete owner.varExpressions.rowButtonTextAlign; owner.varExpressions = {...owner.varExpressions}; }}
                                type="select"
                                label="Row Button Text Align"
                                options={textAlignments.map(a => ({ value: a, label: a }))}
                            />
                            <VarField
                                bind:value={() => styling.rowButtonTextColorIsOn ?? false, (v) => styling.rowButtonTextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.rowButtonTextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowButtonTextColorIsOn = v; else delete owner.varExpressions.rowButtonTextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Override Row Button Text Color"
                            />
                            <div class="text-center">
                                <div class:disabled={!showExprSubOptions('rowButtonTextColorIsOn')}>
                                    <ColorVarField bind:value={() => styling.rowButtonTextColor ?? '#FFFFFF', (e) => styling.rowButtonTextColor = e} bind:expression={() => owner.varExpressions?.rowButtonTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.rowButtonTextColor = v; else delete owner.varExpressions.rowButtonTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                                </div>
                            </div>
                            <TextAdvancedFields {styling} {owner} prefix="rowButtonText" label="Row Button Text" />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </Content>
    <Actions>
        <Button action="close">
            <Label class="dialog-actions--btn">Close</Label>
        </Button>
    </Actions>
</Dialog>
<script lang="ts">
    import Button, { Label } from '@smui/button';
    import Card, { Content as CardContent } from '@smui/card';
    import Checkbox from '@smui/checkbox';
    import ColorVarField from '$lib/store/ColorVarField.svelte';
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import FormField from '@smui/form-field';
    import TextAdvancedFields from './TextAdvancedFields.svelte';
    import Textfield from '$lib/custom/textfield/Textfield.svelte';
    import VarField from '$lib/store/VarField.svelte';
    import { app, textFonts, textStyling } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, textStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    let owner: any = data ?? app;
    const textAlignments = ['center', 'left', 'right', 'justify'];
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || textStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateTextIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, field));
    }
</script>

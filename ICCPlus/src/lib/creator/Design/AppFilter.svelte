<Dialog
    bind:open
    surface$style="width: 1400px; max-width: calc(100vw - 32px);"
    onSMUIDialogClosed={onclose}
    style={dialogStyle}
>
    <Title class="dialog-title" tabindex={0} autofocus>
        {#if typeof data !== 'undefined'}
            <FormField>
                <Checkbox bind:checked={() => data.privateFilterIsOn ?? false, (e) => data.privateFilterIsOn = e} onchange={() => {
                    if (data.privateFilterIsOn) {
                        const inheritedStyleSource = getInheritedStyleSource(data, 'privateFilterIsOn');
                        const inheritedExprOwner = getInheritedExpressionOwner(data, 'privateFilterIsOn');
                        let temp = JSON.parse(JSON.stringify(filterStyling));
                        Object.keys(filterStyling).forEach(key => {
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
                        Object.keys(filterStyling).forEach(key => {
                            if (data.styling && app.styling.hasOwnProperty(key)) {
                                delete data.styling[key as keyof StyleType];
                            }
                        });
                    }
                }} />
                {#snippet label()}
                    <span class="title--text">Filter</span>
                {/snippet}
            </FormField>
        {:else}
            <span class="title--text">Filter</span>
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
                        <div class="col-12 px-3 py-2 b-line">
                            <h5>Filter on Choice that is selected</h5>
                        </div>
                        <div class="col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selFilterVisibleIsOn ?? false, (v) => styling.selFilterVisibleIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterVisibleIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterVisibleIsOn = v; else delete owner.varExpressions.selFilterVisibleIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Hide the Choice Completely"
                            />
                            <VarField
                                bind:value={() => styling.selFilterTopHeightAdd ?? 0, (v) => styling.selFilterTopHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.selFilterTopHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterTopHeightAdd = v; else delete owner.varExpressions.selFilterTopHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Selected Filter Top Height Add"
                                placeholder="Top Height Add"
                            />
                            <VarField
                                bind:value={() => styling.selFilterBottomHeightAdd ?? 0, (v) => styling.selFilterBottomHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.selFilterBottomHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBottomHeightAdd = v; else delete owner.varExpressions.selFilterBottomHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Selected Filter Bottom Height Add"
                                placeholder="Bottom Height Add"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('selFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selFilterBlurIsOn ?? false, (v) => styling.selFilterBlurIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterBlurIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBlurIsOn = v; else delete owner.varExpressions.selFilterBlurIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Blur"
                            />
                            <VarField
                                bind:value={() => styling.selFilterBlur ?? 0, (v) => styling.selFilterBlur = v}
                                bind:expression={() => owner.varExpressions?.selFilterBlur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBlur = v; else delete owner.varExpressions.selFilterBlur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Blur"
                                placeholder="Blur"
                            />
                            <VarField
                                bind:value={() => styling.selFilterBrightIsOn ?? false, (v) => styling.selFilterBrightIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterBrightIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBrightIsOn = v; else delete owner.varExpressions.selFilterBrightIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Brightness"
                            />
                            <VarField
                                bind:value={() => styling.selFilterBright ?? 0, (v) => styling.selFilterBright = v}
                                bind:expression={() => owner.varExpressions?.selFilterBright ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBright = v; else delete owner.varExpressions.selFilterBright; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Brightness"
                                placeholder="Brightness"
                            />
                            <VarField
                                bind:value={() => styling.selFilterContIsOn ?? false, (v) => styling.selFilterContIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterContIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterContIsOn = v; else delete owner.varExpressions.selFilterContIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Contrast"
                            />
                            <VarField
                                bind:value={() => styling.selFilterCont ?? 0, (v) => styling.selFilterCont = v}
                                bind:expression={() => owner.varExpressions?.selFilterCont ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterCont = v; else delete owner.varExpressions.selFilterCont; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Contrast"
                                placeholder="Contrast"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('selFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selFilterHueIsOn ?? false, (v) => styling.selFilterHueIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterHueIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterHueIsOn = v; else delete owner.varExpressions.selFilterHueIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Hue Rotate"
                            />
                            <VarField
                                bind:value={() => styling.selFilterHue ?? 0, (v) => styling.selFilterHue = v}
                                bind:expression={() => owner.varExpressions?.selFilterHue ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterHue = v; else delete owner.varExpressions.selFilterHue; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Hue Rotate"
                                placeholder="Hue-rotate"
                            />
                            <VarField
                                bind:value={() => styling.selFilterInvertIsOn ?? false, (v) => styling.selFilterInvertIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterInvertIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterInvertIsOn = v; else delete owner.varExpressions.selFilterInvertIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Invert"
                            />
                            <VarField
                                bind:value={() => styling.selFilterInvert ?? 0, (v) => styling.selFilterInvert = v}
                                bind:expression={() => owner.varExpressions?.selFilterInvert ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterInvert = v; else delete owner.varExpressions.selFilterInvert; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Invert"
                                placeholder="Invert"
                            />
                            <VarField
                                bind:value={() => styling.selFilterSepiaIsOn ?? false, (v) => styling.selFilterSepiaIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterSepiaIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterSepiaIsOn = v; else delete owner.varExpressions.selFilterSepiaIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Sepia"
                            />
                            <VarField
                                bind:value={() => styling.selFilterSepia ?? 0, (v) => styling.selFilterSepia = v}
                                bind:expression={() => owner.varExpressions?.selFilterSepia ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterSepia = v; else delete owner.varExpressions.selFilterSepia; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Sepia"
                                placeholder="Sepia"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('selFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selFilterOpacIsOn ?? false, (v) => styling.selFilterOpacIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterOpacIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterOpacIsOn = v; else delete owner.varExpressions.selFilterOpacIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Opacity"
                            />
                            <VarField
                                bind:value={() => styling.selFilterOpac ?? 0, (v) => styling.selFilterOpac = v}
                                bind:expression={() => owner.varExpressions?.selFilterOpac ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterOpac = v; else delete owner.varExpressions.selFilterOpac; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Opacity"
                                placeholder="Opacity"
                            />
                            <VarField
                                bind:value={() => styling.selFilterSaturIsOn ?? false, (v) => styling.selFilterSaturIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterSaturIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterSaturIsOn = v; else delete owner.varExpressions.selFilterSaturIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Saturate"
                            />
                            <VarField
                                bind:value={() => styling.selFilterSatur ?? 0, (v) => styling.selFilterSatur = v}
                                bind:expression={() => owner.varExpressions?.selFilterSatur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterSatur = v; else delete owner.varExpressions.selFilterSatur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Saturate"
                                placeholder="Saturate"
                            />
                            <VarField
                                bind:value={() => styling.selFilterGrayIsOn ?? false, (v) => styling.selFilterGrayIsOn = v}
                                bind:expression={() => owner.varExpressions?.selFilterGrayIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterGrayIsOn = v; else delete owner.varExpressions.selFilterGrayIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Greyscale"
                            />
                            <VarField
                                bind:value={() => styling.selFilterGray ?? 0, (v) => styling.selFilterGray = v}
                                bind:expression={() => owner.varExpressions?.selFilterGray ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterGray = v; else delete owner.varExpressions.selFilterGray; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Greyscale"
                                placeholder="Greyscale"
                            />
                        </div>
                    </div>
                    <div class:disabled={showExprSubOptions('selFilterVisibleIsOn')} class="row">
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selBgColorIsOn ?? false, (v) => styling.selBgColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selBgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selBgColorIsOn = v; else delete owner.varExpressions.selBgColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Background Color"
                            />
                            <VarField
                                bind:value={() => styling.selOverlayOnImage ?? false, (v) => styling.selOverlayOnImage = v}
                                bind:expression={() => owner.varExpressions?.selOverlayOnImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selOverlayOnImage = v; else delete owner.varExpressions.selOverlayOnImage; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Overlay on Image?"
                            />
                            <div class:disabled={!showExprSubOptions('selBgColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterBgColor ?? '#000000', (e) => styling.selFilterBgColor = e} bind:expression={() => owner.varExpressions?.selFilterBgColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBgColor = v; else delete owner.varExpressions.selFilterBgColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selBorderColorIsOn ?? false, (v) => styling.selBorderColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selBorderColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selBorderColorIsOn = v; else delete owner.varExpressions.selBorderColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Border Color"
                            />
                            <div class:disabled={!showExprSubOptions('selBorderColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterBorderColor ?? '#000000', (e) => styling.selFilterBorderColor = e} bind:expression={() => owner.varExpressions?.selFilterBorderColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterBorderColor = v; else delete owner.varExpressions.selFilterBorderColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selImgBorderColorIsOn ?? false, (v) => styling.selImgBorderColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selImgBorderColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selImgBorderColorIsOn = v; else delete owner.varExpressions.selImgBorderColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Image Border Color"
                            />
                            <div class:disabled={!showExprSubOptions('selImgBorderColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterImgBorderColor ?? '#000000', (e) => styling.selFilterImgBorderColor = e} bind:expression={() => owner.varExpressions?.selFilterImgBorderColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterImgBorderColor = v; else delete owner.varExpressions.selFilterImgBorderColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selCTitleColorIsOn ?? false, (v) => styling.selCTitleColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selCTitleColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selCTitleColorIsOn = v; else delete owner.varExpressions.selCTitleColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Choice Title Color"
                            />
                            <div class:disabled={!showExprSubOptions('selCTitleColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterCTitleColor ?? '#000000', (e) => styling.selFilterCTitleColor = e} bind:expression={() => owner.varExpressions?.selFilterCTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterCTitleColor = v; else delete owner.varExpressions.selFilterCTitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                    </div>
                    <div class:disabled={showExprSubOptions('selFilterVisibleIsOn')} class="row">
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selCTextColorIsOn ?? false, (v) => styling.selCTextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selCTextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selCTextColorIsOn = v; else delete owner.varExpressions.selCTextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Choice Text Color"
                            />
                            <div class:disabled={!showExprSubOptions('selCTextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterCTextColor ?? '#000000', (e) => styling.selFilterCTextColor = e} bind:expression={() => owner.varExpressions?.selFilterCTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterCTextColor = v; else delete owner.varExpressions.selFilterCTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selATitleColorIsOn ?? false, (v) => styling.selATitleColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selATitleColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selATitleColorIsOn = v; else delete owner.varExpressions.selATitleColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Addon Title Color"
                            />
                            <div class:disabled={!showExprSubOptions('selATitleColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterATitleColor ?? '#000000', (e) => styling.selFilterATitleColor = e} bind:expression={() => owner.varExpressions?.selFilterATitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterATitleColor = v; else delete owner.varExpressions.selFilterATitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selATextColorIsOn ?? false, (v) => styling.selATextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selATextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selATextColorIsOn = v; else delete owner.varExpressions.selATextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Addon Text Color"
                            />
                            <div class:disabled={!showExprSubOptions('selATextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterATextColor ?? '#000000', (e) => styling.selFilterATextColor = e} bind:expression={() => owner.varExpressions?.selFilterATextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterATextColor = v; else delete owner.varExpressions.selFilterATextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.selScoreTextColorIsOn ?? false, (v) => styling.selScoreTextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.selScoreTextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selScoreTextColorIsOn = v; else delete owner.varExpressions.selScoreTextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Score & Requirement Color"
                            />
                            <div class:disabled={!showExprSubOptions('selScoreTextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.selFilterSTextColor ?? '#000000', (e) => styling.selFilterSTextColor = e} bind:expression={() => owner.varExpressions?.selFilterSTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.selFilterSTextColor = v; else delete owner.varExpressions.selFilterSTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                    </div>
                    <div class="row pt-5">
                        <div class="col-12 px-3 py-2 b-line">
                            <h5>Filter on Choice that is missing its required</h5>
                        </div>
                        <div class="col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqFilterVisibleIsOn ?? false, (v) => styling.reqFilterVisibleIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterVisibleIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterVisibleIsOn = v; else delete owner.varExpressions.reqFilterVisibleIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Hide the Choice Completely"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterTopHeightAdd ?? 0, (v) => styling.reqFilterTopHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.reqFilterTopHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterTopHeightAdd = v; else delete owner.varExpressions.reqFilterTopHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Required Filter Top Height Add"
                                placeholder="Top Height Add"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterBottomHeightAdd ?? 0, (v) => styling.reqFilterBottomHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.reqFilterBottomHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBottomHeightAdd = v; else delete owner.varExpressions.reqFilterBottomHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Required Filter Bottom Height Add"
                                placeholder="Bottom Height Add"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('reqFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqFilterBlurIsOn ?? false, (v) => styling.reqFilterBlurIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterBlurIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBlurIsOn = v; else delete owner.varExpressions.reqFilterBlurIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Blur"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterBlur ?? 0, (v) => styling.reqFilterBlur = v}
                                bind:expression={() => owner.varExpressions?.reqFilterBlur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBlur = v; else delete owner.varExpressions.reqFilterBlur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Blur"
                                placeholder="Blur"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterBrightIsOn ?? false, (v) => styling.reqFilterBrightIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterBrightIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBrightIsOn = v; else delete owner.varExpressions.reqFilterBrightIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Brightness"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterBright ?? 0, (v) => styling.reqFilterBright = v}
                                bind:expression={() => owner.varExpressions?.reqFilterBright ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBright = v; else delete owner.varExpressions.reqFilterBright; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Brightness"
                                placeholder="Brightness"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterContIsOn ?? false, (v) => styling.reqFilterContIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterContIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterContIsOn = v; else delete owner.varExpressions.reqFilterContIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Contrast"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterCont ?? 0, (v) => styling.reqFilterCont = v}
                                bind:expression={() => owner.varExpressions?.reqFilterCont ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterCont = v; else delete owner.varExpressions.reqFilterCont; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Contrast"
                                placeholder="Contrast"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('reqFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqFilterHueIsOn ?? false, (v) => styling.reqFilterHueIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterHueIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterHueIsOn = v; else delete owner.varExpressions.reqFilterHueIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Hue Rotate"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterHue ?? 0, (v) => styling.reqFilterHue = v}
                                bind:expression={() => owner.varExpressions?.reqFilterHue ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterHue = v; else delete owner.varExpressions.reqFilterHue; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Hue Rotate"
                                placeholder="Hue-rotate"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterInvertIsOn ?? false, (v) => styling.reqFilterInvertIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterInvertIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterInvertIsOn = v; else delete owner.varExpressions.reqFilterInvertIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Invert"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterInvert ?? 0, (v) => styling.reqFilterInvert = v}
                                bind:expression={() => owner.varExpressions?.reqFilterInvert ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterInvert = v; else delete owner.varExpressions.reqFilterInvert; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Invert"
                                placeholder="Invert"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterSepiaIsOn ?? false, (v) => styling.reqFilterSepiaIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterSepiaIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterSepiaIsOn = v; else delete owner.varExpressions.reqFilterSepiaIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Sepia"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterSepia ?? 0, (v) => styling.reqFilterSepia = v}
                                bind:expression={() => owner.varExpressions?.reqFilterSepia ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterSepia = v; else delete owner.varExpressions.reqFilterSepia; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Sepia"
                                placeholder="Sepia"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('reqFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqFilterOpacIsOn ?? false, (v) => styling.reqFilterOpacIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterOpacIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterOpacIsOn = v; else delete owner.varExpressions.reqFilterOpacIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Opacity"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterOpac ?? 0, (v) => styling.reqFilterOpac = v}
                                bind:expression={() => owner.varExpressions?.reqFilterOpac ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterOpac = v; else delete owner.varExpressions.reqFilterOpac; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Opacity"
                                placeholder="Opacity"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterSaturIsOn ?? false, (v) => styling.reqFilterSaturIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterSaturIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterSaturIsOn = v; else delete owner.varExpressions.reqFilterSaturIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Saturate"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterSatur ?? 0, (v) => styling.reqFilterSatur = v}
                                bind:expression={() => owner.varExpressions?.reqFilterSatur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterSatur = v; else delete owner.varExpressions.reqFilterSatur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Saturate"
                                placeholder="Saturate"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterGrayIsOn ?? false, (v) => styling.reqFilterGrayIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqFilterGrayIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterGrayIsOn = v; else delete owner.varExpressions.reqFilterGrayIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Greyscale"
                            />
                            <VarField
                                bind:value={() => styling.reqFilterGray ?? 0, (v) => styling.reqFilterGray = v}
                                bind:expression={() => owner.varExpressions?.reqFilterGray ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterGray = v; else delete owner.varExpressions.reqFilterGray; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Greyscale"
                                placeholder="Greyscale"
                            />
                        </div>
                    </div>
                    <div class:disabled={showExprSubOptions('reqFilterVisibleIsOn')} class="row">
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqBgColorIsOn ?? false, (v) => styling.reqBgColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqBgColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqBgColorIsOn = v; else delete owner.varExpressions.reqBgColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Background Color"
                            />
                            <VarField
                                bind:value={() => styling.reqOverlayOnImage ?? false, (v) => styling.reqOverlayOnImage = v}
                                bind:expression={() => owner.varExpressions?.reqOverlayOnImage ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqOverlayOnImage = v; else delete owner.varExpressions.reqOverlayOnImage; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Overlay on Image?"
                            />
                            <div class:disabled={!showExprSubOptions('reqBgColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterBgColor ?? '#000000', (e) => styling.reqFilterBgColor = e} bind:expression={() => owner.varExpressions?.reqFilterBgColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBgColor = v; else delete owner.varExpressions.reqFilterBgColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqBorderColorIsOn ?? false, (v) => styling.reqBorderColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqBorderColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqBorderColorIsOn = v; else delete owner.varExpressions.reqBorderColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Border Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqBorderColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterBorderColor ?? '#000000', (e) => styling.reqFilterBorderColor = e} bind:expression={() => owner.varExpressions?.reqFilterBorderColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterBorderColor = v; else delete owner.varExpressions.reqFilterBorderColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqImgBorderColorIsOn ?? false, (v) => styling.reqImgBorderColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqImgBorderColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqImgBorderColorIsOn = v; else delete owner.varExpressions.reqImgBorderColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Image Border Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqImgBorderColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterImgBorderColor ?? '#000000', (e) => styling.reqFilterImgBorderColor = e} bind:expression={() => owner.varExpressions?.reqFilterImgBorderColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterImgBorderColor = v; else delete owner.varExpressions.reqFilterImgBorderColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqCTitleColorIsOn ?? false, (v) => styling.reqCTitleColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqCTitleColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqCTitleColorIsOn = v; else delete owner.varExpressions.reqCTitleColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Choice Title Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqCTitleColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterCTitleColor ?? '#000000', (e) => styling.reqFilterCTitleColor = e} bind:expression={() => owner.varExpressions?.reqFilterCTitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterCTitleColor = v; else delete owner.varExpressions.reqFilterCTitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                    </div>
                    <div class:disabled={showExprSubOptions('reqFilterVisibleIsOn')} class="row">
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqCTextColorIsOn ?? false, (v) => styling.reqCTextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqCTextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqCTextColorIsOn = v; else delete owner.varExpressions.reqCTextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Choice Text Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqCTextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterCTextColor ?? '#000000', (e) => styling.reqFilterCTextColor = e} bind:expression={() => owner.varExpressions?.reqFilterCTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterCTextColor = v; else delete owner.varExpressions.reqFilterCTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqATitleColorIsOn ?? false, (v) => styling.reqATitleColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqATitleColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqATitleColorIsOn = v; else delete owner.varExpressions.reqATitleColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Addon Title Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqATitleColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterATitleColor ?? '#000000', (e) => styling.reqFilterATitleColor = e} bind:expression={() => owner.varExpressions?.reqFilterATitleColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterATitleColor = v; else delete owner.varExpressions.reqFilterATitleColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqATextColorIsOn ?? false, (v) => styling.reqATextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqATextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqATextColorIsOn = v; else delete owner.varExpressions.reqATextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Addon Text Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqATextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterATextColor ?? '#000000', (e) => styling.reqFilterATextColor = e} bind:expression={() => owner.varExpressions?.reqFilterATextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterATextColor = v; else delete owner.varExpressions.reqFilterATextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                        <div class="col-xl-3 col-lg-6 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.reqScoreTextColorIsOn ?? false, (v) => styling.reqScoreTextColorIsOn = v}
                                bind:expression={() => owner.varExpressions?.reqScoreTextColorIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqScoreTextColorIsOn = v; else delete owner.varExpressions.reqScoreTextColorIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Score & Requirement Color"
                            />
                            <div class:disabled={!showExprSubOptions('reqScoreTextColorIsOn')}>
                                <ColorVarField bind:value={() => styling.reqFilterSTextColor ?? '#000000', (e) => styling.reqFilterSTextColor = e} bind:expression={() => owner.varExpressions?.reqFilterSTextColor ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.reqFilterSTextColor = v; else delete owner.varExpressions.reqFilterSTextColor; owner.varExpressions = {...owner.varExpressions}; }} />
                            </div>
                        </div>
                    </div>
                    <div class="row pt-5">
                        <div class="col-12 px-3 py-2 b-line">
                            <h5>Filter on Choice that is not selected</h5>
                        </div>
                        <div class="col-12 gy-2">
                            <VarField
                                bind:value={() => styling.unselFilterVisibleIsOn ?? false, (v) => styling.unselFilterVisibleIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterVisibleIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterVisibleIsOn = v; else delete owner.varExpressions.unselFilterVisibleIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Hide the Choice Completely"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterTopHeightAdd ?? 0, (v) => styling.unselFilterTopHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.unselFilterTopHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterTopHeightAdd = v; else delete owner.varExpressions.unselFilterTopHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Unselected Filter Top Height Add"
                                placeholder="Top Height Add"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterBottomHeightAdd ?? 0, (v) => styling.unselFilterBottomHeightAdd = v}
                                bind:expression={() => owner.varExpressions?.unselFilterBottomHeightAdd ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterBottomHeightAdd = v; else delete owner.varExpressions.unselFilterBottomHeightAdd; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Unselected Filter Bottom Height Add"
                                placeholder="Bottom Height Add"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('unselFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.unselFilterBlurIsOn ?? false, (v) => styling.unselFilterBlurIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterBlurIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterBlurIsOn = v; else delete owner.varExpressions.unselFilterBlurIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Blur"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterBlur ?? 0, (v) => styling.unselFilterBlur = v}
                                bind:expression={() => owner.varExpressions?.unselFilterBlur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterBlur = v; else delete owner.varExpressions.unselFilterBlur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Blur"
                                placeholder="Blur"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterBrightIsOn ?? false, (v) => styling.unselFilterBrightIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterBrightIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterBrightIsOn = v; else delete owner.varExpressions.unselFilterBrightIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Brightness"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterBright ?? 0, (v) => styling.unselFilterBright = v}
                                bind:expression={() => owner.varExpressions?.unselFilterBright ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterBright = v; else delete owner.varExpressions.unselFilterBright; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Brightness"
                                placeholder="Brightness"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterContIsOn ?? false, (v) => styling.unselFilterContIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterContIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterContIsOn = v; else delete owner.varExpressions.unselFilterContIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Contrast"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterCont ?? 0, (v) => styling.unselFilterCont = v}
                                bind:expression={() => owner.varExpressions?.unselFilterCont ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterCont = v; else delete owner.varExpressions.unselFilterCont; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Contrast"
                                placeholder="Contrast"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('unselFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.unselFilterHueIsOn ?? false, (v) => styling.unselFilterHueIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterHueIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterHueIsOn = v; else delete owner.varExpressions.unselFilterHueIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Hue Rotate"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterHue ?? 0, (v) => styling.unselFilterHue = v}
                                bind:expression={() => owner.varExpressions?.unselFilterHue ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterHue = v; else delete owner.varExpressions.unselFilterHue; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Hue Rotate"
                                placeholder="Hue-rotate"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterInvertIsOn ?? false, (v) => styling.unselFilterInvertIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterInvertIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterInvertIsOn = v; else delete owner.varExpressions.unselFilterInvertIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Invert"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterInvert ?? 0, (v) => styling.unselFilterInvert = v}
                                bind:expression={() => owner.varExpressions?.unselFilterInvert ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterInvert = v; else delete owner.varExpressions.unselFilterInvert; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Invert"
                                placeholder="Invert"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterSepiaIsOn ?? false, (v) => styling.unselFilterSepiaIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterSepiaIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterSepiaIsOn = v; else delete owner.varExpressions.unselFilterSepiaIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Sepia"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterSepia ?? 0, (v) => styling.unselFilterSepia = v}
                                bind:expression={() => owner.varExpressions?.unselFilterSepia ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterSepia = v; else delete owner.varExpressions.unselFilterSepia; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Sepia"
                                placeholder="Sepia"
                            />
                        </div>
                        <div class:disabled={showExprSubOptions('unselFilterVisibleIsOn')} class="col-lg-4 col-12 gy-2">
                            <VarField
                                bind:value={() => styling.unselFilterOpacIsOn ?? false, (v) => styling.unselFilterOpacIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterOpacIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterOpacIsOn = v; else delete owner.varExpressions.unselFilterOpacIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Opacity"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterOpac ?? 0, (v) => styling.unselFilterOpac = v}
                                bind:expression={() => owner.varExpressions?.unselFilterOpac ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterOpac = v; else delete owner.varExpressions.unselFilterOpac; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Opacity"
                                placeholder="Opacity"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterSaturIsOn ?? false, (v) => styling.unselFilterSaturIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterSaturIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterSaturIsOn = v; else delete owner.varExpressions.unselFilterSaturIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Saturate"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterSatur ?? 0, (v) => styling.unselFilterSatur = v}
                                bind:expression={() => owner.varExpressions?.unselFilterSatur ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterSatur = v; else delete owner.varExpressions.unselFilterSatur; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Saturate"
                                placeholder="Saturate"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterGrayIsOn ?? false, (v) => styling.unselFilterGrayIsOn = v}
                                bind:expression={() => owner.varExpressions?.unselFilterGrayIsOn ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterGrayIsOn = v; else delete owner.varExpressions.unselFilterGrayIsOn; owner.varExpressions = {...owner.varExpressions}; }}
                                type="checkbox"
                                label="Enable Greyscale"
                            />
                            <VarField
                                bind:value={() => styling.unselFilterGray ?? 0, (v) => styling.unselFilterGray = v}
                                bind:expression={() => owner.varExpressions?.unselFilterGray ?? '', (v) => { if (!owner.varExpressions) owner.varExpressions = {}; if (v) owner.varExpressions.unselFilterGray = v; else delete owner.varExpressions.unselFilterGray; owner.varExpressions = {...owner.varExpressions}; }}
                                type="number"
                                label="Greyscale"
                                placeholder="Greyscale"
                            />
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
    import VarField from '$lib/store/VarField.svelte';
    import { app, filterStyling } from '$lib/store/store.svelte';
    import { getInheritedExpressionOwner, getInheritedStyleSource } from './privateStyleInheritance';
    import type { Choice, Row, Styling, filterStyling as StyleType, RowDesignGroup, ObjectDesignGroup } from '$lib/store/types';

    let { open, onclose, data }: { open: boolean; onclose: () => void; data?: Row | Choice | RowDesignGroup | ObjectDesignGroup } = $props();
    let owner: any = data ?? app;
    let styling = $state<Styling>(typeof data !== 'undefined' ? data.styling || filterStyling : app.styling);
    let isTransparent = $state(false);
    let dialogStyle = $derived(isTransparent ? 'opacity: 0.2' : '');
    let isDisabled = $derived(typeof data !== 'undefined' && !data.privateFilterIsOn);

    function showExprSubOptions(field: string): boolean {
        return !!(styling as any)?.[field]
            || (!!owner?.varExpressions && Object.prototype.hasOwnProperty.call(owner.varExpressions, field));
    }
</script>

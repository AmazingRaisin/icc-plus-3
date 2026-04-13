<Dialog
    bind:open
    escapeKeyAction={escapeKeyAction}
    scrimClickAction={scrimClickAction}
    surface$style="width: 1200px; max-width: calc(100vw - 32px);"
    style="text-align: center"
    onSMUIDialogClosed={beforeClose}
>
    <Title tabindex={0} autofocus>
        Image
    </Title>
    <Content>
        <div class="container">
            <div class="row g-2 image-upload-top-row mb-2">
                <div class={`col-12 ${(!getUseSavedImage() && !imgIsUrl) ? 'col-lg-6' : ''} image-upload-top-toggles`} class:image-upload-controls-locked={isImageSearchAddInProgress}>
                    {#if !(canHaveURL && imgIsUrl)}
                        <div class="mb-2 text-left">
                            <FormField>
                                <Switch bind:checked={() => getUseSavedImage(), (v) => setUseSavedImage(v)} color="secondary" class="switch-scale" disabled={isImageSearchAddInProgress} />
                                {#snippet label()}
                                    Use Saved Image ID.
                                {/snippet}
                            </FormField>
                        </div>
                    {/if}
                    {#if !getUseSavedImage() && canHaveURL}
                        <div class="text-left">
                            <FormField>
                                <Switch bind:checked={imgIsUrl} color="secondary" class="switch-scale" disabled={isImageSearchAddInProgress} />
                                {#snippet label()}
                                    Uploaded Image or External URL.
                                {/snippet}
                            </FormField>
                        </div>
                    {/if}
                </div>
                {#if !getUseSavedImage() && !imgIsUrl}
                    <div class="col-lg-6 col-12 image-upload-top-search">
                        <div class="image-search-top-row">
                            <input
                                id="image-search-query-top"
                                type="text"
                                class="form-control image-search-input"
                                placeholder="Image Search..."
                                bind:value={imageSearchDraftQuery}
                                oninput={persistImageSearchDraftQuery}
                                onkeydown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        openImageSearchResultsMenu();
                                    }
                                }}
                            >
                            <Button onclick={openImageSearchResultsMenu} variant="raised" class="image-search-top-btn">
                                <Label>Search</Label>
                            </Button>
                        </div>
                    </div>
                {/if}
            </div>
            {#if imageSearchGlobalError && !imageSearchMenuOpen}
                <div class="mb-2 text-left image-search-status image-search-status--error">{imageSearchGlobalError}</div>
            {/if}
            <div class="row image-upload-main-row">
                {#if getUseSavedImage()}
                    <div class="col col-lg-6" class:image-upload-controls-locked={isImageSearchAddInProgress}>
                        <VarField
                            bind:value={() => getSavedImageIdValue(), (v) => setSavedImageIdValue(v)}
                            bind:expression={() => getSavedImageIdExpression(), (v) => setSavedImageIdExpression(v)}
                            type="text"
                            label="Saved Image ID / Name"
                            placeholder="saved-image-id"
                        />
                    </div>
                    <div class="col col-lg-6" class:image-upload-controls-locked={isImageSearchAddInProgress}>
                        {#if getImage(imgObject, imgProp)}
                            <img class="d-block w-100" src={getImage(imgObject, imgProp)} alt="Saved Image" loading="lazy" oncontextmenu={openImagePreviewContextMenu}>
                        {:else}
                            <div class="border rounded p-4 text-center image-upload-saved-id-empty">
                                No saved image matches this ID.
                            </div>
                        {/if}
                    </div>
                {:else if imgIsUrl}
                    <div class="col col-lg-4" class:image-upload-controls-locked={isImageSearchAddInProgress}>
                        <Textfield bind:value={() => imgObject?.imageLink || '', (e) => {imgObject.imageLink = e}} label="External Image URL" variant="filled" disabled={isImageSearchAddInProgress} />
                        <Button onclick={() => {setImage(imgObject, imgProp, imgObject.imageLink)}} variant="raised" disabled={isImageSearchAddInProgress}>
                            <Label>Convert URL to Image</Label>
                        </Button>
                    </div>
                    <div class="col col-lg-8" class:image-upload-controls-locked={isImageSearchAddInProgress}>
                        {#if (typeof getImage(imgObject, imgProp) !== 'undefined' && getImage(imgObject, imgProp) !== '')}
                            <img class="d-block w-100" src={getImage(imgObject, imgProp)} alt="Converted" loading="lazy" oncontextmenu={openImagePreviewContextMenu}>
                            <Button onclick={() => {setImage(imgObject, imgProp, ''); delete imgObject.imageLink}} variant="raised" class="my-3" disabled={isImageSearchAddInProgress}>
                                <Label>Remove Photo</Label>
                            </Button>
                            <Textfield bind:value={() => imgObject?.imageSourceTooltip || '', (e) => {imgObject.imageSourceTooltip = e}} label="Tooltip That Shows When Hovering over it" variant="filled" disabled={isImageSearchAddInProgress} />
                        {/if}
                    </div>
                {:else}
                    <div class="col col-lg-4">
                        {#if isImageSearchAddInProgress}
                            <button
                                type="button"
                                class="image-upload-preview-slot image-upload-preview-slot--loading"
                                onclick={() => cancelActiveImageSearchAddReservation('preview-click')}
                                oncontextmenu={openImagePreviewContextMenu}
                            >
                                <img
                                    class="d-block w-100 image-upload-loading-preview"
                                    src={imageSearchLoadingPreviewUrl}
                                    alt="Loading image..."
                                >
                                <div class="image-upload-loading-preview__hint">Loading image... click preview to cancel</div>
                            </button>
                        {:else}
                            <div class="image-upload-preview-slot" oncontextmenu={openImagePreviewContextMenu}>
                                <PictureInput 
                                    hideChangeButton={true}
                                    removable={true}
                                    crop={false}
                                    prefill={isDataURL(getUploadPreviewImage()) ? getUploadPreviewImage() : ''}
                                    onchange={(e) => {
                                        if (isImageSearchAddInProgress) return;
                                        void importImageWithPolicies(e);
                                    }}
                                    onremove={() => {
                                        if (isImageSearchAddInProgress) return;
                                        setImage(imgObject, imgProp, '');
                                    }}
                                />
                            </div>
                        {/if}
                        <div class:hidden={!(getImage(imgObject, imgProp))} class="p-2">
                            <b>Before:</b>{originalSize} kB|<b>After:</b>{compressedSize} kB
                        </div>
                        <Textfield bind:value={() => imgObject?.imageSourceTooltip || '', (e) => {imgObject.imageSourceTooltip = e}} label="Tooltip That Shows When Hovering over it" variant="filled" disabled={isImageSearchAddInProgress} />
                        <div class="row g-2 mt-2">
                            <div class="col-8">
                                <Button
                                    onclick={toggleTransformImagePreview}
                                    variant="raised"
                                    style="width: 100%;"
                                    disabled={!getImage(imgObject, imgProp) || isImageSearchAddInProgress}
                                >
                                    <Label>{showTransformPreviewInUpload ? 'Original Image' : 'Preview Image Transforms'}</Label>
                                </Button>
                            </div>
                            <div class="col-4">
                                <Button
                                    onclick={openLargeImagePreview}
                                    variant="raised"
                                    style="width: 100%;"
                                    disabled={!getImage(imgObject, imgProp) || isImageSearchAddInProgress}
                                >
                                    <Label>Zoom</Label>
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-8" class:image-upload-tooling-locked={isImageSearchAddInProgress}>
                        <TabBar tabs={toolTabs} bind:active>
                            {#snippet tab(tab)}
                                <Tab {tab} disabled={isImageSearchAddInProgress}>
                                    <TabLabel>{tab}</TabLabel>
                                </Tab>
                            {/snippet}
                        </TabBar>
                        <Paper role="tabpanel" variant="unelevated" style={active !== 'Cropper' ? 'display: none;' : ''}>
                            <PaperContent>
                                <div class="row justify-center">
                                    <div class="col">
                                        <Textfield bind:value={aspectWidth} onchange={setAspectWidth} label="Width Aspect" type="number" variant="filled" />
                                    </div>
                                    <div class="col">
                                        <Textfield bind:value={aspectHeight} onchange={setAspectHeight} label="Height Aspect" type="number" variant="filled" />
                                    </div>
                                    <div class="col">
                                        <Button onclick={changeAspect} variant="raised" style="height: 100%;">
                                            <Label>Change Aspect</Label>
                                        </Button>
                                    </div>
                                    <div class="col">
                                        <Button onclick={disableAspect} variant="raised" style="height: 100%;" disabled={cropperAspectDisabled}>
                                            <Label>Disable Aspect</Label>
                                        </Button>
                                    </div>
                                </div>
                                <div class="mt-2">
                                    <Button onclick={cropImage} variant="raised">
                                        <Label>Crop Image</Label>
                                    </Button>
                                </div>
                                {#if (isDataURL(getImage(imgObject, imgProp)))}
                                    <div>
                                        <img bind:this={imageElement} alt="Cropper" src={getImage(imgObject, imgProp)} loading="lazy" class="cropper-image">
                                    </div>
                                {/if}
                            </PaperContent>
                        </Paper>
                        <Paper role="tabpanel" variant="unelevated" style={active !== 'Compress' ? 'display: none;' : ''}>
                            <PaperContent>
                                <div class="row justify-center">
                                    <div class="col">
                                        <Textfield bind:value={scale} onchange={redraw} label="Image Scale" type="number" variant="filled" />
                                    </div>
                                    <div class="col">
                                        <Textfield bind:value={quality} onchange={redraw} label="Image Quality" type="number" variant="filled" />
                                    </div>
                                    <div class="col">
                                        <Button onclick={compressImage} variant="raised" style="height: 100%;">
                                            <Label>Compress Image</Label>
                                        </Button>
                                    </div>
                                    {#if (isDataURL(getImage(imgObject, imgProp)))}
                                        <div class="pt-3 col col-12">
                                            <img class="d-block w-100" alt="Compress" src={getImage(imgObject, imgProp)} loading="lazy">
                                        </div>
                                    {/if}
                                </div>
                            </PaperContent>
                        </Paper>
                        <Paper role="tabpanel" variant="unelevated" style={active !== 'Background Removal' ? 'display: none;' : ''}>
                            <PaperContent>
                                <input
                                    bind:this={backgroundRemovalModelFileInput}
                                    type="file"
                                    accept=".onnx,application/octet-stream,model/onnx"
                                    style="display: none;"
                                    onchange={loadBackgroundRemovalModelFromInput}
                                />
                                {#if hasBackgroundRemovalModel}
                                    <div class="row justify-center">
                                        <div class="col col-lg-6">
                                            <Button onclick={removeBackground} variant="raised" style="height: 100%;" disabled={isRunningBackgroundRemoval}>
                                                <Label>{isRunningBackgroundRemoval ? 'Removing...' : 'Remove Background'}</Label>
                                            </Button>
                                        </div>
                                    </div>
                                    {#if backgroundRemovalModelName}
                                        <div class="mt-3 text-left">
                                            Loaded model: <b>{backgroundRemovalModelName}</b>
                                        </div>
                                    {/if}
                                    <div class="mt-2 text-left">
                                        Source: <b>{backgroundRemovalModelSourceLabel}</b>
                                    </div>
                                {:else}
                                    <div class="row justify-center">
                                        <div class="col col-lg-6">
                                            <Button onclick={loadBackgroundRemovalModel} variant="raised" style="height: 100%;" disabled={isLoadingBackgroundRemovalModel}>
                                                <Label>{isLoadingBackgroundRemovalModel ? 'Loading...' : 'Load Model'}</Label>
                                            </Button>
                                        </div>
                                        <div class="col col-lg-6">
                                            <Button onclick={downloadBackgroundRemovalModel} variant="raised" style="height: 100%;">
                                                <Label>Download Model</Label>
                                            </Button>
                                        </div>
                                    </div>
                                {/if}
                                {#if !supportsPersistentModelHandle}
                                    <div class="mt-3 text-left">
                                        Persistent file handles are unavailable in this browser. You can still load an ONNX model file.
                                    </div>
                                    <div class="mt-2 text-left">
                                        <FormField>
                                            <Switch bind:checked={cacheModelWhenNoFileSystemApi} onchange={cacheModelToggleChanged} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Cache model locally when loaded (disabled by default)
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <div class="mt-2 text-left">
                                        Cached model: <b>{hasCachedBackgroundRemovalModel ? `Available (${cachedBackgroundRemovalModelName || 'BEN2_Base.onnx'}${cachedBackgroundRemovalModelSize > 0 ? `, ${cachedBackgroundRemovalModelSizeText}` : ''})` : 'Not cached'}</b>
                                    </div>
                                    <div class="mt-2 text-left">
                                        <Button class="image-upload-disabled-fix" onclick={clearCachedBackgroundRemovalModel} variant="raised" disabled={!hasCachedBackgroundRemovalModel}>
                                            <Label>Clear Cached Model</Label>
                                        </Button>
                                    </div>
                                {/if}
                                <details class="mt-3 text-left">
                                    <summary><b>Important Info - Read this before running!</b></summary>
                                    <div class="mt-2">
                                        <p><small>BEN2 can temporarily use around <b>4-6 GB RAM</b> while running, depending on browser/hardware.</small></p>
                                        <p><small>DO NOT run this on mobile unless you want your phone to explode. To use, click the download button to download the BEN2 '.onnx' file. Once fully downloaded, click 'LOAD MODEL' and select the downloaded BEN2 '.onnx' file in the file picker. The model cache option here can be used to save the model file in the browser, meaning you don't have to re-pick the model everytime to run it. Though, if you enable model caching, make sure to click the 'Clear Cached Model' button before you close the page/site, otherwise the model will remain in cache, taking up unnecessary space.</small></p>
                                        <p><small>The model run time takes quite a bit. On my device it takes around 20-30s per image. This is due to it running on the CPU using some janky libraries, but it gets the job done. Regardless, it does work, you just need to wait a bit for it to finish. Depending on the image size, it will likely take longer to run, so using the image 'Compress' feature here may improve the run time.</small></p>
                                        <p><small>Also, while the model is running, do not close this menu.</small></p>
                                    </div>
                                </details>
                                {#if backgroundRemovalStatus || isRunningBackgroundRemoval}
                                    <div class="mt-3 text-left">
                                        <div>
                                            Status: <b>{backgroundRemovalStatus || 'Running...'}</b>
                                        </div>
                                        <div class="progress mt-2" style="height: 10px;">
                                            <div
                                                class="progress-bar progress-bar-striped"
                                                class:progress-bar-animated={isRunningBackgroundRemoval}
                                                role="progressbar"
                                                style={`width: ${backgroundRemovalProgress}%;`}
                                                aria-valuemin="0"
                                                aria-valuemax="100"
                                                aria-valuenow={backgroundRemovalProgress}
                                            ></div>
                                        </div>
                                    </div>
                                {/if}
                                {#if backgroundRemovalModelError}
                                    <div class="mt-3 text-left text-danger">
                                        {backgroundRemovalModelError}
                                    </div>
                                {/if}
                            </PaperContent>
                        </Paper>
                        <Paper role="tabpanel" variant="unelevated" style={active !== 'Transform' ? 'display: none;' : ''}>
                            <PaperContent>
                                <div class="transform-panel-content">
                                    <div class="row align-items-end">
                                    <div class="col-lg-4 col-12 text-left">
                                        <div class="transform-type-picker" bind:this={transformTypeDropdownRoot}>
                                            <div class="transform-type-picker__label">Add Transformation</div>
                                            <button
                                                type="button"
                                                class="transform-type-picker__trigger"
                                                onclick={toggleTransformTypeDropdown}
                                                aria-expanded={transformTypeDropdownOpen}
                                                aria-haspopup="listbox"
                                            >
                                                <span>{getTransformLabel(newTransformType)}</span>
                                                <span class="transform-type-picker__caret">▾</span>
                                            </button>
                                            {#if transformTypeDropdownOpen}
                                                <div class="transform-type-picker__menu" role="listbox" tabindex="-1">
                                                    <div class="transform-type-picker__categories">
                                                        {#each transformTypeCategories as category}
                                                            <button
                                                                type="button"
                                                                class="transform-type-picker__category-btn"
                                                                class:transform-type-picker__category-btn--active={openTransformTypeCategoryId === category.id}
                                                                onclick={(event) => selectTransformTypeCategory(category.id, event)}
                                                            >
                                                                <span>{category.label}</span>
                                                                <span>›</span>
                                                            </button>
                                                        {/each}
                                                    </div>
                                                    <div class="transform-type-picker__items">
                                                        {#if activeTransformTypeCategory}
                                                            {#each activeTransformTypeCategory.items as item}
                                                                <button
                                                                    type="button"
                                                                    class="transform-type-picker__item-btn"
                                                                    class:transform-type-picker__item-btn--selected={newTransformType === item.value}
                                                                    onclick={(event) => selectTransformTypeFromMenu(item.value, event)}
                                                                >
                                                                    <span>{item.label}</span>
                                                                    {#if newTransformType === item.value}
                                                                        <span>✓</span>
                                                                    {/if}
                                                                </button>
                                                            {/each}
                                                        {/if}
                                                    </div>
                                                </div>
                                            {/if}
                                        </div>
                                    </div>
                                    <div class="col-lg-2 col-12 mt-2 mt-lg-0">
                                        <Button onclick={addTransformOperation} variant="raised" class="transform-action-btn" style="width: 100%; min-height: 56px;">
                                            <Label>Add</Label>
                                        </Button>
                                    </div>
                                    <div class="col-lg-2 col-12 mt-2 mt-lg-0">
                                        <Button onclick={applyTransformations} variant="raised" class="transform-action-btn" style="width: 100%; min-height: 56px;" disabled={isApplyingTransform || transformOperations.length === 0}>
                                            <Label>{isApplyingTransform ? 'Applying...' : 'Apply'}</Label>
                                        </Button>
                                    </div>
                                    <div class="col-lg-2 col-12 mt-2 mt-lg-0">
                                        <Button onclick={() => openTransformPresetMenu('save')} variant="raised" class="transform-action-btn" style="width: 100%; min-height: 56px;" disabled={transformOperations.length === 0}>
                                            <Label>Save</Label>
                                        </Button>
                                    </div>
                                    <div class="col-lg-2 col-12 mt-2 mt-lg-0">
                                        <Button onclick={() => openTransformPresetMenu('load')} variant="raised" class="transform-action-btn" style="width: 100%; min-height: 56px;">
                                            <Label>Load</Label>
                                        </Button>
                                    </div>
                                    </div>

                                    <div class="transform-scroll-box">
                                        {#if transformOperations.length === 0}
                                            <div class="text-muted text-left">
                                                No transforms added.
                                            </div>
                                        {:else}
                                            {#each transformOperations as operation, index (operation.id)}
                                                <div class="border rounded p-2 mt-2 text-left transform-op-card">
                                                <div class="transform-op-header">
                                                    <b>{getTransformLabel(operation.type)}</b>
                                                    <div class="transform-op-actions">
                                                        <Button class="image-upload-disabled-fix" variant="raised" disabled={index === 0} onclick={() => moveTransformOperation(index, -1)}>
                                                            <Label>↑</Label>
                                                        </Button>
                                                        <Button class="image-upload-disabled-fix" variant="raised" disabled={index === transformOperations.length - 1} onclick={() => moveTransformOperation(index, 1)}>
                                                            <Label>↓</Label>
                                                        </Button>
                                                        <Button variant="raised" onclick={() => removeTransformOperation(operation.id)}>
                                                            <Label>Remove</Label>
                                                        </Button>
                                                    </div>
                                                </div>

                                            {#if operation.type === 'brightness'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-brightness-${operation.id}`}>Brightness (%)</label>
                                                        <input
                                                            id={`transform-brightness-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="500"
                                                            step="1"
                                                            value={operation.brightness ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'brightness', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="500"
                                                        step="1"
                                                        value={operation.brightness ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'brightness', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'contrast'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-contrast-${operation.id}`}>Contrast (%)</label>
                                                        <input
                                                            id={`transform-contrast-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="500"
                                                            step="1"
                                                            value={operation.contrast ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'contrast', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="500"
                                                        step="1"
                                                        value={operation.contrast ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'contrast', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'saturate'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-saturate-${operation.id}`}>Saturation (%)</label>
                                                        <input
                                                            id={`transform-saturate-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="500"
                                                            step="1"
                                                            value={operation.saturate ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'saturate', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="500"
                                                        step="1"
                                                        value={operation.saturate ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'saturate', (e.currentTarget as HTMLInputElement).value, 0, 500)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'hue'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-hue-${operation.id}`}>Hue Shift (degrees)</label>
                                                        <input
                                                            id={`transform-hue-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-360"
                                                            max="360"
                                                            step="1"
                                                            value={operation.hue ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'hue', (e.currentTarget as HTMLInputElement).value, -360, 360)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-360"
                                                        max="360"
                                                        step="1"
                                                        value={operation.hue ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'hue', (e.currentTarget as HTMLInputElement).value, -360, 360)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'opacity'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-opacity-amount-${operation.id}`}>Reduce Alpha (0-256)</label>
                                                        <input
                                                            id={`transform-opacity-amount-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="256"
                                                            step="1"
                                                            value={operation.opacityAmount ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'opacityAmount', (e.currentTarget as HTMLInputElement).value, 0, 256)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="256"
                                                        step="1"
                                                        value={operation.opacityAmount ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'opacityAmount', (e.currentTarget as HTMLInputElement).value, 0, 256)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'rotate'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-rotate-angle-${operation.id}`}>Angle (degrees)</label>
                                                        <input
                                                            id={`transform-rotate-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-360"
                                                            max="360"
                                                            step="0.1"
                                                            value={operation.rotateAngle ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateAngle', (e.currentTarget as HTMLInputElement).value, -360, 360)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-360"
                                                        max="360"
                                                        step="0.1"
                                                        value={operation.rotateAngle ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateAngle', (e.currentTarget as HTMLInputElement).value, -360, 360)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-rotate-center-x-${operation.id}`}>Center X (%)</label>
                                                        <input
                                                            id={`transform-rotate-center-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.rotateCenterXPercent ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateCenterXPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.rotateCenterXPercent ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateCenterXPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-rotate-center-y-${operation.id}`}>Center Y (%)</label>
                                                        <input
                                                            id={`transform-rotate-center-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.rotateCenterYPercent ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateCenterYPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.rotateCenterYPercent ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'rotateCenterYPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'scale'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-scale-amount-${operation.id}`}>Scale (%)</label>
                                                        <input
                                                            id={`transform-scale-amount-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="400"
                                                            step="0.1"
                                                            value={operation.scaleAmount ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleAmount', (e.currentTarget as HTMLInputElement).value, 0, 400)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="400"
                                                        step="0.1"
                                                        value={operation.scaleAmount ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleAmount', (e.currentTarget as HTMLInputElement).value, 0, 400)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-scale-center-x-${operation.id}`}>Center X (%)</label>
                                                        <input
                                                            id={`transform-scale-center-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.scaleCenterXPercent ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleCenterXPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.scaleCenterXPercent ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleCenterXPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-scale-center-y-${operation.id}`}>Center Y (%)</label>
                                                        <input
                                                            id={`transform-scale-center-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.scaleCenterYPercent ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleCenterYPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.scaleCenterYPercent ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'scaleCenterYPercent', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'shift'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-shift-x-${operation.id}`}>Shift X (px)</label>
                                                        <input
                                                            id={`transform-shift-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-4096"
                                                            max="4096"
                                                            step="1"
                                                            value={operation.shiftX ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftX', (e.currentTarget as HTMLInputElement).value, -4096, 4096)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-4096"
                                                        max="4096"
                                                        step="1"
                                                        value={operation.shiftX ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftX', (e.currentTarget as HTMLInputElement).value, -4096, 4096)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-shift-y-${operation.id}`}>Shift Y (px)</label>
                                                        <input
                                                            id={`transform-shift-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-4096"
                                                            max="4096"
                                                            step="1"
                                                            value={operation.shiftY ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftY', (e.currentTarget as HTMLInputElement).value, -4096, 4096)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-4096"
                                                        max="4096"
                                                        step="1"
                                                        value={operation.shiftY ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftY', (e.currentTarget as HTMLInputElement).value, -4096, 4096)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'tile'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tile-seam-width-${operation.id}`}>Seam Width (px)</label>
                                                        <input
                                                            id={`transform-tile-seam-width-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="1024"
                                                            step="1"
                                                            value={operation.tileSeamWidth ?? 64}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tileSeamWidth', (e.currentTarget as HTMLInputElement).value, 1, 1024)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="1024"
                                                        step="1"
                                                        value={operation.tileSeamWidth ?? 64}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tileSeamWidth', (e.currentTarget as HTMLInputElement).value, 1, 1024)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tile-feather-${operation.id}`}>Feather (px)</label>
                                                        <input
                                                            id={`transform-tile-feather-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="512"
                                                            step="1"
                                                            value={operation.tileFeather ?? 20}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tileFeather', (e.currentTarget as HTMLInputElement).value, 0, 512)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="512"
                                                        step="1"
                                                        value={operation.tileFeather ?? 20}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tileFeather', (e.currentTarget as HTMLInputElement).value, 0, 512)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tile-detail-${operation.id}`}>Detail Preserve (%)</label>
                                                        <input
                                                            id={`transform-tile-detail-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.tileDetailPreserve ?? 35}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tileDetailPreserve', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.tileDetailPreserve ?? 35}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tileDetailPreserve', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tile-edge-match-${operation.id}`}>Edge Match (%)</label>
                                                        <input
                                                            id={`transform-tile-edge-match-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.tileEdgeMatch ?? 55}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tileEdgeMatch', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.tileEdgeMatch ?? 55}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tileEdgeMatch', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tile-count-${operation.id}`}>Tile Count (N x N)</label>
                                                        <input
                                                            id={`transform-tile-count-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="8"
                                                            step="1"
                                                            value={operation.tileCount ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tileCount', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="8"
                                                        step="1"
                                                        value={operation.tileCount ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tileCount', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'blur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-blur-${operation.id}`}>Blur Radius (px)</label>
                                                        <input
                                                            id={`transform-blur-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="128"
                                                            step="1"
                                                            value={operation.blur ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'blur', (e.currentTarget as HTMLInputElement).value, 0, 128)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="128"
                                                        step="1"
                                                        value={operation.blur ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'blur', (e.currentTarget as HTMLInputElement).value, 0, 128)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'gaussianBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-gaussian-radius-${operation.id}`}>Gaussian Radius</label>
                                                        <input
                                                            id={`transform-gaussian-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="200"
                                                            step="1"
                                                            value={operation.gaussianRadius ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'gaussianRadius', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="200"
                                                        step="1"
                                                        value={operation.gaussianRadius ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'gaussianRadius', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'motionBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-motion-angle-${operation.id}`}>Angle</label>
                                                        <input
                                                            id={`transform-motion-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-180"
                                                            max="180"
                                                            step="0.1"
                                                            value={operation.motionAngle ?? 25}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'motionAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-180"
                                                        max="180"
                                                        step="0.1"
                                                        value={operation.motionAngle ?? 25}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'motionAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-motion-distance-${operation.id}`}>Distance</label>
                                                        <input
                                                            id={`transform-motion-distance-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="200"
                                                            step="1"
                                                            value={operation.motionDistance ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'motionDistance', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="200"
                                                        step="1"
                                                        value={operation.motionDistance ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'motionDistance', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 text-left">
                                                    <label class="transform-check-row">
                                                        <input
                                                            type="checkbox"
                                                            checked={operation.motionCentered ?? true}
                                                            onchange={(e) => updateTransformOperationBoolean(operation.id, 'motionCentered', (e.currentTarget as HTMLInputElement).checked)}
                                                        >
                                                        <span>Centered</span>
                                                    </label>
                                                </div>
                                            {/if}

                                            {#if operation.type === 'radialBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-radial-angle-${operation.id}`}>Angle</label>
                                                        <input
                                                            id={`transform-radial-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="360"
                                                            step="0.1"
                                                            value={operation.radialAngle ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'radialAngle', (e.currentTarget as HTMLInputElement).value, 0, 360)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="360"
                                                        step="0.1"
                                                        value={operation.radialAngle ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'radialAngle', (e.currentTarget as HTMLInputElement).value, 0, 360)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-radial-offset-x-${operation.id}`}>Offset X</label>
                                                        <input
                                                            id={`transform-radial-offset-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-2"
                                                            max="2"
                                                            step="0.01"
                                                            value={operation.radialOffsetX ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'radialOffsetX', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-2"
                                                        max="2"
                                                        step="0.01"
                                                        value={operation.radialOffsetX ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'radialOffsetX', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-radial-offset-y-${operation.id}`}>Offset Y</label>
                                                        <input
                                                            id={`transform-radial-offset-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-2"
                                                            max="2"
                                                            step="0.01"
                                                            value={operation.radialOffsetY ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'radialOffsetY', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-2"
                                                        max="2"
                                                        step="0.01"
                                                        value={operation.radialOffsetY ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'radialOffsetY', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-radial-quality-${operation.id}`}>Quality</label>
                                                        <input
                                                            id={`transform-radial-quality-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="5"
                                                            step="1"
                                                            value={operation.radialQuality ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'radialQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="5"
                                                        step="1"
                                                        value={operation.radialQuality ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'radialQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'zoomBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-zoom-amount-${operation.id}`}>Amount</label>
                                                        <input
                                                            id={`transform-zoom-amount-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.zoomAmount ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomAmount', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.zoomAmount ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomAmount', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-zoom-offset-x-${operation.id}`}>Offset X</label>
                                                        <input
                                                            id={`transform-zoom-offset-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-2"
                                                            max="2"
                                                            step="0.01"
                                                            value={operation.zoomOffsetX ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomOffsetX', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-2"
                                                        max="2"
                                                        step="0.01"
                                                        value={operation.zoomOffsetX ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomOffsetX', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-zoom-offset-y-${operation.id}`}>Offset Y</label>
                                                        <input
                                                            id={`transform-zoom-offset-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-2"
                                                            max="2"
                                                            step="0.01"
                                                            value={operation.zoomOffsetY ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomOffsetY', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-2"
                                                        max="2"
                                                        step="0.01"
                                                        value={operation.zoomOffsetY ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'zoomOffsetY', (e.currentTarget as HTMLInputElement).value, -2, 2)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'medianBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-median-radius-${operation.id}`}>Radius</label>
                                                        <input
                                                            id={`transform-median-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="200"
                                                            step="1"
                                                            value={operation.medianRadius ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'medianRadius', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="200"
                                                        step="1"
                                                        value={operation.medianRadius ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'medianRadius', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-median-percentile-${operation.id}`}>Percentile</label>
                                                        <input
                                                            id={`transform-median-percentile-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.medianPercentile ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'medianPercentile', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.medianPercentile ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'medianPercentile', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'surfaceBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-surface-radius-${operation.id}`}>Radius</label>
                                                        <input
                                                            id={`transform-surface-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="100"
                                                            step="1"
                                                            value={operation.surfaceRadius ?? 6}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'surfaceRadius', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="100"
                                                        step="1"
                                                        value={operation.surfaceRadius ?? 6}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'surfaceRadius', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-surface-threshold-${operation.id}`}>Threshold</label>
                                                        <input
                                                            id={`transform-surface-threshold-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="100"
                                                            step="1"
                                                            value={operation.surfaceThreshold ?? 15}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'surfaceThreshold', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="100"
                                                        step="1"
                                                        value={operation.surfaceThreshold ?? 15}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'surfaceThreshold', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'fragmentBlur'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-fragment-count-${operation.id}`}>Fragments</label>
                                                        <input
                                                            id={`transform-fragment-count-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="2"
                                                            max="50"
                                                            step="1"
                                                            value={operation.fragmentCount ?? 4}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentCount', (e.currentTarget as HTMLInputElement).value, 2, 50)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="2"
                                                        max="50"
                                                        step="1"
                                                        value={operation.fragmentCount ?? 4}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentCount', (e.currentTarget as HTMLInputElement).value, 2, 50)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-fragment-distance-${operation.id}`}>Distance</label>
                                                        <input
                                                            id={`transform-fragment-distance-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.fragmentDistance ?? 8}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentDistance', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.fragmentDistance ?? 8}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentDistance', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-fragment-rotation-${operation.id}`}>Rotation</label>
                                                        <input
                                                            id={`transform-fragment-rotation-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="360"
                                                            step="1"
                                                            value={operation.fragmentRotation ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentRotation', (e.currentTarget as HTMLInputElement).value, 0, 360)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="360"
                                                        step="1"
                                                        value={operation.fragmentRotation ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'fragmentRotation', (e.currentTarget as HTMLInputElement).value, 0, 360)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'pixelate'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-pixelate-cell-${operation.id}`}>Cell Size</label>
                                                        <input
                                                            id={`transform-pixelate-cell-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="100"
                                                            step="1"
                                                            value={operation.pixelateCellSize ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'pixelateCellSize', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="100"
                                                        step="1"
                                                        value={operation.pixelateCellSize ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'pixelateCellSize', (e.currentTarget as HTMLInputElement).value, 1, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'crystallize'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-crystallize-cell-${operation.id}`}>Cell Size</label>
                                                        <input
                                                            id={`transform-crystallize-cell-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="2"
                                                            max="250"
                                                            step="1"
                                                            value={operation.crystallizeCellSize ?? 8}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'crystallizeCellSize', (e.currentTarget as HTMLInputElement).value, 2, 250)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="2"
                                                        max="250"
                                                        step="1"
                                                        value={operation.crystallizeCellSize ?? 8}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'crystallizeCellSize', (e.currentTarget as HTMLInputElement).value, 2, 250)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-crystallize-quality-${operation.id}`}>Quality</label>
                                                        <input
                                                            id={`transform-crystallize-quality-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="5"
                                                            step="1"
                                                            value={operation.crystallizeQuality ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'crystallizeQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="5"
                                                        step="1"
                                                        value={operation.crystallizeQuality ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'crystallizeQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'inkSketch'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-ink-outline-${operation.id}`}>Ink Outline</label>
                                                        <input
                                                            id={`transform-ink-outline-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="99"
                                                            step="1"
                                                            value={operation.inkOutline ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'inkOutline', (e.currentTarget as HTMLInputElement).value, 0, 99)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="99"
                                                        step="1"
                                                        value={operation.inkOutline ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'inkOutline', (e.currentTarget as HTMLInputElement).value, 0, 99)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-ink-coloring-${operation.id}`}>Coloring</label>
                                                        <input
                                                            id={`transform-ink-coloring-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.inkColoring ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'inkColoring', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.inkColoring ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'inkColoring', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'oilPainting'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-oil-brush-${operation.id}`}>Brush Size</label>
                                                        <input
                                                            id={`transform-oil-brush-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="8"
                                                            step="1"
                                                            value={operation.oilBrushSize ?? 3}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'oilBrushSize', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="8"
                                                        step="1"
                                                        value={operation.oilBrushSize ?? 3}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'oilBrushSize', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-oil-coarse-${operation.id}`}>Coarseness</label>
                                                        <input
                                                            id={`transform-oil-coarse-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="3"
                                                            max="255"
                                                            step="1"
                                                            value={operation.oilCoarseness ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'oilCoarseness', (e.currentTarget as HTMLInputElement).value, 3, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="3"
                                                        max="255"
                                                        step="1"
                                                        value={operation.oilCoarseness ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'oilCoarseness', (e.currentTarget as HTMLInputElement).value, 3, 255)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'pencilSketch'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-pencil-tip-${operation.id}`}>Pencil Tip Size</label>
                                                        <input
                                                            id={`transform-pencil-tip-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="20"
                                                            step="1"
                                                            value={operation.pencilTipSize ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'pencilTipSize', (e.currentTarget as HTMLInputElement).value, 1, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="20"
                                                        step="1"
                                                        value={operation.pencilTipSize ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'pencilTipSize', (e.currentTarget as HTMLInputElement).value, 1, 20)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-pencil-range-${operation.id}`}>Color Range</label>
                                                        <input
                                                            id={`transform-pencil-range-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-20"
                                                            max="20"
                                                            step="1"
                                                            value={operation.pencilColorRange ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'pencilColorRange', (e.currentTarget as HTMLInputElement).value, -20, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-20"
                                                        max="20"
                                                        step="1"
                                                        value={operation.pencilColorRange ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'pencilColorRange', (e.currentTarget as HTMLInputElement).value, -20, 20)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'addNoise'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-noise-intensity-${operation.id}`}>Intensity</label>
                                                        <input
                                                            id={`transform-noise-intensity-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.addNoiseIntensity ?? 64}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseIntensity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.addNoiseIntensity ?? 64}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseIntensity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-noise-saturation-${operation.id}`}>Saturation</label>
                                                        <input
                                                            id={`transform-noise-saturation-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="400"
                                                            step="1"
                                                            value={operation.addNoiseSaturation ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseSaturation', (e.currentTarget as HTMLInputElement).value, 0, 400)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="400"
                                                        step="1"
                                                        value={operation.addNoiseSaturation ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseSaturation', (e.currentTarget as HTMLInputElement).value, 0, 400)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-noise-coverage-${operation.id}`}>Coverage (%)</label>
                                                        <input
                                                            id={`transform-noise-coverage-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.addNoiseCoverage ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseCoverage', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.addNoiseCoverage ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'addNoiseCoverage', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'reduceNoise'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-reduce-noise-radius-${operation.id}`}>Radius</label>
                                                        <input
                                                            id={`transform-reduce-noise-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="200"
                                                            step="1"
                                                            value={operation.reduceNoiseRadius ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'reduceNoiseRadius', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="200"
                                                        step="1"
                                                        value={operation.reduceNoiseRadius ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'reduceNoiseRadius', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-reduce-noise-strength-${operation.id}`}>Strength</label>
                                                        <input
                                                            id={`transform-reduce-noise-strength-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.reduceNoiseStrength ?? 0.4}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'reduceNoiseStrength', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.reduceNoiseStrength ?? 0.4}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'reduceNoiseStrength', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'bulge'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-bulge-amount-${operation.id}`}>Amount</label>
                                                        <input
                                                            id={`transform-bulge-amount-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-200"
                                                            max="100"
                                                            step="1"
                                                            value={operation.bulgeAmount ?? 45}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeAmount', (e.currentTarget as HTMLInputElement).value, -200, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-200"
                                                        max="100"
                                                        step="1"
                                                        value={operation.bulgeAmount ?? 45}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeAmount', (e.currentTarget as HTMLInputElement).value, -200, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-bulge-offset-x-${operation.id}`}>Offset X</label>
                                                        <input
                                                            id={`transform-bulge-offset-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-1"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.bulgeOffsetX ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeOffsetX', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-1"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.bulgeOffsetX ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeOffsetX', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-bulge-offset-y-${operation.id}`}>Offset Y</label>
                                                        <input
                                                            id={`transform-bulge-offset-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-1"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.bulgeOffsetY ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeOffsetY', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-1"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.bulgeOffsetY ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'bulgeOffsetY', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'dents'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-scale-${operation.id}`}>Scale</label>
                                                        <input
                                                            id={`transform-dents-scale-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="200"
                                                            step="1"
                                                            value={operation.dentsScale ?? 25}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsScale', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="200"
                                                        step="1"
                                                        value={operation.dentsScale ?? 25}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsScale', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-refraction-${operation.id}`}>Refraction</label>
                                                        <input
                                                            id={`transform-dents-refraction-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="200"
                                                            step="1"
                                                            value={operation.dentsRefraction ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsRefraction', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="200"
                                                        step="1"
                                                        value={operation.dentsRefraction ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsRefraction', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-roughness-${operation.id}`}>Roughness</label>
                                                        <input
                                                            id={`transform-dents-roughness-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.dentsRoughness ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsRoughness', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.dentsRoughness ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsRoughness', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-tension-${operation.id}`}>Tension</label>
                                                        <input
                                                            id={`transform-dents-tension-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.dentsTension ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsTension', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.dentsTension ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsTension', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-quality-${operation.id}`}>Quality</label>
                                                        <input
                                                            id={`transform-dents-quality-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="5"
                                                            step="1"
                                                            value={operation.dentsQuality ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="5"
                                                        step="1"
                                                        value={operation.dentsQuality ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-dents-seed-${operation.id}`}>Seed</label>
                                                        <input
                                                            id={`transform-dents-seed-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="255"
                                                            step="1"
                                                            value={operation.dentsSeed ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsSeed', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="255"
                                                        step="1"
                                                        value={operation.dentsSeed ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'dentsSeed', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'frostedGlass'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-frosted-max-${operation.id}`}>Max Scatter Radius</label>
                                                        <input
                                                            id={`transform-frosted-max-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="200"
                                                            step="0.1"
                                                            value={operation.frostedMaxScatter ?? 3}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedMaxScatter', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="200"
                                                        step="0.1"
                                                        value={operation.frostedMaxScatter ?? 3}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedMaxScatter', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-frosted-min-${operation.id}`}>Min Scatter Radius</label>
                                                        <input
                                                            id={`transform-frosted-min-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="200"
                                                            step="0.1"
                                                            value={operation.frostedMinScatter ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedMinScatter', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="200"
                                                        step="0.1"
                                                        value={operation.frostedMinScatter ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedMinScatter', (e.currentTarget as HTMLInputElement).value, 0, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-frosted-samples-${operation.id}`}>Samples</label>
                                                        <input
                                                            id={`transform-frosted-samples-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="8"
                                                            step="1"
                                                            value={operation.frostedSamples ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedSamples', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="8"
                                                        step="1"
                                                        value={operation.frostedSamples ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'frostedSamples', (e.currentTarget as HTMLInputElement).value, 1, 8)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'outline'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-outline-thickness-${operation.id}`}>Thickness</label>
                                                        <input
                                                            id={`transform-outline-thickness-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="200"
                                                            step="1"
                                                            value={operation.outlineThickness ?? 3}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'outlineThickness', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="200"
                                                        step="1"
                                                        value={operation.outlineThickness ?? 3}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'outlineThickness', (e.currentTarget as HTMLInputElement).value, 1, 200)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-outline-intensity-${operation.id}`}>Intensity</label>
                                                        <input
                                                            id={`transform-outline-intensity-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.outlineIntensity ?? 50}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'outlineIntensity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.outlineIntensity ?? 50}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'outlineIntensity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'relief'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-relief-angle-${operation.id}`}>Angle (degrees)</label>
                                                        <input
                                                            id={`transform-relief-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-180"
                                                            max="180"
                                                            step="1"
                                                            value={operation.reliefAngle ?? 45}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'reliefAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-180"
                                                        max="180"
                                                        step="1"
                                                        value={operation.reliefAngle ?? 45}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'reliefAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'softenPortrait'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-portrait-softness-${operation.id}`}>Softness</label>
                                                        <input
                                                            id={`transform-portrait-softness-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="10"
                                                            step="1"
                                                            value={operation.portraitSoftness ?? 5}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitSoftness', (e.currentTarget as HTMLInputElement).value, 0, 10)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="10"
                                                        step="1"
                                                        value={operation.portraitSoftness ?? 5}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitSoftness', (e.currentTarget as HTMLInputElement).value, 0, 10)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-portrait-lighting-${operation.id}`}>Lighting</label>
                                                        <input
                                                            id={`transform-portrait-lighting-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-20"
                                                            max="20"
                                                            step="1"
                                                            value={operation.portraitLighting ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitLighting', (e.currentTarget as HTMLInputElement).value, -20, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-20"
                                                        max="20"
                                                        step="1"
                                                        value={operation.portraitLighting ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitLighting', (e.currentTarget as HTMLInputElement).value, -20, 20)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-portrait-warmth-${operation.id}`}>Warmth</label>
                                                        <input
                                                            id={`transform-portrait-warmth-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="20"
                                                            step="1"
                                                            value={operation.portraitWarmth ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitWarmth', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="20"
                                                        step="1"
                                                        value={operation.portraitWarmth ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'portraitWarmth', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'clouds'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-scale-${operation.id}`}>Scale</label>
                                                        <input
                                                            id={`transform-clouds-scale-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="2"
                                                            max="1000"
                                                            step="1"
                                                            value={operation.cloudsScale ?? 250}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsScale', (e.currentTarget as HTMLInputElement).value, 2, 1000)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="2"
                                                        max="1000"
                                                        step="1"
                                                        value={operation.cloudsScale ?? 250}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsScale', (e.currentTarget as HTMLInputElement).value, 2, 1000)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-power-${operation.id}`}>Roughness</label>
                                                        <input
                                                            id={`transform-clouds-power-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.cloudsPower ?? 0.5}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsPower', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.cloudsPower ?? 0.5}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsPower', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-seed-${operation.id}`}>Seed</label>
                                                        <input
                                                            id={`transform-clouds-seed-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="255"
                                                            step="1"
                                                            value={operation.cloudsSeed ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsSeed', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="255"
                                                        step="1"
                                                        value={operation.cloudsSeed ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsSeed', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-blend-${operation.id}`}>Blend Mode</label>
                                                        <select
                                                            id={`transform-clouds-blend-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.cloudsBlendMode ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsBlendMode', (e.currentTarget as HTMLSelectElement).value, 0, cloudsBlendModes.length - 1)}
                                                        >
                                                            {#each cloudsBlendModes as blendMode}
                                                                <option value={blendMode.id}>{blendMode.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-color-from-${operation.id}`}>Primary Color</label>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <input
                                                                id={`transform-clouds-color-from-${operation.id}`}
                                                                type="color"
                                                                class="form-control"
                                                                style="max-width: 56px;"
                                                                value={operation.cloudsColorFrom ?? '#000000'}
                                                                oninput={(e) => updateTransformOperationString(operation.id, 'cloudsColorFrom', (e.currentTarget as HTMLInputElement).value)}
                                                            >
                                                            <input
                                                                type="text"
                                                                class="form-control transform-param-number"
                                                                value={operation.cloudsColorFrom ?? '#000000'}
                                                                oninput={(e) => updateTransformOperationString(operation.id, 'cloudsColorFrom', (e.currentTarget as HTMLInputElement).value)}
                                                            >
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-color-from-opacity-${operation.id}`}>Primary Opacity (%)</label>
                                                        <input
                                                            id={`transform-clouds-color-from-opacity-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.cloudsColorFromOpacity ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsColorFromOpacity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.cloudsColorFromOpacity ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsColorFromOpacity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-color-to-${operation.id}`}>Secondary Color</label>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <input
                                                                id={`transform-clouds-color-to-${operation.id}`}
                                                                type="color"
                                                                class="form-control"
                                                                style="max-width: 56px;"
                                                                value={operation.cloudsColorTo ?? '#ffffff'}
                                                                oninput={(e) => updateTransformOperationString(operation.id, 'cloudsColorTo', (e.currentTarget as HTMLInputElement).value)}
                                                            >
                                                            <input
                                                                type="text"
                                                                class="form-control transform-param-number"
                                                                value={operation.cloudsColorTo ?? '#ffffff'}
                                                                oninput={(e) => updateTransformOperationString(operation.id, 'cloudsColorTo', (e.currentTarget as HTMLInputElement).value)}
                                                            >
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-clouds-color-to-opacity-${operation.id}`}>Secondary Opacity (%)</label>
                                                        <input
                                                            id={`transform-clouds-color-to-opacity-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="1"
                                                            value={operation.cloudsColorToOpacity ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsColorToOpacity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="1"
                                                        value={operation.cloudsColorToOpacity ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'cloudsColorToOpacity', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'turbulence'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-turbulence-octaves-${operation.id}`}>Octaves</label>
                                                        <input
                                                            id={`transform-turbulence-octaves-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="15"
                                                            step="1"
                                                            value={operation.turbulenceOctaves ?? 4}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceOctaves', (e.currentTarget as HTMLInputElement).value, 1, 15)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="15"
                                                        step="1"
                                                        value={operation.turbulenceOctaves ?? 4}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceOctaves', (e.currentTarget as HTMLInputElement).value, 1, 15)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-turbulence-period-${operation.id}`}>Period</label>
                                                        <input
                                                            id={`transform-turbulence-period-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0.1"
                                                            max="1024"
                                                            step="0.01"
                                                            value={operation.turbulencePeriod ?? 100}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulencePeriod', (e.currentTarget as HTMLInputElement).value, 0.1, 1024)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0.1"
                                                        max="1024"
                                                        step="0.01"
                                                        value={operation.turbulencePeriod ?? 100}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulencePeriod', (e.currentTarget as HTMLInputElement).value, 0.1, 1024)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-turbulence-size-${operation.id}`}>Size</label>
                                                        <input
                                                            id={`transform-turbulence-size-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="4096"
                                                            step="1"
                                                            value={operation.turbulenceSize ?? 4096}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceSize', (e.currentTarget as HTMLInputElement).value, 1, 4096)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="4096"
                                                        step="1"
                                                        value={operation.turbulenceSize ?? 4096}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceSize', (e.currentTarget as HTMLInputElement).value, 1, 4096)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-turbulence-noise-${operation.id}`}>Noise</label>
                                                        <select
                                                            id={`transform-turbulence-noise-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.turbulenceNoiseType ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceNoiseType', (e.currentTarget as HTMLSelectElement).value, 0, turbulenceNoiseTypes.length - 1)}
                                                        >
                                                            {#each turbulenceNoiseTypes as noiseType}
                                                                <option value={noiseType.id}>{noiseType.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-turbulence-blend-${operation.id}`}>Blend Mode</label>
                                                        <select
                                                            id={`transform-turbulence-blend-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.turbulenceBlendMode ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'turbulenceBlendMode', (e.currentTarget as HTMLSelectElement).value, 0, cloudsBlendModes.length - 1)}
                                                        >
                                                            {#each cloudsBlendModes as blendMode}
                                                                <option value={blendMode.id}>{blendMode.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                            {/if}

                                            {#if operation.type === 'juliaFractal'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-julia-factor-${operation.id}`}>Factor</label>
                                                        <input
                                                            id={`transform-julia-factor-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="10"
                                                            step="0.1"
                                                            value={operation.juliaFactor ?? 4}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaFactor', (e.currentTarget as HTMLInputElement).value, 1, 10)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="10"
                                                        step="0.1"
                                                        value={operation.juliaFactor ?? 4}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaFactor', (e.currentTarget as HTMLInputElement).value, 1, 10)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-julia-zoom-${operation.id}`}>Zoom</label>
                                                        <input
                                                            id={`transform-julia-zoom-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0.1"
                                                            max="50"
                                                            step="0.1"
                                                            value={operation.juliaZoom ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaZoom', (e.currentTarget as HTMLInputElement).value, 0.1, 50)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0.1"
                                                        max="50"
                                                        step="0.1"
                                                        value={operation.juliaZoom ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaZoom', (e.currentTarget as HTMLInputElement).value, 0.1, 50)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-julia-angle-${operation.id}`}>Angle (degrees)</label>
                                                        <input
                                                            id={`transform-julia-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-180"
                                                            max="180"
                                                            step="1"
                                                            value={operation.juliaAngle ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-180"
                                                        max="180"
                                                        step="1"
                                                        value={operation.juliaAngle ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-julia-quality-${operation.id}`}>Quality</label>
                                                        <input
                                                            id={`transform-julia-quality-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="5"
                                                            step="1"
                                                            value={operation.juliaQuality ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="5"
                                                        step="1"
                                                        value={operation.juliaQuality ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-julia-blend-${operation.id}`}>Blend Mode</label>
                                                        <select
                                                            id={`transform-julia-blend-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.juliaBlendMode ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'juliaBlendMode', (e.currentTarget as HTMLSelectElement).value, 0, cloudsBlendModes.length - 1)}
                                                        >
                                                            {#each cloudsBlendModes as blendMode}
                                                                <option value={blendMode.id}>{blendMode.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                            {/if}

                                            {#if operation.type === 'mandelbrotFractal'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-mandelbrot-factor-${operation.id}`}>Factor</label>
                                                        <input
                                                            id={`transform-mandelbrot-factor-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="10"
                                                            step="1"
                                                            value={operation.mandelbrotFactor ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotFactor', (e.currentTarget as HTMLInputElement).value, 1, 10)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="10"
                                                        step="1"
                                                        value={operation.mandelbrotFactor ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotFactor', (e.currentTarget as HTMLInputElement).value, 1, 10)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-mandelbrot-zoom-${operation.id}`}>Zoom</label>
                                                        <input
                                                            id={`transform-mandelbrot-zoom-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="100"
                                                            step="0.1"
                                                            value={operation.mandelbrotZoom ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotZoom', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="100"
                                                        step="0.1"
                                                        value={operation.mandelbrotZoom ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotZoom', (e.currentTarget as HTMLInputElement).value, 0, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-mandelbrot-angle-${operation.id}`}>Angle (degrees)</label>
                                                        <input
                                                            id={`transform-mandelbrot-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-180"
                                                            max="180"
                                                            step="1"
                                                            value={operation.mandelbrotAngle ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-180"
                                                        max="180"
                                                        step="1"
                                                        value={operation.mandelbrotAngle ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-mandelbrot-quality-${operation.id}`}>Quality</label>
                                                        <input
                                                            id={`transform-mandelbrot-quality-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="5"
                                                            step="1"
                                                            value={operation.mandelbrotQuality ?? 2}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="5"
                                                        step="1"
                                                        value={operation.mandelbrotQuality ?? 2}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotQuality', (e.currentTarget as HTMLInputElement).value, 1, 5)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-mandelbrot-blend-${operation.id}`}>Blend Mode</label>
                                                        <select
                                                            id={`transform-mandelbrot-blend-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.mandelbrotBlendMode ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'mandelbrotBlendMode', (e.currentTarget as HTMLSelectElement).value, 0, cloudsBlendModes.length - 1)}
                                                        >
                                                            {#each cloudsBlendModes as blendMode}
                                                                <option value={blendMode.id}>{blendMode.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div class="mt-2">
                                                    <label class="transform-param-label">
                                                        <input
                                                            type="checkbox"
                                                            checked={operation.mandelbrotInvert ?? false}
                                                            onchange={(e) => updateTransformOperationBoolean(operation.id, 'mandelbrotInvert', (e.currentTarget as HTMLInputElement).checked)}
                                                        >
                                                        Invert Colors
                                                    </label>
                                                </div>
                                            {/if}

                                            {#if operation.type === 'vignette'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-vignette-offset-x-${operation.id}`}>Center Offset X</label>
                                                        <input
                                                            id={`transform-vignette-offset-x-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-1"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.vignetteOffsetX ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteOffsetX', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-1"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.vignetteOffsetX ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteOffsetX', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-vignette-offset-y-${operation.id}`}>Center Offset Y</label>
                                                        <input
                                                            id={`transform-vignette-offset-y-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-1"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.vignetteOffsetY ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteOffsetY', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-1"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.vignetteOffsetY ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteOffsetY', (e.currentTarget as HTMLInputElement).value, -1, 1)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-vignette-radius-${operation.id}`}>Radius</label>
                                                        <input
                                                            id={`transform-vignette-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0.1"
                                                            max="4"
                                                            step="0.01"
                                                            value={operation.vignetteRadius ?? 0.5}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteRadius', (e.currentTarget as HTMLInputElement).value, 0.1, 4)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0.1"
                                                        max="4"
                                                        step="0.01"
                                                        value={operation.vignetteRadius ?? 0.5}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteRadius', (e.currentTarget as HTMLInputElement).value, 0.1, 4)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-vignette-amount-${operation.id}`}>Amount</label>
                                                        <input
                                                            id={`transform-vignette-amount-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="1"
                                                            step="0.01"
                                                            value={operation.vignetteAmount ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteAmount', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="1"
                                                        step="0.01"
                                                        value={operation.vignetteAmount ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'vignetteAmount', (e.currentTarget as HTMLInputElement).value, 0, 1)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'emboss'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-emboss-angle-${operation.id}`}>Angle (degrees)</label>
                                                        <input
                                                            id={`transform-emboss-angle-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-180"
                                                            max="180"
                                                            step="1"
                                                            value={operation.embossAngle ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'embossAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-180"
                                                        max="180"
                                                        step="1"
                                                        value={operation.embossAngle ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'embossAngle', (e.currentTarget as HTMLInputElement).value, -180, 180)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'glow'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-glow-radius-${operation.id}`}>Glow Radius</label>
                                                        <input
                                                            id={`transform-glow-radius-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="1"
                                                            max="20"
                                                            step="1"
                                                            value={operation.glowRadius ?? 6}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'glowRadius', (e.currentTarget as HTMLInputElement).value, 1, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="1"
                                                        max="20"
                                                        step="1"
                                                        value={operation.glowRadius ?? 6}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'glowRadius', (e.currentTarget as HTMLInputElement).value, 1, 20)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-glow-brightness-${operation.id}`}>Glow Brightness</label>
                                                        <input
                                                            id={`transform-glow-brightness-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-100"
                                                            max="100"
                                                            step="1"
                                                            value={operation.glowBrightness ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'glowBrightness', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-100"
                                                        max="100"
                                                        step="1"
                                                        value={operation.glowBrightness ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'glowBrightness', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-glow-contrast-${operation.id}`}>Glow Contrast</label>
                                                        <input
                                                            id={`transform-glow-contrast-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-100"
                                                            max="100"
                                                            step="1"
                                                            value={operation.glowContrast ?? 10}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'glowContrast', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-100"
                                                        max="100"
                                                        step="1"
                                                        value={operation.glowContrast ?? 10}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'glowContrast', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'colorShift'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-shift-r-${operation.id}`}>Red Shift</label>
                                                        <input
                                                            id={`transform-shift-r-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-255"
                                                            max="255"
                                                            step="1"
                                                            value={operation.shiftR ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftR', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-255"
                                                        max="255"
                                                        step="1"
                                                        value={operation.shiftR ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftR', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-shift-g-${operation.id}`}>Green Shift</label>
                                                        <input
                                                            id={`transform-shift-g-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-255"
                                                            max="255"
                                                            step="1"
                                                            value={operation.shiftG ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftG', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-255"
                                                        max="255"
                                                        step="1"
                                                        value={operation.shiftG ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftG', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-shift-b-${operation.id}`}>Blue Shift</label>
                                                        <input
                                                            id={`transform-shift-b-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-255"
                                                            max="255"
                                                            step="1"
                                                            value={operation.shiftB ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftB', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-255"
                                                        max="255"
                                                        step="1"
                                                        value={operation.shiftB ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'shiftB', (e.currentTarget as HTMLInputElement).value, -255, 255)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'temperatureTint'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-temperature-value-${operation.id}`}>Temperature</label>
                                                        <input
                                                            id={`transform-temperature-value-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-100"
                                                            max="100"
                                                            step="1"
                                                            value={operation.temperatureValue ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'temperatureValue', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-100"
                                                        max="100"
                                                        step="1"
                                                        value={operation.temperatureValue ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'temperatureValue', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-tint-value-${operation.id}`}>Tint</label>
                                                        <input
                                                            id={`transform-tint-value-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="-100"
                                                            max="100"
                                                            step="1"
                                                            value={operation.tintValue ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'tintValue', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="-100"
                                                        max="100"
                                                        step="1"
                                                        value={operation.tintValue ?? 0}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'tintValue', (e.currentTarget as HTMLInputElement).value, -100, 100)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'quantize'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-quantize-algorithm-${operation.id}`}>Algorithm</label>
                                                        <select
                                                            id={`transform-quantize-algorithm-${operation.id}`}
                                                            class="form-control transform-param-number"
                                                            value={operation.quantizeAlgorithm ?? 0}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeAlgorithm', (e.currentTarget as HTMLSelectElement).value, 0, quantizeAlgorithms.length - 1)}
                                                        >
                                                            {#each quantizeAlgorithms as algorithm}
                                                                <option value={algorithm.id}>{algorithm.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-quantize-colors-${operation.id}`}>Colors</label>
                                                        <input
                                                            id={`transform-quantize-colors-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="2"
                                                            max="256"
                                                            step="1"
                                                            value={operation.quantizeColors ?? 256}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeColors', (e.currentTarget as HTMLInputElement).value, 2, 256)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="2"
                                                        max="256"
                                                        step="1"
                                                        value={operation.quantizeColors ?? 256}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeColors', (e.currentTarget as HTMLInputElement).value, 2, 256)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-quantize-dither-${operation.id}`}>Dithering Level</label>
                                                        <input
                                                            id={`transform-quantize-dither-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="8"
                                                            step="1"
                                                            value={operation.quantizeDithering ?? 7}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeDithering', (e.currentTarget as HTMLInputElement).value, 0, 8)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="8"
                                                        step="1"
                                                        value={operation.quantizeDithering ?? 7}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeDithering', (e.currentTarget as HTMLInputElement).value, 0, 8)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-quantize-alpha-threshold-${operation.id}`}>Transparency Threshold</label>
                                                        <input
                                                            id={`transform-quantize-alpha-threshold-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="255"
                                                            step="1"
                                                            value={operation.quantizeTransparencyThreshold ?? 128}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeTransparencyThreshold', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="255"
                                                        step="1"
                                                        value={operation.quantizeTransparencyThreshold ?? 128}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'quantizeTransparencyThreshold', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                    >
                                                </div>
                                                <div class="mt-1 text-left">
                                                    <small>Pixels with an alpha value less than the threshold will be fully transparent.</small>
                                                </div>
                                            {/if}

                                            {#if operation.type === 'colorMultiply'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-multiply-r-${operation.id}`}>Red Multiply</label>
                                                        <input
                                                            id={`transform-multiply-r-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="20"
                                                            step="0.05"
                                                            value={operation.multiplyR ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyR', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="20"
                                                        step="0.05"
                                                        value={operation.multiplyR ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyR', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-multiply-g-${operation.id}`}>Green Multiply</label>
                                                        <input
                                                            id={`transform-multiply-g-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="20"
                                                            step="0.05"
                                                            value={operation.multiplyG ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyG', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="20"
                                                        step="0.05"
                                                        value={operation.multiplyG ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyG', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                    >
                                                </div>
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-multiply-b-${operation.id}`}>Blue Multiply</label>
                                                        <input
                                                            id={`transform-multiply-b-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="20"
                                                            step="0.05"
                                                            value={operation.multiplyB ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyB', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="20"
                                                        step="0.05"
                                                        value={operation.multiplyB ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'multiplyB', (e.currentTarget as HTMLInputElement).value, 0, 20)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'alphaCutoff'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-alpha-cutoff-${operation.id}`}>Erase Pixels with Alpha Below</label>
                                                        <input
                                                            id={`transform-alpha-cutoff-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="255"
                                                            step="1"
                                                            value={operation.alphaCutoff ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'alphaCutoff', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="255"
                                                        step="1"
                                                        value={operation.alphaCutoff ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'alphaCutoff', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                    >
                                                </div>
                                            {/if}

                                            {#if operation.type === 'removeAlpha'}
                                                <div class="mt-2 transform-param-row">
                                                    <div class="transform-param-slider">
                                                        <label class="transform-param-label" for={`transform-remove-alpha-${operation.id}`}>Minimum Alpha Allowed</label>
                                                        <input
                                                            id={`transform-remove-alpha-${operation.id}`}
                                                            type="range"
                                                            class="form-range transform-param-range"
                                                            min="0"
                                                            max="255"
                                                            step="1"
                                                            value={operation.removeAlphaMin ?? 1}
                                                            oninput={(e) => updateTransformOperationNumber(operation.id, 'removeAlphaMin', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                        >
                                                    </div>
                                                    <input
                                                        type="number"
                                                        class="form-control transform-param-number"
                                                        min="0"
                                                        max="255"
                                                        step="1"
                                                        value={operation.removeAlphaMin ?? 1}
                                                        oninput={(e) => updateTransformOperationNumber(operation.id, 'removeAlphaMin', (e.currentTarget as HTMLInputElement).value, 0, 255)}
                                                    >
                                                </div>
                                            {/if}
                                        </div>
                                    {/each}
                                {/if}
                                    </div>
                                    
                                    {#if transformPreviewError}
                                        <div class="mt-2 text-left text-danger">{transformPreviewError}</div>
                                    {/if}
                                </div>
                            </PaperContent>
                        </Paper>
                    </div>
                {/if}
            </div>
            {#if showLargeImagePreview && getUploadPreviewImage()}
                <div
                    class="image-preview-overlay"
                    role="dialog"
                    aria-modal="true"
                    tabindex="0"
                    ondblclick={closeLargeImagePreview}
                    onkeydown={(e) => {
                        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            closeLargeImagePreview();
                        }
                    }}
                >
                    <button type="button" class="image-preview-overlay__close" onclick={closeLargeImagePreview}>
                        Close
                    </button>
                    <div class="image-preview-overlay__panel">
                        <img class="image-preview-overlay__image" src={getUploadPreviewImage()} alt="Preview">
                    </div>
                </div>
            {/if}
            {#if showImageSearchExpandedPreview && imageSearchExpandedPreviewUrl}
                <div
                    class="image-preview-overlay"
                    role="dialog"
                    aria-modal="true"
                    tabindex="0"
                    ondblclick={closeImageSearchExpandedPreview}
                    onkeydown={(e) => {
                        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            closeImageSearchExpandedPreview();
                        }
                    }}
                >
                    <button type="button" class="image-preview-overlay__close" onclick={closeImageSearchExpandedPreview}>
                        Close
                    </button>
                    <div class="image-preview-overlay__panel">
                        <img
                            class="image-preview-overlay__image"
                            src={imageSearchExpandedPreviewUrl}
                            alt="Expanded search result"
                            referrerpolicy="no-referrer"
                            onerror={handleImageSearchExpandedPreviewError}
                        >
                    </div>
                </div>
            {/if}
            {#if imagePreviewContextMenuOpen}
                <div
                    class="image-preview-context-menu-overlay"
                    role="button"
                    tabindex="0"
                    onclick={closeImagePreviewContextMenu}
                    oncontextmenu={(event) => {
                        event.preventDefault();
                        closeImagePreviewContextMenu();
                    }}
                    onkeydown={(event) => {
                        if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            closeImagePreviewContextMenu();
                        }
                    }}
                >
                    <div
                        class="image-preview-context-menu"
                        style={`left: ${imagePreviewContextMenuX}px; top: ${imagePreviewContextMenuY}px;`}
                        onclick={(event) => event.stopPropagation()}
                        oncontextmenu={(event) => event.preventDefault()}
                    >
                        <button type="button" onclick={copyImagePreviewFromContextMenu} disabled={!canCopyImagePreviewFromContextMenu()}>
                            Copy
                        </button>
                        <button type="button" onclick={pasteImagePreviewFromContextMenu} disabled={!canPasteImagePreviewFromContextMenu()}>
                            Paste
                        </button>
                    </div>
                </div>
            {/if}
            {#if imageSearchMenuOpen}
                <div
                    class="image-search-overlay"
                    role="button"
                    tabindex="0"
                    onclick={(e) => {
                        if (e.target === e.currentTarget) closeImageSearchResultsMenu();
                    }}
                    onkeydown={(e) => {
                        if (e.key === 'Escape') {
                            e.preventDefault();
                            closeImageSearchResultsMenu();
                            return;
                        }
                        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            closeImageSearchResultsMenu();
                        }
                    }}
                >
                    <div class="image-search-modal">
                        <div class="image-search-modal__header image-search-modal__header--search">
                            <div class="image-search-modal__search-label">Image Search</div>
                            <input
                                type="text"
                                class="form-control image-search-input image-search-modal__search-input"
                                placeholder="Image Search..."
                                bind:value={imageSearchDraftQuery}
                                oninput={persistImageSearchDraftQuery}
                                onkeydown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        runImageSearchFromMenu();
                                    }
                                }}
                            >
                            <div class="image-search-modal__header-actions">
                                <Button class="image-upload-disabled-fix" onclick={runImageSearchFromMenu} variant="raised">
                                    <Label>Search</Label>
                                </Button>
                                <Button class="image-upload-disabled-fix" onclick={closeImageSearchResultsMenu} variant="raised">
                                    <Label>Close</Label>
                                </Button>
                            </div>
                        </div>
                        <div class="image-search-panel mt-3">
                            <div class="image-search-toolbar">
                                <div class="image-search-provider-tabs">
                                    <button
                                        type="button"
                                        class="image-search-provider-clear-btn"
                                        title="Search settings"
                                        aria-label="Search settings"
                                        onclick={openImageSearchSettingsMenu}
                                    >
                                        <i class="mdi mdi-cog"></i>
                                    </button>
                                    <button
                                        type="button"
                                        class="image-search-provider-clear-btn"
                                        title="Clear search cache"
                                        aria-label="Clear search cache"
                                        onclick={clearImageSearchCacheWithPrompt}
                                    >
                                        <i class="mdi mdi-trash-can"></i>
                                    </button>
                                    {#each imageSearchProviders as provider}
                                        <button
                                            type="button"
                                            class="image-search-provider-tab"
                                            class:image-search-provider-tab--active={provider.id === imageSearchActiveProvider}
                                            onclick={() => activateImageSearchProvider(provider.id)}
                                        >
                                            {provider.label}
                                        </button>
                                    {/each}
                                </div>
                                <div class="image-search-page-controls image-search-page-controls--right">
                                    <Button class="image-upload-disabled-fix" onclick={searchPreviousProviderPage} variant="raised" disabled={activeImageSearchState.isLoading || activeImageSearchState.page <= 1}>
                                        <Label>Prev</Label>
                                    </Button>
                                    <Button class="image-upload-disabled-fix" onclick={searchNextProviderPage} variant="raised" disabled={activeImageSearchState.isLoading || !activeImageSearchState.hasMore}>
                                        <Label>Next</Label>
                                    </Button>
                                    <Button class="image-upload-disabled-fix" onclick={refreshActiveProviderImageSearch} variant="raised" disabled={activeImageSearchState.isLoading}>
                                        <Label>Refresh</Label>
                                    </Button>
                                    <div class="image-search-page-indicator image-search-page-indicator--inline">
                                        Page {activeImageSearchState.page}
                                    </div>
                                </div>
                            </div>
                            {#if providerRequiresImageSearchAuth(imageSearchActiveProvider) && !hasImageSearchCredentials(imageSearchActiveProvider)}
                                <div class="image-search-auth-panel mt-3">
                                    <div class="image-search-auth-card">
                                        <b>{getImageSearchProviderLabel(imageSearchActiveProvider)} credentials required</b>
                                        <small class="d-block mt-1">
                                            Enter credentials below before searching this provider.
                                        </small>
                                        {#if imageSearchActiveProvider === 'danbooru'}
                                            <small class="d-block mt-1">
                                                Full token strings are supported (for example: <code>login=...&amp;api_key=...</code>).
                                            </small>
                                        <div class="row g-2 mt-2">
                                            <div class="col-md-6 col-12">
                                                <input
                                                    type="text"
                                                    class="form-control image-search-input"
                                                        placeholder="Danbooru Username"
                                                        bind:value={danbooruUsernameDraft}
                                                    >
                                            </div>
                                            <div class="col-md-6 col-12">
                                                <input
                                                    type="text"
                                                    class="form-control image-search-input"
                                                    placeholder="Danbooru API Key"
                                                    bind:value={danbooruApiKeyDraft}
                                                >
                                            </div>
                                            </div>
                                        {:else if imageSearchActiveProvider === 'civitai'}
                                            <small class="d-block mt-1">
                                                Uses the <code>?token=...</code> query parameter. Paste only the API key/token value.
                                            </small>
                                            <div class="row g-2 mt-2">
                                                <div class="col-12">
                                                    <input
                                                        type="text"
                                                        class="form-control image-search-input"
                                                        placeholder="CivitAI API Key"
                                                        bind:value={civitaiApiKeyDraft}
                                                    >
                                                </div>
                                            </div>
                                        {/if}
                                        <div class="mt-2">
                                            <Button onclick={saveActiveProviderImageSearchCredentials} variant="raised">
                                                <Label>Save Credentials</Label>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            {:else}
                                <div class="mt-3">
                                    {#if activeImageSearchState.isLoading}
                                        <div class="image-search-status text-left">Searching {getImageSearchProviderLabel(imageSearchActiveProvider)}...</div>
                                    {:else if activeImageSearchState.error}
                                        <div class="image-search-status image-search-status--error text-left">{activeImageSearchState.error}</div>
                                    {:else if activeImageSearchState.results.length === 0}
                                        <div class="image-search-status text-left">No results yet. Search from the main image menu.</div>
                                    {:else}
                                        <div class="image-search-results-grid">
                                            {#each activeImageSearchState.results as result, resultIndex (`${result.id}-${resultIndex}`)}
                                                <div class="image-search-result-card" class:image-search-result-card--adding={imageSearchApplyingResultId === result.id}>
                                                    <div class="image-search-result-thumb">
                                                        <img
                                                            src={getImageSearchResultDisplaySrc(result)}
                                                            alt={result.title}
                                                            loading="lazy"
                                                            
                                                            onload={() => handleImageSearchResultThumbLoad(result)}
                                                            onerror={() => handleImageSearchResultThumbError(result)}
                                                        >
                                                    </div>
                                                    {#if shouldShowInlineImageSearchAttribution(result)}
                                                        <div class="image-search-result-attribution">
                                                            {result.attribution}
                                                        </div>
                                                    {/if}
                                                    <div class="image-search-result-actions">
                                                        <Button
                                                            class="image-upload-disabled-fix image-search-result-action-btn"
                                                            onclick={() => openImageSearchResultSource(result.sourceUrl)}
                                                            variant="raised"
                                                            disabled={!result.sourceUrl}
                                                        >
                                                            <Label>Source</Label>
                                                        </Button>
                                                        <Button
                                                            class="image-upload-disabled-fix image-search-result-action-btn"
                                                            onclick={() => applyImageSearchResult(result)}
                                                            variant="raised"
                                                            disabled={imageSearchApplyingResultId === result.id}
                                                        >
                                                            <Label>{imageSearchApplyingResultId === result.id ? 'Adding...' : 'Add'}</Label>
                                                        </Button>
                                                        <Button
                                                            class="image-upload-disabled-fix image-search-result-action-btn"
                                                            onclick={() => openImageSearchExpandedPreview(result)}
                                                            variant="raised"
                                                            disabled={!(result.imageUrl || result.thumbnailUrl)}
                                                        >
                                                            <Label>Expand</Label>
                                                        </Button>
                                                    </div>
                                                </div>
                                            {/each}
                                        </div>
                                    {/if}
                                </div>
                            {/if}

                            {#if imageSearchCredentialStatus}
                                <div class="mt-2 text-left image-search-status">
                                    {imageSearchCredentialStatus}
                                </div>
                            {/if}
                            {#if imageSearchGlobalError}
                                <div class="mt-2 text-left image-search-status image-search-status--error">
                                    {imageSearchGlobalError}
                                </div>
                            {/if}
                        </div>
                    </div>
                    {#if imageSearchDisclaimerOpen}
                        <div class="image-search-disclaimer-overlay" role="dialog" aria-modal="true">
                            <div class="image-search-disclaimer-modal">
                                <pre class="image-search-disclaimer-text">{imageSearchDisclaimerText}</pre>
                                <div class="text-left mt-2">
                                    <Button class="image-upload-disabled-fix" onclick={acknowledgeImageSearchDisclaimer} variant="raised">
                                        <Label>Close</Label>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    {/if}
                    {#if imageSearchSettingsMenuOpen}
                        <div
                            class="image-search-settings-overlay"
                            role="button"
                            tabindex="0"
                            onclick={(e) => {
                                if (e.target === e.currentTarget) closeImageSearchSettingsMenu();
                            }}
                            onkeydown={(e) => {
                                if (e.key === 'Escape') {
                                    e.preventDefault();
                                    closeImageSearchSettingsMenu();
                                    return;
                                }
                                if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                                    e.preventDefault();
                                    closeImageSearchSettingsMenu();
                                }
                            }}
                        >
                            <div class="image-search-settings-modal">
                                <div class="image-search-settings-modal__header">
                                    <b>Image Search Settings</b>
                                </div>
                                <div class="image-search-settings-modal__section">
                                    <div class="text-left">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchShowExplicit, (v) => { imageSearchShowExplicit = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Show Explicit
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        If disabled, Danbooru searches automatically append <code>rating:general</code>.
                                    </small>
                                    <div class="text-left mt-2">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchAppendNoVideoTag, (v) => { imageSearchAppendNoVideoTag = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Add <code>-video</code> to search query
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        Disabled by default to save Danbooru tag budget. When off, video-tagged results are filtered out client-side.
                                    </small>
                                    <div class="text-left mt-2">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchShowAttribution, (v) => { imageSearchShowAttribution = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Show Attributation
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        When enabled, supported providers (for example, Pexels) add attribution text to the image tooltip on Add.
                                    </small>
                                    <div class="text-left mt-2">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchRetrieveMaxImageSize, (v) => { imageSearchRetrieveMaxImageSize = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Retrieve Max Image Size
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        When disabled, Add uses Wikimedia max 1280px, SafeBooru <code>sample_url</code>, and Danbooru sample variants.
                                    </small>
                                    <div class="text-left mt-2">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchEnableCorsLolSafeBooruAttempt, (v) => { imageSearchEnableCorsLolSafeBooruAttempt = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Enable api.cors.lol SafeBooru Attempt
                                            {/snippet}
                                        </FormField>
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        Uses api.cors.lol to download a SafeBooru file if all other methods fail. api.cors.lol is also used for Danbooru thumbnails, so enabling this will likely lower your rate limit faster
                                    </small>
                                    <div class="text-left mt-2">
                                        <div class="d-block mb-1"><b>Custom CORS Proxy</b></div>
                                        <div class="image-search-custom-proxy-add-row">
                                            <input
                                                type="text"
                                                class="form-control image-search-input"
                                                placeholder="https://your-proxy.example/?url="
                                                bind:value={imageSearchCustomCorsProxyDraft}
                                                onkeydown={(event) => {
                                                    if (event.key === 'Enter') {
                                                        event.preventDefault();
                                                        addCustomImageSearchProxy();
                                                    }
                                                }}
                                            >
                                            <Button class="image-upload-disabled-fix" onclick={addCustomImageSearchProxy} variant="raised">
                                                <Label>Add</Label>
                                            </Button>
                                        </div>
                                        {#if imageSearchCustomCorsProxies.length > 0}
                                            <div class="image-search-custom-proxy-list mt-2">
                                                {#each imageSearchCustomCorsProxies as proxy, index (proxy)}
                                                    <div class="image-search-custom-proxy-item">
                                                        <code>{proxy}</code>
                                                        <Button class="image-upload-disabled-fix" onclick={() => removeCustomImageSearchProxy(index)} variant="raised">
                                                            <Label>Delete</Label>
                                                        </Button>
                                                    </div>
                                                {/each}
                                            </div>
                                        {:else}
                                            <small class="d-block text-left mt-2 text-muted">No custom proxies added yet.</small>
                                        {/if}
                                    </div>
                                    <small class="d-block text-left mt-1">
                                        Allows you to add custom proxy for search to speed things up. Read documentation page for tutorial
                                    </small>
                                    <div class="text-left mt-2">
                                        <FormField>
                                            <Switch bind:checked={() => imageSearchCustomCorsProxyFirst, (v) => { imageSearchCustomCorsProxyFirst = v; persistImageSearchSettings(); }} color="secondary" class="switch-scale" />
                                            {#snippet label()}
                                                Put Custom CORS Proxy First
                                            {/snippet}
                                        </FormField>
                                    </div>
                                </div>
                                <div class="image-search-settings-modal__section mt-3">
                                    <div class="image-search-auth-clear-title">
                                        Clear saved search authentication
                                    </div>
                                    <div class="image-search-auth-clear-actions">
                                        <Button class="image-upload-disabled-fix" onclick={() => clearSavedImageSearchCredentials('all')} variant="raised">
                                            <Label>Clear All Providers</Label>
                                        </Button>
                                        <Button class="image-upload-disabled-fix" onclick={() => clearSavedImageSearchCredentials('current')} variant="raised">
                                            <Label>Clear Current Provider</Label>
                                        </Button>
                                    </div>
                                </div>
                                <div class="mt-3 text-left">
                                    <Button class="image-upload-disabled-fix" onclick={closeImageSearchSettingsMenu} variant="raised">
                                        <Label>Close</Label>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    {/if}
                </div>
            {/if}
            {#if largeImageResizePromptOpen}
                <div class="large-import-prompt-overlay" role="dialog" aria-modal="true">
                    <div class="large-import-prompt-card text-left">
                        <div class="large-import-prompt-title">Large Image Detected</div>
                        <div class="large-import-prompt-text">
                            This image is very large and can cause lag in the editor. Would you like to auto-shrink it to 1280 pixels and 90% quality to improve performance? Keeping the image as is will likely cause issues for CYOA players due to large downloads.
                        </div>
                        <div class="large-import-prompt-actions">
                            <Button class="image-upload-disabled-fix" onclick={() => resolveLargeImageResizePrompt(true)} variant="raised">
                                <Label>Yes, please shrink</Label>
                            </Button>
                            <Button class="image-upload-disabled-fix" onclick={() => resolveLargeImageResizePrompt(false)} variant="raised">
                                <Label>No, don't shrink</Label>
                            </Button>
                        </div>
                    </div>
                </div>
            {/if}
            {#if transformPresetMenuOpen}
                <div
                    class="transform-preset-overlay"
                    role="button"
                    tabindex="0"
                    onclick={(e) => {
                        if (e.target === e.currentTarget) closeTransformPresetMenu();
                    }}
                    onkeydown={(e) => {
                        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            closeTransformPresetMenu();
                        }
                    }}
                >
                    <div class="transform-preset-modal" class:transform-preset-modal--load={transformPresetMenuMode === 'load'}>
                        <div class="transform-preset-modal__header">
                            <b>{transformPresetMenuMode === 'save' ? 'Save Transform Preset' : 'Load Transform Preset'}</b>
                        </div>
                        {#if transformPresetMenuMode === 'save'}
                            <div class="mt-2 text-left">
                                <label class="transform-param-label" for="transform-preset-name">Preset Name</label>
                                <input
                                    id="transform-preset-name"
                                    type="text"
                                    class="form-control transform-preset-input"
                                    value={transformPresetDraftName}
                                    oninput={(e) => transformPresetDraftName = (e.currentTarget as HTMLInputElement).value}
                                    placeholder="Enter preset name..."
                                >
                            </div>
                            <div class="mt-2 text-left">
                                <Button onclick={saveCurrentTransformPreset} variant="raised" disabled={transformOperations.length === 0}>
                                    <Label>Save Current</Label>
                                </Button>
                            </div>
                        {/if}
                        {#if transformPresetMenuError}
                            <div class="mt-2 text-left text-danger">{transformPresetMenuError}</div>
                        {/if}
                        {#if transformPresetMenuMode === 'load'}
                            <div class="transform-preset-list mt-3">
                                {#if transformPresets.length === 0}
                                    <div class="text-left text-muted">No saved transform presets yet.</div>
                                {:else}
                                    {#each transformPresets as preset (preset.id)}
                                        <div
                                            class="transform-preset-item"
                                            role="button"
                                            tabindex="0"
                                            onclick={() => loadTransformPreset(preset)}
                                            onkeydown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    loadTransformPreset(preset);
                                                }
                                            }}
                                        >
                                            <div class="transform-preset-item__name">{preset.name}</div>
                                            <div class="transform-preset-item__actions">
                                                <small>{preset.operations.length} ops</small>
                                                <Button onclick={(e) => deleteTransformPreset(preset.id, e)} variant="raised">
                                                    <Label>Delete</Label>
                                                </Button>
                                            </div>
                                        </div>
                                    {/each}
                                {/if}
                            </div>
                        {/if}
                        <div class="mt-3 text-left">
                            <Button onclick={closeTransformPresetMenu} variant="raised">
                                <Label>Close</Label>
                            </Button>
                        </div>
                    </div>
                </div>
            {/if}
        </div>
    </Content>
    <Actions>
        {#if isDeselect}
            <div class="col-sm-6 col-12">
                <Button onclickcapture={(e) => requestDialogClose('deselect', e)}>
                    <Label class="dialog-actions--btn">Deselect Choice</Label>
                </Button>
            </div>
            <div class="col-sm-6 col-12">
                <Button onclickcapture={(e) => requestDialogClose('close', e)}>
                    <Label class="dialog-actions--btn">Close</Label>
                </Button>
            </div>
        {:else}
            <Button onclickcapture={(e) => requestDialogClose('close', e)}>
                <Label class="dialog-actions--btn">Close</Label>
            </Button>
        {/if}
    </Actions>
</Dialog>
<script lang="ts">
    import Dialog, { Title, Content, Actions } from '@smui/dialog';
    import Button, { Label } from '@smui/button';
    import Cropper from 'cropperjs';
    import FormField from '@smui/form-field';
    import Paper, { Content as PaperContent } from '@smui/paper';
    import PictureInput from './PictureInput.svelte';
    import Switch from '@smui/switch';
    import Tab, { Label as TabLabel } from '@smui/tab';
    import TabBar from '@smui/tab-bar';
    import Textfield from '$lib/custom/textfield';
    import VarField from '$lib/store/VarField.svelte';
    import type { CommonImage } from '$lib/store/types';
    import 'cropperjs/dist/cropper.min.css';
	import { app, choiceMap, getDataURL, isDataURL, resolveField, rowMap } from './store.svelte';
    import { onMount, tick } from 'svelte';
    
    let { open, onclose, imgObject, imgProp, canHaveURL = true, isDeselect = false, closeHandler = (e: CustomEvent<{ action: string }>) => {}, escapeKeyAction = 'close', scrimClickAction = 'close' }: { open: boolean; onclose: () => void; imgObject: CommonImage; imgProp: string; canHaveURL?: boolean; isDeselect?: boolean; closeHandler?: (e: CustomEvent<{ action: string }>) => void; escapeKeyAction?: string; scrimClickAction?: string } = $props();

    const backgroundRemovalFeatureEnabled = !__ICC_PLAYABLE_BUILD__;
    let active = $state('Cropper');
    const toolTabs = backgroundRemovalFeatureEnabled
        ? ['Cropper', 'Compress', 'Background Removal', 'Transform']
        : ['Cropper', 'Compress', 'Transform'];
    type ImageSearchProviderId = 'wikimedia' | 'danbooru' | 'civitai' | 'safebooru' | 'picsum' | 'pexels' | 'pixabay';
    type ImageSearchFetchRoute = {
        mode: 'direct' | 'proxy';
        proxyPrefix?: string;
    };
    type ImageSearchProxyTask = 'default' | 'anythingElse' | 'imageAdd' | 'thumbnail';
    type ImageSearchResult = {
        id: string;
        provider: ImageSearchProviderId;
        title: string;
        thumbnailUrl: string;
        imageUrl: string;
        addPreferredUrl?: string;
        addMaxUrl?: string;
        sourceUrl: string;
        attribution?: string;
        fetchRoute: ImageSearchFetchRoute;
        wikimediaTitle?: string;
    };
    type ImageSearchProviderState = {
        page: number;
        lastQuery: string;
        isLoading: boolean;
        error: string;
        hasMore: boolean;
        requestId: number;
        results: ImageSearchResult[];
    };
    type ImageSearchResultsOutput = {
        results: ImageSearchResult[];
        hasMore: boolean;
    };
    type ImageSearchCacheEntry = {
        key: string;
        provider: ImageSearchProviderId;
        query: string;
        page: number;
        variantKey: string;
        value: ImageSearchResultsOutput;
        createdAt: number;
        expiresAt: number;
        lastAccessAt: number;
        sizeBytes: number;
    };
    type ImageSearchAddReservation = {
        resultId: string;
        token: number;
        startedAt: number;
        previousUseSavedImage: boolean;
        previousSavedImageId: any;
        previousSavedImageIdExpression: any;
        previousImage: string;
        previousImageLink: string;
        previousImgIsUrl: boolean;
        key: string;
        sourceObject: CommonImage;
        sourceProp: string;
        controller: AbortController;
        timeoutHandle: ReturnType<typeof setTimeout> | null;
    };
    const imageSearchProviders: Array<{ id: ImageSearchProviderId; label: string; requiresAuth: boolean }> = [
        { id: 'wikimedia', label: 'Wikimedia', requiresAuth: false },
        { id: 'danbooru', label: 'Danbooru', requiresAuth: true },
        { id: 'civitai', label: 'CivitAI', requiresAuth: true },
        { id: 'safebooru', label: 'SafeBooru', requiresAuth: false },
        { id: 'pexels', label: 'Pexels', requiresAuth: false },
        { id: 'pixabay', label: 'Pixabay', requiresAuth: false },
        { id: 'picsum', label: 'Picsum', requiresAuth: false },
    ];
    const imageSearchPageSize = 24;
    const picsumImageSearchPageSize = 29;
    const picsumMaxPage = 34;
    const imageSearchCredentialsStorageKey = 'iccImageSearchProviderCredentials';
    const imageSearchSettingsStorageKey = 'iccImageSearchSettings';
    const imageSearchDraftQueryStorageKey = 'iccImageSearchDraftQuery';
    const imageSearchSessionStorageKey = 'iccImageSearchSessionV1';
    const imageSearchDisclaimerSeenStorageKey = 'iccImageSearchDisclaimerSeenV1';
    const imageSearchAddTimeoutMs = 3 * 60 * 1000;
    const imageSearchLoadingPreviewUrl = `${import.meta.env.BASE_URL || '/'}assets/image-search-loading.gif`;
    const imageSearchUploadRuntimeStateKey = '__iccImageUploadRuntimeStateV1';
    const imageUploadPreviewClipboardKey = '__iccImageUploadPreviewClipboardV1';
    const imageSearchAllOriginsRawProxyPrefix = 'https://api.allorigins.win/raw?url=';
    const imageSearchAllOriginsGetProxyPrefix = 'https://api.allorigins.win/get?url=';
    const imageSearchApiCorsLolProxyPrefix = 'https://api.cors.lol/?url=';
    const imageSearchCloudflareProxyPrefix = 'https://cloudflare-cors-anywhere.bularia-ishungry.workers.dev/?';
    const imageSearchRuntimeProxyListPath = `${import.meta.env.BASE_URL || '/'}proxy_list.txt`;
    const pexelsDefaultApiKey = '';
    const pixabayDefaultApiKey = '';
    const imageSearchCacheDbName = 'ICCImageSearchCache';
    const imageSearchCacheStoreName = 'entries';
    const imageSearchCacheGlobalMaxBytes = 8 * 1024 * 1024;
    const imageSearchCacheProviderEntryCaps: Record<ImageSearchProviderId, number> = {
        pixabay: 200,
        pexels: 100,
        wikimedia: 100,
        danbooru: 80,
        civitai: 80,
        safebooru: 80,
        picsum: 40,
    };
    const imageSearchCacheDefaultTtlMs = 15 * 60 * 1000;
    const imageSearchCachePixabayTtlMs = 24 * 60 * 60 * 1000;
    const imageSearchMissingPreviewDataUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#222"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#eee" font-family="Arial, sans-serif" font-size="16">Preview Unavailable</text></svg>',
    )}`;
    const imageSearchDisclaimerText = `!!!WARNING!! READ THIS INFO FULLY, SERIOUSLY !!!:

DO NOT use your private API keys / accounts in this menu anywhere. This feature uses proxies, which I do not own, so all API keys you make and use here should be from throw-away accounts. I cannot promise that personal/private API keys are fully safe when using the proxies here. Regardless, your computer won't be hacked if you use this menu/feature, but if you use your personal accounts / API keys here, they could possibly be exposed. SO, make a new account just for this feature (Danbooru / CivitAI).

Info:

This feature allows you to search for images directly in the editor for convience. While the original websites cannot be beat in terms of functionality, this was added so you don't need to download an image there, swap between pages, pick the image from your file system, etc. Instead, you can click a single 'Add' button to import an image into an option.

The search here can be quite slow, and varies by search provider / website. There is not much I can do about this as I am (and you are) limited by the API constraints of each site. To get around this problem, you can create your own proxy servers using Cloudfare for free. This may sound technical, but I've written a step-by-step guide for how to do so in the documentation section of this editor. Using a custom proxy and enabling the 'Put Custom CORS Proxy First' option will vastly speed up this menu for you. Not only that, but you will have your own API limits, rather than sharing the same default ones with everyone (default ones run out faster, causing issues).

This feature stores various cache data in your browser for efficiency. You can clear this data at any time by using the trash can icon (delete search cache) and in the search settings (delete saved API keys cache).

Some additional info:

Danbooru only allows 2 tags max. Picsum does not allow searching, it is just a list of random images. Safebooru is usually very slow unless you use a custom proxy. Wikimedia usually has boring images (no offense Wikipedia).

Anyways, that is all. Now that you have read everything, click the close button. This menu only pops up once.

!!!WARNING!! READ THIS INFO FULLY, SERIOUSLY !!!`;
    const imageSearchCorsProxyPrefixes = [
        imageSearchAllOriginsRawProxyPrefix,
        imageSearchAllOriginsGetProxyPrefix,
        'https://corsproxy.io/?',
        'https://cors.isomorphic-git.org/',
    ];
    const backgroundRemovalModelDownloadUrl = 'https://huggingface.co/PramaLLC/BEN2/resolve/main/BEN2_Base.onnx?download=true';
    const backgroundRemovalHandleDbName = 'ICCRemixHandles';
    const backgroundRemovalHandleStoreName = 'handles';
    const backgroundRemovalHandleKey = 'backgroundRemovalModelHandle';
    const backgroundRemovalCacheStoreName = 'modelCache';
    const backgroundRemovalCacheBlobKey = 'backgroundRemovalModelBlob';
    const backgroundRemovalCacheMetaKey = 'backgroundRemovalModelMeta';
    const backgroundRemovalCacheToggleKey = 'iccBgRemovalCacheEnabled';
    const backgroundRemovalInputResolution = 1024;
    type TransformType =
        | 'brightness'
        | 'contrast'
        | 'saturate'
        | 'hue'
        | 'opacity'
        | 'rotate'
        | 'scale'
        | 'shift'
        | 'tile'
        | 'blur'
        | 'gaussianBlur'
        | 'motionBlur'
        | 'radialBlur'
        | 'zoomBlur'
        | 'medianBlur'
        | 'surfaceBlur'
        | 'fragmentBlur'
        | 'pixelate'
        | 'inkSketch'
        | 'oilPainting'
        | 'pencilSketch'
        | 'addNoise'
        | 'reduceNoise'
        | 'bulge'
        | 'dents'
        | 'frostedGlass'
        | 'outline'
        | 'relief'
        | 'softenPortrait'
        | 'clouds'
        | 'turbulence'
        | 'juliaFractal'
        | 'mandelbrotFractal'
        | 'vignette'
        | 'crystallize'
        | 'quantize'
        | 'temperatureTint'
        | 'emboss'
        | 'glow'
        | 'colorShift'
        | 'colorMultiply'
        | 'removeAlpha'
        | 'alphaCutoff';
    type TransformOperation = {
        id: string;
        type: TransformType;
        brightness?: number;
        contrast?: number;
        saturate?: number;
        hue?: number;
        opacityAmount?: number;
        rotateAngle?: number;
        rotateCenterXPercent?: number;
        rotateCenterYPercent?: number;
        scaleAmount?: number;
        scaleCenterXPercent?: number;
        scaleCenterYPercent?: number;
        shiftX?: number;
        shiftY?: number;
        tileSeamWidth?: number;
        tileFeather?: number;
        tileDetailPreserve?: number;
        tileEdgeMatch?: number;
        tileCount?: number;
        blur?: number;
        glowRadius?: number;
        glowBrightness?: number;
        glowContrast?: number;
        shiftR?: number;
        shiftG?: number;
        shiftB?: number;
        multiplyR?: number;
        multiplyG?: number;
        multiplyB?: number;
        gaussianRadius?: number;
        motionAngle?: number;
        motionDistance?: number;
        motionCentered?: boolean;
        radialAngle?: number;
        radialOffsetX?: number;
        radialOffsetY?: number;
        radialQuality?: number;
        zoomAmount?: number;
        zoomOffsetX?: number;
        zoomOffsetY?: number;
        medianRadius?: number;
        medianPercentile?: number;
        surfaceRadius?: number;
        surfaceThreshold?: number;
        fragmentCount?: number;
        fragmentDistance?: number;
        fragmentRotation?: number;
        pixelateCellSize?: number;
        inkOutline?: number;
        inkColoring?: number;
        oilBrushSize?: number;
        oilCoarseness?: number;
        pencilTipSize?: number;
        pencilColorRange?: number;
        addNoiseIntensity?: number;
        addNoiseSaturation?: number;
        addNoiseCoverage?: number;
        reduceNoiseRadius?: number;
        reduceNoiseStrength?: number;
        bulgeAmount?: number;
        bulgeOffsetX?: number;
        bulgeOffsetY?: number;
        dentsScale?: number;
        dentsRefraction?: number;
        dentsRoughness?: number;
        dentsTension?: number;
        dentsQuality?: number;
        dentsSeed?: number;
        frostedMaxScatter?: number;
        frostedMinScatter?: number;
        frostedSamples?: number;
        outlineThickness?: number;
        outlineIntensity?: number;
        reliefAngle?: number;
        portraitSoftness?: number;
        portraitLighting?: number;
        portraitWarmth?: number;
        cloudsScale?: number;
        cloudsPower?: number;
        cloudsSeed?: number;
        cloudsBlendMode?: number;
        cloudsColorFrom?: string;
        cloudsColorTo?: string;
        cloudsColorFromOpacity?: number;
        cloudsColorToOpacity?: number;
        turbulenceOctaves?: number;
        turbulencePeriod?: number;
        turbulenceSize?: number;
        turbulenceNoiseType?: number;
        turbulenceBlendMode?: number;
        juliaFactor?: number;
        juliaZoom?: number;
        juliaAngle?: number;
        juliaQuality?: number;
        juliaBlendMode?: number;
        mandelbrotFactor?: number;
        mandelbrotZoom?: number;
        mandelbrotAngle?: number;
        mandelbrotQuality?: number;
        mandelbrotInvert?: boolean;
        mandelbrotBlendMode?: number;
        vignetteOffsetX?: number;
        vignetteOffsetY?: number;
        vignetteRadius?: number;
        vignetteAmount?: number;
        crystallizeCellSize?: number;
        crystallizeQuality?: number;
        quantizeAlgorithm?: number;
        quantizeColors?: number;
        quantizeDithering?: number;
        quantizeTransparencyThreshold?: number;
        temperatureValue?: number;
        tintValue?: number;
        embossAngle?: number;
        removeAlphaMin?: number;
        alphaCutoff?: number;
    };
    type TransformPreset = {
        id: string;
        name: string;
        operations: Array<Omit<TransformOperation, 'id'>>;
        createdAt: number;
    };
    type TransformTypeCategory = {
        id: string;
        label: string;
        items: Array<{ value: TransformType; label: string }>;
    };
    const cloudsBlendModes: Array<{ id: number; label: string }> = [
        { id: 0, label: 'Normal' },
        { id: 1, label: 'Multiply' },
        { id: 2, label: 'Additive' },
        { id: 3, label: 'Color Burn' },
        { id: 4, label: 'Color Dodge' },
        { id: 5, label: 'Reflect' },
        { id: 6, label: 'Glow' },
        { id: 7, label: 'Overlay' },
        { id: 8, label: 'Negation' },
        { id: 9, label: 'Difference' },
        { id: 10, label: 'Screen' },
        { id: 11, label: 'Lighten' },
        { id: 12, label: 'Darken' },
        { id: 13, label: 'Xor' },
        { id: 14, label: 'Vivid Light' },
        { id: 15, label: 'Hard Light' },
        { id: 16, label: 'Soft Light' },
        { id: 17, label: 'Darker Color' },
        { id: 18, label: 'Lighter Color' },
        { id: 19, label: 'Subtract' },
        { id: 20, label: 'Atop' },
        { id: 21, label: 'Color' },
        { id: 22, label: 'Exclusion' },
        { id: 23, label: 'Hue' },
    ];
    const turbulenceNoiseTypes: Array<{ id: number; label: string }> = [
        { id: 0, label: 'Fractal sum' },
        { id: 1, label: 'Turbulence' },
    ];
    const quantizeAlgorithms: Array<{ id: number; label: string }> = [
        { id: 0, label: 'Octree' },
        { id: 1, label: 'Median Cut' },
    ];
    const transformTypeCategories: TransformTypeCategory[] = [
        {
            id: 'color',
            label: 'Color',
            items: [
                { value: 'brightness', label: 'Brightness' },
                { value: 'contrast', label: 'Contrast' },
                { value: 'saturate', label: 'Saturation' },
                { value: 'hue', label: 'Hue Shift' },
                { value: 'temperatureTint', label: 'Temperature / Tint' },
                { value: 'colorShift', label: 'Color Shift' },
                { value: 'colorMultiply', label: 'Color Multiply' },
                { value: 'quantize', label: 'Quantize' },
            ],
        },
        {
            id: 'effects',
            label: 'Effects',
            items: [
                { value: 'glow', label: 'Glow' },
                { value: 'emboss', label: 'Emboss' },
                { value: 'outline', label: 'Outline (LAGGY)' },
                { value: 'relief', label: 'Relief' },
            ],
        },
        {
            id: 'artistic',
            label: 'Artistic',
            items: [
                { value: 'inkSketch', label: 'Ink Sketch' },
                { value: 'oilPainting', label: 'Oil Painting' },
                { value: 'pencilSketch', label: 'Pencil Sketch' },
            ],
        },
        {
            id: 'noise',
            label: 'Noise',
            items: [
                { value: 'addNoise', label: 'Add Noise' },
                { value: 'reduceNoise', label: 'Reduce Noise (LAGGY)' },
            ],
        },
        {
            id: 'photo',
            label: 'Photo',
            items: [
                { value: 'softenPortrait', label: 'Soften Portrait (LAGGY)' },
                { value: 'vignette', label: 'Vignette' },
            ],
        },
        {
            id: 'render',
            label: 'Render',
            items: [
                { value: 'clouds', label: 'Clouds' },
                { value: 'turbulence', label: 'Turbulence' },
                { value: 'juliaFractal', label: 'Julia Fractal' },
                { value: 'mandelbrotFractal', label: 'Mandelbrot Fractal' },
            ],
        },
        {
            id: 'blur',
            label: 'Blur',
            items: [
                { value: 'blur', label: 'Blur (Simple)' },
                { value: 'gaussianBlur', label: 'Gaussian Blur' },
                { value: 'motionBlur', label: 'Motion Blur' },
                { value: 'radialBlur', label: 'Radial Blur' },
                { value: 'zoomBlur', label: 'Zoom Blur' },
                { value: 'medianBlur', label: 'Median Blur (LAGGY)' },
                { value: 'surfaceBlur', label: 'Surface Blur (LAGGY)' },
                { value: 'fragmentBlur', label: 'Fragment Blur' },
            ],
        },
        {
            id: 'transform',
            label: 'Transform',
            items: [
                { value: 'rotate', label: 'Rotate' },
                { value: 'scale', label: 'Scale' },
                { value: 'shift', label: 'Shift' },
                { value: 'tile', label: 'Tile' },
            ],
        },
        {
            id: 'distort',
            label: 'Distort',
            items: [
                { value: 'pixelate', label: 'Pixelate' },
                { value: 'crystallize', label: 'Crystallize' },
                { value: 'bulge', label: 'Bulge' },
                { value: 'dents', label: 'Dents (LAGGY)' },
                { value: 'frostedGlass', label: 'Frosted Glass' },
            ],
        },
        {
            id: 'alpha',
            label: 'Alpha',
            items: [
                { value: 'opacity', label: 'Opacity Reduce' },
                { value: 'removeAlpha', label: 'Remove Alpha' },
                { value: 'alphaCutoff', label: 'Alpha Cutoff' },
            ],
        },
    ];
    let cropper: Cropper | undefined;
    let scale = $state(100);
    let quality = $state(90);
    const largeImportMaxSide = 1280;
    const largeImportQuality = 0.9;
    let autoCompressFlag: boolean = false;
    let largeImageResizePromptOpen = $state(false);
    let largeImageResizePromptResolver: ((shouldResize: boolean) => void) | null = null;
    let aspectHeight = $state(1);
    let aspectWidth = $state(1);
    let cropperAspectDisabled = $state(false);
    let imageElement = $state<HTMLImageElement>();
    let original = $state<string>();
    let compressed = $state<string>();
    let imgIsUrl = $state(false);
    let drawQueue: string[] = [];
    let isProcessing = false;
    let cropperRefreshToken = 0;
    let pendingDialogAction = $state('');
    let supportsFilePicker = $state(false);
    let supportsPersistentModelHandle = $state(false);
    let isLoadingBackgroundRemovalModel = $state(false);
    let isRunningBackgroundRemoval = $state(false);
    let backgroundRemovalRunId = 0;
    let backgroundRemovalPhase = $state<'idle' | 'preparing' | 'inference' | 'postprocess' | 'done' | 'error'>('idle');
    let backgroundRemovalStatus = $state('');
    let hasBackgroundRemovalModel = $state(false);
    let backgroundRemovalModelName = $state('');
    let backgroundRemovalModelError = $state('');
    let backgroundRemovalModelHandle = $state<any>(null);
    let backgroundRemovalModelFileInput = $state<HTMLInputElement | null>(null);
    let backgroundRemovalModelSource = $state<'none' | 'handle' | 'cache' | 'memory'>('none');
    let cacheModelWhenNoFileSystemApi = $state(false);
    let hasCachedBackgroundRemovalModel = $state(false);
    let cachedBackgroundRemovalModelName = $state('');
    let cachedBackgroundRemovalModelSize = $state(0);
    let transformOperationSequence = 0;
    let newTransformType = $state<TransformType>('brightness');
    let transformTypeDropdownRoot = $state<HTMLDivElement | null>(null);
    let transformTypeDropdownOpen = $state(false);
    let openTransformTypeCategoryId = $state(transformTypeCategories[0]?.id || '');
    let transformOperations = $state<TransformOperation[]>([]);
    let transformRenderToken = 0;
    let transformPreviewDataUrl = $state('');
    let transformPreviewError = $state('');
    let isRenderingTransformPreview = $state(false);
    let isApplyingTransform = $state(false);
    let showTransformPreviewInUpload = $state(false);
    let showLargeImagePreview = $state(false);
    let imagePreviewContextMenuOpen = $state(false);
    let imagePreviewContextMenuX = $state(0);
    let imagePreviewContextMenuY = $state(0);
    let showImageSearchExpandedPreview = $state(false);
    let imageSearchExpandedPreviewUrl = $state('');
    let imageSearchExpandedPreviewSources = $state<string[]>([]);
    let imageSearchExpandedPreviewSourceIndex = $state(0);
    let transformPresetMenuOpen = $state(false);
    let transformPresetMenuMode = $state<'save' | 'load'>('save');
    let transformPresetDraftName = $state('');
    let transformPresetMenuError = $state('');
    let transformPresets = $state<TransformPreset[]>([]);
    let imageSearchQuery = $state('');
    let imageSearchDraftQuery = $state('');
    let imageSearchActiveProvider = $state<ImageSearchProviderId>('wikimedia');
    let imageSearchStates = $state<Record<ImageSearchProviderId, ImageSearchProviderState>>({
        wikimedia: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        danbooru: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        civitai: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        safebooru: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        pexels: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        pixabay: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
        picsum: { page: 1, lastQuery: '', isLoading: false, error: '', hasMore: false, requestId: 0, results: [] },
    });
    let imageSearchApplyingResultId = $state('');
    let imageSearchGlobalError = $state('');
    let imageSearchCredentialStatus = $state('');
    let imageSearchProxyNotice = $state('');
    let imageSearchDisplaySrcOverrides = $state<Record<string, string>>({});
    let imageSearchDanbooruThumbSrc = $state<Record<string, string>>({});
    let imageSearchCivitaiThumbSrc = $state<Record<string, string>>({});
    let imageSearchWikimediaThumbSrc = $state<Record<string, string>>({});
    let imageSearchSafeBooruThumbSrc = $state<Record<string, string>>({});
    let imageSearchMenuOpen = $state(false);
    let imageSearchDisclaimerOpen = $state(false);
    let imageSearchDisclaimerSeen = false;
    let imageSearchSettingsMenuOpen = $state(false);
    let imageSearchShowExplicit = $state(false);
    let imageSearchAppendNoVideoTag = $state(false);
    let imageSearchShowAttribution = $state(true);
    let imageSearchRetrieveMaxImageSize = $state(false);
    let imageSearchEnableCorsLolSafeBooruAttempt = $state(true);
    let imageSearchCustomCorsProxies = $state<string[]>([]);
    let imageSearchCustomCorsProxyDraft = $state('');
    let imageSearchCustomCorsProxyFirst = $state(false);
    let imageSearchRuntimeProxyList = $state<string[]>([imageSearchCloudflareProxyPrefix]);
    let imageSearchRuntimeProxyOrder = $state<string[]>([imageSearchCloudflareProxyPrefix]);
    let imageSearchRuntimeProxyOrderKey = $state('');
    let imageSearchAddReservation = $state<ImageSearchAddReservation | null>(null);
    let imageSearchAddRunToken = 0;
    let imageSearchSessionPersistTimer: ReturnType<typeof setTimeout> | null = null;
    let danbooruUsername = $state('');
    let danbooruApiKey = $state('');
    let danbooruUsernameDraft = $state('');
    let danbooruApiKeyDraft = $state('');
    let civitaiApiKey = $state('');
    let civitaiApiKeyDraft = $state('');
    let imageSearchDanbooruThumbQueue: Array<{ id: string; thumbnailUrl: string }> = [];
    let imageSearchDanbooruThumbAttemptIndex = $state<Record<string, number>>({});
    let imageSearchDanbooruThumbRunToken = 0;
    let imageSearchDanbooruThumbTimer: ReturnType<typeof setTimeout> | null = null;
    let imageSearchCivitaiThumbQueue: Array<{ id: string; thumbnailUrl: string }> = [];
    let imageSearchCivitaiThumbAttemptIndex = $state<Record<string, number>>({});
    let imageSearchCivitaiThumbRunToken = 0;
    let imageSearchCivitaiThumbTimer: ReturnType<typeof setTimeout> | null = null;
    let imageSearchWikimediaThumbQueue: Array<{ id: string; thumbnailUrl: string }> = [];
    let imageSearchWikimediaThumbAttemptIndex = $state<Record<string, number>>({});
    let imageSearchWikimediaThumbRunToken = 0;
    let imageSearchWikimediaThumbTimer: ReturnType<typeof setTimeout> | null = null;
    let imageSearchSafeBooruThumbQueue: Array<{ id: string; thumbnailUrl: string }> = [];
    let imageSearchSafeBooruThumbAttemptIndex = $state<Record<string, number>>({});
    let imageSearchSafeBooruThumbRunToken = 0;
    let imageSearchSafeBooruThumbTimer: ReturnType<typeof setTimeout> | null = null;
    let imageSearchCachePruneInFlight = false;
    let activeTransformTypeCategory = $derived.by(() => {
        const exact = transformTypeCategories.find((category) => category.id === openTransformTypeCategoryId);
        if (exact) return exact;
        return findTransformTypeCategoryForType(newTransformType) || transformTypeCategories[0];
    });
    let activeImageSearchState = $derived.by(() => imageSearchStates[imageSearchActiveProvider]);
    let isImageSearchAddInProgress = $derived.by(() => !!imageSearchAddReservation || String(getImage(imgObject, imgProp) || '').trim() === imageSearchLoadingPreviewUrl);
    let cachedBackgroundRemovalModelSizeText = $derived.by(() => {
        if (!cachedBackgroundRemovalModelSize || cachedBackgroundRemovalModelSize <= 0) return '';
        const mb = cachedBackgroundRemovalModelSize / (1024 * 1024);
        return `${mb.toFixed(2)} MB`;
    });
    let backgroundRemovalModelSourceLabel = $derived.by(() => {
        if (backgroundRemovalModelSource === 'handle') return 'File System Handle';
        if (backgroundRemovalModelSource === 'cache') return 'Cached Model';
        if (backgroundRemovalModelSource === 'memory') return 'Session File';
        return 'None';
    });
    let backgroundRemovalProgress = $derived.by(() => {
        if (backgroundRemovalPhase === 'preparing') return 15;
        if (backgroundRemovalPhase === 'inference') return 65;
        if (backgroundRemovalPhase === 'postprocess') return 90;
        if (backgroundRemovalPhase === 'done') return 100;
        if (backgroundRemovalPhase === 'error') return 0;
        return 0;
    });

    let originalSize = $derived.by(() => {
        if (original) {
            const dataURL =  getDataURL(original);
            const strLength = dataURL.length;
            const sizeInBytes = strLength * (3 / 4) - 2;
            return Math.round(sizeInBytes / 1024);
        }
        return 0;
    });
    let compressedSize = $derived.by(() => {
        if (compressed) {
            const dataURL = compressed.split(',')[1];
            const strLength = dataURL.length;
            const sizeInBytes = strLength * (3 / 4) - 2;
            return Math.round(sizeInBytes / 1024);
        }
        return 0;
    });
    
    $effect(() => {
        if (imageElement) void refreshCropperForCurrentImage();

        return () => {
            destroyCropper();
        }
    });

    $effect(() => {
        if (active === 'Cropper') {
            void refreshCropperForCurrentImage();
        } else if (active === 'Transform') {
            void refreshTransformPreview();
        } else {
            transformTypeDropdownOpen = false;
        }
    });

    $effect(() => {
        if (!open) return;
        restoreTransformPresets();
        syncLocalImageSearchAddReservation();
    });

    $effect(() => {
        imgObject;
        imgProp;
        syncLocalImageSearchAddReservation();
    });

    $effect(() => {
        imageSearchActiveProvider;
        imageSearchQuery;
        imageSearchDraftQuery;
        imageSearchStates;
        imageSearchDisplaySrcOverrides;
        imageSearchDanbooruThumbSrc;
        imageSearchCivitaiThumbSrc;
        imageSearchWikimediaThumbSrc;
        imageSearchSafeBooruThumbSrc;
        schedulePersistImageSearchSession();
    });

    function syncLocalImageSearchAddReservation() {
        const key = getCurrentImageUploadReservationKey();
        if (!key) {
            imageSearchAddReservation = null;
            imageSearchApplyingResultId = '';
            return;
        }
        registerImageUploadTarget(key, imgObject, imgProp);
        const shared = getSharedImageUploadReservation(key);
        imageSearchAddReservation = shared;
        imageSearchApplyingResultId = shared?.resultId || '';
    }

    function destroyCropper() {
        if (cropper) {
            cropper.destroy();
            cropper = undefined;
        }
    }

    async function createCropperInstance() {
        if (!imageElement) return;
        const currentSource = getImage(imgObject, imgProp);
        if (!currentSource || !isDataURL(currentSource)) {
            destroyCropper();
            return;
        }

        const targetElement = imageElement;
        const sourceChanged = targetElement.src !== currentSource;
        if (sourceChanged) {
            targetElement.src = currentSource;
        }

        if (
            sourceChanged ||
            !targetElement.complete ||
            targetElement.naturalWidth <= 0 ||
            targetElement.naturalHeight <= 0
        ) {
            await new Promise<void>((resolve, reject) => {
                const cleanup = () => {
                    targetElement.removeEventListener('load', onLoad);
                    targetElement.removeEventListener('error', onError);
                };
                const onLoad = () => {
                    cleanup();
                    resolve();
                };
                const onError = () => {
                    cleanup();
                    reject(new Error('Unable to load image for cropper.'));
                };
                targetElement.addEventListener('load', onLoad);
                targetElement.addEventListener('error', onError);

                // Handle data URLs that may already be fully decoded by the time listeners attach.
                if (targetElement.complete && targetElement.naturalWidth > 0 && targetElement.naturalHeight > 0) {
                    cleanup();
                    resolve();
                }
            }).catch(() => {});
        }

        if (targetElement !== imageElement) return;
        if (!targetElement.complete || targetElement.naturalWidth <= 0 || targetElement.naturalHeight <= 0) return;

        const init = () => {
            if (targetElement !== imageElement) return;
            destroyCropper();
            cropper = new Cropper(targetElement, {
                viewMode: 3,
                dragMode: 'move',
                autoCropArea: 1,
                ready() {
                    if (!cropper) return;
                    if (cropperAspectDisabled) {
                        cropper.setAspectRatio(NaN);
                    } else {
                        const ratio = aspectHeight > 0 ? (aspectWidth / aspectHeight) : NaN;
                        if (Number.isFinite(ratio) && ratio > 0) {
                            cropper.setAspectRatio(ratio);
                        }
                    }
                    setCropPosition(cropper, app.cropperPosition);
                }
            });
        };

        init();
    }

    async function refreshCropperForCurrentImage() {
        const token = ++cropperRefreshToken;
        await tick();
        if (token !== cropperRefreshToken) return;
        await createCropperInstance();
    }

    onMount(() => {
        const onWindowMouseDown = (event: MouseEvent) => {
            handleTransformTypeDropdownWindowMouseDown(event);
        };
        window.addEventListener('mousedown', onWindowMouseDown);

        initAspect();
        supportsFilePicker = typeof window !== 'undefined';
        supportsPersistentModelHandle = typeof window !== 'undefined' && typeof (window as any).showOpenFilePicker === 'function';
        if (supportsPersistentModelHandle) {
            void restoreBackgroundRemovalModelHandle();
        } else {
            const cachePref = localStorage.getItem(backgroundRemovalCacheToggleKey);
            cacheModelWhenNoFileSystemApi = cachePref === '1';
            void restoreBackgroundRemovalCachedModel();
        }
        restoreImageSearchCredentials();
        restoreImageSearchSettings();
        restoreImageSearchDraftQuery();
        restoreImageSearchDisclaimerSeen();
        restoreImageSearchSession();
        syncLocalImageSearchAddReservation();
        void pruneImageSearchCache();
        restoreTransformPresets();
        const prefill: string = getImage(imgObject, imgProp);
        if (prefill) {
            original = prefill;
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext("2d");
            const img = new Image;
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                const imgScale = scale / 100;
                const imgWidth = img.width * imgScale;
                const imgHeight = img.height * imgScale;
                
                canvas.setAttribute('width', imgWidth.toString());
                canvas.setAttribute('height', imgHeight.toString());
                ctx?.drawImage(img, 0, 0, imgWidth, imgHeight);
                try {
                    compressed = canvas.toDataURL("image/webp", quality / 100);
                } catch (_error) {
                    // Preserve a usable fallback when canvas export is blocked (e.g. CORS-tainted image URL).
                    compressed = original;
                }
            }
            img.src = original;
        }

        void refreshTransformPreview();

        return () => {
            if (imageSearchSessionPersistTimer) {
                clearTimeout(imageSearchSessionPersistTimer);
                imageSearchSessionPersistTimer = null;
            }
            window.removeEventListener('mousedown', onWindowMouseDown);
        };
    });

    function setCropPosition(cropper: Cropper, position: number) {
        const imageData = cropper.getImageData();
        const cropData = cropper.getData();

        let x = 0;
        let y = 0;

        switch (position) {
            case 0:
                x = 0;
                y = 0;
                break;
            case 1:
                x = (imageData.naturalWidth - cropData.width) / 2;
                y = 0;
                break;
            case 2:
                x = imageData.naturalWidth - cropData.width;
                y = 0;
                break;
            case 3:
                x = 0;
                y = (imageData.naturalHeight - cropData.height) / 2;
                break;
            case 4:
                x = (imageData.naturalWidth - cropData.width) / 2;
                y = (imageData.naturalHeight - cropData.height) / 2;
                break;
            case 5:
                x = imageData.naturalWidth - cropData.width;
                y = (imageData.naturalHeight - cropData.height) / 2;
                break;
            case 6:
                x = 0;
                y = imageData.naturalHeight - cropData.height;
                break;
            case 7:
                x = (imageData.naturalWidth - cropData.width) / 2;
                y = imageData.naturalHeight - cropData.height;
                break;
            case 8:
                x = imageData.naturalWidth - cropData.width;
                y = imageData.naturalHeight - cropData.height;
                break;
        }

        cropper.setData({ x, y });
    }

    function beforeClose(e: CustomEvent<{ action: string }>) {
        e.stopPropagation();
        resolveLargeImageResizePrompt(false);
        showTransformPreviewInUpload = false;
        showLargeImagePreview = false;
        imagePreviewContextMenuOpen = false;
        imageSearchMenuOpen = false;
        transformPresetMenuOpen = false;
        transformTypeDropdownOpen = false;
        const action = pendingDialogAction || e.detail?.action || 'close';
        pendingDialogAction = '';
        closeHandler(new CustomEvent('SMUIDialogClosed', { detail: { action } }) as CustomEvent<{ action: string }>);
        onclose();
    }

    function requestDialogClose(action: string, e?: Event) {
        e?.preventDefault();
        e?.stopPropagation();
        if ('stopImmediatePropagation' in (e ?? {})) {
            (e as Event & { stopImmediatePropagation?: () => void }).stopImmediatePropagation?.();
        }
        pendingDialogAction = action;
        // Defer close to avoid click-through on nested dialogs.
        setTimeout(() => {
            open = false;
        }, 0);
    }

    function isLargeImportPopupEnabled() {
        return app.showResizePopupOnLargeImport ?? true;
    }

    async function loadImageForImport(value: string) {
        return await new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Unable to read imported image dimensions.'));
            image.src = value;
        });
    }

    async function getImportImageDimensions(value: string) {
        try {
            const image = await loadImageForImport(value);
            const width = image.naturalWidth || image.width || 0;
            const height = image.naturalHeight || image.height || 0;
            if (width <= 0 || height <= 0) return null;
            return { width, height };
        } catch (_error) {
            return null;
        }
    }

    async function resizeImportedImage(value: string, maxSide = largeImportMaxSide, qualityRatio = largeImportQuality) {
        const image = await loadImageForImport(value);
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        if (width <= 0 || height <= 0) return value;
        const longest = Math.max(width, height);
        if (longest <= maxSide) return value;
        const scale = maxSide / longest;
        const nextWidth = Math.max(1, Math.round(width * scale));
        const nextHeight = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        const context = canvas.getContext('2d');
        if (!context) return value;
        context.imageSmoothingEnabled = true;
        context.drawImage(image, 0, 0, nextWidth, nextHeight);
        return canvas.toDataURL('image/webp', qualityRatio);
    }

    function waitForLargeImageResizePrompt() {
        largeImageResizePromptOpen = true;
        return new Promise<boolean>((resolve) => {
            largeImageResizePromptResolver = resolve;
        });
    }

    function resolveLargeImageResizePrompt(shouldResize: boolean) {
        largeImageResizePromptOpen = false;
        const resolver = largeImageResizePromptResolver;
        largeImageResizePromptResolver = null;
        resolver?.(shouldResize);
    }

    async function importImageWithPolicies(value: string) {
        if (!imgObject) return;
        const nextValue = typeof value === 'string' ? value : '';
        if (!nextValue) {
            autoCompressFlag = false;
            setImage(imgObject, imgProp, '');
            return;
        }

        const popupEnabled = isLargeImportPopupEnabled();
        const autoCompressionEnabled = !!app.compressImageAuto;
        const replaceAutoCompressionWithResize = popupEnabled && autoCompressionEnabled;
        const dimensions = await getImportImageDimensions(nextValue);
        let finalImage = nextValue;

        if (dimensions) {
            const longestSide = Math.max(dimensions.width, dimensions.height);
            if (longestSide > largeImportMaxSide) {
                if (replaceAutoCompressionWithResize) {
                    try {
                        finalImage = await resizeImportedImage(nextValue);
                    } catch (_error) {
                        finalImage = nextValue;
                    }
                } else if (popupEnabled) {
                    const shouldResize = await waitForLargeImageResizePrompt();
                    if (shouldResize) {
                        try {
                            finalImage = await resizeImportedImage(nextValue);
                        } catch (_error) {
                            finalImage = nextValue;
                        }
                    }
                }
            }
        }

        autoCompressFlag = autoCompressionEnabled && !replaceAutoCompressionWithResize;
        setImage(imgObject, imgProp, finalImage);
    }
    
    function redraw() {
        const str = getImage(imgObject, imgProp);
        if (str) {
            drawImage(str);
        }
    }

    function compressImage() {
        if (compressed) {
            setImage(imgObject, imgProp, compressed);
        }
    }

    function changeAspect() {
        if (cropper) {
            cropperAspectDisabled = false;
            cropper.setAspectRatio(aspectWidth / aspectHeight);
            setCropPosition(cropper, app.cropperPosition);
        }
    }

    function disableAspect() {
        cropperAspectDisabled = true;
        if (cropper) {
            cropper.setAspectRatio(NaN);
        }
    }

    function cropImage() {
        if (cropper && imageElement) {
            const croppedImage = cropper.getCroppedCanvas().toDataURL('image/webp');
            setImage(imgObject, imgProp, croppedImage);
        }
    }

    async function openBackgroundRemovalHandleDb() {
        return await new Promise<IDBDatabase>((resolve, reject) => {
            const request = indexedDB.open(backgroundRemovalHandleDbName, 2);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(backgroundRemovalHandleStoreName)) {
                    db.createObjectStore(backgroundRemovalHandleStoreName);
                }
                if (!db.objectStoreNames.contains(backgroundRemovalCacheStoreName)) {
                    db.createObjectStore(backgroundRemovalCacheStoreName);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function setBackgroundRemovalModelNotLoaded() {
        hasBackgroundRemovalModel = false;
        backgroundRemovalModelHandle = null;
        backgroundRemovalModelName = '';
        backgroundRemovalModelSource = 'none';
    }

    function setBackgroundRemovalModelLoaded(handle: any, name: string, source: 'handle' | 'cache' | 'memory') {
        hasBackgroundRemovalModel = true;
        backgroundRemovalModelHandle = handle;
        backgroundRemovalModelName = name || 'BEN2_Base.onnx';
        backgroundRemovalModelSource = source;
    }

    function createMemoryBackgroundRemovalHandle(file: File) {
        return {
            queryPermission: async () => 'granted',
            getFile: async () => file
        };
    }

    function createCachedBackgroundRemovalHandle() {
        return {
            queryPermission: async () => 'granted',
            getFile: async () => {
                const [blob, meta] = await Promise.all([
                    loadBackgroundRemovalCachedModelBlob(),
                    loadBackgroundRemovalCachedModelMeta()
                ]);
                if (!blob || !meta) {
                    throw new Error('Cached model blob is unavailable.');
                }
                return new File(
                    [blob],
                    String(meta.name || 'BEN2_Base.onnx'),
                    {
                        type: blob.type || 'application/octet-stream',
                        lastModified: Number(meta.lastModified) || Date.now()
                    }
                );
            }
        };
    }

    async function saveBackgroundRemovalModelHandle(handle: any) {
        if (!supportsPersistentModelHandle) return;
        const db = await openBackgroundRemovalHandleDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalHandleStoreName, 'readwrite');
            tx.objectStore(backgroundRemovalHandleStoreName).put(handle, backgroundRemovalHandleKey);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function loadBackgroundRemovalModelHandle() {
        if (!supportsPersistentModelHandle) return null;
        const db = await openBackgroundRemovalHandleDb();
        const handle = await new Promise<any>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalHandleStoreName, 'readonly');
            const request = tx.objectStore(backgroundRemovalHandleStoreName).get(backgroundRemovalHandleKey);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
        db.close();
        return handle;
    }

    async function clearBackgroundRemovalModelHandle() {
        if (!supportsPersistentModelHandle) return;
        const db = await openBackgroundRemovalHandleDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalHandleStoreName, 'readwrite');
            tx.objectStore(backgroundRemovalHandleStoreName).delete(backgroundRemovalHandleKey);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function saveBackgroundRemovalCachedModel(file: File) {
        const db = await openBackgroundRemovalHandleDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalCacheStoreName, 'readwrite');
            const store = tx.objectStore(backgroundRemovalCacheStoreName);
            store.put(file, backgroundRemovalCacheBlobKey);
            store.put({ name: file.name, size: file.size, lastModified: Date.now() }, backgroundRemovalCacheMetaKey);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function loadBackgroundRemovalCachedModelMeta() {
        const db = await openBackgroundRemovalHandleDb();
        const meta = await new Promise<any>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalCacheStoreName, 'readonly');
            const request = tx.objectStore(backgroundRemovalCacheStoreName).get(backgroundRemovalCacheMetaKey);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
        db.close();
        return meta;
    }

    async function loadBackgroundRemovalCachedModelBlob() {
        const db = await openBackgroundRemovalHandleDb();
        const blob = await new Promise<any>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalCacheStoreName, 'readonly');
            const request = tx.objectStore(backgroundRemovalCacheStoreName).get(backgroundRemovalCacheBlobKey);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
        db.close();
        if (blob instanceof Blob) return blob;
        return null;
    }

    async function clearBackgroundRemovalCachedModel() {
        const db = await openBackgroundRemovalHandleDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(backgroundRemovalCacheStoreName, 'readwrite');
            const store = tx.objectStore(backgroundRemovalCacheStoreName);
            store.delete(backgroundRemovalCacheBlobKey);
            store.delete(backgroundRemovalCacheMetaKey);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function refreshBackgroundRemovalCacheIndicator() {
        try {
            const meta = await loadBackgroundRemovalCachedModelMeta();
            if (meta && typeof meta === 'object') {
                hasCachedBackgroundRemovalModel = true;
                cachedBackgroundRemovalModelName = String(meta.name || 'BEN2_Base.onnx');
                cachedBackgroundRemovalModelSize = Number(meta.size || 0);
            } else {
                hasCachedBackgroundRemovalModel = false;
                cachedBackgroundRemovalModelName = '';
                cachedBackgroundRemovalModelSize = 0;
            }
        } catch (error) {
            hasCachedBackgroundRemovalModel = false;
            cachedBackgroundRemovalModelName = '';
            cachedBackgroundRemovalModelSize = 0;
        }
    }

    async function validateBackgroundRemovalModelHandle(handle: any) {
        if (!handle || typeof handle.getFile !== 'function') return false;
        try {
            if (typeof handle.queryPermission === 'function') {
                const permission = await handle.queryPermission({ mode: 'read' });
                if (permission === 'denied') return false;
            }
            const file = await handle.getFile();
            if (!file || typeof file.name !== 'string') return false;
            return file.name.toLowerCase().endsWith('.onnx');
        } catch (error) {
            return false;
        }
    }

    async function restoreBackgroundRemovalModelHandle() {
        backgroundRemovalModelError = '';
        try {
            const handle = await loadBackgroundRemovalModelHandle();
            if (!handle) {
                setBackgroundRemovalModelNotLoaded();
                return;
            }
            const isValid = await validateBackgroundRemovalModelHandle(handle);
            if (!isValid) {
                await clearBackgroundRemovalModelHandle();
                setBackgroundRemovalModelNotLoaded();
                return;
            }
            const file = await handle.getFile();
            setBackgroundRemovalModelLoaded(handle, file?.name || 'BEN2_Base.onnx', 'handle');
        } catch (error) {
            setBackgroundRemovalModelNotLoaded();
        }
    }

    async function restoreBackgroundRemovalCachedModel() {
        backgroundRemovalModelError = '';
        await refreshBackgroundRemovalCacheIndicator();
        if (!hasCachedBackgroundRemovalModel) {
            setBackgroundRemovalModelNotLoaded();
            return;
        }

        const cachedHandle = createCachedBackgroundRemovalHandle();
        const isValid = await validateBackgroundRemovalModelHandle(cachedHandle);
        if (!isValid) {
            await clearBackgroundRemovalCachedModel();
            await refreshBackgroundRemovalCacheIndicator();
            setBackgroundRemovalModelNotLoaded();
            return;
        }
        setBackgroundRemovalModelLoaded(cachedHandle, cachedBackgroundRemovalModelName || 'BEN2_Base.onnx', 'cache');
    }

    function downloadBackgroundRemovalModel() {
        const confirmed = window.confirm("Are you sure you would like to download the model? It will take up around 223 MB on your device. If you already downloaded the model, click the 'Load Model' button instead");
        if (!confirmed) return;

        const link = document.createElement('a');
        link.href = backgroundRemovalModelDownloadUrl;
        link.download = 'BEN2_Base.onnx';
        link.rel = 'noopener noreferrer';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function cacheModelToggleChanged() {
        localStorage.setItem(backgroundRemovalCacheToggleKey, cacheModelWhenNoFileSystemApi ? '1' : '0');
    }

    async function loadBackgroundRemovalModel() {
        backgroundRemovalModelError = '';
        if (!supportsFilePicker) {
            backgroundRemovalModelError = 'File loading is unavailable in this browser.';
            return;
        }
        if (!supportsPersistentModelHandle) {
            backgroundRemovalModelFileInput?.click();
            return;
        }
        isLoadingBackgroundRemovalModel = true;
        try {
            const picker = (window as any).showOpenFilePicker;
            const files = await picker({
                multiple: false,
                startIn: 'downloads',
                types: [
                    {
                        description: 'ONNX Model',
                        accept: {
                            'application/octet-stream': ['.onnx'],
                            'model/onnx': ['.onnx']
                        }
                    }
                ]
            });
            const handle = files?.[0];
            if (!handle) return;
            const isValid = await validateBackgroundRemovalModelHandle(handle);
            if (!isValid) {
                backgroundRemovalModelError = 'Please select a valid .onnx model file.';
                await clearBackgroundRemovalModelHandle();
                setBackgroundRemovalModelNotLoaded();
                return;
            }
            await saveBackgroundRemovalModelHandle(handle);
            const file = await handle.getFile();
            setBackgroundRemovalModelLoaded(handle, file?.name || 'BEN2_Base.onnx', 'handle');
        } catch (error: any) {
            if (error?.name !== 'AbortError') {
                backgroundRemovalModelError = 'Unable to load model file handle.';
            }
        } finally {
            isLoadingBackgroundRemovalModel = false;
        }
    }

    async function loadBackgroundRemovalModelFromInput(e: Event) {
        backgroundRemovalModelError = '';
        const input = e.currentTarget as HTMLInputElement;
        const file = input.files?.[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.onnx')) {
            backgroundRemovalModelError = 'Please select a valid .onnx model file.';
            input.value = '';
            return;
        }

        if (!supportsPersistentModelHandle && cacheModelWhenNoFileSystemApi) {
            try {
                await saveBackgroundRemovalCachedModel(file);
                await refreshBackgroundRemovalCacheIndicator();
                const cachedHandle = createCachedBackgroundRemovalHandle();
                const isValid = await validateBackgroundRemovalModelHandle(cachedHandle);
                if (isValid) {
                    setBackgroundRemovalModelLoaded(cachedHandle, file.name || 'BEN2_Base.onnx', 'cache');
                } else {
                    backgroundRemovalModelError = 'Unable to validate cached model. Loaded only for this session.';
                    setBackgroundRemovalModelLoaded(createMemoryBackgroundRemovalHandle(file), file.name || 'BEN2_Base.onnx', 'memory');
                }
            } catch (error) {
                backgroundRemovalModelError = 'Unable to cache model. Loaded only for this session.';
                setBackgroundRemovalModelLoaded(createMemoryBackgroundRemovalHandle(file), file.name || 'BEN2_Base.onnx', 'memory');
            }
        } else {
            setBackgroundRemovalModelLoaded(createMemoryBackgroundRemovalHandle(file), file.name || 'BEN2_Base.onnx', 'memory');
        }

        input.value = '';
    }

    async function clearCachedBackgroundRemovalModel() {
        backgroundRemovalModelError = '';
        try {
            await clearBackgroundRemovalCachedModel();
            await refreshBackgroundRemovalCacheIndicator();
            if (backgroundRemovalModelSource === 'cache') {
                setBackgroundRemovalModelNotLoaded();
            }
        } catch (error) {
            backgroundRemovalModelError = 'Unable to clear cached model.';
        }
    }

    type BackgroundRemovalWorkerRequest = {
        id: number;
        modelBuffer: ArrayBuffer;
        inputBuffer: ArrayBuffer;
        inputDims: [number, number, number, number];
    };

    type BackgroundRemovalWorkerSuccess = {
        id: number;
        maskBuffer: ArrayBuffer;
        maskWidth: number;
        maskHeight: number;
    };

    type BackgroundRemovalWorkerFailure = {
        id: number;
        error: string;
    };

    function isBackgroundRemovalWorkerSuccess(data: unknown): data is BackgroundRemovalWorkerSuccess {
        if (!data || typeof data !== 'object') return false;
        const value = data as Record<string, unknown>;
        return (
            typeof value.id === 'number' &&
            value.maskBuffer instanceof ArrayBuffer &&
            typeof value.maskWidth === 'number' &&
            typeof value.maskHeight === 'number'
        );
    }

    function isBackgroundRemovalWorkerFailure(data: unknown): data is BackgroundRemovalWorkerFailure {
        if (!data || typeof data !== 'object') return false;
        const value = data as Record<string, unknown>;
        return typeof value.id === 'number' && typeof value.error === 'string';
    }

    const runBackgroundRemovalInWorker = __ICC_PLAYABLE_BUILD__
        ? async (_modelBuffer: ArrayBuffer, _inputData: Float32Array) => {
            throw new Error('Background removal is unavailable in exported sites.');
        }
        : async (modelBuffer: ArrayBuffer, inputData: Float32Array) => {
            const runId = ++backgroundRemovalRunId;
            const workerModule = await import('./backgroundRemovalWorker.ts?worker');
            const WorkerCtor = workerModule.default as { new (): Worker };
            const worker = new WorkerCtor();

            return await new Promise<{ mask: Float32Array; width: number; height: number }>((resolve, reject) => {
                const cleanup = () => {
                    worker.onmessage = null;
                    worker.onerror = null;
                    worker.terminate();
                };

                worker.onmessage = (event: MessageEvent<BackgroundRemovalWorkerSuccess | BackgroundRemovalWorkerFailure>) => {
                    const data = event.data;
                    if (!data || data.id !== runId) return;

                    cleanup();

                    if (isBackgroundRemovalWorkerFailure(data)) {
                        reject(new Error(data.error || 'Background removal failed.'));
                        return;
                    }

                    if (!isBackgroundRemovalWorkerSuccess(data)) {
                        reject(new Error('Background removal worker returned invalid output.'));
                        return;
                    }

                    const width = Math.max(1, Math.round(data.maskWidth));
                    const height = Math.max(1, Math.round(data.maskHeight));
                    const mask = new Float32Array(data.maskBuffer);
                    if (mask.length !== width * height) {
                        reject(new Error('Background removal worker returned an invalid mask shape.'));
                        return;
                    }

                    resolve({ mask, width, height });
                };

                worker.onerror = (event: ErrorEvent) => {
                    cleanup();
                    reject(new Error(event.message || 'Background removal worker crashed.'));
                };

                const request: BackgroundRemovalWorkerRequest = {
                    id: runId,
                    modelBuffer,
                    inputBuffer: inputData.buffer,
                    inputDims: [1, 3, backgroundRemovalInputResolution, backgroundRemovalInputResolution]
                };
                worker.postMessage(request, [request.modelBuffer, request.inputBuffer]);
            });
        };

    function getDataUrlMimeType(source: string) {
        const match = /^data:([^;,]+)[;,]/i.exec(source);
        return (match?.[1] || '').toLowerCase();
    }

    function decodeDataUrlBytes(source: string) {
        try {
            const parts = source.split(',');
            if (parts.length < 2) return null;
            const binary = atob(parts[1]);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i += 1) {
                bytes[i] = binary.charCodeAt(i);
            }
            return bytes;
        } catch (_error) {
            return null;
        }
    }

    function containsAsciiBytes(bytes: Uint8Array, token: string) {
        if (!token || token.length === 0 || bytes.length < token.length) return false;
        outer: for (let i = 0; i <= bytes.length - token.length; i += 1) {
            for (let j = 0; j < token.length; j += 1) {
                if (bytes[i + j] !== token.charCodeAt(j)) continue outer;
            }
            return true;
        }
        return false;
    }

    function isAnimatedDataUrl(source: string) {
        const mime = getDataUrlMimeType(source);
        if (!mime) return false;
        if (mime.startsWith('video/')) return true;
        if (mime === 'image/gif') return true;

        const bytes = decodeDataUrlBytes(source);
        if (!bytes) return false;

        if (mime === 'image/png') {
            // APNG has an acTL chunk.
            return containsAsciiBytes(bytes, 'acTL');
        }
        if (mime === 'image/webp') {
            // Animated WebP has an ANIM chunk.
            return containsAsciiBytes(bytes, 'ANIM');
        }
        return false;
    }

    function isAnimatedMediaSource(source: string) {
        if (!source) return false;
        const normalized = source.trim();
        if (normalized.startsWith('data:')) {
            return isAnimatedDataUrl(normalized);
        }

        const noQuery = normalized.split('#')[0].split('?')[0].toLowerCase();
        if (/\.(gif|webm|mp4|m4v|mov|avi|mkv)$/.test(noQuery)) return true;
        if (noQuery.endsWith('.apng')) return true;
        return false;
    }

    async function loadImageElement(source: string) {
        return await new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('Unable to load image for background removal.'));
            image.src = source;
        });
    }

    function createBackgroundRemovalInput(image: HTMLImageElement, size: number) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            throw new Error('Unable to initialize image preprocessing canvas.');
        }
        ctx.drawImage(image, 0, 0, size, size);

        const rgba = ctx.getImageData(0, 0, size, size).data;
        const plane = size * size;
        const tensorData = new Float32Array(plane * 3);
        for (let i = 0; i < plane; i += 1) {
            const base = i * 4;
            tensorData[i] = rgba[base] / 255;
            tensorData[plane + i] = rgba[base + 1] / 255;
            tensorData[(2 * plane) + i] = rgba[base + 2] / 255;
        }

        return tensorData;
    }

    function normalizeMask(mask: Float32Array) {
        let min = Number.POSITIVE_INFINITY;
        let max = Number.NEGATIVE_INFINITY;

        for (let i = 0; i < mask.length; i += 1) {
            const value = mask[i];
            if (value < min) min = value;
            if (value > max) max = value;
        }

        const range = max - min;
        const normalized = new Float32Array(mask.length);
        if (!Number.isFinite(range) || range <= 1e-9) {
            normalized.fill(1);
            return normalized;
        }

        for (let i = 0; i < mask.length; i += 1) {
            normalized[i] = (mask[i] - min) / range;
        }
        return normalized;
    }

    function resizeMaskToImage(mask: Float32Array, maskWidth: number, maskHeight: number, imageWidth: number, imageHeight: number) {
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = maskWidth;
        maskCanvas.height = maskHeight;
        const maskCtx = maskCanvas.getContext('2d');
        if (!maskCtx) {
            throw new Error('Unable to initialize mask canvas.');
        }

        const maskImageData = maskCtx.createImageData(maskWidth, maskHeight);
        for (let i = 0; i < mask.length; i += 1) {
            const alpha = Math.max(0, Math.min(255, Math.round(mask[i] * 255)));
            const base = i * 4;
            maskImageData.data[base] = alpha;
            maskImageData.data[base + 1] = alpha;
            maskImageData.data[base + 2] = alpha;
            maskImageData.data[base + 3] = 255;
        }
        maskCtx.putImageData(maskImageData, 0, 0);

        const resizedCanvas = document.createElement('canvas');
        resizedCanvas.width = imageWidth;
        resizedCanvas.height = imageHeight;
        const resizedCtx = resizedCanvas.getContext('2d');
        if (!resizedCtx) {
            throw new Error('Unable to initialize resized mask canvas.');
        }
        resizedCtx.imageSmoothingEnabled = true;
        resizedCtx.drawImage(maskCanvas, 0, 0, imageWidth, imageHeight);
        return resizedCtx.getImageData(0, 0, imageWidth, imageHeight).data;
    }

    function applyMaskToImage(image: HTMLImageElement, resizedMaskRgba: Uint8ClampedArray) {
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        if (width <= 0 || height <= 0) {
            throw new Error('Image dimensions are invalid for background removal.');
        }

        const outputCanvas = document.createElement('canvas');
        outputCanvas.width = width;
        outputCanvas.height = height;
        const outputCtx = outputCanvas.getContext('2d');
        if (!outputCtx) {
            throw new Error('Unable to initialize output canvas.');
        }

        outputCtx.drawImage(image, 0, 0, width, height);
        const outputImageData = outputCtx.getImageData(0, 0, width, height);
        const outputPixels = outputImageData.data;
        for (let i = 0; i < width * height; i += 1) {
            const base = i * 4;
            const maskAlpha = resizedMaskRgba[base];
            outputPixels[base + 3] = Math.round((outputPixels[base + 3] * maskAlpha) / 255);
        }
        outputCtx.putImageData(outputImageData, 0, 0);
        return outputCanvas.toDataURL('image/png');
    }

    function createTransformOperation(type: TransformType): TransformOperation {
        const id = `transform-${Date.now()}-${transformOperationSequence++}`;
        switch (type) {
            case 'brightness':
                return { id, type, brightness: 100 };
            case 'contrast':
                return { id, type, contrast: 100 };
            case 'saturate':
                return { id, type, saturate: 100 };
            case 'hue':
                return { id, type, hue: 0 };
            case 'opacity':
                return { id, type, opacityAmount: 0 };
            case 'rotate':
                return { id, type, rotateAngle: 0, rotateCenterXPercent: 50, rotateCenterYPercent: 50 };
            case 'scale':
                return { id, type, scaleAmount: 100, scaleCenterXPercent: 50, scaleCenterYPercent: 50 };
            case 'shift':
                return { id, type, shiftX: 0, shiftY: 0 };
            case 'tile':
                return {
                    id,
                    type,
                    tileSeamWidth: 64,
                    tileFeather: 20,
                    tileDetailPreserve: 35,
                    tileEdgeMatch: 55,
                    tileCount: 1,
                };
            case 'blur':
                return { id, type, blur: 0 };
            case 'gaussianBlur':
                return { id, type, gaussianRadius: 2 };
            case 'motionBlur':
                return { id, type, motionAngle: 25, motionDistance: 10, motionCentered: true };
            case 'radialBlur':
                return { id, type, radialAngle: 2, radialOffsetX: 0, radialOffsetY: 0, radialQuality: 2 };
            case 'zoomBlur':
                return { id, type, zoomAmount: 10, zoomOffsetX: 0, zoomOffsetY: 0 };
            case 'medianBlur':
                return { id, type, medianRadius: 10, medianPercentile: 50 };
            case 'surfaceBlur':
                return { id, type, surfaceRadius: 6, surfaceThreshold: 15 };
            case 'fragmentBlur':
                return { id, type, fragmentCount: 4, fragmentDistance: 8, fragmentRotation: 0 };
            case 'pixelate':
                return { id, type, pixelateCellSize: 2 };
            case 'inkSketch':
                return { id, type, inkOutline: 50, inkColoring: 50 };
            case 'oilPainting':
                return { id, type, oilBrushSize: 3, oilCoarseness: 50 };
            case 'pencilSketch':
                return { id, type, pencilTipSize: 2, pencilColorRange: 0 };
            case 'addNoise':
                return { id, type, addNoiseIntensity: 64, addNoiseSaturation: 100, addNoiseCoverage: 100 };
            case 'reduceNoise':
                return { id, type, reduceNoiseRadius: 10, reduceNoiseStrength: 0.4 };
            case 'bulge':
                return { id, type, bulgeAmount: 45, bulgeOffsetX: 0, bulgeOffsetY: 0 };
            case 'dents':
                return { id, type, dentsScale: 25, dentsRefraction: 50, dentsRoughness: 10, dentsTension: 10, dentsQuality: 2, dentsSeed: 0 };
            case 'frostedGlass':
                return { id, type, frostedMaxScatter: 3, frostedMinScatter: 0, frostedSamples: 2 };
            case 'outline':
                return { id, type, outlineThickness: 3, outlineIntensity: 50 };
            case 'relief':
                return { id, type, reliefAngle: 45 };
            case 'softenPortrait':
                return { id, type, portraitSoftness: 5, portraitLighting: 0, portraitWarmth: 10 };
            case 'clouds':
                return {
                    id,
                    type,
                    cloudsScale: 250,
                    cloudsPower: 0.5,
                    cloudsBlendMode: 0,
                    cloudsSeed: 0,
                    cloudsColorFrom: '#000000',
                    cloudsColorTo: '#ffffff',
                    cloudsColorFromOpacity: 100,
                    cloudsColorToOpacity: 100,
                };
            case 'turbulence':
                return {
                    id,
                    type,
                    turbulenceOctaves: 4,
                    turbulencePeriod: 100,
                    turbulenceSize: 4096,
                    turbulenceNoiseType: 1,
                    turbulenceBlendMode: 0,
                };
            case 'juliaFractal':
                return { id, type, juliaFactor: 4, juliaZoom: 1, juliaAngle: 0, juliaQuality: 2, juliaBlendMode: 0 };
            case 'mandelbrotFractal':
                return {
                    id,
                    type,
                    mandelbrotFactor: 1,
                    mandelbrotZoom: 10,
                    mandelbrotAngle: 0,
                    mandelbrotQuality: 2,
                    mandelbrotInvert: false,
                    mandelbrotBlendMode: 0,
                };
            case 'vignette':
                return { id, type, vignetteOffsetX: 0, vignetteOffsetY: 0, vignetteRadius: 0.5, vignetteAmount: 1 };
            case 'crystallize':
                return { id, type, crystallizeCellSize: 8, crystallizeQuality: 1 };
            case 'quantize':
                return {
                    id,
                    type,
                    quantizeAlgorithm: 0,
                    quantizeColors: 256,
                    quantizeDithering: 7,
                    quantizeTransparencyThreshold: 128,
                };
            case 'temperatureTint':
                return { id, type, temperatureValue: 0, tintValue: 0 };
            case 'emboss':
                return { id, type, embossAngle: 0 };
            case 'glow':
                return { id, type, glowRadius: 6, glowBrightness: 10, glowContrast: 10 };
            case 'colorShift':
                return { id, type, shiftR: 0, shiftG: 0, shiftB: 0 };
            case 'colorMultiply':
                return { id, type, multiplyR: 1, multiplyG: 1, multiplyB: 1 };
            case 'removeAlpha':
                return { id, type, removeAlphaMin: 1 };
            case 'alphaCutoff':
                return { id, type, alphaCutoff: 1 };
            default:
                return { id, type };
        }
    }

    function getTransformLabel(type: TransformType) {
        if (type === 'brightness') return 'Brightness';
        if (type === 'contrast') return 'Contrast';
        if (type === 'saturate') return 'Saturation';
        if (type === 'hue') return 'Hue Shift';
        if (type === 'opacity') return 'Opacity Reduce';
        if (type === 'rotate') return 'Rotate';
        if (type === 'scale') return 'Scale';
        if (type === 'shift') return 'Shift';
        if (type === 'tile') return 'Tile';
        if (type === 'blur') return 'Blur';
        if (type === 'gaussianBlur') return 'Gaussian Blur';
        if (type === 'motionBlur') return 'Motion Blur';
        if (type === 'radialBlur') return 'Radial Blur';
        if (type === 'zoomBlur') return 'Zoom Blur';
        if (type === 'medianBlur') return 'Median Blur';
        if (type === 'surfaceBlur') return 'Surface Blur';
        if (type === 'fragmentBlur') return 'Fragment Blur';
        if (type === 'pixelate') return 'Pixelate';
        if (type === 'inkSketch') return 'Ink Sketch';
        if (type === 'oilPainting') return 'Oil Painting';
        if (type === 'pencilSketch') return 'Pencil Sketch';
        if (type === 'addNoise') return 'Add Noise';
        if (type === 'reduceNoise') return 'Reduce Noise';
        if (type === 'bulge') return 'Bulge';
        if (type === 'dents') return 'Dents';
        if (type === 'frostedGlass') return 'Frosted Glass';
        if (type === 'outline') return 'Outline';
        if (type === 'relief') return 'Relief';
        if (type === 'softenPortrait') return 'Soften Portrait';
        if (type === 'clouds') return 'Clouds';
        if (type === 'turbulence') return 'Turbulence';
        if (type === 'juliaFractal') return 'Julia Fractal';
        if (type === 'mandelbrotFractal') return 'Mandelbrot Fractal';
        if (type === 'vignette') return 'Vignette';
        if (type === 'crystallize') return 'Crystallize';
        if (type === 'quantize') return 'Quantize';
        if (type === 'temperatureTint') return 'Temperature / Tint';
        if (type === 'emboss') return 'Emboss';
        if (type === 'glow') return 'Glow';
        if (type === 'colorShift') return 'Color Shift';
        if (type === 'colorMultiply') return 'Color Multiply';
        if (type === 'removeAlpha') return 'Remove Alpha';
        if (type === 'alphaCutoff') return 'Alpha Cutoff';
        return type;
    }

    function findTransformTypeCategoryForType(type: TransformType) {
        return transformTypeCategories.find((category) =>
            category.items.some((item) => item.value === type),
        );
    }

    function toggleTransformTypeDropdown(event: MouseEvent) {
        event.stopPropagation();
        transformTypeDropdownOpen = !transformTypeDropdownOpen;
        if (transformTypeDropdownOpen) {
            const currentCategory = findTransformTypeCategoryForType(newTransformType);
            if (currentCategory) {
                openTransformTypeCategoryId = currentCategory.id;
            }
        }
    }

    function selectTransformTypeCategory(categoryId: string, event: MouseEvent) {
        event.stopPropagation();
        openTransformTypeCategoryId = categoryId;
    }

    function selectTransformTypeFromMenu(type: TransformType, event: MouseEvent) {
        event.stopPropagation();
        newTransformType = type;
        transformTypeDropdownOpen = false;
    }

    function handleTransformTypeDropdownWindowMouseDown(event: MouseEvent) {
        if (!transformTypeDropdownOpen || !transformTypeDropdownRoot) return;
        const target = event.target;
        if (!(target instanceof Node)) {
            transformTypeDropdownOpen = false;
            return;
        }
        if (!transformTypeDropdownRoot.contains(target)) {
            transformTypeDropdownOpen = false;
        }
    }

    function toFiniteNumber(value: number | string, fallback = 0) {
        const parsed = Number(value);
        if (!Number.isFinite(parsed)) return fallback;
        return parsed;
    }

    function clampNumber(value: number, min: number, max: number) {
        return Math.min(max, Math.max(min, value));
    }

    function clampByte(value: number) {
        return clampNumber(Math.round(value), 0, 255);
    }

    function resolveTransformCenter(width: number, height: number, centerXPercent: number, centerYPercent: number) {
        const xPercent = clampNumber(toFiniteNumber(centerXPercent, 50), 0, 100);
        const yPercent = clampNumber(toFiniteNumber(centerYPercent, 50), 0, 100);
        return {
            x: (width * xPercent) / 100,
            y: (height * yPercent) / 100,
        };
    }

    const addNoiseTableSize = 16384;
    let addNoiseLookup: Int32Array | null = null;

    function addNoiseNormalCurve(x: number, scale: number) {
        return scale * Math.exp(-(x * x) / 2);
    }

    function ensureAddNoiseLookup() {
        if (addNoiseLookup) return addNoiseLookup;

        let left = 5;
        let right = 10;
        let scale = 50;

        while ((right - left) > 0.0000001) {
            let sum = 0;
            scale = (left + right) * 0.5;
            for (let i = 0; i < addNoiseTableSize; i += 1) {
                sum += addNoiseNormalCurve((16.0 * (i - addNoiseTableSize / 2)) / addNoiseTableSize, scale);
                if (sum > 1000000) break;
            }
            if (sum > addNoiseTableSize) {
                right = scale;
            } else if (sum < addNoiseTableSize) {
                left = scale;
            } else {
                break;
            }
        }

        const lookup = new Int32Array(addNoiseTableSize);
        let sum = 0;
        let roundedSum = 0;
        for (let i = 0; i < addNoiseTableSize; i += 1) {
            sum += addNoiseNormalCurve((16.0 * (i - addNoiseTableSize / 2)) / addNoiseTableSize, scale);
            const lastRoundedSum = roundedSum;
            roundedSum = Math.trunc(sum);
            for (let j = lastRoundedSum; j < roundedSum && j < addNoiseTableSize; j += 1) {
                lookup[j] = Math.trunc(((i - addNoiseTableSize / 2) * 65536) / addNoiseTableSize);
            }
        }

        addNoiseLookup = lookup;
        return lookup;
    }

    function blendTwoLayers(
        lhsB: number,
        lhsG: number,
        lhsR: number,
        lhsA: number,
        rhsB: number,
        rhsG: number,
        rhsR: number,
        rhsA: number,
        blendFn: (lhs: number, rhs: number) => number,
    ) {
        const y = paintNetFastScaleByteByByte(lhsA, 255 - rhsA);
        const totalA = y + rhsA;
        if (totalA === 0) {
            return { b: 0, g: 0, r: 0, a: 0 };
        }

        const fB = blendFn(lhsB, rhsB);
        const fG = blendFn(lhsG, rhsG);
        const fR = blendFn(lhsR, rhsR);
        const x = paintNetFastScaleByteByByte(lhsA, rhsA);
        const z = rhsA - x;

        return {
            b: clampByte((((lhsB * y) + (rhsB * z) + (fB * x)) / totalA) | 0),
            g: clampByte((((lhsG * y) + (rhsG * z) + (fG * x)) / totalA) | 0),
            r: clampByte((((lhsR * y) + (rhsR * z) + (fR * x)) / totalA) | 0),
            a: clampByte(y + rhsA),
        };
    }

    function darkenBlend(lhs: number, rhs: number) {
        return Math.min(lhs, rhs);
    }

    function colorDodgeBlend(lhs: number, rhs: number) {
        if (rhs >= 255) return 255;
        if (rhs <= 0) return lhs;
        return Math.min(255, Math.trunc((lhs * 255) / (255 - rhs)));
    }

    function overlayBlend(lhs: number, rhs: number) {
        if (lhs < 128) {
            return paintNetFastScaleByteByByte(rhs, 2 * lhs);
        }
        return 255 - paintNetFastScaleByteByByte(255 - rhs, 2 * (255 - lhs));
    }

    function sampleBilinearPixelClamped(data: Uint8ClampedArray, width: number, height: number, x: number, y: number) {
        const cx = clampNumber(x, 0, width - 1);
        const cy = clampNumber(y, 0, height - 1);
        return sampleBilinearPixel(data, width, height, cx, cy);
    }

    function reflectCoord(value: number, max: number) {
        let v = value;
        let reflection = false;
        while (v < 0) {
            v += max;
            reflection = !reflection;
        }
        while (v > max) {
            v -= max;
            reflection = !reflection;
        }
        return reflection ? (max - v) : v;
    }

    function getGridAaOffsets(quality: number) {
        const q = Math.max(1, Math.trunc(quality));
        const offsets: Array<{ x: number; y: number }> = [];
        for (let y = 0; y < q; y += 1) {
            for (let x = 0; x < q; x += 1) {
                offsets.push({
                    x: ((x + 0.5) / q) - 0.5,
                    y: ((y + 0.5) / q) - 0.5,
                });
            }
        }
        return offsets;
    }

    const perlinPermutationTable = new Int32Array([
        151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7,
        225, 140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6,
        148, 247, 120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35,
        11, 32, 57, 177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171,
        168, 68, 175, 74, 165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231,
        83, 111, 229, 122, 60, 211, 133, 230, 220, 105, 92, 41, 55, 46, 245,
        40, 244, 102, 143, 54, 65, 25, 63, 161, 1, 216, 80, 73, 209, 76,
        132, 187, 208, 89, 18, 169, 200, 196, 135, 130, 116, 188, 159, 86,
        164, 100, 109, 198, 173, 186, 3, 64, 52, 217, 226, 250, 124, 123,
        5, 202, 38, 147, 118, 126, 255, 82, 85, 212, 207, 206, 59, 227, 47,
        16, 58, 17, 182, 189, 28, 42, 223, 183, 170, 213, 119, 248, 152, 2,
        44, 154, 163, 70, 221, 153, 101, 155, 167, 43, 172, 9, 129, 22, 39,
        253, 19, 98, 108, 110, 79, 113, 224, 232, 178, 185, 112, 104, 218,
        246, 97, 228, 251, 34, 242, 193, 238, 210, 144, 12, 191, 179, 162,
        241, 81, 51, 145, 235, 249, 14, 239, 107, 49, 192, 214, 31, 181,
        199, 106, 157, 184, 84, 204, 176, 115, 121, 50, 45, 127, 4, 150,
        254, 138, 236, 205, 93, 222, 114, 67, 29, 24, 72, 243, 141, 128,
        195, 78, 66, 215, 61, 156, 180,
    ]);
    const perlinPermuteLookup = (() => {
        const arr = new Int32Array(512);
        for (let i = 0; i < 256; i += 1) {
            arr[i] = perlinPermutationTable[i];
            arr[256 + i] = perlinPermutationTable[i];
        }
        return arr;
    })();
    const perlinRotation = (() => {
        const angle = (137.2 / 180.0) * Math.PI;
        return {
            r11: Math.cos(angle),
            r12: -Math.sin(angle),
            r21: Math.sin(angle),
            r22: Math.cos(angle),
        };
    })();

    function perlinFade(t: number) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    function perlinGrad(hash: number, x: number, y: number) {
        const h = hash & 15;
        const u = h < 8 ? x : y;
        const v = h < 4 ? y : ((h === 12 || h === 14) ? x : 0);
        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    }

    function perlinLerp(a: number, b: number, t: number) {
        return a + t * (b - a);
    }

    function perlinNoise2dSingle(x: number, y: number, seed: number) {
        const xf = Math.floor(x);
        const yf = Math.floor(y);
        const ix = (xf | 0) & 255;
        const iy = (yf | 0) & 255;
        const xx = x - xf;
        const yy = y - yf;
        const u = perlinFade(xx);
        const v = perlinFade(yy);
        const a = perlinPermuteLookup[(ix + seed) & 511] + iy;
        const aa = perlinPermuteLookup[a & 511];
        const ab = perlinPermuteLookup[(a + 1) & 511];
        const b = perlinPermuteLookup[(ix + 1 + seed) & 511] + iy;
        const ba = perlinPermuteLookup[b & 511];
        const bb = perlinPermuteLookup[(b + 1) & 511];

        const gradAA = perlinGrad(perlinPermuteLookup[aa & 511], xx, yy);
        const gradBA = perlinGrad(perlinPermuteLookup[ba & 511], xx - 1, yy);
        const edge1 = perlinLerp(gradAA, gradBA, u);
        const gradAB = perlinGrad(perlinPermuteLookup[ab & 511], xx, yy - 1);
        const gradBB = perlinGrad(perlinPermuteLookup[bb & 511], xx - 1, yy - 1);
        const edge2 = perlinLerp(gradAB, gradBB, u);
        return perlinLerp(edge1, edge2, v);
    }

    function perlinNoise2d(x: number, y: number, detail: number, roughness: number, seed: number) {
        let total = 0;
        let frequency = 1;
        let amplitude = 1;
        let partialOctaveFactor = detail;
        const octaves = Math.ceil(detail);
        let xx = x;
        let yy = y;

        for (let i = 0; i < octaves; i += 1) {
            const xr = (xx * perlinRotation.r11) + (yy * perlinRotation.r12);
            const yr = (xx * perlinRotation.r21) + (yy * perlinRotation.r22);
            let noise = perlinNoise2dSingle(xr * frequency, yr * frequency, seed & 0xff);
            noise *= amplitude;
            if (partialOctaveFactor < 1) {
                noise *= partialOctaveFactor;
            }
            total += noise;
            amplitude *= roughness;
            if (amplitude < 0.001) break;
            frequency += frequency;
            partialOctaveFactor -= 1;
            xx = xr + 499;
            yy = yr + 506;
        }
        return total;
    }

    function addTransformOperation() {
        transformOperations = [...transformOperations, createTransformOperation(newTransformType)];
        void refreshTransformPreview();
    }

    function removeTransformOperation(id: string) {
        transformOperations = transformOperations.filter((operation) => operation.id !== id);
        void refreshTransformPreview();
    }

    function moveTransformOperation(index: number, direction: -1 | 1) {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= transformOperations.length) return;
        const next = [...transformOperations];
        const [moved] = next.splice(index, 1);
        next.splice(targetIndex, 0, moved);
        transformOperations = next;
        void refreshTransformPreview();
    }

    function updateTransformOperationNumber(id: string, key: keyof TransformOperation, value: number | string, min: number, max: number) {
        const numeric = clampNumber(toFiniteNumber(value), min, max);
        transformOperations = transformOperations.map((operation) => {
            if (operation.id !== id) return operation;
            return { ...operation, [key]: numeric };
        });
        void refreshTransformPreview();
    }

    function updateTransformOperationBoolean(id: string, key: keyof TransformOperation, checked: boolean) {
        transformOperations = transformOperations.map((operation) => {
            if (operation.id !== id) return operation;
            return { ...operation, [key]: checked };
        });
        void refreshTransformPreview();
    }

    function updateTransformOperationString(id: string, key: keyof TransformOperation, value: string) {
        transformOperations = transformOperations.map((operation) => {
            if (operation.id !== id) return operation;
            return { ...operation, [key]: value };
        });
        void refreshTransformPreview();
    }

    function restoreTransformPresets() {
        const source = Array.isArray(app.imageTransformPresets) ? app.imageTransformPresets : [];
        const normalized = source
            .filter((entry: any) => entry && typeof entry === 'object' && Array.isArray(entry.operations))
            .map((entry: any) => ({
                id: String(entry.id ?? `preset-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
                name: String(entry.name ?? 'Unnamed Preset'),
                operations: entry.operations as Array<Omit<TransformOperation, 'id'>>,
                createdAt: Number.isFinite(Number(entry.createdAt)) ? Number(entry.createdAt) : Date.now(),
            }));
        transformPresets = normalized;
    }

    function persistTransformPresets(next: TransformPreset[]) {
        transformPresets = next;
        app.imageTransformPresets = next.map((preset) => ({
            id: preset.id,
            name: preset.name,
            operations: preset.operations.map((operation) => ({ ...operation })),
            createdAt: preset.createdAt,
        }));
    }

    function openTransformPresetMenu(mode: 'save' | 'load') {
        transformPresetMenuMode = mode;
        transformPresetMenuOpen = true;
        transformPresetMenuError = '';
        if (mode === 'save' && !transformPresetDraftName.trim()) {
            transformPresetDraftName = `Preset ${transformPresets.length + 1}`;
        }
    }

    function closeTransformPresetMenu() {
        transformPresetMenuOpen = false;
        transformPresetMenuError = '';
    }

    function saveCurrentTransformPreset() {
        transformPresetMenuError = '';
        if (transformOperations.length === 0) {
            transformPresetMenuError = 'No transforms to save.';
            return;
        }
        const name = transformPresetDraftName.trim();
        if (!name) {
            transformPresetMenuError = 'Please enter a preset name.';
            return;
        }
        const operations = transformOperations.map((operation) => {
            const { id: _id, ...rest } = operation;
            return { ...rest };
        });
        const preset: TransformPreset = {
            id: `preset-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name,
            operations,
            createdAt: Date.now(),
        };
        persistTransformPresets([preset, ...transformPresets]);
        transformPresetDraftName = '';
        transformPresetMenuOpen = false;
    }

    function loadTransformPreset(preset: TransformPreset) {
        const loaded = preset.operations.map((operation) => ({
            ...operation,
            id: `transform-${Date.now()}-${transformOperationSequence++}`,
        })) as TransformOperation[];
        transformOperations = [...transformOperations, ...loaded];
        transformPresetMenuOpen = false;
        void refreshTransformPreview();
    }

    function deleteTransformPreset(id: string, event?: Event) {
        event?.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this saved transformation preset?')) return;
        const next = transformPresets.filter((preset) => preset.id !== id);
        persistTransformPresets(next);
    }

    function createCanvas(width: number, height: number) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        return canvas;
    }

    function getCanvas2d(canvas: HTMLCanvasElement) {
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Unable to initialize 2D canvas context.');
        return ctx;
    }

    function rgbToHsl(red: number, green: number, blue: number) {
        const r = red / 255;
        const g = green / 255;
        const b = blue / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;

        let h = 0;
        let s = 0;
        const l = (max + min) / 2;

        if (delta !== 0) {
            s = delta / (1 - Math.abs((2 * l) - 1));
            switch (max) {
                case r:
                    h = 60 * (((g - b) / delta) % 6);
                    break;
                case g:
                    h = 60 * (((b - r) / delta) + 2);
                    break;
                case b:
                    h = 60 * (((r - g) / delta) + 4);
                    break;
            }
            if (h < 0) h += 360;
        }

        return { h, s, l };
    }

    function hslToRgb(hue: number, saturation: number, lightness: number) {
        const c = (1 - Math.abs((2 * lightness) - 1)) * saturation;
        const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
        const m = lightness - (c / 2);
        let rPrime = 0;
        let gPrime = 0;
        let bPrime = 0;

        if (hue >= 0 && hue < 60) {
            rPrime = c;
            gPrime = x;
        } else if (hue < 120) {
            rPrime = x;
            gPrime = c;
        } else if (hue < 180) {
            gPrime = c;
            bPrime = x;
        } else if (hue < 240) {
            gPrime = x;
            bPrime = c;
        } else if (hue < 300) {
            rPrime = x;
            bPrime = c;
        } else {
            rPrime = c;
            bPrime = x;
        }

        return {
            r: clampByte((rPrime + m) * 255),
            g: clampByte((gPrime + m) * 255),
            b: clampByte((bPrime + m) * 255)
        };
    }

    function getCircularKernelOffsets(radius: number) {
        const offsets: Array<{ x: number; y: number }> = [];
        if (radius <= 0) {
            offsets.push({ x: 0, y: 0 });
            return offsets;
        }
        const cutoff = (((radius * 2 + 1) * (radius * 2 + 1) + 2) / 4) | 0;
        for (let y = -radius; y <= radius; y += 1) {
            for (let x = -radius; x <= radius; x += 1) {
                if ((x * x + y * y) <= cutoff) {
                    offsets.push({ x, y });
                }
            }
        }
        return offsets;
    }

    function sampleNearestPixel(data: Uint8ClampedArray, width: number, height: number, x: number, y: number) {
        if (x < 0 || y < 0 || x >= width || y >= height) {
            return { b: 0, g: 0, r: 0, a: 0 };
        }
        const idx = ((y * width + x) * 4) | 0;
        return {
            b: data[idx],
            g: data[idx + 1],
            r: data[idx + 2],
            a: data[idx + 3],
        };
    }

    function sampleBilinearPixel(data: Uint8ClampedArray, width: number, height: number, x: number, y: number) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 || x >= width || y >= height) {
            return { b: 0, g: 0, r: 0, a: 0 };
        }

        const x0 = Math.floor(x);
        const y0 = Math.floor(y);
        const x1 = Math.min(width - 1, x0 + 1);
        const y1 = Math.min(height - 1, y0 + 1);
        const fx = x - x0;
        const fy = y - y0;
        const w00 = (1 - fx) * (1 - fy);
        const w10 = fx * (1 - fy);
        const w01 = (1 - fx) * fy;
        const w11 = fx * fy;

        const idx00 = ((y0 * width + x0) * 4) | 0;
        const idx10 = ((y0 * width + x1) * 4) | 0;
        const idx01 = ((y1 * width + x0) * 4) | 0;
        const idx11 = ((y1 * width + x1) * 4) | 0;

        return {
            b: clampByte(
                data[idx00] * w00 +
                data[idx10] * w10 +
                data[idx01] * w01 +
                data[idx11] * w11,
            ),
            g: clampByte(
                data[idx00 + 1] * w00 +
                data[idx10 + 1] * w10 +
                data[idx01 + 1] * w01 +
                data[idx11 + 1] * w11,
            ),
            r: clampByte(
                data[idx00 + 2] * w00 +
                data[idx10 + 2] * w10 +
                data[idx01 + 2] * w01 +
                data[idx11 + 2] * w11,
            ),
            a: clampByte(
                data[idx00 + 3] * w00 +
                data[idx10 + 3] * w10 +
                data[idx01 + 3] * w01 +
                data[idx11 + 3] * w11,
            ),
        };
    }

    function blendAlphaWeightedSamples(samples: Array<{ b: number; g: number; r: number; a: number }>) {
        const count = samples.length;
        if (count <= 0) return { b: 0, g: 0, r: 0, a: 0 };
        let aSum = 0;
        for (let i = 0; i < count; i += 1) {
            aSum += samples[i].a;
        }
        const outA = clampByte(aSum / count);
        if (aSum <= 0) return { b: 0, g: 0, r: 0, a: outA };

        let bSum = 0;
        let gSum = 0;
        let rSum = 0;
        for (let i = 0; i < count; i += 1) {
            const s = samples[i];
            bSum += s.a * s.b;
            gSum += s.a * s.g;
            rSum += s.a * s.r;
        }
        return {
            b: clampByte(bSum / aSum),
            g: clampByte(gSum / aSum),
            r: clampByte(rSum / aSum),
            a: outA,
        };
    }

    function applyPixelTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const ctx = getCanvas2d(canvas);
        const width = canvas.width;
        const height = canvas.height;
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const pixelCount = width * height;

        if (operation.type === 'brightness') {
            const factor = toFiniteNumber(operation.brightness ?? 100, 100) / 100;
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                data[base] = clampByte(data[base] * factor);
                data[base + 1] = clampByte(data[base + 1] * factor);
                data[base + 2] = clampByte(data[base + 2] * factor);
            }
        } else if (operation.type === 'contrast') {
            const contrastPercent = toFiniteNumber(operation.contrast ?? 100, 100);
            const contrastDelta = contrastPercent - 100;
            const factor = (259 * (contrastDelta + 255)) / (255 * (259 - contrastDelta));
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                data[base] = clampByte((factor * (data[base] - 128)) + 128);
                data[base + 1] = clampByte((factor * (data[base + 1] - 128)) + 128);
                data[base + 2] = clampByte((factor * (data[base + 2] - 128)) + 128);
            }
        } else if (operation.type === 'saturate') {
            const factor = toFiniteNumber(operation.saturate ?? 100, 100) / 100;
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                const red = data[base];
                const green = data[base + 1];
                const blue = data[base + 2];
                const gray = (0.2126 * red) + (0.7152 * green) + (0.0722 * blue);
                data[base] = clampByte(gray + ((red - gray) * factor));
                data[base + 1] = clampByte(gray + ((green - gray) * factor));
                data[base + 2] = clampByte(gray + ((blue - gray) * factor));
            }
        } else if (operation.type === 'hue') {
            const shift = toFiniteNumber(operation.hue ?? 0, 0);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                const { h, s, l } = rgbToHsl(data[base], data[base + 1], data[base + 2]);
                const nextHue = ((h + shift) % 360 + 360) % 360;
                const rgb = hslToRgb(nextHue, s, l);
                data[base] = rgb.r;
                data[base + 1] = rgb.g;
                data[base + 2] = rgb.b;
            }
        } else if (operation.type === 'opacity') {
            const amount = clampNumber(toFiniteNumber(operation.opacityAmount ?? 0, 0), 0, 256);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                data[base + 3] = clampByte(data[base + 3] - amount);
            }
        } else if (operation.type === 'colorShift') {
            const shiftR = toFiniteNumber(operation.shiftR ?? 0, 0);
            const shiftG = toFiniteNumber(operation.shiftG ?? 0, 0);
            const shiftB = toFiniteNumber(operation.shiftB ?? 0, 0);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                data[base] = clampByte(data[base] + shiftR);
                data[base + 1] = clampByte(data[base + 1] + shiftG);
                data[base + 2] = clampByte(data[base + 2] + shiftB);
            }
        } else if (operation.type === 'colorMultiply') {
            const multiplyR = clampNumber(toFiniteNumber(operation.multiplyR ?? 1, 1), 0, 20);
            const multiplyG = clampNumber(toFiniteNumber(operation.multiplyG ?? 1, 1), 0, 20);
            const multiplyB = clampNumber(toFiniteNumber(operation.multiplyB ?? 1, 1), 0, 20);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                data[base] = clampByte(data[base] * multiplyR);
                data[base + 1] = clampByte(data[base + 1] * multiplyG);
                data[base + 2] = clampByte(data[base + 2] * multiplyB);
            }
        } else if (operation.type === 'temperatureTint') {
            const temperature = clampNumber(toFiniteNumber(operation.temperatureValue ?? 0, 0), -100, 100) / 100;
            const tint = clampNumber(toFiniteNumber(operation.tintValue ?? 0, 0), -100, 100) / 100;
            const tempShift = 64 * temperature;
            const tintShift = 64 * tint;
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                const red = data[base] + tempShift - (0.5 * tintShift);
                const green = data[base + 1] + tintShift;
                const blue = data[base + 2] - tempShift - (0.5 * tintShift);
                data[base] = clampByte(red);
                data[base + 1] = clampByte(green);
                data[base + 2] = clampByte(blue);
            }
        } else if (operation.type === 'removeAlpha') {
            const minAlpha = clampNumber(toFiniteNumber(operation.removeAlphaMin ?? 1, 1), 0, 255);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                if (data[base + 3] >= minAlpha) {
                    data[base + 3] = 255;
                }
            }
        } else if (operation.type === 'alphaCutoff') {
            const cutoff = clampNumber(toFiniteNumber(operation.alphaCutoff ?? 1, 1), 0, 255);
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                if (data[base + 3] < cutoff) {
                    data[base] = 0;
                    data[base + 1] = 0;
                    data[base + 2] = 0;
                    data[base + 3] = 0;
                }
            }
        } else {
            return canvas;
        }

        ctx.putImageData(imageData, 0, 0);
        return canvas;
    }

    type QuantizeColor = { r: number; g: number; b: number; count: number };

    function buildQuantizeHistogram(data: Uint8ClampedArray, alphaThreshold: number, shift: number) {
        const bins = new Map<number, { sumR: number; sumG: number; sumB: number; count: number }>();
        const pixelCount = (data.length / 4) | 0;
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const alpha = data[base + 3];
            if (alpha < alphaThreshold) continue;
            const red = data[base];
            const green = data[base + 1];
            const blue = data[base + 2];
            const key = (((red >> shift) & 0xff) << 16) | (((green >> shift) & 0xff) << 8) | ((blue >> shift) & 0xff);
            const bucket = bins.get(key);
            if (bucket) {
                bucket.sumR += red;
                bucket.sumG += green;
                bucket.sumB += blue;
                bucket.count += 1;
            } else {
                bins.set(key, { sumR: red, sumG: green, sumB: blue, count: 1 });
            }
        }
        const colors: QuantizeColor[] = [];
        bins.forEach((value) => {
            colors.push({
                r: clampByte(value.sumR / value.count),
                g: clampByte(value.sumG / value.count),
                b: clampByte(value.sumB / value.count),
                count: value.count,
            });
        });
        return colors;
    }

    function createOctreeLikePalette(data: Uint8ClampedArray, colors: number, alphaThreshold: number) {
        const levels = clampNumber(Math.round(Math.log2(Math.cbrt(colors))), 1, 8);
        const shift = 8 - levels;
        const bins = buildQuantizeHistogram(data, alphaThreshold, shift);
        bins.sort((a, b) => b.count - a.count);
        const selected = bins.slice(0, Math.max(1, colors)).map((entry) => ({ r: entry.r, g: entry.g, b: entry.b }));
        if (selected.length === 0) {
            return [{ r: 0, g: 0, b: 0 }];
        }
        return selected;
    }

    type MedianCutBucket = { colors: QuantizeColor[] };

    function createMedianCutPalette(data: Uint8ClampedArray, targetColors: number, alphaThreshold: number) {
        const bins = buildQuantizeHistogram(data, alphaThreshold, 3);
        if (bins.length === 0) return [{ r: 0, g: 0, b: 0 }];

        const buckets: MedianCutBucket[] = [{ colors: bins }];
        const maxColors = Math.max(1, targetColors);

        while (buckets.length < maxColors) {
            let bestIndex = -1;
            let bestRangeScore = -1;
            for (let i = 0; i < buckets.length; i += 1) {
                const bucket = buckets[i];
                if (bucket.colors.length < 2) continue;
                let minR = 255; let minG = 255; let minB = 255;
                let maxR = 0; let maxG = 0; let maxB = 0;
                let count = 0;
                for (let j = 0; j < bucket.colors.length; j += 1) {
                    const color = bucket.colors[j];
                    if (color.r < minR) minR = color.r;
                    if (color.g < minG) minG = color.g;
                    if (color.b < minB) minB = color.b;
                    if (color.r > maxR) maxR = color.r;
                    if (color.g > maxG) maxG = color.g;
                    if (color.b > maxB) maxB = color.b;
                    count += color.count;
                }
                const channelRange = Math.max(maxR - minR, maxG - minG, maxB - minB);
                const score = channelRange * Math.sqrt(Math.max(1, count));
                if (score > bestRangeScore) {
                    bestRangeScore = score;
                    bestIndex = i;
                }
            }

            if (bestIndex < 0) break;
            const bucket = buckets[bestIndex];
            let minR = 255; let minG = 255; let minB = 255;
            let maxR = 0; let maxG = 0; let maxB = 0;
            for (let j = 0; j < bucket.colors.length; j += 1) {
                const color = bucket.colors[j];
                if (color.r < minR) minR = color.r;
                if (color.g < minG) minG = color.g;
                if (color.b < minB) minB = color.b;
                if (color.r > maxR) maxR = color.r;
                if (color.g > maxG) maxG = color.g;
                if (color.b > maxB) maxB = color.b;
            }

            let splitChannel: 'r' | 'g' | 'b' = 'r';
            let channelRange = maxR - minR;
            if ((maxG - minG) > channelRange) {
                splitChannel = 'g';
                channelRange = maxG - minG;
            }
            if ((maxB - minB) > channelRange) {
                splitChannel = 'b';
            }

            const sorted = [...bucket.colors].sort((a, b) => a[splitChannel] - b[splitChannel]);
            const totalCount = sorted.reduce((sum, color) => sum + color.count, 0);
            let running = 0;
            let splitIndex = 0;
            for (let j = 0; j < sorted.length; j += 1) {
                running += sorted[j].count;
                if (running >= totalCount / 2) {
                    splitIndex = j;
                    break;
                }
            }

            if (splitIndex <= 0 || splitIndex >= sorted.length - 1) break;
            const left = sorted.slice(0, splitIndex + 1);
            const right = sorted.slice(splitIndex + 1);
            if (left.length === 0 || right.length === 0) break;
            buckets.splice(bestIndex, 1, { colors: left }, { colors: right });
        }

        return buckets.map((bucket) => {
            let sumR = 0;
            let sumG = 0;
            let sumB = 0;
            let count = 0;
            for (let i = 0; i < bucket.colors.length; i += 1) {
                const color = bucket.colors[i];
                sumR += color.r * color.count;
                sumG += color.g * color.count;
                sumB += color.b * color.count;
                count += color.count;
            }
            if (count <= 0) return { r: 0, g: 0, b: 0 };
            return {
                r: clampByte(sumR / count),
                g: clampByte(sumG / count),
                b: clampByte(sumB / count),
            };
        });
    }

    function findNearestPaletteColorIndex(palette: Array<{ r: number; g: number; b: number }>, red: number, green: number, blue: number) {
        let nearestIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;
        for (let i = 0; i < palette.length; i += 1) {
            const color = palette[i];
            const dr = red - color.r;
            const dg = green - color.g;
            const db = blue - color.b;
            const distance = (dr * dr) + (dg * dg) + (db * db);
            if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = i;
            }
        }
        return nearestIndex;
    }

    function applyQuantizeTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const colorCount = clampNumber(Math.trunc(toFiniteNumber(operation.quantizeColors ?? 256, 256)), 2, 256);
        const ditheringLevel = clampNumber(Math.trunc(toFiniteNumber(operation.quantizeDithering ?? 7, 7)), 0, 8);
        const alphaThreshold = clampNumber(Math.trunc(toFiniteNumber(operation.quantizeTransparencyThreshold ?? 128, 128)), 0, 255);
        const algorithm = clampNumber(Math.trunc(toFiniteNumber(operation.quantizeAlgorithm ?? 0, 0)), 0, quantizeAlgorithms.length - 1);
        const srcCtx = getCanvas2d(canvas);
        const srcImageData = srcCtx.getImageData(0, 0, width, height);
        const srcData = srcImageData.data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const palette = algorithm === 0
            ? createOctreeLikePalette(srcData, colorCount, alphaThreshold)
            : createMedianCutPalette(srcData, colorCount, alphaThreshold);
        const pixelCount = width * height;

        if (ditheringLevel <= 0) {
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                const alpha = srcData[base + 3];
                if (alpha < alphaThreshold) {
                    outputData[base] = 0;
                    outputData[base + 1] = 0;
                    outputData[base + 2] = 0;
                    outputData[base + 3] = 0;
                    continue;
                }
                const index = findNearestPaletteColorIndex(palette, srcData[base], srcData[base + 1], srcData[base + 2]);
                outputData[base] = palette[index].r;
                outputData[base + 1] = palette[index].g;
                outputData[base + 2] = palette[index].b;
                outputData[base + 3] = alpha;
            }
        } else {
            const factor = ditheringLevel / 8;
            const errorRed = new Float32Array(pixelCount);
            const errorGreen = new Float32Array(pixelCount);
            const errorBlue = new Float32Array(pixelCount);
            for (let y = 0; y < height; y += 1) {
                for (let x = 0; x < width; x += 1) {
                    const idx = y * width + x;
                    const base = idx * 4;
                    const alpha = srcData[base + 3];
                    if (alpha < alphaThreshold) {
                        outputData[base] = 0;
                        outputData[base + 1] = 0;
                        outputData[base + 2] = 0;
                        outputData[base + 3] = 0;
                        continue;
                    }

                    const red = clampByte(srcData[base] + errorRed[idx]);
                    const green = clampByte(srcData[base + 1] + errorGreen[idx]);
                    const blue = clampByte(srcData[base + 2] + errorBlue[idx]);
                    const paletteIndex = findNearestPaletteColorIndex(palette, red, green, blue);
                    const outRed = palette[paletteIndex].r;
                    const outGreen = palette[paletteIndex].g;
                    const outBlue = palette[paletteIndex].b;

                    outputData[base] = outRed;
                    outputData[base + 1] = outGreen;
                    outputData[base + 2] = outBlue;
                    outputData[base + 3] = alpha;

                    const errR = (red - outRed) * factor;
                    const errG = (green - outGreen) * factor;
                    const errB = (blue - outBlue) * factor;
                    const distribute = (dx: number, dy: number, weight: number) => {
                        const nx = x + dx;
                        const ny = y + dy;
                        if (nx < 0 || ny < 0 || nx >= width || ny >= height) return;
                        const nIdx = ny * width + nx;
                        const nBase = nIdx * 4;
                        if (srcData[nBase + 3] < alphaThreshold) return;
                        errorRed[nIdx] += errR * weight;
                        errorGreen[nIdx] += errG * weight;
                        errorBlue[nIdx] += errB * weight;
                    };

                    distribute(1, 0, 7 / 16);
                    distribute(-1, 1, 3 / 16);
                    distribute(0, 1, 5 / 16);
                    distribute(1, 1, 1 / 16);
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const blurRadius = Math.max(0, toFiniteNumber(operation.blur ?? 0, 0));
        if (blurRadius <= 0) return canvas;
        const output = createCanvas(canvas.width, canvas.height);
        const ctx = getCanvas2d(output);
        ctx.filter = `blur(${blurRadius}px)`;
        ctx.drawImage(canvas, 0, 0);
        ctx.filter = 'none';
        return output;
    }

    function applyRotateTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const angle = clampNumber(toFiniteNumber(operation.rotateAngle ?? 0, 0), -360, 360);
        if (Math.abs(angle) < 0.0001) return canvas;

        const width = canvas.width;
        const height = canvas.height;
        const center = resolveTransformCenter(
            width,
            height,
            operation.rotateCenterXPercent ?? 50,
            operation.rotateCenterYPercent ?? 50,
        );

        const output = createCanvas(width, height);
        const ctx = getCanvas2d(output);
        ctx.translate(center.x, center.y);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.translate(-center.x, -center.y);
        ctx.drawImage(canvas, 0, 0, width, height);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return output;
    }

    function applyScaleTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const amount = clampNumber(toFiniteNumber(operation.scaleAmount ?? 100, 100), 0, 400);
        const factor = amount / 100;
        if (Math.abs(factor - 1) < 0.0001) return canvas;

        const width = canvas.width;
        const height = canvas.height;
        const center = resolveTransformCenter(
            width,
            height,
            operation.scaleCenterXPercent ?? 50,
            operation.scaleCenterYPercent ?? 50,
        );

        const output = createCanvas(width, height);
        const ctx = getCanvas2d(output);
        ctx.translate(center.x, center.y);
        ctx.scale(factor, factor);
        ctx.translate(-center.x, -center.y);
        ctx.drawImage(canvas, 0, 0, width, height);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return output;
    }

    function applyShiftTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const shiftX = clampNumber(toFiniteNumber(operation.shiftX ?? 0, 0), -4096, 4096);
        const shiftY = clampNumber(toFiniteNumber(operation.shiftY ?? 0, 0), -4096, 4096);
        if (Math.abs(shiftX) < 0.0001 && Math.abs(shiftY) < 0.0001) return canvas;

        const width = canvas.width;
        const height = canvas.height;
        const center = resolveTransformCenter(width, height, 50, 50);

        const output = createCanvas(width, height);
        const ctx = getCanvas2d(output);
        ctx.translate(center.x + shiftX, center.y + shiftY);
        ctx.translate(-center.x, -center.y);
        ctx.drawImage(canvas, 0, 0, width, height);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return output;
    }

    function wrapCoordinate(value: number, size: number) {
        const wrapped = value % size;
        return wrapped < 0 ? wrapped + size : wrapped;
    }

    function buildWrapShiftedPixels(sourceData: Uint8ClampedArray, size: number, shiftX: number, shiftY: number) {
        const output = new Uint8ClampedArray(sourceData.length);
        for (let y = 0; y < size; y += 1) {
            const sourceY = wrapCoordinate(y + shiftY, size);
            for (let x = 0; x < size; x += 1) {
                const sourceX = wrapCoordinate(x + shiftX, size);
                const srcBase = ((sourceY * size + sourceX) * 4) | 0;
                const dstBase = ((y * size + x) * 4) | 0;
                output[dstBase] = sourceData[srcBase];
                output[dstBase + 1] = sourceData[srcBase + 1];
                output[dstBase + 2] = sourceData[srcBase + 2];
                output[dstBase + 3] = sourceData[srcBase + 3];
            }
        }
        return output;
    }

    function computeWrappedRectAverage(data: Uint8ClampedArray, size: number, startX: number, startY: number, rectWidth: number, rectHeight: number) {
        const width = Math.max(1, Math.trunc(rectWidth));
        const height = Math.max(1, Math.trunc(rectHeight));
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let sumA = 0;
        let sampleCount = 0;
        for (let y = 0; y < height; y += 1) {
            const wrappedY = wrapCoordinate(startY + y, size);
            for (let x = 0; x < width; x += 1) {
                const wrappedX = wrapCoordinate(startX + x, size);
                const idx = ((wrappedY * size + wrappedX) * 4) | 0;
                sumR += data[idx];
                sumG += data[idx + 1];
                sumB += data[idx + 2];
                sumA += data[idx + 3];
                sampleCount += 1;
            }
        }
        const divisor = Math.max(sampleCount, 1);
        return {
            r: sumR / divisor,
            g: sumG / divisor,
            b: sumB / divisor,
            a: sumA / divisor,
        };
    }

    function seamBandWeight(distanceFromCenter: number, seamHalf: number, feather: number) {
        if (distanceFromCenter > seamHalf) return 0;
        if (feather <= 0) return 1;
        const innerBand = Math.max(0, seamHalf - feather);
        if (distanceFromCenter <= innerBand) return 1;
        return 1 - ((distanceFromCenter - innerBand) / Math.max(feather, 0.000001));
    }

    function applyTileTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const sourceWidth = canvas.width;
        const sourceHeight = canvas.height;
        const tileSize = Math.max(1, Math.min(sourceWidth, sourceHeight) | 0);
        if (tileSize <= 1) return canvas;

        const cropX = Math.max(0, ((sourceWidth - tileSize) / 2) | 0);
        const cropY = Math.max(0, ((sourceHeight - tileSize) / 2) | 0);

        const squareCanvas = createCanvas(tileSize, tileSize);
        const squareCtx = getCanvas2d(squareCanvas);
        squareCtx.clearRect(0, 0, tileSize, tileSize);
        squareCtx.drawImage(canvas, cropX, cropY, tileSize, tileSize, 0, 0, tileSize, tileSize);

        const squarePixels = squareCtx.getImageData(0, 0, tileSize, tileSize).data;
        const halfShift = Math.floor(tileSize / 2);
        const shiftedPixels = buildWrapShiftedPixels(squarePixels, tileSize, halfShift, halfShift);

        const seamWidthRaw = clampNumber(Math.trunc(toFiniteNumber(operation.tileSeamWidth ?? 64, 64)), 1, 1024);
        const maxSeamHalf = Math.max(1, Math.floor(tileSize / 2) - 1);
        const seamHalf = Math.max(1, Math.min(maxSeamHalf, Math.floor(seamWidthRaw / 2)));
        const feather = Math.max(0, Math.min(seamHalf, Math.trunc(clampNumber(toFiniteNumber(operation.tileFeather ?? 20, 20), 0, 512))));
        const edgeMatchFactor = clampNumber(toFiniteNumber(operation.tileEdgeMatch ?? 55, 55), 0, 100) / 100;
        const detailPreserveFactor = clampNumber(toFiniteNumber(operation.tileDetailPreserve ?? 35, 35), 0, 100) / 100;

        const center = tileSize / 2;
        const seamStart = center - seamHalf;
        const sampleSpan = Math.max(2, Math.min(32, seamHalf));

        const leftAverage = computeWrappedRectAverage(
            shiftedPixels,
            tileSize,
            Math.floor(seamStart) - sampleSpan,
            0,
            sampleSpan,
            tileSize,
        );
        const rightAverage = computeWrappedRectAverage(
            shiftedPixels,
            tileSize,
            Math.ceil(center + seamHalf),
            0,
            sampleSpan,
            tileSize,
        );
        const topAverage = computeWrappedRectAverage(
            shiftedPixels,
            tileSize,
            0,
            Math.floor(seamStart) - sampleSpan,
            tileSize,
            sampleSpan,
        );
        const bottomAverage = computeWrappedRectAverage(
            shiftedPixels,
            tileSize,
            0,
            Math.ceil(center + seamHalf),
            tileSize,
            sampleSpan,
        );

        const verticalDeltaR = (leftAverage.r - rightAverage.r) * edgeMatchFactor;
        const verticalDeltaG = (leftAverage.g - rightAverage.g) * edgeMatchFactor;
        const verticalDeltaB = (leftAverage.b - rightAverage.b) * edgeMatchFactor;
        const horizontalDeltaR = (topAverage.r - bottomAverage.r) * edgeMatchFactor;
        const horizontalDeltaG = (topAverage.g - bottomAverage.g) * edgeMatchFactor;
        const horizontalDeltaB = (topAverage.b - bottomAverage.b) * edgeMatchFactor;

        const verticalPass = new Uint8ClampedArray(shiftedPixels);
        for (let y = 0; y < tileSize; y += 1) {
            const wrappedY = wrapCoordinate(y, tileSize);
            for (let x = 0; x < tileSize; x += 1) {
                const distance = Math.abs((x + 0.5) - center);
                const blendWeight = seamBandWeight(distance, seamHalf, feather);
                if (blendWeight <= 0) continue;

                const t = clampNumber(((x + 0.5) - seamStart) / Math.max(seamHalf * 2, 1), 0, 1);
                const leftX = wrapCoordinate(x - seamHalf, tileSize);
                const rightX = wrapCoordinate(x + seamHalf, tileSize);
                const base = ((wrappedY * tileSize + x) * 4) | 0;
                const leftBase = ((wrappedY * tileSize + leftX) * 4) | 0;
                const rightBase = ((wrappedY * tileSize + rightX) * 4) | 0;

                const targetR = shiftedPixels[leftBase] + (((shiftedPixels[rightBase] + verticalDeltaR) - shiftedPixels[leftBase]) * t);
                const targetG = shiftedPixels[leftBase + 1] + (((shiftedPixels[rightBase + 1] + verticalDeltaG) - shiftedPixels[leftBase + 1]) * t);
                const targetB = shiftedPixels[leftBase + 2] + (((shiftedPixels[rightBase + 2] + verticalDeltaB) - shiftedPixels[leftBase + 2]) * t);

                verticalPass[base] = clampByte(Math.round(shiftedPixels[base] + ((targetR - shiftedPixels[base]) * blendWeight)));
                verticalPass[base + 1] = clampByte(Math.round(shiftedPixels[base + 1] + ((targetG - shiftedPixels[base + 1]) * blendWeight)));
                verticalPass[base + 2] = clampByte(Math.round(shiftedPixels[base + 2] + ((targetB - shiftedPixels[base + 2]) * blendWeight)));
            }
        }

        const healedPixels = new Uint8ClampedArray(verticalPass);
        for (let y = 0; y < tileSize; y += 1) {
            const distance = Math.abs((y + 0.5) - center);
            const blendWeight = seamBandWeight(distance, seamHalf, feather);
            if (blendWeight <= 0) continue;

            const t = clampNumber(((y + 0.5) - seamStart) / Math.max(seamHalf * 2, 1), 0, 1);
            const topY = wrapCoordinate(y - seamHalf, tileSize);
            const bottomY = wrapCoordinate(y + seamHalf, tileSize);
            for (let x = 0; x < tileSize; x += 1) {
                const base = ((y * tileSize + x) * 4) | 0;
                const topBase = ((topY * tileSize + x) * 4) | 0;
                const bottomBase = ((bottomY * tileSize + x) * 4) | 0;

                const targetR = verticalPass[topBase] + (((verticalPass[bottomBase] + horizontalDeltaR) - verticalPass[topBase]) * t);
                const targetG = verticalPass[topBase + 1] + (((verticalPass[bottomBase + 1] + horizontalDeltaG) - verticalPass[topBase + 1]) * t);
                const targetB = verticalPass[topBase + 2] + (((verticalPass[bottomBase + 2] + horizontalDeltaB) - verticalPass[topBase + 2]) * t);

                healedPixels[base] = clampByte(Math.round(verticalPass[base] + ((targetR - verticalPass[base]) * blendWeight)));
                healedPixels[base + 1] = clampByte(Math.round(verticalPass[base + 1] + ((targetG - verticalPass[base + 1]) * blendWeight)));
                healedPixels[base + 2] = clampByte(Math.round(verticalPass[base + 2] + ((targetB - verticalPass[base + 2]) * blendWeight)));
            }
        }

        if (detailPreserveFactor > 0) {
            const detailBlurRadius = clampNumber(Math.round(seamHalf * 0.35), 1, 24);
            const shiftedBlurred = applyPaintNetGaussianBlurPixels(shiftedPixels, tileSize, tileSize, detailBlurRadius);
            for (let y = 0; y < tileSize; y += 1) {
                const verticalWeight = seamBandWeight(Math.abs((y + 0.5) - center), seamHalf, feather);
                for (let x = 0; x < tileSize; x += 1) {
                    const horizontalWeight = seamBandWeight(Math.abs((x + 0.5) - center), seamHalf, feather);
                    const seamWeight = Math.max(verticalWeight, horizontalWeight) * detailPreserveFactor;
                    if (seamWeight <= 0) continue;
                    const idx = ((y * tileSize + x) * 4) | 0;
                    const detailR = shiftedPixels[idx] - shiftedBlurred[idx];
                    const detailG = shiftedPixels[idx + 1] - shiftedBlurred[idx + 1];
                    const detailB = shiftedPixels[idx + 2] - shiftedBlurred[idx + 2];
                    healedPixels[idx] = clampByte(Math.round(healedPixels[idx] + (detailR * seamWeight)));
                    healedPixels[idx + 1] = clampByte(Math.round(healedPixels[idx + 1] + (detailG * seamWeight)));
                    healedPixels[idx + 2] = clampByte(Math.round(healedPixels[idx + 2] + (detailB * seamWeight)));
                }
            }
        }

        const restoredPixels = buildWrapShiftedPixels(healedPixels, tileSize, -halfShift, -halfShift);
        const seamlessTileCanvas = createCanvas(tileSize, tileSize);
        const seamlessTileCtx = getCanvas2d(seamlessTileCanvas);
        seamlessTileCtx.putImageData(new ImageData(restoredPixels, tileSize, tileSize), 0, 0);

        const requestedTileCount = clampNumber(Math.trunc(toFiniteNumber(operation.tileCount ?? 1, 1)), 1, 8);
        const maxTileCountBySize = Math.max(1, Math.floor(8192 / tileSize));
        const tileCount = Math.max(1, Math.min(requestedTileCount, maxTileCountBySize));
        if (tileCount <= 1) return seamlessTileCanvas;

        const tiledSize = tileSize * tileCount;
        const tiledCanvas = createCanvas(tiledSize, tiledSize);
        const tiledCtx = getCanvas2d(tiledCanvas);
        for (let row = 0; row < tileCount; row += 1) {
            for (let col = 0; col < tileCount; col += 1) {
                tiledCtx.drawImage(seamlessTileCanvas, col * tileSize, row * tileSize, tileSize, tileSize);
            }
        }
        return tiledCanvas;
    }

    function applyGaussianBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const radius = clampNumber(Math.trunc(toFiniteNumber(operation.gaussianRadius ?? 2, 2)), 0, 200);
        if (radius <= 0) return canvas;
        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcImageData = srcCtx.getImageData(0, 0, width, height);
        const blurredData = applyPaintNetGaussianBlurPixels(srcImageData.data, width, height, radius);
        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(blurredData, width, height), 0, 0);
        return output;
    }

    function applyMotionBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const angle = clampNumber(toFiniteNumber(operation.motionAngle ?? 25, 25), -180, 180);
        const distance = clampNumber(Math.trunc(toFiniteNumber(operation.motionDistance ?? 10, 10)), 1, 200);
        const centered = operation.motionCentered ?? true;

        const theta = ((angle + 180) * 2 * Math.PI) / 360;
        const alpha = distance;
        const endX = alpha * Math.cos(theta);
        const endY = -alpha * Math.sin(theta);
        const startX = centered ? -endX / 2 : 0;
        const startY = centered ? -endY / 2 : 0;
        const finalEndX = centered ? endX / 2 : endX;
        const finalEndY = centered ? endY / 2 : endY;

        const pointsCount = Math.max(1, Math.trunc(((1 + distance) * 3) / 2));
        const points: Array<{ x: number; y: number }> = [];
        if (pointsCount === 1) {
            points.push({ x: 0, y: 0 });
        } else {
            for (let i = 0; i < pointsCount; i += 1) {
                const frac = i / (pointsCount - 1);
                points.push({
                    x: startX + ((finalEndX - startX) * frac),
                    y: startY + ((finalEndY - startY) * frac),
                });
            }
        }

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const samples: Array<{ b: number; g: number; r: number; a: number }> = [];
                for (let j = 0; j < points.length; j += 1) {
                    const sx = x + points[j].x;
                    const sy = y + points[j].y;
                    if (sx >= 0 && sy >= 0 && sx <= (width - 1) && sy <= (height - 1)) {
                        samples.push(sampleBilinearPixel(srcData, width, height, sx, sy));
                    }
                }
                const blended = blendAlphaWeightedSamples(samples);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function rotateFixedPair(fx: number, fy: number, fr: number) {
        const cx = fx | 0;
        const cy = fy | 0;
        const fr2 = ((fr * fr) >> 11) | 0;
        const nextX = (cx - (((cy >> 8) * fr) >> 8) - (((cx >> 14) * fr2) >> 8)) | 0;
        const nextY = (cy + (((cx >> 8) * fr) >> 8) - (((cy >> 14) * fr2) >> 8)) | 0;
        return { x: nextX, y: nextY };
    }

    function applyRadialBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const angle = clampNumber(toFiniteNumber(operation.radialAngle ?? 2, 2), 0, 360);
        const offsetX = clampNumber(toFiniteNumber(operation.radialOffsetX ?? 0, 0), -2, 2);
        const offsetY = clampNumber(toFiniteNumber(operation.radialOffsetY ?? 0, 0), -2, 2);
        const quality = clampNumber(Math.trunc(toFiniteNumber(operation.radialQuality ?? 2, 2)), 1, 5);

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        const fcx = ((width << 15) + Math.trunc(offsetX * (width << 15))) | 0;
        const fcy = ((height << 15) + Math.trunc(offsetY * (height << 15))) | 0;
        const n = (quality * quality) * (30 + quality * quality);
        const fr = Math.trunc((angle * Math.PI * 65536.0) / 181.0);
        const fsr = n > 0 ? (fr / n) | 0 : 0;

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const idx = ((y * width + x) * 4) | 0;
                const srcB = srcData[idx];
                const srcG = srcData[idx + 1];
                const srcR = srcData[idx + 2];
                const srcA = srcData[idx + 3];

                let fx = ((x << 16) - fcx) | 0;
                let fy = ((y << 16) - fcy) | 0;
                let sr = srcR * srcA;
                let sg = srcG * srcA;
                let sb = srcB * srcA;
                let sa = srcA;
                let sc = 1;

                let ox1 = fx;
                let oy1 = fy;
                let ox2 = fx;
                let oy2 = fy;

                for (let i = 0; i < n; i += 1) {
                    const rotated1 = rotateFixedPair(ox1, oy1, fsr);
                    ox1 = rotated1.x;
                    oy1 = rotated1.y;

                    const rotated2 = rotateFixedPair(ox2, oy2, -fsr);
                    ox2 = rotated2.x;
                    oy2 = rotated2.y;

                    const u1 = ((ox1 + fcx + 32768) >> 16) | 0;
                    const v1 = ((oy1 + fcy + 32768) >> 16) | 0;
                    if (u1 > 0 && v1 > 0 && u1 < width && v1 < height) {
                        const sIdx = ((v1 * width + u1) * 4) | 0;
                        const a = srcData[sIdx + 3];
                        sr += srcData[sIdx + 2] * a;
                        sg += srcData[sIdx + 1] * a;
                        sb += srcData[sIdx] * a;
                        sa += a;
                        sc += 1;
                    }

                    const u2 = ((ox2 + fcx + 32768) >> 16) | 0;
                    const v2 = ((oy2 + fcy + 32768) >> 16) | 0;
                    if (u2 > 0 && v2 > 0 && u2 < width && v2 < height) {
                        const sIdx = ((v2 * width + u2) * 4) | 0;
                        const a = srcData[sIdx + 3];
                        sr += srcData[sIdx + 2] * a;
                        sg += srcData[sIdx + 1] * a;
                        sb += srcData[sIdx] * a;
                        sa += a;
                        sc += 1;
                    }
                }

                if (sa > 0) {
                    outputData[idx] = clampByte(sb / sa);
                    outputData[idx + 1] = clampByte(sg / sa);
                    outputData[idx + 2] = clampByte(sr / sa);
                    outputData[idx + 3] = clampByte(sa / sc);
                } else {
                    outputData[idx] = 0;
                    outputData[idx + 1] = 0;
                    outputData[idx + 2] = 0;
                    outputData[idx + 3] = 0;
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyZoomBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const amount = clampNumber(toFiniteNumber(operation.zoomAmount ?? 10, 10), 0, 100);
        const offsetX = clampNumber(toFiniteNumber(operation.zoomOffsetX ?? 0, 0), -2, 2);
        const offsetY = clampNumber(toFiniteNumber(operation.zoomOffsetY ?? 0, 0), -2, 2);

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const centerX = (width * (1 + offsetX)) / 2;
        const centerY = (height * (1 + offsetY)) / 2;
        const sampleSteps = 64;

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const idx = ((y * width + x) * 4) | 0;
                let fx = x - centerX;
                let fy = y - centerY;

                let sr = srcData[idx + 2] * srcData[idx + 3];
                let sg = srcData[idx + 1] * srcData[idx + 3];
                let sb = srcData[idx] * srcData[idx + 3];
                let sa = srcData[idx + 3];
                let sc = 1;

                for (let i = 0; i < sampleSteps; i += 1) {
                    fx -= ((fx / 16) * amount) / 1024;
                    fy -= ((fy / 16) * amount) / 1024;

                    const u = Math.floor(fx + centerX + 0.5);
                    const v = Math.floor(fy + centerY + 0.5);
                    if (u >= 0 && v >= 0 && u < width && v < height) {
                        const sIdx = ((v * width + u) * 4) | 0;
                        const a = srcData[sIdx + 3];
                        sr += srcData[sIdx + 2] * a;
                        sg += srcData[sIdx + 1] * a;
                        sb += srcData[sIdx] * a;
                        sa += a;
                        sc += 1;
                    }
                }

                if (sa > 0) {
                    outputData[idx] = clampByte(sb / sa);
                    outputData[idx + 1] = clampByte(sg / sa);
                    outputData[idx + 2] = clampByte(sr / sa);
                    outputData[idx + 3] = clampByte(sa / sc);
                } else {
                    outputData[idx] = 0;
                    outputData[idx + 1] = 0;
                    outputData[idx + 2] = 0;
                    outputData[idx + 3] = 0;
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function getPercentileBin(hist: Int32Array, minCount: number) {
        let bin = 0;
        let count = 0;
        while (bin < 255 && hist[bin] === 0) bin += 1;
        while (bin < 255 && count < minCount) {
            count += hist[bin];
            bin += 1;
        }
        return bin;
    }

    function applyMedianBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const radius = clampNumber(Math.trunc(toFiniteNumber(operation.medianRadius ?? 10, 10)), 1, 200);
        const percentile = clampNumber(Math.trunc(toFiniteNumber(operation.medianPercentile ?? 50, 50)), 0, 100);
        const offsets = getCircularKernelOffsets(radius);

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const hb = new Int32Array(256);
        const hg = new Int32Array(256);
        const hr = new Int32Array(256);
        const ha = new Int32Array(256);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                hb.fill(0);
                hg.fill(0);
                hr.fill(0);
                ha.fill(0);
                let area = 0;

                for (let i = 0; i < offsets.length; i += 1) {
                    const sx = x + offsets[i].x;
                    const sy = y + offsets[i].y;
                    if (sx < 0 || sy < 0 || sx >= width || sy >= height) continue;
                    const idx = ((sy * width + sx) * 4) | 0;
                    hb[srcData[idx]] += 1;
                    hg[srcData[idx + 1]] += 1;
                    hr[srcData[idx + 2]] += 1;
                    ha[srcData[idx + 3]] += 1;
                    area += 1;
                }

                const minCount = Math.trunc((area * percentile) / 100);
                const b = getPercentileBin(hb, minCount);
                const g = getPercentileBin(hg, minCount);
                const r = getPercentileBin(hr, minCount);
                const a = getPercentileBin(ha, minCount);

                const outIdx = ((y * width + x) * 4) | 0;
                outputData[outIdx] = b;
                outputData[outIdx + 1] = g;
                outputData[outIdx + 2] = r;
                outputData[outIdx + 3] = a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function createSurfaceBlurIntensityFunction(threshold: number) {
        const factors = new Int32Array(256);
        const slope = 96 / threshold;
        for (let i = 0; i < 256; i += 1) {
            let factor = Math.round(255 - (i * slope));
            if (factor < 0) factor = 0;
            factors[i] = factor;
        }
        return factors;
    }

    function applySurfaceBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const radius = clampNumber(Math.trunc(toFiniteNumber(operation.surfaceRadius ?? 6, 6)), 1, 100);
        const threshold = clampNumber(Math.trunc(toFiniteNumber(operation.surfaceThreshold ?? 15, 15)), 1, 100);
        const intensityFn = createSurfaceBlurIntensityFunction(threshold);
        const offsets = getCircularKernelOffsets(radius);

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const idx = ((y * width + x) * 4) | 0;
                const curB = srcData[idx];
                const curG = srcData[idx + 1];
                const curR = srcData[idx + 2];
                const curA = srcData[idx + 3];

                let sumB = 0;
                let sumG = 0;
                let sumR = 0;
                let divB = 0;
                let divG = 0;
                let divR = 0;

                for (let i = 0; i < offsets.length; i += 1) {
                    const sx = x + offsets[i].x;
                    const sy = y + offsets[i].y;
                    if (sx < 0 || sy < 0 || sx >= width || sy >= height) continue;

                    const sIdx = ((sy * width + sx) * 4) | 0;
                    const b = srcData[sIdx];
                    const g = srcData[sIdx + 1];
                    const r = srcData[sIdx + 2];

                    const iB = intensityFn[Math.abs(b - curB)];
                    const iG = intensityFn[Math.abs(g - curG)];
                    const iR = intensityFn[Math.abs(r - curR)];

                    if (iB > 0) {
                        sumB += b * iB;
                        divB += iB;
                    }
                    if (iG > 0) {
                        sumG += g * iG;
                        divG += iG;
                    }
                    if (iR > 0) {
                        sumR += r * iR;
                        divR += iR;
                    }
                }

                outputData[idx] = divB > 0 ? clampByte((sumB + (divB >> 1)) / divB) : curB;
                outputData[idx + 1] = divG > 0 ? clampByte((sumG + (divG >> 1)) / divG) : curG;
                outputData[idx + 2] = divR > 0 ? clampByte((sumR + (divR >> 1)) / divR) : curR;
                outputData[idx + 3] = curA;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyFragmentBlurTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const fragments = clampNumber(Math.trunc(toFiniteNumber(operation.fragmentCount ?? 4, 4)), 2, 50);
        const distance = clampNumber(Math.trunc(toFiniteNumber(operation.fragmentDistance ?? 8, 8)), 0, 100);
        const rotation = clampNumber(toFiniteNumber(operation.fragmentRotation ?? 0, 0), 0, 360);
        const pointStep = (2 * Math.PI) / fragments;
        const rotationRadians = ((rotation - 90) * Math.PI) / 180;
        const offsets: Array<{ x: number; y: number }> = [];

        for (let i = 0; i < fragments; i += 1) {
            const currentRadians = rotationRadians + (pointStep * i);
            offsets.push({
                x: Math.round(distance * -Math.sin(currentRadians)),
                y: Math.round(distance * -Math.cos(currentRadians)),
            });
        }

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const samples: Array<{ b: number; g: number; r: number; a: number }> = [];
                for (let i = 0; i < offsets.length; i += 1) {
                    const sx = x - offsets[i].x;
                    const sy = y - offsets[i].y;
                    if (sx >= 0 && sy >= 0 && sx < width && sy < height) {
                        samples.push(sampleNearestPixel(srcData, width, height, sx, sy));
                    }
                }
                const blended = blendAlphaWeightedSamples(samples);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyPixelateTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const cellSize = clampNumber(Math.trunc(toFiniteNumber(operation.pixelateCellSize ?? 2, 2)), 1, 100);
        if (cellSize <= 1) return canvas;

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData);

        for (let y = 0; y < height; y += cellSize) {
            for (let x = 0; x < width; x += cellSize) {
                const right = Math.min(width - 1, x + cellSize - 1);
                const bottom = Math.min(height - 1, y + cellSize - 1);
                const c1 = sampleNearestPixel(srcData, width, height, x, y);
                const c2 = sampleNearestPixel(srcData, width, height, right, y);
                const c3 = sampleNearestPixel(srcData, width, height, x, bottom);
                const c4 = sampleNearestPixel(srcData, width, height, right, bottom);
                const blended = blendAlphaWeightedSamples([c1, c2, c3, c4]);

                const xEnd = Math.min(width, x + cellSize);
                const yEnd = Math.min(height, y + cellSize);
                for (let yy = y; yy < yEnd; yy += 1) {
                    for (let xx = x; xx < xEnd; xx += 1) {
                        const idx = ((yy * width + xx) * 4) | 0;
                        outputData[idx] = blended.b;
                        outputData[idx + 1] = blended.g;
                        outputData[idx + 2] = blended.r;
                        outputData[idx + 3] = blended.a;
                    }
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function crystallizeHashUnit(x: number, y: number, salt: number) {
        let n = Math.imul(x + salt * 374761393, 668265263) ^ Math.imul(y + salt * 1274126177, 2246822519);
        n = Math.imul(n ^ (n >>> 13), 3266489917);
        n = n ^ (n >>> 16);
        return ((n >>> 0) % 1000000) / 1000000;
    }

    function applyCrystallizeTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const cellSize = clampNumber(Math.trunc(toFiniteNumber(operation.crystallizeCellSize ?? 8, 8)), 2, 250);
        const quality = clampNumber(Math.trunc(toFiniteNumber(operation.crystallizeQuality ?? 1, 1)), 1, 5);
        const aaOffsets = getGridAaOffsets(quality);
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        const jitteredSeed = (gx: number, gy: number) => {
            const jx = (crystallizeHashUnit(gx, gy, 1) - 0.5) * cellSize;
            const jy = (crystallizeHashUnit(gx, gy, 2) - 0.5) * cellSize;
            return {
                x: (gx * cellSize) + (cellSize * 0.5) + jx,
                y: (gy * cellSize) + (cellSize * 0.5) + jy,
            };
        };

        const sampleSeedColor = (sx: number, sy: number) => {
            const px = clampNumber(sx, 0, width - 1);
            const py = clampNumber(sy, 0, height - 1);
            return sampleBilinearPixel(srcData, width, height, px, py);
        };

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const samples: Array<{ b: number; g: number; r: number; a: number }> = [];
                for (let s = 0; s < aaOffsets.length; s += 1) {
                    const sx = x + aaOffsets[s].x;
                    const sy = y + aaOffsets[s].y;
                    const gx = Math.floor(sx / cellSize);
                    const gy = Math.floor(sy / cellSize);

                    let bestSeedX = 0;
                    let bestSeedY = 0;
                    let bestDist = Number.POSITIVE_INFINITY;
                    for (let oy = -1; oy <= 1; oy += 1) {
                        for (let ox = -1; ox <= 1; ox += 1) {
                            const seed = jitteredSeed(gx + ox, gy + oy);
                            const dx = sx - seed.x;
                            const dy = sy - seed.y;
                            const dist = (dx * dx) + (dy * dy);
                            if (dist < bestDist) {
                                bestDist = dist;
                                bestSeedX = seed.x;
                                bestSeedY = seed.y;
                            }
                        }
                    }

                    samples.push(sampleSeedColor(bestSeedX, bestSeedY));
                }

                const blended = blendAlphaWeightedSamples(samples);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyEmbossTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const angle = clampNumber(toFiniteNumber(operation.embossAngle ?? 0, 0), -180, 180);
        const radians = (angle * 2 * Math.PI) / 360.0;
        const dr = Math.PI / 4.0;
        const weights = [
            [Math.cos(radians + dr), Math.cos(radians + 2.0 * dr), Math.cos(radians + 3.0 * dr)],
            [Math.cos(radians), 0, Math.cos(radians + 4.0 * dr)],
            [Math.cos(radians - dr), Math.cos(radians - 2.0 * dr), Math.cos(radians - 3.0 * dr)],
        ];

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                let sum = 0;
                for (let fy = 0; fy < 3; fy += 1) {
                    const sy = y - 1 + fy;
                    if (sy < 0 || sy >= height) continue;
                    for (let fx = 0; fx < 3; fx += 1) {
                        const sx = x - 1 + fx;
                        if (sx < 0 || sx >= width) continue;
                        const sIdx = ((sy * width + sx) * 4) | 0;
                        const intensity = paintNetGetIntensityByte(
                            srcData[sIdx],
                            srcData[sIdx + 1],
                            srcData[sIdx + 2],
                        );
                        sum += weights[fy][fx] * intensity;
                    }
                }

                const iSum = clampByte(sum + 128);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = iSum;
                outputData[idx + 1] = iSum;
                outputData[idx + 2] = iSum;
                outputData[idx + 3] = 255;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyOilPaintingTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const brushSize = clampNumber(Math.trunc(toFiniteNumber(operation.oilBrushSize ?? 3, 3)), 1, 8);
        const coarseness = clampNumber(Math.trunc(toFiniteNumber(operation.oilCoarseness ?? 50, 50)), 3, 255);
        const arrayLength = coarseness + 1;

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        const intensityCount = new Int32Array(arrayLength);
        const avgB = new Uint32Array(arrayLength);
        const avgG = new Uint32Array(arrayLength);
        const avgR = new Uint32Array(arrayLength);
        const avgA = new Uint32Array(arrayLength);

        for (let y = 0; y < height; y += 1) {
            const top = Math.max(0, y - brushSize);
            const bottom = Math.min(height, y + brushSize + 1);
            for (let x = 0; x < width; x += 1) {
                intensityCount.fill(0);
                avgB.fill(0);
                avgG.fill(0);
                avgR.fill(0);
                avgA.fill(0);

                const left = Math.max(0, x - brushSize);
                const right = Math.min(width, x + brushSize + 1);

                for (let sy = top; sy < bottom; sy += 1) {
                    for (let sx = left; sx < right; sx += 1) {
                        const sIdx = ((sy * width + sx) * 4) | 0;
                        const intensity = paintNetFastScaleByteByByte(
                            paintNetGetIntensityByte(srcData[sIdx], srcData[sIdx + 1], srcData[sIdx + 2]),
                            coarseness,
                        );
                        intensityCount[intensity] += 1;
                        avgB[intensity] += srcData[sIdx];
                        avgG[intensity] += srcData[sIdx + 1];
                        avgR[intensity] += srcData[sIdx + 2];
                        avgA[intensity] += srcData[sIdx + 3];
                    }
                }

                let chosenIntensity = 0;
                let maxInstance = 0;
                for (let i = 0; i <= coarseness; i += 1) {
                    if (intensityCount[i] > maxInstance) {
                        maxInstance = intensityCount[i];
                        chosenIntensity = i;
                    }
                }

                const idx = ((y * width + x) * 4) | 0;
                if (maxInstance <= 0) {
                    outputData[idx] = srcData[idx];
                    outputData[idx + 1] = srcData[idx + 1];
                    outputData[idx + 2] = srcData[idx + 2];
                    outputData[idx + 3] = srcData[idx + 3];
                } else {
                    outputData[idx] = clampByte(avgB[chosenIntensity] / maxInstance);
                    outputData[idx + 1] = clampByte(avgG[chosenIntensity] / maxInstance);
                    outputData[idx + 2] = clampByte(avgR[chosenIntensity] / maxInstance);
                    outputData[idx + 3] = clampByte(avgA[chosenIntensity] / maxInstance);
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyAddNoiseTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const intensity = clampNumber(Math.trunc(toFiniteNumber(operation.addNoiseIntensity ?? 64, 64)), 0, 100);
        const saturation = clampNumber(Math.trunc(toFiniteNumber(operation.addNoiseSaturation ?? 100, 100)), 0, 400);
        const coverage = clampNumber(toFiniteNumber(operation.addNoiseCoverage ?? 100, 100), 0, 100) / 100;

        if (intensity <= 0 || coverage <= 0) return canvas;

        const dev = Math.trunc((intensity * intensity) / 4);
        const sat = Math.trunc((saturation * 4096) / 100);
        const lookup = ensureAddNoiseLookup();

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const imageData = srcCtx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const pixelCount = width * height;

        for (let i = 0; i < pixelCount; i += 1) {
            if (Math.random() > coverage) continue;
            const base = i * 4;
            let r = lookup[(Math.random() * addNoiseTableSize) | 0];
            let g = lookup[(Math.random() * addNoiseTableSize) | 0];
            let b = lookup[(Math.random() * addNoiseTableSize) | 0];

            const intensityValue = (4899 * r + 9618 * g + 1867 * b) >> 14;
            r = intensityValue + (((r - intensityValue) * sat) >> 12);
            g = intensityValue + (((g - intensityValue) * sat) >> 12);
            b = intensityValue + (((b - intensityValue) * sat) >> 12);

            data[base] = clampByte(data[base] + ((r * dev + 32768) >> 16));
            data[base + 1] = clampByte(data[base + 1] + ((g * dev + 32768) >> 16));
            data[base + 2] = clampByte(data[base + 2] + ((b * dev + 32768) >> 16));
        }

        srcCtx.putImageData(imageData, 0, 0);
        return canvas;
    }

    function applyReduceNoiseTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const radius = clampNumber(Math.trunc(toFiniteNumber(operation.reduceNoiseRadius ?? 10, 10)), 0, 200);
        const strength = clampNumber(toFiniteNumber(operation.reduceNoiseStrength ?? 0.4, 0.4), 0, 1);
        if (radius <= 0 || strength <= 0) return canvas;

        const offsets = getCircularKernelOffsets(radius);
        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const hb = new Int32Array(256);
        const hg = new Int32Array(256);
        const hr = new Int32Array(256);
        const ha = new Int32Array(256);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                hb.fill(0);
                hg.fill(0);
                hr.fill(0);
                ha.fill(0);
                let area = 0;

                for (let i = 0; i < offsets.length; i += 1) {
                    const sx = x + offsets[i].x;
                    const sy = y + offsets[i].y;
                    if (sx < 0 || sy < 0 || sx >= width || sy >= height) continue;
                    const sIdx = ((sy * width + sx) * 4) | 0;
                    hb[srcData[sIdx]] += 1;
                    hg[srcData[sIdx + 1]] += 1;
                    hr[srcData[sIdx + 2]] += 1;
                    ha[srcData[sIdx + 3]] += 1;
                    area += 1;
                }

                const idx = ((y * width + x) * 4) | 0;
                const curB = srcData[idx];
                const curG = srcData[idx + 1];
                const curR = srcData[idx + 2];
                const curA = srcData[idx + 3];

                let rc = 0;
                let gc = 0;
                let bc = 0;
                for (let i = 0; i < curR; i += 1) rc += hr[i];
                for (let i = 0; i < curG; i += 1) gc += hg[i];
                for (let i = 0; i < curB; i += 1) bc += hb[i];

                const normalizedR = area > 0 ? clampByte((rc * 255) / area) : curR;
                const normalizedG = area > 0 ? clampByte((gc * 255) / area) : curG;
                const normalizedB = area > 0 ? clampByte((bc * 255) / area) : curB;
                const intensityValue = paintNetGetIntensityByte(curB, curG, curR) / 255;
                const lerp = (-0.2 * strength) * (1 - 0.75 * intensityValue);

                outputData[idx] = clampByte(curB + (normalizedB - curB) * lerp);
                outputData[idx + 1] = clampByte(curG + (normalizedG - curG) * lerp);
                outputData[idx + 2] = clampByte(curR + (normalizedR - curR) * lerp);
                outputData[idx + 3] = curA;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyInkSketchTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const inkOutline = clampNumber(Math.trunc(toFiniteNumber(operation.inkOutline ?? 50, 50)), 0, 99);
        const coloring = clampNumber(Math.trunc(toFiniteNumber(operation.inkColoring ?? 50, 50)), 0, 100);
        const width = canvas.width;
        const height = canvas.height;
        const threshold = Math.trunc((inkOutline * 255) / 100);
        const conv = [
            [-1, -1, -1, -1, -1],
            [-1, -1, -1, -1, -1],
            [-1, -1, 30, -1, -1],
            [-1, -1, -1, -1, -1],
            [-1, -1, -5, -1, -1],
        ];

        const glowCanvas = applyGlowTransform(canvas, {
            id: `${operation.id}-ink-glow`,
            type: 'glow',
            glowRadius: 6,
            glowBrightness: -(coloring - 50) * 2,
            glowContrast: -(coloring - 50) * 2,
        });

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const glowCtx = getCanvas2d(glowCanvas);
        const glowData = glowCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(glowData);

        for (let y = 0; y < height; y += 1) {
            const top = Math.max(0, y - 2);
            const bottom = Math.min(height, y + 3);
            for (let x = 0; x < width; x += 1) {
                const left = Math.max(0, x - 2);
                const right = Math.min(width, x + 3);

                let sumB = 0;
                let sumG = 0;
                let sumR = 0;
                for (let v = top; v < bottom; v += 1) {
                    const convY = v - y + 2;
                    for (let u = left; u < right; u += 1) {
                        const convX = u - x + 2;
                        const w = conv[convY][convX];
                        const sIdx = ((v * width + u) * 4) | 0;
                        sumB += srcData[sIdx] * w;
                        sumG += srcData[sIdx + 1] * w;
                        sumR += srcData[sIdx + 2] * w;
                    }
                }

                const topB = clampByte(sumB);
                const topG = clampByte(sumG);
                const topR = clampByte(sumR);
                const desaturated = paintNetGetIntensityByte(topB, topG, topR);
                const edgeColor = desaturated > threshold ? 255 : 0;
                const idx = ((y * width + x) * 4) | 0;
                const blended = blendTwoLayers(
                    edgeColor,
                    edgeColor,
                    edgeColor,
                    255,
                    glowData[idx],
                    glowData[idx + 1],
                    glowData[idx + 2],
                    glowData[idx + 3],
                    darkenBlend,
                );
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyPencilSketchTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const pencilTipSize = clampNumber(Math.trunc(toFiniteNumber(operation.pencilTipSize ?? 2, 2)), 1, 20);
        const colorRange = clampNumber(Math.trunc(toFiniteNumber(operation.pencilColorRange ?? 0, 0)), -20, 20);
        const width = canvas.width;
        const height = canvas.height;

        const blurred = applyGaussianBlurTransform(canvas, {
            id: `${operation.id}-pencil-blur`,
            type: 'gaussianBlur',
            gaussianRadius: pencilTipSize,
        });
        const blurredCtx = getCanvas2d(blurred);
        const blurredImageData = blurredCtx.getImageData(0, 0, width, height);
        const processedData = new Uint8ClampedArray(blurredImageData.data);
        applyPaintNetBrightnessContrastToPixels(processedData, colorRange, -colorRange);

        const pixelCount = width * height;
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            processedData[base] = 255 - processedData[base];
            processedData[base + 1] = 255 - processedData[base + 1];
            processedData[base + 2] = 255 - processedData[base + 2];
            const intensityValue = paintNetGetIntensityByte(
                processedData[base],
                processedData[base + 1],
                processedData[base + 2],
            );
            processedData[base] = intensityValue;
            processedData[base + 1] = intensityValue;
            processedData[base + 2] = intensityValue;
        }

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(processedData.length);
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const srcIntensity = paintNetGetIntensityByte(srcData[base], srcData[base + 1], srcData[base + 2]);
            const blended = blendTwoLayers(
                srcIntensity,
                srcIntensity,
                srcIntensity,
                srcData[base + 3],
                processedData[base],
                processedData[base + 1],
                processedData[base + 2],
                processedData[base + 3],
                colorDodgeBlend,
            );
            outputData[base] = blended.b;
            outputData[base + 1] = blended.g;
            outputData[base + 2] = blended.r;
            outputData[base + 3] = blended.a;
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyBulgeTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const amount = clampNumber(toFiniteNumber(operation.bulgeAmount ?? 45, 45), -200, 100);
        const offsetX = clampNumber(toFiniteNumber(operation.bulgeOffsetX ?? 0, 0), -1, 1);
        const offsetY = clampNumber(toFiniteNumber(operation.bulgeOffsetY ?? 0, 0), -1, 1);
        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        let hw = width / 2.0;
        let hh = height / 2.0;
        const maxRad = Math.min(hw, hh);
        const amountNorm = amount / 100.0;
        hh = hh + (offsetY * hh);
        hw = hw + (offsetX * hw);

        for (let y = 0; y < height; y += 1) {
            const v = y - hh;
            for (let x = 0; x < width; x += 1) {
                const u = x - hw;
                const r = Math.sqrt(u * u + v * v);
                const rScale1 = 1.0 - (r / maxRad);
                const idx = ((y * width + x) * 4) | 0;
                if (rScale1 > 0) {
                    const rScale2 = 1 - amountNorm * rScale1 * rScale1;
                    const xp = u * rScale2;
                    const yp = v * rScale2;
                    const sample = sampleBilinearPixelClamped(srcData, width, height, xp + hw, yp + hh);
                    outputData[idx] = sample.b;
                    outputData[idx + 1] = sample.g;
                    outputData[idx + 2] = sample.r;
                    outputData[idx + 3] = sample.a;
                } else {
                    outputData[idx] = srcData[idx];
                    outputData[idx + 1] = srcData[idx + 1];
                    outputData[idx + 2] = srcData[idx + 2];
                    outputData[idx + 3] = srcData[idx + 3];
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyFrostedGlassTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const maxScatter = clampNumber(toFiniteNumber(operation.frostedMaxScatter ?? 3, 3), 0, 200);
        const minScatterRaw = clampNumber(toFiniteNumber(operation.frostedMinScatter ?? 0, 0), 0, 200);
        const minScatter = Math.min(minScatterRaw, maxScatter);
        const sampleCount = clampNumber(Math.trunc(toFiniteNumber(operation.frostedSamples ?? 2, 2)), 1, 8);

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const radiusDelta = maxScatter - minScatter;

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const samples: Array<{ b: number; g: number; r: number; a: number }> = [];
                for (let i = 0; i < sampleCount; i += 1) {
                    let sampleX = x;
                    let sampleY = y;
                    let found = false;
                    for (let tries = 0; tries < 32; tries += 1) {
                        const angle = Math.random() * Math.PI * 2;
                        const distance = minScatter + (Math.random() * radiusDelta);
                        const sx = x + (Math.cos(angle) * distance);
                        const sy = y + (Math.sin(angle) * distance);
                        if (sx >= 0 && sx <= (width - 1) && sy >= 0 && sy <= (height - 1)) {
                            sampleX = sx;
                            sampleY = sy;
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        sampleX = clampNumber(sampleX, 0, width - 1);
                        sampleY = clampNumber(sampleY, 0, height - 1);
                    }
                    samples.push(sampleBilinearPixel(srcData, width, height, sampleX, sampleY));
                }
                const blended = blendAlphaWeightedSamples(samples);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyOutlineTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const thickness = clampNumber(Math.trunc(toFiniteNumber(operation.outlineThickness ?? 3, 3)), 1, 200);
        const intensity = clampNumber(Math.trunc(toFiniteNumber(operation.outlineIntensity ?? 50, 50)), 0, 100);
        const offsets = getCircularKernelOffsets(thickness);
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const hb = new Int32Array(256);
        const hg = new Int32Array(256);
        const hr = new Int32Array(256);
        const ha = new Int32Array(256);
        const min1Div = (100 - intensity) / 200;
        const min2Div = (100 + intensity) / 200;

        const getBounds = (hist: Int32Array, minCount1: number, minCount2: number) => {
            let count = 0;
            let p1 = 0;
            while (p1 < 255 && hist[p1] === 0) p1 += 1;
            while (p1 < 255 && count < minCount1) {
                count += hist[p1];
                p1 += 1;
            }
            let p2 = p1;
            while (p2 < 255 && count < minCount2) {
                count += hist[p2];
                p2 += 1;
            }
            return { p1, p2 };
        };

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                hb.fill(0);
                hg.fill(0);
                hr.fill(0);
                ha.fill(0);
                let area = 0;
                for (let i = 0; i < offsets.length; i += 1) {
                    const sx = x + offsets[i].x;
                    const sy = y + offsets[i].y;
                    if (sx < 0 || sy < 0 || sx >= width || sy >= height) continue;
                    const idx = ((sy * width + sx) * 4) | 0;
                    hb[srcData[idx]] += 1;
                    hg[srcData[idx + 1]] += 1;
                    hr[srcData[idx + 2]] += 1;
                    ha[srcData[idx + 3]] += 1;
                    area += 1;
                }

                const minCount1 = area * min1Div;
                const minCount2 = area * min2Div;
                const bb = getBounds(hb, minCount1, minCount2);
                const gb = getBounds(hg, minCount1, minCount2);
                const rb = getBounds(hr, minCount1, minCount2);
                const ab = getBounds(ha, minCount1, minCount2);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = 255 - (bb.p2 - bb.p1);
                outputData[idx + 1] = 255 - (gb.p2 - gb.p1);
                outputData[idx + 2] = 255 - (rb.p2 - rb.p1);
                outputData[idx + 3] = clampByte(ab.p2);
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyReliefTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const angle = clampNumber(toFiniteNumber(operation.reliefAngle ?? 45, 45), -180, 180);
        const r = (angle * 2.0 * Math.PI) / 360.0;
        const dr = Math.PI / 4.0;
        const weights = [
            [Math.cos(r + dr), Math.cos(r + 2 * dr), Math.cos(r + 3 * dr)],
            [Math.cos(r), 1, Math.cos(r + 4 * dr)],
            [Math.cos(r - dr), Math.cos(r - 2 * dr), Math.cos(r - 3 * dr)],
        ];

        const width = canvas.width;
        const height = canvas.height;
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                let bSum = 0;
                let gSum = 0;
                let rSum = 0;
                for (let fy = 0; fy < 3; fy += 1) {
                    const sy = y - 1 + fy;
                    if (sy < 0 || sy >= height) continue;
                    for (let fx = 0; fx < 3; fx += 1) {
                        const sx = x - 1 + fx;
                        if (sx < 0 || sx >= width) continue;
                        const sIdx = ((sy * width + sx) * 4) | 0;
                        const w = weights[fy][fx];
                        bSum += w * srcData[sIdx];
                        gSum += w * srcData[sIdx + 1];
                        rSum += w * srcData[sIdx + 2];
                    }
                }
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = clampByte(bSum);
                outputData[idx + 1] = clampByte(gSum);
                outputData[idx + 2] = clampByte(rSum);
                outputData[idx + 3] = 255;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applySoftenPortraitTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const softness = clampNumber(Math.trunc(toFiniteNumber(operation.portraitSoftness ?? 5, 5)), 0, 10);
        const lighting = clampNumber(Math.trunc(toFiniteNumber(operation.portraitLighting ?? 0, 0)), -20, 20);
        const warmth = clampNumber(Math.trunc(toFiniteNumber(operation.portraitWarmth ?? 10, 10)), 0, 20);
        const width = canvas.width;
        const height = canvas.height;

        let working = canvas;
        if (softness > 0) {
            working = applyGaussianBlurTransform(canvas, {
                id: `${operation.id}-portrait-blur`,
                type: 'gaussianBlur',
                gaussianRadius: softness * 3,
            });
        }
        const workingCtx = getCanvas2d(working);
        const workingImageData = workingCtx.getImageData(0, 0, width, height);
        const processed = new Uint8ClampedArray(workingImageData.data);
        applyPaintNetBrightnessContrastToPixels(processed, lighting, -lighting / 2);

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(processed.length);
        const redAdjust = 1 + (warmth / 100.0);
        const blueAdjust = 1 - (warmth / 100.0);

        const pixelCount = width * height;
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const srcGrey = paintNetGetIntensityByte(srcData[base], srcData[base + 1], srcData[base + 2]);
            const lhsB = clampByte(srcGrey * blueAdjust);
            const lhsG = srcGrey;
            const lhsR = clampByte(srcGrey * redAdjust);
            const blended = blendTwoLayers(
                lhsB,
                lhsG,
                lhsR,
                srcData[base + 3],
                processed[base],
                processed[base + 1],
                processed[base + 2],
                processed[base + 3],
                overlayBlend,
            );
            outputData[base] = blended.b;
            outputData[base + 1] = blended.g;
            outputData[base + 2] = blended.r;
            outputData[base + 3] = blended.a;
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyDentsTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const scale = clampNumber(toFiniteNumber(operation.dentsScale ?? 25, 25), 1, 200);
        const refraction = clampNumber(toFiniteNumber(operation.dentsRefraction ?? 50, 50), 0, 200);
        const roughnessParam = clampNumber(toFiniteNumber(operation.dentsRoughness ?? 10, 10), 0, 100);
        const tension = clampNumber(toFiniteNumber(operation.dentsTension ?? 10, 10), 0, 100);
        const quality = clampNumber(Math.trunc(toFiniteNumber(operation.dentsQuality ?? 2, 2)), 1, 5);
        const seed = clampNumber(Math.trunc(toFiniteNumber(operation.dentsSeed ?? 0, 0)), 0, 255);

        const defaultRadius = Math.min(width, height) * 0.5;
        const scaleR = (400.0 / defaultRadius) / scale;
        const refractionScale = (refraction / 100.0) / scaleR;
        const theta = Math.PI * 2.0 * tension / 10.0;
        const roughness = roughnessParam / 100.0;
        let detail = 1.0 + (roughnessParam / 10.0);
        const maxDetail = Math.floor(Math.log(scaleR) / Math.log(0.5));
        if (detail > maxDetail && maxDetail >= 1.0) {
            detail = maxDetail;
        }

        const xCenter = width * 0.5;
        const yCenter = height * 0.5;
        const aaOffsets = getGridAaOffsets(quality);
        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            const relativeY = y - yCenter;
            for (let x = 0; x < width; x += 1) {
                const relativeX = x - xCenter;
                const samples: Array<{ b: number; g: number; r: number; a: number }> = [];

                for (let i = 0; i < aaOffsets.length; i += 1) {
                    let tx = relativeX + aaOffsets[i].x;
                    let ty = relativeY - aaOffsets[i].y;
                    const bumpAngle = theta * perlinNoise2d(tx * scaleR, ty * scaleR, detail, roughness, seed);
                    tx = tx + (refractionScale * Math.sin(-bumpAngle));
                    ty = ty + (refractionScale * Math.cos(bumpAngle));

                    let sampleX = tx + xCenter;
                    let sampleY = ty + yCenter;
                    if (sampleX >= 0 && sampleX <= (width - 1) && sampleY >= 0 && sampleY <= (height - 1)) {
                        samples.push(sampleBilinearPixel(srcData, width, height, sampleX, sampleY));
                    } else {
                        sampleX = reflectCoord(sampleX, width);
                        sampleY = reflectCoord(sampleY, height);
                        samples.push(sampleBilinearPixelClamped(srcData, width, height, sampleX, sampleY));
                    }
                }

                const blended = blendAlphaWeightedSamples(samples);
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function parseHexColor(value: string | undefined, fallback: { r: number; g: number; b: number; a: number }) {
        if (!value || typeof value !== 'string') return fallback;
        const hex = value.trim().replace(/^#/, '');
        if (hex.length === 3) {
            const r = parseInt(hex[0] + hex[0], 16);
            const g = parseInt(hex[1] + hex[1], 16);
            const b = parseInt(hex[2] + hex[2], 16);
            if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
                return { r, g, b, a: 255 };
            }
        } else if (hex.length === 6 || hex.length === 8) {
            const r = parseInt(hex.slice(0, 2), 16);
            const g = parseInt(hex.slice(2, 4), 16);
            const b = parseInt(hex.slice(4, 6), 16);
            const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) : 255;
            if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b) && Number.isFinite(a)) {
                return { r, g, b, a };
            }
        }
        return fallback;
    }

    function colorBurnBlend(lhs: number, rhs: number) {
        if (rhs <= 0) return 0;
        if (rhs >= 255) return lhs;
        return Math.max(0, 255 - Math.min(255, Math.trunc(((255 - lhs) * 255) / rhs)));
    }

    function reflectBlend(lhs: number, rhs: number) {
        if (rhs >= 255) return 255;
        return Math.min(255, Math.trunc((lhs * lhs) / (255 - rhs)));
    }

    function glowBlend(lhs: number, rhs: number) {
        if (lhs >= 255) return 255;
        return Math.min(255, Math.trunc((rhs * rhs) / (255 - lhs)));
    }

    function hardLightBlend(lhs: number, rhs: number) {
        return overlayBlend(rhs, lhs);
    }

    function softLightBlend(lhs: number, rhs: number) {
        const base = lhs / 255;
        const blend = rhs / 255;
        let out = 0;
        if (blend <= 0.5) {
            out = base - ((1 - 2 * blend) * base * (1 - base));
        } else {
            const d = base <= 0.25
                ? (((16 * base - 12) * base + 4) * base)
                : Math.sqrt(base);
            out = base + ((2 * blend - 1) * (d - base));
        }
        return clampByte(out * 255);
    }

    function vividLightBlend(lhs: number, rhs: number) {
        if (rhs < 128) {
            return colorBurnBlend(lhs, clampByte(rhs * 2));
        }
        return colorDodgeBlend(lhs, clampByte((rhs - 128) * 2));
    }

    function cloudBlendChannel(mode: number, lhs: number, rhs: number) {
        switch (mode) {
            case 0: // Normal
                return rhs;
            case 1: // Multiply
                return paintNetFastScaleByteByByte(lhs, rhs);
            case 2: // Additive
                return Math.min(255, lhs + rhs);
            case 3: // Color Burn
                return colorBurnBlend(lhs, rhs);
            case 4: // Color Dodge
                return colorDodgeBlend(lhs, rhs);
            case 5: // Reflect
                return reflectBlend(lhs, rhs);
            case 6: // Glow
                return glowBlend(lhs, rhs);
            case 7: // Overlay
                return overlayBlend(lhs, rhs);
            case 8: // Negation
                return 255 - Math.abs(255 - lhs - rhs);
            case 9: // Difference
                return Math.abs(lhs - rhs);
            case 10: // Screen
                return lhs + rhs - paintNetFastScaleByteByByte(lhs, rhs);
            case 11: // Lighten
                return Math.max(lhs, rhs);
            case 12: // Darken
                return Math.min(lhs, rhs);
            case 13: // Xor
                return lhs ^ rhs;
            case 14: // Vivid Light
                return vividLightBlend(lhs, rhs);
            case 15: // Hard Light
                return hardLightBlend(lhs, rhs);
            case 16: // Soft Light
                return softLightBlend(lhs, rhs);
            case 19: // Subtract
                return Math.max(0, lhs - rhs);
            case 22: // Exclusion
                return lhs + rhs - 2 * paintNetFastScaleByteByByte(lhs, rhs);
            default:
                return rhs;
        }
    }

    function blendModePixelColor(
        mode: number,
        lhsB: number,
        lhsG: number,
        lhsR: number,
        rhsB: number,
        rhsG: number,
        rhsR: number,
    ) {
        if (mode === 17 || mode === 18) {
            const lhsIntensity = paintNetGetIntensityByte(lhsB, lhsG, lhsR);
            const rhsIntensity = paintNetGetIntensityByte(rhsB, rhsG, rhsR);
            if (mode === 17) {
                return lhsIntensity <= rhsIntensity
                    ? { b: lhsB, g: lhsG, r: lhsR }
                    : { b: rhsB, g: rhsG, r: rhsR };
            }
            return lhsIntensity >= rhsIntensity
                ? { b: lhsB, g: lhsG, r: lhsR }
                : { b: rhsB, g: rhsG, r: rhsR };
        }

        if (mode === 21 || mode === 23) {
            const lhsHsl = rgbToHsl(lhsR, lhsG, lhsB);
            const rhsHsl = rgbToHsl(rhsR, rhsG, rhsB);
            if (mode === 21) {
                const rgb = hslToRgb(rhsHsl.h, rhsHsl.s, lhsHsl.l);
                return { b: rgb.b, g: rgb.g, r: rgb.r };
            }
            const rgb = hslToRgb(rhsHsl.h, lhsHsl.s, lhsHsl.l);
            return { b: rgb.b, g: rgb.g, r: rgb.r };
        }

        return {
            b: cloudBlendChannel(mode, lhsB, rhsB),
            g: cloudBlendChannel(mode, lhsG, rhsG),
            r: cloudBlendChannel(mode, lhsR, rhsR),
        };
    }

    function blendTwoLayersWithBlendMode(
        mode: number,
        lhsB: number,
        lhsG: number,
        lhsR: number,
        lhsA: number,
        rhsB: number,
        rhsG: number,
        rhsR: number,
        rhsA: number,
    ) {
        if (mode === 20) {
            const outA = clampByte(lhsA);
            if (outA === 0) {
                return { b: 0, g: 0, r: 0, a: 0 };
            }
            return {
                b: clampByte(((rhsB * lhsA) + (lhsB * (255 - rhsA))) / 255),
                g: clampByte(((rhsG * lhsA) + (lhsG * (255 - rhsA))) / 255),
                r: clampByte(((rhsR * lhsA) + (lhsR * (255 - rhsA))) / 255),
                a: outA,
            };
        }

        const y = paintNetFastScaleByteByByte(lhsA, 255 - rhsA);
        const totalA = y + rhsA;
        if (totalA === 0) {
            return { b: 0, g: 0, r: 0, a: 0 };
        }

        const blendColor = blendModePixelColor(mode, lhsB, lhsG, lhsR, rhsB, rhsG, rhsR);
        const x = paintNetFastScaleByteByByte(lhsA, rhsA);
        const z = rhsA - x;

        return {
            b: clampByte((((lhsB * y) + (rhsB * z) + (blendColor.b * x)) / totalA) | 0),
            g: clampByte((((lhsG * y) + (rhsG * z) + (blendColor.g * x)) / totalA) | 0),
            r: clampByte((((lhsR * y) + (rhsR * z) + (blendColor.r * x)) / totalA) | 0),
            a: clampByte(y + rhsA),
        };
    }

    function cloudNoise(ix: number, iy: number, x: number, y: number, seed: number) {
        const u = perlinFade(x);
        const v = perlinFade(y);
        const a = perlinPermuteLookup[(ix + seed) & 511] + iy;
        const aa = perlinPermuteLookup[a & 511];
        const ab = perlinPermuteLookup[(a + 1) & 511];
        const b = perlinPermuteLookup[(ix + 1 + seed) & 511] + iy;
        const ba = perlinPermuteLookup[b & 511];
        const bb = perlinPermuteLookup[(b + 1) & 511];

        const gradAA = perlinGrad(perlinPermuteLookup[aa & 511], x, y);
        const gradBA = perlinGrad(perlinPermuteLookup[ba & 511], x - 1, y);
        const edge1 = perlinLerp(gradAA, gradBA, u);
        const gradAB = perlinGrad(perlinPermuteLookup[ab & 511], x, y - 1);
        const gradBB = perlinGrad(perlinPermuteLookup[bb & 511], x - 1, y - 1);
        const edge2 = perlinLerp(gradAB, gradBB, u);
        return perlinLerp(edge1, edge2, v);
    }

    function applyCloudsTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const scale = clampNumber(Math.trunc(toFiniteNumber(operation.cloudsScale ?? 250, 250)), 2, 1000);
        const power = clampNumber(toFiniteNumber(operation.cloudsPower ?? 0.5, 0.5), 0, 1);
        const seed = clampNumber(Math.trunc(toFiniteNumber(operation.cloudsSeed ?? 0, 0)), 0, 255);
        const blendMode = clampNumber(Math.trunc(toFiniteNumber(operation.cloudsBlendMode ?? 0, 0)), 0, cloudsBlendModes.length - 1);
        const fromOpacity = clampNumber(toFiniteNumber(operation.cloudsColorFromOpacity ?? 100, 100), 0, 100) / 100;
        const toOpacity = clampNumber(toFiniteNumber(operation.cloudsColorToOpacity ?? 100, 100), 0, 100) / 100;
        const colorFrom = parseHexColor(operation.cloudsColorFrom, { r: 0, g: 0, b: 0, a: 255 });
        const colorTo = parseHexColor(operation.cloudsColorTo, { r: 255, g: 255, b: 255, a: 255 });

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);

        for (let y = 0; y < height; y += 1) {
            const dy = 2 * y - height;
            for (let x = 0; x < width; x += 1) {
                const idx = ((y * width + x) * 4) | 0;
                const dx = 2 * x - width;
                let val = 0;
                let mult = 1;
                let div = scale;

                for (let i = 0; i < 12 && mult > 0.03 && div > 0; i += 1) {
                    const dxrWhole = 65536 + (dx / div);
                    const dyrWhole = 65536 + (dy / div);
                    const dxd = Math.trunc(dxrWhole);
                    const dyd = Math.trunc(dyrWhole);
                    const dxr = dxrWhole - dxd;
                    const dyr = dyrWhole - dyd;
                    const noise = cloudNoise(dxd & 0xff, dyd & 0xff, dxr, dyr, seed ^ i);
                    val += noise * mult;
                    div = Math.trunc(div / 2);
                    mult *= power;
                }

                const t = clampNumber((val + 1) / 2, 0, 1);
                const cloudR = clampByte(perlinLerp(colorFrom.r, colorTo.r, t));
                const cloudG = clampByte(perlinLerp(colorFrom.g, colorTo.g, t));
                const cloudB = clampByte(perlinLerp(colorFrom.b, colorTo.b, t));
                const cloudA = clampByte(perlinLerp(colorFrom.a * fromOpacity, colorTo.a * toOpacity, t));

                if (blendMode === 0) {
                    outputData[idx] = cloudB;
                    outputData[idx + 1] = cloudG;
                    outputData[idx + 2] = cloudR;
                    outputData[idx + 3] = cloudA;
                } else {
                    const srcB = srcData[idx];
                    const srcG = srcData[idx + 1];
                    const srcR = srcData[idx + 2];
                    const srcA = srcData[idx + 3];
                    const blended = blendTwoLayersWithBlendMode(
                        blendMode,
                        cloudB,
                        cloudG,
                        cloudR,
                        cloudA,
                        srcB,
                        srcG,
                        srcR,
                        srcA,
                    );
                    outputData[idx] = blended.b;
                    outputData[idx + 1] = blended.g;
                    outputData[idx + 2] = blended.r;
                    outputData[idx + 3] = blended.a;
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function applyTurbulenceTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const octaves = clampNumber(Math.trunc(toFiniteNumber(operation.turbulenceOctaves ?? 4, 4)), 1, 15);
        const period = clampNumber(toFiniteNumber(operation.turbulencePeriod ?? 100, 100), 0.1, 1024);
        const size = clampNumber(Math.trunc(toFiniteNumber(operation.turbulenceSize ?? 4096, 4096)), 1, 4096);
        const noiseType = clampNumber(Math.trunc(toFiniteNumber(operation.turbulenceNoiseType ?? 1, 1)), 0, turbulenceNoiseTypes.length - 1);
        const blendMode = clampNumber(Math.trunc(toFiniteNumber(operation.turbulenceBlendMode ?? 0, 0)), 0, cloudsBlendModes.length - 1);

        const srcCtx = getCanvas2d(canvas);
        const srcData = srcCtx.getImageData(0, 0, width, height).data;
        const outputData = new Uint8ClampedArray(srcData.length);
        const baseFrequency = period / Math.max(1, size);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                const idx = ((y * width + x) * 4) | 0;

                let sum = 0;
                let amp = 1;
                let ampSum = 0;
                let freq = 1;
                const nx = x * baseFrequency;
                const ny = y * baseFrequency;

                for (let octave = 0; octave < octaves; octave += 1) {
                    let n = perlinNoise2dSingle(nx * freq, ny * freq, (octave * 37) & 255);
                    if (noiseType === 1) {
                        n = Math.abs(n) * 2 - 1;
                    }
                    sum += n * amp;
                    ampSum += amp;
                    amp *= 0.5;
                    freq *= 2;
                }

                const normalized = clampNumber(((sum / Math.max(0.0001, ampSum)) + 1) * 0.5, 0, 1);
                const value = clampByte(normalized * 255);

                if (blendMode === 0) {
                    outputData[idx] = value;
                    outputData[idx + 1] = value;
                    outputData[idx + 2] = value;
                    outputData[idx + 3] = 255;
                } else {
                    const blended = blendTwoLayersWithBlendMode(
                        blendMode,
                        value,
                        value,
                        value,
                        255,
                        srcData[idx],
                        srcData[idx + 1],
                        srcData[idx + 2],
                        srcData[idx + 3],
                    );
                    outputData[idx] = blended.b;
                    outputData[idx + 1] = blended.g;
                    outputData[idx + 2] = blended.r;
                    outputData[idx + 3] = blended.a;
                }
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    const juliaLog2_10000 = Math.log(10000);
    function juliaIterate(x: number, y: number, r: number, i: number) {
        let c = 0;
        let xx = x;
        let yy = y;
        while (c < 256 && (xx * xx + yy * yy) < 10000) {
            const t = xx;
            xx = xx * xx - yy * yy + r;
            yy = 2 * t * yy + i;
            c += 1;
        }
        return c - 2 + ((2 * juliaLog2_10000) / Math.log(xx * xx + yy * yy));
    }

    function applyJuliaFractalTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const factor = clampNumber(toFiniteNumber(operation.juliaFactor ?? 4, 4), 1, 10);
        const zoom = clampNumber(toFiniteNumber(operation.juliaZoom ?? 1, 1), 0.1, 50);
        const angle = clampNumber(toFiniteNumber(operation.juliaAngle ?? 0, 0), -180, 180);
        const quality = clampNumber(Math.trunc(toFiniteNumber(operation.juliaQuality ?? 2, 2)), 1, 5);
        const blendMode = clampNumber(Math.trunc(toFiniteNumber(operation.juliaBlendMode ?? 0, 0)), 0, cloudsBlendModes.length - 1);
        const angleTheta = (angle * Math.PI * 2) / 360.0;
        const invH = 1.0 / height;
        const invZoom = 1.0 / zoom;
        const invQuality = 1.0 / quality;
        const aspect = height / width;
        const count = quality * quality + 1;
        const invCount = 1.0 / count;
        const jr = 0.3125;
        const ji = 0.03;

        const outputData = new Uint8ClampedArray(width * height * 4);
        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                let r = 0;
                let g = 0;
                let b = 0;
                let a = 0;
                for (let i = 0; i < count; i += 1) {
                    const u = (2.0 * x - width + (i * invCount)) * invH;
                    const v = (2.0 * y - height + ((i * invQuality) % 1)) * invH;
                    const radius = Math.sqrt((u * u) + (v * v));
                    const theta = Math.atan2(v, u);
                    const thetaP = theta + angleTheta;
                    const uP = radius * Math.cos(thetaP);
                    const vP = radius * Math.sin(thetaP);
                    const jX = (uP - vP * aspect) * invZoom;
                    const jY = (vP + uP * aspect) * invZoom;
                    const j = juliaIterate(jX, jY, jr, ji);
                    const c = factor * j;
                    b += clampByte(c - 768);
                    g += clampByte(c - 512);
                    r += clampByte(c - 256);
                    a += clampByte(c - 0);
                }
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = clampByte(b / count);
                outputData[idx + 1] = clampByte(g / count);
                outputData[idx + 2] = clampByte(r / count);
                outputData[idx + 3] = clampByte(a / count);
            }
        }

        if (blendMode !== 0) {
            const srcCtx = getCanvas2d(canvas);
            const srcData = srcCtx.getImageData(0, 0, width, height).data;
            for (let i = 0; i < width * height; i += 1) {
                const idx = i * 4;
                const blended = blendTwoLayersWithBlendMode(
                    blendMode,
                    outputData[idx],
                    outputData[idx + 1],
                    outputData[idx + 2],
                    outputData[idx + 3],
                    srcData[idx],
                    srcData[idx + 1],
                    srcData[idx + 2],
                    srcData[idx + 3],
                );
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    const mandelbrotZoomFactor = 20.0;
    const mandelbrotMax = 100000;
    const mandelbrotInvLogMax = 1.0 / Math.log(mandelbrotMax);
    function mandelbrotIterate(r: number, i: number, factor: number) {
        let c = 0;
        let x = 0;
        let y = 0;
        while ((c * factor) < 1024 && ((x * x) + (y * y)) < mandelbrotMax) {
            const t = x;
            x = x * x - y * y + r;
            y = 2 * t * y + i;
            c += 1;
        }
        return c - Math.log(y * y + x * x) * mandelbrotInvLogMax;
    }

    function applyMandelbrotFractalTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const factor = clampNumber(Math.trunc(toFiniteNumber(operation.mandelbrotFactor ?? 1, 1)), 1, 10);
        const zoom = 1 + mandelbrotZoomFactor * clampNumber(toFiniteNumber(operation.mandelbrotZoom ?? 10, 10), 0, 100);
        const angle = clampNumber(toFiniteNumber(operation.mandelbrotAngle ?? 0, 0), -180, 180);
        const quality = clampNumber(Math.trunc(toFiniteNumber(operation.mandelbrotQuality ?? 2, 2)), 1, 5);
        const invert = operation.mandelbrotInvert ?? false;
        const blendMode = clampNumber(Math.trunc(toFiniteNumber(operation.mandelbrotBlendMode ?? 0, 0)), 0, cloudsBlendModes.length - 1);
        const angleTheta = (angle * 2 * Math.PI) / 360;
        const invH = 1.0 / height;
        const invZoom = 1.0 / zoom;
        const invQuality = 1.0 / quality;
        const count = quality * quality + 1;
        const invCount = 1.0 / count;
        const xOffset = -0.7;
        const yOffset = -0.29;

        const outputData = new Uint8ClampedArray(width * height * 4);
        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                let r = 0;
                let g = 0;
                let b = 0;
                let a = 0;
                for (let i = 0; i < count; i += 1) {
                    const u = (2.0 * x - width + (i * invCount)) * invH;
                    const v = (2.0 * y - height + ((i * invQuality) % 1)) * invH;
                    const radius = Math.sqrt((u * u) + (v * v));
                    const theta = Math.atan2(v, u);
                    const thetaP = theta + angleTheta;
                    const uP = radius * Math.cos(thetaP);
                    const vP = radius * Math.sin(thetaP);
                    const m = mandelbrotIterate((uP * invZoom) + xOffset, (vP * invZoom) + yOffset, factor);
                    const c = 64 + factor * m;
                    r += clampByte(c - 768);
                    g += clampByte(c - 512);
                    b += clampByte(c - 256);
                    a += clampByte(c - 0);
                }
                let outB = clampByte(b / count);
                let outG = clampByte(g / count);
                let outR = clampByte(r / count);
                if (invert) {
                    outB = 255 - outB;
                    outG = 255 - outG;
                    outR = 255 - outR;
                }
                const idx = ((y * width + x) * 4) | 0;
                outputData[idx] = outB;
                outputData[idx + 1] = outG;
                outputData[idx + 2] = outR;
                outputData[idx + 3] = clampByte(a / count);
            }
        }

        if (blendMode !== 0) {
            const srcCtx = getCanvas2d(canvas);
            const srcData = srcCtx.getImageData(0, 0, width, height).data;
            for (let i = 0; i < width * height; i += 1) {
                const idx = i * 4;
                const blended = blendTwoLayersWithBlendMode(
                    blendMode,
                    outputData[idx],
                    outputData[idx + 1],
                    outputData[idx + 2],
                    outputData[idx + 3],
                    srcData[idx],
                    srcData[idx + 1],
                    srcData[idx + 2],
                    srcData[idx + 3],
                );
                outputData[idx] = blended.b;
                outputData[idx + 1] = blended.g;
                outputData[idx + 2] = blended.r;
                outputData[idx + 3] = blended.a;
            }
        }

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(outputData, width, height), 0, 0);
        return output;
    }

    function srgbToLinear(value: number) {
        if (value <= 0.04045) return value / 12.92;
        return Math.pow((value + 0.055) / 1.055, 2.4);
    }

    function linearToSrgb(value: number) {
        if (value <= 0.0031308) return value * 12.92;
        return 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
    }

    function applyVignetteTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const width = canvas.width;
        const height = canvas.height;
        const offsetX = clampNumber(toFiniteNumber(operation.vignetteOffsetX ?? 0, 0), -1, 1);
        const offsetY = clampNumber(toFiniteNumber(operation.vignetteOffsetY ?? 0, 0), -1, 1);
        const radiusScale = clampNumber(toFiniteNumber(operation.vignetteRadius ?? 0.5, 0.5), 0.1, 4);
        const amount = clampNumber(toFiniteNumber(operation.vignetteAmount ?? 1, 1), 0, 1);
        const amount1 = 1 - amount;

        const xCenterOffset = width * (1 + offsetX) * 0.5;
        const yCenterOffset = height * (1 + offsetY) * 0.5;
        let radius = Math.max(width, height) * 0.5;
        radius *= radiusScale;
        radius *= radius;
        const radiusR = Math.PI / (8 * radius);

        const srcCtx = getCanvas2d(canvas);
        const imageData = srcCtx.getImageData(0, 0, width, height);
        const data = imageData.data;

        const pixelCount = width * height;
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const x = i % width;
            const y = (i / width) | 0;
            const iy = y - yCenterOffset;
            const ix = x - xCenterOffset;
            const d = ((iy * iy) + (ix * ix)) * radiusR;
            let factor = Math.cos(d);
            if (factor <= 0 || d > Math.PI) {
                factor = amount1;
            } else {
                factor = factor * factor;
                factor = factor * factor;
                factor = amount1 + (amount * factor);
            }

            const bLin = srgbToLinear(data[base] / 255);
            const gLin = srgbToLinear(data[base + 1] / 255);
            const rLin = srgbToLinear(data[base + 2] / 255);
            data[base] = clampByte(255 * linearToSrgb(clampNumber(bLin * factor, 0, 1)));
            data[base + 1] = clampByte(255 * linearToSrgb(clampNumber(gLin * factor, 0, 1)));
            data[base + 2] = clampByte(255 * linearToSrgb(clampNumber(rLin * factor, 0, 1)));
        }

        srcCtx.putImageData(imageData, 0, 0);
        return canvas;
    }

    function paintNetGetIntensityByte(blue: number, green: number, red: number) {
        return ((7471 * blue + 38470 * green + 19595 * red) >> 16) & 0xff;
    }

    function paintNetFastScaleByteByByte(a: number, b: number) {
        const r1 = (a * b) + 0x80;
        return ((r1 >> 8) + r1) >> 8;
    }

    function createPaintNetBrightnessContrastTable(brightness: number, contrast: number) {
        const rgbTable = new Uint8Array(65536);
        const clampedBrightness = clampNumber(Math.trunc(brightness), -100, 100);
        const clampedContrast = clampNumber(Math.trunc(contrast), -100, 100);

        let multiply = 1;
        let divide = 1;
        if (clampedContrast < 0) {
            multiply = clampedContrast + 100;
            divide = 100;
        } else if (clampedContrast > 0) {
            multiply = 100;
            divide = 100 - clampedContrast;
        }

        if (divide === 0) {
            for (let intensity = 0; intensity < 256; intensity += 1) {
                rgbTable[intensity] = (intensity + clampedBrightness < 128) ? 0 : 255;
            }
        } else if (divide === 100) {
            for (let intensity = 0; intensity < 256; intensity += 1) {
                const shift = (((intensity - 127) * multiply) / divide + 127 - intensity + clampedBrightness) | 0;
                const shiftIndex = intensity * 256;
                for (let col = 0; col < 256; col += 1) {
                    rgbTable[shiftIndex + col] = clampByte(col + shift);
                }
            }
        } else {
            for (let intensity = 0; intensity < 256; intensity += 1) {
                const shift = (((intensity - 127 + clampedBrightness) * multiply) / divide + 127 - intensity) | 0;
                const shiftIndex = intensity * 256;
                for (let col = 0; col < 256; col += 1) {
                    rgbTable[shiftIndex + col] = clampByte(col + shift);
                }
            }
        }

        return { rgbTable, divide };
    }

    function applyPaintNetBrightnessContrastToPixels(data: Uint8ClampedArray, brightness: number, contrast: number) {
        const { rgbTable, divide } = createPaintNetBrightnessContrastTable(brightness, contrast);
        const pixelCount = (data.length / 4) | 0;

        if (divide === 0) {
            for (let i = 0; i < pixelCount; i += 1) {
                const base = i * 4;
                const intensity = paintNetGetIntensityByte(data[base], data[base + 1], data[base + 2]);
                const c = rgbTable[intensity];
                data[base] = c;
                data[base + 1] = c;
                data[base + 2] = c;
            }
            return;
        }

        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const intensity = paintNetGetIntensityByte(data[base], data[base + 1], data[base + 2]);
            const shiftIndex = intensity * 256;
            data[base + 2] = rgbTable[shiftIndex + data[base + 2]];
            data[base + 1] = rgbTable[shiftIndex + data[base + 1]];
            data[base] = rgbTable[shiftIndex + data[base]];
        }
    }

    function createPaintNetGaussianBlurRow(radius: number) {
        const size = 1 + (radius * 2);
        const weights = new Int32Array(size);
        for (let i = 0; i <= radius; i += 1) {
            const w = 16 * (i + 1);
            weights[i] = w;
            weights[size - i - 1] = w;
        }
        return weights;
    }

    function applyPaintNetGaussianBlurPixels(sourceData: Uint8ClampedArray, width: number, height: number, radius: number) {
        if (radius <= 0) return new Uint8ClampedArray(sourceData);

        const weights = createPaintNetGaussianBlurRow(radius);
        const wlen = weights.length;
        const output = new Uint8ClampedArray(sourceData.length);

        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                let waSum = 0;
                let wcSum = 0;
                let aSum = 0;
                let bSum = 0;
                let gSum = 0;
                let rSum = 0;

                for (let wx = 0; wx < wlen; wx += 1) {
                    const srcX = x + wx - radius;
                    if (srcX < 0 || srcX >= width) continue;

                    let waLocal = 0;
                    let wcLocal = 0;
                    let aLocal = 0;
                    let bLocal = 0;
                    let gLocal = 0;
                    let rLocal = 0;

                    for (let wy = 0; wy < wlen; wy += 1) {
                        const srcY = y + wy - radius;
                        if (srcY < 0 || srcY >= height) continue;

                        const idx = ((srcY * width + srcX) * 4) | 0;
                        const blue = sourceData[idx];
                        const green = sourceData[idx + 1];
                        const red = sourceData[idx + 2];
                        const alpha = sourceData[idx + 3];

                        const wp = weights[wy];
                        waLocal += wp;
                        let wpAlpha = wp * (alpha + (alpha >> 7));
                        wcLocal += wpAlpha;
                        wpAlpha >>= 8;

                        aLocal += wpAlpha * alpha;
                        bLocal += wpAlpha * blue;
                        gLocal += wpAlpha * green;
                        rLocal += wpAlpha * red;
                    }

                    const wwx = weights[wx];
                    waSum += wwx * waLocal;
                    wcSum += wwx * wcLocal;
                    aSum += wwx * aLocal;
                    bSum += wwx * bLocal;
                    gSum += wwx * gLocal;
                    rSum += wwx * rLocal;
                }

                wcSum = Math.trunc(wcSum / 256);
                const outIdx = ((y * width + x) * 4) | 0;
                if (waSum === 0 || wcSum === 0) {
                    output[outIdx] = 0;
                    output[outIdx + 1] = 0;
                    output[outIdx + 2] = 0;
                    output[outIdx + 3] = 0;
                } else {
                    output[outIdx + 3] = clampByte((aSum / waSum) | 0);
                    output[outIdx] = clampByte((bSum / wcSum) | 0);
                    output[outIdx + 1] = clampByte((gSum / wcSum) | 0);
                    output[outIdx + 2] = clampByte((rSum / wcSum) | 0);
                }
            }
        }

        return output;
    }

    function paintNetScreenBlendPixel(lhsBlue: number, lhsGreen: number, lhsRed: number, lhsAlpha: number, rhsBlue: number, rhsGreen: number, rhsRed: number, rhsAlpha: number) {
        const y = paintNetFastScaleByteByByte(lhsAlpha, 255 - rhsAlpha);
        const totalA = y + rhsAlpha;
        if (totalA === 0) return { b: 0, g: 0, r: 0, a: 0 };

        const fB = rhsBlue + lhsBlue - paintNetFastScaleByteByByte(rhsBlue, lhsBlue);
        const fG = rhsGreen + lhsGreen - paintNetFastScaleByteByByte(rhsGreen, lhsGreen);
        const fR = rhsRed + lhsRed - paintNetFastScaleByteByByte(rhsRed, lhsRed);

        const x = paintNetFastScaleByteByByte(lhsAlpha, rhsAlpha);
        const z = rhsAlpha - x;

        const blue = (((lhsBlue * y) + (rhsBlue * z) + (fB * x)) / totalA) | 0;
        const green = (((lhsGreen * y) + (rhsGreen * z) + (fG * x)) / totalA) | 0;
        const red = (((lhsRed * y) + (rhsRed * z) + (fR * x)) / totalA) | 0;

        return {
            b: clampByte(blue),
            g: clampByte(green),
            r: clampByte(red),
            a: clampByte(totalA)
        };
    }

    function applyPaintNetScreenBlend(lhsData: Uint8ClampedArray, rhsData: Uint8ClampedArray) {
        const output = new Uint8ClampedArray(lhsData.length);
        const pixelCount = (lhsData.length / 4) | 0;
        for (let i = 0; i < pixelCount; i += 1) {
            const base = i * 4;
            const blended = paintNetScreenBlendPixel(
                lhsData[base],
                lhsData[base + 1],
                lhsData[base + 2],
                lhsData[base + 3],
                rhsData[base],
                rhsData[base + 1],
                rhsData[base + 2],
                rhsData[base + 3]
            );
            output[base] = blended.b;
            output[base + 1] = blended.g;
            output[base + 2] = blended.r;
            output[base + 3] = blended.a;
        }
        return output;
    }

    function applyGlowTransform(canvas: HTMLCanvasElement, operation: TransformOperation) {
        const glowRadius = clampNumber(toFiniteNumber(operation.glowRadius ?? 6, 6), 1, 20);
        const glowBrightness = clampNumber(toFiniteNumber(operation.glowBrightness ?? 10, 10), -100, 100);
        const glowContrast = clampNumber(toFiniteNumber(operation.glowContrast ?? 10, 10), -100, 100);
        const width = canvas.width;
        const height = canvas.height;

        const srcCtx = getCanvas2d(canvas);
        const srcImageData = srcCtx.getImageData(0, 0, width, height);
        const blurredData = applyPaintNetGaussianBlurPixels(srcImageData.data, width, height, glowRadius);
        applyPaintNetBrightnessContrastToPixels(blurredData, glowBrightness, glowContrast);
        const blendedData = applyPaintNetScreenBlend(blurredData, srcImageData.data);

        const output = createCanvas(width, height);
        const outCtx = getCanvas2d(output);
        outCtx.putImageData(new ImageData(blendedData, width, height), 0, 0);
        return output;
    }

    async function applyTransformPipeline(source: string, operations: TransformOperation[]) {
        const image = await loadImageElement(source);
        const width = image.naturalWidth || image.width;
        const height = image.naturalHeight || image.height;
        if (width <= 0 || height <= 0) {
            throw new Error('Image dimensions are invalid for transformation.');
        }

        let working = createCanvas(width, height);
        const workingCtx = getCanvas2d(working);
        workingCtx.clearRect(0, 0, width, height);
        workingCtx.drawImage(image, 0, 0, width, height);

        for (const operation of operations) {
            if (operation.type === 'rotate') {
                working = applyRotateTransform(working, operation);
                continue;
            }
            if (operation.type === 'scale') {
                working = applyScaleTransform(working, operation);
                continue;
            }
            if (operation.type === 'shift') {
                working = applyShiftTransform(working, operation);
                continue;
            }
            if (operation.type === 'tile') {
                working = applyTileTransform(working, operation);
                continue;
            }
            if (operation.type === 'blur') {
                working = applyBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'gaussianBlur') {
                working = applyGaussianBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'motionBlur') {
                working = applyMotionBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'radialBlur') {
                working = applyRadialBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'zoomBlur') {
                working = applyZoomBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'medianBlur') {
                working = applyMedianBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'surfaceBlur') {
                working = applySurfaceBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'fragmentBlur') {
                working = applyFragmentBlurTransform(working, operation);
                continue;
            }
            if (operation.type === 'pixelate') {
                working = applyPixelateTransform(working, operation);
                continue;
            }
            if (operation.type === 'crystallize') {
                working = applyCrystallizeTransform(working, operation);
                continue;
            }
            if (operation.type === 'bulge') {
                working = applyBulgeTransform(working, operation);
                continue;
            }
            if (operation.type === 'dents') {
                working = applyDentsTransform(working, operation);
                continue;
            }
            if (operation.type === 'frostedGlass') {
                working = applyFrostedGlassTransform(working, operation);
                continue;
            }
            if (operation.type === 'inkSketch') {
                working = applyInkSketchTransform(working, operation);
                continue;
            }
            if (operation.type === 'oilPainting') {
                working = applyOilPaintingTransform(working, operation);
                continue;
            }
            if (operation.type === 'pencilSketch') {
                working = applyPencilSketchTransform(working, operation);
                continue;
            }
            if (operation.type === 'addNoise') {
                working = applyAddNoiseTransform(working, operation);
                continue;
            }
            if (operation.type === 'reduceNoise') {
                working = applyReduceNoiseTransform(working, operation);
                continue;
            }
            if (operation.type === 'outline') {
                working = applyOutlineTransform(working, operation);
                continue;
            }
            if (operation.type === 'relief') {
                working = applyReliefTransform(working, operation);
                continue;
            }
            if (operation.type === 'softenPortrait') {
                working = applySoftenPortraitTransform(working, operation);
                continue;
            }
            if (operation.type === 'clouds') {
                working = applyCloudsTransform(working, operation);
                continue;
            }
            if (operation.type === 'turbulence') {
                working = applyTurbulenceTransform(working, operation);
                continue;
            }
            if (operation.type === 'juliaFractal') {
                working = applyJuliaFractalTransform(working, operation);
                continue;
            }
            if (operation.type === 'mandelbrotFractal') {
                working = applyMandelbrotFractalTransform(working, operation);
                continue;
            }
            if (operation.type === 'vignette') {
                working = applyVignetteTransform(working, operation);
                continue;
            }
            if (operation.type === 'emboss') {
                working = applyEmbossTransform(working, operation);
                continue;
            }
            if (operation.type === 'glow') {
                working = applyGlowTransform(working, operation);
                continue;
            }
            if (operation.type === 'quantize') {
                working = applyQuantizeTransform(working, operation);
                continue;
            }
            working = applyPixelTransform(working, operation);
        }

        return working.toDataURL('image/png');
    }

    async function refreshTransformPreview() {
        const token = ++transformRenderToken;
        const source = getImage(imgObject, imgProp);
        transformPreviewError = '';

        if (!source || transformOperations.length === 0) {
            transformPreviewDataUrl = '';
            isRenderingTransformPreview = false;
            return;
        }

        if (isAnimatedMediaSource(source)) {
            transformPreviewDataUrl = '';
            transformPreviewError = 'Transform preview only supports still images. Animated media cannot be processed.';
            isRenderingTransformPreview = false;
            return;
        }

        isRenderingTransformPreview = true;
        try {
            const transformed = await applyTransformPipeline(source, transformOperations);
            if (token !== transformRenderToken) return;
            transformPreviewDataUrl = transformed;
        } catch (error: any) {
            if (token !== transformRenderToken) return;
            transformPreviewDataUrl = '';
            transformPreviewError = error?.message || 'Unable to render transform preview.';
        } finally {
            if (token === transformRenderToken) {
                isRenderingTransformPreview = false;
            }
        }
    }

    async function applyTransformations() {
        if (isApplyingTransform || transformOperations.length === 0) return;
        showTransformPreviewInUpload = false;
        const source = getImage(imgObject, imgProp);
        transformPreviewError = '';
        if (!source) {
            transformPreviewError = 'Please set an image before applying transformations.';
            return;
        }
        if (isAnimatedMediaSource(source)) {
            transformPreviewError = 'Transformations only support still images. Animated media cannot be processed.';
            return;
        }

        isApplyingTransform = true;
        try {
            const transformed = await applyTransformPipeline(source, transformOperations);
            transformPreviewDataUrl = transformed;
            setImage(imgObject, imgProp, transformed);
        } catch (error: any) {
            transformPreviewError = error?.message || 'Unable to apply transformations.';
        } finally {
            isApplyingTransform = false;
        }
    }

    async function removeBackground() {
        backgroundRemovalModelError = '';
        if (!backgroundRemovalFeatureEnabled) {
            backgroundRemovalModelError = 'Background removal is unavailable in exported sites.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'Background removal is unavailable.';
            return;
        }
        if (isRunningBackgroundRemoval) return;
        if (!hasBackgroundRemovalModel || !backgroundRemovalModelHandle) {
            backgroundRemovalModelError = 'Model handle is unavailable. Please load the model again.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'Model is not loaded.';
            setBackgroundRemovalModelNotLoaded();
            return;
        }
        const stillValid = await validateBackgroundRemovalModelHandle(backgroundRemovalModelHandle);
        if (!stillValid) {
            backgroundRemovalModelError = 'Model handle is no longer available. Please load the model again.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'Model handle is unavailable.';
            if (backgroundRemovalModelSource === 'handle') {
                await clearBackgroundRemovalModelHandle();
            } else if (backgroundRemovalModelSource === 'cache') {
                await clearBackgroundRemovalCachedModel();
                await refreshBackgroundRemovalCacheIndicator();
            }
            setBackgroundRemovalModelNotLoaded();
            return;
        }

        const currentImageSource = getImage(imgObject, imgProp);
        if (!currentImageSource) {
            backgroundRemovalModelError = 'Please set an image before running background removal.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'No image selected.';
            return;
        }
        if (isAnimatedMediaSource(currentImageSource)) {
            backgroundRemovalModelError = 'Background removal only supports still images. Animated media (GIF/APNG/video) cannot be processed.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'Animated media is not supported.';
            return;
        }

        isRunningBackgroundRemoval = true;
        backgroundRemovalPhase = 'preparing';
        backgroundRemovalStatus = 'Preparing model and image...';
        try {
            const modelFile = await backgroundRemovalModelHandle.getFile();
            if (!modelFile) {
                throw new Error('Unable to read model file.');
            }

            const modelBuffer = await modelFile.arrayBuffer();

            const sourceImage = await loadImageElement(currentImageSource);
            const imageWidth = sourceImage.naturalWidth || sourceImage.width;
            const imageHeight = sourceImage.naturalHeight || sourceImage.height;
            if (imageWidth <= 0 || imageHeight <= 0) {
                throw new Error('Image dimensions are invalid for background removal.');
            }

            const inputData = createBackgroundRemovalInput(sourceImage, backgroundRemovalInputResolution);
            backgroundRemovalPhase = 'inference';
            backgroundRemovalStatus = 'Running BEN2 inference...';
            const maskResult = await runBackgroundRemovalInWorker(modelBuffer, inputData.slice());

            const { mask, width: maskWidth, height: maskHeight } = maskResult;
            backgroundRemovalPhase = 'postprocess';
            backgroundRemovalStatus = 'Applying alpha mask...';
            const normalizedMask = normalizeMask(mask);
            const resizedMask = resizeMaskToImage(normalizedMask, maskWidth, maskHeight, imageWidth, imageHeight);
            const resultImage = applyMaskToImage(sourceImage, resizedMask);
            setImage(imgObject, imgProp, resultImage);
            backgroundRemovalPhase = 'done';
            backgroundRemovalStatus = 'Background removal completed.';
        } catch (error: any) {
            backgroundRemovalModelError = error?.message || 'Background removal failed.';
            backgroundRemovalPhase = 'error';
            backgroundRemovalStatus = 'Background removal failed.';
        } finally {
            isRunningBackgroundRemoval = false;
        }
    }
    
    function drawImage(str: string) {
        drawQueue.push(str);
        if (!isProcessing) {
            processNextImage();
        }
    }

    function processNextImage() {
        const str = drawQueue.shift();
        if (!str) {
            isProcessing = false;
            return;
        } else {
            isProcessing = true;
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext("2d");
            const img = new Image;
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                const imgScale = scale / 100;
                const imgWidth = img.width * imgScale;
                const imgHeight = img.height * imgScale;
                
                canvas.setAttribute('width', imgWidth.toString());
                canvas.setAttribute('height', imgHeight.toString());
                ctx?.drawImage(img, 0, 0, imgWidth, imgHeight);
                try {
                    compressed = canvas.toDataURL("image/webp", quality / 100);
                    if (autoCompressFlag) {
                        autoCompressFlag = false;
                        compressImage();
                    }
                } catch (_error) {
                    // Keep manual compression UI responsive even when export is blocked by source restrictions.
                    compressed = str;
                    autoCompressFlag = false;
                }

                processNextImage();
            }
            img.src = str;
        }
    }
    
    function setImage(obj: CommonImage, str: string, value: string) {
        if (obj) {
            obj[str] = value;
            original = value;
            if (value) {
                drawImage(value);
            } else {
                compressed = '';
            }
            void refreshCropperForCurrentImage();
            void refreshTransformPreview();
        }
    }

    function getUploadPreviewImage() {
        if (isImageSearchAddInProgress) {
            return imageSearchLoadingPreviewUrl;
        }
        const originalImage = getImage(imgObject, imgProp);
        if (!showTransformPreviewInUpload) return originalImage;
        if (transformPreviewDataUrl) return transformPreviewDataUrl;
        return originalImage;
    }

    function toggleTransformImagePreview() {
        showTransformPreviewInUpload = !showTransformPreviewInUpload;
        if (showTransformPreviewInUpload) {
            void refreshTransformPreview();
        }
    }

    function openLargeImagePreview() {
        const source = getUploadPreviewImage();
        if (!source) return;
        showLargeImagePreview = true;
    }

    function closeLargeImagePreview() {
        showLargeImagePreview = false;
    }

    function getImagePreviewClipboardValue() {
        const root = globalThis as any;
        return typeof root[imageUploadPreviewClipboardKey] === 'string' ? root[imageUploadPreviewClipboardKey] : '';
    }

    function setImagePreviewClipboardValue(value: string) {
        const root = globalThis as any;
        root[imageUploadPreviewClipboardKey] = value;
    }

    function getImagePreviewCopySource() {
        const current = String(getImage(imgObject, imgProp) || '').trim();
        if (!current) return '';
        if (current === imageSearchLoadingPreviewUrl) return '';
        return current;
    }

    function canCopyImagePreviewFromContextMenu() {
        return !!getImagePreviewCopySource();
    }

    function canPasteImagePreviewFromContextMenu() {
        return !!String(getImagePreviewClipboardValue() || '').trim();
    }

    function openImagePreviewContextMenu(event: MouseEvent) {
        event.preventDefault();
        event.stopPropagation();
        imagePreviewContextMenuX = Math.max(8, Math.floor(event.clientX));
        imagePreviewContextMenuY = Math.max(8, Math.floor(event.clientY));
        imagePreviewContextMenuOpen = true;
    }

    function closeImagePreviewContextMenu() {
        imagePreviewContextMenuOpen = false;
    }

    function copyImagePreviewFromContextMenu() {
        const source = getImagePreviewCopySource();
        if (!source) return;
        setImagePreviewClipboardValue(source);
        closeImagePreviewContextMenu();
    }

    async function pasteImagePreviewFromContextMenu() {
        const source = String(getImagePreviewClipboardValue() || '').trim();
        if (!source || !imgObject) return;
        if (isImageSearchAddInProgress) {
            cancelActiveImageSearchAddReservation('preview-click');
        }
        if (getUseSavedImage()) {
            setUseSavedImage(false);
        }
        if (imgIsUrl) {
            imgIsUrl = false;
        }
        delete imgObject.imageLink;
        await importImageWithPolicies(source);
        closeImagePreviewContextMenu();
    }

    async function resolveImageSearchExpandedPreviewTarget(result: ImageSearchResult) {
        if (!result) return '';
        if (result.provider === 'wikimedia') {
            const bounded = await resolveWikimediaAddImageTarget(result, false);
            return String(
                bounded.imageUrl
                || result.addPreferredUrl
                || result.imageUrl
                || result.thumbnailUrl
                || '',
            ).trim();
        }
        return String(result.addPreferredUrl || result.imageUrl || result.thumbnailUrl || '').trim();
    }

    async function buildImageSearchExpandedPreviewAttemptSources(result: ImageSearchResult, source: string) {
        const primaryUrl = String(source || '').trim();
        if (!primaryUrl) return [] as string[];
        const sources: string[] = [];
        const pushUnique = (value: string) => {
            const next = String(value || '').trim();
            if (!next || sources.includes(next)) return;
            sources.push(next);
        };

        pushUnique(primaryUrl);

        if (result.provider === 'danbooru') {
            const query = String(imageSearchQuery || imageSearchDraftQuery || '').trim();
            const activeDanbooruPage = Math.max(1, Number(imageSearchStates?.danbooru?.page ?? 1) || 1);
            await ensureRuntimeProxyOrderForSearch('danbooru', query, activeDanbooruPage);

            const customPrefixes = getConfiguredCustomProxyPrefixes();
            for (let i = 0; i < customPrefixes.length; i += 1) {
                pushUnique(buildImageSearchProxyUrl(customPrefixes[i], primaryUrl));
            }

            pushUnique(buildImageSearchProxyUrl(imageSearchApiCorsLolProxyPrefix, primaryUrl));

            const runtimeProxies = (
                Array.isArray(imageSearchRuntimeProxyOrder) && imageSearchRuntimeProxyOrder.length > 0
                    ? imageSearchRuntimeProxyOrder
                    : [imageSearchCloudflareProxyPrefix]
            ).map((entry) => String(entry || '').trim()).filter((entry) => !!entry);
            for (let i = 0; i < runtimeProxies.length; i += 1) {
                pushUnique(buildImageSearchProxyUrl(runtimeProxies[i], primaryUrl));
            }
        }

        return sources;
    }

    async function openImageSearchExpandedPreview(result: ImageSearchResult) {
        const source = await resolveImageSearchExpandedPreviewTarget(result);
        if (!source) return;
        const sources = await buildImageSearchExpandedPreviewAttemptSources(result, source);
        if (sources.length <= 0) return;
        imageSearchExpandedPreviewSources = sources;
        imageSearchExpandedPreviewSourceIndex = 0;
        imageSearchExpandedPreviewUrl = sources[0];
        showImageSearchExpandedPreview = true;
    }

    function handleImageSearchExpandedPreviewError() {
        if (!showImageSearchExpandedPreview) return;
        const nextIndex = imageSearchExpandedPreviewSourceIndex + 1;
        if (nextIndex < imageSearchExpandedPreviewSources.length) {
            imageSearchExpandedPreviewSourceIndex = nextIndex;
            imageSearchExpandedPreviewUrl = imageSearchExpandedPreviewSources[nextIndex];
            return;
        }
        if (imageSearchExpandedPreviewUrl !== imageSearchMissingPreviewDataUrl) {
            imageSearchExpandedPreviewUrl = imageSearchMissingPreviewDataUrl;
        }
    }

    function closeImageSearchExpandedPreview() {
        showImageSearchExpandedPreview = false;
        imageSearchExpandedPreviewUrl = '';
        imageSearchExpandedPreviewSources = [];
        imageSearchExpandedPreviewSourceIndex = 0;
    }

    function openImageSearchResultSource(url?: string) {
        const source = String(url || '').trim();
        if (!source) return;
        window.open(source, '_blank', 'noopener,noreferrer');
    }

    function getImage(obj: CommonImage, str: string) {
        if (!obj) return '';

        const useSavedImageKey = `${str}UseSavedImage`;
        if (obj[useSavedImageKey]) {
            const savedImageIdKey = `${str}SavedImageId`;
            const savedImageId = String(resolveField(obj, savedImageIdKey, obj[savedImageIdKey] ?? '') ?? '').trim();
            if (!savedImageId) return '';
            const savedImage = app.savedImages?.find((item) => item.id === savedImageId);
            return savedImage?.image || '';
        }

        if (obj[str]) {
            return obj[str];
        }
        return '';
    }

    function getUseSavedImageKey() {
        return `${imgProp}UseSavedImage`;
    }

    function getSavedImageIdKey() {
        return `${imgProp}SavedImageId`;
    }

    function getUseSavedImageKeyForProp(prop: string) {
        return `${prop}UseSavedImage`;
    }

    function getSavedImageIdKeyForProp(prop: string) {
        return `${prop}SavedImageId`;
    }

    function getImageUploadRuntimeState() {
        const root = globalThis as any;
        if (!root[imageSearchUploadRuntimeStateKey]) {
            root[imageSearchUploadRuntimeStateKey] = {
                objectIds: new WeakMap<object, string>(),
                nextObjectId: 1,
                reservations: new Map<string, ImageSearchAddReservation>(),
                targets: new Map<string, { obj: CommonImage; prop: string }>(),
            };
        }
        return root[imageSearchUploadRuntimeStateKey] as {
            objectIds: WeakMap<object, string>;
            nextObjectId: number;
            reservations: Map<string, ImageSearchAddReservation>;
            targets: Map<string, { obj: CommonImage; prop: string }>;
        };
    }

    function getImageUploadObjectRuntimeId(target: CommonImage | null | undefined) {
        if (!target || typeof target !== 'object') return '';
        const semanticKeys = ['id', 'parentId', 'rowId', 'scoreId', 'pointId', 'pointTypeId', 'variableId'];
        const semanticParts: string[] = [];
        for (let i = 0; i < semanticKeys.length; i += 1) {
            const key = semanticKeys[i];
            const rawValue = (target as any)[key];
            if (rawValue === undefined || rawValue === null) continue;
            const value = String(rawValue).trim();
            if (!value) continue;
            semanticParts.push(`${key}:${value}`);
        }
        if (semanticParts.length > 0) {
            return `semantic:${semanticParts.join('|')}`;
        }
        const runtimeState = getImageUploadRuntimeState();
        const existing = runtimeState.objectIds.get(target);
        if (existing) return existing;
        const nextId = `iuo-${runtimeState.nextObjectId++}`;
        runtimeState.objectIds.set(target, nextId);
        return nextId;
    }

    function getImageUploadReservationKeyForTarget(target: CommonImage | null | undefined, prop: string) {
        const objectId = getImageUploadObjectRuntimeId(target);
        if (!objectId || !prop) return '';
        return `${objectId}::${prop}`;
    }

    function getCurrentImageUploadReservationKey() {
        return getImageUploadReservationKeyForTarget(imgObject, imgProp);
    }

    function registerImageUploadTarget(key: string, obj: CommonImage | null | undefined, prop: string) {
        if (!key || !obj || !prop) return;
        const runtimeState = getImageUploadRuntimeState();
        runtimeState.targets.set(key, { obj, prop });
    }

    function getRegisteredImageUploadTarget(key: string) {
        if (!key) return null;
        const runtimeState = getImageUploadRuntimeState();
        return runtimeState.targets.get(key) || null;
    }

    function getSharedImageUploadReservation(key: string) {
        if (!key) return null;
        const runtimeState = getImageUploadRuntimeState();
        return runtimeState.reservations.get(key) || null;
    }

    function setSharedImageUploadReservation(key: string, reservation: ImageSearchAddReservation) {
        if (!key) return;
        const runtimeState = getImageUploadRuntimeState();
        runtimeState.reservations.set(key, reservation);
    }

    function clearSharedImageUploadReservation(key: string) {
        if (!key) return;
        const runtimeState = getImageUploadRuntimeState();
        runtimeState.reservations.delete(key);
    }

    function getUseSavedImage() {
        if (!imgObject) return false;
        return !!imgObject[getUseSavedImageKey()];
    }

    function setUseSavedImage(value: boolean) {
        if (!imgObject) return;
        const key = getUseSavedImageKey();
        if (value) {
            imgObject[key] = true;
            const savedKey = getSavedImageIdKey();
            if (typeof imgObject[savedKey] === 'undefined') {
                // Ensure downstream style derivations subscribe to this field even in expression-only mode.
                imgObject[savedKey] = '';
            }
        } else {
            delete imgObject[key];
        }
        void refreshCropperForCurrentImage();
        void refreshTransformPreview();
    }

    function getSavedImageIdValue() {
        if (!imgObject) return '';
        return imgObject[getSavedImageIdKey()] ?? '';
    }

    function setSavedImageIdValue(value: string) {
        if (!imgObject) return;
        imgObject[getSavedImageIdKey()] = value;
        void refreshCropperForCurrentImage();
        void refreshTransformPreview();
    }

    function getSavedImageIdExpression() {
        if (!imgObject?.varExpressions) return '';
        return imgObject.varExpressions[getSavedImageIdKey()] ?? '';
    }

    function setSavedImageIdExpression(value: string) {
        if (!imgObject) return;
        const key = getSavedImageIdKey();
        const nextVarExpressions = (imgObject.varExpressions && typeof imgObject.varExpressions === 'object')
            ? { ...imgObject.varExpressions }
            : {};
        if (value) nextVarExpressions[key] = value;
        else delete nextVarExpressions[key];
        if (Object.keys(nextVarExpressions).length > 0) imgObject.varExpressions = nextVarExpressions;
        else delete imgObject.varExpressions;

        if (typeof imgObject[key] === 'undefined') {
            // Expression-only usage can otherwise miss initial reactivity in style previews.
            imgObject[key] = '';
        } else {
            // Touch the field so Svelte tracks the dependency change when only expression mutates.
            imgObject[key] = `${imgObject[key] ?? ''}`;
        }
        void refreshCropperForCurrentImage();
        void refreshTransformPreview();
    }

    function normalizeImageSearchUrl(value: unknown, baseUrl = '') {
        if (typeof value !== 'string') return '';
        const trimmed = value.trim();
        if (!trimmed) return '';
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        if (trimmed.startsWith('//')) return `https:${trimmed}`;
        if (baseUrl) {
            try {
                return new URL(trimmed, baseUrl).toString();
            } catch (_error) {
                return trimmed;
            }
        }
        return trimmed;
    }

    function stripHtmlTags(value: string) {
        return value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    }

    function providerRequiresImageSearchAuth(provider: ImageSearchProviderId) {
        return provider === 'danbooru' || provider === 'civitai';
    }

    function providerRequiresImageSearchQuery(provider: ImageSearchProviderId) {
        return provider !== 'picsum';
    }

    function parseKeyValueQueryText(value: string) {
        const text = value.trim();
        if (!text) return new URLSearchParams();
        const prefixed = text.startsWith('?') || text.startsWith('&') ? text.slice(1) : text;
        return new URLSearchParams(prefixed);
    }

    function extractDanbooruCredentialsFromText(value: string) {
        const text = value.trim();
        if (!text) return { login: '', apiKey: '' };
        if (!(text.includes('login=') || text.includes('api_key='))) {
            return { login: '', apiKey: '' };
        }
        const params = parseKeyValueQueryText(text);
        return {
            login: params.get('login')?.trim() || '',
            apiKey: params.get('api_key')?.trim() || '',
        };
    }

    function normalizeDanbooruCredentialPair(rawUserInput: string, rawKeyInput: string) {
        const rawUser = String(rawUserInput || '').trim();
        const rawKey = String(rawKeyInput || '').trim();

        const fromUser = extractDanbooruCredentialsFromText(rawUser);
        const fromKey = extractDanbooruCredentialsFromText(rawKey);
        const parsedLogin = fromUser.login || fromKey.login;
        const parsedApiKey = fromUser.apiKey || fromKey.apiKey;
        if (parsedLogin || parsedApiKey) {
            return {
                username: parsedLogin || rawUser,
                apiKey: parsedApiKey || rawKey,
            };
        }

        // Accept "login:apikey" format in either field.
        const combined = rawUser || rawKey;
        if (combined.includes(':')) {
            const parts = combined.split(':');
            if (parts.length >= 2) {
                const login = parts[0].trim();
                const apiKey = parts.slice(1).join(':').trim();
                if (login && apiKey) {
                    return { username: login, apiKey };
                }
            }
        }

        return { username: rawUser, apiKey: rawKey };
    }

    function normalizeCivitaiApiKey(value: string) {
        let token = String(value || '').trim();
        if (!token) return '';
        token = token.replace(/^authorization\s*:\s*/i, '').trim();
        token = token.replace(/^bearer\s+/i, '').trim();
        return token;
    }

    function normalizeActiveProviderCredentialInputs() {
        if (imageSearchActiveProvider === 'danbooru') {
            const normalized = normalizeDanbooruCredentialPair(danbooruUsername, danbooruApiKey);
            danbooruUsername = normalized.username;
            danbooruApiKey = normalized.apiKey;
            return;
        }
        if (imageSearchActiveProvider === 'civitai') {
            civitaiApiKey = normalizeCivitaiApiKey(civitaiApiKey);
        }
    }

    function hasImageSearchCredentials(provider: ImageSearchProviderId) {
        if (provider === 'danbooru') {
            return !!danbooruUsername.trim() && !!danbooruApiKey.trim();
        }
        if (provider === 'civitai') {
            return !!civitaiApiKey.trim();
        }
        return true;
    }

    function getImageSearchProviderLabel(provider: ImageSearchProviderId) {
        const found = imageSearchProviders.find((entry) => entry.id === provider);
        return found?.label || provider;
    }

    function clearDanbooruCredentialsInMemory() {
        danbooruUsername = '';
        danbooruApiKey = '';
        danbooruUsernameDraft = '';
        danbooruApiKeyDraft = '';
    }

    function clearCivitaiCredentialsInMemory() {
        civitaiApiKey = '';
        civitaiApiKeyDraft = '';
    }

    function openImageSearchSettingsMenu() {
        imageSearchSettingsMenuOpen = true;
    }

    function closeImageSearchSettingsMenu() {
        imageSearchSettingsMenuOpen = false;
    }

    function clearSavedImageSearchCredentials(scope: 'all' | 'current') {
        if (scope === 'all') {
            clearDanbooruCredentialsInMemory();
            clearCivitaiCredentialsInMemory();
            try {
                localStorage.removeItem(imageSearchCredentialsStorageKey);
            } catch (_error) {
                // Ignore storage failures.
            }
            imageSearchCredentialStatus = 'Cleared saved credentials for all providers.';
            closeImageSearchSettingsMenu();
            return;
        }

        if (imageSearchActiveProvider === 'danbooru' || imageSearchActiveProvider === 'civitai') {
            if (imageSearchActiveProvider === 'danbooru') {
                clearDanbooruCredentialsInMemory();
            } else {
                clearCivitaiCredentialsInMemory();
            }
            try {
                const raw = localStorage.getItem(imageSearchCredentialsStorageKey);
                if (!raw) {
                    localStorage.removeItem(imageSearchCredentialsStorageKey);
                } else {
                    const parsed = JSON.parse(raw);
                    if (!parsed || typeof parsed !== 'object') {
                        localStorage.removeItem(imageSearchCredentialsStorageKey);
                    } else {
                        if (imageSearchActiveProvider === 'danbooru') {
                            delete parsed.danbooruUsername;
                            delete parsed.danbooruApiKey;
                        } else if (imageSearchActiveProvider === 'civitai') {
                            delete parsed.civitaiApiKey;
                        }
                        if (Object.keys(parsed).length === 0) {
                            localStorage.removeItem(imageSearchCredentialsStorageKey);
                        } else {
                            localStorage.setItem(imageSearchCredentialsStorageKey, JSON.stringify(parsed));
                        }
                    }
                }
            } catch (_error) {
                // Ignore storage failures.
            }
            imageSearchCredentialStatus = `Cleared saved credentials for ${getImageSearchProviderLabel(imageSearchActiveProvider)}.`;
        } else {
            imageSearchCredentialStatus = `${getImageSearchProviderLabel(imageSearchActiveProvider)} has no saved credentials to clear.`;
        }

        closeImageSearchSettingsMenu();
    }

    function restoreImageSearchSettings() {
        try {
            const raw = localStorage.getItem(imageSearchSettingsStorageKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;
            imageSearchShowExplicit = !!parsed?.showExplicit;
            imageSearchAppendNoVideoTag = !!parsed?.appendNoVideoTag;
            if (parsed?.showAttribution === undefined || parsed?.showAttribution === null) {
                imageSearchShowAttribution = true;
            } else {
                imageSearchShowAttribution = !!parsed?.showAttribution;
            }
            imageSearchRetrieveMaxImageSize = !!parsed?.retrieveMaxImageSize;
            const fromArray = Array.isArray(parsed?.customCorsProxies)
                ? parsed.customCorsProxies.map((entry: any) => String(entry ?? '').trim()).filter((entry: string) => !!entry)
                : [];
            const fromLegacySingle = String(parsed?.customCorsProxy ?? '').trim();
            imageSearchCustomCorsProxies = fromArray.length > 0
                ? Array.from(new Set(fromArray))
                : (fromLegacySingle ? [fromLegacySingle] : []);
            imageSearchCustomCorsProxyFirst = !!parsed?.customCorsProxyFirst;
            if (parsed?.enableCorsLolSafeBooruAttempt === undefined || parsed?.enableCorsLolSafeBooruAttempt === null) {
                imageSearchEnableCorsLolSafeBooruAttempt = true;
            } else {
                imageSearchEnableCorsLolSafeBooruAttempt = !!parsed?.enableCorsLolSafeBooruAttempt;
            }
        } catch (_error) {
            imageSearchShowExplicit = false;
            imageSearchAppendNoVideoTag = false;
            imageSearchShowAttribution = true;
            imageSearchRetrieveMaxImageSize = false;
            imageSearchCustomCorsProxies = [];
            imageSearchCustomCorsProxyFirst = false;
            imageSearchEnableCorsLolSafeBooruAttempt = true;
        }
    }

    function restoreImageSearchDraftQuery() {
        try {
            const raw = localStorage.getItem(imageSearchDraftQueryStorageKey);
            if (raw === null || raw === undefined) return;
            const text = String(raw);
            imageSearchDraftQuery = text;
            imageSearchQuery = text.trim();
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function restoreImageSearchDisclaimerSeen() {
        try {
            imageSearchDisclaimerSeen = localStorage.getItem(imageSearchDisclaimerSeenStorageKey) === '1';
        } catch (_error) {
            imageSearchDisclaimerSeen = false;
        }
    }

    function acknowledgeImageSearchDisclaimer() {
        imageSearchDisclaimerOpen = false;
        if (imageSearchDisclaimerSeen) return;
        imageSearchDisclaimerSeen = true;
        try {
            localStorage.setItem(imageSearchDisclaimerSeenStorageKey, '1');
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function persistImageSearchDraftQuery() {
        try {
            localStorage.setItem(imageSearchDraftQueryStorageKey, String(imageSearchDraftQuery ?? ''));
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function persistImageSearchSettings() {
        try {
            localStorage.setItem(imageSearchSettingsStorageKey, JSON.stringify({
                showExplicit: !!imageSearchShowExplicit,
                appendNoVideoTag: !!imageSearchAppendNoVideoTag,
                showAttribution: !!imageSearchShowAttribution,
                retrieveMaxImageSize: !!imageSearchRetrieveMaxImageSize,
                customCorsProxies: imageSearchCustomCorsProxies.slice(),
                customCorsProxyFirst: !!imageSearchCustomCorsProxyFirst,
                enableCorsLolSafeBooruAttempt: !!imageSearchEnableCorsLolSafeBooruAttempt,
            }));
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function schedulePersistImageSearchSession() {
        if (typeof localStorage === 'undefined') return;
        if (imageSearchSessionPersistTimer) {
            clearTimeout(imageSearchSessionPersistTimer);
            imageSearchSessionPersistTimer = null;
        }
        imageSearchSessionPersistTimer = setTimeout(() => {
            imageSearchSessionPersistTimer = null;
            try {
                const statesPayload: Record<string, any> = {};
                for (let i = 0; i < imageSearchProviders.length; i += 1) {
                    const providerId = imageSearchProviders[i].id;
                    const state = imageSearchStates[providerId];
                    statesPayload[providerId] = {
                        page: Number(state?.page || 1),
                        lastQuery: String(state?.lastQuery || ''),
                        hasMore: !!state?.hasMore,
                        results: Array.isArray(state?.results) ? state.results : [],
                    };
                }
                localStorage.setItem(imageSearchSessionStorageKey, JSON.stringify({
                    activeProvider: imageSearchActiveProvider,
                    query: String(imageSearchQuery || ''),
                    draftQuery: String(imageSearchDraftQuery || ''),
                    states: statesPayload,
                    displaySrcOverrides: imageSearchDisplaySrcOverrides,
                    danbooruThumbSrc: imageSearchDanbooruThumbSrc,
                    civitaiThumbSrc: imageSearchCivitaiThumbSrc,
                    wikimediaThumbSrc: imageSearchWikimediaThumbSrc,
                    safeBooruThumbSrc: imageSearchSafeBooruThumbSrc,
                }));
            } catch (_error) {
                // Ignore storage failures.
            }
        }, 120);
    }

    function restoreImageSearchSession() {
        try {
            const raw = localStorage.getItem(imageSearchSessionStorageKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;

            const providers = new Set(imageSearchProviders.map((provider) => provider.id));
            const restoredActiveProvider = String(parsed.activeProvider || '').trim() as ImageSearchProviderId;
            if (providers.has(restoredActiveProvider)) {
                imageSearchActiveProvider = restoredActiveProvider;
            }

            if (typeof parsed.query === 'string') {
                imageSearchQuery = parsed.query.trim();
            }
            if (typeof parsed.draftQuery === 'string') {
                imageSearchDraftQuery = parsed.draftQuery;
            }

            const restoredStates = parsed.states && typeof parsed.states === 'object' ? parsed.states : {};
            const nextStates: Record<ImageSearchProviderId, ImageSearchProviderState> = { ...imageSearchStates };
            for (let i = 0; i < imageSearchProviders.length; i += 1) {
                const providerId = imageSearchProviders[i].id;
                const source = restoredStates[providerId];
                if (!source || typeof source !== 'object') continue;
                nextStates[providerId] = {
                    ...nextStates[providerId],
                    page: Number(source.page || 1),
                    lastQuery: String(source.lastQuery || ''),
                    isLoading: false,
                    error: '',
                    hasMore: !!source.hasMore,
                    requestId: 0,
                    results: normalizeImageSearchResults(providerId, Array.isArray(source.results) ? source.results : []),
                };
            }
            imageSearchStates = nextStates;

            if (parsed.displaySrcOverrides && typeof parsed.displaySrcOverrides === 'object') {
                imageSearchDisplaySrcOverrides = parsed.displaySrcOverrides;
            }
            if (parsed.danbooruThumbSrc && typeof parsed.danbooruThumbSrc === 'object') {
                imageSearchDanbooruThumbSrc = parsed.danbooruThumbSrc;
            }
            if (parsed.civitaiThumbSrc && typeof parsed.civitaiThumbSrc === 'object') {
                imageSearchCivitaiThumbSrc = parsed.civitaiThumbSrc;
            }
            if (parsed.wikimediaThumbSrc && typeof parsed.wikimediaThumbSrc === 'object') {
                imageSearchWikimediaThumbSrc = parsed.wikimediaThumbSrc;
            }
            if (parsed.safeBooruThumbSrc && typeof parsed.safeBooruThumbSrc === 'object') {
                imageSearchSafeBooruThumbSrc = parsed.safeBooruThumbSrc;
            }
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function addCustomImageSearchProxy() {
        const next = String(imageSearchCustomCorsProxyDraft || '').trim();
        if (!next) return;
        if (imageSearchCustomCorsProxies.includes(next)) {
            imageSearchCustomCorsProxyDraft = '';
            return;
        }
        imageSearchCustomCorsProxies = [...imageSearchCustomCorsProxies, next];
        imageSearchCustomCorsProxyDraft = '';
        persistImageSearchSettings();
    }

    function removeCustomImageSearchProxy(index: number) {
        if (index < 0 || index >= imageSearchCustomCorsProxies.length) return;
        imageSearchCustomCorsProxies = imageSearchCustomCorsProxies.filter((_, currentIndex) => currentIndex !== index);
        persistImageSearchSettings();
    }

    function restoreImageSearchCredentials() {
        try {
            const raw = localStorage.getItem(imageSearchCredentialsStorageKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;
            const normalized = normalizeDanbooruCredentialPair(
                String(parsed?.danbooruUsername ?? ''),
                String(parsed?.danbooruApiKey ?? ''),
            );
            danbooruUsername = normalized.username;
            danbooruApiKey = normalized.apiKey;
            danbooruUsernameDraft = danbooruUsername;
            danbooruApiKeyDraft = danbooruApiKey;
            civitaiApiKey = normalizeCivitaiApiKey(String(parsed?.civitaiApiKey ?? ''));
            civitaiApiKeyDraft = civitaiApiKey;
            persistImageSearchCredentials();
        } catch (_error) {
            danbooruUsername = '';
            danbooruApiKey = '';
            danbooruUsernameDraft = '';
            danbooruApiKeyDraft = '';
            civitaiApiKey = '';
            civitaiApiKeyDraft = '';
        }
    }

    function persistImageSearchCredentials() {
        try {
            localStorage.setItem(imageSearchCredentialsStorageKey, JSON.stringify({
                danbooruUsername: danbooruUsername.trim(),
                danbooruApiKey: danbooruApiKey.trim(),
                civitaiApiKey: civitaiApiKey.trim(),
            }));
        } catch (_error) {
            // Ignore storage failures.
        }
    }

    function saveActiveProviderImageSearchCredentials() {
        if (imageSearchActiveProvider === 'danbooru') {
            const normalized = normalizeDanbooruCredentialPair(danbooruUsernameDraft, danbooruApiKeyDraft);
            danbooruUsername = normalized.username;
            danbooruApiKey = normalized.apiKey;
            danbooruUsernameDraft = danbooruUsername;
            danbooruApiKeyDraft = danbooruApiKey;
        } else if (imageSearchActiveProvider === 'civitai') {
            civitaiApiKey = normalizeCivitaiApiKey(civitaiApiKeyDraft);
            civitaiApiKeyDraft = civitaiApiKey;
        }
        normalizeActiveProviderCredentialInputs();
        persistImageSearchCredentials();
        imageSearchCredentialStatus = `${getImageSearchProviderLabel(imageSearchActiveProvider)} credentials saved.`;
        const provider = imageSearchActiveProvider;
        const state = imageSearchStates[provider];
        if (state.lastQuery && hasImageSearchCredentials(provider)) {
            void executeImageSearch(provider, state.page || 1, false);
        }
    }

    function getImageSearchCacheTtlMs(provider: ImageSearchProviderId) {
        if (provider === 'pixabay') return imageSearchCachePixabayTtlMs;
        return imageSearchCacheDefaultTtlMs;
    }

    function getImageSearchCacheVariantKey(provider: ImageSearchProviderId) {
        if (provider === 'danbooru') {
            return `exp:${imageSearchShowExplicit ? 1 : 0}|nov:${imageSearchAppendNoVideoTag ? 1 : 0}`;
        }
        if (provider === 'pixabay') {
            return `exp:${imageSearchShowExplicit ? 1 : 0}`;
        }
        if (provider === 'civitai') {
            return `exp:${imageSearchShowExplicit ? 1 : 0}|v:3`;
        }
        return '';
    }

    function buildImageSearchCacheKey(provider: ImageSearchProviderId, query: string, page: number) {
        const normalizedQuery = String(query || '').trim().toLowerCase();
        const normalizedPage = Math.max(1, Math.floor(Number(page || 1)));
        const variantKey = getImageSearchCacheVariantKey(provider);
        return `${provider}::${normalizedPage}::${normalizedQuery}::${variantKey}`;
    }

    function estimateImageSearchCacheEntrySize(value: unknown) {
        try {
            const serialized = JSON.stringify(value);
            if (typeof TextEncoder !== 'undefined') {
                return new TextEncoder().encode(serialized).length;
            }
            return serialized.length * 2;
        } catch (_error) {
            return 0;
        }
    }

    function cloneImageSearchResultsOutput(output: ImageSearchResultsOutput): ImageSearchResultsOutput {
        return JSON.parse(JSON.stringify(output));
    }

    async function openImageSearchCacheDb() {
        return await new Promise<IDBDatabase>((resolve, reject) => {
            const request = indexedDB.open(imageSearchCacheDbName, 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(imageSearchCacheStoreName)) {
                    db.createObjectStore(imageSearchCacheStoreName, { keyPath: 'key' });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function getImageSearchCacheEntry(key: string) {
        if (typeof indexedDB === 'undefined') return null;
        const db = await openImageSearchCacheDb();
        const entry = await new Promise<ImageSearchCacheEntry | null>((resolve, reject) => {
            const tx = db.transaction(imageSearchCacheStoreName, 'readonly');
            const request = tx.objectStore(imageSearchCacheStoreName).get(key);
            request.onsuccess = () => resolve((request.result as ImageSearchCacheEntry | undefined) || null);
            request.onerror = () => reject(request.error);
        });
        db.close();
        return entry;
    }

    async function touchImageSearchCacheEntry(key: string) {
        if (typeof indexedDB === 'undefined') return;
        const existing = await getImageSearchCacheEntry(key);
        if (!existing) return;
        existing.lastAccessAt = Date.now();
        const db = await openImageSearchCacheDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(imageSearchCacheStoreName, 'readwrite');
            tx.objectStore(imageSearchCacheStoreName).put(existing);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function deleteImageSearchCacheEntry(key: string) {
        if (typeof indexedDB === 'undefined') return;
        const db = await openImageSearchCacheDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(imageSearchCacheStoreName, 'readwrite');
            tx.objectStore(imageSearchCacheStoreName).delete(key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function readImageSearchCache(provider: ImageSearchProviderId, query: string, page: number) {
        if (typeof indexedDB === 'undefined') return null;
        const key = buildImageSearchCacheKey(provider, query, page);
        try {
            const entry = await getImageSearchCacheEntry(key);
            if (!entry || !entry.value) return null;
            const now = Date.now();
            const ttlMs = getImageSearchCacheTtlMs(provider);
            const expiredByTime = now > Number(entry.expiresAt || 0);
            const expiredByAge = now - Number(entry.createdAt || 0) > ttlMs;
            if (expiredByTime || expiredByAge) {
                void deleteImageSearchCacheEntry(key);
                return null;
            }
            void touchImageSearchCacheEntry(key);
            return cloneImageSearchResultsOutput(entry.value);
        } catch (_error) {
            return null;
        }
    }

    async function writeImageSearchCache(provider: ImageSearchProviderId, query: string, page: number, output: ImageSearchResultsOutput) {
        if (typeof indexedDB === 'undefined') return;
        const safeOutput = cloneImageSearchResultsOutput(output);
        const key = buildImageSearchCacheKey(provider, query, page);
        const now = Date.now();
        const ttlMs = getImageSearchCacheTtlMs(provider);
        const variantKey = getImageSearchCacheVariantKey(provider);
        const entry: ImageSearchCacheEntry = {
            key,
            provider,
            query: String(query || '').trim(),
            page: Math.max(1, Math.floor(Number(page || 1))),
            variantKey,
            value: safeOutput,
            createdAt: now,
            expiresAt: now + ttlMs,
            lastAccessAt: now,
            sizeBytes: 0,
        };
        entry.sizeBytes = estimateImageSearchCacheEntrySize(entry);
        try {
            const db = await openImageSearchCacheDb();
            await new Promise<void>((resolve, reject) => {
                const tx = db.transaction(imageSearchCacheStoreName, 'readwrite');
                tx.objectStore(imageSearchCacheStoreName).put(entry);
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
                tx.onabort = () => reject(tx.error);
            });
            db.close();
            void pruneImageSearchCache();
        } catch (_error) {
            // Ignore cache write failures.
        }
    }

    async function getAllImageSearchCacheEntries() {
        if (typeof indexedDB === 'undefined') return [] as ImageSearchCacheEntry[];
        const db = await openImageSearchCacheDb();
        const entries = await new Promise<ImageSearchCacheEntry[]>((resolve, reject) => {
            const tx = db.transaction(imageSearchCacheStoreName, 'readonly');
            const request = tx.objectStore(imageSearchCacheStoreName).getAll();
            request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result as ImageSearchCacheEntry[] : []);
            request.onerror = () => reject(request.error);
        });
        db.close();
        return entries;
    }

    async function pruneImageSearchCache() {
        if (typeof indexedDB === 'undefined') return;
        if (imageSearchCachePruneInFlight) return;
        imageSearchCachePruneInFlight = true;
        try {
            const entries = await getAllImageSearchCacheEntries();
            if (!entries.length) return;
            const now = Date.now();
            const keysToDelete = new Set<string>();
            const validEntries = entries.filter((entry) => {
                if (!entry || !entry.key || !entry.provider || !entry.value) {
                    if (entry?.key) keysToDelete.add(entry.key);
                    return false;
                }
                const ttlMs = getImageSearchCacheTtlMs(entry.provider);
                const expiredByTime = now > Number(entry.expiresAt || 0);
                const expiredByAge = now - Number(entry.createdAt || 0) > ttlMs;
                if (expiredByTime || expiredByAge) {
                    keysToDelete.add(entry.key);
                    return false;
                }
                return true;
            });

            const providerGroups = new Map<ImageSearchProviderId, ImageSearchCacheEntry[]>();
            for (let i = 0; i < validEntries.length; i += 1) {
                const entry = validEntries[i];
                const provider = entry.provider;
                const list = providerGroups.get(provider) || [];
                list.push(entry);
                providerGroups.set(provider, list);
            }

            for (const [provider, list] of providerGroups.entries()) {
                const maxEntries = imageSearchCacheProviderEntryCaps[provider] ?? 60;
                const sorted = list.slice().sort((a, b) => {
                    const byAccess = Number(a.lastAccessAt || 0) - Number(b.lastAccessAt || 0);
                    if (byAccess !== 0) return byAccess;
                    return Number(a.createdAt || 0) - Number(b.createdAt || 0);
                });
                while (sorted.length > maxEntries) {
                    const removed = sorted.shift();
                    if (removed?.key) keysToDelete.add(removed.key);
                }
            }

            const survivors = validEntries
                .filter((entry) => !keysToDelete.has(entry.key))
                .sort((a, b) => {
                    const byAccess = Number(a.lastAccessAt || 0) - Number(b.lastAccessAt || 0);
                    if (byAccess !== 0) return byAccess;
                    return Number(a.createdAt || 0) - Number(b.createdAt || 0);
                });

            let totalBytes = survivors.reduce((sum, entry) => {
                const size = Number(entry.sizeBytes || 0);
                return sum + (Number.isFinite(size) ? size : 0);
            }, 0);
            while (totalBytes > imageSearchCacheGlobalMaxBytes && survivors.length > 0) {
                const removed = survivors.shift();
                if (!removed?.key) continue;
                keysToDelete.add(removed.key);
                totalBytes -= Number(removed.sizeBytes || 0);
            }

            if (!keysToDelete.size) return;
            const db = await openImageSearchCacheDb();
            await new Promise<void>((resolve, reject) => {
                const tx = db.transaction(imageSearchCacheStoreName, 'readwrite');
                const store = tx.objectStore(imageSearchCacheStoreName);
                keysToDelete.forEach((key) => store.delete(key));
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
                tx.onabort = () => reject(tx.error);
            });
            db.close();
        } catch (_error) {
            // Ignore cache pruning failures.
        } finally {
            imageSearchCachePruneInFlight = false;
        }
    }

    async function clearImageSearchCache() {
        if (typeof indexedDB === 'undefined') return;
        const db = await openImageSearchCacheDb();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(imageSearchCacheStoreName, 'readwrite');
            tx.objectStore(imageSearchCacheStoreName).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
        db.close();
    }

    async function clearImageSearchCacheWithPrompt() {
        const confirmed = window.confirm('Clear all cached search JSON data now?');
        if (!confirmed) return;
        try {
            await clearImageSearchCache();
            imageSearchCredentialStatus = 'Image search cache cleared.';
        } catch (_error) {
            imageSearchGlobalError = 'Unable to clear image search cache.';
        }
    }

    function normalizeImageSearchFetchRoute(rawRoute: any): ImageSearchFetchRoute {
        if (rawRoute && typeof rawRoute === 'object' && rawRoute.mode === 'proxy') {
            const proxyPrefix = String(rawRoute.proxyPrefix || '').trim();
            return proxyPrefix ? { mode: 'proxy', proxyPrefix } : { mode: 'proxy' };
        }
        return { mode: 'direct' };
    }

    function normalizeImageSearchResults(provider: ImageSearchProviderId, rawResults: any): ImageSearchResult[] {
        const input = Array.isArray(rawResults) ? rawResults : [];
        const seenIds = new Set<string>();
        const normalized: ImageSearchResult[] = [];

        for (let index = 0; index < input.length; index += 1) {
            const raw = input[index];
            if (!raw || typeof raw !== 'object') continue;

            const idBase = String(raw.id ?? `${provider}-${index}`).trim();
            const id = idBase || `${provider}-${index}`;
            if (seenIds.has(id)) continue;

            const imageUrl = String(raw.imageUrl || '').trim();
            const thumbnailUrl = String(raw.thumbnailUrl || '').trim();
            const resolvedImageUrl = imageUrl || thumbnailUrl;
            if (!resolvedImageUrl) continue;

            seenIds.add(id);
            normalized.push({
                ...(raw as ImageSearchResult),
                id,
                provider,
                title: String(raw.title || '').trim() || `${getImageSearchProviderLabel(provider)} #${index + 1}`,
                thumbnailUrl: thumbnailUrl || resolvedImageUrl,
                imageUrl: resolvedImageUrl,
                sourceUrl: String(raw.sourceUrl || '').trim(),
                fetchRoute: normalizeImageSearchFetchRoute(raw.fetchRoute),
            });
        }

        return normalized;
    }

    function applyImageSearchOutputToState(provider: ImageSearchProviderId, query: string, page: number, output: ImageSearchResultsOutput) {
        const normalizedResults = normalizeImageSearchResults(provider, output.results);
        if (provider === 'danbooru') {
            primeDanbooruThumbLoading(normalizedResults, true);
        } else {
            resetDanbooruThumbLoading(false);
        }
        if (provider === 'civitai') {
            primeCivitaiThumbLoading(normalizedResults, true);
        } else {
            resetCivitaiThumbLoading(false);
        }
        if (provider === 'wikimedia') {
            primeWikimediaThumbLoading(normalizedResults, true);
        } else {
            resetWikimediaThumbLoading(false);
        }
        if (provider === 'safebooru') {
            primeSafeBooruThumbLoading(normalizedResults, true);
        } else {
            resetSafeBooruThumbLoading(false);
        }
        patchImageSearchProviderState(provider, {
            isLoading: false,
            error: '',
            page,
            lastQuery: query,
            hasMore: output.hasMore,
            results: normalizedResults,
        });
    }

    function patchImageSearchProviderState(provider: ImageSearchProviderId, patch: Partial<ImageSearchProviderState>) {
        imageSearchStates = {
            ...imageSearchStates,
            [provider]: {
                ...imageSearchStates[provider],
                ...patch,
            },
        };
        schedulePersistImageSearchSession();
    }

    function clearImageSearchProviderResults(provider: ImageSearchProviderId) {
        patchImageSearchProviderState(provider, {
            page: 1,
            lastQuery: '',
            isLoading: false,
            error: '',
            hasMore: false,
            results: [],
        });
    }

    function activateImageSearchProvider(provider: ImageSearchProviderId) {
        const wasActive = imageSearchActiveProvider === provider;
        imageSearchActiveProvider = provider;
        if (provider !== 'danbooru') {
            resetDanbooruThumbLoading(false);
        }
        if (provider !== 'civitai') {
            resetCivitaiThumbLoading(false);
        }
        if (provider !== 'wikimedia') {
            resetWikimediaThumbLoading(false);
        }
        if (provider !== 'safebooru') {
            resetSafeBooruThumbLoading(false);
        }
        closeImageSearchSettingsMenu();
        imageSearchGlobalError = '';
        imageSearchProxyNotice = '';
        imageSearchCredentialStatus = '';
        const query = imageSearchDraftQuery.trim();
        imageSearchQuery = query;
        persistImageSearchDraftQuery();
        if (!query && providerRequiresImageSearchQuery(provider)) {
            clearImageSearchProviderResults(provider);
            schedulePersistImageSearchSession();
            return;
        }
        const state = imageSearchStates[provider];
        if (provider === 'danbooru' && state.results.length > 0) {
            primeDanbooruThumbLoading(state.results, true);
        }
        if (provider === 'civitai' && state.results.length > 0) {
            primeCivitaiThumbLoading(state.results, true);
        }
        if (provider === 'wikimedia' && state.results.length > 0) {
            primeWikimediaThumbLoading(state.results, true);
        }
        if (provider === 'safebooru' && state.results.length > 0) {
            primeSafeBooruThumbLoading(state.results, true);
        }
        if (provider === 'picsum') {
            if (state.results.length === 0) {
                void executeImageSearch(provider, 1, false);
            }
            schedulePersistImageSearchSession();
            return;
        }
        if (wasActive || state.lastQuery !== query || state.results.length === 0) {
            void executeImageSearch(provider, 1, false);
        }
        schedulePersistImageSearchSession();
    }

    function resetDanbooruThumbLoading(clearLoaded = true) {
        imageSearchDanbooruThumbRunToken += 1;
        if (imageSearchDanbooruThumbTimer) {
            clearTimeout(imageSearchDanbooruThumbTimer);
            imageSearchDanbooruThumbTimer = null;
        }
        imageSearchDanbooruThumbQueue = [];
        imageSearchDanbooruThumbAttemptIndex = {};
        if (clearLoaded) {
            imageSearchDanbooruThumbSrc = {};
        }
    }

    function resetCivitaiThumbLoading(clearLoaded = true) {
        imageSearchCivitaiThumbRunToken += 1;
        if (imageSearchCivitaiThumbTimer) {
            clearTimeout(imageSearchCivitaiThumbTimer);
            imageSearchCivitaiThumbTimer = null;
        }
        imageSearchCivitaiThumbQueue = [];
        imageSearchCivitaiThumbAttemptIndex = {};
        if (clearLoaded) {
            imageSearchCivitaiThumbSrc = {};
        }
    }

    function scheduleNextDanbooruThumbnail(token: number, delayMs = 0) {
        if (imageSearchDanbooruThumbTimer) {
            clearTimeout(imageSearchDanbooruThumbTimer);
            imageSearchDanbooruThumbTimer = null;
        }
        imageSearchDanbooruThumbTimer = setTimeout(() => {
            imageSearchDanbooruThumbTimer = null;
            processNextDanbooruThumbnail(token);
        }, Math.max(0, Math.floor(delayMs)));
    }

    function buildDanbooruThumbnailAttemptSources(thumbnailUrl: string) {
        const directUrl = String(thumbnailUrl || '').trim();
        if (!directUrl) return [] as string[];
        const proxyPrefixes = getImageSearchProxyPrefixes({
            provider: 'danbooru',
            task: 'thumbnail',
        });
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();
        const sources: string[] = [];
        const pushUnique = (value: string) => {
            const next = String(value || '').trim();
            if (!next || sources.includes(next)) return;
            sources.push(next);
        };

        if (shouldPutCustomProxyFirst() && customPrefixes.length > 0) {
            for (let i = 0; i < customPrefixes.length; i += 1) {
                pushUnique(buildImageSearchProxyUrl(customPrefixes[i], directUrl));
            }
        }

        pushUnique(directUrl);
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            pushUnique(buildImageSearchProxyUrl(proxyPrefixes[i], directUrl));
        }

        return sources;
    }

    function processNextDanbooruThumbnail(token: number) {
        if (token !== imageSearchDanbooruThumbRunToken) return;
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'danbooru') return;
        const next = imageSearchDanbooruThumbQueue.shift();
        if (!next) return;
        if (!next.id || !next.thumbnailUrl) {
            scheduleNextDanbooruThumbnail(token, 300);
            return;
        }
        const sources = buildDanbooruThumbnailAttemptSources(next.thumbnailUrl);
        if (sources.length <= 0) {
            scheduleNextDanbooruThumbnail(token, 300);
            return;
        }
        imageSearchDanbooruThumbAttemptIndex = {
            ...imageSearchDanbooruThumbAttemptIndex,
            [next.id]: 0,
        };
        imageSearchDanbooruThumbSrc = {
            ...imageSearchDanbooruThumbSrc,
            [next.id]: sources[0],
        };
        scheduleNextDanbooruThumbnail(token, 300);
    }

    function primeDanbooruThumbLoading(results: ImageSearchResult[], preserveLoaded = false) {
        resetDanbooruThumbLoading(!preserveLoaded);
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'danbooru') return;
        imageSearchDanbooruThumbQueue = results
            .filter((entry) => entry.provider === 'danbooru')
            .map((entry) => ({
                id: String(entry.id || '').trim(),
                thumbnailUrl: String(entry.thumbnailUrl || '').trim(),
            }))
            .filter((entry) => {
                if (!preserveLoaded) return true;
                return !imageSearchDanbooruThumbSrc[entry.id];
            })
            .filter((entry) => !!entry.id && !!entry.thumbnailUrl);
        if (imageSearchDanbooruThumbQueue.length <= 0) return;
        scheduleNextDanbooruThumbnail(imageSearchDanbooruThumbRunToken, 0);
    }

    function scheduleNextCivitaiThumbnail(token: number, delayMs = 0) {
        if (imageSearchCivitaiThumbTimer) {
            clearTimeout(imageSearchCivitaiThumbTimer);
            imageSearchCivitaiThumbTimer = null;
        }
        imageSearchCivitaiThumbTimer = setTimeout(() => {
            imageSearchCivitaiThumbTimer = null;
            processNextCivitaiThumbnail(token);
        }, Math.max(0, Math.floor(delayMs)));
    }

    function buildCivitaiThumbnailAttemptSources(thumbnailUrl: string) {
        const directUrl = String(thumbnailUrl || '').trim();
        if (!directUrl) return [] as string[];
        return [directUrl];
    }

    function processNextCivitaiThumbnail(token: number) {
        if (token !== imageSearchCivitaiThumbRunToken) return;
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'civitai') return;
        const next = imageSearchCivitaiThumbQueue.shift();
        if (!next) return;
        if (!next.id || !next.thumbnailUrl) {
            scheduleNextCivitaiThumbnail(token, 300);
            return;
        }
        const sources = buildCivitaiThumbnailAttemptSources(next.thumbnailUrl);
        if (sources.length <= 0) {
            scheduleNextCivitaiThumbnail(token, 300);
            return;
        }
        imageSearchCivitaiThumbAttemptIndex = {
            ...imageSearchCivitaiThumbAttemptIndex,
            [next.id]: 0,
        };
        imageSearchCivitaiThumbSrc = {
            ...imageSearchCivitaiThumbSrc,
            [next.id]: sources[0],
        };
        scheduleNextCivitaiThumbnail(token, 300);
    }

    function primeCivitaiThumbLoading(results: ImageSearchResult[], preserveLoaded = false) {
        resetCivitaiThumbLoading(!preserveLoaded);
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'civitai') return;
        imageSearchCivitaiThumbQueue = results
            .filter((entry) => entry.provider === 'civitai')
            .map((entry) => ({
                id: String(entry.id || '').trim(),
                thumbnailUrl: String(entry.thumbnailUrl || '').trim(),
            }))
            .filter((entry) => {
                if (!preserveLoaded) return true;
                return !imageSearchCivitaiThumbSrc[entry.id];
            })
            .filter((entry) => !!entry.id && !!entry.thumbnailUrl);
        if (imageSearchCivitaiThumbQueue.length <= 0) return;
        scheduleNextCivitaiThumbnail(imageSearchCivitaiThumbRunToken, 0);
    }

    function resetWikimediaThumbLoading(clearLoaded = true) {
        imageSearchWikimediaThumbRunToken += 1;
        if (imageSearchWikimediaThumbTimer) {
            clearTimeout(imageSearchWikimediaThumbTimer);
            imageSearchWikimediaThumbTimer = null;
        }
        imageSearchWikimediaThumbQueue = [];
        imageSearchWikimediaThumbAttemptIndex = {};
        if (clearLoaded) {
            imageSearchWikimediaThumbSrc = {};
        }
    }

    function scheduleNextWikimediaThumbnail(token: number, delayMs = 0) {
        if (imageSearchWikimediaThumbTimer) {
            clearTimeout(imageSearchWikimediaThumbTimer);
            imageSearchWikimediaThumbTimer = null;
        }
        imageSearchWikimediaThumbTimer = setTimeout(() => {
            imageSearchWikimediaThumbTimer = null;
            processNextWikimediaThumbnail(token);
        }, Math.max(0, Math.floor(delayMs)));
    }

    function buildWikimediaThumbnailAttemptSources(thumbnailUrl: string) {
        const directUrl = String(thumbnailUrl || '').trim();
        if (!directUrl) return [] as string[];
        const proxyPrefixes = getImageSearchProxyPrefixes({
            provider: 'wikimedia',
            task: 'thumbnail',
        });
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();
        const sources: string[] = [];
        const pushUnique = (value: string) => {
            const next = String(value || '').trim();
            if (!next || sources.includes(next)) return;
            sources.push(next);
        };

        if (shouldPutCustomProxyFirst() && customPrefixes.length > 0) {
            for (let i = 0; i < customPrefixes.length; i += 1) {
                pushUnique(buildImageSearchProxyUrl(customPrefixes[i], directUrl));
            }
        }

        pushUnique(directUrl);
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            pushUnique(buildImageSearchProxyUrl(proxyPrefixes[i], directUrl));
        }

        return sources;
    }

    function processNextWikimediaThumbnail(token: number) {
        if (token !== imageSearchWikimediaThumbRunToken) return;
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'wikimedia') return;
        const next = imageSearchWikimediaThumbQueue.shift();
        if (!next) return;
        if (!next.id || !next.thumbnailUrl) {
            scheduleNextWikimediaThumbnail(token, 300);
            return;
        }
        const sources = buildWikimediaThumbnailAttemptSources(next.thumbnailUrl);
        if (sources.length <= 0) {
            scheduleNextWikimediaThumbnail(token, 300);
            return;
        }
        imageSearchWikimediaThumbAttemptIndex = {
            ...imageSearchWikimediaThumbAttemptIndex,
            [next.id]: 0,
        };
        imageSearchWikimediaThumbSrc = {
            ...imageSearchWikimediaThumbSrc,
            [next.id]: sources[0],
        };
        scheduleNextWikimediaThumbnail(token, 300);
    }

    function primeWikimediaThumbLoading(results: ImageSearchResult[], preserveLoaded = false) {
        resetWikimediaThumbLoading(!preserveLoaded);
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'wikimedia') return;
        imageSearchWikimediaThumbQueue = results
            .filter((entry) => entry.provider === 'wikimedia')
            .map((entry) => ({
                id: String(entry.id || '').trim(),
                thumbnailUrl: String(entry.thumbnailUrl || '').trim(),
            }))
            .filter((entry) => {
                if (!preserveLoaded) return true;
                return !imageSearchWikimediaThumbSrc[entry.id];
            })
            .filter((entry) => !!entry.id && !!entry.thumbnailUrl);
        if (imageSearchWikimediaThumbQueue.length <= 0) return;
        scheduleNextWikimediaThumbnail(imageSearchWikimediaThumbRunToken, 0);
    }

    function resetSafeBooruThumbLoading(clearLoaded = true) {
        imageSearchSafeBooruThumbRunToken += 1;
        if (imageSearchSafeBooruThumbTimer) {
            clearTimeout(imageSearchSafeBooruThumbTimer);
            imageSearchSafeBooruThumbTimer = null;
        }
        imageSearchSafeBooruThumbQueue = [];
        imageSearchSafeBooruThumbAttemptIndex = {};
        if (clearLoaded) {
            imageSearchSafeBooruThumbSrc = {};
        }
    }

    function scheduleNextSafeBooruThumbnail(token: number, delayMs = 0) {
        if (imageSearchSafeBooruThumbTimer) {
            clearTimeout(imageSearchSafeBooruThumbTimer);
            imageSearchSafeBooruThumbTimer = null;
        }
        imageSearchSafeBooruThumbTimer = setTimeout(() => {
            imageSearchSafeBooruThumbTimer = null;
            processNextSafeBooruThumbnail(token);
        }, Math.max(0, Math.floor(delayMs)));
    }

    function buildSafeBooruThumbnailAttemptSources(thumbnailUrl: string) {
        const directUrl = String(thumbnailUrl || '').trim();
        if (!directUrl) return [] as string[];
        const proxyPrefixes = getImageSearchProxyPrefixes({
            provider: 'safebooru',
            task: 'thumbnail',
        });
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();
        const sources: string[] = [];
        const pushUnique = (value: string) => {
            const next = String(value || '').trim();
            if (!next || sources.includes(next)) return;
            sources.push(next);
        };

        if (shouldPutCustomProxyFirst() && customPrefixes.length > 0) {
            for (let i = 0; i < customPrefixes.length; i += 1) {
                pushUnique(buildImageSearchProxyUrl(customPrefixes[i], directUrl));
            }
        }

        pushUnique(directUrl);
        for (let i = 0; i < proxyPrefixes.length; i += 1) {
            pushUnique(buildImageSearchProxyUrl(proxyPrefixes[i], directUrl));
        }

        return sources;
    }

    function processNextSafeBooruThumbnail(token: number) {
        if (token !== imageSearchSafeBooruThumbRunToken) return;
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'safebooru') return;
        const next = imageSearchSafeBooruThumbQueue.shift();
        if (!next) return;
        if (!next.id || !next.thumbnailUrl) {
            scheduleNextSafeBooruThumbnail(token, 300);
            return;
        }
        const sources = buildSafeBooruThumbnailAttemptSources(next.thumbnailUrl);
        if (sources.length <= 0) {
            scheduleNextSafeBooruThumbnail(token, 300);
            return;
        }
        imageSearchSafeBooruThumbAttemptIndex = {
            ...imageSearchSafeBooruThumbAttemptIndex,
            [next.id]: 0,
        };
        imageSearchSafeBooruThumbSrc = {
            ...imageSearchSafeBooruThumbSrc,
            [next.id]: sources[0],
        };
        scheduleNextSafeBooruThumbnail(token, 300);
    }

    function primeSafeBooruThumbLoading(results: ImageSearchResult[], preserveLoaded = false) {
        resetSafeBooruThumbLoading(!preserveLoaded);
        if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'safebooru') return;
        imageSearchSafeBooruThumbQueue = results
            .filter((entry) => entry.provider === 'safebooru')
            .map((entry) => ({
                id: String(entry.id || '').trim(),
                thumbnailUrl: String(entry.thumbnailUrl || '').trim(),
            }))
            .filter((entry) => {
                if (!preserveLoaded) return true;
                return !imageSearchSafeBooruThumbSrc[entry.id];
            })
            .filter((entry) => !!entry.id && !!entry.thumbnailUrl);
        if (imageSearchSafeBooruThumbQueue.length <= 0) return;
        scheduleNextSafeBooruThumbnail(imageSearchSafeBooruThumbRunToken, 0);
    }

    function openImageSearchResultsMenu() {
        imageSearchGlobalError = '';
        imageSearchProxyNotice = '';
        const query = imageSearchDraftQuery.trim();
        imageSearchQuery = query;
        persistImageSearchDraftQuery();
        imageSearchMenuOpen = true;
        imageSearchDisclaimerOpen = !imageSearchDisclaimerSeen;
        closeImageSearchSettingsMenu();
        imageSearchCredentialStatus = '';
        const state = imageSearchStates[imageSearchActiveProvider];
        if (imageSearchActiveProvider === 'danbooru' && state.results.length > 0) {
            primeDanbooruThumbLoading(state.results, true);
        }
        if (imageSearchActiveProvider === 'civitai' && state.results.length > 0) {
            primeCivitaiThumbLoading(state.results, true);
        }
        if (imageSearchActiveProvider === 'wikimedia' && state.results.length > 0) {
            primeWikimediaThumbLoading(state.results, true);
        }
        if (imageSearchActiveProvider === 'safebooru' && state.results.length > 0) {
            primeSafeBooruThumbLoading(state.results, true);
        }
    }

    function closeImageSearchResultsMenu() {
        imageSearchMenuOpen = false;
        imageSearchDisclaimerOpen = false;
        closeImageSearchSettingsMenu();
        closeImageSearchExpandedPreview();
        resetDanbooruThumbLoading(false);
        resetCivitaiThumbLoading(false);
        resetWikimediaThumbLoading(false);
        resetSafeBooruThumbLoading(false);
        schedulePersistImageSearchSession();
    }

    function runImageSearchFromMenu() {
        const query = imageSearchDraftQuery.trim();
        if (!query && providerRequiresImageSearchQuery(imageSearchActiveProvider)) {
            imageSearchQuery = '';
            persistImageSearchDraftQuery();
            imageSearchGlobalError = '';
            imageSearchProxyNotice = '';
            clearImageSearchProviderResults(imageSearchActiveProvider);
            schedulePersistImageSearchSession();
            return;
        }
        imageSearchGlobalError = '';
        imageSearchProxyNotice = '';
        imageSearchQuery = query;
        persistImageSearchDraftQuery();
        void executeImageSearch(imageSearchActiveProvider, 1, true);
        schedulePersistImageSearchSession();
    }

    function refreshActiveProviderImageSearch() {
        const query = imageSearchDraftQuery.trim();
        if (!query && providerRequiresImageSearchQuery(imageSearchActiveProvider)) {
            imageSearchQuery = '';
            persistImageSearchDraftQuery();
            imageSearchGlobalError = '';
            imageSearchProxyNotice = '';
            clearImageSearchProviderResults(imageSearchActiveProvider);
            schedulePersistImageSearchSession();
            return;
        }
        imageSearchGlobalError = '';
        imageSearchProxyNotice = '';
        imageSearchQuery = query;
        persistImageSearchDraftQuery();
        void executeImageSearch(imageSearchActiveProvider, 1, true);
        schedulePersistImageSearchSession();
    }

    function searchPreviousProviderPage() {
        const state = imageSearchStates[imageSearchActiveProvider];
        if (state.isLoading || state.page <= 1) return;
        void executeImageSearch(imageSearchActiveProvider, state.page - 1, true);
    }

    function searchNextProviderPage() {
        const state = imageSearchStates[imageSearchActiveProvider];
        if (state.isLoading || !state.hasMore) return;
        void executeImageSearch(imageSearchActiveProvider, state.page + 1, true);
    }

    function getImageSearchResultDisplaySrc(result: ImageSearchResult) {
        const override = imageSearchDisplaySrcOverrides[result.id];
        if (override) return override;
        if (result.provider === 'danbooru') {
            const staged = imageSearchDanbooruThumbSrc[result.id];
            if (staged) return staged;
            return imageSearchMissingPreviewDataUrl;
        }
        if (result.provider === 'civitai') {
            const staged = imageSearchCivitaiThumbSrc[result.id];
            if (staged) return staged;
            return imageSearchMissingPreviewDataUrl;
        }
        if (result.provider === 'wikimedia') {
            const staged = imageSearchWikimediaThumbSrc[result.id];
            if (staged) return staged;
            return imageSearchMissingPreviewDataUrl;
        }
        if (result.provider === 'safebooru') {
            const staged = imageSearchSafeBooruThumbSrc[result.id];
            if (staged) return staged;
            return imageSearchMissingPreviewDataUrl;
        }
        return result.thumbnailUrl || result.imageUrl || imageSearchMissingPreviewDataUrl;
    }

    function shouldShowInlineImageSearchAttribution(result: ImageSearchResult) {
        if (!imageSearchShowAttribution) return false;
        if (result.provider !== 'pexels' && result.provider !== 'pixabay' && result.provider !== 'civitai') return false;
        return !!String(result.attribution || '').trim();
    }

    function handleImageSearchResultThumbLoad(result: ImageSearchResult) {
        if (!result) return;
    }

    function handleImageSearchResultThumbError(result: ImageSearchResult) {
        if (result.provider === 'danbooru') {
            if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'danbooru') return;
            const id = String(result.id || '').trim();
            if (!id) return;
            const sources = buildDanbooruThumbnailAttemptSources(result.thumbnailUrl);
            const currentAttempt = Number(imageSearchDanbooruThumbAttemptIndex[id] ?? -1);
            const nextAttempt = currentAttempt + 1;
            if (nextAttempt >= 0 && nextAttempt < sources.length) {
                imageSearchDanbooruThumbAttemptIndex = {
                    ...imageSearchDanbooruThumbAttemptIndex,
                    [id]: nextAttempt,
                };
                imageSearchDanbooruThumbSrc = {
                    ...imageSearchDanbooruThumbSrc,
                    [id]: sources[nextAttempt],
                };
                return;
            }
            imageSearchDisplaySrcOverrides = {
                ...imageSearchDisplaySrcOverrides,
                [id]: imageSearchMissingPreviewDataUrl,
            };
            return;
        }
        if (result.provider === 'civitai') {
            if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'civitai') return;
            const id = String(result.id || '').trim();
            if (!id) return;
            const sources = buildCivitaiThumbnailAttemptSources(result.thumbnailUrl);
            const currentAttempt = Number(imageSearchCivitaiThumbAttemptIndex[id] ?? -1);
            const nextAttempt = currentAttempt + 1;
            if (nextAttempt >= 0 && nextAttempt < sources.length) {
                imageSearchCivitaiThumbAttemptIndex = {
                    ...imageSearchCivitaiThumbAttemptIndex,
                    [id]: nextAttempt,
                };
                imageSearchCivitaiThumbSrc = {
                    ...imageSearchCivitaiThumbSrc,
                    [id]: sources[nextAttempt],
                };
                return;
            }
            imageSearchDisplaySrcOverrides = {
                ...imageSearchDisplaySrcOverrides,
                [id]: imageSearchMissingPreviewDataUrl,
            };
            return;
        }
        if (result.provider === 'wikimedia') {
            if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'wikimedia') return;
            const id = String(result.id || '').trim();
            if (!id) return;
            const sources = buildWikimediaThumbnailAttemptSources(result.thumbnailUrl);
            const currentAttempt = Number(imageSearchWikimediaThumbAttemptIndex[id] ?? -1);
            const nextAttempt = currentAttempt + 1;
            if (nextAttempt >= 0 && nextAttempt < sources.length) {
                imageSearchWikimediaThumbAttemptIndex = {
                    ...imageSearchWikimediaThumbAttemptIndex,
                    [id]: nextAttempt,
                };
                imageSearchWikimediaThumbSrc = {
                    ...imageSearchWikimediaThumbSrc,
                    [id]: sources[nextAttempt],
                };
                return;
            }
            imageSearchDisplaySrcOverrides = {
                ...imageSearchDisplaySrcOverrides,
                [id]: imageSearchMissingPreviewDataUrl,
            };
            return;
        }
        if (result.provider === 'safebooru') {
            if (!imageSearchMenuOpen || imageSearchActiveProvider !== 'safebooru') return;
            const id = String(result.id || '').trim();
            if (!id) return;
            const sources = buildSafeBooruThumbnailAttemptSources(result.thumbnailUrl);
            const currentAttempt = Number(imageSearchSafeBooruThumbAttemptIndex[id] ?? -1);
            const nextAttempt = currentAttempt + 1;
            if (nextAttempt >= 0 && nextAttempt < sources.length) {
                imageSearchSafeBooruThumbAttemptIndex = {
                    ...imageSearchSafeBooruThumbAttemptIndex,
                    [id]: nextAttempt,
                };
                imageSearchSafeBooruThumbSrc = {
                    ...imageSearchSafeBooruThumbSrc,
                    [id]: sources[nextAttempt],
                };
                return;
            }
            imageSearchDisplaySrcOverrides = {
                ...imageSearchDisplaySrcOverrides,
                [id]: imageSearchMissingPreviewDataUrl,
            };
            return;
        }
        const fallbackImage = String(result.imageUrl || '').trim();
        const current = imageSearchDisplaySrcOverrides[result.id] || result.thumbnailUrl || result.imageUrl || '';
        if (fallbackImage && current !== fallbackImage) {
            imageSearchDisplaySrcOverrides = {
                ...imageSearchDisplaySrcOverrides,
                [result.id]: fallbackImage,
            };
            return;
        }

        imageSearchDisplaySrcOverrides = {
            ...imageSearchDisplaySrcOverrides,
            [result.id]: imageSearchMissingPreviewDataUrl,
        };
    }

    async function executeImageSearch(provider: ImageSearchProviderId, page: number, clearError: boolean) {
        if (provider === 'danbooru') {
            const normalized = normalizeDanbooruCredentialPair(danbooruUsername, danbooruApiKey);
            danbooruUsername = normalized.username;
            danbooruApiKey = normalized.apiKey;
        } else if (provider === 'civitai') {
            civitaiApiKey = normalizeCivitaiApiKey(civitaiApiKey);
        }
        const query = imageSearchQuery.trim();
        if (!query && providerRequiresImageSearchQuery(provider)) {
            patchImageSearchProviderState(provider, {
                page: 1,
                lastQuery: '',
                isLoading: false,
                error: '',
                hasMore: false,
                results: [],
            });
            return;
        }

        if (providerRequiresImageSearchAuth(provider) && !hasImageSearchCredentials(provider)) {
            patchImageSearchProviderState(provider, {
                isLoading: false,
                error: `${getImageSearchProviderLabel(provider)} requires credentials before searching.`,
                results: [],
                hasMore: false,
                page: 1,
                lastQuery: query,
            });
            return;
        }

        if (clearError) imageSearchGlobalError = '';
        if (page === 1) imageSearchDisplaySrcOverrides = {};
        const requestId = imageSearchStates[provider].requestId + 1;
        patchImageSearchProviderState(provider, {
            requestId,
            page,
            lastQuery: query,
            isLoading: true,
            error: '',
            ...(page === 1 ? { results: [] } : {}),
        });

        try {
            const cachedOutput = await readImageSearchCache(provider, query, page);
            if (imageSearchStates[provider].requestId !== requestId) return;
            if (cachedOutput) {
                imageSearchProxyNotice = '';
                applyImageSearchOutputToState(provider, query, page, cachedOutput);
                return;
            }

            await ensureRuntimeProxyOrderForSearch(provider, query, page);
            const output = await fetchImageSearchResults(provider, query, page);
            if (imageSearchStates[provider].requestId !== requestId) return;
            applyImageSearchOutputToState(provider, query, page, output);
            void writeImageSearchCache(provider, query, page, output);
        } catch (error: any) {
            if (imageSearchStates[provider].requestId !== requestId) return;
            if (provider === 'danbooru') {
                resetDanbooruThumbLoading(false);
            }
            if (provider === 'civitai') {
                resetCivitaiThumbLoading(false);
            }
            if (provider === 'wikimedia') {
                resetWikimediaThumbLoading(false);
            }
            if (provider === 'safebooru') {
                resetSafeBooruThumbLoading(false);
            }
            const fallback = `Unable to search ${getImageSearchProviderLabel(provider)} right now.`;
            patchImageSearchProviderState(provider, {
                isLoading: false,
                error: error?.message || fallback,
                hasMore: false,
                ...(page === 1 ? { results: [] } : {}),
            });
        }
    }

    async function fetchImageSearchResults(provider: ImageSearchProviderId, query: string, page: number) {
        if (provider === 'danbooru') return await fetchDanbooruImageSearch(query, page);
        if (provider === 'civitai') return await fetchCivitaiImageSearch(query, page);
        if (provider === 'safebooru') return await fetchSafeBooruImageSearch(query, page);
        if (provider === 'pexels') return await fetchPexelsImageSearch(query, page);
        if (provider === 'pixabay') return await fetchPixabayImageSearch(query, page);
        if (provider === 'picsum') return await fetchPicsumImageSearch(page);
        return await fetchWikimediaImageSearch(query, page);
    }

    function getConfiguredCustomProxyPrefixes() {
        const deduped: string[] = [];
        for (let i = 0; i < imageSearchCustomCorsProxies.length; i += 1) {
            const next = String(imageSearchCustomCorsProxies[i] || '').trim();
            if (!next || deduped.includes(next)) continue;
            deduped.push(next);
        }
        return deduped;
    }

    function getConfiguredCustomProxyPrefixesShuffled() {
        const list = getConfiguredCustomProxyPrefixes();
        if (list.length <= 1) return list;
        return shuffleArray(list);
    }

    function shouldPutCustomProxyFirst() {
        return !!imageSearchCustomCorsProxyFirst && getConfiguredCustomProxyPrefixes().length > 0;
    }

    function parseRuntimeProxyListText(rawText: string) {
        const entries = String(rawText || '')
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => !!line && !line.startsWith('#'));
        const unique: string[] = [];
        for (let i = 0; i < entries.length; i += 1) {
            const prefix = entries[i];
            if (!prefix || unique.includes(prefix)) continue;
            unique.push(prefix);
        }
        if (unique.length <= 0) {
            return [imageSearchCloudflareProxyPrefix];
        }
        return unique;
    }

    async function loadRuntimeProxyListFromFile() {
        try {
            const response = await fetch(imageSearchRuntimeProxyListPath, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`Proxy list fetch failed (${response.status}).`);
            }
            const text = await response.text();
            return parseRuntimeProxyListText(text);
        } catch (_error) {
            return [imageSearchCloudflareProxyPrefix];
        }
    }

    async function ensureRuntimeProxyOrderForSearch(provider: ImageSearchProviderId, query: string, page: number) {
        const normalizedQuery = String(query || '').trim();
        const key = `${provider}::${normalizedQuery}`;
        const shouldRefresh = page === 1 || imageSearchRuntimeProxyOrderKey !== key || imageSearchRuntimeProxyOrder.length <= 0;
        if (!shouldRefresh) return;
        const list = await loadRuntimeProxyListFromFile();
        imageSearchRuntimeProxyList = list;
        imageSearchRuntimeProxyOrder = shuffleArray(list);
        imageSearchRuntimeProxyOrderKey = key;
    }

    function getImageSearchProxyPrefixes(options?: { provider?: ImageSearchProviderId; task?: ImageSearchProxyTask }) {
        const provider = options?.provider;
        const task = options?.task || 'default';
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();
        const allOriginsGroup = [imageSearchAllOriginsRawProxyPrefix, imageSearchAllOriginsGetProxyPrefix];
        const base = imageSearchCorsProxyPrefixes.slice();
        const runtimeRandomizedProxyList = (
            Array.isArray(imageSearchRuntimeProxyOrder) && imageSearchRuntimeProxyOrder.length > 0
                ? imageSearchRuntimeProxyOrder
                : [imageSearchCloudflareProxyPrefix]
        ).map((entry) => String(entry || '').trim()).filter((entry) => !!entry);
        const runtimeRandomizedSet = new Set(runtimeRandomizedProxyList);
        const reserved = new Set<string>([
            imageSearchAllOriginsRawProxyPrefix,
            imageSearchAllOriginsGetProxyPrefix,
            imageSearchApiCorsLolProxyPrefix,
            imageSearchCloudflareProxyPrefix,
        ]);
        for (let i = 0; i < customPrefixes.length; i += 1) {
            reserved.add(customPrefixes[i]);
        }
        const otherPrefixes = base.filter((prefix) => !reserved.has(prefix) && !runtimeRandomizedSet.has(prefix));
        const includeSafeBooruCorsLol = !!imageSearchEnableCorsLolSafeBooruAttempt;

        if (provider === 'danbooru') {
            if (task === 'imageAdd') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    imageSearchApiCorsLolProxyPrefix,
                    ...otherPrefixes,
                    ...runtimeRandomizedProxyList,
                ];
            }
            if (task === 'thumbnail') {
                return [
                    imageSearchApiCorsLolProxyPrefix,
                    ...customPrefixes,
                    ...runtimeRandomizedProxyList,
                    ...allOriginsGroup,
                    ...otherPrefixes,
                ];
            }
            if (task === 'anythingElse') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    imageSearchApiCorsLolProxyPrefix,
                    ...runtimeRandomizedProxyList,
                    ...otherPrefixes,
                ];
            }
            if (customPrefixes.length <= 0) return base;
            return [...base.filter((prefix) => !customPrefixes.includes(prefix)), ...customPrefixes];
        }

        if (provider === 'wikimedia') {
            if (task === 'imageAdd') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    ...otherPrefixes,
                    imageSearchApiCorsLolProxyPrefix,
                    ...runtimeRandomizedProxyList,
                ];
            }
            if (task === 'thumbnail') {
                return [
                    ...allOriginsGroup,
                    imageSearchApiCorsLolProxyPrefix,
                    ...customPrefixes,
                    ...runtimeRandomizedProxyList,
                    ...otherPrefixes,
                ];
            }
            if (task === 'anythingElse') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    imageSearchApiCorsLolProxyPrefix,
                    ...runtimeRandomizedProxyList,
                    ...otherPrefixes,
                ];
            }
            if (customPrefixes.length <= 0) return base;
            return [...base.filter((prefix) => !customPrefixes.includes(prefix)), ...customPrefixes];
        }

        if (provider === 'safebooru') {
            if (task === 'imageAdd') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    ...otherPrefixes,
                    ...(includeSafeBooruCorsLol ? [imageSearchApiCorsLolProxyPrefix] : []),
                    ...runtimeRandomizedProxyList,
                ];
            }
            if (task === 'thumbnail') {
                return [
                    ...allOriginsGroup,
                    ...(includeSafeBooruCorsLol ? [imageSearchApiCorsLolProxyPrefix] : []),
                    ...customPrefixes,
                    ...runtimeRandomizedProxyList,
                    ...otherPrefixes,
                ];
            }
            if (task === 'anythingElse') {
                return [
                    ...allOriginsGroup,
                    ...customPrefixes,
                    ...(includeSafeBooruCorsLol ? [imageSearchApiCorsLolProxyPrefix] : []),
                    ...runtimeRandomizedProxyList,
                    ...otherPrefixes,
                ];
            }
            if (customPrefixes.length <= 0) return base;
            return [...base.filter((prefix) => !customPrefixes.includes(prefix)), ...customPrefixes];
        }

        if (customPrefixes.length <= 0) return base;
        return [...base.filter((prefix) => !customPrefixes.includes(prefix)), ...customPrefixes];
    }

    function buildImageSearchProxyUrl(prefix: string, url: string) {
        if (prefix.includes('api.allorigins.win/get?url=')) {
            return `${prefix}${encodeURIComponent(url)}&disableCache=true`;
        }
        if (prefix.endsWith('=') || prefix.endsWith('?')) {
            return `${prefix}${encodeURIComponent(url)}`;
        }
        return `${prefix}${url}`;
    }

    async function parseImageSearchProxyResponse(prefix: string, response: Response) {
        if (prefix.includes('api.allorigins.win/get?url=')) {
            const wrapped = await response.json();
            const code = Number((wrapped as any)?.status?.http_code ?? 0);
            if (!Number.isFinite(code) || code < 200 || code >= 300) {
                throw new Error(`AllOrigins get wrapper returned status ${code || 'unknown'}.`);
            }
            const contents = typeof (wrapped as any)?.contents === 'string' ? (wrapped as any).contents : '';
            if (!contents.trim()) {
                throw new Error('AllOrigins get wrapper returned empty contents.');
            }
            return JSON.parse(contents);
        }
        return await response.json();
    }

    async function fetchJsonDirectOrProxy(
        url: string,
        init?: RequestInit,
        options?: {
            preferProxyFirst?: boolean;
            provider?: ImageSearchProviderId;
            task?: ImageSearchProxyTask;
        },
    ) {
        imageSearchProxyNotice = '';

        const tryDirectFetch = async () => {
            try {
                const direct = await fetch(url, init);
                if (direct.ok) {
                    return {
                        success: true as const,
                        data: await direct.json(),
                        route: { mode: 'direct' } as ImageSearchFetchRoute,
                    };
                }
                // Some providers may return blocked/forbidden from browser contexts.
                if (direct.status !== 401 && direct.status !== 403 && direct.status !== 429) {
                    throw new Error(`Request failed (${direct.status}).`);
                }
            } catch (_error) {
                // Let proxy fallbacks try next.
            }
            return { success: false as const };
        };

        const tryProxyFetches = async (proxyPrefixes: string[]) => {
            for (let i = 0; i < proxyPrefixes.length; i += 1) {
                const prefix = proxyPrefixes[i];
                const proxiedUrl = buildImageSearchProxyUrl(prefix, url);
                try {
                    const proxied = await fetch(proxiedUrl, init);
                    if (proxied.ok) {
                        imageSearchProxyNotice = `Loaded through CORS proxy fallback (${new URL(prefix).hostname}).`;
                        return {
                            success: true as const,
                            data: await parseImageSearchProxyResponse(prefix, proxied),
                            route: { mode: 'proxy', proxyPrefix: prefix } as ImageSearchFetchRoute,
                        };
                    }
                } catch (_error) {
                    // Try the next fallback.
                }
            }
            return { success: false as const };
        };

        const proxyPrefixes = getImageSearchProxyPrefixes({
            provider: options?.provider,
            task: options?.task || 'default',
        });
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();

        if (shouldPutCustomProxyFirst() && customPrefixes.length > 0) {
            const customFirstResult = await tryProxyFetches(customPrefixes);
            if (customFirstResult.success) return { data: customFirstResult.data, route: customFirstResult.route };
        }

        const remainingProxyPrefixes = (!shouldPutCustomProxyFirst() || customPrefixes.length <= 0)
            ? proxyPrefixes
            : proxyPrefixes.filter((prefix) => !customPrefixes.includes(prefix));

        if (options?.preferProxyFirst) {
            const proxyResult = await tryProxyFetches(remainingProxyPrefixes);
            if (proxyResult.success) return { data: proxyResult.data, route: proxyResult.route };
            const directResult = await tryDirectFetch();
            if (directResult.success) return { data: directResult.data, route: directResult.route };
        } else {
            const directResult = await tryDirectFetch();
            if (directResult.success) return { data: directResult.data, route: directResult.route };
            const proxyResult = await tryProxyFetches(remainingProxyPrefixes);
            if (proxyResult.success) return { data: proxyResult.data, route: proxyResult.route };
        }

        throw new Error('No images could be found. Rewrite your search query in a different way, but if the issue still persists, contact the developer listed in the documentation or create a custom CORS proxy (tutorial in the docs as well).');
    }

    async function fetchWikimediaImageSearch(query: string, page: number) {
        const endpoint = new URL('https://commons.wikimedia.org/w/api.php');
        endpoint.searchParams.set('action', 'query');
        endpoint.searchParams.set('generator', 'search');
        endpoint.searchParams.set('gsrsearch', query);
        endpoint.searchParams.set('gsrnamespace', '6');
        endpoint.searchParams.set('gsrlimit', String(imageSearchPageSize));
        endpoint.searchParams.set('gsroffset', String((page - 1) * imageSearchPageSize));
        endpoint.searchParams.set('prop', 'imageinfo');
        endpoint.searchParams.set('iiprop', 'url|extmetadata');
        endpoint.searchParams.set('iiurlwidth', '480');
        endpoint.searchParams.set('format', 'json');
        endpoint.searchParams.set('origin', '*');
        const response = await fetchJsonDirectOrProxy(
            endpoint.toString(),
            { headers: { 'Accept': 'application/json' } },
            { provider: 'wikimedia', task: 'anythingElse' },
        );
        const payload = response.data;
        const fetchRoute = response.route;
        const pages = payload?.query?.pages ? Object.values(payload.query.pages) : [];
        const sortedPages = pages.sort((a: any, b: any) => Number(a?.index ?? 0) - Number(b?.index ?? 0));
        const results: ImageSearchResult[] = sortedPages.map((entry: any, index: number) => {
            const info = Array.isArray(entry?.imageinfo) ? entry.imageinfo[0] : entry?.imageinfo?.[0];
            const imageUrl = normalizeImageSearchUrl(info?.url, 'https://upload.wikimedia.org');
            const thumbnailUrl = normalizeImageSearchUrl(info?.thumburl || imageUrl, 'https://upload.wikimedia.org');
            const fallbackSource = typeof entry?.title === 'string'
                ? `https://commons.wikimedia.org/wiki/${encodeURIComponent(entry.title.replace(/ /g, '_'))}`
                : '';
            const sourceUrl = normalizeImageSearchUrl(info?.descriptionurl || fallbackSource, 'https://commons.wikimedia.org');
            const title = typeof entry?.title === 'string' && entry.title.trim()
                ? entry.title.trim()
                : `Wikimedia image ${index + 1}`;
            const rawArtist = String(info?.extmetadata?.Artist?.value ?? '').trim();
            const attribution = rawArtist ? stripHtmlTags(rawArtist) : '';
            return {
                id: `wikimedia-${String(entry?.pageid ?? `${page}-${index}`)}`,
                provider: 'wikimedia',
                title,
                thumbnailUrl,
                imageUrl,
                sourceUrl,
                attribution: attribution || undefined,
                fetchRoute,
                wikimediaTitle: typeof entry?.title === 'string' ? entry.title : undefined,
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);
        const hasMore = !!payload?.continue?.gsroffset || results.length >= imageSearchPageSize;
        return { results, hasMore };
    }

    function buildDanbooruSearchTags(query: string) {
        const rawTokens = String(query || '').trim().split(/\s+/).filter(Boolean);
        if (rawTokens.length === 0) return '';

        const dedupedTokens: string[] = [];
        const seen = new Set<string>();
        for (let i = 0; i < rawTokens.length; i += 1) {
            const token = rawTokens[i];
            const key = token.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            dedupedTokens.push(token);
        }

        const hasRatingGeneral = dedupedTokens.some((token) => token.toLowerCase() === 'rating:general');
        let countedTokens = dedupedTokens.filter((token) => token.toLowerCase() !== 'rating:general');

        if (imageSearchAppendNoVideoTag && !countedTokens.some((token) => token.toLowerCase() === '-video')) {
            countedTokens = [...countedTokens, '-video'];
        }

        const maxCountedTags = 2;
        if (countedTokens.length > maxCountedTags) {
            if (imageSearchAppendNoVideoTag && countedTokens.some((token) => token.toLowerCase() === '-video')) {
                const nonVideoTags = countedTokens.filter((token) => token.toLowerCase() !== '-video');
                const keepCount = Math.max(0, maxCountedTags - 1);
                countedTokens = [...nonVideoTags.slice(0, keepCount), '-video'];
            } else {
                countedTokens = countedTokens.slice(0, maxCountedTags);
            }
        }

        const finalTokens = [...countedTokens];
        if (!imageSearchShowExplicit || hasRatingGeneral) {
            finalTokens.push('rating:general');
        }
        return finalTokens.join(' ').trim();
    }

    async function fetchDanbooruPostsByTags(tags: string, page: number) {
        const queryParts = [
            `tags=${encodeURIComponent(tags)}`,
            `limit=${encodeURIComponent(String(imageSearchPageSize))}`,
            `page=${encodeURIComponent(String(page))}`,
            `api_key=${encodeURIComponent(danbooruApiKey.trim())}`,
        ];
        if (danbooruUsername.trim()) {
            queryParts.push(`login=${encodeURIComponent(danbooruUsername.trim())}`);
        }
        const endpoint = `https://danbooru.donmai.us/posts.json?${queryParts.join('&')}`;
        const response = await fetchJsonDirectOrProxy(endpoint, {
            headers: { 'Accept': 'application/json' },
        }, {
            provider: 'danbooru',
            task: 'anythingElse',
        });
        const payload = response.data;
        const fetchRoute = response.route;
        if (Array.isArray(payload)) {
            return { posts: payload, fetchRoute };
        }
        if (payload && typeof payload === 'object') {
            if (Array.isArray((payload as any).posts)) {
                return { posts: (payload as any).posts, fetchRoute };
            }
            const message = String((payload as any).message || (payload as any).reason || (payload as any).error || '').trim();
            if (message) {
                throw new Error(message);
            }
        }
        return { posts: [], fetchRoute };
    }

    async function fetchDanbooruImageSearch(query: string, page: number) {
        const requestedTags = buildDanbooruSearchTags(query);
        const danbooruResult = await fetchDanbooruPostsByTags(requestedTags, page);
        const posts = danbooruResult.posts;
        const fetchRoute = danbooruResult.fetchRoute;
        const visiblePosts = imageSearchAppendNoVideoTag
            ? posts
            : posts.filter((post: any) => {
                const rawTags = typeof post?.tag_string === 'string'
                    ? post.tag_string
                    : (typeof post?.tag_string_general === 'string' ? post.tag_string_general : '');
                const tokens = rawTags.toLowerCase().split(/\s+/).filter(Boolean);
                return !tokens.includes('video');
            });

        const getDanbooruVariantUrl = (post: any, types: string[]) => {
            const variants = Array.isArray(post?.media_asset?.variants) ? post.media_asset.variants : [];
            if (!variants.length) return '';
            for (let i = 0; i < types.length; i += 1) {
                const desiredType = types[i];
                const match = variants.find((entry: any) => String(entry?.type || '').toLowerCase() === desiredType.toLowerCase());
                const variantUrl = normalizeImageSearchUrl(match?.url, 'https://danbooru.donmai.us');
                if (variantUrl) return variantUrl;
            }
            return '';
        };

        const results: ImageSearchResult[] = visiblePosts.map((post: any, index: number) => {
            const originalVariantUrl = getDanbooruVariantUrl(post, ['original']);
            const sampleVariantUrl = getDanbooruVariantUrl(post, ['sample', '720x720', '360x360']);
            const thumbVariantUrl = getDanbooruVariantUrl(post, ['180x180', '360x360', '720x720', 'sample']);

            const imageUrl = normalizeImageSearchUrl(
                post?.large_file_url || post?.file_url || originalVariantUrl || sampleVariantUrl,
                'https://danbooru.donmai.us',
            );
            const addPreferredUrl = normalizeImageSearchUrl(
                sampleVariantUrl || post?.large_file_url || post?.preview_file_url || post?.file_url || imageUrl,
                'https://danbooru.donmai.us',
            );
            const addMaxUrl = normalizeImageSearchUrl(
                originalVariantUrl || post?.file_url || post?.large_file_url || imageUrl,
                'https://danbooru.donmai.us',
            );
            const thumbnailUrl = normalizeImageSearchUrl(
                thumbVariantUrl || post?.preview_file_url || sampleVariantUrl || imageUrl,
                'https://danbooru.donmai.us',
            );
            const sourceUrl = normalizeImageSearchUrl(post?.source || `https://danbooru.donmai.us/posts/${post?.id ?? ''}`, 'https://danbooru.donmai.us');
            const rawTags = typeof post?.tag_string === 'string' ? post.tag_string.trim() : '';
            const title = rawTags
                ? rawTags.split(/\s+/).slice(0, 8).join(' ')
                : `Danbooru #${post?.id ?? `${page}-${index}`}`;
            return {
                id: `danbooru-${String(post?.id ?? `${page}-${index}`)}`,
                provider: 'danbooru',
                title,
                thumbnailUrl,
                imageUrl,
                addPreferredUrl: addPreferredUrl || imageUrl,
                addMaxUrl: addMaxUrl || imageUrl,
                sourceUrl,
                attribution: post?.rating ? `Rating: ${String(post.rating).toUpperCase()}` : undefined,
                fetchRoute,
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);
        return {
            results,
            // Use raw API page size for pagination; visible results may be fewer after local filters (e.g., removing video-tagged posts).
            hasMore: posts.length >= imageSearchPageSize,
        };
    }

    function parseSafeBooruPosts(payload: any) {
        if (Array.isArray(payload)) return payload;
        if (!payload || typeof payload !== 'object') return [];
        const postList = (payload as any).post;
        if (Array.isArray(postList)) return postList;
        if (postList && typeof postList === 'object') return [postList];
        return [];
    }

    function getSafeBooruHasMore(payload: any, posts: any[], page: number) {
        if (posts.length >= imageSearchPageSize) return true;
        if (!payload || typeof payload !== 'object') return false;
        const attrs = (payload as any)['@attributes'];
        if (!attrs || typeof attrs !== 'object') return false;
        const total = Number((attrs as any).count ?? 0);
        if (!Number.isFinite(total) || total <= 0) return false;
        return page * imageSearchPageSize < total;
    }

    async function fetchSafeBooruImageSearch(query: string, page: number) {
        const endpoint = new URL('https://safebooru.org/index.php');
        endpoint.searchParams.set('page', 'dapi');
        endpoint.searchParams.set('s', 'post');
        endpoint.searchParams.set('q', 'index');
        endpoint.searchParams.set('json', '1');
        endpoint.searchParams.set('limit', String(imageSearchPageSize));
        endpoint.searchParams.set('pid', String(Math.max(0, page - 1)));
        endpoint.searchParams.set('tags', String(query || '').trim().replace(/\s+/g, ' '));
        const response = await fetchJsonDirectOrProxy(
            endpoint.toString(),
            { headers: { 'Accept': 'application/json' } },
            { provider: 'safebooru', task: 'anythingElse' },
        );
        const payload = response.data;
        const fetchRoute = response.route;
        const posts = parseSafeBooruPosts(payload);
        const results: ImageSearchResult[] = posts.map((post: any, index: number) => {
            const imageUrl = normalizeImageSearchUrl(post?.file_url, 'https://safebooru.org');
            const sampleUrl = normalizeImageSearchUrl(post?.sample_url || post?.preview_url || imageUrl, 'https://safebooru.org');
            const thumbnailUrl = normalizeImageSearchUrl(post?.preview_url || post?.sample_url || imageUrl, 'https://safebooru.org');
            const sourceUrl = normalizeImageSearchUrl(
                `https://safebooru.org/index.php?page=post&s=view&id=${encodeURIComponent(String(post?.id ?? ''))}`,
                'https://safebooru.org',
            );
            const rawTags = typeof post?.tags === 'string' ? post.tags.trim() : '';
            const title = rawTags
                ? rawTags.split(/\s+/).slice(0, 8).join(' ')
                : `SafeBooru #${post?.id ?? `${page}-${index}`}`;
            return {
                id: `safebooru-${String(post?.id ?? `${page}-${index}`)}`,
                provider: 'safebooru',
                title,
                thumbnailUrl,
                imageUrl,
                addPreferredUrl: sampleUrl || imageUrl,
                addMaxUrl: imageUrl,
                sourceUrl,
                attribution: post?.rating ? `Rating: ${String(post.rating).toUpperCase()}` : undefined,
                fetchRoute,
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);
        return {
            results,
            hasMore: getSafeBooruHasMore(payload, posts, page),
        };
    }

    function getBoundedImageDimensions(width: number, height: number, maxLongestSide: number) {
        const safeMax = Math.max(1, Math.floor(Number(maxLongestSide || 1)));
        const safeWidth = Math.max(1, Math.floor(Number(width || 0)));
        const safeHeight = Math.max(1, Math.floor(Number(height || 0)));
        if (!Number.isFinite(safeWidth) || !Number.isFinite(safeHeight) || safeWidth <= 0 || safeHeight <= 0) {
            return { width: safeMax, height: safeMax };
        }
        const longest = Math.max(safeWidth, safeHeight);
        const scale = longest > safeMax ? (safeMax / longest) : 1;
        return {
            width: Math.max(1, Math.round(safeWidth * scale)),
            height: Math.max(1, Math.round(safeHeight * scale)),
        };
    }

    function buildCivitaiSizedUrl(sourceUrl: string, width: number, height: number, maxLongestSide: number) {
        const normalized = String(sourceUrl || '').trim();
        if (!normalized) return '';
        try {
            const target = getBoundedImageDimensions(width, height, maxLongestSide);
            const longest = Math.max(target.width, target.height);
            const parsed = new URL(normalized);
            if (/\/width=\d+/i.test(parsed.pathname)) {
                return normalized.replace(/\/width=\d+/i, `/width=${longest}`);
            }
            parsed.searchParams.set('width', String(longest));
            return parsed.toString();
        } catch (_error) {
            return normalized;
        }
    }

    function isCivitaiResultExplicit(item: any) {
        const nsfw = item?.nsfw;
        if (typeof nsfw === 'boolean') return nsfw;
        if (typeof nsfw === 'number') return nsfw > 0;
        if (typeof nsfw === 'string') {
            const normalized = nsfw.trim().toLowerCase();
            if (!normalized) return false;
            return !(normalized === 'none' || normalized === 'safe' || normalized === 'sfw' || normalized === 'pg');
        }
        const nsfwLevel = Number(item?.nsfwLevel ?? item?.meta?.nsfwLevel ?? item?.meta?.nsfw);
        if (Number.isFinite(nsfwLevel)) return nsfwLevel > 1;
        return false;
    }

    function extractCivitaiNextCursor(metadata: any) {
        const directCursor = String(metadata?.nextCursor || '').trim();
        if (directCursor) return directCursor;
        const nextPageUrl = String(metadata?.nextPage || '').trim();
        if (!nextPageUrl) return '';
        try {
            const parsed = new URL(nextPageUrl, 'https://civitai.com');
            return String(parsed.searchParams.get('cursor') || '').trim();
        } catch (_error) {
            return '';
        }
    }

    function appendCivitaiSearchTerms(target: string[], value: unknown, depth = 0) {
        if (depth > 2 || target.length >= 120) return;
        if (typeof value === 'string') {
            const normalized = value.replace(/\s+/g, ' ').trim().toLowerCase();
            if (normalized) target.push(normalized);
            return;
        }
        if (typeof value === 'number' || typeof value === 'boolean') {
            target.push(String(value).toLowerCase());
            return;
        }
        if (Array.isArray(value)) {
            for (let i = 0; i < value.length && i < 30; i += 1) {
                appendCivitaiSearchTerms(target, value[i], depth + 1);
                if (target.length >= 120) return;
            }
            return;
        }
        if (!value || typeof value !== 'object') return;
        const entries = Object.entries(value as Record<string, unknown>);
        for (let i = 0; i < entries.length && i < 40; i += 1) {
            appendCivitaiSearchTerms(target, entries[i][1], depth + 1);
            if (target.length >= 120) return;
        }
    }

    function buildCivitaiSearchText(item: any) {
        const collected: string[] = [];
        appendCivitaiSearchTerms(collected, item?.title);
        appendCivitaiSearchTerms(collected, item?.name);
        appendCivitaiSearchTerms(collected, item?.username);
        appendCivitaiSearchTerms(collected, item?.baseModel);
        appendCivitaiSearchTerms(collected, item?.type);
        appendCivitaiSearchTerms(collected, item?.meta);
        return collected.join(' ');
    }

    function matchesCivitaiSearchQuery(item: any, normalizedQuery: string) {
        const query = String(normalizedQuery || '').trim().toLowerCase();
        if (!query) return true;
        const tokens = query.split(/\s+/).filter(Boolean);
        if (tokens.length <= 0) return true;
        const haystack = buildCivitaiSearchText(item);
        if (!haystack) return false;
        for (let i = 0; i < tokens.length; i += 1) {
            if (!haystack.includes(tokens[i])) return false;
        }
        return true;
    }

    async function fetchCivitaiImageSearch(query: string, page: number) {
        const token = normalizeCivitaiApiKey(civitaiApiKey);
        if (!token) {
            throw new Error('CivitAI credentials are required before searching.');
        }

        const requestedPage = Math.max(1, Math.floor(page));
        const normalizedQuery = String(query || '').trim().toLowerCase();
        const targetStart = (requestedPage - 1) * imageSearchPageSize;
        const targetEndExclusive = targetStart + imageSearchPageSize;
        const requestBatchSize = Math.max(100, Math.min(200, imageSearchPageSize * 2));
        const maxBatchRequests = Math.max(8, Math.min(40, requestedPage * 8));

        let nextCursor = '';
        let canFetchMore = true;
        let batchCount = 0;
        const matchedItems: any[] = [];
        const seenMatchedIds = new Set<string>();

            while (matchedItems.length < targetEndExclusive && canFetchMore && batchCount < maxBatchRequests) {
                batchCount += 1;
                const endpoint = new URL('https://civitai.com/api/v1/images');
                endpoint.searchParams.set('limit', String(requestBatchSize));
                endpoint.searchParams.set('nsfw', imageSearchShowExplicit ? 'X' : 'None');
                endpoint.searchParams.set('token', token);
                if (nextCursor) {
                    endpoint.searchParams.set('cursor', nextCursor);
                }

                const response = await fetch(endpoint.toString(), {
                    headers: {
                        'Accept': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error(`CivitAI request failed (${response.status}).`);
                }

                const payload = await response.json();
                const items = Array.isArray(payload?.items) ? payload.items : [];
                const metadata = payload?.metadata && typeof payload.metadata === 'object' ? payload.metadata : {};
                const filteredItems = imageSearchShowExplicit
                    ? items
                    : items.filter((item: any) => !isCivitaiResultExplicit(item));

            for (let i = 0; i < filteredItems.length; i += 1) {
                const item = filteredItems[i];
                if (!matchesCivitaiSearchQuery(item, normalizedQuery)) continue;
                const dedupeKey = String(item?.id || `${batchCount}-${i}`).trim();
                if (!dedupeKey || seenMatchedIds.has(dedupeKey)) continue;
                seenMatchedIds.add(dedupeKey);
                matchedItems.push(item);
            }

            const upcomingCursor = extractCivitaiNextCursor(metadata);
            const hasCursorAdvance = !!upcomingCursor && upcomingCursor !== nextCursor;
            canFetchMore = hasCursorAdvance && items.length > 0;
            nextCursor = hasCursorAdvance ? upcomingCursor : '';
        }

        const pageItems = matchedItems.slice(targetStart, targetEndExclusive);
        const reachedBatchRequestLimit = batchCount >= maxBatchRequests && canFetchMore;

        const results: ImageSearchResult[] = normalizeImageSearchResults('civitai', pageItems.map((item: any, index: number) => {
            const imageId = String(item?.id ?? `${page}-${index}`).trim();
            const width = Number(item?.width || 0);
            const height = Number(item?.height || 0);
            const originalUrl = normalizeImageSearchUrl(item?.url || '', 'https://civitai.com');
            const thumbnailUrl = normalizeImageSearchUrl(
                buildCivitaiSizedUrl(originalUrl, width, height, 180) || originalUrl,
                'https://civitai.com',
            );
            const boundedUrl = normalizeImageSearchUrl(
                buildCivitaiSizedUrl(originalUrl, width, height, 1280) || originalUrl,
                'https://civitai.com',
            );
            const sourceUrl = normalizeImageSearchUrl(
                item?.postUrl || (imageId ? `https://civitai.com/images/${encodeURIComponent(imageId)}` : ''),
                'https://civitai.com',
            );
            const username = String(item?.username || item?.user?.username || '').trim();
            const title = String(item?.title || item?.name || '').trim() || `CivitAI #${imageId || `${page}-${index}`}`;
            const attribution = username
                ? `Image by ${username} on CivitAI`
                : 'Image from CivitAI';

            return {
                id: `civitai-${imageId || `${page}-${index}`}`,
                provider: 'civitai',
                title,
                thumbnailUrl,
                imageUrl: boundedUrl || originalUrl,
                addPreferredUrl: boundedUrl || originalUrl,
                addMaxUrl: boundedUrl || originalUrl,
                sourceUrl,
                attribution,
                fetchRoute: { mode: 'direct' },
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl));

        const hasMore = matchedItems.length > targetEndExclusive
            || (matchedItems.length >= targetEndExclusive && canFetchMore)
            || reachedBatchRequestLimit;

        return {
            results,
            hasMore,
        };
    }

    function buildPexelsSizedUrl(sourceUrl: string, width: number, height: number, maxLongestSide: number) {
        const normalized = String(sourceUrl || '').trim();
        if (!normalized) return '';
        try {
            const url = new URL(normalized);
            const numericWidth = Number(width || 0);
            const numericHeight = Number(height || 0);
            const useHeight = Number.isFinite(numericHeight) && Number.isFinite(numericWidth)
                ? numericHeight > numericWidth
                : false;
            url.searchParams.set('auto', 'compress');
            url.searchParams.set('cs', 'tinysrgb');
            if (useHeight) {
                url.searchParams.delete('w');
                url.searchParams.set('h', String(Math.max(1, Math.floor(maxLongestSide))));
            } else {
                url.searchParams.delete('h');
                url.searchParams.set('w', String(Math.max(1, Math.floor(maxLongestSide))));
            }
            return url.toString();
        } catch (_error) {
            return normalized;
        }
    }

    async function fetchPexelsImageSearch(query: string, page: number) {
        const endpoint = new URL('https://api.pexels.com/v1/search');
        endpoint.searchParams.set('query', String(query || '').trim());
        endpoint.searchParams.set('page', String(Math.max(1, Math.floor(page))));
        endpoint.searchParams.set('per_page', String(imageSearchPageSize));

        const response = await fetch(endpoint.toString(), {
            headers: {
                'Accept': 'application/json',
                'Authorization': pexelsDefaultApiKey,
            },
        });

        if (!response.ok) {
            throw new Error(`Pexels request failed (${response.status}).`);
        }

        const payload = await response.json();
        const photos = Array.isArray(payload?.photos) ? payload.photos : [];
        const results: ImageSearchResult[] = photos.map((photo: any, index: number) => {
            const numericWidth = Number(photo?.width || 0);
            const numericHeight = Number(photo?.height || 0);
            const originalUrl = normalizeImageSearchUrl(
                photo?.src?.original || photo?.src?.large2x || photo?.src?.large || photo?.src?.medium || '',
                'https://images.pexels.com',
            );
            const thumbnailUrl = normalizeImageSearchUrl(
                buildPexelsSizedUrl(originalUrl, numericWidth, numericHeight, 180)
                || photo?.src?.tiny
                || photo?.src?.small
                || photo?.src?.medium
                || originalUrl,
                'https://images.pexels.com',
            );
            const boundedUrl = normalizeImageSearchUrl(
                buildPexelsSizedUrl(originalUrl, numericWidth, numericHeight, 1280)
                || photo?.src?.large2x
                || photo?.src?.large
                || photo?.src?.medium
                || originalUrl,
                'https://images.pexels.com',
            );
            const sourceUrl = normalizeImageSearchUrl(photo?.url, 'https://www.pexels.com');
            const photographerName = String(photo?.photographer || '').trim();
            const title = String(photo?.alt || '').trim() || `Pexels #${String(photo?.id ?? `${page}-${index}`)}`;
            const attribution = photographerName
                ? `Photo by ${photographerName} on Pexels`
                : 'Photo from Pexels';

            return {
                id: `pexels-${String(photo?.id ?? `${page}-${index}`)}`,
                provider: 'pexels',
                title,
                thumbnailUrl,
                imageUrl: boundedUrl || originalUrl,
                addPreferredUrl: boundedUrl || originalUrl,
                addMaxUrl: boundedUrl || originalUrl,
                sourceUrl,
                attribution,
                fetchRoute: { mode: 'direct' },
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);

        return {
            results,
            hasMore: !!payload?.next_page || results.length >= imageSearchPageSize,
        };
    }

    function buildPixabaySizedUrl(sourceUrl: string, targetSize: 180 | 1280) {
        const normalized = String(sourceUrl || '').trim();
        if (!normalized) return '';
        // Pixabay URLs commonly end with _150/_640/_1280 before extension.
        const updated = normalized.replace(/_(150|640|960|1280)(\.[a-z0-9]+)(\?.*)?$/i, `_${targetSize}$2$3`);
        if (updated !== normalized) return updated;
        return normalized;
    }

    async function fetchPixabayImageSearch(query: string, page: number) {
        const endpoint = new URL('https://pixabay.com/api/');
        endpoint.searchParams.set('key', pixabayDefaultApiKey);
        endpoint.searchParams.set('q', String(query || '').trim());
        endpoint.searchParams.set('page', String(Math.max(1, Math.floor(page))));
        endpoint.searchParams.set('per_page', String(imageSearchPageSize));
        endpoint.searchParams.set('image_type', 'photo');
        endpoint.searchParams.set('safesearch', imageSearchShowExplicit ? 'false' : 'true');

        const response = await fetch(endpoint.toString(), {
            headers: { 'Accept': 'application/json' },
        });

        if (!response.ok) {
            throw new Error(`Pixabay request failed (${response.status}).`);
        }

        const payload = await response.json();
        const hits = Array.isArray(payload?.hits) ? payload.hits : [];
        const results: ImageSearchResult[] = hits.map((hit: any, index: number) => {
            const webformatUrl = normalizeImageSearchUrl(hit?.webformatURL || '', 'https://pixabay.com');
            const previewUrl = normalizeImageSearchUrl(hit?.previewURL || '', 'https://pixabay.com');
            const largeUrl = normalizeImageSearchUrl(hit?.largeImageURL || '', 'https://pixabay.com');
            const sourceUrl = normalizeImageSearchUrl(hit?.pageURL || '', 'https://pixabay.com');
            const thumbnailUrl = normalizeImageSearchUrl(
                buildPixabaySizedUrl(webformatUrl || previewUrl, 180)
                || previewUrl
                || webformatUrl
                || largeUrl,
                'https://pixabay.com',
            );
            const boundedUrl = normalizeImageSearchUrl(
                buildPixabaySizedUrl(largeUrl || webformatUrl || previewUrl, 1280)
                || largeUrl
                || webformatUrl
                || previewUrl,
                'https://pixabay.com',
            );
            const username = String(hit?.user || '').trim();
            const tags = String(hit?.tags || '').trim();
            const title = tags || `Pixabay #${String(hit?.id ?? `${page}-${index}`)}`;
            const attribution = username
                ? `Image by ${username} on Pixabay`
                : 'Image from Pixabay';

            return {
                id: `pixabay-${String(hit?.id ?? `${page}-${index}`)}`,
                provider: 'pixabay',
                title,
                thumbnailUrl,
                imageUrl: boundedUrl,
                addPreferredUrl: boundedUrl,
                addMaxUrl: boundedUrl,
                sourceUrl,
                attribution,
                fetchRoute: { mode: 'direct' },
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);

        return {
            results,
            hasMore: results.length >= imageSearchPageSize,
        };
    }

    async function fetchPicsumListPage(page: number) {
        const endpoint = new URL('https://picsum.photos/v2/list');
        endpoint.searchParams.set('page', String(Math.max(1, Math.floor(page))));
        const response = await fetchJsonDirectOrProxy(endpoint.toString(), {
            headers: { 'Accept': 'application/json' },
        });
        const payload = response.data;
        return {
            rows: Array.isArray(payload) ? payload : [],
            fetchRoute: response.route,
        };
    }

    function shuffleArray<T>(list: T[]) {
        const output = list.slice();
        for (let i = output.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = output[i];
            output[i] = output[j];
            output[j] = temp;
        }
        return output;
    }

    async function fetchPicsumImageSearch(page: number) {
        const desiredCount = picsumImageSearchPageSize;
        const uniqueById = new Map<string, any>();
        let attempts = 0;
        while (uniqueById.size < desiredCount && attempts < 8) {
            attempts += 1;
            const randomPage = Math.floor(Math.random() * picsumMaxPage) + 1;
            const listPage = await fetchPicsumListPage(randomPage);
            const sourceRows = listPage.rows;
            const fetchRoute = listPage.fetchRoute;
            if (!sourceRows.length) continue;
            const randomized = shuffleArray(sourceRows);
            for (let i = 0; i < randomized.length; i += 1) {
                const item = randomized[i];
                const id = String(item?.id ?? '').trim();
                if (!id || uniqueById.has(id)) continue;
                uniqueById.set(id, { ...item, __iccFetchRoute: fetchRoute });
                if (uniqueById.size >= desiredCount) break;
            }
        }
        const rows = Array.from(uniqueById.values()).slice(0, desiredCount);
        if (!rows.length) {
            throw new Error('No Picsum results returned.');
        }
        const results: ImageSearchResult[] = rows.map((entry: any, index: number) => {
            const id = String(entry?.id ?? `${page}-${index}`).trim();
            const encodedId = encodeURIComponent(id);
            const imageUrl = normalizeImageSearchUrl(
                entry?.download_url || `https://picsum.photos/id/${encodedId}/1600/1200`,
                'https://picsum.photos',
            );
            const width = Math.max(1, Math.floor(Number(entry?.width || 0) || 0));
            const height = Math.max(1, Math.floor(Number(entry?.height || 0) || 0));
            const longestSide = Math.max(width, height);
            const scale = longestSide > 1280 ? (1280 / longestSide) : 1;
            const boundedWidth = Math.max(1, Math.round(width * scale) || 1280);
            const boundedHeight = Math.max(1, Math.round(height * scale) || 1280);
            const boundedUrl = normalizeImageSearchUrl(
                `https://picsum.photos/id/${encodedId}/${boundedWidth}/${boundedHeight}`,
                'https://picsum.photos',
            );
            const thumbnailUrl = normalizeImageSearchUrl(
                `https://picsum.photos/id/${encodedId}/480/320`,
                'https://picsum.photos',
            );
            const sourceUrl = normalizeImageSearchUrl(
                entry?.url || `https://picsum.photos/id/${encodedId}`,
                'https://picsum.photos',
            );
            const author = typeof entry?.author === 'string' ? entry.author.trim() : '';
            return {
                id: `picsum-${id || `${page}-${index}`}`,
                provider: 'picsum',
                title: author ? `Picsum #${id} by ${author}` : `Picsum #${id}`,
                thumbnailUrl,
                imageUrl: boundedUrl || imageUrl,
                addPreferredUrl: boundedUrl || imageUrl,
                addMaxUrl: imageUrl,
                sourceUrl,
                attribution: author || undefined,
                fetchRoute: (entry as any).__iccFetchRoute ?? { mode: 'direct' },
            };
        }).filter((entry: ImageSearchResult) => !!entry.imageUrl);
        return {
            results,
            hasMore: true,
        };
    }

    async function blobToDataUrl(blob: Blob) {
        return await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => reject(reader.error || new Error('Unable to read image blob.'));
            reader.readAsDataURL(blob);
        });
    }

    async function resizeImageBlobToMaxLongestSide(blob: Blob, maxLongestSide: number) {
        const safeMax = Math.max(1, Math.floor(Number(maxLongestSide || 1)));
        if (!(blob instanceof Blob) || !safeMax || !String(blob.type || '').startsWith('image/')) {
            return blob;
        }

        const objectUrl = URL.createObjectURL(blob);
        try {
            const image = await new Promise<HTMLImageElement>((resolve, reject) => {
                const next = new Image();
                next.onload = () => resolve(next);
                next.onerror = () => reject(new Error('Unable to decode image blob.'));
                next.src = objectUrl;
            });
            const width = Math.max(1, Number(image.naturalWidth || image.width || 0));
            const height = Math.max(1, Number(image.naturalHeight || image.height || 0));
            const longest = Math.max(width, height);
            if (!Number.isFinite(longest) || longest <= safeMax) {
                return blob;
            }
            const scale = safeMax / longest;
            const nextWidth = Math.max(1, Math.round(width * scale));
            const nextHeight = Math.max(1, Math.round(height * scale));
            const canvas = document.createElement('canvas');
            canvas.width = nextWidth;
            canvas.height = nextHeight;
            const context = canvas.getContext('2d');
            if (!context) {
                return blob;
            }
            context.imageSmoothingEnabled = true;
            context.drawImage(image, 0, 0, nextWidth, nextHeight);
            const sourceType = String(blob.type || '').toLowerCase();
            const outputType = sourceType.startsWith('image/') ? sourceType : 'image/webp';
            const outputQuality = outputType === 'image/jpeg' || outputType === 'image/webp' ? 0.92 : undefined;
            const resized = await new Promise<Blob | null>((resolve) => {
                canvas.toBlob((nextBlob) => resolve(nextBlob), outputType, outputQuality);
            });
            return resized || blob;
        } catch (_error) {
            return blob;
        } finally {
            URL.revokeObjectURL(objectUrl);
        }
    }

    function buildImageSearchProxyImageUrls(prefix: string, imageUrl: string) {
        const urls: string[] = [buildImageSearchProxyUrl(prefix, imageUrl)];
        // Secondary fallback for binary payloads when the JSON wrapper endpoint is used.
        if (prefix.includes('api.allorigins.win/get?url=')) {
            urls.push(`https://api.allorigins.win/raw?url=${encodeURIComponent(imageUrl)}`);
        }
        return urls;
    }

    async function parseImageProxyBlob(prefix: string, response: Response) {
        if (prefix.includes('api.allorigins.win/get?url=')) {
            const wrapped = await response.json();
            const code = Number((wrapped as any)?.status?.http_code ?? 0);
            if (!Number.isFinite(code) || code < 200 || code >= 300) {
                throw new Error(`AllOrigins get wrapper returned status ${code || 'unknown'}.`);
            }
            const contents = typeof (wrapped as any)?.contents === 'string' ? (wrapped as any).contents : '';
            if (!contents.trim()) {
                throw new Error('AllOrigins get wrapper returned empty contents.');
            }
            if (contents.startsWith('data:')) {
                const dataResponse = await fetch(contents);
                if (!dataResponse.ok) throw new Error(`Invalid wrapped data URL (${dataResponse.status}).`);
                return await dataResponse.blob();
            }
            // If the wrapper contains a text URL, fetch it as a final step.
            if (/^https?:\/\//i.test(contents.trim())) {
                const dataResponse = await fetch(contents.trim());
                if (!dataResponse.ok) throw new Error(`Wrapped source fetch failed (${dataResponse.status}).`);
                return await dataResponse.blob();
            }
            throw new Error('AllOrigins get wrapper did not return image data.');
        }
        return await response.blob();
    }

    async function fetchImageBlobForSearchUrl(
        imageUrl: string,
        route?: ImageSearchFetchRoute,
        preferProxyOnly = false,
        signal?: AbortSignal,
        options?: {
            provider?: ImageSearchProviderId;
            task?: ImageSearchProxyTask;
            enableSafeBooruCorsLolAttempt?: boolean;
        },
    ) {
        const targetUrl = String(imageUrl || '').trim();
        if (!targetUrl) throw new Error('Image URL is missing.');

        const attempts: Array<{ url: string; proxyPrefix?: string }> = [];
        const seen = new Set<string>();
        const forceDirectOnly = options?.provider === 'civitai';
        const pushAttempt = (url: string, proxyPrefix?: string) => {
            const next = String(url || '').trim();
            if (!next || seen.has(next)) return;
            seen.add(next);
            attempts.push({ url: next, proxyPrefix });
        };

        if (forceDirectOnly) {
            if (!preferProxyOnly) pushAttempt(targetUrl);
        } else {
        const customPrefixes = getConfiguredCustomProxyPrefixesShuffled();
        if (shouldPutCustomProxyFirst() && customPrefixes.length > 0) {
            for (let i = 0; i < customPrefixes.length; i += 1) {
                const prefix = customPrefixes[i];
                const customFirstUrls = buildImageSearchProxyImageUrls(prefix, targetUrl);
                for (let j = 0; j < customFirstUrls.length; j += 1) {
                    pushAttempt(customFirstUrls[j], prefix);
                }
            }
        }

        if (
            (options?.provider === 'danbooru' || options?.provider === 'wikimedia' || options?.provider === 'safebooru')
            && (options?.task || 'default') === 'imageAdd'
        ) {
            const orderedPrefixes = getImageSearchProxyPrefixes({
                provider: options?.provider,
                task: 'imageAdd',
            });
            if (options?.provider === 'safebooru') {
                const allOriginsPrefixes = orderedPrefixes.filter((prefix) =>
                    prefix === imageSearchAllOriginsRawProxyPrefix || prefix === imageSearchAllOriginsGetProxyPrefix,
                );
                const remainingPrefixes = orderedPrefixes.filter((prefix) =>
                    prefix !== imageSearchAllOriginsRawProxyPrefix && prefix !== imageSearchAllOriginsGetProxyPrefix,
                );
                for (let i = 0; i < allOriginsPrefixes.length; i += 1) {
                    const prefix = allOriginsPrefixes[i];
                    const urls = buildImageSearchProxyImageUrls(prefix, targetUrl);
                    for (let j = 0; j < urls.length; j += 1) {
                        pushAttempt(urls[j], prefix);
                    }
                }
                if (!preferProxyOnly) {
                    pushAttempt(targetUrl);
                }
                for (let i = 0; i < remainingPrefixes.length; i += 1) {
                    const prefix = remainingPrefixes[i];
                    const urls = buildImageSearchProxyImageUrls(prefix, targetUrl);
                    for (let j = 0; j < urls.length; j += 1) {
                        pushAttempt(urls[j], prefix);
                    }
                }
            } else {
                if (!preferProxyOnly) {
                    pushAttempt(targetUrl);
                }
                for (let i = 0; i < orderedPrefixes.length; i += 1) {
                    const prefix = orderedPrefixes[i];
                    const urls = buildImageSearchProxyImageUrls(prefix, targetUrl);
                    for (let j = 0; j < urls.length; j += 1) {
                        pushAttempt(urls[j], prefix);
                    }
                }
            }
        } else {
            if (route?.mode === 'proxy' && route.proxyPrefix) {
                const preferredUrls = buildImageSearchProxyImageUrls(route.proxyPrefix, targetUrl);
                for (let i = 0; i < preferredUrls.length; i += 1) {
                    pushAttempt(preferredUrls[i], route.proxyPrefix);
                }
                // Fallback direct if proxy source used for listing but image proxy fails.
                if (!preferProxyOnly) pushAttempt(targetUrl);
            } else {
                if (!preferProxyOnly) pushAttempt(targetUrl);
            }

            if (route?.mode === 'direct' || !route) {
                const orderedPrefixes = getImageSearchProxyPrefixes({
                    provider: options?.provider,
                    task: options?.task || 'default',
                });
                for (let i = 0; i < orderedPrefixes.length; i += 1) {
                    const prefix = orderedPrefixes[i];
                    const fallbackUrls = buildImageSearchProxyImageUrls(prefix, targetUrl);
                    for (let j = 0; j < fallbackUrls.length; j += 1) {
                        pushAttempt(fallbackUrls[j], prefix);
                    }
                }
            }
        }
        }

        let lastError: Error | null = null;
        for (let i = 0; i < attempts.length; i += 1) {
            const candidate = attempts[i];
            try {
                const response = await fetch(candidate.url, { signal });
                if (!response.ok) {
                    throw new Error(`Failed to fetch image (${response.status}).`);
                }
                if (candidate.proxyPrefix) {
                    return await parseImageProxyBlob(candidate.proxyPrefix, response);
                }
                return await response.blob();
            } catch (error: any) {
                lastError = error instanceof Error ? error : new Error(String(error || 'Image fetch failed.'));
            }
        }

        throw lastError || new Error('Unable to fetch image from provider.');
    }

    async function resolveWikimediaAddImageTarget(result: ImageSearchResult, retrieveMaxImageSize = false, signal?: AbortSignal) {
        const fallbackUrl = String(result?.imageUrl || '').trim();
        if (retrieveMaxImageSize) {
            return {
                imageUrl: fallbackUrl,
                fetchRoute: result.fetchRoute,
            };
        }
        const title = String(result?.wikimediaTitle || '').trim();
        if (!title) {
            return {
                imageUrl: fallbackUrl,
                fetchRoute: result.fetchRoute,
            };
        }

        try {
            const endpoint = new URL('https://commons.wikimedia.org/w/api.php');
            endpoint.searchParams.set('action', 'query');
            endpoint.searchParams.set('titles', title);
            endpoint.searchParams.set('prop', 'imageinfo');
            endpoint.searchParams.set('iiprop', 'url');
            endpoint.searchParams.set('iiurlwidth', '1280');
            endpoint.searchParams.set('iiurlheight', '1280');
            endpoint.searchParams.set('format', 'json');
            endpoint.searchParams.set('origin', '*');
            const response = await fetchJsonDirectOrProxy(
                endpoint.toString(),
                { headers: { 'Accept': 'application/json' }, signal },
                { provider: 'wikimedia', task: 'anythingElse' },
            );
            const pages = response.data?.query?.pages ? Object.values(response.data.query.pages) : [];
            const first = pages.length > 0 ? pages[0] as any : null;
            const info = Array.isArray(first?.imageinfo) ? first.imageinfo[0] : first?.imageinfo?.[0];
            const boundedUrl = normalizeImageSearchUrl(info?.thumburl || info?.url || fallbackUrl, 'https://upload.wikimedia.org');
            return {
                imageUrl: boundedUrl || fallbackUrl,
                fetchRoute: response.route ?? result.fetchRoute,
            };
        } catch (_error) {
            return {
                imageUrl: fallbackUrl,
                fetchRoute: result.fetchRoute,
            };
        }
    }

    async function resolveImageSearchAddTarget(result: ImageSearchResult, signal?: AbortSignal) {
        let imageUrl = String(result?.imageUrl || '').trim();
        let route = result.fetchRoute;
        if (!imageUrl) {
            return { imageUrl: '', fetchRoute: route };
        }

        if (result.provider === 'wikimedia') {
            const bounded = await resolveWikimediaAddImageTarget(result, !!imageSearchRetrieveMaxImageSize, signal);
            imageUrl = String(bounded.imageUrl || imageUrl).trim();
            route = bounded.fetchRoute ?? route;
            return { imageUrl, fetchRoute: route };
        }

        const preferredAddUrl = String(
            imageSearchRetrieveMaxImageSize
                ? (result.addMaxUrl || '')
                : (result.addPreferredUrl || ''),
        ).trim();
        if (preferredAddUrl) {
            imageUrl = preferredAddUrl;
        }

        return { imageUrl, fetchRoute: route };
    }

    async function fetchImageBlobFromSearchResult(result: ImageSearchResult, signal?: AbortSignal) {
        const addTarget = await resolveImageSearchAddTarget(result, signal);
        let imageUrl = String(addTarget.imageUrl || '').trim();
        if (!imageUrl) throw new Error('Image URL is missing.');
        const route = addTarget.fetchRoute ?? result.fetchRoute;
        let blob = await fetchImageBlobForSearchUrl(
            imageUrl,
            route,
            false,
            signal,
            {
                provider: result.provider,
                task: 'imageAdd',
                enableSafeBooruCorsLolAttempt: imageSearchEnableCorsLolSafeBooruAttempt,
            },
        );
        if (result.provider === 'civitai') {
            blob = await resizeImageBlobToMaxLongestSide(blob, 1280);
        }
        return { blob, imageUrl };
    }

    function clearImageSearchAddTimeout(reservation: ImageSearchAddReservation | null) {
        if (!reservation?.timeoutHandle) return;
        clearTimeout(reservation.timeoutHandle);
        reservation.timeoutHandle = null;
    }

    function abortImageSearchAddRequest(reservation: ImageSearchAddReservation | null) {
        if (!reservation?.controller) return;
        try {
            reservation.controller.abort();
        } catch (_error) {
            // Ignore abort failures.
        }
    }

    function isImageSearchReservationTargetValid(reservation: ImageSearchAddReservation | null) {
        if (!reservation || !reservation.sourceObject || !reservation.sourceProp) return false;
        const resolved = resolveReservationTarget(reservation);
        if (!resolved?.obj || typeof resolved.obj !== 'object') return false;
        if (!resolved.prop || typeof resolved.prop !== 'string') return false;
        return true;
    }

    function setImageForTarget(target: CommonImage, prop: string, value: string) {
        const targetKey = getImageUploadReservationKeyForTarget(target, prop);
        const currentKey = getCurrentImageUploadReservationKey();
        if (targetKey && targetKey === currentKey) {
            setImage(target, prop, value);
            return;
        }
        target[prop] = value;
    }

    function resolveReservationTarget(reservation: ImageSearchAddReservation) {
        const registered = getRegisteredImageUploadTarget(reservation.key);
        if (registered?.obj && registered?.prop) return registered;
        return { obj: reservation.sourceObject, prop: reservation.sourceProp };
    }

    function setImageSearchLoadingPlaceholderForTarget(target: CommonImage, prop: string) {
        if (!target || !prop) return;
        const useSavedImageKey = getUseSavedImageKeyForProp(prop);
        target[useSavedImageKey] = false;
        target.imageLink = '';
        setImageForTarget(target, prop, imageSearchLoadingPreviewUrl);
        if (getImageUploadReservationKeyForTarget(target, prop) === getCurrentImageUploadReservationKey()) {
            imgIsUrl = false;
        }
    }

    function restoreImageSearchAddReservationSnapshot(reservation: ImageSearchAddReservation | null) {
        if (!reservation || !isImageSearchReservationTargetValid(reservation)) return;
        const resolved = resolveReservationTarget(reservation);
        const target = resolved.obj;
        const prop = resolved.prop;
        const useSavedImageKey = getUseSavedImageKeyForProp(prop);
        const savedImageIdKey = getSavedImageIdKeyForProp(prop);
        const savedImageIdExpressionKey = `${savedImageIdKey}Expression`;
        target[useSavedImageKey] = reservation.previousUseSavedImage;
        target[savedImageIdKey] = reservation.previousSavedImageId;
        target[savedImageIdExpressionKey] = reservation.previousSavedImageIdExpression;
        setImageForTarget(target, prop, typeof reservation.previousImage === 'string' ? reservation.previousImage : '');
        if (typeof reservation.previousImageLink === 'string') {
            target.imageLink = reservation.previousImageLink;
        } else {
            delete target.imageLink;
        }
        if (getImageUploadReservationKeyForTarget(target, prop) === getCurrentImageUploadReservationKey()) {
            imgIsUrl = reservation.previousImgIsUrl;
        }
    }

    function finalizeImageSearchAddReservation(key: string, token: number) {
        const active = getSharedImageUploadReservation(key);
        if (!active || active.token !== token) return false;
        clearImageSearchAddTimeout(active);
        abortImageSearchAddRequest(active);
        clearSharedImageUploadReservation(key);
        syncLocalImageSearchAddReservation();
        return true;
    }

    function cancelActiveImageSearchAddReservation(
        reason: 'swap' | 'preview-click' | 'timeout' | 'manual' = 'manual',
        keyOverride = '',
    ) {
        const key = keyOverride || getCurrentImageUploadReservationKey();
        if (!key) {
            if (String(getImage(imgObject, imgProp) || '').trim() === imageSearchLoadingPreviewUrl) {
                setImage(imgObject, imgProp, '');
                imgIsUrl = false;
            }
            return;
        }
        const reservation = getSharedImageUploadReservation(key);
        if (!reservation) {
            if (String(getImage(imgObject, imgProp) || '').trim() === imageSearchLoadingPreviewUrl) {
                setImage(imgObject, imgProp, '');
                imgIsUrl = false;
            }
            syncLocalImageSearchAddReservation();
            return;
        }
        imageSearchAddRunToken += 1;
        clearImageSearchAddTimeout(reservation);
        abortImageSearchAddRequest(reservation);
        clearSharedImageUploadReservation(key);
        restoreImageSearchAddReservationSnapshot(reservation);
        syncLocalImageSearchAddReservation();
        if (reason === 'timeout') {
            imageSearchGlobalError = 'Image load cancelled after 3 minutes.';
        } else if (reason !== 'swap') {
            imageSearchGlobalError = '';
        }
    }

    async function runReservedImageSearchAdd(result: ImageSearchResult, key: string, token: number, signal: AbortSignal) {
        let selectedImageUrl = String(result.imageUrl || '').trim();
        const applyResultAttribution = () => {
            const active = getSharedImageUploadReservation(key);
            if (!active || active.token !== token) return;
            if (!isImageSearchReservationTargetValid(active)) return;
            const resolved = resolveReservationTarget(active);
            if (!imageSearchShowAttribution) return;
            const baseAttribution = String(result.attribution || '').trim();
            const sourceUrl = String(result.sourceUrl || '').trim();
            if (!baseAttribution) {
                resolved.obj.imageSourceTooltip = '';
                return;
            }
            resolved.obj.imageSourceTooltip = sourceUrl ? `${baseAttribution} (${sourceUrl})` : baseAttribution;
        };
        try {
            const loaded = await fetchImageBlobFromSearchResult(result, signal);
            const active = getSharedImageUploadReservation(key);
            if (!active || active.token !== token) return;
            if (!isImageSearchReservationTargetValid(active)) {
                finalizeImageSearchAddReservation(key, token);
                return;
            }
            const resolved = resolveReservationTarget(active);
            const blob = loaded.blob;
            selectedImageUrl = String(loaded.imageUrl || selectedImageUrl).trim();
            const dataUrl = await blobToDataUrl(blob);
            if (!dataUrl) {
                throw new Error('Provider image could not be converted.');
            }
            const useSavedImageKey = getUseSavedImageKeyForProp(resolved.prop);
            resolved.obj[useSavedImageKey] = false;
            resolved.obj.imageLink = '';
            if (getImageUploadReservationKeyForTarget(resolved.obj, resolved.prop) === getCurrentImageUploadReservationKey()) {
                imgIsUrl = false;
            }
            const shouldRunInteractiveImport =
                open
                && getImageUploadReservationKeyForTarget(resolved.obj, resolved.prop) === getCurrentImageUploadReservationKey();
            if (shouldRunInteractiveImport) {
                await importImageWithPolicies(dataUrl);
            }
            const activeAfterImport = getSharedImageUploadReservation(key);
            if (!activeAfterImport || activeAfterImport.token !== token) return;
            if (!isImageSearchReservationTargetValid(activeAfterImport)) {
                finalizeImageSearchAddReservation(key, token);
                return;
            }
            const resolvedAfterImport = resolveReservationTarget(activeAfterImport);
            const importedImageValue = shouldRunInteractiveImport
                ? String(getImage(resolvedAfterImport.obj, resolvedAfterImport.prop) || '').trim()
                : '';
            setImageForTarget(resolvedAfterImport.obj, resolvedAfterImport.prop, importedImageValue || dataUrl);
            applyResultAttribution();
            resolvedAfterImport.obj.imageLink = '';
            closeImageSearchResultsMenu();
        } catch (error: any) {
            const active = getSharedImageUploadReservation(key);
            if (signal.aborted || !active || active.token !== token) {
                return;
            }
            if (result.provider === 'pixabay') {
                imageSearchGlobalError = 'Pixabay image could not be downloaded/converted in this browser. URL fallback is disabled for Pixabay.';
                return;
            }
            if (!isImageSearchReservationTargetValid(active)) {
                finalizeImageSearchAddReservation(key, token);
                return;
            }
            const resolved = resolveReservationTarget(active);
            // Fallback: store as URL if browser policy blocks image download/conversion.
            const useSavedImageKey = getUseSavedImageKeyForProp(resolved.prop);
            resolved.obj[useSavedImageKey] = false;
            if (getImageUploadReservationKeyForTarget(resolved.obj, resolved.prop) === getCurrentImageUploadReservationKey()) {
                imgIsUrl = true;
            }
            setImageForTarget(resolved.obj, resolved.prop, selectedImageUrl || result.imageUrl);
            applyResultAttribution();
            resolved.obj.imageLink = selectedImageUrl || result.imageUrl;
            imageSearchGlobalError = 'Loaded image as URL because browser blocked direct conversion (likely CORS).';
            closeImageSearchResultsMenu();
        } finally {
            finalizeImageSearchAddReservation(key, token);
        }
    }

    async function applyImageSearchResult(result: ImageSearchResult) {
        if (!result?.imageUrl || !imgObject) return;
        const key = getCurrentImageUploadReservationKey();
        if (!key) return;
        const active = getSharedImageUploadReservation(key);
        if (active && active.resultId === result.id) {
            return;
        }
        if (active) {
            cancelActiveImageSearchAddReservation('swap', key);
        }
        const useSavedImageKey = getUseSavedImageKeyForProp(imgProp);
        const savedImageIdKey = getSavedImageIdKeyForProp(imgProp);
        const savedImageIdExpressionKey = `${savedImageIdKey}Expression`;
        const previousUseSavedImage = !!imgObject?.[useSavedImageKey];
        const previousSavedImageId = imgObject?.[savedImageIdKey];
        const previousSavedImageIdExpression = imgObject?.[savedImageIdExpressionKey];
        const previousImage = String(imgObject?.[imgProp] || '');
        const previousImageLink = String(imgObject?.imageLink || '');
        const previousImgIsUrl = !!imgIsUrl;

        setImageSearchLoadingPlaceholderForTarget(imgObject, imgProp);
        const token = ++imageSearchAddRunToken;
        imageSearchGlobalError = '';
        imageSearchApplyingResultId = result.id;
        const reservation: ImageSearchAddReservation = {
            resultId: result.id,
            token,
            startedAt: Date.now(),
            previousUseSavedImage,
            previousSavedImageId,
            previousSavedImageIdExpression,
            previousImage,
            previousImageLink,
            previousImgIsUrl,
            key,
            sourceObject: imgObject,
            sourceProp: imgProp,
            controller: new AbortController(),
            timeoutHandle: null,
        };
        setSharedImageUploadReservation(key, reservation);
        syncLocalImageSearchAddReservation();
        clearImageSearchAddTimeout(reservation);
        reservation.timeoutHandle = setTimeout(() => {
            const activeReservation = getSharedImageUploadReservation(key);
            if (!activeReservation || activeReservation.token !== token) return;
            cancelActiveImageSearchAddReservation('timeout', key);
        }, imageSearchAddTimeoutMs);
        void runReservedImageSearchAdd(result, key, token, reservation.controller.signal);
    }

    function initAspect() {
        if (imgObject.parentId) {
            const cMap = choiceMap.get(imgObject.parentId);

            if (typeof cMap !== 'undefined') {
                if (typeof cMap.row.defaultAspectHeight !== 'undefined') aspectHeight = cMap.row.defaultAspectHeight;
                if (typeof cMap.row.defaultAspectWidth !== 'undefined') aspectWidth = cMap.row.defaultAspectWidth;
            }
            return;
        }

        if (imgObject.id) {
            const row = rowMap.get(imgObject.id);

            if (typeof row !== 'undefined') {
                if (typeof row.defaultAspectHeight !== 'undefined') aspectHeight = row.defaultAspectHeight;
                if (typeof row.defaultAspectWidth !== 'undefined') aspectWidth = row.defaultAspectWidth;
                return;
            }
            
            const cMap = choiceMap.get(imgObject.id);

            if (typeof cMap !== 'undefined') {
                if (typeof cMap.row.defaultAspectHeight !== 'undefined') aspectHeight = cMap.row.defaultAspectHeight;
                if (typeof cMap.row.defaultAspectWidth !== 'undefined') aspectWidth = cMap.row.defaultAspectWidth;
                return;
            }
        }
    }

    function setAspectWidth() {
        if (imgObject.parentId) {
            const cMap = choiceMap.get(imgObject.parentId);

            if (typeof cMap !== 'undefined') {
                cMap.row.defaultAspectWidth = aspectWidth;
                return;
            }
        }

        if (imgObject.id) {
            const row = rowMap.get(imgObject.id);

            if (typeof row !== 'undefined') {
                row.defaultAspectWidth = aspectWidth;
                return;
            }

            const cMap = choiceMap.get(imgObject.id);

            if (typeof cMap !== 'undefined') {
                cMap.row.defaultAspectWidth = aspectWidth;
                return;
            }
        }
    }

    function setAspectHeight() {
        if (imgObject.parentId) {
            const cMap = choiceMap.get(imgObject.parentId);

            if (typeof cMap !== 'undefined') {
                cMap.row.defaultAspectHeight = aspectHeight;
                return;
            }
        }

        if (imgObject.id) {
            const row = rowMap.get(imgObject.id);

            if (typeof row !== 'undefined') {
                row.defaultAspectHeight = aspectHeight;
                return;
            }
            
            const cMap = choiceMap.get(imgObject.id);

            if (typeof cMap !== 'undefined') {
                cMap.row.defaultAspectHeight = aspectHeight;
                return;
            }
        }
    }

</script>
<style>
    .image-upload-top-row {
        align-items: center;
    }

    .image-upload-top-toggles {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .image-upload-controls-locked {
        opacity: 0.55;
        pointer-events: none;
    }

    .image-upload-tooling-locked {
        opacity: 0.55;
        pointer-events: none;
    }

    .image-upload-preview-slot {
        position: relative;
        width: 100%;
        border: 0;
        background: transparent;
        padding: 0;
        margin: 0;
        text-align: inherit;
    }

    .image-upload-preview-slot--loading {
        cursor: pointer;
    }

    .image-upload-loading-preview {
        border-radius: 8px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 92%, var(--mdc-theme-primary, #666) 8%);
        max-height: 320px;
        object-fit: contain;
    }

    .image-upload-loading-preview__hint {
        margin-top: 8px;
        font-size: 12px;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        text-align: left;
    }

    .image-upload-top-search {
        display: flex;
        align-items: center;
        padding-left: 8px;
    }

    .image-search-top-row {
        width: 100%;
        display: flex;
        align-items: stretch;
        gap: 8px;
    }

    .image-search-top-row .image-search-input {
        flex: 1 1 auto;
        min-width: 0;
        height: 36px;
    }

    :global(button.image-search-top-btn) {
        flex: 0 0 64px;
        width: 64px;
        min-width: 64px;
        height: 36px;
        padding-inline: 6px;
    }

    @media (max-width: 991px) {
        .image-upload-top-search {
            padding-left: 0;
        }
    }

    .image-search-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        z-index: 92;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .image-search-settings-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
        z-index: 115;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .image-search-settings-modal {
        width: min(720px, 94vw);
        max-height: 86vh;
        overflow: auto;
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 14px;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
    }

    .image-search-settings-modal__header {
        text-align: left;
    }

    .image-search-settings-modal__section {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 10px;
        padding: 10px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
    }

    .large-import-prompt-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 130;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .large-import-prompt-card {
        width: min(700px, 96vw);
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
        padding: 14px;
    }

    .large-import-prompt-title {
        font-weight: 700;
        margin-bottom: 8px;
    }

    .large-import-prompt-text {
        line-height: 1.4;
        margin-bottom: 12px;
    }

    .large-import-prompt-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .image-search-modal {
        width: min(1180px, 96vw);
        max-height: 88vh;
        overflow: auto;
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 14px;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
    }

    .image-search-modal__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
    }

    .image-search-modal__header--search {
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        flex-wrap: nowrap;
    }

    .image-search-modal__search-label {
        font-size: 12px;
        line-height: 1;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        white-space: nowrap;
        flex: 0 0 auto;
    }

    .image-search-modal__search-input {
        flex: 1 1 auto;
        min-width: 0;
    }

    .image-search-modal__header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
    }

    .image-search-modal__header-actions :global(.mdc-button) {
        min-width: 58px !important;
        padding-inline: 10px !important;
    }

    .image-search-panel {
        display: flex;
        flex-direction: column;
        gap: 0;
        min-height: 360px;
    }

    .image-search-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: nowrap;
    }

    .image-search-input {
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 92%, var(--mdc-theme-primary, #666) 8%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
    }

    .image-search-input::placeholder {
        color: color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 58%, transparent);
        opacity: 1;
    }

    :global(body.darkmode) .image-search-input::placeholder,
    :global([data-bs-theme='dark']) .image-search-input::placeholder {
        color: color-mix(in srgb, #ffffff 74%, transparent);
    }

    .image-search-page-controls {
        display: flex;
        gap: 6px;
    }

    .image-search-page-controls--right {
        justify-content: flex-end;
    }

    .image-search-page-indicator {
        margin-top: 6px;
        font-size: 12px;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        opacity: 0.85;
    }

    .image-search-page-indicator--inline {
        margin-top: 0;
    }

    .image-search-provider-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
    }

    .image-search-provider-clear-btn {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        border-radius: 8px;
        width: 36px;
        min-width: 36px;
        height: 36px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
    }

    .image-search-provider-clear-btn:hover {
        border-color: var(--mdc-theme-primary, rgba(127, 127, 127, 0.85));
    }

    .image-search-provider-clear-btn .mdi {
        font-size: 18px;
        line-height: 1;
    }

    .image-search-provider-tab {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 13px;
        line-height: 1;
        cursor: pointer;
    }

    .image-search-provider-tab:hover {
        border-color: var(--mdc-theme-primary, rgba(127, 127, 127, 0.85));
    }

    .image-search-provider-tab--active {
        background: color-mix(in srgb, var(--mdc-theme-primary, #888) 22%, transparent);
        border-color: color-mix(in srgb, var(--mdc-theme-primary, #888) 55%, var(--bs-border-color, rgba(127, 127, 127, 0.45)));
    }

    .image-search-auth-clear-title {
        font-size: 13px;
        line-height: 1.25;
        margin-bottom: 8px;
    }

    .image-search-auth-clear-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .image-search-auth-panel {
        min-height: 260px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .image-search-auth-card {
        width: min(680px, 100%);
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 10px;
        padding: 14px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        text-align: left;
    }

    .image-search-custom-proxy-add-row {
        display: flex;
        gap: 8px;
        align-items: center;
    }

    .image-search-custom-proxy-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .image-search-custom-proxy-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        padding: 6px 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
    }

    .image-search-custom-proxy-item code {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .image-search-custom-proxy-item :global(.mdc-button) {
        width: auto;
        min-width: 72px;
        flex: 0 0 auto;
    }

    .image-search-custom-proxy-item :global(button.image-upload-disabled-fix) {
        width: auto !important;
        min-width: 72px !important;
        flex: 0 0 auto !important;
    }

    .image-search-status {
        color: var(--mdc-theme-text-primary-on-background, inherit);
        font-size: 13px;
    }

    .image-search-status--error {
        color: #dc3545;
    }

    .image-upload-saved-id-empty {
        color: var(--mdc-theme-text-primary-on-background, inherit);
        opacity: 0.82;
    }

    .image-search-results-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        max-height: 56vh;
        overflow-y: auto;
        padding-right: 4px;
        align-items: start;
    }

    .image-search-result-card {
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 95%, var(--mdc-theme-primary, #666) 5%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        min-height: 0;
        align-self: start;
    }

    .image-search-result-card--adding {
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 82%, #a0a0a0 18%);
        opacity: 0.86;
        filter: saturate(0.65);
    }

    .image-search-result-thumb {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 170px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 86%, #000 14%);
        padding: 4px;
    }

    .image-search-result-thumb img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
    }

    .image-search-result-actions {
        padding: 5px 6px 6px;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 4px;
    }

    .image-search-result-attribution {
        padding: 8px 8px 0 8px;
        font-size: 11px;
        line-height: 1.3;
        text-align: left;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        opacity: 0.9;
        word-break: break-word;
    }

    :global(button.image-search-result-action-btn) {
        width: 100%;
        min-height: 24px;
        height: 24px;
        padding-inline: 8px !important;
        padding-block: 0 !important;
    }

    :global(button.image-search-result-action-btn .mdc-button__touch) {
        height: 24px;
    }

    .image-search-disclaimer-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.52);
        z-index: 118;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .image-search-disclaimer-modal {
        width: min(980px, 96vw);
        max-height: 86vh;
        overflow: auto;
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 14px;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
    }

    .image-search-disclaimer-text {
        margin: 0;
        white-space: pre-wrap;
        text-align: left;
        font-size: 13px;
        line-height: 1.38;
        color: var(--mdc-theme-text-primary-on-background, inherit);
    }

    @media (max-width: 1100px) {
        .image-search-results-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    @media (max-width: 720px) {
        .image-search-results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    .transform-type-picker {
        position: relative;
    }

    .transform-type-picker__label {
        display: block;
        font-size: 12px;
        line-height: 1.2;
        margin: 0 0 6px 0;
        color: var(--mdc-theme-text-primary-on-background, inherit);
    }

    .transform-type-picker__trigger {
        width: 100%;
        min-height: 56px;
        padding: 12px 14px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        border-radius: 6px;
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        text-align: left;
        cursor: pointer;
    }

    .transform-type-picker__trigger:hover {
        border-color: var(--mdc-theme-primary, rgba(127, 127, 127, 0.9));
    }

    .transform-type-picker__caret {
        opacity: 0.85;
    }

    .transform-type-picker__menu {
        position: absolute;
        top: calc(100% + 6px);
        left: 0;
        width: min(560px, 92vw);
        min-width: 320px;
        background: var(--mdc-theme-surface, #fff);
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
        z-index: 65;
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        overflow: hidden;
    }

    .transform-type-picker__categories,
    .transform-type-picker__items {
        padding: 6px;
        max-height: 300px;
        overflow-y: auto;
    }

    .transform-type-picker__categories {
        border-right: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.3));
    }

    .transform-type-picker__category-btn,
    .transform-type-picker__item-btn {
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        border-radius: 6px;
        padding: 8px 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        text-align: left;
        cursor: pointer;
    }

    .transform-type-picker__category-btn:hover,
    .transform-type-picker__item-btn:hover {
        background: color-mix(in srgb, var(--mdc-theme-primary, #888) 14%, transparent);
    }

    .transform-type-picker__category-btn--active,
    .transform-type-picker__item-btn--selected {
        background: color-mix(in srgb, var(--mdc-theme-primary, #888) 20%, transparent);
    }

    .transform-panel-content {
        display: flex;
        flex-direction: column;
        height: clamp(300px, 56vh, 640px);
    }

    .transform-scroll-box {
        margin-top: 9px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.4));
        border-radius: 8px;
        padding: 8px 10px;
        overflow-y: auto;
        flex: 1 1 auto;
        min-height: 180px;
    }

    .transform-op-card {
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 96%, var(--mdc-theme-primary, #777) 4%);
        border-color: color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 16%, transparent) !important;
    }

    .transform-op-header {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .transform-op-header > b {
        flex: 1 1 auto;
        min-width: 0;
        padding-right: 8px;
    }

    .transform-op-actions {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
    }

    .transform-param-row {
        display: flex;
        align-items: flex-end;
        gap: 10px;
    }

    .transform-check-row {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        cursor: pointer;
    }

    .transform-param-slider {
        flex: 1 1 auto;
        min-width: 0;
    }

    .transform-param-label {
        display: block;
        font-size: 12px;
        line-height: 1.2;
        margin-bottom: 6px;
        color: var(--mdc-theme-text-primary-on-background, inherit);
    }

    .transform-param-range {
        width: 100%;
        margin: 0;
        background: transparent;
        appearance: none;
        -webkit-appearance: none;
    }

    .transform-param-range::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 24%, var(--mdc-theme-surface, #fff) 76%);
        border: 1px solid color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 20%, transparent);
    }

    .transform-param-range::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 14px;
        height: 14px;
        margin-top: -5px;
        border-radius: 50%;
        background: var(--mdc-theme-primary, #1976d2);
        border: 1px solid color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 28%, transparent);
    }

    .transform-param-range::-moz-range-track {
        height: 6px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 24%, var(--mdc-theme-surface, #fff) 76%);
        border: 1px solid color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 20%, transparent);
    }

    .transform-param-range::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--mdc-theme-primary, #1976d2);
        border: 1px solid color-mix(in srgb, var(--mdc-theme-text-primary-on-background, #333) 28%, transparent);
        box-sizing: border-box;
    }

    .image-upload-main-row {
        margin-top: 24px;
    }

    .transform-param-number {
        width: 92px;
        min-width: 92px;
        height: 36px;
        padding: 6px 8px;
        text-align: center;
        appearance: textfield;
        -moz-appearance: textfield;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 92%, var(--mdc-theme-primary, #666) 8%);
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        color: var(--mdc-theme-text-primary-on-background, inherit);
    }

    .transform-param-number:focus {
        outline: none;
        border-color: var(--mdc-theme-primary, #888);
        box-shadow: 0 0 0 1px color-mix(in srgb, var(--mdc-theme-primary, #888) 45%, transparent);
    }

    .transform-param-number::-webkit-outer-spin-button,
    .transform-param-number::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    .image-preview-context-menu-overlay {
        position: fixed;
        inset: 0;
        z-index: 108;
    }

    .image-preview-context-menu {
        position: fixed;
        min-width: 132px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        background: var(--mdc-theme-surface, #fff);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
        overflow: hidden;
    }

    .image-preview-context-menu button {
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--mdc-theme-text-primary-on-background, inherit);
        text-align: left;
        padding: 8px 12px;
        font-size: 13px;
    }

    .image-preview-context-menu button:hover:not(:disabled) {
        background: color-mix(in srgb, var(--mdc-theme-primary, #666) 12%, transparent);
        cursor: pointer;
    }

    .image-preview-context-menu button:disabled {
        opacity: 0.45;
        cursor: default;
    }

    .image-preview-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.72);
        z-index: 110;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }

    .image-preview-overlay__close {
        position: absolute;
        top: 20px;
        right: 24px;
        z-index: 2;
        border: 1px solid rgba(255, 255, 255, 0.45);
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
    }

    .image-preview-overlay__close:hover {
        background: rgba(0, 0, 0, 0.78);
    }

    .image-preview-overlay__panel {
        width: min(1200px, calc(100vw - 40px));
        height: min(84vh, calc(100vh - 48px));
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
    }

    .image-preview-overlay__image {
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
        pointer-events: auto;
    }

    .transform-preset-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        z-index: 95;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    .transform-preset-modal {
        width: min(680px, 96vw);
        max-height: 88vh;
        overflow: auto;
        border-radius: 10px;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.5));
        background: var(--mdc-theme-surface, #fff);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 14px;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
    }

    .transform-preset-modal--load {
        width: min(1040px, 96vw);
    }

    .transform-preset-modal__header {
        text-align: left;
    }

    .transform-preset-input {
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 92%, var(--mdc-theme-primary, #666) 8%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
    }

    .transform-preset-list {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        max-height: 64vh;
        overflow-y: auto;
        align-content: start;
    }

    .transform-preset-item {
        width: 100%;
        border: 1px solid var(--bs-border-color, rgba(127, 127, 127, 0.45));
        border-radius: 8px;
        background: color-mix(in srgb, var(--mdc-theme-surface, #fff) 94%, var(--mdc-theme-primary, #666) 6%);
        color: var(--mdc-theme-text-primary-on-background, inherit);
        padding: 10px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: space-between;
        gap: 12px;
        cursor: pointer;
        text-align: left;
        min-height: 104px;
    }

    .transform-preset-item:hover {
        border-color: var(--mdc-theme-primary, rgba(127, 127, 127, 0.85));
    }

    .transform-preset-item__name {
        font-weight: 600;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .transform-preset-item__actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
    }

    :global(button.transform-action-btn) {
        height: 56px;
        min-height: 56px;
    }

    @media (max-width: 1100px) {
        .transform-preset-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 680px) {
        .transform-preset-list {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    :global(button.image-upload-disabled-fix:disabled) {
        opacity: 1 !important;
        background-color: rgba(127, 127, 127, 0.16) !important;
    }

    :global(button.image-upload-disabled-fix:disabled .mdc-button__label) {
        color: var(--mdc-theme-text-primary-on-background, rgba(0, 0, 0, 0.6)) !important;
        opacity: 0.65;
    }
</style>

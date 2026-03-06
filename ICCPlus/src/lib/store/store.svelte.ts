import { get, readable, writable } from 'svelte/store';
import type { App, RowDesignGroup, ObjectDesignGroup, Group, Row, Choice, PointType, GlobalRequirement, Word, Variable, Requireds, Score, ActivatedMap, ChoiceMap, BgmPlayer, SaveSlot, Discount, TempScore, DlgVariables, SnackBarVariables, Addon, ViewerSetting, MenuVariables, ExprNode, Category, MusicPlayer, ChoiceOptions, WordDialog, ImgDialog, SelectableAddon, MDObject, RequirementScript, VariableModification, BatchVariableModification, BatchVariableModificationGroup } from './types';
import { SvelteMap, SvelteSet } from 'svelte/reactivity';
import { z } from 'zod';
import JSZip from 'jszip';
import canvasSize from '$lib/utils/canvas-size.esm.min.js';
import { toBlob } from 'html-to-image';
import type { SvelteVirtualizer } from '@tanstack/svelte-virtual';
import { evaluate, register } from '@antv/expr';
import { tick } from 'svelte';
import { evaluateScript, migrateRequiredsToScript } from './requirementParser';

register('int', Math.floor);
register('floor', Math.floor);
register('ceil', Math.ceil);
register('round', Math.round);
register('min', (...args: number[]) => Math.min(...args));
register('max', (...args: number[]) => Math.max(...args));
register('clamp', (val: number, min: number, max: number) => Math.min(Math.max(val, min), max));

export const appVersion = '2.8.4';
export const defaultExportSiteTitle = 'ICC Remix 1';
export const defaultReselectDepth = 3;
function normalizeExportSiteTitle(value: unknown): string {
    const title = typeof value === 'string' ? value.trim() : '';
    return title || defaultExportSiteTitle;
}
export const filterStyling = {
    selFilterBlurIsOn: false,
    selFilterBlur: 0,
    selFilterBrightIsOn: false,
    selFilterBright: 100,
    selFilterContIsOn: false,
    selFilterCont: 100,
    selFilterGrayIsOn: false,
    selFilterGray: 0,
    selFilterHueIsOn: false,
    selFilterHue: 0,
    selFilterInvertIsOn: false,
    selFilterInvert: 0,
    selFilterOpacIsOn: false,
    selFilterOpac: 100,
    selFilterSaturIsOn: false,
    selFilterSatur: 1,
    selFilterSepiaIsOn: false,
    selFilterSepia: 0,
    selBgColorIsOn: true,
    selOverlayOnImage: false,
    selFilterBgColor: '#70FF7EFF',
    selBorderColorIsOn: false,
    selFilterBorderColor: '#000000FF',
    selImgBorderColorIsOn: false,
    selFilterImgBorderColor: '#000000FF',
    selCTitleColorIsOn: false,
    selFilterCTitleColor: '#000000FF',
    selCTextColorIsOn: false,
    selFilterCTextColor: '#000000FF',
    selATitleColorIsOn: false,
    selFilterATitleColor: '#000000FF',
    selATextColorIsOn: false,
    selFilterATextColor: '#000000FF',
    selScoreTextColorIsOn: false,
    selFilterSTextColor: '#000000FF',
    selFilterVisibleIsOn: false,
    reqFilterBlurIsOn: false,
    reqFilterBlur: 0,
    reqFilterBrightIsOn: false,
    reqFilterBright: 100,
    reqFilterContIsOn: false,
    reqFilterCont: 100,
    reqFilterGrayIsOn: false,
    reqFilterGray: 0,
    reqFilterHueIsOn: false,
    reqFilterHue: 0,
    reqFilterInvertIsOn: false,
    reqFilterInvert: 0,
    reqFilterOpacIsOn: true,
    reqFilterOpac: 50,
    reqFilterSaturIsOn: false,
    reqFilterSatur: 1,
    reqFilterSepiaIsOn: false,
    reqFilterSepia: 0,
    reqBgColorIsOn: false,
    reqOverlayOnImage: false,
    reqFilterBgColor: '#FFFFFFFF',
    reqBorderColorIsOn: false,
    reqFilterBorderColor: '#000000FF',
    reqImgBorderColorIsOn: false,
    reqImgFilterBorderColor: '#000000FF',
    reqCTitleColorIsOn: false,
    reqFilterCTitleColor: '#000000FF',
    reqCTextColorIsOn: false,
    reqFilterCTextColor: '#000000FF',
    reqATitleColorIsOn: false,
    reqFilterATitleColor: '#000000FF',
    reqATextColorIsOn: false,
    reqFilterATextColor: '#000000FF',
    reqScoreTextColorIsOn: false,
    reqFilterSTextColor: '#000000FF',
    reqFilterVisibleIsOn: false,
    unselFilterBlurIsOn: false,
    unselFilterBlur: 0,
    unselFilterBrightIsOn: false,
    unselFilterBright: 100,
    unselFilterContIsOn: false,
    unselFilterCont: 100,
    unselFilterGrayIsOn: false,
    unselFilterGray: 0,
    unselFilterHueIsOn: false,
    unselFilterHue: 0,
    unselFilterInvertIsOn: false,
    unselFilterInvert: 0,
    unselFilterOpacIsOn: false,
    unselFilterOpac: 100,
    unselFilterSaturIsOn: false,
    unselFilterSatur: 1,
    unselFilterSepiaIsOn: false,
    unselFilterSepia: 0,
    unselFilterVisibleIsOn: false,
}
export const textStyling = {
    customRowTitle: false,
    rowTitle: 'Times New Roman',
    customRowText: false,
    rowText: 'Times New Roman',
    customObjectTitle: false,
    objectTitle: 'Times New Roman',
    customObjectText: false,
    objectText: 'Times New Roman',
    customAddonTitle: false,
    addonTitle: 'Times New Roman',
    customAddonText: false,
    addonText: 'Times New Roman',
    customScoreText: false,
    scoreText: 'Times New Roman',
    rowTitleTextSize: 200,
    rowTextTextSize: 100,
    objectTitleTextSize: 200,
    objectTextTextSize: 100,
    addonTitleTextSize: 200,
    addonTextTextSize: 100,
    scoreTextSize: 75,
    rowTitleColor: '#000000',
    rowTextColor: '#000000',
    objectTitleColor: '#000000',
    objectTextColor: '#000000',
    addonTitleColor: '#000000',
    addonTextColor: '#000000',
    scoreTextColor: '#000000',
    rowTitleAlign: 'center',
    rowTextAlign: 'center',
    objectTitleAlign: 'center',
    objectTextAlign: 'center',
    addonTitleAlign: 'center',
    addonTextAlign: 'center',
    scoreTextAlign: 'center'
}
export const objectImageStyling = {
    objectImgBorderStyle: 'solid',
    objectImgBorderWidth: 2,
    objectImageWidth: 100,
    objectImageMarginTop: 0,
    objectImageMarginBottom: 0,
    objectImgBorderRadiusTopLeft: 0,
    objectImgBorderRadiusTopRight: 0,
    objectImgBorderRadiusBottomRight: 0,
    objectImgBorderRadiusBottomLeft: 0,
    objectImgBorderRadiusIsPixels: true,
    objectImgBorderIsOn: false,
    objectImgOverflowIsOn: false,
    objectImgBorderColor: 'red',
    objectImgObjectFillStyle: '',
    objectImgObjectFillIsOn: false,
    objectImgObjectFillHeight: 0,
    objectImageBoxWidth: 50
}
export const rowImageStyling = {
    rowImgBorderStyle: 'solid',
    rowImgBorderWidth: 2,
    rowImageWidth: 100,
    rowImageMarginTop: 0,
    rowImageMarginBottom: 0,
    rowImgBorderRadiusTopLeft: 0,
    rowImgBorderRadiusTopRight: 0,
    rowImgBorderRadiusBottomRight: 0,
    rowImgBorderRadiusBottomLeft: 0,
    rowImgBorderRadiusIsPixels: true,
    rowImgBorderIsOn: false,
    rowImgOverflowIsOn: false,
    rowImgBorderColor: 'red',
    rowImageBoxWidth: 50,
    rowImgObjectFillStyle: '',
    rowImgObjectFillIsOn: false,
    rowImgObjectFillHeight: 0
}
export const addonImageStyling = {
    useAddonImage: false,
    addonImgBorderStyle: 'solid',
    addonImgBorderWidth: 2,
    addonImageWidth: 100,
    addonImageMarginTop: 0,
    addonImageMarginBottom: 0,
    addonImgBorderRadiusTopLeft: 0,
    addonImgBorderRadiusTopRight: 0,
    addonImgBorderRadiusBottomRight: 0,
    addonImgBorderRadiusBottomLeft: 0,
    addonImgBorderRadiusIsPixels: true,
    addonImgBorderIsOn: false,
    addonImgOverflowIsOn: false,
    addonImgBorderColor: 'red',
    addonImgObjectFillStyle: '',
    addonImgObjectFillIsOn: false,
    addonImgObjectFillHeight: 0,
    addonImageBoxWidth: 50
}
export const backgroundStyling = {
    bgColorIsOn: false,
    backgroundColor: '#FFFFFFFF',
    rowBgColorIsOn: false,
    rowBgColor: '#FFFFFFFF',
    objectBgColorIsOn: false,
    objectBgColor: '#FFFFFFFF',
    isBackgroundRepeat: false,
    isBackgroundFitIn: false,
    isBackgroundDynamicFollow: false,
    backgroundImage: '',
    isRowBackgroundRepeat: false,
    isRowBackgroundFitIn: false,
    rowBackgroundImage: '',
    isObjectBackgroundRepeat: false,
    isObjectBackgroundFitIn: false,
    objectBackgroundImage: '',
    bgNineSliceIsOn: false,
    bgNineScaleWithViewport: false,
    bgNineLeft: 24,
    bgNineRight: 24,
    bgNineTop: 24,
    bgNineBottom: 24,
    bgNineTileWidth: 64,
    bgNineTileHeight: 64,
    bgNineTileShiftX: 0,
    bgNineTileShiftY: 0,
    bgNineCenterTileSeparateIsOn: false,
    bgNineCenterTileWidth: undefined,
    bgNineCenterTileHeight: undefined,
    bgNineCenterTileShiftX: undefined,
    bgNineCenterTileShiftY: undefined,
    bgNineCenterUseImage: false,
    bgNineCenterColor: '#FFFFFF00',
    bgNineTopLeftImage: '',
    bgNineTopImage: '',
    bgNineTopRightImage: '',
    bgNineLeftImage: '',
    bgNineCenterImage: '',
    bgNineRightImage: '',
    bgNineBottomLeftImage: '',
    bgNineBottomImage: '',
    bgNineBottomRightImage: '',
    rowBgNineSliceIsOn: false,
    rowBgNineScaleWithViewport: false,
    rowBgNineLeft: 24,
    rowBgNineRight: 24,
    rowBgNineTop: 24,
    rowBgNineBottom: 24,
    rowBgNineTileWidth: 64,
    rowBgNineTileHeight: 64,
    rowBgNineTileShiftX: 0,
    rowBgNineTileShiftY: 0,
    rowBgNineCenterTileSeparateIsOn: false,
    rowBgNineCenterTileWidth: undefined,
    rowBgNineCenterTileHeight: undefined,
    rowBgNineCenterTileShiftX: undefined,
    rowBgNineCenterTileShiftY: undefined,
    rowBgNineCenterUseImage: false,
    rowBgNineCenterColor: '#FFFFFF00',
    rowBgNineTopLeftImage: '',
    rowBgNineTopImage: '',
    rowBgNineTopRightImage: '',
    rowBgNineLeftImage: '',
    rowBgNineCenterImage: '',
    rowBgNineRightImage: '',
    rowBgNineBottomLeftImage: '',
    rowBgNineBottomImage: '',
    rowBgNineBottomRightImage: '',
    objectBgNineSliceIsOn: false,
    objectBgNineScaleWithViewport: false,
    objectBgNineLeft: 24,
    objectBgNineRight: 24,
    objectBgNineTop: 24,
    objectBgNineBottom: 24,
    objectBgNineTileWidth: 64,
    objectBgNineTileHeight: 64,
    objectBgNineTileShiftX: 0,
    objectBgNineTileShiftY: 0,
    objectBgNineCenterTileSeparateIsOn: false,
    objectBgNineCenterTileWidth: undefined,
    objectBgNineCenterTileHeight: undefined,
    objectBgNineCenterTileShiftX: undefined,
    objectBgNineCenterTileShiftY: undefined,
    objectBgNineCenterUseImage: false,
    objectBgNineCenterColor: '#FFFFFF00',
    objectBgNineTopLeftImage: '',
    objectBgNineTopImage: '',
    objectBgNineTopRightImage: '',
    objectBgNineLeftImage: '',
    objectBgNineCenterImage: '',
    objectBgNineRightImage: '',
    objectBgNineBottomLeftImage: '',
    objectBgNineBottomImage: '',
    objectBgNineBottomRightImage: ''
}
export const objectStyling = {
    objectHeight: true,
    objectDesignIsAdvanced: false,
    objectMargin: 10,
    objectTextPadding: 10,
    objectMinHeight: 0,
    objectMaxHeight: 0,
    objectMaxScreenWidthPercent: 0,
    objectBorderStyle: 'solid',
    objectBorderWidth: 2,
    objectBorderIsOn: false,
    objectDropShadowH: 0,
    objectDropShadowV: 0,
    objectDropShadowBlur: 0,
    objectDropShadowSpread: 0,
    objectDropShadowIsOn: false,
    objectUseBoxShadowIsOn: false,
    objectBorderRadiusTopLeft: 0,
    objectBorderRadiusTopRight: 0,
    objectBorderRadiusBottomRight: 0,
    objectBorderRadiusBottomLeft: 0,
    objectBorderRadiusIsPixels: true,
    objectOverflowIsOn: true,
    objectDropShadowColor: 'grey',
    objectGradientIsOn: false,
    objectGradient: '',
    objectGradientOnSelect: '',
    objectGradientOnReq: '',
    objectBorderColor: 'red',
    objectBorderImage: '',
    objectBorderImageRepeat: 'stretch',
    objectBorderImageWidth: 5,
    objectBorderImageSliceTop: 5,
    objectBorderImageSliceBottom: 5,
    objectBorderImageSliceLeft: 5,
    objectBorderImageSliceRight: 5,
    removeSpaceAddonIsOn: false,
    titlePaddingIsOn: false
}
export const rowStyling = {
    rowDesignIsAdvanced: false,
    rowMargin: 10,
    rowBodyMarginSides: 1,
    rowBodyMarginTop: 25,
    rowBodyMarginBottom: 25,
    rowTextPaddingY: 5,
    rowTextPaddingX: 10,
    rowOverflowIsOn: true,
    rowDropShadowH: 0,
    rowDropShadowV: 0,
    rowDropShadowBlur: 0,
    rowDropShadowSpread: 0,
    rowDropShadowColor: 'grey',
    rowButtonXPadding: 0,
    rowButtonYPadding: 0,
    rowButtonTextSize: 100,
    rowButtonTextColorIsOn: false,
    rowButtonTextColor: '#FFFFFF',
    rowButtonBgColorIsOn: false,
    rowButtonBgColor: '#6200EE',
    rowButtonBackgroundImage: '',
    rowButtonBackgroundRepeat: false,
    rowButtonBackgroundFitIn: false,
    rowButtonBorderRadiusTopLeft: 0,
    rowButtonBorderRadiusTopRight: 0,
    rowButtonBorderRadiusBottomRight: 0,
    rowButtonBorderRadiusBottomLeft: 0,
    rowButtonBorderRadiusIsPixels: true,
    rowButtonBorderStyle: 'solid',
    rowButtonBorderWidth: 1,
    rowButtonBorderIsOn: false,
    rowButtonBorderColor: '#000000',
    rowDropShadowIsOn: false,
    rowUseBoxShadowIsOn: false,
    rowBorderRadiusTopLeft: 0,
    rowBorderRadiusTopRight: 0,
    rowBorderRadiusBottomRight: 0,
    rowBorderRadiusBottomLeft: 0,
    rowBorderRadiusIsPixels: true,
    rowBorderStyle: 'solid',
    rowBorderWidth: 2,
    rowBorderIsOn: false,
    rowBorderColor: 'red',
    rowGradientIsOn: false,
    rowGradient: '',
    rowBorderImage: '',
    rowBorderImageRepeat: 'stretch',
    rowBorderImageWidth: 5,
    rowBorderImageSliceTop: 5,
    rowBorderImageSliceBottom: 5,
    rowBorderImageSliceLeft: 5,
    rowBorderImageSliceRight: 5
}
export const addonStyling = {
    useAddonDesign: false,
    addonDesignIsAdvanced: false,
    addonMargin: 10,
    addonTextPadding: 10,
    addonBorderStyle: 'solid',
    addonBorderWidth: 2,
    addonBorderIsOn: false,
    addonDropShadowH: 0,
    addonDropShadowV: 0,
    addonDropShadowBlur: 0,
    addonDropShadowSpread: 0,
    addonDropShadowIsOn: false,
    addonUseBoxShadowIsOn: false,
    addonBorderRadiusTopLeft: 0,
    addonBorderRadiusTopRight: 0,
    addonBorderRadiusBottomRight: 0,
    addonBorderRadiusBottomLeft: 0,
    addonBorderRadiusIsPixels: true,
    addonOverflowIsOn: true,
    addonDropShadowColor: 'grey',
    addonGradientIsOn: false,
    addonGradient: '',
    addonGradientOnSelect: '',
    addonGradientOnReq: '',
    addonBorderColor: 'red',
    addonBorderImage: '',
    addonBorderImageRepeat: 'stretch',
    addonBorderImageWidth: 5,
    addonBorderImageSliceTop: 5,
    addonBorderImageSliceBottom: 5,
    addonBorderImageSliceLeft: 5,
    addonBorderImageSliceRight: 5,
    useAddonBackgroundImage: false,
    addonBackgroundImage: '',
    isAddonBackgroundFitIn: false,
    isAddonBackgroundRepeat: false,
    addonBgColorIsOn: false,
    addonBgColor: '#FFFFFFFF',
    addonBgNineSliceIsOn: false,
    addonBgNineScaleWithViewport: false,
    addonBgNineLeft: 24,
    addonBgNineRight: 24,
    addonBgNineTop: 24,
    addonBgNineBottom: 24,
    addonBgNineTileWidth: 64,
    addonBgNineTileHeight: 64,
    addonBgNineTileShiftX: 0,
    addonBgNineTileShiftY: 0,
    addonBgNineCenterTileSeparateIsOn: false,
    addonBgNineCenterTileWidth: undefined,
    addonBgNineCenterTileHeight: undefined,
    addonBgNineCenterTileShiftX: undefined,
    addonBgNineCenterTileShiftY: undefined,
    addonBgNineCenterUseImage: false,
    addonBgNineCenterColor: '#FFFFFF00',
    addonBgNineTopLeftImage: '',
    addonBgNineTopImage: '',
    addonBgNineTopRightImage: '',
    addonBgNineLeftImage: '',
    addonBgNineCenterImage: '',
    addonBgNineRightImage: '',
    addonBgNineBottomLeftImage: '',
    addonBgNineBottomImage: '',
    addonBgNineBottomRightImage: '',
    addonTitlePaddingIsOn: false
}
export const multiChoiceStyling = {
    customMultiTextFont: false,
    multiChoiceCounterPosition: 0,
    multiChoiceCounterSize: 170,
    multiChoiceTextFont: 'Times New Roman',
    multiChoiceTextSize: 100
}
export const pointBarStyling = {
    barTextPadding: 17,
    barTextMargin: 0,
    barContentOffsetIsOn: false,
    barContentOffsetY: 0,
    barBgOffsetIsOn: false,
    barBgOffsetY: 0,
    barHeight: 56,
    barScaleWithViewport: false,
    barContentScaleWithViewport: false,
    barContentViewScaleWithViewport: false,
    barContentViewScaleMultiplier: 1,
    barPointBoxJustify: 'space-around',
    barTextAdvancedStylingIsOn: false,
    barTextOutlineIsOn: false,
    barTextOutlineWidth: 1,
    barTextOutlineColor: '#000000FF',
    barTextShadowIsOn: false,
    barTextShadowX: 1,
    barTextShadowY: 1,
    barTextShadowBlur: 2,
    barTextShadowColor: '#00000080',
    customBarTextFont: false,
    barTextFont: 'Times New Roman',
    barPadding: 0,
    barMargin: 0,
    barTextSize: 15,
    barTextColor: '#000000',
    barPointPos: '#FF0000FF',
    barPointNeg: '#FF0000FF',
    barPointIconInPointBoxIsOn: false,
    barIconColor: '#0000008A',
    barBackgroundColor: '#FFFFFFFF',
    barBgNineSliceIsOn: false,
    barBgNineScaleWithViewport: false,
    barBgNineLeft: 24,
    barBgNineRight: 24,
    barBgNineTop: 24,
    barBgNineBottom: 24,
    barBgNineTileWidth: 64,
    barBgNineTileHeight: 64,
    barBgNineTileShiftX: 0,
    barBgNineTileShiftY: 0,
    barBgNineCenterTileSeparateIsOn: false,
    barBgNineCenterTileWidth: undefined,
    barBgNineCenterTileHeight: undefined,
    barBgNineCenterTileShiftX: undefined,
    barBgNineCenterTileShiftY: undefined,
    barBgNineCenterUseImage: false,
    barBgNineCenterColor: '#FFFFFF00',
    barBgNineTopLeftImage: '',
    barBgNineTopImage: '',
    barBgNineTopRightImage: '',
    barBgNineLeftImage: '',
    barBgNineCenterImage: '',
    barBgNineRightImage: '',
    barBgNineBottomLeftImage: '',
    barBgNineBottomImage: '',
    barBgNineBottomRightImage: '',
    barItemBgNineSliceIsOn: false,
    barItemBgNineScaleWithViewport: false,
    barItemBgNineLeft: 24,
    barItemBgNineRight: 24,
    barItemBgNineTop: 24,
    barItemBgNineBottom: 24,
    barItemBgNineTileWidth: 64,
    barItemBgNineTileHeight: 64,
    barItemBgNineTileShiftX: 0,
    barItemBgNineTileShiftY: 0,
    barItemBgNineCenterTileSeparateIsOn: false,
    barItemBgNineCenterTileWidth: undefined,
    barItemBgNineCenterTileHeight: undefined,
    barItemBgNineCenterTileShiftX: undefined,
    barItemBgNineCenterTileShiftY: undefined,
    barItemBgNineCenterUseImage: false,
    barItemBgNineCenterColor: '#FFFFFF00',
    barItemBgNineTopLeftImage: '',
    barItemBgNineTopImage: '',
    barItemBgNineTopRightImage: '',
    barItemBgNineLeftImage: '',
    barItemBgNineCenterImage: '',
    barItemBgNineRightImage: '',
    barItemBgNineBottomLeftImage: '',
    barItemBgNineBottomImage: '',
    barItemBgNineBottomRightImage: ''
}
export const backpackStyling = {
    useBackpackDesign: false,
    backpackBgColor: '#FFFFFF',
    isBackpackBgRepeat: false,
    isBackpackBgFitIn: false,
    backpackBgImage: '',
    backpackBgNineSliceIsOn: false,
    backpackBgNineScaleWithViewport: false,
    backpackBgNineLeft: 24,
    backpackBgNineRight: 24,
    backpackBgNineTop: 24,
    backpackBgNineBottom: 24,
    backpackBgNineTileWidth: 64,
    backpackBgNineTileHeight: 64,
    backpackBgNineTileShiftX: 0,
    backpackBgNineTileShiftY: 0,
    backpackBgNineCenterTileSeparateIsOn: false,
    backpackBgNineCenterTileWidth: undefined,
    backpackBgNineCenterTileHeight: undefined,
    backpackBgNineCenterTileShiftX: undefined,
    backpackBgNineCenterTileShiftY: undefined,
    backpackBgNineCenterUseImage: false,
    backpackBgNineCenterColor: '#FFFFFF00',
    backpackBgNineTopLeftImage: '',
    backpackBgNineTopImage: '',
    backpackBgNineTopRightImage: '',
    backpackBgNineLeftImage: '',
    backpackBgNineCenterImage: '',
    backpackBgNineRightImage: '',
    backpackBgNineBottomLeftImage: '',
    backpackBgNineBottomImage: '',
    backpackBgNineBottomRightImage: '',
    backPackWidth: 1400
}
export const selectableAddonItems = ['isSelectable', 'scores', 'multipleUseVariable', 'hideMultipleCounter', 'allowSelectByClick', 'hideCounterUntilSelect', 'isSelectableMultiple', 'isMultipleUseVariable', 'multipleScoreId', 'numMultipleTimesMinus', 'numMultipleTimesPluss', 'isNotSelectable', 'requireFulfillableScore', 'selectOnce', 'notDeselectedByClean', 'isNotResult', 'isImageUpload', 'cleanACtivatedOnSelect', 'activateOtherChoice', 'isNotDeactivate', 'isAllowDeselect', 'activateAfterReset', 'isActivateRandom', 'numActivateRandom', 'activateThisChoice', 'isNotActiveUnselectable', 'reselectChoices', 'reselectTargets', 'reselectOnSelect', 'reselectOnDeselect', 'deactivateOtherChoice', 'deactivateThisChoice', 'discountOther', 'discountLowLimitIsOn', 'discountLowLimit', 'discountShow', 'replaceScoreText', 'hideScoreValue', 'hideScoreIcon', 'discountBeforeText', 'discountAfterText', 'isDisChoices', 'discountRows', 'discountChoices', 'discountGroups', 'discountPointTypes', 'discountOperator', 'discountValue', 'stackableDiscount', 'useDiscountCount', 'discountCount', 'numDiscountChoices', 'appliedDisChoices', 'duplicateRow', 'dRowAddSufReq', 'dRowAddSufFunc', 'duplicateRowId', 'duplicateRowPlace', 'isContentHidden', 'hiddenContentsRow', 'hiddenContentsType', 'addToAllowChoice', 'idOfAllowChoice', 'numbAddToAllowChoice', 'showAllAddons', 'changeTemplates', 'changeAddonTemplate', 'changeWidth', 'changeTemplatesList', 'changeToThisTemplate', 'changeWidthList', 'changeToThisWidth', 'defaultTemplate', 'defaultWidth', 'scrollToRow', 'scrollToObject', 'scrollObjectId', 'scrollRowId', 'changePointBar', 'changeBarBgColorIsOn', 'changeBarTextColorIsOn', 'changeBarIconColorIsOn', 'changedBarBgColor', 'changedBarTextColor', 'changedBarIconColor', 'changeBackground', 'changeBgImage', 'changedBgColorCode', 'bgImage', 'setBgmIsOn', 'bgmId', 'bgmFadeIn', 'bgmFadeOut', 'bgmFadeInSec', 'bgmFadeOutSec', 'bgmNoLoop', 'muteBgm', 'useAudioURL', 'isFadeTransition', 'fadeTransitionColor', 'fadeTransitionTime', 'fadeInTransitionTime', 'fadeOutTransitionTime', 'multiplyPointtypeIsOn', 'pointTypeToMultiply', 'multiplyWithThis', 'multiplyPointtypeIsId', 'dividePointtypeIsOn', 'pointTypeToDivide', 'divideWithThis', 'startingSumAtMultiply', 'startingSumAtDivide', 'startingSumAtSet', 'multiplyPointtypeIsOnCheck', 'dividePointtypeIsOnCheck', 'setPointtypeIsOnCheck', 'isChangeVariables', 'changedVariables', 'changeType', 'textfieldIsOn', 'customTextfieldIsOn', 'idOfTheTextfieldWord', 'wordPromptText', 'wordPromptTextDeselect', 'wordChangeSelect', 'wordChangeDeselect', 'confirmIsOn', 'confirmOnDeselect', 'backpackBtnRequirement', 'forcedActivated', 'activatedFrom', 'activatedRandom', 'activatedRandomMul', 'defaultImage', 'tempMultipleValue', 'randomWeight', 'useSeperateAddon', 'useSlider', 'hideCounter', 'templateStack', 'widthStack', 'isEditModeOn', 'isSelectDelayed', 'selectDelayTime', 'selectDelayTimer', 'showScoreInAddon', 'showReqInAddon', 'setPointtypeIsOn', 'pointTypeToSet', 'setWithThis'];
export const app = $state<App>({
    version: appVersion,
    isEditModeOnAll: true,
    isPointerCursor: false,
    importedChoicesIsOpen: true,
    curVolume: 100,
    isMute: false,
    showMusicPlayer: false,
    fadeTransitionColor: '#000000FF',
    fadeTransitionTime: 0.25,
    fadeTransitionIsOn: false,
    hideBackpackBtn: 0,
    btnBackpackIsOn: 0,
    showAllAddons: 0,
    tmpRow: [],
    tmpChoice: [],
    tmpRequired: [],
    tmpScore: [],
    tmpAddon: [],
    tmpGroup: [],
    rowIdLength: 4,
    objectIdLength: 4,
    words: [],
    groups: [],
    batchVariableModifications: [],
    rowDesignGroups: [],
    objectDesignGroups: [],
    objectsPerRow: 'col-6',
    globalRequirements: [],
    googleFonts: [],
    customFonts: [],
    compressImageAuto: false,
    useTextEditor: true,
    useToolbarBtn: false,
    useChoiceEditBtn: true,
    hideScoresUpdated: false,
    hideChoiceDT: false,
    hideImages: false,
    preloadImages: false,
    preloadExternalImages: false,
    useVW: false,
    addPrefix: true,
    activated: [],
    rows: [],
    pointTypes: [],
    variables: [],
    mdObjects: [],
    categories: [],
    printThis: false,
    autoSaveIsOn: false,
    autoSaveInterval: 10,
    buildAutoSaveIsOn: false,
    buildAutoSaveInterval: 10,
    tooltipDelay: 1000,
    checkDeleteRow: true,
    checkDeleteObject: false,
    checkSelectAll: false,
    defaultRowTitle: 'Row',
    defaultRowText: 'This is a row, and inside of it, you can place choices. On both rows and choices Requirements can be placed, which will block a row from being viewed, or make the player unable to select a choice, depending on either Point-types or the Ids of other choices. Point-types can be made in Features then Manage Points. Hovering over buttons will explain what they do. The Design of the project can be changed in \'Modify Design\' at the side navigation bar, and private styling for each row can be turned on in the rows Settings. Default text like this can be turned off in Features -> Manage Defaults.',
    defaultChoiceTitle: 'Choice',
    defaultChoiceText: 'This is a Choice, and inside of it, you can place images and text. Scores can be added to it, and have Point-types attached. Addons can be added underneath the image and text. In the Functions at the bottom of the choice, there is an array of different things that can be done. Default text like this can be turned off in Features then Manage Defaults.',
    defaultBeforePoint: 'Cost:',
    defaultAfterPoint: 'points',
    defaultBeforeReq: 'Required:',
    defaultAfterReq: 'choice',
    defaultAddonTitle: 'Addon',
    defaultAddonText: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
    enableShortcut: true,
    orderOrReqText: '0',
    defaultOrReq: 'of',
    orderSelReqText: '0',
    defaultSelReq: 'choice from',
    defaultRowTemplate: 1,
    defaultRowWidth: 'col-md-3',
    defaultRowJustify: 'start',
    defaultRowAllowedChoices: -1,
    defaultChoiceTemplate: 1,
    defaultChoiceWidth: '',
    defaultChoiceMaxNum: 99,
    defaultAddonJustify: 'start',
    defaultAddonTemplate: 1,
    defaultAddonWidth: 'col-12',
    defaultUseSeperateAddon: false,
    defaultUseShowAddon: false,
    defaultUseHideAddon: false,
    defaultUseShowScore: true,
    defaultUseHideValue: false,
    defaultUseShowReq: false,
    cropperPosition: 4,
    enableSearch: true,
    reselectDepth: defaultReselectDepth,
    exportSiteTitle: defaultExportSiteTitle,
    exportSiteFavicon: '',
    exportSiteShowBackpackButton: false,
    exportSiteShowSideMenuButton: false,
    musicSettings: {
        tracks: [],
        soundEffects: [],
        playbackMode: 'loop-all' as const,
        autoPlay: false,
    },
    backpack: [{
        index: 0,
        id: 'default_backpack_row',
        isBackpack: true,
        title: 'Result',
        debugTitle: '',
        titleText: '',
        objectWidth: 'col-md-3',
        image: '',
        template: 1,
        rowJustify: 'start',
        isButtonRow: false,
        buttonType: true,
        buttonId: '',
        buttonText: 'Click',
        buttonRandom: false,
        buttonRandomNumber: 1,
        isResultRow: true,
        resultGroupId: '',
        isInfoRow: true,
        defaultAspectWidth: 1,
        defaultAspectHeight: 1,
        allowedChoices: -1,
        currentChoices: 0,
        requireds: [],
        isEditModeOn: false,
        isRequirementOpen: false,
        objects: [],
        rowDesignGroups: []
    }],
    styling: {...filterStyling, ...textStyling, ...objectImageStyling, ...rowImageStyling, ...addonImageStyling, ...backgroundStyling, ...objectStyling, ...rowStyling, ...addonStyling, ...multiChoiceStyling, ...pointBarStyling, ...backpackStyling}
});
export const defaultApp: App = {
    version: appVersion,
    isEditModeOnAll: true,
    isPointerCursor: false,
    importedChoicesIsOpen: true,
    curVolume: 100,
    isMute: false,
    showMusicPlayer: false,
    fadeTransitionColor: '#000000FF',
    fadeTransitionTime: 0.25,
    fadeTransitionIsOn: false,
    hideBackpackBtn: 0,
    btnBackpackIsOn: 0,
    showAllAddons: 0,
    tmpRow: [],
    tmpChoice: [],
    tmpRequired: [],
    tmpScore: [],
    tmpAddon: [],
    tmpGroup: [],
    rowIdLength: 4,
    objectIdLength: 4,
    words: [],
    groups: [],
    batchVariableModifications: [],
    rowDesignGroups: [],
    objectDesignGroups: [],
    objectsPerRow: 'col-6',
    globalRequirements: [],
    googleFonts: [],
    customFonts: [],
    compressImageAuto: false,
    useTextEditor: true,
    useToolbarBtn: false,
    useChoiceEditBtn: true,
    hideScoresUpdated: false,
    hideChoiceDT: false,
    hideImages: false,
    preloadImages: false,
    preloadExternalImages: false,
    useVW: false,
    addPrefix: true,
    activated: [],
    rows: [],
    pointTypes: [],
    variables: [],
    mdObjects: [],
    categories: [],
    printThis: false,
    autoSaveIsOn: false,
    autoSaveInterval: 10,
    buildAutoSaveIsOn: false,
    buildAutoSaveInterval: 10,
    tooltipDelay: 1000,
    checkDeleteRow: true,
    checkDeleteObject: false,
    checkSelectAll: false,
    defaultRowTitle: 'Row',
    defaultRowText: 'This is a row, and inside of it, you can place choices. On both rows and choices Requirements can be placed, which will block a row from being viewed, or make the player unable to select a choice, depending on either Point-types or the Ids of other choices. Point-types can be made in Features then Manage Points. Hovering over buttons will explain what they do. The Design of the project can be changed in \'Modify Design\' at the side navigation bar, and private styling for each row can be turned on in the rows Settings. Default text like this can be turned off in Features -> Manage Defaults.',
    defaultChoiceTitle: 'Choice',
    defaultChoiceText: 'This is a Choice, and inside of it, you can place images and text. Scores can be added to it, and have Point-types attached. Addons can be added underneath the image and text. In the Functions at the bottom of the choice, there is an array of different things that can be done. Default text like this can be turned off in Features then Manage Defaults.',
    defaultBeforePoint: 'Cost:',
    defaultAfterPoint: 'points',
    defaultBeforeReq: 'Required:',
    defaultAfterReq: 'choice',
    defaultAddonTitle: 'Addon',
    defaultAddonText: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
    enableShortcut: true,
    orderOrReqText: '0',
    defaultOrReq: 'of',
    orderSelReqText: '0',
    defaultSelReq: 'choice from',
    defaultRowTemplate: 1,
    defaultRowWidth: 'col-md-3',
    defaultRowJustify: 'start',
    defaultRowAllowedChoices: -1,
    defaultChoiceTemplate: 1,
    defaultChoiceWidth: '',
    defaultChoiceMaxNum: 99,
    defaultAddonJustify: 'start',
    defaultAddonTemplate: 1,
    defaultAddonWidth: 'col-12',
    defaultUseSeperateAddon: false,
    defaultUseShowAddon: false,
    defaultUseHideAddon: false,
    defaultUseShowScore: true,
    defaultUseHideValue: false,
    defaultUseShowReq: false,
    cropperPosition: 4,
    enableSearch: true,
    reselectDepth: defaultReselectDepth,
    exportSiteTitle: defaultExportSiteTitle,
    exportSiteFavicon: '',
    exportSiteShowBackpackButton: false,
    exportSiteShowSideMenuButton: false,
    musicSettings: {
        tracks: [],
        soundEffects: [],
        playbackMode: 'loop-all' as const,
        autoPlay: false,
    },
    backpack: [{
        index: 0,
        id: 'default_backpack_row',
        isBackpack: true,
        title: 'Result',
        debugTitle: '',
        titleText: '',
        objectWidth: 'col-md-3',
        image: '',
        template: 1,
        rowJustify: 'start',
        isButtonRow: false,
        buttonType: true,
        buttonId: '',
        buttonText: 'Click',
        buttonRandom: false,
        buttonRandomNumber: 1,
        isResultRow: true,
        resultGroupId: '',
        isInfoRow: true,
        defaultAspectWidth: 1,
        defaultAspectHeight: 1,
        allowedChoices: -1,
        currentChoices: 0,
        requireds: [],
        isEditModeOn: false,
        isRequirementOpen: false,
        objects: [],
        rowDesignGroups: []
    }],
    styling: {...filterStyling, ...textStyling, ...objectImageStyling, ...rowImageStyling, ...addonImageStyling, ...backgroundStyling, ...objectStyling, ...rowStyling, ...addonStyling, ...multiChoiceStyling, ...pointBarStyling, ...backpackStyling}
}
export const objectWidths = [{
    text: 'Row',
    value: ''
}, {
    text: '1 per row',
    value: 'col-12'
}, {
    text: '11/12',
    value: 'col-sm-11'
}, {
    text: '10/12',
    value: 'col-sm-10'
}, {
    text: '9/12',
    value: 'col-sm-9'
}, {
    text: '8/12',
    value: 'col-sm-8'
}, {
    text: '7/12',
    value: 'col-sm-7'
}, {
    text: '2 per row',
    value: 'col-sm-6'
}, {
    text: '5/12',
    value: 'col-sm-5'
}, {
    text: '3 per row',
    value: 'col-md-4'
}, {
    text: '4 per row',
    value: 'col-md-3'
}, {
    text: '5 per row',
    value: 'w-20'
}, {
    text: '6 per row',
    value: 'col-lg-2'
}, {
    text: '7 per row',
    value: 'w-14'
}, {
    text: '8 per row',
    value: 'w-12'
}, {
    text: '9 per row',
    value: 'w-11'
}, {
    text: '10 per row',
    value: 'w-10'
}, {
    text: '11 per row',
    value: 'w-9'
}, {
    text: '12 per row',
    value: 'col-xl-1'
}];

const borderStyleOptions = ['none', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset'] as const;
const objectFitOptions = ['fill', 'contain', 'cover', 'none', 'scale-down'] as const;
const rowJustifyOptions = ['start', 'center', 'end', 'space-around', 'space-between', 'space-evenly'] as const;
const borderImageRepeatOptions = ['stretch', 'repeat', 'round', 'space'] as const;
const textAlignOptions = ['left', 'center', 'right', 'justify'] as const;
const beforeAfterOptions = ['before', 'after'] as const;

function mapSelectExpressionIndex(field: string, value: number, fallback?: string): string | undefined {
    if (!Number.isInteger(value) || value < 0) return;
    const idx = value;
    if (field === 'template') {
        return String(idx + 1);
    }
    if (field === 'objectWidth') {
        return objectWidths[idx]?.value;
    }
    if (field === 'rowJustify' || field.endsWith('Justify')) {
        return rowJustifyOptions[idx];
    }
    if (field.endsWith('BorderStyle')) {
        return borderStyleOptions[idx];
    }
    if (field.endsWith('ObjectFillStyle')) {
        return objectFitOptions[idx];
    }
    if (field.endsWith('BorderImageRepeat')) {
        return borderImageRepeatOptions[idx];
    }
    if (field.endsWith('Align')) {
        return textAlignOptions[idx];
    }
    if (field.endsWith('IconPosition')) {
        return beforeAfterOptions[idx];
    }
    // Fallback to matching by the current option value when field naming is inconsistent.
    if (typeof fallback === 'string') {
        if (borderStyleOptions.includes(fallback as any)) return borderStyleOptions[idx];
        if (objectFitOptions.includes(fallback as any)) return objectFitOptions[idx];
        if (rowJustifyOptions.includes(fallback as any)) return rowJustifyOptions[idx];
        if (borderImageRepeatOptions.includes(fallback as any)) return borderImageRepeatOptions[idx];
        if (textAlignOptions.includes(fallback as any)) return textAlignOptions[idx];
        if (beforeAfterOptions.includes(fallback as any)) return beforeAfterOptions[idx];
        if (objectWidths.some((opt) => String(opt.value) === fallback)) return objectWidths[idx]?.value;
    }
    return;
}
export const activatedMap = $state<SvelteMap<string, ActivatedMap>>(new SvelteMap);
export const tmpActivatedMap = $state<SvelteMap<string, ActivatedMap>>(new SvelteMap);
export const textFonts = $state(['Times New Roman', 'Arial', 'Roboto', 'Courier New', 'Courier', 'Verdana', 'Georgia', 'Comic Sans MS', 'Candara', 'Arial Black', 'Impact', 'Helvetica', 'Calibri', 'Cambria', 'Trebuchet MS', 'Tahoma']);
export const pointTypeMap = $state<SvelteMap<string, PointType>>(new SvelteMap());
export const rowMap = $state<SvelteMap<string, Row>>(new SvelteMap());
rowMap.set(app.backpack[0].id, app.backpack[0]);
export const choiceMap = $state<SvelteMap<string, ChoiceMap>>(new SvelteMap());
export const groupMap = $state<SvelteMap<string, Group>>(new SvelteMap());
export const globalReqMap = $state<SvelteMap<string, GlobalRequirement>>(new SvelteMap());
export const wordMap = $state<SvelteMap<string, Word>>(new SvelteMap());
export const variableMap = $state<SvelteMap<string, Variable>>(new SvelteMap());
export const rowDesignMap = $state<SvelteMap<string, RowDesignGroup>>(new SvelteMap());
export const objectDesignMap = $state<SvelteMap<string, ObjectDesignGroup>>(new SvelteMap());
export const categoryMap = $state<SvelteMap<string, Category>>(new SvelteMap);
export const scoreSet = $state<SvelteSet<string>>(new SvelteSet());
export const mdObjects = $state<MDObject[]>([]);
export const currentComponent = $state({ value: 'appMain'});
export const currentTheme = $state({ value: 'light' });
export const useAltMenu = $state({ value: false });
export const sanitizeArg = {
    ALLOWED_TAGS: ['address', 'article', 'aside', 'footer', 'header', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hgroup', 'nav', 'section', 'blockquote', 'dd', 'div', 'dl', 'dt', 'figcaption', 'figure', 'hr', 'li', 'main', 'ol', 'p', 'pre', 'ul', 'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd', 'mark', 'q', 'rb', 'rp', 'rt', 'rtc', 'ruby', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var', 'wbr', 'caption', 'col', 'colgroup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'font', 'iframe', 'img'],
    ADD_ATTR: ['href', 'target', 'style', 'class']
}
export const musicPlayer = writable<MusicPlayer | null>(null);
export const bgmPlayer = writable<YT.Player | null>(null);
export const bgmVariables = $state<BgmPlayer>({
    isBgmInit: false,
    bgmIsPlaying: false,
    bgmPlayInterval: 0,
    bgmTitleInterval: 0,
    bgmFadeInterval: 0,
    bgmFadeTimer: 0,
    bgmTitle: 'No Audio Title',
    curBgmTime: 0,
    curBgmLength: 0,
    isSeeking: false,
    lastFadeTime: 0,
    isFadingOut: false,
    bgmObjectId: '',
    noCors: false
});
export const dlgVariables = $state<DlgVariables>({
    currentDialog: 'none',
});
export const wordDialog = $state<WordDialog>({
    currentDialog: 'none',
});
export const imgDialog = $state<ImgDialog>({
    currentDialog: 'none',
});
export const snackbarVariables = $state<SnackBarVariables>({
    labelText: '',
    timeoutMs: 4000,
    isOpen: false
});
export const viewerSettings = $state<ViewerSetting>({
    allowDeselect: false,
    isSingleFile: false
});
export const menuVariables = $state<MenuVariables>({
    anchor: null,
    isOpen: false,
    importType: '',
    importNum: 0,
    parent: null,
    copy: () => {},
    paste: () => {},
    clear: () => {},
    export: () => {}
})
export const autoSaveSlot = $state<SaveSlot>({
   stored: false,
   name: 'Auto Save',
   time: '',
   app: ''
});
export const saveSlots = $state<SaveSlot[]>(Array.from({ length: 99 }, (_, i) => ({
    stored: false,
    name: `Slot ${i + 1}`,
    time: '',
    app: ''
})));
export const buildAutoSaveSlot = $state<SaveSlot>({
   stored: false,
   name: 'Auto Save',
   time: '',
   app: ''
});
export const buildSaveSlots = $state<SaveSlot[]>(Array.from({ length: 99 }, (_, i) => ({
    stored: false,
    name: `Slot ${i + 1}`,
    time: '',
    app: ''
})));
export const oldSaveSlots = $state<SaveSlot[]>(Array.from({ length: 99 }, (_, i) => ({
    stored: false,
    name: `Slot ${i + 1}`,
    time: '',
    app: ''
})));
export const defaultVariables = $state({
    backgroundColor: '',
    backgroundImage: '',
    barBgColor: ''
});
export const winWidth = writable(window.innerWidth);
let winWidthOverride: number | null = null;
function onWindowResize() {
    winWidth.set(winWidthOverride ?? window.innerWidth);
}
window.addEventListener('resize', onWindowResize);
export function setWinWidthOverride(width: number | null) {
    winWidthOverride = width;
    winWidth.set(width ?? window.innerWidth);
}
export const pointCategories = $state<Category[]>([]);
export const groupCategories = $state<Category[]>([]);
export const rowDGCategories = $state<Category[]>([]);
export const choiceDGCategories = $state<Category[]>([]);
export const globalReqCategories = $state<Category[]>([]);
export const wordCategories = $state<Category[]>([]);
export const variableCategories = $state<Category[]>([]);
let optimizedRows = $derived(app.rows.map(({id}) => id));
let optimizedChoices = $derived(app.rows.flatMap(row => row.objects).map(({ id }) => id));
let optimizedBackpackRows = $derived(app.backpack.map(({id}) => id));
let optimizedBackpackChoices = $derived(app.backpack.flatMap(row => row.objects).map(({ id }) => id));
let optimizedGroups = $derived(app.groups.map(({id}) => id));
let optimizedPointTypes = $derived(app.pointTypes.map(({id}) => id));
let optimizedVariables = $derived(app.variables.map(({id}) => id));
let optimizedWords = $derived(app.words.map(({id}) => id));
let optimizedGlobalRequirement = $derived(app.globalRequirements?.map(({id}) => id));
let optimizedAddons = $derived(app.rows.flatMap(row => row.objects).flatMap(obj => obj.addons ?? []).filter(addon => addon.isSelectable).map(({ id }) => id));
let optimizedBackpackAddons = $derived(app.backpack.flatMap(row => row.objects).flatMap(obj => obj.addons ?? []).filter(addon => addon.isSelectable).map(({ id }) => id));
let optimizedSelectables = $derived([...optimizedChoices, ...optimizedAddons]);
let optimizedBackpackSelectables = $derived([...optimizedBackpackChoices, ...optimizedBackpackAddons]);
let optimizedSearchables = $derived([...app.rows.flatMap(row => row.objects).filter(choice => !choice.isNotSelectable && !choice.isNotSearchable).map(({ id }) => id), ...app.rows.flatMap(row => row.objects).flatMap(obj => obj.addons ?? []).filter(addon => addon.isSelectable && !addon.isNotSelectable && !addon.isNotSearchable).map(({ id }) => id)]);

export function getRows() {
    return optimizedRows;
}
export function getChoices() {
    return optimizedChoices;
}
export function getBackpackRows() {
    return optimizedBackpackRows;
}
export function getBackpackChoices() {
    return optimizedBackpackChoices;
}
export function getGroups() {
    return optimizedGroups;
}
export function getPointTypes() {
    return optimizedPointTypes;
}
export function getVariables() {
    return optimizedVariables;
}
export function getWords() {
    return optimizedWords;
}
export function getGlobalRequirement() {
    return optimizedGlobalRequirement;
}
export function getSelectables() {
    return optimizedSelectables;
}
export function getBackpackSelectables() {
    return optimizedBackpackSelectables;
}
export function getSearchables() {
    return optimizedSearchables;
}
let dbInstance: IDBDatabase | null = null;
let dbInstanceOld: IDBDatabase | null = null;
function createCyoaPlusDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('cyoaPlusDB');
        request.onupgradeneeded = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains('cyoaStore')) {
                db.createObjectStore('cyoaStore');
            }
            if (!db.objectStoreNames.contains('buildStore')) {
                db.createObjectStore('buildStore');
            }
        }
        request.onsuccess = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            resolve(db);
        }
        request.onerror = reject;
    });
}
function getOldDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (dbInstanceOld) {
            return resolve(dbInstanceOld);
        }
        return reject();
    });
}
function getDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (dbInstance) {
            return resolve(dbInstance);
        }
    
        const request = indexedDB.open('cyoaDB');
        let isFirst = false;
        let oldCyoaData: any[] = [];
        let oldBuildData: any[] = [];
        let newBuildData: any[] = [];
        request.onupgradeneeded = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            
            if (!db.objectStoreNames.contains('buildStore')) {
                db.createObjectStore('buildStore', { keyPath: 'title' });
            }
            isFirst = true;
        }
    
        request.onsuccess = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            if (db.version === 1) {
                if (isFirst) {
                    createCyoaPlusDB()
                        .then((newDB) => {
                            dbInstance = newDB;
                            resolve(dbInstance);
                        })
                        .catch(reject)
                        .finally(() => {
                            db.close();
                        });
                } else {
                    if (db.objectStoreNames.contains('buildStore')) {
                        const tx = db.transaction(['buildStore'], 'readonly');
                        const store = tx.objectStore('buildStore');
                        const req = store.getAll();
                        req.onsuccess = () => {
                            const result = req.result;
                            
                            for (let i = 0; i < result.length; i++) {
                                const item = req.result[i];
                                oldSaveSlots[i].stored = true;
                                oldSaveSlots[i].name = item.title;
                                oldSaveSlots[i].time = 'Unknown';
                            }
                            createCyoaPlusDB()
                                .then((newDB) => {
                                    dbInstance = newDB;
                                    resolve(dbInstance);
                                })
                                .catch(reject)
                                .finally(() => {
                                    dbInstanceOld = db;
                                });
                        }
                        req.onerror = (e) => {
                            console.error(e);
                            createCyoaPlusDB()
                                .then((newDB) => {
                                    dbInstance = newDB;
                                    resolve(dbInstance);
                                })
                                .catch(reject)
                                .finally(() => {
                                    db.close();
                                });
                        }
                    } else {
                        createCyoaPlusDB()
                            .then((newDB) => {
                                dbInstance = newDB;
                                resolve(dbInstance);
                            })
                            .catch(reject)
                            .finally(() => {
                                db.close();
                            });
                    }
                }
            } else {
                const readPromises = [
                    new Promise<void>((res, rej) => {
                        if (db.objectStoreNames.contains('cyoaStore')) {
                            const cyoaTx = db.transaction('cyoaStore', 'readonly');
                            const cyoaStore = cyoaTx.objectStore('cyoaStore');
                            const req = cyoaStore.openCursor();
                            req.onsuccess = (e) => {
                                const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
                                if (cursor) {
                                    oldCyoaData.push({key: cursor.key, value: cursor.value});
                                    cursor.continue();
                                } else {
                                    res();
                                }
                            }
                            req.onerror = rej;
                        } else {
                            res();
                        }
                    }),
                    new Promise<void>((res, rej) => {
                        if (db.objectStoreNames.contains('buildStore')) {
                            const buildTx = db.transaction('buildStore', 'readonly');
                            const buildStore = buildTx.objectStore('buildStore');
                            const req = buildStore.openCursor();
                            req.onsuccess = (e) => {
                                const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
                                if (cursor) {
                                    oldBuildData.push({key: cursor.key, value: cursor.value});
                                    cursor.continue();
                                } else {
                                    res();
                                }
                            }
                            req.onerror = rej;
                        } else {
                            res();
                        }
                    }),
                ];
                Promise.all(readPromises)
                .then(() => {
                    db.close();
                    return new Promise<void>((res, rej) => {
                        const delReq = indexedDB.deleteDatabase('cyoaDB');
                        delReq.onsuccess = () => {
                            const newReq = indexedDB.open('cyoaDB', 1);
                            newReq.onupgradeneeded = (e) => {
                                const newDB = (e.target as IDBOpenDBRequest).result;
                                newDB.createObjectStore('buildStore', { keyPath: 'title' });
                                const newTx = (e.target as IDBOpenDBRequest).transaction;
                                if (newTx) {
                                    const store = newTx.objectStore('buildStore');
                                    let num = 0;
                                    for (let i = 0; i < oldBuildData.length; i++) {
                                        const item = oldBuildData[i];
                                        if (typeof item.value.title !== 'undefined') {
                                            store.put(item.value);
                                            oldSaveSlots[num].stored = true;
                                            oldSaveSlots[num].name = item.title;
                                            oldSaveSlots[num].time = 'Unknown';
                                            num += 1;
                                        } else {
                                            newBuildData.push(item);
                                        }
                                    }
                                }
                            }
                            newReq.onsuccess = (e) => {
                                const newDB = (e.target as IDBOpenDBRequest).result;
                                dbInstanceOld = newDB;
                                res();
                            }
                            newReq.onerror = (e) => {
                                console.error(e);
                                rej(e);
                            }
                        }
                        delReq.onerror = (e) => {
                            console.error(e);
                            rej(e);
                        }
                    });
                })
                .catch((e) => {
                    console.error(e);
                    db.close();
                })
                .finally(() => {
                    const newReq = indexedDB.open('cyoaPlusDB');
                    
                    newReq.onupgradeneeded = (e) => {
                        const newDB = (e.target as IDBOpenDBRequest).result;
                        if (!newDB.objectStoreNames.contains('cyoaStore') && oldCyoaData.length > 0) {
                            newDB.createObjectStore('cyoaStore');
                        }
                        if (!newDB.objectStoreNames.contains('buildStore')) {
                            newDB.createObjectStore('buildStore');
                        }
                        const newTx = (e.target as IDBOpenDBRequest).transaction;
                        if (newTx) {
                            if (oldCyoaData.length > 0) {
                                const store = newTx.objectStore('cyoaStore');
                                for (let i = 0; i < oldCyoaData.length; i++) {
                                    const item = oldCyoaData[i];
                                    store.put(item.value, item.key);
                                }
                            }
                            if (newBuildData.length > 0) {
                                const store = newTx.objectStore('buildStore');
                                for (let i = 0; i < newBuildData.length; i++) {
                                    const item = newBuildData[i];
                                    store.put(item.value, item.key);
                                }
                            }
                        }
                    }
                    newReq.onsuccess = (e) => {
                        const newDB = (e.target as IDBOpenDBRequest).result;
                        dbInstance = newDB;
                        resolve(dbInstance);
                    }
                    newReq.onerror = (e) => {
                        reject(e);
                    }
                })
            }
        }
    
        request.onerror = (e) => {
            reject(e);
        }
    });
}
export let cyoaAbortController: AbortController | null = null;
export let buildAbortController: AbortController | null = null;
function delay(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve(), ms);
        if (signal) {
            signal.addEventListener('abort', () => {
                clearTimeout(timer);
                reject(new DOMException('Aborted', 'AbortError'));
            });
        }
    });
}
export async function autoSave() {
    const abort = new AbortController();
    cyoaAbortController = abort;
    const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;
    while (app.autoSaveIsOn) {
        try {
            await delay(app.autoSaveInterval * 1000 * 60, abort.signal);
        } catch (error) {
            break;
        }
        if (!app.autoSaveIsOn) break;
        const db = await getDB();
        const tx = db.transaction('cyoaStore', 'readwrite');
        const store = tx.objectStore('cyoaStore');
        const userLocale = navigator.language;
        const now = new Date();
        const formatter = new Intl.DateTimeFormat(userLocale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const currentTimeString = formatter.format(now);
        app.activated = getSelectedObjectId().split(',');
        const saveSlot: SaveSlot = {
            stored: true,
            name: 'Auto Save',
            time: currentTimeString,
            app: JSON.parse(JSON.stringify(app))
        }
        try {
            await new Promise<void>((resolve, reject) => {
                const request = store.put(saveSlot, key);
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
            autoSaveSlot.stored = true;
            autoSaveSlot.time = currentTimeString;
            snackbarVariables.labelText = 'Auto-save completed successfully.';
            snackbarVariables.isOpen = true;
        } catch (error) {
            console.error(error);
        }
    }
}
export async function buildAutoSave() {
    const abort = new AbortController();
    buildAbortController = abort;
    const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;
    while (app.buildAutoSaveIsOn) {
        try {
            await delay(app.buildAutoSaveInterval * 1000 * 60, abort.signal);
        } catch (error) {
            break;
        }
        if (!app.buildAutoSaveIsOn) break;
        const db = await getDB();
        const tx = db.transaction('buildStore', 'readwrite');
        const store = tx.objectStore('buildStore');
        const userLocale = navigator.language;
        const now = new Date();
        const formatter = new Intl.DateTimeFormat(userLocale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const currentTimeString = formatter.format(now);
        const saveSlot: SaveSlot = {
            stored: true,
            name: 'Auto Save',
            time: currentTimeString,
            app: getSelectedObjectId()
        }
        try {
            await new Promise<void>((resolve, reject) => {
                const request = store.put(saveSlot, key);
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
            buildAutoSaveSlot.stored = true;
            buildAutoSaveSlot.time = currentTimeString;
            snackbarVariables.labelText = 'Auto-save completed successfully.';
            snackbarVariables.isOpen = true;
        } catch (error) {
            console.error(error);
        }
    }
}
export async function saveToSlot(slotData: SaveSlot, key: string, index: number, storeKey: string, isBuild?: boolean) {
    const db = await getDB();
    const tx = db.transaction(storeKey, 'readwrite');
    const store = tx.objectStore(storeKey);
    try {
        await new Promise<void>((resolve, reject) => {
            const request = store.put(slotData, key);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
        if (isBuild) {
            buildSaveSlots[index].stored = true;
            buildSaveSlots[index].time = slotData.time;
            buildSaveSlots[index].name = slotData.name;
        } else {
            saveSlots[index].stored = true;
            saveSlots[index].time = slotData.time;
            saveSlots[index].name = slotData.name;
        }
    } catch (error) {
        console.error(error);
    }
}
export async function deleteSlot(key: string, index: number, storeKey: string, isBuild?: boolean) {
    const db = await getDB();
    const tx = db.transaction(storeKey, 'readwrite');
    const store = tx.objectStore(storeKey);
    try {
        await new Promise<void>((resolve, reject) => {
            const request = store.delete(key);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
        if (isBuild) {
            buildSaveSlots[index].stored = false;
            buildSaveSlots[index].name = `Slot ${index + 1}`;
            buildSaveSlots[index].time = '';
        } else {
            saveSlots[index].stored = false;
            saveSlots[index].name = `Slot ${index + 1}`;
            saveSlots[index].time = '';
        }
    } catch (error) {
        console.error(error);
    }
}
export async function loadFromSlot(key: string, storeKey: string, isLegacy: boolean = false): Promise<any | null> {
    const db = isLegacy ? await getOldDB() : await getDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeKey, 'readonly');
        const store = tx.objectStore(storeKey);
        const request = store.get(key);
        request.onsuccess = () => resolve(typeof request.result !== 'undefined' ? request.result : null);
        request.onerror = reject;
    });
}
async function getOldAutoSave() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('ICCPlus', 1);
        request.onupgradeneeded = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            db.close();
            indexedDB.deleteDatabase('ICCPlus');
            resolve(null);
        }
        request.onsuccess = (e) => {
            const db = (e.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains('autoSave')) {
                db.close();
                indexedDB.deleteDatabase('ICCPlus');
                resolve(null);
            }
            const tx = db.transaction(['autoSave'], 'readonly');
            const store = tx.objectStore('autoSave');
            const getReq = store.get('1');
            getReq.onsuccess = () => {
                const result = typeof getReq.result !== 'undefined' ? getReq.result : null;
                db.close();
                const deleteRequiest = indexedDB.deleteDatabase('ICCPlus');
                deleteRequiest.onsuccess = () => {
                    resolve(result);
                }
                deleteRequiest.onerror = () => {
                    resolve(result);
                }
            }
            getReq.onerror = (e) => {
                db.close();
                indexedDB.deleteDatabase('ICCPlus');
                reject(e);
            }
        }
        request.onerror = (e) => {
            reject(e);
        }
    });
}
async function setOldSave() {
    const db = await getDB();
    const tx = db.transaction('cyoaStore', 'readwrite');
    const store = tx.objectStore('cyoaStore');
    const key = `${location.pathname.replace(/\/index\.html$/, '/')}autoSave`;
    try {
        await new Promise<void>((resolve, reject) => {
            const request = store.put(autoSaveSlot, key);
            request.onsuccess = () => {
                autoSaveSlot.app = '';
                resolve();
            }
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error(error);
    }
}
export async function initStoreSaves(): Promise<void> {
    const oldSave = await getOldAutoSave();
    if (oldSave) {
        autoSaveSlot.stored = true;
        autoSaveSlot.time = 'Unknown';
        autoSaveSlot.app = JSON.stringify(oldSave);
        await setOldSave();
    }
    const db = await getDB();
    const tx = db.transaction('cyoaStore', 'readonly');
    const store = tx.objectStore('cyoaStore');
    const regex = location.pathname.replace(/\/index\.html$/, '/');
    await new Promise<void>((resolve, reject) => {
        const reqest = store.openCursor();
        
        reqest.onsuccess = (e) => {
            const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
            if (!cursor) {
                resolve();
                return;
            }
            const key = cursor.key;
            const value = cursor.value;
            if (typeof key === 'string') {
                if (key.startsWith(regex)) {
                    const suffix = key.slice(regex.length);
                    if (suffix === 'autoSave') {
                        autoSaveSlot.stored = true;
                        autoSaveSlot.time = value.time;
                    } else {
                        const match = suffix.match(/^slot-(\d+)$/);
                        const index = Number(match?.[1]);
                        saveSlots[index].stored = true;
                        saveSlots[index].name = typeof value.name !== 'undefined' ? value.name : `Slot ${index + 1}`;
                        saveSlots[index].time = value.time;
                    }
                }
            }
            cursor.continue();
        }
        reqest.onerror = reject;
    });
}
export async function initBuildSaves(): Promise<void> {
    const db = await getDB();
    const tx = db.transaction('buildStore', 'readonly');
    const store = tx.objectStore('buildStore');
    const regex = location.pathname.replace(/\/index\.html$/, '/');
    await new Promise<void>((resolve, reject) => {
        const reqest = store.openCursor();
        
        reqest.onsuccess = (e) => {
            const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
            if (!cursor) {
                resolve();
                return;
            }
            const key = cursor.key;
            const value = cursor.value;
            if (typeof key === 'string') {
                if (key.startsWith(regex)) {
                    const suffix = key.slice(regex.length);
                    if (suffix === 'autoSave') {
                        buildAutoSaveSlot.stored = true;
                        buildAutoSaveSlot.time = value.time;
                    } else {
                        const match = suffix.match(/^slot-(\d+)$/);
                        const index = Number(match?.[1]);
                        buildSaveSlots[index].stored = true;
                        buildSaveSlots[index].name = typeof value.name !== 'undefined' ? value.name : `Slot ${index + 1}`;
                        buildSaveSlots[index].time = value.time;
                    }
                }
            }
            cursor.continue();
        }
        reqest.onerror = reject;
    });
}
export function getSelectedObjectId() {
    let result: string[] = [];
    Array.from(activatedMap.entries()).forEach(([id, val]) => {
        if (val.isRowButton) {
            const rMap = rowMap.get(id);
            if (typeof rMap !== 'undefined') {
                let text = typeof val.rndPoint !== 'undefined' && typeof val.pointNum !== 'undefined'
                    ? `${id}/RP#${val.rndPoint}/NUM#${val.pointNum}`
                    : `${id}/RB#${val.buttonPresses ?? 0}`;
                result.push(text);
            }
        } else if (val.isVariable) {
            const vMap = variableMap.get(id);
            if (typeof vMap !== 'undefined') {
                result.push(id);
            }
        } else {
            const cMap = choiceMap.get(id);
            if (typeof cMap !== 'undefined') {
                const aChoice = cMap.choice;
                let text = id;
                let rnd: string[] = [];
                if (val.multiple === 0) {
                    for (let i = 0; i < aChoice.scores.length; i++) {
                        const score = aChoice.scores[i];
                        if (score.isRandom && score.setValue) {
                            rnd.push(`${i}:${score.value}`);
                        }
                    }
                    if (rnd.length > 0) {
                        text += `/RS#${rnd.join('/AND#')}`;
                    }
                    if (aChoice.isActivateRandom && aChoice.activatedRandom) {
                        text += `/RND#${aChoice.activatedRandom.join('/AND#').replace(/\/ON#/g, '/RON#')}`;
                    }
                    
                    if (aChoice.textfieldIsOn && aChoice.customTextfieldIsOn && typeof aChoice.wordChangeSelect !== 'undefined') {
                        text += `/WORD#${aChoice.wordChangeSelect.replace(/,/g, '/CHAR#')}`;
                    }
                    
                    if (aChoice.isImageUpload && aChoice.image !== aChoice.defaultImage) {
                        text += `/IMG#${aChoice.image.replace(/,/g, '/CHAR#')}`;
                    }
                    result.push(text);
                } else {
                    text += `/ON#${val.multiple}`;
                    for (let i = 0; i < aChoice.scores.length; i++) {
                        const score = aChoice.scores[i];
                        if (score.isRandom && score.setValue) {
                            rnd.push(`${i}:${score.value}`);
                        }
                    }
                    if (rnd.length > 0) {
                        text += `/RS#${rnd.join('/AND#')}`;
                    }
                    
                    if (aChoice.isActivateRandom && aChoice.activatedRandomMul) {
                        text += `/RND#${aChoice.activatedRandomMul.flat(2).join('/AND#').replace(/\/ON#/g, '/RON#')}`;
                    }
                    result.push(text);
                }
            }   
        }
    });
    return result.join(',');
}
export function getBatchVariableModificationIds() {
    const ids: string[] = [];
    if (!app.batchVariableModifications) return ids;
    for (let i = 0; i < app.batchVariableModifications.length; i++) {
        const group = app.batchVariableModifications[i];
        if (group.id) ids.push(group.id);
    }
    return ids;
}
export function getTimestamp() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mi = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}_${hh}-${mi}-${ss}`;
}
export function getPointTypeLabel(str: string) {
    const pointType = pointTypeMap.get(str);
    if (typeof pointType !== 'undefined') {
        return `${pointType.id} | ${pointType.name}`;
    }
    return '';
}
export function getChoiceLabel(str: string) {
    const cMap = choiceMap.get(str);
    if (typeof cMap !== 'undefined') {
        const choice = getExpressionProxy(cMap.choice);
        const tempDiv = document.createElement('div');
        
        tempDiv.innerHTML = choice.title;
        
        return `${choice.id} | ${choice.debugTitle ? choice.debugTitle : ''} ${tempDiv.textContent}`;
    }
    return '';
}
export function getGroupLabel(str: string) {
    const group = groupMap.get(str);
    if (typeof group !== 'undefined') {
        return `${group.id} | ${group.name}`;
    }
    return '';
}
export function getRowLabel(str: string) {
    const row = rowMap.get(str);
    if (typeof row !== 'undefined') {
        const resolvedRow = getExpressionProxy(row);
        const tempDiv = document.createElement('div');
        
        tempDiv.innerHTML = resolvedRow.title;
        return `${resolvedRow.id} | ${resolvedRow.debugTitle ? resolvedRow.debugTitle : ''} ${tempDiv.textContent}`;
    }
    return '';
}
export function getGlobalReqLabel(str: string) {
    const globalReq = globalReqMap.get(str);
    if (typeof globalReq !== 'undefined') {
        return `${globalReq.id} | ${globalReq.name}`;
    }
    return '';
}
function getReqText(req: Requireds): string {
    req = getExpressionProxy(req);
    switch (req.type) {
        case 'id': {
            const id = req.reqId.split('/ON#');
            const cMap = choiceMap.get(id[0]);
            if (typeof cMap !== 'undefined') {
                const thisChoice = getExpressionProxy(cMap.choice);
                return `${id.length > 1 ? `${id[1]} ` : ''}${thisChoice.title}`;
            }
            break;
        }
        case 'points': {
            const thisPoint = pointTypeMap.get(req.reqId);
            if (typeof thisPoint !== 'undefined') {
                return `${req.reqPoints} ${thisPoint.name}`;
            }
            break;
        }
        case 'or': {
            const val = [];
            if (typeof req.orRequireds !== 'undefined') {
                for (let i = 0 ; i < req.orRequireds.length; i++) {
                    val.push(getReqText(req.orRequireds[i]));
                }
            }
            if (app.orderOrReqText === '1') {
                return `${val.join(', ')} ${typeof req.orNum !== 'undefined' ? `${app.defaultOrReq} ${req.orNum}` : `${app.defaultOrReq} 1`}`;
            } else {
                return `${typeof req.orNum !== 'undefined' ? `${req.orNum} ${app.defaultOrReq}` : `1 ${app.defaultOrReq}`} ${val.join(', ')}`;
            }
        }
        case 'selFromGroups': {
            if (typeof req.selGroups !== 'undefined') {
                const val = [];
                for (let i = 0; i < req.selGroups.length; i++) {
                    const id = req.selGroups[i];
                    const thisGroup = groupMap.get(id);
                    if (typeof thisGroup !== 'undefined') {
                        val.push(thisGroup.name);
                    }
                }
                if (app.orderSelReqText === '1') {
                    return `${val.join(', ')} ${app.defaultOrReq} ${req.selNum}`;
                } else {
                    return `${req.selNum} ${app.defaultOrReq} ${val.join(', ')}`;
                }
            }
        }
        case 'selFromRows': {
            if (typeof req.selRows !== 'undefined') {
                const val = [];
                for (let i = 0; i < req.selRows.length; i++) {
                    const id = req.selRows[i];
                    const thisRow = rowMap.get(id);
                    if (typeof thisRow !== 'undefined') {
                        val.push(getExpressionProxy(thisRow).title);
                    }
                }
                if (app.orderSelReqText === '1') {
                    return `${val.join(', ')} ${app.defaultOrReq} ${req.selNum}`;
                } else {
                    return `${req.selNum} ${app.defaultOrReq} ${val.join(', ')}`;
                }
            }
        }
        case 'selFromWhole': {
            if (app.orderSelReqText === '1') {
                return `${app.defaultOrReq} ${req.selNum}`;
            } else {
                return `${req.selNum} ${app.defaultOrReq}`;
            }
        }
    }
    return '';
}
export function getChoiceTitle(req: Requireds) {
    req = getExpressionProxy(req);
    if (req.customTextIsOn) {
        return typeof req.customText !== 'undefined' ? req.customText : '';
    }
    return `${req.beforeText} ${getReqText(req)} ${req.afterText}`;
}
function checkInitId(id: string) {
    return rowMap.has(id) || choiceMap.has(id) || wordMap.has(id) || pointTypeMap.has(id) || rowDesignMap.has(id) || objectDesignMap.has(id) || groupMap.has(id) || variableMap.has(id)
}
export function generateRowId(repeated: number, strLength: number) {
    let id = app.addPrefix ? 'row-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateRowId(0, ++strLength);
        } else {
            return generateRowId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generateWordId(repeated: number, strLength: number) {
    let id = app.addPrefix ? 'word-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateWordId(0, ++strLength);
        } else {
            return generateWordId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generateObjectId(repeated: number, strLength: number, isAddon: boolean = false) {
    let id = app.addPrefix ? isAddon ? 'addon-' : 'choice-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateObjectId(0, ++strLength);
        } else {
            return generateObjectId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generateDesignId(repeated: number, strLength: number, isRow: boolean) {
    let id = app.addPrefix ? 'design-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateDesignId(0, ++strLength, isRow);
        } else {
            return generateDesignId(++repeated, strLength, isRow);
        }
    } else {
        return id;
    }
}
export function generateGroupId(repeated: number, strLength: number) {
    let id = app.addPrefix ? 'group-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateGroupId(0, ++strLength);
        } else {
            return generateGroupId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generatePointTypeId(repeated: number, strLength: number) {
    let id = app.addPrefix ? 'point-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generatePointTypeId(0, ++strLength);
        } else {
            return generatePointTypeId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generateVariableId(repeated: number, strLength: number) {
    let id = app.addPrefix ? 'variable-' : '';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (checkInitId(id)) {
        if (repeated > 2) {
            return generateVariableId(0, ++strLength);
        } else {
            return generateVariableId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function generateScoreId(repeated: number, strLength: number) {
    let id = 's-';
    let str = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var o = 0; o < strLength; o++) {
        id += str.charAt(Math.floor(Math.random() * str.length));
    }
    if (scoreSet.has(id)) {
        if (repeated > 2) {
            return generateScoreId(0, ++strLength);
        } else {
            return generateScoreId(++repeated, strLength);
        }
    } else {
        return id;
    }
}
export function objectWidthToNum(str: string) {
    switch(str) {
        case 'col-sm-6':
        case 'col-sm-5': return 2
        case 'col-md-4': return 3
        case 'col-md-3': return 4
        case 'w-20': return 5
        case 'col-lg-2': return 6
        case 'w-14': return 7
        case 'w-12': return 8
        case 'w-11': return 9
        case 'w-10': return 10
        case 'w-9': return 11
        case 'col-xl-1': return 12
        default: return 1
    }
}
let preWords: Word[] = [];
let cachedRegex: RegExp;
function checkWordChange() {
    if (preWords.length !== app.words.length) return true;
    for (let i = 0; i < preWords.length; i++) {
        if (preWords[i].id !== app.words[i].id) return true;
        if (preWords[i].replaceText !== app.words[i].replaceText) return true;
    }
    return false;
}
function getCombinedRegex() {
    if (checkWordChange()) {
        preWords = JSON.parse(JSON.stringify(app.words));
        cachedRegex = new RegExp(app.words.map(key => key.id).sort((a, b) => b.length - a.length).map(id => id.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&')).join('|'),'g');
    }
    return cachedRegex;
}
export function replaceText(str: string) {
    let text = str;
    // New variable reference: {/var_name/}
    text = text.replace(/\{\/([^/]+)\/\}/g, (_match, id) => {
        const variable = variableMap.get(id);
        if (typeof variable !== 'undefined') {
            if (variable.varType === 'string') return variable.stringValue || '';
            if (variable.varType === 'int' || variable.varType === 'float') return String(variable.numValue ?? 0);
            if (variable.varType === 'boolean') return String(variable.boolValue ?? false);
        }
        return _match;
    });
    // New point reference: ?/point_id/?
    text = text.replace(/\?\/([^/]+)\/\?/g, (_match, id) => {
        const point = pointTypeMap.get(id);
        if (typeof point !== 'undefined') {
            const value = point.startingSum % 1 === 0 ? point.startingSum : parseFloat(point.startingSum.toFixed(typeof point.decimalPlaces !== 'undefined' ? point.decimalPlaces : 2));
            return value.toString();
        }
        return _match;
    });
    // New element reference: [/element_id/]
    text = text.replace(/\[\/([^/]+)\/\]/g, (_match, id) => {
        return String(getElementState(id));
    });
    // Legacy word/point replacement
    if (app.words) {
        text = text.replace(getCombinedRegex(), (match) => {
            const point = pointTypeMap.get(match);
            if (typeof point !== 'undefined') {
                const value = point.startingSum % 1 === 0 ? point.startingSum : parseFloat(point.startingSum.toFixed(typeof point.decimalPlaces !== 'undefined' ? point.decimalPlaces : 2));
                return value.toString();
            } else {
                const cMap = choiceMap.get(match);
                if (typeof cMap !== 'undefined') {
                    const multiChoice = cMap.choice;
                    if (multiChoice.isSelectableMultiple && multiChoice.isMultipleUseVariable) {
                        return multiChoice.multipleUseVariable.toString();
                    }
                } else {
                    const word = wordMap.get(match);
                    if (typeof word !== 'undefined') {
                        return word.replaceText;
                    }
                }
            }
            return match;
        });
    }
    return text;
}

/**
 * Returns the element state for a given ID.
 * 1=disabled, 2=hidden, 3=unselected, 4=selected
 */
function countActiveChoicesInRow(row: Row, actMap: SvelteMap<string, ActivatedMap> = activatedMap): number {
    let count = 0;
    for (let i = 0; i < row.objects.length; i++) {
        if (actMap.has(row.objects[i].id)) count++;
    }
    return count;
}

export function getElementState(id: string, actMap: SvelteMap<string, ActivatedMap> = activatedMap): number {
    // Check for group prefix
    if (id.startsWith('gid:')) {
        const groupId = id.substring(4);
        const group = groupMap.get(groupId);
        if (typeof group !== 'undefined') {
            for (const elemId of group.elements) {
                if (actMap.has(elemId)) return 4;
            }
        }
        return 3;
    }
    const cMap = choiceMap.get(id);
    if (typeof cMap !== 'undefined') {
        const choice = cMap.choice;
        const row = cMap.row;
        if (!checkRequirements(choice.requireds, actMap)) return 1; // disabled
        if (resolveHidden(choice) === '0') return 2; // hidden
        if (actMap.has(choice.id)) return 4; // selected
        return 3; // unselected
    }
    // Check if it's a row
    const rMap = rowMap.get(id);
    if (typeof rMap !== 'undefined') {
        if (!checkRequirements(rMap.requireds, actMap)) return 1;
        if (resolveHidden(rMap) === '0') return 2;
        return 3;
    }
    return 3; // default unselected
}

function resolveHidden(elementOrHidden: { hidden?: any; varExpressions?: Record<string, string> } | string | number | boolean | null | undefined): string {
    let hidden: any = elementOrHidden;

    if (hidden && typeof hidden === 'object' && !Array.isArray(hidden)) {
        hidden = resolveField(hidden, 'hidden', hidden.hidden ?? '1');
    }

    if (hidden === undefined || hidden === null || hidden === '' || hidden === '1') return '1';
    if (hidden === '0' || hidden === 0) return '0';

    if (typeof hidden === 'string') {
        // Backward-compat: allow legacy normal-mode refs like {/var/} in hidden.
        return replaceText(hidden).trim();
    }

    if (typeof hidden === 'number') return String(hidden);
    if (typeof hidden === 'boolean') return hidden ? '0' : '1';
    return String(hidden);
}

/**
 * Check if an element should be visible based on its hidden field.
 * Default visible ("1"). Hidden when resolves to "0".
 */
export function isElementVisible(element: { hidden?: any; varExpressions?: Record<string, string> }): boolean {
    return resolveHidden(element) !== '0';
}

/**
 * Check a RequirementScript against the current state
 */
export function checkScriptRequirement(reqScript: RequirementScript, actMap: SvelteMap<string, ActivatedMap> = activatedMap): boolean {
    if (!reqScript || !reqScript.script || reqScript.script.trim() === '') return true;
    return evaluateScript(reqScript.script, {
        getPointValue: (id: string) => {
            const point = pointTypeMap.get(id);
            return point ? point.startingSum : 0;
        },
        getElementState: (id: string) => getElementState(id, actMap),
        getVariableValue: (id: string) => {
            const variable = variableMap.get(id);
            if (!variable) return '';
            if (variable.varType === 'string') return variable.stringValue || '';
            if (variable.varType === 'int' || variable.varType === 'float') return variable.numValue ?? 0;
            if (variable.varType === 'boolean') return variable.boolValue ?? false;
            // Legacy fallback
            return variable.isTrue ?? false;
        }
    });
}

/**
 * Replace all runtime references in an expression string.
 * Supports {/var_id/}, ?/point_id/?, [/element_id/], and legacy {point_id}.
 */
type VariableRuntimeOverrideValue =
    | { kind: 'number'; value: number }
    | { kind: 'boolean'; value: boolean }
    | { kind: 'string'; value: string };

const variableExpressionRuntimeOverrides = new Map<string, VariableRuntimeOverrideValue>();
type ActiveVariableModificationEvent = {
    source: Choice | SelectableAddon,
    mods: VariableModification[]
};
const activeVariableModificationEvents: ActiveVariableModificationEvent[] = [];
const variableModificationBaseValues = new Map<string, VariableRuntimeOverrideValue>();

function getVariableCurrentValueAsNumber(variable: Variable): number {
    if (variable.varType === 'int' || variable.varType === 'float') return variable.numValue ?? 0;
    if (variable.varType === 'boolean') return (variable.boolValue ?? variable.isTrue ?? false) ? 1 : 0;
    if (variable.varType === 'string') return parseFloat(variable.stringValue || '0') || 0;
    return 0;
}

function getVariableRuntimeOverrideAsNumber(value: VariableRuntimeOverrideValue): number {
    if (value.kind === 'number') return value.value;
    if (value.kind === 'boolean') return value.value ? 1 : 0;
    return parseFloat(value.value || '0') || 0;
}

function getVariableRuntimeOverrideValue(variable: Variable): VariableRuntimeOverrideValue {
    if (variable.varType === 'boolean') {
        return { kind: 'boolean', value: !!(variable.boolValue ?? variable.isTrue ?? false) };
    }
    if (variable.varType === 'string') {
        return { kind: 'string', value: variable.stringValue ?? '' };
    }
    return { kind: 'number', value: variable.numValue ?? 0 };
}

function applyVariableSnapshotValue(variable: Variable, snapshot: VariableRuntimeOverrideValue): void {
    if (snapshot.kind === 'boolean') {
        variable.boolValue = snapshot.value;
        variable.isTrue = snapshot.value;
        return;
    }
    if (snapshot.kind === 'string') {
        variable.stringValue = snapshot.value;
        return;
    }
    if (variable.varType === 'int') {
        variable.numValue = Math.floor(snapshot.value);
    } else {
        variable.numValue = snapshot.value;
    }
}

function applyVariableExpressionResult(variable: Variable, result: number): void {
    if (variable.varType === 'boolean') {
        variable.boolValue = !!result;
        variable.isTrue = !!result;
    } else if (variable.varType === 'string') {
        variable.stringValue = String(result);
    } else {
        variable.numValue = variable.varType === 'int' ? Math.floor(result) : result;
    }
}

function getVariableExpressionNumber(variable: Variable, varId: string, stack: Set<string>): number {
    const runtimeOverride = variableExpressionRuntimeOverrides.get(varId);
    if (runtimeOverride) return getVariableRuntimeOverrideAsNumber(runtimeOverride);
    const currentValue = getVariableCurrentValueAsNumber(variable);
    const expr = variable.valueExpression?.trim();
    if (!expr) return currentValue;
    if (stack.has(varId)) return currentValue; // circular reference fallback
    const nextStack = new Set(stack);
    nextStack.add(varId);
    const evaluated = evaluateExpressionWithStack(expr, nextStack);
    return isNaN(evaluated) ? currentValue : evaluated;
}

export function replaceExpressionRefs(expr: string, stack: Set<string> = new Set()): string {
    // First replace {/var_id/} with variable values
    let replaced = expr.replace(/\{\/([^/]+)\/\}/g, (_, varId) => {
        const variable = variableMap.get(varId);
        if (!variable) return '0';
        return `${getVariableExpressionNumber(variable, varId, stack)}`;
    });
    // Then replace ?/point_id/? with point values
    replaced = replaced.replace(/\?\/([^/]+)\/\?/g, (_, pointId) => {
        const point = pointTypeMap.get(pointId);
        if (point) return `${point.startingSum}`;
        return '0';
    });
    // Then replace [/element_id/] with element states
    replaced = replaced.replace(/\[\/([^/]+)\/\]/g, (_, elementId) => {
        return `${getElementState(elementId)}`;
    });
    // Then replace {point_id} with point values (legacy syntax)
    replaced = replaced.replace(/\{([^{}\/]+)\}/g, (_, pointId) => {
        const point = pointTypeMap.get(pointId);
        if (point) return `${point.startingSum}`;
        return '0';
    });
    return replaced;
}

const supportedExpressionFunctions = new Set([
    'abs',
    'ceil',
    'floor',
    'int',
    'round',
    'sqrt',
    'pow',
    'min',
    'max',
    'clamp'
]);

/**
 * The expression engine expects registered functions to use an @ prefix (e.g. @max()).
 * Users author plain function calls (e.g. max()), so normalize them before evaluation.
 */
export function normalizeExpressionFunctions(expr: string): string {
    return expr.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g, (match, fnName: string, offset: number, source: string) => {
        if (!supportedExpressionFunctions.has(fnName)) return match;
        if (offset > 0 && source[offset - 1] === '@') return match;
        return `@${fnName}(`;
    });
}

function normalizeExpressionOperators(expr: string): string {
    let normalized = '';

    for (let i = 0; i < expr.length; i++) {
        const current = expr[i];

        if (current === '"' || current === "'") {
            const quote = current;
            normalized += quote;
            i++;
            while (i < expr.length) {
                normalized += expr[i];
                if (expr[i] === '\\' && i + 1 < expr.length) {
                    i++;
                    normalized += expr[i];
                    continue;
                }
                if (expr[i] === quote) break;
                i++;
            }
            continue;
        }

        if (expr.startsWith('===', i) || expr.startsWith('!==', i)) {
            normalized += expr.slice(i, i + 3);
            i += 2;
            continue;
        }

        if (expr.startsWith('==', i)) {
            normalized += '===';
            i += 1;
            continue;
        }

        if (expr.startsWith('!=', i)) {
            normalized += '!==';
            i += 1;
            continue;
        }

        if (/[A-Za-z_]/.test(current)) {
            let end = i + 1;
            while (end < expr.length && /[A-Za-z0-9_]/.test(expr[end])) {
                end++;
            }

            const word = expr.slice(i, end);
            switch (word.toUpperCase()) {
                case 'AND':
                    normalized += '&&';
                    break;
                case 'OR':
                    normalized += '||';
                    break;
                case 'NOT':
                    normalized += '!';
                    break;
                case 'TRUE':
                    normalized += 'true';
                    break;
                case 'FALSE':
                    normalized += 'false';
                    break;
                case 'NULL':
                    normalized += 'null';
                    break;
                default:
                    normalized += word;
                    break;
            }

            i = end - 1;
            continue;
        }

        normalized += current;
    }

    return normalized;
}

function coerceExpressionResultToNumber(value: unknown): number {
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : NaN;
    }
    if (typeof value === 'boolean') {
        return value ? 1 : 0;
    }

    const coerced = Number(value);
    return Number.isFinite(coerced) ? coerced : NaN;
}

function buildEvaluableExpression(expr: string, stack: Set<string>): string {
    return replaceExpressionRefs(normalizeExpressionOperators(normalizeExpressionFunctions(expr)), stack);
}

/**
 * Evaluate an expression string, normalizing logic aliases and replacing runtime refs.
 * Boolean results are coerced to 1/0 so logical expressions compose with numeric fields.
 */
export function evaluateExpression(expr: string): number {
    return evaluateExpressionWithStack(expr, new Set());
}

function evaluateExpressionWithStack(expr: string, stack: Set<string>): number {
    try {
        return coerceExpressionResultToNumber(evaluate(buildEvaluableExpression(expr, stack)));
    } catch {
        return NaN;
    }
}

function evaluateVariableExpressionBase(variable: Variable): number {
    const expr = variable.valueExpression?.trim();
    if (!expr) return NaN;
    const varId = variable.id;
    const prevOverride = variableExpressionRuntimeOverrides.get(varId);
    variableExpressionRuntimeOverrides.delete(varId);
    try {
        return evaluateExpression(expr);
    } finally {
        if (prevOverride) {
            variableExpressionRuntimeOverrides.set(varId, prevOverride);
        }
    }
}

function syncVariableExpressionRuntimeOverride(variable: Variable): void {
    if (!variable.id) return;
    if (!variable.valueExpression?.trim()) {
        variableExpressionRuntimeOverrides.delete(variable.id);
        return;
    }
    const baseResult = evaluateVariableExpressionBase(variable);
    if (isNaN(baseResult)) {
        variableExpressionRuntimeOverrides.set(variable.id, getVariableRuntimeOverrideValue(variable));
        return;
    }
    if (variable.varType === 'boolean') {
        const current = !!(variable.boolValue ?? variable.isTrue ?? false);
        if (current === !!baseResult) {
            variableExpressionRuntimeOverrides.delete(variable.id);
        } else {
            variableExpressionRuntimeOverrides.set(variable.id, { kind: 'boolean', value: current });
        }
        return;
    }
    if (variable.varType === 'string') {
        const current = variable.stringValue ?? '';
        const base = String(baseResult);
        if (current === base) {
            variableExpressionRuntimeOverrides.delete(variable.id);
        } else {
            variableExpressionRuntimeOverrides.set(variable.id, { kind: 'string', value: current });
        }
        return;
    }
    const current = variable.numValue ?? 0;
    if (current === baseResult) {
        variableExpressionRuntimeOverrides.delete(variable.id);
    } else {
        variableExpressionRuntimeOverrides.set(variable.id, { kind: 'number', value: current });
    }
}

/**
 * Resolve a value that may contain variable expressions.
 * If the value is a string containing {/var_name/} patterns, evaluate it.
 * Otherwise return the value as-is.
 */
export function resolveValue(value: any): any {
    if (typeof value === 'string' && /\{\/[^/]+\/\}/.test(value)) {
        const result = evaluateExpression(value);
        return isNaN(result) ? value : result;
    }
    return value;
}

/**
 * Resolve a field value from an entity, checking varExpressions first.
 * If the entity has varExpressions[field] set, evaluate it; otherwise return the fallback value.
 */
export function resolveField(entity: any, field: string, fallback: any = 0): any {
    if (entity.varExpressions && entity.varExpressions[field]) {
        const expr = entity.varExpressions[field];
        if (typeof expr === 'string' && typeof fallback === 'string') {
            const directVarRef = expr.trim().match(/^\{\/([^/]+)\/\}$/);
            if (directVarRef) {
                const variable = variableMap.get(directVarRef[1]);
                if (variable) {
                    // Preserve direct string variable refs for string-style fields (e.g. colors/fonts).
                    // Numeric variables should continue through numeric evaluation so select index mapping works.
                    if (variable.varType === 'string') return variable.stringValue ?? fallback;
                }
            }
        }
        const result = evaluateExpression(expr);
        if (isNaN(result)) return fallback;
        const mapped = mapSelectExpressionIndex(field, result, typeof fallback === 'string' ? fallback : undefined);
        if (typeof mapped !== 'undefined') {
            if (typeof fallback === 'boolean') return mapped !== '0';
            if (typeof fallback === 'number') return Number(mapped);
            return mapped;
        }
        if (typeof fallback === 'string') {
            // Many enum fields are stored as numeric strings (e.g. operators "1".."5").
            // Preserve string typing so downstream switch/case logic keeps matching.
            return String(result);
        }
        if (typeof fallback === 'boolean') return !!result;
        return result;
    }
    return entity[field] ?? fallback;
}

/**
 * Return a shallow clone of an entity with any varExpressions applied.
 * This preserves the original "normal mode" values while providing runtime-resolved values.
 */
export function getResolvedEntity<T>(entity: T): T {
    if (!entity || typeof entity !== 'object') return entity;
    const source = entity as any;
    if (!source.varExpressions || typeof source.varExpressions !== 'object') return entity;
    const resolved = { ...source };
    for (const field of Object.keys(source.varExpressions)) {
        resolved[field] = resolveField(source, field, source[field]);
    }
    return resolved as T;
}

/**
 * Return a styling object with expressions resolved from both:
 * 1) the styling object itself (styling.varExpressions)
 * 2) the owning entity (row/choice/design-group/app varExpressions)
 *
 * Some design editors store style expressions on the owner entity instead of styling.
 */
export function getResolvedStyling<T>(ownerEntity: any, styling: T): T {
    if (!styling || typeof styling !== 'object') return styling;
    let resolved = getResolvedEntity(styling) as any;
    if (!ownerEntity || typeof ownerEntity !== 'object') return resolved as T;
    if (!ownerEntity.varExpressions || typeof ownerEntity.varExpressions !== 'object') return resolved as T;
    // Clone so we don't mutate shared styling objects.
    resolved = { ...resolved };
    for (const field of Object.keys(ownerEntity.varExpressions)) {
        resolved[field] = resolveField(ownerEntity, field, resolved[field]);
    }
    return resolved as T;
}

const RAW_EXPRESSION_PROXY = Symbol('raw_expression_proxy');
const expressionProxyCache = new WeakMap<object, any>();
const expressionStylingProxyCache = new WeakMap<object, WeakMap<object, any>>();

function getResolvedProxyField(target: any, field: string, rawValue: any, ownerEntity?: any) {
    // Nested styling proxy: allow both styling.varExpressions and owner.varExpressions to override.
    if (ownerEntity && target && typeof target === 'object') {
        if (target.varExpressions && Object.prototype.hasOwnProperty.call(target.varExpressions, field)) {
            return resolveField(target, field, rawValue);
        }
        if (ownerEntity.varExpressions && Object.prototype.hasOwnProperty.call(ownerEntity.varExpressions, field)) {
            return resolveField(ownerEntity, field, rawValue);
        }
        return rawValue;
    }
    if (target && typeof target === 'object' && target.varExpressions && Object.prototype.hasOwnProperty.call(target.varExpressions, field)) {
        return resolveField(target, field, rawValue);
    }
    return rawValue;
}

/**
 * A lightweight proxy that resolves varExpressions on property reads while forwarding writes
 * to the original object. This avoids manually wrapping every field access with resolveField().
 */
export function getExpressionProxy<T>(entity: T, ownerEntity?: any): T {
    if (!entity || typeof entity !== 'object') return entity;
    if ((entity as any)[RAW_EXPRESSION_PROXY]) return entity;
    const target = entity as any;
    if (Array.isArray(target)) {
        const cachedArrayProxy = expressionProxyCache.get(target);
        if (cachedArrayProxy) return cachedArrayProxy as T;
        const arrayProxy = new Proxy(target, {
            get(obj, prop, receiver) {
                if (prop === RAW_EXPRESSION_PROXY) return obj;
                // Use the target as receiver to avoid interfering with Svelte's own proxy semantics.
                const rawValue = Reflect.get(obj, prop, obj);
                if (typeof prop !== 'string') return rawValue;
                if (rawValue && typeof rawValue === 'object') {
                    if (Array.isArray(rawValue)) return getExpressionProxy(rawValue);
                    return getExpressionProxy(rawValue);
                }
                return rawValue;
            },
            set(obj, prop, value) {
                const unwrapped = value && typeof value === 'object' ? (value as any)[RAW_EXPRESSION_PROXY] ?? value : value;
                return Reflect.set(obj, prop, unwrapped);
            },
            deleteProperty(obj, prop) {
                return Reflect.deleteProperty(obj, prop);
            }
        });
        expressionProxyCache.set(target, arrayProxy);
        return arrayProxy as T;
    }
    if (ownerEntity) {
        let ownerCache = expressionStylingProxyCache.get(ownerEntity);
        if (!ownerCache) {
            ownerCache = new WeakMap<object, any>();
            expressionStylingProxyCache.set(ownerEntity, ownerCache);
        }
        const cached = ownerCache.get(target);
        if (cached) return cached as T;
        const proxy = new Proxy(target, {
            get(obj, prop, receiver) {
                if (prop === RAW_EXPRESSION_PROXY) return obj;
                const rawValue = Reflect.get(obj, prop, obj);
                if (typeof prop !== 'string') return rawValue;
                if (rawValue && typeof rawValue === 'object' && prop !== 'varExpressions') {
                    if (Array.isArray(rawValue)) return getExpressionProxy(rawValue);
                    if ((rawValue as any).varExpressions) return getExpressionProxy(rawValue);
                }
                return getResolvedProxyField(obj, prop, rawValue, ownerEntity);
            },
            set(obj, prop, value) {
                const unwrapped = value && typeof value === 'object' ? (value as any)[RAW_EXPRESSION_PROXY] ?? value : value;
                return Reflect.set(obj, prop, unwrapped);
            },
            deleteProperty(obj, prop) {
                return Reflect.deleteProperty(obj, prop);
            }
        });
        ownerCache.set(target, proxy);
        return proxy as T;
    }
    const cached = expressionProxyCache.get(target);
    if (cached) return cached as T;
    const proxy = new Proxy(target, {
        get(obj, prop, receiver) {
            if (prop === RAW_EXPRESSION_PROXY) return obj;
            const rawValue = Reflect.get(obj, prop, obj);
            if (typeof prop !== 'string') return rawValue;
            if (prop === 'styling' && rawValue && typeof rawValue === 'object' && !Array.isArray(rawValue)) {
                return getExpressionProxy(rawValue, obj);
            }
            if (rawValue && typeof rawValue === 'object' && prop !== 'varExpressions') {
                if (Array.isArray(rawValue)) return getExpressionProxy(rawValue);
                if ((rawValue as any).varExpressions) return getExpressionProxy(rawValue);
            }
            return getResolvedProxyField(obj, prop, rawValue);
        },
        set(obj, prop, value) {
            const unwrapped = value && typeof value === 'object' ? (value as any)[RAW_EXPRESSION_PROXY] ?? value : value;
            return Reflect.set(obj, prop, unwrapped);
        },
        deleteProperty(obj, prop) {
            return Reflect.deleteProperty(obj, prop);
        }
    });
    expressionProxyCache.set(target, proxy);
    return proxy as T;
}

/**
 * Resolve all varExpressions on an entity, writing evaluated values back to the entity.
 * Call this before performing runtime operations on a choice/addon.
 */
export function resolveVarExpressions(entity: any): void {
    if (!entity.varExpressions) return;
    for (const [field, expr] of Object.entries(entity.varExpressions)) {
        if (typeof expr === 'string' && expr.trim()) {
            const result = evaluateExpression(expr);
            if (!isNaN(result)) {
                entity[field] = result;
            }
        }
    }
}

/**
 * Check all requirement scripts (single + array) for an entity. All must pass.
 */
export function checkAllScriptRequirements(entity: { requirementScript?: RequirementScript; requirementScripts?: RequirementScript[] }, actMap: SvelteMap<string, ActivatedMap> = activatedMap): boolean {
    entity = getExpressionProxy(entity);
    if (entity.requirementScript) {
        if (!checkScriptRequirement(entity.requirementScript, actMap)) return false;
    }
    if (entity.requirementScripts) {
        for (const rs of entity.requirementScripts) {
            if (!checkScriptRequirement(rs, actMap)) return false;
        }
    }
    return true;
}

function buildProjectedActivatedMap(localChoice: Choice | SelectableAddon, isSel: boolean, baseActMap: SvelteMap<string, ActivatedMap> = activatedMap): SvelteMap<string, ActivatedMap> {
    const projected: SvelteMap<string, ActivatedMap> = new SvelteMap(JSON.parse(JSON.stringify([...baseActMap])));
    const existing = projected.get(localChoice.id);

    if (isSel) {
        if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
            if (typeof existing !== 'undefined') {
                existing.multiple += 1;
            } else {
                projected.set(localChoice.id, { multiple: localChoice.multipleUseVariable + 1 });
            }
        } else {
            projected.set(localChoice.id, { multiple: 0 });
        }
    } else if (typeof existing !== 'undefined') {
        projected.delete(localChoice.id);
    }

    return projected;
}

function getWinningScoreSetForSelection(localChoice: Choice | SelectableAddon, isSel: boolean, baseActMap: SvelteMap<string, ActivatedMap> = activatedMap): Set<Score> {
    return getWinningScoreSet(localChoice, buildProjectedActivatedMap(localChoice, isSel, baseActMap));
}

function getScorePriorityValue(score: Score): number {
    const resolvedScore = getExpressionProxy(score) as Score;
    const rawPriority = (resolvedScore as any).priority;
    if (typeof rawPriority === 'number' && Number.isFinite(rawPriority)) return rawPriority;
    if (typeof rawPriority === 'string' && rawPriority.trim() !== '') {
        const parsed = Number(rawPriority);
        if (Number.isFinite(parsed)) return parsed;
    }
    return 0;
}

export function checkScoreRequirementsAndScripts(score: Score, actMap: SvelteMap<string, ActivatedMap> = activatedMap): boolean {
    const resolvedScore = getExpressionProxy(score) as Score;
    const requireds = Array.isArray((resolvedScore as any).requireds) ? (resolvedScore as any).requireds : [];
    return checkRequirements(requireds, actMap) && checkAllScriptRequirements(resolvedScore, actMap);
}

function getWinningScoreSet(localChoice: Choice | SelectableAddon, actMap: SvelteMap<string, ActivatedMap> = activatedMap): Set<Score> {
    const winners = new Set<Score>();
    if (!localChoice?.scores || localChoice.scores.length === 0) return winners;

    const priorityGroups = new Map<number, Score[]>();
    for (let i = 0; i < localChoice.scores.length; i++) {
        const score = localChoice.scores[i];
        const priority = getScorePriorityValue(score);
        const group = priorityGroups.get(priority);
        if (group) {
            group.push(score);
        } else {
            priorityGroups.set(priority, [score]);
        }
    }

    const orderedPriorities = Array.from(priorityGroups.keys()).sort((a, b) => b - a);
    for (let i = 0; i < orderedPriorities.length; i++) {
        const group = priorityGroups.get(orderedPriorities[i]) || [];
        if (group.length === 0) continue;

        const allPass = group.every(score => checkScoreRequirementsAndScripts(score, actMap));
        if (!allPass) continue;

        for (let j = 0; j < group.length; j++) {
            winners.add(group[j]);
        }
        break;
    }

    return winners;
}

function isWinningScore(localChoice: Choice | SelectableAddon, score: Score, actMap: SvelteMap<string, ActivatedMap> = activatedMap): boolean {
    return getWinningScoreSet(localChoice, actMap).has(score);
}

let _dynamicCheckQueued = false;

/**
 * After any selection/deselection, check all active choices with dynamic requirements.
 * If a dynamic requirement is now violated, auto-deselect that choice.
 */
export function checkDynamicRequirements() {
    // Avoid re-entrant calls (deselecting triggers more checks)
    if (_dynamicCheckQueued) return;
    _dynamicCheckQueued = true;
    queueMicrotask(() => {
        _dynamicCheckQueued = false;
        _runDynamicCheck();
    });
}

function _runDynamicCheck() {
    for (const row of getExpressionProxy(app.rows)) {
        for (const choice of row.objects) {
            if (!choice.isActive) continue;
            // Check single requirementScript
            let hasDynamic = !!(choice.requirementScript?.isDynamic && choice.requirementScript.script?.trim());
            // Check requirementScripts array
            if (!hasDynamic && choice.requirementScripts) {
                hasDynamic = choice.requirementScripts.some(rs => !!(rs.isDynamic && rs.script?.trim()));
            }
            if (!hasDynamic) continue;
            const passed = checkAllScriptRequirements(choice);
            if (!passed) {
                // Auto-deselect: use activateObject to properly toggle off
                activateObject(choice, row, false, { linkedObjects: [] });
            }
        }
    }
}

/**
 * Apply a variable modification to a variable
 */
export function applyVariableModification(variable: Variable, mod: VariableModification): void {
    // For expression-backed variables, arithmetic/set/random modifications should apply to the
    // *current evaluated expression result* (using current modified dependency values), not the
    // last stored stale value.
    if (variable.valueExpression?.trim() && !variableExpressionRuntimeOverrides.has(variable.id)) {
        const currentExprValue = evaluateVariableExpressionBase(variable);
        if (!isNaN(currentExprValue)) {
            applyVariableExpressionResult(variable, currentExprValue);
        }
    }
    const resolvedValue = resolveValue(mod.value);
    const getBoolAsNumber = () => (variable.boolValue ?? variable.isTrue ?? false) ? 1 : 0;
    const setBoolValue = (value: boolean) => {
        variable.boolValue = value;
        variable.isTrue = value; // keep legacy field in sync
    };
    const setBoolFromNumeric = (num: number) => {
        setBoolValue(!isNaN(num) && num !== 0);
    };
    const setBoolFromAny = (value: any) => {
        if (typeof value === 'string') {
            const normalized = value.trim().toLowerCase();
            if (normalized === 'true') return setBoolValue(true);
            if (normalized === 'false' || normalized === '') return setBoolValue(false);
            return setBoolFromNumeric(Number(normalized));
        }
        if (typeof value === 'boolean') return setBoolValue(value);
        return setBoolFromNumeric(Number(value ?? 0));
    };
    switch (mod.operation) {
        case 'add':
            if (variable.varType === 'int' || variable.varType === 'float') {
                variable.numValue = (variable.numValue ?? 0) + Number(resolvedValue ?? 0);
                if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
            } else if (variable.varType === 'boolean') {
                setBoolFromNumeric(getBoolAsNumber() + Number(resolvedValue ?? 0));
            }
            break;
        case 'subtract':
            if (variable.varType === 'int' || variable.varType === 'float') {
                variable.numValue = (variable.numValue ?? 0) - Number(resolvedValue ?? 0);
                if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
            } else if (variable.varType === 'boolean') {
                setBoolFromNumeric(getBoolAsNumber() - Number(resolvedValue ?? 0));
            }
            break;
        case 'multiply':
            if (variable.varType === 'int' || variable.varType === 'float') {
                variable.numValue = (variable.numValue ?? 0) * Number(resolvedValue ?? 1);
                if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
            } else if (variable.varType === 'boolean') {
                setBoolFromNumeric(getBoolAsNumber() * Number(resolvedValue ?? 1));
            }
            break;
        case 'divide':
            if (variable.varType === 'int' || variable.varType === 'float') {
                const divisor = Number(resolvedValue ?? 1);
                if (divisor !== 0) {
                    variable.numValue = (variable.numValue ?? 0) / divisor;
                    if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
                }
            } else if (variable.varType === 'boolean') {
                const divisor = Number(resolvedValue ?? 1);
                if (divisor !== 0) {
                    setBoolFromNumeric(getBoolAsNumber() / divisor);
                }
            }
            break;
        case 'set':
            if (variable.varType === 'string') {
                variable.stringValue = String(resolvedValue ?? '');
            } else if (variable.varType === 'boolean') {
                setBoolFromAny(resolvedValue);
            } else {
                variable.numValue = Number(resolvedValue ?? 0);
                if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
            }
            break;
        case 'random':
            if (variable.varType === 'int' || variable.varType === 'float') {
                const min = mod.randomMin ?? 0;
                const max = mod.randomMax ?? 100;
                const rand = Math.random() * (max - min) + min;
                variable.numValue = variable.varType === 'int' ? Math.floor(rand) : rand;
            } else if (variable.varType === 'boolean') {
                const min = Math.ceil(mod.randomMin ?? 0);
                const max = Math.floor(mod.randomMax ?? 1);
                const low = Math.min(min, max);
                const high = Math.max(min, max);
                const randInt = Math.floor(Math.random() * (high - low + 1)) + low;
                setBoolFromNumeric(randInt);
            }
            break;
    }
    // If this variable's base value is expression-driven, keep a runtime override so
    // variable modifications stack on top instead of being hidden by re-evaluation.
    syncVariableExpressionRuntimeOverride(variable);
}

function setTempScoreDelta(tmpScores: TempScore | undefined, pointId: string, delta: number) {
    if (!tmpScores || delta === 0) return;
    const current = tmpScores.get(pointId) ?? 0;
    tmpScores.set(pointId, current + delta);
}

function resolveBatchField<T>(mod: BatchVariableModification, field: string, fallback: T): T {
    return resolveField(mod as any, field, fallback) as T;
}

function getBatchRandomNumericValue(minValue: number, maxValue: number, allowFloat: boolean) {
    const min = Number.isFinite(minValue) ? minValue : 0;
    const max = Number.isFinite(maxValue) ? maxValue : min;
    const low = Math.min(min, max);
    const high = Math.max(min, max);
    if (allowFloat) {
        return Math.random() * (high - low) + low;
    }
    const lowInt = Math.ceil(low);
    const highInt = Math.floor(high);
    if (highInt < lowInt) return lowInt;
    return Math.floor(Math.random() * (highInt - lowInt + 1)) + lowInt;
}

function resolveBatchModificationValue(
    mod: BatchVariableModification,
    variable?: Variable,
    point?: PointType
): number | string {
    if (resolveBatchField(mod, 'randomIsOn', mod.randomIsOn ?? false)) {
        if (variable?.varType === 'string') {
            const values = (mod.randomValues ?? []).filter((value) => value !== '');
            if (values.length === 0) return String(mod.value ?? '');
            const index = Math.floor(Math.random() * values.length);
            return values[index];
        }
        const minValue = Number(resolveBatchField(mod, 'randomMin', mod.randomMin ?? 0));
        const maxValue = Number(resolveBatchField(mod, 'randomMax', mod.randomMax ?? minValue));
        const allowFloat = point?.allowFloat || variable?.varType === 'float';
        return getBatchRandomNumericValue(minValue, maxValue, !!allowFloat);
    }
    const fallbackValue = typeof mod.value !== 'undefined' ? mod.value : variable?.varType === 'string' ? '' : 0;
    return resolveBatchField(mod, 'value', fallbackValue);
}

function applyPointTypeBatchModification(point: PointType, mod: BatchVariableModification, tmpScores?: TempScore): boolean {
    const oldValue = point.startingSum ?? 0;
    const resolvedValue = Number(resolveBatchModificationValue(mod, undefined, point) ?? 0);
    if (!Number.isFinite(resolvedValue)) return false;

    let nextValue = oldValue;
    switch (mod.operation) {
        case 'add':
            nextValue = oldValue + resolvedValue;
            break;
        case 'subtract':
            nextValue = oldValue - resolvedValue;
            break;
        case 'multiply':
            nextValue = oldValue * resolvedValue;
            break;
        case 'divide':
            if (resolvedValue === 0) return false;
            nextValue = oldValue / resolvedValue;
            break;
        case 'set':
            nextValue = resolvedValue;
            break;
    }

    if (!point.allowFloat) {
        nextValue = Math.floor(nextValue);
    }
    if (point.belowZeroNotAllowed && nextValue < 0) {
        return false;
    }

    point.startingSum = nextValue;
    setTempScoreDelta(tmpScores, point.id, nextValue - oldValue);
    return true;
}

function applySingleBatchModification(mod: BatchVariableModification, tmpScores?: TempScore): boolean {
    if (!mod.targetId) return false;

    if (mod.targetType === 'point') {
        const point = pointTypeMap.get(mod.targetId);
        if (!point) return false;
        return applyPointTypeBatchModification(point, mod, tmpScores);
    }

    const variable = variableMap.get(mod.targetId);
    if (!variable) return false;

    const resolvedValue = resolveBatchModificationValue(mod, variable);
    const operation: VariableModification['operation'] = variable.varType === 'string' ? 'set' : mod.operation;
    applyVariableModification(variable, {
        variableId: variable.id,
        operation,
        value: resolvedValue
    });
    return true;
}

function getBatchGroupsInApplyOrder(
    batchIds: string[] | undefined,
    randomIsOn?: boolean,
    randomCount?: number
): BatchVariableModificationGroup[] {
    if (!batchIds || batchIds.length === 0 || !app.batchVariableModifications || app.batchVariableModifications.length === 0) {
        return [];
    }

    if (!randomIsOn) {
        const groups: BatchVariableModificationGroup[] = [];
        for (let i = 0; i < batchIds.length; i++) {
            const group = app.batchVariableModifications.find((item) => item.id === batchIds[i]);
            if (group) groups.push(group);
        }
        return groups;
    }

    const pickCount = Math.max(0, Math.min(batchIds.length, Math.floor(randomCount ?? 0)));
    if (pickCount === 0) return [];

    const chosenIndexes = new Set<number>();
    while (chosenIndexes.size < pickCount) {
        chosenIndexes.add(Math.floor(Math.random() * batchIds.length));
    }

    const groups: BatchVariableModificationGroup[] = [];
    for (let i = 0; i < batchIds.length; i++) {
        if (!chosenIndexes.has(i)) continue;
        const group = app.batchVariableModifications.find((item) => item.id === batchIds[i]);
        if (group) groups.push(group);
    }
    return groups;
}

export function applyBatchModificationList(
    batchIds: string[] | undefined,
    randomIsOn?: boolean,
    randomCount?: number,
    tmpScores?: TempScore
): number {
    const groups = getBatchGroupsInApplyOrder(batchIds, randomIsOn, randomCount);
    let appliedGroups = 0;

    for (let i = 0; i < groups.length; i++) {
        const group = groups[i];
        let groupApplied = false;

        for (let j = 0; j < group.modifications.length; j++) {
            if (applySingleBatchModification(group.modifications[j], tmpScores)) {
                groupApplied = true;
            }
        }

        if (groupApplied) {
            appliedGroups++;
        }
    }

    return appliedGroups;
}

/**
 * Resolve variable value expressions. Iterates all variables and evaluates
 * valueExpression into the appropriate typed field.
 * Includes circular reference protection via resolution depth tracking.
 */
let _resolveDepth = 0;
export function resolveVariableExpressions(): void {
    resolveVariableExpressionsInternal(false);
}

function applyRandomVariableInit(): void {
    for (const [, variable] of variableMap) {
        // Expression-backed variables compute from their expression value, so random init does not apply.
        if (variable.valueExpression && variable.valueExpression.trim() !== '') continue;
        if (!variable.isRandomInit) continue;
        if (variable.varType === 'int' || variable.varType === 'float') {
            const resolvedVariable = getExpressionProxy(variable) as Variable;
            let min = Number((resolvedVariable as any).randomMinValue ?? 0);
            let max = Number((resolvedVariable as any).randomMaxValue ?? 100);
            if (!Number.isFinite(min)) min = 0;
            if (!Number.isFinite(max)) max = 100;
            if (max < min) [min, max] = [max, min];
            const rand = Math.random() * (max - min) + min;
            variable.numValue = variable.varType === 'int' ? Math.floor(rand) : rand;
        } else if (variable.varType === 'boolean') {
            variable.boolValue = Math.random() < 0.5;
            variable.isTrue = variable.boolValue;
        } else if (variable.varType === 'string') {
            const values = (variable.randomStringValues ?? [])
                .map((value) => value.trim())
                .filter((value) => value !== '');
            if (values.length > 0) {
                const index = Math.floor(Math.random() * values.length);
                variable.stringValue = values[index];
            } else if (typeof variable.stringValue === 'undefined') {
                variable.stringValue = '';
            }
        }
    }
}

function getConfiguredPointInitialValue(point: PointType): number {
    const resolvedPoint = getExpressionProxy(point) as PointType;

    if (resolvedPoint.isRandomInit) {
        let min = Number(resolvedPoint.randomMinValue ?? 0);
        let max = Number(resolvedPoint.randomMaxValue ?? 100);
        if (!Number.isFinite(min)) min = 0;
        if (!Number.isFinite(max)) max = 100;
        min = Math.trunc(min);
        max = Math.trunc(max);
        if (max < min) [min, max] = [max, min];
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    let initValue = Number(resolvedPoint.initValue ?? point.initValue ?? point.startingSum ?? 0);
    if (!Number.isFinite(initValue)) initValue = 0;
    return resolvedPoint.allowFloat ? initValue : Math.trunc(initValue);
}

function applyInitialPointValues(forceAll: boolean = false): void {
    for (let i = 0; i < app.pointTypes.length; i++) {
        const point = app.pointTypes[i];
        if (forceAll || point.isRandomInit || typeof point.startingSum === 'undefined') {
            point.startingSum = getConfiguredPointInitialValue(point);
        }
    }
}

function resolveVariableExpressionsInternal(preserveRuntimeOverrides: boolean): void {
    if (_resolveDepth > 10) return; // circular reference protection
    if (!preserveRuntimeOverrides) {
        variableExpressionRuntimeOverrides.clear();
    }
    _resolveDepth++;
    try {
        for (const variable of app.variables) {
            if (!variable.valueExpression?.trim()) continue;
            if (preserveRuntimeOverrides && variableExpressionRuntimeOverrides.has(variable.id)) continue;
            const result = evaluateExpression(variable.valueExpression);
            if (!isNaN(result)) {
                if (variable.varType === 'boolean') {
                    variable.boolValue = !!result;
                    variable.isTrue = !!result;
                } else if (variable.varType === 'string') {
                    variable.stringValue = String(result);
                } else {
                    variable.numValue = variable.varType === 'int' ? Math.floor(result) : result;
                }
            }
        }
    } finally {
        _resolveDepth--;
    }
}

function recalculateVariableModificationsState(): void {
    const affectedVariableIds = new Set<string>();
    for (const event of activeVariableModificationEvents) {
        for (const mod of event.mods) {
            if (mod.variableId) affectedVariableIds.add(mod.variableId);
        }
    }
    // Restore direct-modified variables back to their original baseline before replay.
    // Expression-backed variables are restored by expression resolution, not snapshots.
    for (const [varId, snapshot] of Array.from(variableModificationBaseValues.entries())) {
        const variable = variableMap.get(varId);
        if (!variable) {
            variableModificationBaseValues.delete(varId);
            continue;
        }
        // Always restore normal-value variables to their captured baseline before replay.
        // This also fixes the "last deselect" case (no active modifiers left).
        if (!variable.valueExpression?.trim()) {
            applyVariableSnapshotValue(variable, snapshot);
        }
        if (!affectedVariableIds.has(varId)) {
            variableModificationBaseValues.delete(varId);
        }
    }
    // Recompute expression variables from their base expressions, clearing prior runtime overrides.
    resolveVariableExpressionsInternal(false);
    const processedExpressionVariableMods: Array<{ variableId: string; mod: VariableModification }> = [];
    const refreshExpressionVariablesPreservingProcessedExprMods = () => {
        // Recompute all expression variables from current dependency values...
        resolveVariableExpressionsInternal(false);
        // ...then re-apply previously processed direct mods on expression-backed variables.
        for (const item of processedExpressionVariableMods) {
            const variable = variableMap.get(item.variableId);
            if (typeof variable !== 'undefined') {
                applyVariableModification(variable, item.mod);
            }
        }
    };
    // Replay all currently active variable-modification events in application order.
    for (const event of activeVariableModificationEvents) {
        for (const mod of event.mods) {
            const variable = variableMap.get(mod.variableId);
            if (typeof variable !== 'undefined') {
                const isExpressionBacked = !!variable.valueExpression?.trim();
                applyVariableModification(variable, mod);
                if (isExpressionBacked) {
                    processedExpressionVariableMods.push({ variableId: mod.variableId, mod });
                } else if (processedExpressionVariableMods.length > 0) {
                    // A non-expression variable changed; rebase any earlier expression-variable
                    // modifications against the new dependency state.
                    refreshExpressionVariablesPreservingProcessedExprMods();
                }
            }
        }
    }
    // Update dependent expression variables while preserving direct overrides from replay.
    resolveVariableExpressionsInternal(true);
}

/**
 * Reverse a variable modification (for deselection)
 */
export function reverseVariableModification(variable: Variable, mod: VariableModification): void {
    switch (mod.operation) {
        case 'add':
            applyVariableModification(variable, { ...mod, operation: 'subtract' });
            break;
        case 'subtract':
            applyVariableModification(variable, { ...mod, operation: 'add' });
            break;
        case 'multiply':
            applyVariableModification(variable, { ...mod, operation: 'divide' });
            break;
        case 'divide':
            applyVariableModification(variable, { ...mod, operation: 'multiply' });
            break;
        // 'set' and 'random' cannot be reversed without storing prior state
        default:
            break;
    }
}

function processVariableModifications(choice: Choice | SelectableAddon, isDeselect: boolean): void {
    if (!choice.variableModifications || choice.variableModifications.length === 0) return;
    if (isDeselect) {
        for (let i = activeVariableModificationEvents.length - 1; i >= 0; i--) {
            if (activeVariableModificationEvents[i].source === choice) {
                activeVariableModificationEvents.splice(i, 1);
                break;
            }
        }
    } else {
        for (const mod of choice.variableModifications) {
            const variable = variableMap.get(mod.variableId);
            if (typeof variable !== 'undefined' && !variableModificationBaseValues.has(variable.id)) {
                variableModificationBaseValues.set(variable.id, getVariableRuntimeOverrideValue(variable));
            }
        }
        activeVariableModificationEvents.push({
            source: choice,
            // Snapshot current modification settings so later editor changes don't rewrite history.
            mods: choice.variableModifications.map((mod) => ({ ...mod }))
        });
    }
    recalculateVariableModificationsState();
}
export function getStyling(prop: string, row?: Row, choice?: Choice) {
    const hasResolvedProp = (entity: any) => !!resolveField(entity, prop, entity[prop]);
    const resolvedStyling = <T>(ownerEntity: any, styling: T): T => getResolvedStyling(ownerEntity, styling);
    if (typeof choice !== 'undefined') {
        if (typeof choice.styling !== 'undefined' && choice.isPrivateStyling && hasResolvedProp(choice)) return resolvedStyling(choice, choice.styling);
        if (typeof app.objectDesignGroups !== 'undefined') {
            if (choice.objectDesignGroups) {
                for (let i = 0; i < choice.objectDesignGroups.length; i++) {
                    const objectDesignGroup = objectDesignMap.get(choice.objectDesignGroups[i]);
                    if (typeof objectDesignGroup !== 'undefined') {
                        if (hasResolvedProp(objectDesignGroup)) {
                            const id = objectDesignGroup.activatedId;
                            const globalReq = globalReqMap.get(id);
                            if (id === '' || checkActivated(objectDesignGroup.activatedId)) {
                                return resolvedStyling(objectDesignGroup, objectDesignGroup.styling);
                            } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                                if (checkRequirements(globalReq.requireds)) return resolvedStyling(objectDesignGroup, objectDesignGroup.styling);
                            }
                        }
                    }
                }
            }
            if (choice.groups) {
                for (let i = 0; i < choice.groups.length; i++) {
                    const group = groupMap.get(choice.groups[i]);
                    if (typeof group !== 'undefined') {
                        if (typeof group.designGroups !== 'undefined') {
                            for (let j = 0; j < group.designGroups.length; j++) {
                                const objectDesignGroup = objectDesignMap.get(group.designGroups[j]);
                                if (typeof objectDesignGroup !== 'undefined') {
                                    if (hasResolvedProp(objectDesignGroup)) {
                                        const id = objectDesignGroup.activatedId;
                                        const globalReq = globalReqMap.get(id);
                                        if (id === '' || checkActivated(objectDesignGroup.activatedId)) {
                                            return resolvedStyling(objectDesignGroup, objectDesignGroup.styling);
                                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                                            if (checkRequirements(globalReq.requireds)) return resolvedStyling(objectDesignGroup, objectDesignGroup.styling);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    if (typeof row !== 'undefined') {
        if (typeof row.styling !== 'undefined' && row.isPrivateStyling && hasResolvedProp(row)) return resolvedStyling(row, row.styling);
        if (typeof app.rowDesignGroups !== 'undefined') {
            if (row.rowDesignGroups) {
                for (let i = 0; i < row.rowDesignGroups.length; i++) {
                    const rowDesignGroup = rowDesignMap.get(row.rowDesignGroups[i]);
                    if (typeof rowDesignGroup !== 'undefined') {
                        if (hasResolvedProp(rowDesignGroup)) {
                            const id = rowDesignGroup.activatedId;
                            const globalReq = globalReqMap.get(id);
                            if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                                return resolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                            } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                                if (checkRequirements(globalReq.requireds)) return resolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                            }
                        }
                    }
                }
            }
            if (row.groups) {
                for (let i = 0; i < row.groups.length; i++) {
                    const group = groupMap.get(row.groups[i]);
                    if (typeof group !== 'undefined') {
                        if (typeof group.designGroups !== 'undefined') {
                            for (let j = 0; j < group.designGroups.length; j++) {
                                const rowDesignGroup = rowDesignMap.get(group.designGroups[j]);
                                if (typeof rowDesignGroup !== 'undefined') {
                                    if (hasResolvedProp(rowDesignGroup)) {
                                        const id = rowDesignGroup.activatedId;
                                        const globalReq = globalReqMap.get(id);
                                        if (id === '' || checkActivated(rowDesignGroup.activatedId)) {
                                            return resolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                                        } else if (typeof app.globalRequirements !== 'undefined' && typeof globalReq !== 'undefined') {
                                            if (checkRequirements(globalReq.requireds)) return resolvedStyling(rowDesignGroup, rowDesignGroup.styling);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    return resolvedStyling(app, app.styling);
}
export function checkDupId(id: string, dataMap: Map<string, PointType | Row | ChoiceMap | Group | Variable | Word | RowDesignGroup | ObjectDesignGroup | GlobalRequirement> | Set<string>) {
    if (dataMap.has(id)) {
        const tempId = `${id}_dup`;
        return checkDupId(tempId, dataMap);
    }
    return id;
}
export function checkPointEnable(point: PointType) {
    point = getExpressionProxy(point);
    const hasVisibilityExpression = !!(point as PointType & { varExpressions?: Record<string, string> }).varExpressions?.isNotShownPointBar?.trim?.();
    if (hasVisibilityExpression) {
        return !point.isNotShownPointBar;
    }
    if (point.isNotShownPointBar) {
        if (typeof point.activatedId !== 'undefined' && point.activatedId !== '') {
            const globalReq = globalReqMap.get(point.activatedId);
            const variable = variableMap.get(point.activatedId);
            if (typeof globalReq !== 'undefined') {
                return checkRequirements(globalReq.requireds);
            }
            if (typeof variable !== 'undefined') {
                return variable.isTrue;
            }
            return checkActivated(point.activatedId)
        }
        return false;
    }
    return true;
}
export function checkActivated(str: string, actMap: SvelteMap<string, ActivatedMap> = activatedMap) {
    const [key, val = '0'] = str.split('/ON#');
    const num = parseInt(val);
    if (num > 0) {
        const actNum = actMap.get(key)?.multiple || 0;
        return actNum >= num;
    }
    return actMap.has(key);
}
function getPriority(operator: string, priority: number = 1) {
    switch (operator) {
        case '5':
        case '4':
        case '3':
            return priority * 10 + 1;
        case '2':
        case '1':
        default:
            return priority * 10 + 2;
    }
}
function evaluateNode(node: number | string | ExprNode): number {
    if (typeof node === 'number') return node;
    if (typeof node === 'string') return Number(node);
    const left = evaluateNode(node.left);
    const right = evaluateNode(node.right);
    switch (node.operator) {
        case '1': return left + right;
        case '2': return left - right;
        case '3': return left * right;
        case '4': return right !== 0 ? left / right : left;
        case '5': return right !== 0 ? left % right : left;
        default: return left;
    }
}
export function checkReq(req: Requireds, aMap: SvelteMap<string, ActivatedMap> = activatedMap) {
    req = getExpressionProxy(req);
    if (req.required) {
        switch (req.type) {
            case 'id':
                return checkActivated(req.reqId, aMap);
            case 'points':
                const pointData = pointTypeMap.get(req.reqId);
                if (typeof pointData !== 'undefined') {
                    if (typeof req.operator === 'undefined') {
                        return pointData.startingSum > req.reqPoints;
                    } else {
                        switch (req.operator) {
                            case '1':
                                return pointData.startingSum > req.reqPoints;
                            case '2':
                                return pointData.startingSum >= req.reqPoints;
                            case '3':
                                return pointData.startingSum == req.reqPoints;
                            case '4':
                                return pointData.startingSum <= req.reqPoints;
                            case '5':
                                return pointData.startingSum < req.reqPoints;
                        }
                    }
                }
                return false;
            case 'or':
                let orNum = typeof req.orNum === 'undefined' ? 1 : req.orNum;
                let orCount = 0;
                if (req.orRequireds) {
                    for (let i = 0; i < req.orRequireds.length; i++) {
                        const orReq = req.orRequireds[i];
                        if (checkReq(orReq, aMap)) orCount++;
                    }
                }
                return orCount >= orNum;
            case 'pointCompare':
                const point1 = pointTypeMap.get(req.reqId);
                const point2 = pointTypeMap.get(req.reqId1);
                if (typeof point1 !== 'undefined' && typeof point2 !== 'undefined') {
                    let current: number | ExprNode = point2.startingSum;
                    if (req.more) {
                        for (let i = 0; i < req.more.length; i++) {
                            let temp = 0;
                            const item = req.more[i];
                            const operator = item.operator || '1';
                            const priority = getPriority(operator, item.priority);
                            if (item.id) {
                                const moreData = pointTypeMap.get(item.id);
                                if (typeof moreData !== 'undefined') {
                                    temp = moreData.startingSum;
                                }
                            } else if (typeof item.points !== 'undefined') {
                                temp = item.points;
                            }
                            const node: ExprNode = { left: current, operator, right: temp, priority };
                            if (typeof current !== 'number' && priority < current.priority) {
                                current = { left: current.left, operator: current.operator, right: { left: current.right, operator, right: temp, priority }, priority: current.priority };
                            } else {
                                current = node;
                            }
                        }
                    }
                    const result = evaluateNode(current);
                    switch (req.operator) {
                        case '1':
                            return point1.startingSum > result;
                        case '2':
                            return point1.startingSum >= result;
                        case '3':
                            return point1.startingSum == result;
                        case '4':
                            return point1.startingSum <= result;
                        case '5':
                            return point1.startingSum < result;
                        default:
                            return false;
                    }
                }
                return false;
            case 'selFromGroups':
                if (req.selGroups) {
                    let count = 0;
                    let selFromOperators = typeof req.selFromOperators === 'undefined' ? '1' : req.selFromOperators;
                    let selNum = typeof req.selNum === 'undefined' ? 1 : req.selNum;
                    for (let i = 0; i < req.selGroups.length; i++) {
                        const data = groupMap.get(req.selGroups[i]);
                        if (typeof data !== 'undefined') {
                            const groupElements = data.elements;
                            for (let j = 0; j < groupElements.length; j++) {
                                if (aMap.has(groupElements[j])) count++;
                            }
                        }
                    }
                    switch (selFromOperators) {
                        case '1':
                            return !(selNum > count || (selNum === 0 && count > 0));
                        case '2':
                            return selNum === count;
                        case '3':
                            return !(selNum < count || (selNum === 0 && count > 0));
                        default:
                            return false;
                    }
                }
            case 'selFromRows':
                if (req.selRows) {
                    let count = 0;
                    let selFromOperators = typeof req.selFromOperators === 'undefined' ? '1' : req.selFromOperators;
                    let selNum = typeof req.selNum === 'undefined' ? 1 : req.selNum;
                    for (let i = 0; i < req.selRows.length; i++) {
                        const data = rowMap.get(req.selRows[i]);
                        if (typeof data !== 'undefined') {
                            count += countActiveChoicesInRow(data, aMap);
                        }
                    }
                    switch (selFromOperators) {
                        case '1':
                            return !(selNum > count || (selNum === 0 && count > 0));
                        case '2':
                            return selNum === count;
                        case '3':
                            return !(selNum < count || (selNum === 0 && count > 0));
                        default:
                            return false;
                    }
                }
            case 'selFromWhole':
                let count = 0;
                let selFromOperators = typeof req.selFromOperators === 'undefined' ? '1' : req.selFromOperators;
                let selNum = typeof req.selNum === 'undefined' ? 1 : req.selNum;
                for (let i = 0; i < app.rows.length; i++) {
                    count += countActiveChoicesInRow(app.rows[i], aMap);
                }
                switch (selFromOperators) {
                    case '1':
                        return !(selNum > count || (selNum === 0 && count > 0));
                    case '2':
                        return selNum === count;
                    case '3':
                        return !(selNum < count || (selNum === 0 && count > 0));
                    default:
                        return false;
                }
            case 'gid':
                const globalReq = globalReqMap.get(req.reqId);
                if (typeof globalReq !== 'undefined' && typeof app.globalRequirements !== 'undefined') {
                    return checkRequirements(globalReq.requireds, aMap);
                }
                return false;
            case 'word':
                const word = wordMap.get(req.reqId);
                if (typeof word !== 'undefined') {
                    let orCount = 0;
                    for (let i = 0; i < req.orRequired.length; i++) {
                        let orReq = req.orRequired[i].req;
                        if (typeof orReq !== 'undefined' && word.replaceText === orReq) orCount++;
                    }
                    return orCount >= 1;
                }
                return false;
        }
    } else {
        switch (req.type) {
            case 'id':
                return !checkActivated(req.reqId, aMap);
            case 'or':
                let orNum = typeof req.orNum === 'undefined' ? 1 : req.orNum;
                let orCount = 0;
                if (req.orRequireds) {
                    for (let i = 0; i < req.orRequireds.length; i++) {
                        let orReq = req.orRequireds[i];
                        if (checkReq(orReq, aMap)) orCount++;
                    }
                    return orCount < req.orRequireds.length - orNum + 1;
                }
            case 'gid':
                const globalReq = globalReqMap.get(req.reqId);
                if (typeof globalReq !== 'undefined' && typeof app.globalRequirements !== 'undefined') {
                    return !checkRequirements(globalReq.requireds, aMap);
                }
                return false;
        }
    }
    return false;
}
export function checkRequirements(requireds: Requireds[], actMap: SvelteMap<string, ActivatedMap> = activatedMap): boolean {
    let result = true;
    if (typeof requireds !== 'undefined') {        
        for (let i = 0; i < requireds.length; i++) {
            const req = requireds[i];
            let subResult = true;
            if (typeof req.requireds !== 'undefined') {
                for (let j = 0; j < req.requireds.length; j++) {
                    subResult = subResult && checkReq(req.requireds[j], actMap);
                }
            }
            if (subResult) result = result && checkReq(requireds[i], actMap);
        }
    }
    return result;
}
export function wrapYoutubePlayer(player: YT.Player): MusicPlayer {
    return {
        type: 'youtube',
        load(id, options) {
            if (options?.loop) {
                player.loadPlaylist(id);
                player.setLoop(true);
            } else {
                player.loadVideoById(id);
                player.setLoop(false);
            }
        },
        play: () => player.playVideo(),
        pause: () => player.pauseVideo(),
        stop: () => player.stopVideo(),
        mute: () => player.mute(),
        unMute: () => player.unMute(),
        setVolume: (v) => player.setVolume(v),
        isPlaying: () => player.getPlayerState() === 1,
        isStopped: () => player.getPlayerState() === 2,
        isMuted: () => player.isMuted(),
        seekTo: (sec: number) => {
            player.seekTo(sec, true);
            return true;
        },
        getCurrentTime: () => player.getCurrentTime(),
        getDuration: () => player.getDuration(),
        getTitle: () => player.playerInfo?.videoData?.title ?? '',
        getId: () => player.playerInfo?.videoData?.video_id ?? ''
    }
}
export function wrapAudioPlayer(audio: HTMLAudioElement): MusicPlayer {
    let muted = false;
    let lastVolume = 1;
    let canSeek = false;
    let stopped = true;
    audio.addEventListener('loadedmetadata', () => {
        canSeek = Number.isFinite(audio.duration) && audio.seekable && audio.seekable.length > 0;
        if (canSeek) bgmVariables.curBgmLength = audio.duration;
    });
    audio.addEventListener('play', () => {
        stopped = false;
    });
    audio.addEventListener('ended', () => {
        stopped = true;
    });
    return {
        type: 'audio',
        load(url, options) {
            audio.src = url;
            audio.loop = !!options?.loop;
            audio.load();
            stopped = true;
            canSeek = false;
        },
        play: () => audio.play().catch((e) => {
            stopped = true;
            console.warn(e);
            throw e;
        }),
        pause: () => audio.pause(),
        stop: () => {
            audio.pause();
            if (canSeek) audio.currentTime = 0;
            stopped = true;
        },
        mute: () => {
            muted = true;
            audio.muted = true;
        },
        unMute: () => {
            muted = false;
            audio.muted = false;
        },
        setVolume: (v) => {
            lastVolume = v / 100;
            if (!muted) {
                audio.volume = lastVolume;
            }
        },
        isPlaying: () => !audio.paused && !stopped,
        isStopped: () => stopped,
        isMuted: () => muted,
        seekTo: (sec: number) => {
            if (!canSeek) return false;
            try {
                audio.currentTime = sec;
                return true;
            } catch {
                return false;
            }
        },
        getCurrentTime: () => canSeek ? audio.currentTime : 0,
        getDuration: () => canSeek ? audio.duration : 0,
        getTitle: () => audio.src.split('/').pop() ?? '',
        getId: () => audio.src
    }
}
export function playSoundEffect(sfxId: string) {
    const settings = app.musicSettings;
    if (!settings) return;
    const sfx = settings.soundEffects.find(s => s.id === sfxId);
    if (!sfx || !sfx.data) return;
    const audio = new Audio(sfx.data);
    audio.volume = Math.max(0, Math.min(1, (sfx.volume ?? 100) / 100));
    audio.playbackRate = sfx.pitch ?? 1.0;
    audio.play().catch(e => console.warn('SFX playback failed:', e));
}
function createAudioPlayer(useCors: boolean): MusicPlayer {
    const audio = new Audio();
    audio.controls = false;
    audio.preload = 'metadata';
    if (useCors) {
        audio.crossOrigin = 'anonymous';
    }
    return wrapAudioPlayer(audio);
}
function retryAudioPlayer(bgmId: string, loop: boolean) {
    const newPlayer = createAudioPlayer(false);
    
    newPlayer.load(bgmId, { loop });
    newPlayer.play();
    musicPlayer.set(newPlayer);
    bgmVariables.noCors = true;
    return newPlayer;
}
function bgmFadeIn(localChoice: Choice | SelectableAddon, bgmId: string, isFirst: boolean, player: MusicPlayer) {
    function bgmPlay() {
        const result = player.play();
        bgmVariables.noCors = false;
        Promise.resolve(result).catch(() => {
            player = retryAudioPlayer(bgmId, !localChoice.bgmNoLoop);
        });
    }
    function playProc () {
        let vol = 0;
        let bgmTime = 0;
        let checkTime = 0;
        if (isFirst) {
            player.load(bgmId, { loop: !localChoice.bgmNoLoop });
        }
        if (localChoice.bgmFadeIn && typeof localChoice.bgmFadeInSec !== 'undefined' && localChoice.bgmFadeInSec > 0) {
            const stepSec = localChoice.bgmFadeInSec / 20;
            bgmVariables.lastFadeTime = localChoice.bgmFadeInSec;
            player.setVolume(0);
            bgmPlay();
            
            if (bgmVariables.bgmFadeInterval !== 0) {
                window.clearInterval(bgmVariables.bgmFadeInterval);
                bgmVariables.bgmFadeInterval = 0;
            }
            
            if (bgmVariables.bgmPlayInterval !== 0) {
                window.clearInterval(bgmVariables.bgmPlayInterval);
                bgmVariables.bgmPlayInterval = 0;
            }
            
            if (bgmVariables.isFadingOut) {
                bgmVariables.isFadingOut = false;
            }
            bgmVariables.bgmFadeInterval = window.setInterval(() => {
                if (player.isPlaying()) {
                    if (vol < app.curVolume) {
                        vol += 5;
                        player.setVolume(vol);
                        bgmVariables.lastFadeTime = bgmVariables.lastFadeTime - stepSec;
                    } else {
                        player.setVolume(app.curVolume);
                        window.clearInterval(bgmVariables.bgmFadeInterval);
                        bgmVariables.bgmFadeInterval = 0;
                        bgmVariables.lastFadeTime = 0;
                    }
                }
            }, stepSec);
        } else {
            if (bgmVariables.isFadingOut) {
                bgmVariables.isFadingOut = false;
                window.clearInterval(bgmVariables.bgmFadeInterval);
                bgmVariables.bgmFadeInterval = 0;
            }
            bgmPlay();
            player.setVolume(app.curVolume);
        }
        bgmVariables.bgmObjectId = localChoice.id;
        if (app.showMusicPlayer) {
            if (bgmVariables.bgmTitleInterval !== 0) {
                window.clearInterval(bgmVariables.bgmTitleInterval);
                bgmVariables.bgmTitleInterval = 0;
            }
            bgmVariables.bgmTitleInterval = window.setInterval(() => {
                if (player.getId() === bgmId && player.getTitle() !== '' && (player.getDuration() !== 0 || bgmVariables.noCors)) {
                    bgmVariables.bgmTitle = player.getTitle();
                    bgmVariables.curBgmLength = player.getDuration();
                    window.clearInterval(bgmVariables.bgmTitleInterval);
                    bgmVariables.bgmTitleInterval = 0;
                }
            }, 1000);
            if (bgmVariables.bgmPlayInterval !== 0) {
                window.clearInterval(bgmVariables.bgmPlayInterval);
                bgmVariables.bgmPlayInterval = 0;
            }
            bgmVariables.bgmPlayInterval = window.setInterval(() => {
                if (!bgmVariables.isSeeking && player.isPlaying()) {
                    const curTime = Math.floor(player.getCurrentTime());
                    if (curTime !== bgmVariables.curBgmTime) {
                        if (bgmTime !== curTime) {
                            bgmVariables.curBgmTime = curTime
                        } else {
                            checkTime++;
                            if (checkTime > bgmVariables.curBgmLength) checkTime = 1;
                            bgmVariables.curBgmTime = checkTime;
                        }
                    } else {
                        bgmTime = curTime;
                        checkTime = curTime + 1;
                        bgmVariables.curBgmTime = checkTime;
                    }
                }
            }, 1000);
        }
    }
    if (bgmVariables.isFadingOut) {
        const lastTime = bgmVariables.lastFadeTime;
        if (bgmVariables.bgmFadeTimer !== 0) {
            window.clearTimeout(bgmVariables.bgmFadeTimer);
            bgmVariables.bgmFadeTimer = 0;
        }
        bgmVariables.bgmFadeTimer = window.setTimeout(() => {
            playProc();
        }, lastTime);
    } else {
        playProc();
    }
}
function bgmFadeOut(localChoice: Choice | SelectableAddon, player: MusicPlayer) {
    const steps = app.curVolume / 5;
    if (localChoice.bgmFadeOut && typeof localChoice.bgmFadeOutSec !== 'undefined' && localChoice.bgmFadeOutSec > 0 && steps > 0) {
        const stepSec = localChoice.bgmFadeOutSec / steps;
        let vol = app.curVolume;
        bgmVariables.lastFadeTime = localChoice.bgmFadeOutSec;
        bgmVariables.isFadingOut = true;
        if (bgmVariables.bgmFadeInterval !== 0) {
            window.clearInterval(bgmVariables.bgmFadeInterval);
            bgmVariables.bgmFadeInterval = 0;
        }
        bgmVariables.bgmFadeInterval = window.setInterval(() => {
            if (typeof player.setVolume !== 'undefined') {
                if (vol > 0) {
                    vol -= 5;
                    player.setVolume(vol);
                    bgmVariables.lastFadeTime -= stepSec;
                } else {
                    if (bgmVariables.isFadingOut) {
                        player.pause();
                        player.setVolume(app.curVolume);
                        window.clearInterval(bgmVariables.bgmFadeInterval);
                        bgmVariables.bgmFadeInterval = 0;
                        bgmVariables.lastFadeTime = 0;
                        bgmVariables.isFadingOut = false;
                        if (bgmVariables.bgmTitleInterval !== 0) {
                            window.clearInterval(bgmVariables.bgmTitleInterval);
                            bgmVariables.bgmTitleInterval = 0;
                        }
                        if (bgmVariables.bgmPlayInterval !== 0) {
                            window.clearInterval(bgmVariables.bgmPlayInterval);
                            bgmVariables.bgmPlayInterval = 0;
                        }
                        bgmVariables.bgmTitle = 'No Audio Title';
                        bgmVariables.curBgmTime = 0;
                        bgmVariables.curBgmLength = 0;
                    }
                }
            }
        }, stepSec);
    } else {
        player.pause();
        if (bgmVariables.bgmTitleInterval !== 0) {
            window.clearInterval(bgmVariables.bgmTitleInterval);
            bgmVariables.bgmTitleInterval = 0;
        }
        if (bgmVariables.bgmPlayInterval !== 0) {
            window.clearInterval(bgmVariables.bgmPlayInterval);
            bgmVariables.bgmPlayInterval = 0;
        }
        bgmVariables.bgmTitle = 'No Audio Title';
        bgmVariables.curBgmTime = 0;
        bgmVariables.curBgmLength = 0;
    }
}
export function playBgm(localChoice: Choice | SelectableAddon, bgmId: string, count: number) {
    const youPlayer = get(bgmPlayer);
    let player = get(musicPlayer);
    if (localChoice.useAudioURL) {
        if (!player || player.type !== 'audio' || (player.getId() !== bgmId && bgmVariables.noCors === true)) {
            player?.stop();
            player = createAudioPlayer(true);
            musicPlayer.set(player);
        }
    } else {
        if (youPlayer && (!player || player.type !== 'youtube')) {
            player?.stop();
            player = wrapYoutubePlayer(youPlayer);
            musicPlayer.set(player);
        }
    }
    if (player) {
        const isPlaying = bgmVariables.bgmIsPlaying;
        if (player.getId() === bgmId) {
            if (bgmVariables.bgmObjectId === localChoice.id) {
                if (isPlaying) {
                    if (player.isStopped()) {
                        bgmFadeIn(localChoice, bgmId, false, player);
                    } else {
                        player.stop();
                        bgmFadeIn(localChoice, bgmId, false, player);
                    }
                } else {
                    bgmFadeOut(localChoice, player);
                }
            } else {
                if (isPlaying) {
                    player.stop();
                    bgmFadeIn(localChoice, bgmId, false, player);
                } else {
                    bgmFadeOut(localChoice, player);
                }
            }
        } else {
            if (isPlaying) {
                bgmFadeIn(localChoice, bgmId, true, player);
            }
        }
    } else {
        if (count < 10) {
            window.setTimeout(() => {
                playBgm(localChoice, bgmId, ++count);
            }, 200);
        } else {
            console.log('Failed to play bgm');
        }
    }
}
export function loadYouTubeAPI(): Promise<typeof YT> {
    return new Promise((resolve) => {
        if (window.YT && window.YT.Player) {
            resolve(window.YT);
        } else {
            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            document.head.appendChild(tag);
            window.onYouTubeIframeAPIReady = () => resolve(window.YT);
        }
    });
}
export async function initYoutubePlayer(localChoice: Choice | SelectableAddon) {
    const YT = await loadYouTubeAPI();
    const player = new YT.Player('bgm-player', {
        width: 0,
        height: 0,
        events: {
            onReady: () => {
                bgmPlayer.set(player);
                playBgm(localChoice, localChoice.bgmId || '', 0);
                if (app.isMute && !player.isMuted()) {
                    player.mute();
                }
            }
        }
    });
}
export function initStyling(styling: any, oldVersion: boolean, isMain = false) {
    if (typeof styling !== 'undefined') {
        if (oldVersion) {
            const keysToMultiply = ['addonBorderRadiusTopLeft', 'addonBorderRadiusTopRight', 'addonBorderRadiusBottomLeft', 'addonBorderRadiusBottomRight', 'addonImgBorderRadiusTopLeft', 'addonImgBorderRadiusTopRight', 'addonImgBorderRadiusBottomLeft', 'addonImgBorderRadiusBottomRight', 'objectBorderRadiusTopLeft', 'objectBorderRadiusTopRight', 'objectBorderRadiusBottomLeft', 'objectBorderRadiusBottomRight', 'objectImgBorderRadiusTopLeft', 'objectImgBorderRadiusTopRight', 'objectImgBorderRadiusBottomLeft', 'objectImgBorderRadiusBottomRight', 'rowBorderRadiusTopLeft', 'rowBorderRadiusTopRight', 'rowBorderRadiusBottomLeft', 'rowBorderRadiusBottomRight', 'rowImgBorderRadiusTopLeft', 'rowImgBorderRadiusTopRight', 'rowImgBorderRadiusBottomLeft', 'rowImgBorderRadiusBottomRight']
            
            for (let i = 0; i < keysToMultiply.length; i++) {
                const key = keysToMultiply[i];
                if (typeof styling[key] !== 'undefined') {
                    styling[key] = styling[key] * 10;
                }
            }
        }
        
        const keysToChange = ['selFilterBgColor', 'selFilterBorderColor', 'selFilterCTitleColor', 'selFilterCTextColor', 'selFilterATitleColor', 'selFilterATextColor', 'selFilterSTextColor', 'reqFilterBgColor', 'reqFilterBorderColor', 'reqFilterCTitleColor', 'reqFilterCTextColor', 'reqFilterATitleColor', 'reqFilterATextColor', 'reqFilterSTextColor', 'rowTitleColor', 'rowTextColor', 'objectTitleColor', 'objectTextColor', 'addonTitleColor', 'addonTextColor', 'scoreTextColor', 'objectImgBorderColor', 'rowImgBorderColor', 'addonImgBorderColor', 'backgroundColor', 'rowBgColor', 'objectBgColor', 'objectDropShadowColor', 'objectBorderColor', 'rowDropShadowColor', 'rowBorderColor', 'addonDropShadowColor', 'addonBorderColor', 'addonBgColor', 'barTextColor', 'barIconColor', 'barBackgroundColor', 'backpackBgColor', 'barPointNeg', 'barPointPos'];
        for (let i = 0; i < keysToChange.length; i++) {
            const key = keysToChange[i];
            if (typeof styling[key] === 'object') {
                styling[key] = styling[key].hexa;
            }
        }
        if (isMain) {
            if (typeof styling.customMultiTextFont === 'undefined') styling.customMultiTextFont = false;
            if (typeof styling.multiChoiceCounterPosition === 'undefined') styling.multiChoiceCounterPosition = 0;
            if (typeof styling.multiChoiceCounterSize === 'undefined') styling.multiChoiceCounterSize = 170;
            if (typeof styling.multiChoiceTextFont === 'undefined') styling.multiChoiceTextFont = 'Times New Roman';
            if (typeof styling.multiChoiceTextSize === 'undefined') styling.multiChoiceTextSize = 100;
        }
    }
}
export function calcStackDiscount(scoreVal: number, operator: string, value: number) {
    switch (operator) {
        case '1': return scoreVal - value;
        case '2': return scoreVal + value;
        case '3': return scoreVal * value;
        case '4': return scoreVal / value;
        case '5': return value;
        default: return scoreVal;
    }
}
export function deleteDiscount(score: Score) {
    delete score.tmpDiscount;
    delete score.discountTextA;
    delete score.discountTextB;
    delete score.dupTextA;
    delete score.dupTextB;
    delete score.discountedFrom;
    delete score.discountIsOn;
    delete score.discountScore;
    delete score.discountScoreCal;
    delete score.notStackableDiscount;
    delete score.discountShow;
    delete score.discountBeforeText;
    delete score.discountAfterText;
    delete score.isChangeDiscount;
    delete score.tmpDisScore;
    delete score.appliedDiscount;
    delete score.replaceText;
    delete score.hideDisValue;
    delete score.hideDisIcon;
}
export function deselectDiscount(localChoice: Choice | SelectableAddon, targetChoice: Choice | SelectableAddon) {
    for (let m = 0; m < targetChoice.scores.length; m++) {
        const score = targetChoice.scores[m];
        const appliedDiscount = score.appliedDiscount;
        if (!score.isNotDiscountable && (typeof localChoice.discountPointTypes === 'undefined' || localChoice.discountPointTypes.length === 0 || localChoice.discountPointTypes.indexOf(score.id) !== -1)) {
            const point = pointTypeMap.get(score.id);
            if (typeof point !== 'undefined' && typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                let scoreVal = point.allowFloat ? score.value : Math.floor(score.value);
                let tmpDisScore = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                tmpDisScore = point.allowFloat ? tmpDisScore : Math.floor(tmpDisScore);
                let discountVal = 0;
                let discountCal = 0;
                let discountedFrom: string[] = [];
                let bTmpChanged = false;
                let tmpNum = 0;
                
                if (localChoice.stackableDiscount) {
                    if (score.notStackableDiscount) {
                        if (typeof score.tmpDiscount !== 'undefined') {
                            for (let i = 0; i < score.tmpDiscount.length; i++) {
                                if (score.tmpDiscount[i].isStackable) {
                                    discountedFrom = score.tmpDiscount[i].discountedFrom;
                                    scoreVal = score.tmpDiscount[i].discountedValue;
                                    tmpNum = i;
                                }
                            }
                            score.tmpDiscount.splice(tmpNum, 1);
                        }
                    } else {
                        if (typeof score.discountedFrom !== 'undefined') {
                            let idx = score.discountedFrom.indexOf(localChoice.id);
                            score.discountedFrom.splice(idx, 1);
                            if (score.discountedFrom.length > 0) {
                                let replaceText = false;
                                let hideValue = false;
                                let hideIcon = false;
                                discountVal = scoreVal;
                                for (let i = 0; i < score.discountedFrom.length; i++) {
                                    const cMap = choiceMap.get(score.discountedFrom[i]);
                                    if (typeof cMap !== 'undefined') {
                                        const aChoice = cMap.choice;
                                        if (typeof aChoice.discountOperator !== 'undefined' && typeof aChoice.discountValue !== 'undefined') {
                                            discountVal = calcStackDiscount(discountVal, aChoice.discountOperator, aChoice.discountValue);
                                            discountVal = point.allowFloat ? discountVal : Math.floor(discountVal);
                                            discountCal = discountVal;
                                            if (aChoice.replaceScoreText) replaceText = aChoice.replaceScoreText;
                                            if (aChoice.hideScoreValue) hideValue = aChoice.hideScoreValue;
                                            if (aChoice.hideScoreIcon) hideIcon = aChoice.hideScoreIcon;
                                            if (aChoice.discountLowLimitIsOn && typeof aChoice.discountLowLimit !== 'undefined') {
                                                discountVal = Math.max(discountVal, aChoice.discountLowLimit);
                                            }
                                        }
                                    }
                                }
                                if (localChoice.discountShow) {
                                    let aIndex = typeof localChoice.discountAfterText !== 'undefined' && typeof score.discountTextA !== 'undefined' ? score.discountTextA.indexOf(localChoice.discountAfterText) : -1;
                                    let bIndex = typeof localChoice.discountBeforeText !== 'undefined' && typeof score.discountTextB !== 'undefined' ? score.discountTextB.indexOf(localChoice.discountBeforeText) : -1;
                                    if (localChoice.discountTextDuplicated) {
                                        if (aIndex !== -1 && typeof score.dupTextA !== 'undefined' && typeof localChoice.discountAfterText !== 'undefined') {
                                            score.dupTextA[localChoice.discountAfterText] -= 1;
                                            if (score.dupTextA[localChoice.discountAfterText] === 0) {
                                                score.discountTextA?.splice(aIndex, 1);
                                                delete score.dupTextA[localChoice.discountAfterText];
                                            }
                                        }
                                        if (bIndex !== -1 && typeof score.dupTextB !== 'undefined' && typeof localChoice.discountBeforeText !== 'undefined') {
                                            score.dupTextB[localChoice.discountBeforeText] -= 1;
                                            if (score.dupTextB[localChoice.discountBeforeText] === 0) {
                                                score.discountTextB?.splice(aIndex, 1);
                                                delete score.dupTextB[localChoice.discountBeforeText];
                                            }
                                        }
                                    } else {
                                        if (aIndex !== -1 && typeof score.discountTextA !== 'undefined') {
                                            score.discountTextA.splice(aIndex, 1);
                                            score.discountAfterText = score.discountTextA.join(' ');
                                        }
                                        if (bIndex !== -1 && typeof score.discountTextB !== 'undefined') {
                                            score.discountTextB.splice(bIndex, 1);
                                            score.discountBeforeText = score.discountTextB.join(' ');
                                        }
                                    }
                                }
                                
                                score.discountScore = discountVal;
                                score.discountScoreCal = discountCal;
                                score.replaceText = replaceText;
                                score.hideDisValue = hideValue;
                                score.hideDisIcon = hideIcon;
                                
                                if (localChoice.useDiscountCount && score.appliedDiscount) {
                                    score.tmpDisScore = tmpDisScore - score.value;
                                    if (targetChoice.isActive) score.isChangeDiscount = true;
                                    continue;
                                }
                            } else {
                                if (typeof score.tmpDiscount !== 'undefined') {
                                    for (let i = 0; i < score.tmpDiscount.length; i++) {
                                        if (!score.tmpDiscount[i].isStackable) {
                                            if (discountVal > score.tmpDiscount[i].discountedValue) {
                                                discountedFrom = score.tmpDiscount[i].discountedFrom;
                                                discountCal = score.tmpDiscount[i].calcValue;
                                                discountVal = score.tmpDiscount[i].discountedValue;
                                                tmpNum = i;
                                                bTmpChanged = true;
                                            }
                                        }
                                    }
                                }
                                if (bTmpChanged && typeof score.tmpDiscount !== 'undefined') {
                                    if (discountedFrom.length === 0) {
                                        score.tmpDiscount.splice(tmpNum, 1);
                                    } else {
                                        score.discountedFrom = discountedFrom;
                                        if (score.tmpDiscount[tmpNum].showDiscount) {
                                            score.discountBeforeText = score.tmpDiscount[tmpNum].beforeText;
                                            score.discountAfterText = score.tmpDiscount[tmpNum].afterText;
                                            score.replaceText = score.tmpDiscount[tmpNum].replaceText || false;
                                            score.hideDisValue = score.tmpDiscount[tmpNum].hideValue || false;
                                            score.hideDisIcon = score.tmpDiscount[tmpNum].hideIcon || false;
                                        }
                                        score.tmpDiscount.splice(tmpNum, 1);
                                        score.notStackableDiscount = true;
                                    }
                                } else {
                                    deleteDiscount(score);
                                }
                            }
                        }
                    }
                } else {
                    if (score.notStackableDiscount) {
                        if (typeof score.discountedFrom !== 'undefined' && score.discountedFrom.length > 0 && typeof score.tmpDiscount !== 'undefined') {
                            if (score.discountedFrom.indexOf(localChoice.id) !== -1) {
                                if (score.tmpDiscount.length > 0) {
                                    scoreVal = score.tmpDiscount[0].discountedValue;
                                    bTmpChanged = true;
                                    for (let i = 1; i < score.tmpDiscount.length; i++) {
                                        if (scoreVal > score.tmpDiscount[i].discountedValue) {
                                            scoreVal = score.tmpDiscount[i].discountedValue;
                                            tmpNum = i;
                                        }
                                    }
                                }
                                if (bTmpChanged) {
                                    score.discountScore = scoreVal;
                                    score.discountScoreCal = score.tmpDiscount[tmpNum].calcValue;
                                    score.discountedFrom = score.tmpDiscount[tmpNum].discountedFrom;
                                    score.notStackableDiscount = !score.tmpDiscount[tmpNum].isStackable;
                                    score.discountShow = score.tmpDiscount[tmpNum].showDiscount;
                                    if (score.tmpDiscount[tmpNum].isStackable && score.tmpDiscount[tmpNum].showDiscount) {
                                        score.discountBeforeText = score.discountTextB?.join('');
                                        score.discountAfterText = score.discountTextA?.join('');
                                    } else {
                                        if (score.tmpDiscount[tmpNum].showDiscount) {
                                            score.discountBeforeText = score.tmpDiscount[tmpNum].beforeText;
                                            score.discountAfterText = score.tmpDiscount[tmpNum].afterText;
                                            score.replaceText = score.tmpDiscount[tmpNum].replaceText || false;
                                            score.hideDisValue = score.tmpDiscount[tmpNum].hideValue || false;
                                            score.hideDisIcon = score.tmpDiscount[tmpNum].hideIcon || false;
                                        } else {
                                            score.discountBeforeText = '';
                                            score.discountAfterText = '';
                                            score.replaceText = false;
                                            score.hideDisValue = false;
                                            score.hideDisIcon = false;
                                        }
                                    }
                                    score.tmpDiscount.splice(tmpNum, 1);
                                } else {
                                    deleteDiscount(score);
                                }
                            } else {
                                for (let i = 0; i < score.tmpDiscount.length; i++) {
                                    if (score.tmpDiscount[i].discountedFrom.indexOf(localChoice.id) !== -1) {
                                        score.tmpDiscount.splice(i, 1);
                                        break;
                                    }
                                }
                            }
                        } else {
                            deleteDiscount(score);
                        }
                    } else {
                        if (typeof score.tmpDiscount !== 'undefined') {
                            score.tmpDiscount = score.tmpDiscount.filter(item => item.discountedFrom.indexOf(localChoice.id) !== -1);
                            if (score.tmpDiscount.length > 0) {
                                scoreVal = score.tmpDiscount[0].discountedValue;
                                bTmpChanged = true;
                                for (let i = 1; i < score.tmpDiscount.length; i++) {
                                    if (scoreVal > score.tmpDiscount[i].discountedValue) {
                                        scoreVal = score.tmpDiscount[i].discountedValue;
                                        tmpNum = i;
                                    }
                                }
                            }
                            if (bTmpChanged) {
                                score.discountScore = scoreVal;
                                score.discountScoreCal = score.tmpDiscount[tmpNum].calcValue;
                                score.discountedFrom = score.tmpDiscount[tmpNum].discountedFrom;
                                score.notStackableDiscount = !score.tmpDiscount[tmpNum].isStackable;
                                
                                if (score.notStackableDiscount) {
                                    if (score.tmpDiscount[tmpNum].showDiscount) {
                                        score.discountBeforeText = score.tmpDiscount[tmpNum].beforeText;
                                        score.discountAfterText = score.tmpDiscount[tmpNum].afterText;
                                        score.replaceText = score.tmpDiscount[tmpNum].replaceText || false;
                                        score.hideDisValue = score.tmpDiscount[tmpNum].hideValue || false;
                                        score.hideDisIcon = score.tmpDiscount[tmpNum].hideIcon || false;
                                    } else {
                                        score.discountBeforeText = '';
                                        score.discountAfterText = '';
                                        score.replaceText = false;
                                        score.hideDisValue = false;
                                        score.hideDisIcon = false;
                                    }
                                } else {
                                    score.discountBeforeText = score.discountTextB?.join('');
                                    score.discountAfterText = score.discountTextA?.join('');
                                }
                                score.tmpDiscount.splice(tmpNum, 1);
                            } else {
                                deleteDiscount(score);
                            }
                        } else {
                            deleteDiscount(score);
                        }
                    }
                }
                let resultVal = typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                resultVal = point.allowFloat ? resultVal : Math.floor(resultVal);
                if (resultVal !== tmpDisScore && appliedDiscount) {
                    score.tmpDisScore = tmpDisScore - resultVal;
                    if (targetChoice.isActive) score.isChangeDiscount = true;
                } else {
                    if (targetChoice.isActive) score.isChangeDiscount = false;
                }
            }
        }
    }
}
export function selectDiscount(localChoice: Choice | SelectableAddon, targetChoice: Choice | SelectableAddon) {
    for (let m = 0; m < targetChoice.scores.length; m++) {
        const score = targetChoice.scores[m];
        if (!score.isNotDiscountable && (typeof localChoice.discountPointTypes === 'undefined' || localChoice.discountPointTypes.length === 0 || localChoice.discountPointTypes.indexOf(score.id) !== -1)) {
            const point = pointTypeMap.get(score.id);
            if (typeof point !== 'undefined' && typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                let scoreVal = point.allowFloat ? score.value : Math.floor(score.value);
                let tmpDisScore = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : scoreVal;
                let discountVal = 0;
                let discountCal = 0;
                let discountedFrom: string[] = [];
                let aDiscount: Discount;
                let bTempStacked = false;
                let tmpNum = 0;
                if (typeof score.discountedFrom === 'undefined') score.discountedFrom = [];
                
                if (localChoice.stackableDiscount) {
                    if (score.notStackableDiscount) {
                        if (typeof score.tmpDiscount !== 'undefined') {
                            for (let i = 0; i < score.tmpDiscount.length; i++) {
                                if (score.tmpDiscount[i].isStackable) {
                                    discountedFrom = score.tmpDiscount[i].discountedFrom;
                                    discountedFrom.push(localChoice.id);
                                    scoreVal = score.tmpDiscount[i].discountedValue;
                                    bTempStacked = true;
                                    tmpNum = i;
                                }
                            }
                            discountVal = calcStackDiscount(scoreVal, localChoice.discountOperator, localChoice.discountValue);
                            discountVal = point.allowFloat ? discountVal : Math.floor(discountVal);
                            discountCal = discountVal;
                    
                            if (localChoice.discountLowLimitIsOn && typeof localChoice.discountLowLimit !== 'undefined') {
                                discountVal = Math.max(discountVal, localChoice.discountLowLimit);
                            }
                        
                            if (typeof score.discountScore !== 'undefined' && score.discountScore > discountVal) {
                                score.tmpDisScore = score.discountScore - discountVal;
                                if (targetChoice.isActive) score.isChangeDiscount = true;
                                aDiscount = {
                                    isStackable: false,
                                    discountedFrom: score.discountedFrom,
                                    calcValue: typeof score.discountScoreCal !== 'undefined' ? score.discountScoreCal : score.discountScore,
                                    discountedValue: score.discountScore,
                                    showDiscount: false,
                                    replaceText: false,
                                    hideValue: false,
                                    hideIcon: false
                                }
                                if (score.discountShow) {
                                    aDiscount.showDiscount = true;
                                    aDiscount.beforeText = localChoice.discountBeforeText;
                                    aDiscount.afterText = localChoice.discountAfterText;
                                    if (localChoice.replaceScoreText) aDiscount.replaceText = true;
                                    if (localChoice.hideScoreValue) aDiscount.hideValue = true;
                                    if (localChoice.hideScoreIcon) aDiscount.hideIcon = true;
                                }
                                score.discountScore = discountVal;
                                score.discountScoreCal = discountCal;
                                if (localChoice.discountShow) {
                                    score.discountShow = true;
                                    updateDiscountTexts(localChoice, score);
                                }
                                if (typeof score.discountTextA !== 'undefined') score.discountAfterText = score.discountTextA.join(' ');
                                if (typeof score.discountTextB !== 'undefined') score.discountBeforeText = score.discountTextB.join(' ');
                                score.discountedFrom.push(...discountedFrom);
                                if (bTempStacked) {
                                    score.tmpDiscount.splice(tmpNum, 1);
                                }
                                score.tmpDiscount.push(aDiscount);
                                score.notStackableDiscount = false;
                            } else {
                                if (targetChoice.isActive) score.isChangeDiscount = false;
                                discountedFrom.push(localChoice.id);
                                if (localChoice.discountShow) {
                                    updateDiscountTexts(localChoice, score);
                                }
                        
                                if (bTempStacked) {
                                    score.tmpDiscount[tmpNum].discountedFrom = discountedFrom;
                                    score.tmpDiscount[tmpNum].calcValue = discountCal;
                                    score.tmpDiscount[tmpNum].discountedValue = discountVal;
                                } else {
                                    aDiscount = {
                                        isStackable: localChoice.stackableDiscount || false,
                                        discountedFrom: discountedFrom,
                                        calcValue: discountCal,
                                        discountedValue: discountVal,
                                        showDiscount: localChoice.discountShow || false,
                                        replaceText: localChoice.replaceScoreText || false,
                                        hideValue: localChoice.hideScoreValue || false,
                                        hideIcon: localChoice.hideScoreIcon || false
                                    };
                                    score.tmpDiscount.push(aDiscount);
                                }
                            }
                        }
                    } else {
                        scoreVal = score.discountIsOn ? (typeof score.discountScoreCal !== 'undefined' ? score.discountScoreCal : score.value) : score.value;
                        scoreVal = point.allowFloat ? scoreVal : Math.floor(scoreVal);
                        tmpDisScore = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                        tmpDisScore = point.allowFloat ? tmpDisScore : Math.floor(tmpDisScore);
                    
                        discountVal = calcStackDiscount(scoreVal, localChoice.discountOperator, localChoice.discountValue);
                        discountVal = point.allowFloat ? discountVal : Math.floor(discountVal);
                        discountCal = discountVal;
                    
                        if (localChoice.discountLowLimitIsOn && typeof localChoice.discountLowLimit !== 'undefined') {
                            discountVal = Math.max(discountVal, localChoice.discountLowLimit);
                        }
                    
                        if (!Array.isArray(score.discountedFrom)) score.discountedFrom = [];
                    
                        score.discountScore = discountVal;
                        score.discountScoreCal = discountCal;
                        score.discountedFrom.push(localChoice.id);
                        if (score.discountScore !== tmpDisScore) {
                            score.tmpDisScore = tmpDisScore - score.discountScore;
                            if (targetChoice.isActive) score.isChangeDiscount = true;
                        } else {
                            if (!score.appliedDiscount && localChoice.useDiscountCount && localChoice.discountCount) {
                                if (typeof localChoice.appliedDisChoices === 'undefined') localChoice.appliedDisChoices = [];
                                score.tmpDisScore = score.value - score.discountScore;
                                if (targetChoice.isActive) score.isChangeDiscount = true;
                            } else {
                                if (targetChoice.isActive) score.isChangeDiscount = false;
                            }
                        }
                    
                        if (!score.discountIsOn) score.discountIsOn = true;
                        
                        if (localChoice.discountShow) {
                            score.discountShow = true;
                            updateDiscountTexts(localChoice, score);
                        }
                        if (typeof score.discountTextA !== 'undefined') score.discountAfterText = score.discountTextA.join(' ');
                        if (typeof score.discountTextB !== 'undefined') score.discountBeforeText = score.discountTextB.join(' ');
                    }
                } else {
                    if (typeof score.tmpDiscount === 'undefined') score.tmpDiscount = [];
            
                    discountVal = calcStackDiscount(scoreVal, localChoice.discountOperator, localChoice.discountValue);
                    discountVal = point.allowFloat ? discountVal : Math.floor(discountVal);
                    discountCal = discountVal;
                
                    if (localChoice.discountLowLimitIsOn && typeof localChoice.discountLowLimit !== 'undefined') {
                        discountVal = Math.max(discountVal, localChoice.discountLowLimit);
                    }
                
                    if (score.discountIsOn) {
                        if (typeof score.discountScore !== 'undefined') {
                            if (score.discountScore > discountVal) {
                                aDiscount = {
                                    isStackable: !score.notStackableDiscount,
                                    discountedFrom: score.discountedFrom,
                                    calcValue: typeof score.discountScoreCal !== 'undefined' ? score.discountScoreCal : score.discountScore,
                                    discountedValue: score.discountScore,
                                    showDiscount: score.discountShow || false
                                }
                                
                                if (score.discountShow) {
                                    aDiscount.showDiscount = true;
                                    aDiscount.beforeText = score.discountBeforeText;
                                    aDiscount.afterText = score.discountAfterText;
                                    aDiscount.replaceText = score.replaceText || false;
                                    aDiscount.hideValue = score.hideDisValue || false;
                                    aDiscount.hideIcon = score.hideDisIcon || false;
                                }
                                
                                score.discountScore = discountVal;
                                score.discountScoreCal = discountCal;
                                score.discountShow = localChoice.discountShow;
                                score.discountBeforeText = localChoice.discountBeforeText;
                                score.discountAfterText = localChoice.discountAfterText;
                                score.discountedFrom = [localChoice.id];
                                score.notStackableDiscount = true;
                                score.replaceText = localChoice.replaceScoreText || false;
                                score.hideDisValue = localChoice.hideScoreValue || false;
                                score.hideDisIcon = localChoice.hideScoreIcon || false;
                            } else {
                                aDiscount = {
                                    isStackable: localChoice.stackableDiscount || false,
                                    discountedFrom: [localChoice.id],
                                    calcValue: discountCal,
                                    discountedValue: discountVal,
                                    showDiscount: localChoice.discountShow || false,
                                    replaceText: score.replaceText || false,
                                    hideValue: score.hideDisValue || false,
                                    hideIcon: score.hideDisIcon || false
                                }
                                if (localChoice.discountShow) {
                                    aDiscount.showDiscount = true;
                                    aDiscount.beforeText = localChoice.discountBeforeText;
                                    aDiscount.afterText = localChoice.discountAfterText;
                                    if (localChoice.replaceScoreText) aDiscount.replaceText = true;
                                    if (localChoice.hideScoreValue) aDiscount.hideValue = true;
                                    if (localChoice.hideScoreIcon) aDiscount.hideIcon = true;
                                }
                            }
                            score.tmpDiscount.push(aDiscount);
                        }
                    } else {
                        score.discountScore = discountVal;
                        score.discountScoreCal = discountCal;
                        if (localChoice.discountShow) {
                            score.discountShow = localChoice.discountShow;
                            score.discountBeforeText = localChoice.discountBeforeText;
                            score.discountAfterText = localChoice.discountAfterText;
                            score.replaceText = localChoice.replaceScoreText || false;
                            score.hideDisValue = localChoice.hideScoreValue || false;
                            score.hideDisIcon = localChoice.hideScoreIcon || false;
                        }
                        if (!Array.isArray(score.discountedFrom)) score.discountedFrom = [];
                        score.discountIsOn = true;
                        score.discountedFrom.push(localChoice.id);
                        score.notStackableDiscount = true;
                    }
                
                    if (typeof score.discountScore !== 'undefined' && score.discountScore !== tmpDisScore) {
                        score.tmpDisScore = tmpDisScore - score.discountScore;
                        if (targetChoice.isActive) score.isChangeDiscount = true;
                    } else {
                        if (targetChoice.isActive) score.isChangeDiscount = false;
                    }
                }
            }
        }
    }
}
function updateDiscountTexts(localChoice: Choice | SelectableAddon, score: Score) {
    if (typeof score.discountTextA === 'undefined') score.discountTextA = [];
    if (typeof score.discountTextB === 'undefined') score.discountTextB = [];
    if (typeof score.dupTextA === 'undefined') score.dupTextA = {};
    if (typeof score.dupTextB === 'undefined') score.dupTextB = {};
    if (localChoice.discountTextDuplicated) {
        if (typeof localChoice.discountAfterText !== 'undefined' ) {
            if (score.discountTextA.indexOf(localChoice.discountAfterText) !== -1) {
                score.dupTextA[localChoice.discountAfterText] = (score.dupTextA[localChoice.discountAfterText] || 0) + 1;
            } else {
                score.dupTextA[localChoice.discountAfterText] = 1;
                score.discountTextA.push(localChoice.discountAfterText);
            }
        }
        
        if (typeof localChoice.discountBeforeText !== 'undefined') {
            if (score.discountTextB.indexOf(localChoice.discountBeforeText) !== -1) {
                score.dupTextB[localChoice.discountBeforeText] = (score.dupTextB[localChoice.discountBeforeText] || 0) + 1;
            } else {
                score.dupTextB[localChoice.discountBeforeText] = 1;
                score.discountTextB.push(localChoice.discountBeforeText);
            }
        }
    } else {
        if (typeof localChoice.discountAfterText !== 'undefined') {
            score.discountTextA.push(localChoice.discountAfterText);
        }
        if (typeof localChoice.discountBeforeText !== 'undefined') {
            score.discountTextB.push(localChoice.discountBeforeText);
        }
    }
    score.replaceText = localChoice.replaceScoreText || false;
    score.hideDisValue = localChoice.hideScoreValue || false;
    score.hideDisIcon = localChoice.hideScoreIcon || false;
}
export function expDiscount(point: PointType, score: Score) {
    if (score.discountedFrom && score.discountedFrom.length > 0) {
        for (let i = 0; i < score.discountedFrom.length; i++) {
            const cMap = choiceMap.get(score.discountedFrom[i]);
            if (typeof cMap !== 'undefined') {
                const dChoice = cMap.choice;
                let discountVal = calcStackDiscount(score.value, dChoice.discountOperator!, dChoice.discountValue!);
                discountVal = point.allowFloat ? discountVal : Math.floor(discountVal);
                let discountCal = discountVal;
                if (dChoice.discountLowLimitIsOn && typeof dChoice.discountLowLimit !== 'undefined') {
                    discountVal = Math.max(discountVal, dChoice.discountLowLimit);
                }
                score.discountScore = discountVal;
                score.discountScoreCal = discountCal;
            }
        }
    }
}
export function checkPoints(localChoice: Choice | SelectableAddon, isSel: boolean) {
    let isPositve = true;
    const scoreMap = new Map<string, number>();
    let hasPositiveWinningScore = false;
    let hasFulfillablePositiveWinningScore = false;
    const winningScores = getWinningScoreSetForSelection(localChoice, isSel);
    for (let i = 0; i < localChoice.scores.length; i++) {
        const score = localChoice.scores[i];
        const point = pointTypeMap.get(score.id);
        if (typeof point !== 'undefined') {
            if (score.useExpression && !score.setValue) {
                if (score.isRandom && score.expMinValue && score.expMaxValue) {
                    try {
                        const minValue = evaluateExpression(score.expMinValue);
                        const maxValue = evaluateExpression(score.expMaxValue);
                        if (isNaN(minValue) || isNaN(maxValue)) throw new Error('Invalid score range expression');
                        score.value = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
                        score.value = point.allowFloat ? score.value : Math.floor(score.value);
                        score.setValue = true;
                        if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                            if (typeof score.mulValue === 'undefined') score.mulValue = [];
                            score.mulValue.push(score.value);
                        }
                    } catch (e) {
                        console.error(e);
                    }
                } else if (score.expValue) {
                    try {
                        score.value = evaluateExpression(score.expValue);
                        if (isNaN(score.value)) throw new Error('Invalid score expression');
                        score.value = point.allowFloat ? score.value : Math.floor(score.value);
                        score.setValue = true;
                        if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                            if (typeof score.mulValue === 'undefined') score.mulValue = [];
                            score.mulValue.push(score.value);
                        }
                    } catch (e) {
                        console.error(e);
                    }
                }
            } else if (score.isRandom && !score.setValue) {
                setScoreValue(point, score);
            }
            let scoreVal = score.discountIsOn && typeof score.discountScore !== 'undefined' && score.appliedDiscount ? score.discountScore : score.value;
            if (score.multiplyByTimes) {
                scoreVal = scoreVal * (Math.abs(localChoice.multipleUseVariable) + 1);
            }
            if (winningScores.has(score) && !score.isActive) {
                const data = scoreMap.get(score.id);
                if (scoreVal > 0) {
                    hasPositiveWinningScore = true;
                    const currentPointValue = typeof data !== 'undefined' ? data : point.startingSum;
                    if (currentPointValue - scoreVal >= 0) {
                        hasFulfillablePositiveWinningScore = true;
                    }
                }
                if (typeof data !== 'undefined') {
                    if (point.belowZeroNotAllowed) isPositve = isPositve && (isSel ? data - scoreVal >= 0 : data + scoreVal >= 0);
                    scoreMap.set(score.id, data - scoreVal);
                } else {
                    if (point.belowZeroNotAllowed) isPositve = isPositve && (isSel ? point.startingSum - scoreVal >= 0 : point.startingSum + scoreVal >= 0);
                    scoreMap.set(score.id, point.startingSum - scoreVal);
                }
            }
        }
    }
    if (isSel && localChoice.requireFulfillableScore && hasPositiveWinningScore && !hasFulfillablePositiveWinningScore) {
        isPositve = false;
    }
    if (localChoice.multiplyPointtypeIsOnCheck && typeof localChoice.pointTypeToMultiply !== 'undefined') {
        let idx = 0;
        for (let i = 0; i < localChoice.pointTypeToMultiply.length; i++) {
            let point = pointTypeMap.get(localChoice.pointTypeToMultiply[i]);
            if (typeof point !== 'undefined' && point.belowZeroNotAllowed) {
                let pointVal = point.startingSum;
                for (let j = mdObjects.length - 1; j >= 0; j--) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtMultiply[i].value;
                    }
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtDivide[i].value;
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].value;
                    }
                    if (mdChoice.id === localChoice.id) {
                        idx = j;
                        break;
                    }
                }
                for (let j = idx + 1;  j < mdObjects.length; j++) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        pointVal *= mdChoice.startingSumAtMultiply[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    } 
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        pointVal /= mdChoice.startingSumAtDivide[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                }
                isPositve = isPositve && pointVal >= 0;
            }
        }
    }
    if (localChoice.dividePointtypeIsOnCheck && typeof localChoice.pointTypeToDivide !== 'undefined') {
        let idx = 0;
        for (let i = 0; i < localChoice.pointTypeToDivide.length; i++) {
            let point = pointTypeMap.get(localChoice.pointTypeToDivide[i]);
            if (typeof point !== 'undefined' && point.belowZeroNotAllowed) {
                let pointVal = point.startingSum;
                for (let j = mdObjects.length - 1; j >= 0; j--) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtMultiply[i].value;
                    }
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtDivide[i].value;
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].value;
                    }
                    if (mdChoice.id === localChoice.id) {
                        idx = j;
                        break;
                    }
                }
                for (let j = idx + 1;  j < mdObjects.length; j++) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        pointVal *= mdChoice.startingSumAtMultiply[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        pointVal /= mdChoice.startingSumAtDivide[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                }
                isPositve = isPositve && pointVal >= 0;
            }
        }
    }
    if (localChoice.setPointtypeIsOnCheck && typeof localChoice.pointTypeToSet !== 'undefined') {
        let idx = 0;
        for (let i = 0; i < localChoice.pointTypeToSet.length; i++) {
            let point = pointTypeMap.get(localChoice.pointTypeToSet[i]);
            if (typeof point !== 'undefined' && point.belowZeroNotAllowed) {
                let pointVal = point.startingSum;
                for (let j = mdObjects.length - 1; j >= 0; j--) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtMultiply[i].value;
                    }
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                        val = point.allowFloat ? val : Math.floor(val);
                        pointVal -= val;
                        pointVal += mdChoice.startingSumAtDivide[i].value;
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].value;
                    }
                    if (mdChoice.id === localChoice.id) {
                        idx = j;
                        break;
                    }
                }
                for (let j = idx + 1;  j < mdObjects.length; j++) {
                    let mdChoice = mdObjects[j];
                    if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                        pointVal *= mdChoice.startingSumAtMultiply[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                    if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                        pointVal /= mdChoice.startingSumAtDivide[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                    if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                        pointVal = mdChoice.startingSumAtSet[i].calcVal;
                        pointVal = point.allowFloat ? pointVal : Math.floor(pointVal);
                    }
                }
                isPositve = isPositve && pointVal >= 0;
            }
        }
    }
    return isPositve;
}
function checkAddons(localChoice: Choice, localRow: Row, options: ChoiceOptions) {
    if (localChoice.addons && localChoice.addons.length > 0) {
        const sAddons = localChoice.addons.filter(item => item.isSelectable === true);
        for (let i = 0; i < sAddons.length; i++) {
            const addon = sAddons[i] as SelectableAddon;
            if (addon.isActive) {
                if (addon.selectOnce) return false;
                
                if (addon.isSelectableMultiple && addon.isMultipleUseVariable) {
                    const pNum = addon.multipleUseVariable;
                    for (let i = 0; i < Math.abs(pNum); i++) {
                        if (pNum > 0) {
                            selectedOneLess(addon, localRow, options);
                        } else {
                            selectedOneMore(addon, localRow, options);
                        }
                    }
                } else {
                    deselectObject(addon, localRow, options);
                }
                if (addon.isActive) return false;
            }
        }
    }
    return true;
}
export function setScoreValue(point: PointType, score: Score) {
    if (score.isRandom) {
        if (typeof score.maxValue !== 'undefined' && typeof score.minValue !== 'undefined') {
            score.value = Math.floor(Math.random() * (score.maxValue - score.minValue + 1)) + score.minValue;
            score.value = point.allowFloat ? score.value : Math.floor(score.value);
            score.setValue = true;
        }
    }
}
export function cleanActivated() {
    const preserveList = new Set<string>();
    const reactivateList = new Set<string>();
    function checkActivateOther(localChoice: Choice | SelectableAddon) {
        if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
            if (localChoice.activatedRandom) {
                if (localChoice.isSelectableMultiple) {
                    for (let i = 0; i < localChoice.multipleUseVariable; i++) {
                        if (typeof localChoice.activatedRandomMul !== 'undefined') {
                            for (var j = 0; j < localChoice.activatedRandomMul[j].length; j++) {
                                const val = localChoice.activatedRandomMul[i][j].split("/ON#");
                                const cMap = choiceMap.get(val[0]);
                                if (typeof cMap !== 'undefined') {
                                    const fChoice = cMap.choice;
                                    if (activatedMap.has(fChoice.id) || localChoice.activateAfterReset) {
                                        if (!localChoice.isAllowDeselect || localChoice.activateAfterReset) {
                                            if (localChoice.activateAfterReset) reactivateList.add(fChoice.id);
                                            preserveList.add(fChoice.id);
                                            if (val.length > 1 && fChoice.isSelectableMultiple) {
                                                if (typeof fChoice.tempMultipleValue === 'undefined') {
                                                    fChoice.tempMultipleValue = parseInt(val[1]);
                                                } else {
                                                    fChoice.tempMultipleValue += parseInt(val[1]);
                                                }
                                            }
                                            checkActivateOther(fChoice);
                                        }
                                    } else {
                                        const tChoice = tmpActivatedMap.get(fChoice.id);
                                        if (typeof tChoice !== 'undefined') {
                                            if (val.length > 1) tChoice.multiple += parseInt(val[1]);
                                        } else {
                                            tmpActivatedMap.set(fChoice.id, {multiple: val.length > 1 ? parseInt(val[1]) : 0, isAllowDeselect: fChoice.isAllowDeselect || false});
                                        }
                                    }
                                }
                            }
                        }
                    }
                } else {
                    if (typeof localChoice.activatedRandom !== 'undefined') {
                        for (let i = 0; i < localChoice.activatedRandom.length; i++) {
                            const val = localChoice.activatedRandom[i].split("/ON#");
                            const cMap = choiceMap.get(val[0]);
                            if (typeof cMap !== 'undefined') {
                                const fChoice = cMap.choice;
                                if (activatedMap.has(fChoice.id) || localChoice.activateAfterReset) {
                                    if (!localChoice.isAllowDeselect || localChoice.activateAfterReset) {
                                        if (localChoice.activateAfterReset) reactivateList.add(fChoice.id);
                                        preserveList.add(fChoice.id);
                                        if (val.length > 1 && fChoice.isSelectableMultiple) {
                                            if (typeof fChoice.tempMultipleValue === 'undefined') {
                                                fChoice.tempMultipleValue = parseInt(val[1]);
                                            } else {
                                                fChoice.tempMultipleValue += parseInt(val[1]);
                                            }
                                        }
                                        checkActivateOther(fChoice);
                                    }
                                } else {
                                    const tChoice = tmpActivatedMap.get(fChoice.id);
                                    if (typeof tChoice !== 'undefined') {
                                        if (val.length > 1) tChoice.multiple += parseInt(val[1]);
                                    } else {
                                        tmpActivatedMap.set(fChoice.id, {multiple: val.length > 1 ? parseInt(val[1]) : 0, isAllowDeselect: fChoice.isAllowDeselect || false});
                                    }
                                }
                            }
                        }
                    }
                }
            } else {
                const actList = localChoice.activateThisChoice.split(',');
                for (let i = 0; i < actList.length; i++) {
                    const val = actList[i].split('/ON#');
                    const cMap = choiceMap.get(val[0]);
                    if (typeof cMap !== 'undefined') {
                        const fChoice = cMap.choice;
                        if (activatedMap.has(fChoice.id) || localChoice.activateAfterReset) {
                            if (!localChoice.isAllowDeselect || localChoice.activateAfterReset) {
                                if (localChoice.activateAfterReset) reactivateList.add(fChoice.id);
                                preserveList.add(fChoice.id);
                                if (val.length > 1 && fChoice.isSelectableMultiple) {
                                    if (typeof fChoice.tempMultipleValue === 'undefined') {
                                        fChoice.tempMultipleValue = parseInt(val[1]);
                                    } else {
                                        fChoice.tempMultipleValue += parseInt(val[1]);
                                    }
                                }
                                checkActivateOther(fChoice);
                            }
                        } else {
                            const tChoice = tmpActivatedMap.get(fChoice.id);
                            if (typeof tChoice !== 'undefined') {
                                if (val.length > 1) tChoice.multiple += parseInt(val[1]);
                            } else {
                                tmpActivatedMap.set(fChoice.id, {multiple: val.length > 1 ? parseInt(val[1]) : 0, isAllowDeselect: localChoice.isAllowDeselect || false});
                            }
                        }
                    }
                }
            }
        }
    }
    function deselectProc(cChoice: Choice | SelectableAddon) {
        delete cChoice.activatedRandom;
        delete cChoice.activatedRandomMul;
        if (cChoice.isContentHidden && typeof cChoice.hiddenContentsRow !== 'undefined' && typeof cChoice.hiddenContentsType !== 'undefined') {
            for (let i = 0; i < cChoice.hiddenContentsRow.length; i++) {
                const hRow = rowMap.get(cChoice.hiddenContentsRow[i]);
                if (typeof hRow !== 'undefined') {
                    for (let j = 0; j < cChoice.hiddenContentsType.length; j++) {
                        switch (cChoice.hiddenContentsType[j]) {
                            case '1':
                                delete hRow.objectTitleRemoved;
                                break;
                            case '2':
                                delete hRow.objectImageRemoved;
                                break;
                            case '3':
                                delete hRow.objectTextRemoved;
                                break;
                            case '4':
                                delete hRow.objectScoreRemoved;
                                break;
                            case '5':
                                delete hRow.objectRequirementRemoved;
                                break;
                            case '6':
                                delete hRow.addonTitleRemoved;
                                break;
                            case '7':
                                delete hRow.addonImageRemoved;
                                break;
                            case '8':
                                delete hRow.addonTextRemoved;
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        if (cChoice.isChangeVariables && typeof cChoice.changedVariables !== 'undefined') {
            for (let i = 0; i < cChoice.changedVariables.length; i++) {
                const variable = variableMap.get(cChoice.changedVariables[i]);
                if (typeof variable !== 'undefined') {
                    if (cChoice.changeType === '1') {
                        variable.isTrue = true;
                    } else if (cChoice.changeType === '2') {
                        variable.isTrue = false;
                    } else if (cChoice.changeType === '3') {
                        variable.isTrue = !variable.isTrue;
                    }
                }
            }
        }
        if (cChoice.textfieldIsOn && typeof cChoice.idOfTheTextfieldWord !== 'undefined' && typeof cChoice.wordChangeSelect !== 'undefined') {
            const word = wordMap.get(cChoice.idOfTheTextfieldWord);
            if (typeof word !== 'undefined') {
                word.replaceText = typeof cChoice.wordChangeDeselect === 'undefined' ? '' : cChoice.wordChangeDeselect;
            }
        }
        if (cChoice.isImageUpload) {
            if (typeof cChoice.defaultImage !== 'undefined') cChoice.image = cChoice.defaultImage;
        }
        if (cChoice.setBgmIsOn && musicPlayer) {
            if (cChoice.bgmId) {
                const player = get(musicPlayer);
                if (player && player.getId() === cChoice.bgmId) {
                    player.stop();
                    bgmVariables.bgmIsPlaying = false;
                    if (bgmVariables.bgmFadeInterval !== 0) {
                        window.clearInterval(bgmVariables.bgmFadeInterval);
                        bgmVariables.bgmFadeInterval = 0;
                    }
                    if (bgmVariables.bgmTitleInterval !== 0) {
                        window.clearInterval(bgmVariables.bgmTitleInterval);
                        bgmVariables.bgmTitleInterval = 0;
                    }
                    if (bgmVariables.bgmPlayInterval !== 0) {
                        window.clearInterval(bgmVariables.bgmPlayInterval);
                        bgmVariables.bgmPlayInterval = 0;
                    }
                    bgmVariables.lastFadeTime = 0;
                    bgmVariables.isFadingOut = false;
                    bgmVariables.bgmTitle = 'No Audio Title';
                    bgmVariables.curBgmTime = 0;
                    bgmVariables.curBgmLength = 0;
                }
            }
        }
        
        if (typeof cChoice.initMultipleTimesMinus !== 'undefined') cChoice.numMultipleTimesMinus = cChoice.initMultipleTimesMinus;
        cChoice.multipleUseVariable = 0;
        cChoice.isActive = false;
        activatedMap.delete(cChoice.id);
    }
    tmpActivatedMap.clear();
    Array.from(activatedMap.entries()).forEach(([id]) => {
        const cMap = choiceMap.get(id);
        if (typeof cMap !== 'undefined') {
            const aChoice = cMap.choice;
            if (aChoice.notDeselectedByClean || aChoice.isAutoActive) {
                preserveList.add(aChoice.id);
                checkActivateOther(aChoice);
            }
        } else {
            const variable = variableMap.get(id);
            if (typeof variable !== 'undefined') variable.isTrue = !variable.isTrue;
            activatedMap.delete(id);
        }
    });
    let keysSet = new Set<string>();
    for (let key of activatedMap.keys()) {
        keysSet.add(key);
    }
    for (let [key, value] of choiceMap) {
        if (value.choice.isActive) {
            keysSet.add(key);
        } else if (value.choice.isAutoActive) {
            tmpActivatedMap.set(key, {multiple: 0});
        }
    }
    let keys = [...keysSet, ...reactivateList];
    for (let i = keys.length - 1; i >= 0; i--) {
        const cMap = choiceMap.get(keys[i]);
        if (typeof cMap !== 'undefined') {
            const cChoice = cMap.choice;
            delete cChoice.multiplyPointtypeIsOnCheck;
            delete cChoice.startingSumAtMultiply;
            delete cChoice.dividePointtypeIsOnCheck;
            delete cChoice.startingSumAtDivide;
            delete cChoice.numDiscountChoices;
            delete cChoice.appliedDisChoices;
            
            if (cChoice.addToAllowChoice && typeof cChoice.idOfAllowChoice !== 'undefined' && typeof cChoice.numbAddToAllowChoice !== 'undefined') {
                for (let i = 0; i < cChoice.idOfAllowChoice.length; i++) {
                    const aRow = rowMap.get(cChoice.idOfAllowChoice[i]);
                    if (typeof aRow !== 'undefined') {
                        aRow.allowedChoices -= cChoice.numbAddToAllowChoice;
                    }
                }
            }
            if (cChoice.muteBgm && musicPlayer) {
                const player = get(musicPlayer);
                app.isMute = false;
                if (player && typeof player.unMute === 'function') {
                    player.unMute();
                }
            }
            if (!preserveList.has(cChoice.id)) {
                deselectProc(cChoice);
            } else {
                if (cChoice.isSelectableMultiple && cChoice.isMultipleUseVariable && typeof cChoice.tempMultipleValue !== 'undefined') {
                    cChoice.multipleUseVariable = cChoice.tempMultipleValue;
                    delete cChoice.tempMultipleValue;
                }
                if (reactivateList.has(cChoice.id)) {
                    cChoice.isActive = true;
                    activatedMap.set(cChoice.id, {multiple: cChoice.isSelectableMultiple && cChoice.isMultipleUseVariable ? cChoice.multipleUseVariable : 0});
                }
            }
        } else {
            activatedMap.delete(keys[i]);
        }
    }
    for (let i = 0; i < app.pointTypes.length; i++) {
        const point = app.pointTypes[i];
        point.startingSum = getConfiguredPointInitialValue(point);
    }
    for (let i = 0; i < app.rows.length; i++) {
        const cRow = app.rows[i];
        
        cRow.isEditModeOn = false;
        cRow.currentChoices = 0;
        cRow.index = i;
        delete cRow.isSimpleEditMode;
        delete cRow.templateStack;
        delete cRow.widthStack;
        for (let j = 0; j < cRow.objects.length; j++) {
            const cChoice = cRow.objects[j];
            cChoice.index = j;
            delete cChoice.isEditModeOn;
            if (typeof cChoice.defaultTemplate !== 'undefined') {
                cChoice.template = cChoice.defaultTemplate
            }
            if (typeof cChoice.defaultWidth !== 'undefined') {
                cChoice.width = cChoice.defaultWidth;
            }
            if (!cChoice.isActive) {
                delete cChoice.forcedActivated;
                delete cChoice.activatedFrom;
                delete cChoice.numDiscountChoices;
                delete cChoice.appliedDisChoices;
            }
            delete cChoice.templateStack;
            delete cChoice.widthStack;
            for (let k = 0; k < cChoice.scores.length; k++) {
                const cScore = cChoice.scores[k];
                if (cChoice.isSelectableMultiple) {
                    delete cScore.isActiveMul;
                    delete cScore.isActiveMulMinus;
                } else {
                    delete cScore.isActive;
                }
                if (!cChoice.notDeselectedByClean) delete cScore.setValue;
                deleteDiscount(cScore);
            }
        }
    }
    for (let i = 0; i < app.backpack.length; i++) {
        const cRow = app.backpack[i];
        cRow.isEditModeOn = false;
        cRow.currentChoices = 0;
        cRow.index = i;
        delete cRow.isSimpleEditMode;
        delete cRow.templateStack;
        delete cRow.widthStack;
        for (let j = 0; j < cRow.objects.length; j++) {
            const cChoice = cRow.objects[j];
            cChoice.index = j;
            delete cChoice.isEditModeOn;
            if (typeof cChoice.defaultTemplate !== 'undefined') {
                cChoice.template = cChoice.defaultTemplate
            }
            if (typeof cChoice.defaultWidth !== 'undefined') {
                cChoice.width = cChoice.defaultWidth;
            }
            if (!cChoice.isActive) {
                delete cChoice.forcedActivated;
                delete cChoice.activatedFrom;
                delete cChoice.numDiscountChoices;
                delete cChoice.appliedDisChoices;
            }
            delete cChoice.templateStack;
            delete cChoice.widthStack;
            for (let k = 0; k < cChoice.scores.length; k++) {
                const cScore = cChoice.scores[k];
                if (cChoice.isSelectableMultiple) {
                    delete cScore.isActiveMul;
                    delete cScore.isActiveMulMinus;
                } else {
                    delete cScore.isActive;
                }
                if (!cChoice.notDeselectedByClean) delete cScore.setValue;
                deleteDiscount(cScore);
            }
        }
    }
    if (typeof app.defaultBgColor !== 'undefined') {
        app.styling.backgroundColor = app.defaultBgColor;
        delete app.defaultBgColor;
    }
    if (typeof app.defaultBgImage !== 'undefined') {
        app.styling.backgroundImage = app.defaultBgImage;
        delete app.defaultBgImage;
    }
    if (typeof app.defaultBarBgColor !== 'undefined') {
        app.styling.barBackgroundColor = app.defaultBarBgColor;
        delete app.defaultBarBgColor;
    }
    if (typeof app.defaultBarIconColor !== 'undefined') {
        app.styling.barIconColor = app.defaultBarIconColor;
        delete app.defaultBarIconColor;
    }
    if (typeof app.defaultBarTextColor !== 'undefined') {
        app.styling.barTextColor = app.defaultBarTextColor;
        delete app.defaultBarTextColor;
    }
    delete app.bgColorStack;
    delete app.bgImageStack;
    delete app.barBgColorStack;
    delete app.barIconColorStack;
    delete app.barTextColorStack;
    app.btnBackpackIsOn = 0;
    app.showAllAddons = 0;
    app.isMute = false;
    app.curVolume = 100;
    if (musicPlayer) {
        const player = get(musicPlayer);
        if (player && typeof player.unMute === 'function') {
            player.unMute();
        }
    }
    mdObjects.splice(0);
    keys = [...activatedMap.keys()];
    for (let i = 0; i < keys.length; i++) {
        const cMap = choiceMap.get(keys[i]);
        if (typeof cMap !== 'undefined') {
            const aChoice = cMap.choice;
            if (checkRequirements(aChoice.requireds) && checkPoints(aChoice, true)) {
                if (aChoice.discountOther) {
                    if (typeof aChoice.discountOperator !== 'undefined' && typeof aChoice.discountValue !== 'undefined') {
                        if (aChoice.isDisChoices) {
                            if (typeof aChoice.discountChoices !== 'undefined') {
                                for (let i = 0; i < aChoice.discountChoices.length; i++) {
                                    const cMap = choiceMap.get(aChoice.discountChoices[i]);
                                    if (typeof cMap !== 'undefined') {
                                        selectDiscount(aChoice, cMap.choice);
                                    }
                                }
                            }
                        } else {
                            if (typeof aChoice.discountGroups !== 'undefined') {
                                for (let i = 0; i < aChoice.discountGroups.length; i++) {
                                    const groupData = groupMap.get(aChoice.discountGroups[i]);
                                    if (typeof groupData !== 'undefined') {
                                        for (let j = 0; j < groupData.elements.length; j++) {
                                            const cMap = choiceMap.get(groupData.elements[j]);
                                            if (typeof cMap !== 'undefined') {
                                                selectDiscount(aChoice, cMap.choice);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if (aChoice.addToAllowChoice && typeof aChoice.idOfAllowChoice !== 'undefined' && typeof aChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < aChoice.idOfAllowChoice.length; i++) {
                        const tRow = rowMap.get(aChoice.idOfAllowChoice[i]);
                        if (typeof tRow !== 'undefined') {
                            tRow.allowedChoices += aChoice.numbAddToAllowChoice;
                        }
                    }
                }
            } else {
                const mul = aChoice.multipleUseVariable || 0;
                delete aChoice.forcedActivated;
                delete aChoice.activatedFrom;
                delete aChoice.numDiscountChoices;
                delete aChoice.appliedDisChoices;
                deselectProc(aChoice);
                tmpActivatedMap.set(aChoice.id, {multiple: mul});
            }
        }
    }
    for (let i = 0; i < keys.length; i++) {
        const cMap = choiceMap.get(keys[i]);
        if (typeof cMap !== 'undefined') {
            const aChoice = cMap.choice;
            const aRow = cMap.row;
            if (checkRequirements(aChoice.requireds) && checkPoints(aChoice, true)) {
                const winningScores = getWinningScoreSet(aChoice);
                for (let j = 0; j < aChoice.scores.length; j++) {
                    const score = aChoice.scores[j];
                    const point = pointTypeMap.get(score.id);
                    if (typeof point !== 'undefined') {
                        if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariableultiple) {
                            for (let k = 0; k < aChoice.multipleUseVariable; k++) {
                                if (winningScores.has(score)) {
                                    if (typeof score.isActiveMul === 'undefined') score.isActiveMul = [];
                                    if (!score.isActiveMul[k]) {
                                        if (score.multiplyByTimes) {
                                            point.startingSum -= score.discountIsOn && typeof score.discountScore !== 'undefined' ? (score.discountScore * (k + 1)) : (score.value * (k + 1));
                                        } else {
                                            point.startingSum -= score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                                        }
                                        score.isActiveMul[k] = true;
                                    }
                                }
                            }
                        } else if (!aChoice.isSelectableMultiple) {
                            if (winningScores.has(score) && !score.isActive) {
                                point.startingSum -= score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                                score.isActive = true;
                            }
                        }
                    }
                }
                if (aChoice.multiplyPointtypeIsOn && typeof aChoice.pointTypeToMultiply !== 'undefined' && typeof aChoice.multiplyWithThis !== 'undefined') {
                    let count = 0;
                    aChoice.multiplyPointtypeIsOnCheck = true;
                    if (typeof aChoice.startingSumAtMultiply !== 'object') aChoice.startingSumAtMultiply = [];
                    for (let j = 0; j < aChoice.pointTypeToMultiply.length; j++) {
                        let point = pointTypeMap.get(aChoice.pointTypeToMultiply[j]);
                        if (typeof point !== 'undefined') {
                            if (aChoice.multiplyPointtypeIsId && typeof aChoice.multiplyWithThis === 'string') {
                                let calcPoint = pointTypeMap.get(aChoice.multiplyWithThis);
                                if (typeof calcPoint !== 'undefined') {
                                    aChoice.startingSumAtMultiply[j] = {value: point.startingSum, calcVal: calcPoint.startingSum};
                                    point.startingSum *= calcPoint.startingSum;
                                } else {
                                    count++;
                                }
                            } else if (typeof aChoice.multiplyWithThis === 'number') {
                                aChoice.startingSumAtMultiply[j] = {value: point.startingSum, calcVal: aChoice.multiplyWithThis};
                                point.startingSum *= aChoice.multiplyWithThis;
                            }
                        } else {
                            count++;
                        }
                    }
                    if (count === aChoice.pointTypeToMultiply.length) delete aChoice.multiplyPointtypeIsOnCheck;
                    if (aChoice.multiplyPointtypeIsOnCheck) mdObjects.push(aChoice);
                }
                if (aChoice.dividePointtypeIsOn && typeof aChoice.pointTypeToDivide !== 'undefined' && typeof aChoice.divideWithThis !== 'undefined') {
                    let count = 0;
                    aChoice.dividePointtypeIsOnCheck = true;
                    if (typeof aChoice.startingSumAtDivide !== 'object') aChoice.startingSumAtDivide = [];
                    for (let j = 0; j < aChoice.pointTypeToDivide.length; j++) {
                        let point = pointTypeMap.get(aChoice.pointTypeToDivide[j]);
                        if (typeof point !== 'undefined') {
                            if (aChoice.dividePointtypeIsId && typeof aChoice.divideWithThis === 'string') {
                                let calcPoint = pointTypeMap.get(aChoice.divideWithThis);
                                if (typeof calcPoint !== 'undefined') {
                                    if (calcPoint.startingSum === 0) {
                                        count++;
                                    } else {
                                        aChoice.startingSumAtDivide[j] = {value: point.startingSum, calcVal: calcPoint.startingSum};
                                        point.startingSum /= calcPoint.startingSum;
                                    }
                                } else {
                                    count++;
                                }
                            } else if (typeof aChoice.divideWithThis === 'number') {
                                if (aChoice.dividedWithThis === 0) {
                                    count++;
                                } else {
                                    aChoice.startingSumAtDivide[j] = {value: point.startingSum, calcVal: aChoice.divideWithThis};
                                    point.startingSum /= aChoice.divideWithThis;
                                }
                            }
                        } else {
                            count++;
                        }
                    }
                    if (count === aChoice.pointTypeToDivide.length) delete aChoice.dividePointtypeIsOnCheck;
                    if (!aChoice.multiplyPointtypeIsOnCheck && aChoice.dividePointtypeIsOnCheck) mdObjects.push(aChoice);
                }
                if (aChoice.changeBackground) {
                    if (aChoice.changeBgImage) {
                        if (typeof aChoice.bgImage !== 'undefined') {
                            if (typeof app.bgImageStack === 'undefined') {
                                app.bgImageStack = [];
                                app.defaultBgImage = app.styling.backgroundImage || '';
                            }
                            app.bgImageStack.push({id: aChoice.id, data: aChoice.bgImage});
                            app.styling.backgroundImage = aChoice.bgImage;
                        }
                    } else {
                        if (typeof aChoice.changedBgColorCode !== 'undefined') {
                            if (typeof app.bgColorStack === 'undefined') {
                                app.bgColorStack = [];
                                app.defaultBgColor = app.styling.backgroundColor || '';
                            }
                            app.bgColorStack.push({id: aChoice.id, data: aChoice.changedBgColorCode});
                            app.styling.backgroundColor = aChoice.changedBgColorCode;
                        }
                    }
                }
                
                if (aChoice.changePointBar) {
                    if (aChoice.changeBarBgColorIsOn && typeof aChoice.changedBarBgColor !== 'undefined') {
                        if (typeof app.barBgColorStack === 'undefined') {
                            app.barBgColorStack = [];
                            app.defaultBarBgColor = app.styling.barBackgroundColor || '#FFFFFFFF';
                        }
                        app.barBgColorStack.push({id: aChoice.id, data: aChoice.changedBarBgColor});
                        app.styling.barBackgroundColor = aChoice.changedBarBgColor;
                    }
                    if (aChoice.changeBarIconColorIsOn && typeof aChoice.changedBarIconColor !== 'undefined') {
                        if (typeof app.barIconColorStack === 'undefined') {
                            app.barIconColorStack = [];
                            app.defaultBarIconColor = app.styling.barIconColor || '#0000008A';
                        }
                        app.barIconColorStack.push({id: aChoice.id, data: aChoice.changedBarIconColor});
                        app.styling.barIconColor = aChoice.changedBarIconColor;
                    }
                    if (aChoice.changeBarTextColorIsOn && typeof aChoice.changedBarTextColor !== 'undefined') {
                        if (typeof app.barTextColorStack === 'undefined') {
                            app.barTextColorStack = [];
                            app.defaultBarTextColor = app.styling.barTextColor || '#000000';
                        }
                        app.barTextColorStack.push({id: aChoice.id, data: aChoice.changedBarTextColor});
                        app.styling.barTextColor = aChoice.changedBarTextColor;
                    }
                }
                if (aChoice.changeTemplates) {
                    if (aChoice.changeTemplatesList && aChoice.changeToThisTemplate) {
                        const list = aChoice.changeTemplatesList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                applyTemplate(tChoice, aChoice.id, aChoice.changeToThisTemplate);
                                if(aChoice.changeAddonTemplate) {
                                    for (let j = 0; j < tChoice.addons.length; j++) {
                                        const tAddon = tChoice.addons[j];
                                        applyTemplate(tAddon, aChoice.id, aChoice.changeToThisTemplate);
                                    }
                                }
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                applyTemplate(tRow, aChoice.id, aChoice.changeToThisTemplate);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        applyTemplate(gtRow, aChoice.id, aChoice.changeToThisTemplate);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        applyTemplate(gtChoice, aChoice.id, aChoice.changeToThisTemplate);
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                if (aChoice.changeWidth) {
                    if (aChoice.changeWidthList && aChoice.changeToThisWidth) {
                        const list = aChoice.changeWidthList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                applyWidth(tChoice, aChoice.id, aChoice.changeToThisWidth);
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                applyWidth(tRow, aChoice.id, aChoice.changeToThisWidth);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        applyWidth(gtRow, aChoice.id, aChoice.changeToThisWidth);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        applyWidth(gtChoice, aChoice.id, aChoice.changeToThisWidth);
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                
                if (aChoice.muteBgm && musicPlayer) {
                    const player = get(musicPlayer);
                    app.isMute = true;
                    if (player && typeof player.mute === 'function') {
                        player.mute();
                    }
                }
                if (aChoice.backpackBtnRequirement) {
                    app.btnBackpackIsOn += 1;
                }
                if (aChoice.showAllAddons) {
                    app.showAllAddons += 1;
                }
                aRow.currentChoices += 1;
            } else {
                if (aChoice.discountOther) {
                    if (typeof aChoice.discountOperator !== 'undefined' && typeof aChoice.discountValue !== 'undefined') {
                        if (aChoice.isDisChoices) {
                            if (typeof aChoice.discountChoices !== 'undefined') {
                                for (let i = 0; i < aChoice.discountChoices.length; i++) {
                                    const cMap = choiceMap.get(aChoice.discountChoices[i]);
                                    if (typeof cMap !== 'undefined') {
                                        deselectDiscount(aChoice, cMap.choice);
                                    }
                                }
                            }
                        } else {
                            if (typeof aChoice.discountGroups !== 'undefined') {
                                for (let i = 0; i < aChoice.discountGroups.length; i++) {
                                    const groupData = groupMap.get(aChoice.discountGroups[i]);
                                    if (typeof groupData !== 'undefined') {
                                        for (let j = 0; j < groupData.elements.length; j++) {
                                            const cMap = choiceMap.get(groupData.elements[j]);
                                            if (typeof cMap !== 'undefined') {
                                                deselectDiscount(aChoice, cMap.choice);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if (aChoice.addToAllowChoice && typeof aChoice.idOfAllowChoice !== 'undefined' && typeof aChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < aChoice.idOfAllowChoice.length; i++) {
                        const tRow = rowMap.get(aChoice.idOfAllowChoice[i]);
                        if (typeof tRow !== 'undefined') {
                            tRow.allowedChoices -= aChoice.numbAddToAllowChoice;
                        }
                    }
                }
                activatedMap.delete(aChoice.id);
                if (aChoice.forcedActivated) {
                    delete aChoice.forcedActivated;
                    tmpActivatedMap.set(aChoice.id, {multiple: aChoice.multipleUseVariable});
                }
            }
        } else {
            activatedMap.delete(keys[i]);
        }
    }
    activateTempChoices({linkedObjects: []});
}

function activateObject(localChoice: Choice | SelectableAddon, localRow: Row, isManually: boolean = false, options: ChoiceOptions = {linkedObjects: []}) {
    let origRow = localRow;
    if (localRow.isResultRow || localRow.isGroupRow) {
        const cMap = choiceMap.get(localChoice.id);
        if (typeof cMap !== 'undefined') {
            origRow = cMap.row;
        }
    }
    if (checkRequirements(localChoice.requireds) && !localRow.isInfoRow && (!isManually || !localChoice.isNotSelectable)) {
        if (localChoice.isActive) {
            if (!localChoice.selectOnce && !localChoice.forcedActivated) deselectObject(localChoice, origRow, options);
        } else {
            selectObject(localChoice, origRow, options);
        }
    }
}

function selectForceActivate(localChoice: Choice | SelectableAddon, fChoice: Choice | SelectableAddon, fRow: Row, num: number, options: ChoiceOptions) {
    if (!fChoice.isNotSelectable || !localChoice.isNotActiveUnselectable) {
        let isLinked = false;
        if (fChoice.activateOtherChoice && typeof fChoice.activateThisChoice !== 'undefined' && options.linkedObjects.indexOf(localChoice.id) === -1 && fChoice.activateThisChoice.split(',').some(item => item.split('/ON#')[0] === localChoice.id)) {
            options.linkedObjects.push(localChoice.id);
            isLinked = true;
        }
        if (fChoice.isSelectableMultiple) {
            if (fChoice.isMultipleUseVariable && typeof fChoice.numMultipleTimesMinus !== 'undefined' && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                let count = fChoice.multipleUseVariable;
                if (num > 0) {
                    if (!localChoice.isAllowDeselect && (fChoice.customTextfieldIsOn || fChoice.confirmIsOn)) wordDialog.isForced = true;
                    for (let i = 0; i < num; i++) {
                        selectedOneMore(fChoice, fRow, options);
                        count++;
                        if (!localChoice.isAllowDeselect) {
                            fChoice.numMultipleTimesMinus += 1;
                        }
                    }
                } else if (num < 0) {
                    for (let i = 0; i > (num * -1); i++) {
                        selectedOneLess(fChoice, fRow, options);
                        count--;
                        if (!localChoice.isAllowDeselect) {
                            fChoice.numMultipleTimesPluss -= 1;
                        }
                    }
                }
                if (fChoice.multipleUseVariable !== count) {
                    const limitVal = Math.abs(fChoice.numMultipleTimesMinus - fChoice.numMultipleTimesPluss);
                    if (fChoice.numMultipleTimesMinus > fChoice.numMultipleTimePluss) {
                        const tmpAct = tmpActivatedMap.get(fChoice.id);
                        if (num > 0) {
                            fChoice.numMultipleTimesMinus -= limitVal;
                            if (typeof tmpAct !== 'undefined') {
                                tmpAct.multiple += limitVal;
                            } else {
                                tmpActivatedMap.set(fChoice.id, {multiple: limitVal, isAllowDeselect: localChoice.isAllowDeselect || false});
                            }
                        } else if (num < 0) {
                            if (typeof tmpAct !== 'undefined') {
                                tmpAct.multiple -= limitVal;
                            } else {
                                tmpActivatedMap.set(fChoice.id, {multiple: -limitVal, isAllowDeselect: localChoice.isAllowDeselect || false});
                            }
                        }
                    }
                }
            }
        } else {
            if (!fChoice.isActive) {
                if (fChoice.customTextfieldIsOn || fChoice.confirmIsOn) wordDialog.isForced = true;
                activateObject(fChoice, fRow, false, options);
            }
            if (!localChoice.isAllowDeselect) fChoice.forcedActivated = true;
            if (typeof fChoice.activatedFrom === 'undefined') fChoice.activatedFrom = 0;
            if (!isLinked) fChoice.activatedFrom++;
        }
        if (fChoice.isSelectDelayed && typeof fChoice.selectDelayTime !== 'undefined') {
            const waitForRelease = () => {
                if (!fChoice.selectDelayTimer) {
                    if (localChoice.isActive) {
                        if (!fChoice.isActive) {
                            delete fChoice.forcedActivated;
                            tmpActivatedMap.set(fChoice.id, {multiple: num, isAllowDeselect: localChoice.isAllowDeselect || false});
                        }
                    } else {
                        delete fChoice.forcedActivated;
                    }
                    return;
                }
                setTimeout(waitForRelease, 1000);
            }
            setTimeout(waitForRelease, fChoice.selectDelayTime + 1000);
        } else {
            if (!fChoice.isActive) {
                delete fChoice.forcedActivated;
                tmpActivatedMap.set(fChoice.id, {multiple: num, isAllowDeselect: localChoice.isAllowDeselect || false});
            }
        }
    }
}

function deselectForceActivate(localChoice: Choice | SelectableAddon, fChoice: Choice | SelectableAddon, fRow: Row, num: number, options: ChoiceOptions) {
    options.isOverDlg = true;
    options.isOverImg = true;
    if (fChoice.activateOtherChoice && typeof fChoice.activateThisChoice !== 'undefined' && options.linkedObjects.indexOf(localChoice.id) === -1 && fChoice.activateThisChoice.split(',').some(item => item.split('/ON#')[0] === localChoice.id)) {
        options.linkedObjects.push(localChoice.id);
    }
    if (fChoice.isSelectableMultiple) {
        if (fChoice.isMultipleUseVariable && typeof fChoice.numMultipleTimesMinus !== 'undefined' && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
            if (fChoice.isActive) {
                if (num > 0) {
                    for (let i = 0; i < num; i++) {
                        if (!localChoice.isAllowDeselect) fChoice.numMultipleTimesMinus -= 1;
                        if (!localChoice.isNotDeactivate) {
                            selectedOneLess(fChoice, fRow, options);
                        }
                    }
                } else if (num < 0) {
                    for (let i = 0; i > (num * -1); i++) {
                        if (!localChoice.isAllowDeselect) fChoice.numMultipleTimesPluss += 1;
                        if (!localChoice.isNotDeactivate) {
                            selectedOneMore(fChoice, fRow, options);
                        }
                    }
                }
            } else {
                const tmpAct = tmpActivatedMap.get(fChoice.id);
                let tmpNum = 0;
                if (typeof tmpAct !== 'undefined') {
                    tmpNum = tmpAct.multiple - num;
                    if (tmpNum === 0) {
                        tmpActivatedMap.delete(fChoice.id);
                    } else {
                        tmpActivatedMap.set(fChoice.id, {multiple: tmpNum, isAllowDeselect: localChoice.isAllowDeselect || false});
                    }
                } else {
                    tmpActivatedMap.delete(fChoice.id);
                }
            }
        }
    } else {
        if (typeof fChoice.activatedFrom !== 'undefined') {
            fChoice.activatedFrom--;
            if (fChoice.activatedFrom <= 0 || options.linkedObjects.indexOf(localChoice.id) !== -1) {
                if (fChoice.isActive) {
                    delete fChoice.activatedFrom;
                    delete fChoice.forcedActivated;
                    if (!localChoice.isNotDeactivate) deselectObject(fChoice, fRow, options);
                } else {
                    tmpActivatedMap.delete(fChoice.id);
                }
            }
        } else {
            delete fChoice.forcedActivated;
            if (!localChoice.isNotDeactivate && fChoice.isActive) deselectObject(fChoice, fRow, options);
        }
    }
    if (!fChoice.isActive && fChoice.selectDelayTimer) {
        clearTimeout(fChoice.selectDelayTimer);
        delete fChoice.selectDelayTimer;
        delete fChoice.forcedActivated;
        tmpActivatedMap.delete(fChoice.id);
    }
}

function selectForceRandomActivate(localChoice: Choice | SelectableAddon, options: ChoiceOptions) {
    if (typeof localChoice.activateThisChoice !== 'undefined') {
        let forceList = localChoice.activateThisChoice.split(',');
        let listMap = new Map<string, number>();
        for (let i = 0; i < forceList.length; i++) {
            let [key, val = '0'] = forceList[i].split('/ON#');
            let num = parseInt(val);
            let group = groupMap.get(key);
            if (typeof group !== 'undefined') {
                for (let j = 0; j < group.elements.length; j++) {
                    const cMap = choiceMap.get(group.elements[j]);
                    
                    if (typeof cMap !== 'undefined') {
                        const gChoice = cMap.choice;
                        const reqCheck = gChoice.isSelectableMultiple && gChoice.isMultipleUseVariable && typeof gChoice.numMultipleTimesPluss !== 'undefined' && gChoice.numMultipleTimesPluss >= gChoice.multipleUseVariable + num && !gChoice.isInfoRow && !gChoice.isNotSelectable && checkRequirements(gChoice.requireds);
                        if (!activatedMap.has(gChoice.id) || reqCheck) {
                            listMap.set(gChoice.id, num);
                        }
                    }
                }
            } else {
                const cMap = choiceMap.get(key);
                if (typeof cMap !== 'undefined') {
                    const lChoice = cMap.choice;
                    const reqCheck = lChoice.isSelectableMultiple && lChoice.isMultipleUseVariable && typeof lChoice.numMultipleTimesPluss !== 'undefined' && lChoice.numMultipleTimesPluss >= lChoice.multipleUseVariable + num && !lChoice.isInfoRow && !lChoice.isNotSelectable && checkRequirements(lChoice.requireds);
                    if (!activatedMap.has(key) || reqCheck) {
                        listMap.set(key, num);
                    }
                }
            }
        }
        let listArray = [...listMap.keys()];
        let actNum = Math.min(listArray.length, localChoice.numActivateRandom || 0);
        let repeatNum = actNum;
        for (let i = listArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [listArray[i], listArray[j]] = [listArray[j], listArray[i]];
        }
        let result: string[] = [];
        for (let i = 0; i < actNum;) {
            const id = listArray[i];
            const cMap = choiceMap.get(id);
            if (typeof cMap !== 'undefined') {
                const rndRow = cMap.row;
                const rndChoice = cMap.choice;
                const choiceNum = listMap.get(id) || 0;
                const rndNum = rndChoice.multipleUseVariable;
                selectForceActivate(localChoice, rndChoice, rndRow, choiceNum, options);
                if (!rndChoice.isActive || (rndChoice.isSelectableMultiple && rndChoice.isMultipleUseVariable && rndChoice.multipleUseVariable === rndNum)) {
                    if (result.length < actNum && listArray.length > repeatNum) {
                        listArray[i] = listArray[repeatNum++];
                        if (typeof rndChoice.activatedFrom !== 'undefined') {
                            rndChoice.activatedFrom--;
                            if (rndChoice.activatedFrom === 0) tmpActivatedMap.delete(rndChoice.id);
                        }
                        continue;
                    } else {
                        break;
                    }
                }
                let item = choiceNum > 0 ? `${id}/ON#${choiceNum}` : id;
                result.push(item);
            }
            i++;
        }
        
        if (localChoice.isSelectableMultiple) {
            if (typeof localChoice.activatedRandomMul === 'undefined') localChoice.activatedRandomMul = [];
            localChoice.activatedRandomMul[localChoice.multipleUseVariable - 1] = [...result];
        } else {
            localChoice.activatedRandom = [...result];
        }
    }
}

function deselectUpdateScore(localChoice: Choice | SelectableAddon, tmpScores: TempScore, count: number, changedScores = new Set<string>(), scoreUpdate: string[] = [], options: ChoiceOptions) {
    const activated = Array.from(activatedMap.keys());
    for (let i = activated.length - 1; i >= 0; i--) {
        const id = activated[i];
        const cMap = choiceMap.get(id);
        if (typeof cMap !== 'undefined') {
            const aRow = cMap.row;
            const aChoice = cMap.choice;
            const thisTmpScores = new SvelteMap<string, number>();
            const addCountSet = new Set<Choice | SelectableAddon>();
            const removeCountSet = new Set<Choice | SelectableAddon>();
            let disChoices = new Set<Choice | SelectableAddon>();
            let isChanged = false;
            let isRevoked = false;
            let idx = localChoice.appliedDisChoices ? localChoice.appliedDisChoices.indexOf(aChoice.id) : -1;
            for (let j = 0; j < aChoice.scores.length; j++) {
                const aScore = aChoice.scores[j];
                if (!aScore.isNotRecalculatable) {
                    const point = pointTypeMap.get(aScore.id);
                    if (typeof point !== 'undefined') {
                        if (localChoice.discountOther && aScore.isChangeDiscount && aScore.isActive && typeof aScore.tmpDisScore !== 'undefined') {
                            if (!localChoice.useDiscountCount || (localChoice.useDiscountCount && localChoice.appliedDisChoices)) {
                                const mul = aChoice.multipleUseVariable;
                                let remainDiscount = false;
                                if (localChoice.useDiscountCount && aScore.discountedFrom && aScore.discountedFrom.length > 0) {
                                    if (idx !== -1) {
                                        for (let k = 0; k < aScore.discountedFrom.length; k++) {
                                            const cMap2 = choiceMap.get(aScore.discountedFrom[k]);
                                            if (typeof cMap2 !== 'undefined') {
                                                const dChoice = cMap2.choice;
                                                const cnt = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount && dChoice.discountCount ? (dChoice.discountCount * dChoice.multipleUseVariable) + Number(localChoice.id === dChoice.id) : dChoice.discountCount;
                                                if (dChoice.useDiscountCount && dChoice.appliedDisChoices && cnt && cnt > dChoice.appliedDisChoices.length) {
                                                    if (dChoice.id !== localChoice.id) disChoices.add(dChoice);
                                                    remainDiscount = true;
                                                }
                                            }
                                        }
                                    } else {
                                        remainDiscount = true;
                                    }
                                }
                                if (remainDiscount) {
                                    delete aScore.isChangeDiscount;
                                    delete aScore.tmpDisScore;
                                    continue;
                                }
                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                    for (let k = mul - 1; k >= 0; k--) {
                                        if (aChoice.isActive) {
                                            if (point.belowZeroNotAllowed && point.startingSum + aScore.tmpDisScore < 0) {
                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                    aChoice.forcedActivated = false;
                                                    aChoice.numMultipleTimesMinus--;
                                                    selectedOneLess(aChoice, aRow, options);
                                                    aChoice.forcedActivated = true;
                                                } else {
                                                    selectedOneLess(aChoice, aRow, options);
                                                }
                                            } else {
                                                point.startingSum += aScore.tmpDisScore;
                                            }
                                        }
                                    }
                                    if (aChoice.isActive) {
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                    }
                                } else if (!aChoice.isSelectableMultiple) {
                                    if (point.belowZeroNotAllowed && point.startingSum + aScore.tmpDisScore < 0) {
                                        if (aChoice.forcedActivated) {
                                            delete aChoice.forcedActivated;
                                            tmpActivatedMap.set(aChoice.id, {multiple: aChoice.multipleUseVariable});
                                        }
                                        if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable) {
                                            for (let k = 0; k < aChoice.multipleUseVariable; k++) {
                                                if (aChoice.isActive) selectedOneLess(aChoice, aRow, options);
                                            }
                                        } else {
                                            if (aChoice.isActive) deselectObject(aChoice, aRow, options);
                                        }
                                    } else {
                                        point.startingSum += aScore.tmpDisScore;
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                    }
                                }
                                isChanged = localChoice.id !== aChoice.id;
                                if (!aScore.discountIsOn) delete aScore.appliedDiscount;
                                isRevoked = true;
                            }
                        }
                        if (!changedScores.has(aScore.idx)) {
                            const hasScore = localChoice.scores.length > 0;
                            const scoreLeng = localChoice.scores.length || 1;
                            for (let k = 0; k < scoreLeng; k++) {
                                const lScore = hasScore ? localChoice.scores[k] : null;
                                const tmpScore = lScore ? (tmpScores.get(lScore.id) || 0) : 0;
                                const lPoint = lScore ? pointTypeMap.get(lScore.id) : null;
                                if (!hasScore || hasScore && lPoint) {
                                    if (aChoice.isActive) {
                                        const afterDeselected = isWinningScore(aChoice, aScore);
                                        const tmpActivated: SvelteMap<string, ActivatedMap> = new SvelteMap(JSON.parse(JSON.stringify([...activatedMap])));
                                        tmpActivated.set(localChoice.id, {multiple : localChoice.multipleUseVariable});
                                        aRow.currentChoices += 1;
                                        if (lPoint) lPoint.startingSum += tmpScore;
                                        const beforeDeselected = isWinningScore(aChoice, aScore, tmpActivated);
                                        aRow.currentChoices -= 1;
                                        if (lPoint) lPoint.startingSum -= tmpScore;
                                        if (beforeDeselected !== afterDeselected) {
                                            if (!aScore.setValue) setScoreValue(point, aScore);
                                            let scoreVal = aScore.discountIsOn && typeof aScore.discountScore !== 'undefined' && aScore.appliedDiscount ? aScore.discountScore : aScore.value;
                                            scoreVal = point.allowFloat ? scoreVal : Math.floor(scoreVal);
                                            let isApplied = false;
                                            if (beforeDeselected) {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (typeof aScore.isActiveMul !== 'undefined' && aScore.isActiveMul[l]) {
                                                            if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                                    aChoice.forcedActivated = false;
                                                                    aChoice.numMultipleTimesMinus--;
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                    aChoice.forcedActivated = true;
                                                                } else {
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                }
                                                            } else {
                                                                point.startingSum += scoreVal;
                                                                thisTmpScores.set(aScore.id, scoreVal);
                                                                aScore.isActiveMul[l] = false;
                                                                if (!isApplied) isApplied = true;
                                                            }
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (aScore.isActive) {
                                                        if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                            if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                                            deselectObject(aChoice, aRow, options);
                                                        } else {
                                                            point.startingSum += scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            delete aScore.isActive;
                                                            isApplied = true;
                                                        }
                                                    }
                                                }
                                                if (isApplied && aScore.discountIsOn && aScore.appliedDiscount && aScore.discountedFrom) {
                                                    for (let l = 0; l < aScore.discountedFrom.length; l++) {
                                                        const dcMap = choiceMap.get(aScore.discountedFrom[l]);
                                                        if (typeof dcMap !== 'undefined') {
                                                            const dChoice = dcMap.choice;
                                                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined' && dChoice.appliedDisChoices && dChoice.appliedDisChoices.indexOf(aChoice.id) !== -1) {
                                                                delete aScore.appliedDiscount;
                                                                removeCountSet.add(dChoice);
                                                                break;
                                                            } else {
                                                                delete aScore.appliedDiscount;
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                                if (aScore.setValue) delete aScore.setValue;
                                            } else {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    if (typeof aScore.isActiveMul === 'undefined') aScore.isActiveMul = [];
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (!aScore.isActiveMul[l]) {
                                                            if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                                    aChoice.forcedActivated = false;
                                                                    aChoice.numMultipleTimesMinus--;
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                    aChoice.forcedActivated = true;
                                                                } else {
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                }
                                                            } else {
                                                                point.startingSum -= scoreVal;
                                                                thisTmpScores.set(aScore.id, scoreVal);
                                                                aScore.isActiveMul[l] = true;
                                                                if (!isApplied) isApplied = true;
                                                            }
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (!aScore.isActive) {
                                                        if (point.belowZeroNotAllowed && point.startingSum - scoreVal < 0) {
                                                            if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                                            deselectObject(aChoice, aRow, options);
                                                        } else {
                                                            point.startingSum -= scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            aScore.isActive = true;
                                                            isApplied = true;
                                                        }
                                                    }
                                                }
                                                if (isApplied && aScore.discountIsOn && !aScore.appliedDiscount && aScore.discountedFrom) {
                                                    for (let l = 0; l < aScore.discountedFrom.length; l++) {
                                                        const dcMap = choiceMap.get(aScore.discountedFrom[l]);
                                                        if (typeof dcMap !== 'undefined') {
                                                            const dChoice = dcMap.choice;
                                                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                                                const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                                                                if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                                                if (count > dChoice.appliedDisChoices.length || dChoice.appliedDisChoices.indexOf(aChoice.id) !== -1) {
                                                                    aScore.appliedDiscount = true;
                                                                    addCountSet.add(dChoice);
                                                                    break;
                                                                }
                                                            } else {
                                                                aScore.appliedDiscount = true;
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            if (!isChanged) {
                                                isChanged = true;
                                            }
                                            changedScores.add(aScore.idx);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (disChoices.size > 0) {
                const dChoices = Array.from(disChoices);
                for (let j = 0; j < dChoices.length; j++) {
                    const dChoice = dChoices[j];
                    
                    if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                    if (dChoice.appliedDisChoices.indexOf(aChoice.id) === -1) dChoice.appliedDisChoices.push(aChoice.id);
                    if (idx !== -1) localChoice.appliedDisChoices!.splice(idx, 1);
                }
            }
            if (isRevoked && localChoice.appliedDisChoices && idx !== -1) {
                localChoice.appliedDisChoices.splice(idx, 1);
            }
            if (removeCountSet.size > 0) {
                removeCountSet.forEach((dChoice) => {
                    if (dChoice.appliedDisChoices) {
                        if (!dChoice.scores.some(score => score.appliedDiscount)) {
                            const index = dChoice.appliedDisChoices.indexOf(aChoice.id);
                            if (index !== -1) dChoice.appliedDisChoices.splice(index, 1);
                        }
                    }
                });
            }
            if (addCountSet.size > 0) {
                addCountSet.forEach((dChoice) => {
                    if (dChoice.appliedDisChoices) {
                        if (dChoice.appliedDisChoices.indexOf(aChoice.id) === -1) dChoice.appliedDisChoices.push(aChoice.id);
                    }
                });
            }
            if (isChanged) {
                scoreUpdate.length === 0 ? scoreUpdate.push(`Scores Updated On: ${aChoice.title}`) : scoreUpdate.push(`, ${aChoice.title}`);
                deselectUpdateScore(aChoice, thisTmpScores, count + 1, changedScores, scoreUpdate, options);
            }
        }
    }
    if (count === 0) {
        if (scoreUpdate.length > 0 && !app.hideScoresUpdated) {
            const tempDiv = document.createElement('div');
    
            tempDiv.innerHTML = scoreUpdate.join('');
            snackbarVariables.labelText = tempDiv.textContent || '';
            snackbarVariables.isOpen = true;
        }
        scoreUpdate.splice(0);
    }
}

export function selectUpdateScore(localChoice: Choice | SelectableAddon | null, tmpScores: TempScore, count: number, changedScores = new Set<string>(), scoreUpdate: string[] = [], options: ChoiceOptions) {
    const activated = Array.from(activatedMap.keys());
    for (let i = 0; i < activated.length; i++) {
        const id = activated[i];
        const cMap = choiceMap.get(id);
        if (typeof cMap !== 'undefined') {
            const aRow = cMap.row;
            const aChoice = cMap.choice;
            if (localChoice && aChoice.id === localChoice.id) continue;
            const thisTmpScores = new SvelteMap<string, number>();
            const addCountSet = new Set<Choice | SelectableAddon>();
            const removeCountSet = new Set<Choice | SelectableAddon>();
            let isDiscounted = false;
            let isChanged = false;
            if (localChoice && localChoice.useDiscountCount && !localChoice.appliedDisChoices) localChoice.appliedDisChoices = [];
            for (let j = 0; j < aChoice.scores.length; j++) {
                const aScore = aChoice.scores[j];
                if (!aScore.isNotRecalculatable) {
                    const point = pointTypeMap.get(aScore.id);
                    if (typeof point !== 'undefined') {
                        if (localChoice && localChoice.discountOther && aScore.isChangeDiscount && aScore.isActive && typeof aScore.tmpDisScore !== 'undefined' && aChoice.id !== localChoice.id) {
                            const mul = aChoice.multipleUseVariable;
                            const count = localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable && localChoice.stackableDiscount && localChoice.discountCount ? localChoice.discountCount * localChoice.multipleUseVariable : localChoice.discountCount;
                            if (!localChoice.useDiscountCount || (localChoice.useDiscountCount && count && count > localChoice.appliedDisChoices!.length)) {
                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                    for (let k = mul - 1; k >= 0; k--) {
                                        if (aChoice.isActive) {
                                            if (point.belowZeroNotAllowed && point.startingSum + aScore.tmpDisScore < 0) {
                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                    aChoice.forcedActivated = false;
                                                    aChoice.numMultipleTimesMinus--;
                                                    selectedOneLess(aChoice, aRow, options);
                                                    aChoice.forcedActivated = true;
                                                } else {
                                                    selectedOneLess(aChoice, aRow, options);
                                                }
                                            } else {
                                                point.startingSum += aScore.tmpDisScore;
                                            }
                                        }
                                    }
                                    if (aChoice.isActive) {
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                    }
                                } else if (!aChoice.isSelectableMultiple) {
                                    if (point.belowZeroNotAllowed && point.startingSum + aScore.tmpDisScore < 0) {
                                        if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                        deselectObject(aChoice, aRow, options);
                                    } else {
                                        point.startingSum += aScore.tmpDisScore;
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                    }
                                }
                                isChanged = true;
                                if (aChoice.isActive) {
                                    aScore.appliedDiscount = true;
                                    isDiscounted = true;
                                }
                            }
                        }
                        if (!changedScores.has(aScore.idx)) {
                            const scoreEntries = tmpScores.size > 0 ? Array.from(tmpScores.entries()) : [[undefined, 0] as const];
                            for (let k = 0; k < scoreEntries.length; k++) {
                                const [tmpScoreId, tmpScore] = scoreEntries[k];
                                const tmpPoint = typeof tmpScoreId === 'string' ? pointTypeMap.get(tmpScoreId) : null;
                                if (typeof tmpScoreId === 'undefined' || tmpPoint) {
                                    if (aChoice.isActive && !aScore.isChanged) {
                                        const afterSelected = isWinningScore(aChoice, aScore);
                                        const tmpActivated: SvelteMap<string, ActivatedMap> = new SvelteMap(JSON.parse(JSON.stringify([...activatedMap])));
                                        if (localChoice) {
                                            tmpActivated.delete(localChoice.id);
                                            aRow.currentChoices -= 1;
                                            if (tmpPoint) tmpPoint.startingSum += tmpScore;
                                        } else if (tmpPoint) {
                                            tmpPoint.startingSum -= tmpScore;
                                        }
                                        const beforeSelected = isWinningScore(aChoice, aScore, tmpActivated);
                                        if (localChoice) {
                                            aRow.currentChoices += 1;
                                            if (tmpPoint) tmpPoint.startingSum -= tmpScore;
                                        } else if (tmpPoint) {
                                            tmpPoint.startingSum += tmpScore;
                                        }
                                        if (beforeSelected !== afterSelected) {
                                            if (!aScore.setValue) setScoreValue(point, aScore);
                                            let scoreVal = aScore.discountIsOn && typeof aScore.discountScore !== 'undefined' && aScore.appliedDiscount ? aScore.discountScore : aScore.value;
                                            scoreVal = point.allowFloat ? scoreVal : Math.floor(scoreVal);
                                            let isApplied = false;
                                            if (beforeSelected) {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (typeof aScore.isActiveMul !== 'undefined' && aScore.isActiveMul[l]) {
                                                            if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                                    aChoice.forcedActivated = false;
                                                                    aChoice.numMultipleTimesMinus--;
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                    aChoice.forcedActivated = true;
                                                                } else {
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                }
                                                            } else {
                                                                point.startingSum += scoreVal;
                                                                thisTmpScores.set(aScore.id, scoreVal);
                                                                aScore.isActiveMul[l] = false;
                                                                if (!isApplied) isApplied = true;
                                                            }
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (aScore.isActive) {
                                                        if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                            if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                                            deselectObject(aChoice, aRow, options);
                                                        } else {
                                                            point.startingSum += scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            delete aScore.isActive;
                                                            isApplied = true;
                                                        }
                                                    }
                                                }
                                                if (isApplied && aScore.discountIsOn && aScore.appliedDiscount && aScore.discountedFrom) {
                                                    for (let l = 0; l < aScore.discountedFrom.length; l++) {
                                                        const dcMap = choiceMap.get(aScore.discountedFrom[l]);
                                                        if (typeof dcMap !== 'undefined') {
                                                            const dChoice = dcMap.choice;
                                                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined' && dChoice.appliedDisChoices && dChoice.appliedDisChoices.indexOf(aChoice.id) !== -1) {
                                                                delete aScore.appliedDiscount;
                                                                removeCountSet.add(dChoice);
                                                                break;
                                                            } else {
                                                                delete aScore.appliedDiscount;
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                                if (aScore.setValue) delete aScore.setValue;
                                            } else {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    if (typeof aScore.isActiveMul === 'undefined') aScore.isActiveMul = [];
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (!aScore.isActiveMul[l]) {
                                                            if (point.belowZeroNotAllowed && point.startingSum + scoreVal < 0) {
                                                                if (aChoice.forcedActivated && aChoice.isActive) {
                                                                    aChoice.forcedActivated = false;
                                                                    aChoice.numMultipleTimesMinus--;
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                    aChoice.forcedActivated = true;
                                                                } else {
                                                                    selectedOneLess(aChoice, aRow, options);
                                                                }
                                                            } else {
                                                                point.startingSum -= scoreVal;
                                                                thisTmpScores.set(aScore.id, scoreVal);
                                                                aScore.isActiveMul[l] = true;
                                                                if (!isApplied) isApplied = true;
                                                            }
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (!aScore.isActive) {
                                                        if (point.belowZeroNotAllowed && point.startingSum - scoreVal < 0) {
                                                            if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                                            deselectObject(aChoice, aRow, options);
                                                        } else {
                                                            point.startingSum -= scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            aScore.isActive = true;
                                                            isApplied = true;
                                                        }
                                                    }
                                                }
                                                if (isApplied && aScore.discountIsOn && !aScore.appliedDiscount && aScore.discountedFrom) {
                                                    for (let l = 0; l < aScore.discountedFrom.length; l++) {
                                                        const dcMap = choiceMap.get(aScore.discountedFrom[l]);
                                                        if (typeof dcMap !== 'undefined') {
                                                            const dChoice = dcMap.choice;
                                                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                                                const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                                                                if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                                                if (count > dChoice.appliedDisChoices.length || dChoice.appliedDisChoices.indexOf(aChoice.id) !== -1) {
                                                                    aScore.appliedDiscount = true;
                                                                    addCountSet.add(dChoice);
                                                                    break;
                                                                }
                                                            } else {
                                                                aScore.appliedDiscount = true;
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            if (!isChanged) {
                                                isChanged = true;
                                            }
                                            changedScores.add(aScore.idx);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (isDiscounted && localChoice && localChoice.appliedDisChoices) {
                if (localChoice.appliedDisChoices.indexOf(aChoice.id) === -1) localChoice.appliedDisChoices.push(aChoice.id);
            }
            if (removeCountSet.size > 0) {
                removeCountSet.forEach((dChoice) => {
                    if (dChoice.appliedDisChoices) {
                        if (!dChoice.scores.some(score => score.appliedDiscount)) {
                            const index = dChoice.appliedDisChoices.indexOf(aChoice.id);
                            if (index !== -1) dChoice.appliedDisChoices.splice(index, 1);
                        }
                    }
                });
            }
            if (addCountSet.size > 0) {
                addCountSet.forEach((dChoice) => {
                    if (dChoice.appliedDisChoices) {
                        if (dChoice.appliedDisChoices.indexOf(aChoice.id) === -1) dChoice.appliedDisChoices.push(aChoice.id);
                    }
                });
            }
            if (isChanged) {
                scoreUpdate.length === 0 ? scoreUpdate.push(`Scores Updated On: ${aChoice.title}`) : scoreUpdate.push(`, ${aChoice.title}`);
                selectUpdateScore(aChoice, thisTmpScores, count + 1, changedScores, scoreUpdate, options);
            }
        }
    }
    if (count === 0) {
        if (scoreUpdate.length > 0 && !app.hideScoresUpdated) {
            const tempDiv = document.createElement('div');
    
            tempDiv.innerHTML = scoreUpdate.join('');
            snackbarVariables.labelText = tempDiv.textContent || '';
            snackbarVariables.isOpen = true;
        }
        scoreUpdate.splice(0);
    }
}

export function activateTempChoices(options: ChoiceOptions) {
    let isActivated = false;
    Array.from(tmpActivatedMap.entries()).forEach(([id, val]) => {
        const cMap = choiceMap.get(id);
        if (typeof cMap !== 'undefined') {
            const aRow = cMap.row;
            const aChoice = cMap.choice;
            if (!aChoice.isActive) {
                activateObject(aChoice, aRow, false, options);
                if (aChoice.isActive) {
                    tmpActivatedMap.delete(id);
                    isActivated = true;
                    if (!val.isAllowDeselect) aChoice.forcedActivated = true;
                }
            }
        }
    });
    if (isActivated) activateTempChoices(options);
    checkDynamicRequirements();
}

function getReselectDepthLimit(): number {
    const parsedDepth = Number(app.reselectDepth);
    if (Number.isFinite(parsedDepth)) {
        return Math.max(0, Math.floor(parsedDepth));
    }
    return defaultReselectDepth;
}

function getDeselectConfirmText(localChoice: Choice | SelectableAddon): string {
    if (typeof localChoice.wordPromptTextDeselect !== 'undefined') return localChoice.wordPromptTextDeselect;
    if (typeof localChoice.wordPromptText !== 'undefined') return localChoice.wordPromptText;
    return '';
}

function canManuallyInteractWithChoice(localChoice: Choice | SelectableAddon, localRow: Row): boolean {
    return checkRequirements(localChoice.requireds) && checkAllScriptRequirements(localChoice) && !localRow.isInfoRow && !localChoice.isNotSelectable;
}

function moveMultiChoiceTowardsValue(localChoice: Choice | SelectableAddon, localRow: Row, targetValue: number, options: ChoiceOptions): void {
    if (!localChoice.isSelectableMultiple || typeof localChoice.multipleUseVariable !== 'number') return;

    let safety = 0;
    while (localChoice.multipleUseVariable !== targetValue) {
        if (!canManuallyInteractWithChoice(localChoice, localRow)) break;

        const previousValue = localChoice.multipleUseVariable;
        if (previousValue < targetValue) {
            selectedOneMore(localChoice, localRow, options);
        } else {
            selectedOneLess(localChoice, localRow, options);
        }

        if (localChoice.multipleUseVariable === previousValue) break;

        safety += 1;
        if (safety > 1000) break;
    }
}

function getReselectTargets(localChoice: Choice | SelectableAddon): {
    choice: Choice | SelectableAddon,
    row: Row,
    targetValue: number
}[] {
    if (!localChoice.reselectChoices || !localChoice.reselectTargets) return [];

    const targets: {
        choice: Choice | SelectableAddon,
        row: Row,
        targetValue: number
    }[] = [];
    const seenChoiceIds = new Set<string>();
    const seenGroupIds = new Set<string>();
    const parts = localChoice.reselectTargets.split(',');

    for (let i = 0; i < parts.length; i++) {
        const part = parts[i].trim();
        if (!part) continue;

        const choiceMatch = part.match(/^\[\s*\/(.+)\/\s*\]$/);
        if (choiceMatch) {
            const choiceId = choiceMatch[1].trim();
            if (!choiceId || choiceId === localChoice.id || seenChoiceIds.has(choiceId)) continue;

            const cMap = choiceMap.get(choiceId);
            if (typeof cMap === 'undefined' || !cMap.choice.isActive) continue;

            seenChoiceIds.add(choiceId);
            targets.push({
                choice: cMap.choice,
                row: cMap.row,
                targetValue: cMap.choice.isSelectableMultiple && typeof cMap.choice.multipleUseVariable === 'number' ? cMap.choice.multipleUseVariable : 1
            });
            continue;
        }

        const groupMatch = part.match(/^\(\s*\/(.+)\/\s*\)$/);
        if (!groupMatch) continue;

        const groupId = groupMatch[1].trim();
        if (!groupId || seenGroupIds.has(groupId)) continue;

        seenGroupIds.add(groupId);
        const groupData = groupMap.get(groupId);
        if (typeof groupData === 'undefined') continue;

        for (let j = 0; j < groupData.elements.length; j++) {
            const choiceId = groupData.elements[j];
            if (!choiceId || choiceId === localChoice.id || seenChoiceIds.has(choiceId)) continue;

            const cMap = choiceMap.get(choiceId);
            if (typeof cMap === 'undefined' || !cMap.choice.isActive) continue;

            seenChoiceIds.add(choiceId);
            targets.push({
                choice: cMap.choice,
                row: cMap.row,
                targetValue: cMap.choice.isSelectableMultiple && typeof cMap.choice.multipleUseVariable === 'number' ? cMap.choice.multipleUseVariable : 1
            });
        }
    }

    return targets;
}

type ReselectTrigger = 'select' | 'deselect';

function shouldRunReselectForTrigger(localChoice: Choice | SelectableAddon, trigger: ReselectTrigger): boolean {
    if (!localChoice.reselectChoices || !localChoice.reselectTargets) return false;

    const hasTriggerConfig = typeof localChoice.reselectOnSelect !== 'undefined'
        || typeof localChoice.reselectOnDeselect !== 'undefined'
        || !!localChoice.varExpressions?.reselectOnSelect
        || !!localChoice.varExpressions?.reselectOnDeselect;

    // Legacy compatibility: old projects without trigger fields continue to
    // reselect on select only.
    if (!hasTriggerConfig) return trigger === 'select';
    if (trigger === 'select') return !!localChoice.reselectOnSelect;
    return !!localChoice.reselectOnDeselect;
}

function reselectListedChoices(localChoice: Choice | SelectableAddon, options: ChoiceOptions, trigger: ReselectTrigger): void {
    if (!localChoice.reselectChoices || !localChoice.reselectTargets) return;
    if (!shouldRunReselectForTrigger(localChoice, trigger)) return;

    const nextDepth = (options.reselectChainDepth ?? 0) + 1;
    const depthLimit = getReselectDepthLimit();
    if (depthLimit <= 0 || nextDepth > depthLimit) return;

    const targets = getReselectTargets(localChoice);
    if (targets.length === 0) return;

    const reselectOptions: ChoiceOptions = {
        ...options,
        isOverDlg: false,
        isOverImg: false,
        reselectChainDepth: nextDepth
    };

    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        if (target.choice.isSelectableMultiple && typeof target.choice.multipleUseVariable === 'number') {
            moveMultiChoiceTowardsValue(target.choice, target.row, 0, reselectOptions);
        } else if (target.choice.isActive && canManuallyInteractWithChoice(target.choice, target.row)) {
            activateObject(target.choice, target.row, true, reselectOptions);
        }
    }

    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        if (target.choice.isSelectableMultiple && typeof target.choice.multipleUseVariable === 'number') {
            moveMultiChoiceTowardsValue(target.choice, target.row, target.targetValue, reselectOptions);
        } else if (target.targetValue !== 0 && !target.choice.isActive && canManuallyInteractWithChoice(target.choice, target.row)) {
            activateObject(target.choice, target.row, true, reselectOptions);
        }
    }
}

export function deselectObject(localChoice: Choice | SelectableAddon, localRow: Row, options: ChoiceOptions) {
    resolveVarExpressions(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    const pointCheck = checkPoints(localChoice, false);
    const addonCheck = isChoice ? checkAddons(localChoice as Choice, localRow, options) : true;
    if (pointCheck && addonCheck) {
        const deselectProcess = () => {
            const tmpScores = new SvelteMap<string, number>();
            let countSet = new Set<Choice | SelectableAddon>();
            for (let i = 0; i < localChoice.scores.length; i++) {
                const score = localChoice.scores[i];
                if (score.isActive) {
                    const point = pointTypeMap.get(score.id);
                    if (typeof point !== 'undefined') {
                        let val = score.value;
                        if (score.discountIsOn && typeof score.discountScore !== 'undefined' && score.appliedDiscount) {
                            if (score.discountedFrom && score.discountedFrom.length > 0) {
                                for (let j = 0; j < score.discountedFrom.length; j++) {
                                    const cMap = choiceMap.get(score.discountedFrom[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const dChoice = cMap.choice;
                                        if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined' && dChoice.appliedDisChoices && dChoice.appliedDisChoices.length > 0) {
                                            countSet.add(dChoice);
                                            break;
                                        }
                                    }
                                }
                            }
                            val = score.discountScore;
                        }
                        val = point.allowFloat ? val : Math.floor(val);
                        point.startingSum += val;
                        let tmpScore = tmpScores.get(score.id);
                        if (typeof tmpScore !== 'undefined') {
                            tmpScores.set(score.id, -val + tmpScore);
                        } else {
                            tmpScores.set(score.id, -val);
                        }
                        delete score.isActive;
                        delete score.setValue;
                        delete score.appliedDiscount
                    }
                } else {
                    delete score.setValue;
                    delete score.appliedDiscount;
                }
            }
            if (countSet.size > 0) {
                countSet.forEach((dChoice) => {
                    if (dChoice.appliedDisChoices) {
                        const index = dChoice.appliedDisChoices.indexOf(localChoice.id);
                        if (index !== -1) dChoice.appliedDisChoices.splice(index, 1);
                    }
                });
            }
            if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
                if (localChoice.isActivateRandom && typeof localChoice.activatedRandom !== 'undefined') {
                    for (let i = 0; i < localChoice.activatedRandom.length; i++) {
                        const cMap = choiceMap.get(localChoice.activatedRandom[i]);
                        if (typeof cMap !== 'undefined') {
                            const fRow = cMap.row;
                            const fChoice = cMap.choice;
                            deselectForceActivate(localChoice, fChoice, fRow, 0, options);
                        }
                    }
                    delete localChoice.activatedRandom;
                } else {
                    const list = localChoice.activateThisChoice.split(',');
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i].split('/ON#');
                        const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                        const cMap = choiceMap.get(item[0]);
                        if (typeof cMap !== 'undefined') {
                            const fRow = cMap.row;
                            const fChoice = cMap.choice;
                            deselectForceActivate(localChoice, fChoice, fRow, forceNum, options);
                        } else {
                            const groupData = groupMap.get(item[0]);
                            if (typeof groupData !== 'undefined') {
                                const groupEle = groupData.elements;
                                for (let j = 0; j < groupEle.length; j++) {
                                    const cMap = choiceMap.get(groupEle[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const fRow = cMap.row;
                                        const fChoice = cMap.choice;
                                        deselectForceActivate(localChoice, fChoice, fRow, forceNum, options);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (localChoice.discountOther) {
                if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                    if (typeof localChoice.discountPointTypes === 'undefined') localChoice.discountPointTypes = [];
                    if (localChoice.isDisChoices) {
                        const dList = new Set<string>();
                        if (typeof localChoice.discountRows !== 'undefined') {
                            for (let i = 0; i < localChoice.discountRows.length; i++) {
                                const dRow = rowMap.get(localChoice.discountRows[i]);
                                if (typeof dRow !== 'undefined') {
                                    for (let j = 0; j < dRow.objects.length; j++) {
                                        const dChoice = dRow.objects[j];
                                        deselectDiscount(localChoice, dChoice);
                                        dList.add(dChoice.id);
                                    }
                                }
                            }
                        }
                        if (typeof localChoice.discountChoices !== 'undefined') {
                            for (let i = 0; i < localChoice.discountChoices.length; i++) {
                                if (!dList.has(localChoice.discountChoices[i])) {
                                    const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                    if (typeof cMap !== 'undefined') {
                                        deselectDiscount(localChoice, cMap.choice);
                                    }
                                }
                            }
                        }
                    } else {
                        if (typeof localChoice.discountGroups !== 'undefined') {
                            for (let i = 0; i < localChoice.discountGroups.length; i++) {
                                const groupData = groupMap.get(localChoice.discountGroups[i]);
                                if (typeof groupData !== 'undefined') {
                                    for (let j = 0; j < groupData.elements.length; j++) {
                                        const cMap = choiceMap.get(groupData.elements[j]);
                                        if (typeof cMap !== 'undefined') {
                                            deselectDiscount(localChoice, cMap.choice);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            
            localChoice.isActive = false;
            if (isChoice) localRow.currentChoices -= 1;
            activatedMap.delete(localChoice.id);
            if (localChoice.playSfxOnDeselect && localChoice.sfxOnDeselectId) {
                playSoundEffect(localChoice.sfxOnDeselectId);
            }
            Array.from(activatedMap.entries()).forEach(([id, val]) => {
                const cMap = choiceMap.get(id);
                if (typeof cMap !== 'undefined') {
                    const aRow = cMap.row;
                    const aChoice = cMap.choice;
                    if (aChoice.id !== localChoice.id) {
                        if (!checkRequirements(aChoice.requireds)) {
                            if (aChoice.forcedActivated) {
                                delete aChoice.forcedActivated;
                                tmpActivatedMap.set(aChoice.id, {multiple: val.multiple});
                            }
                            if (val.multiple === 0) {
                                if (aChoice.isActive) {
                                    deselectObject(aChoice, aRow, options);
                                }
                            } else if (val.multiple > 0) {
                                for (let i = 0; i < val.multiple; i++) {
                                    if (aChoice.isActive) {
                                        selectedOneLess(aChoice, aRow, options);
                                    }
                                }
                            }
                        }
                    }
                }
            });
            if (localChoice.multiplyPointtypeIsOnCheck && typeof localChoice.pointTypeToMultiply !== 'undefined') {
                let idx = 0;
                for (let i = 0; i < localChoice.pointTypeToMultiply.length; i++) {
                    let point = pointTypeMap.get(localChoice.pointTypeToMultiply[i]);
                    if (typeof point !== 'undefined') {
                        for (let j = mdObjects.length - 1; j >= 0; j--) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtMultiply[i].value;
                            }
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtDivide[i].value;
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                point.startingSum = mdChoice.startingSumAtSet[i].value;
                            }
                            if (mdChoice.id === localChoice.id) {
                                idx = j;
                                break;
                            }
                        }
                        for (let j = idx + 1;  j < mdObjects.length; j++) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                mdChoice.startingSumAtMultiply[i].value = point.startingSum;
                                point.startingSum *= mdChoice.startingSumAtMultiply[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            } 
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                mdChoice.startingSumAtDivide[i].value = point.startingSum;
                                point.startingSum /= mdChoice.startingSumAtDivide[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                mdChoice.startingSumAtSet[i].value = point.startingSum;
                                point.startingSum = mdChoice.startingSumAtSet[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                        }
                    }
                }
                delete localChoice.multiplyPointtypeIsOnCheck;
                delete localChoice.startingSumAtMultiply;
                if (!localChoice.dividePointtypeIsOnCheck && !localChoice.setPointtypeIsOnCheck) mdObjects.splice(idx, 1);
            }
            if (localChoice.dividePointtypeIsOnCheck && typeof localChoice.pointTypeToDivide !== 'undefined') {
                let idx = 0;
                for (let i = 0; i < localChoice.pointTypeToDivide.length; i++) {
                    let point = pointTypeMap.get(localChoice.pointTypeToDivide[i]);
                    if (typeof point !== 'undefined') {
                        for (let j = mdObjects.length - 1; j >= 0; j--) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtMultiply[i].value;
                            }
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtDivide[i].value;
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                point.startingSum = mdChoice.startingSumAtSet[i].value;
                            }
                            if (mdChoice.id === localChoice.id) {
                                idx = j;
                                break;
                            }
                        }
                        for (let j = idx + 1;  j < mdObjects.length; j++) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                mdChoice.startingSumAtMultiply[i].value = point.startingSum;
                                point.startingSum *= mdChoice.startingSumAtMultiply[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                mdChoice.startingSumAtDivide[i].value = point.startingSum;
                                point.startingSum /= mdChoice.startingSumAtDivide[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                mdChoice.startingSumAtSet[i].value = point.startingSum;
                                point.startingSum = mdChoice.startingSumAtSet[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                        }
                    }
                }
                delete localChoice.dividePointtypeIsOnCheck;
                delete localChoice.startingSumAtDivide;
                if (!localChoice.setPointtypeIsOnCheck) mdObjects.splice(idx, 1);
            }
            if (localChoice.setPointtypeIsOnCheck && typeof localChoice.pointTypeToSet !== 'undefined') {
                let idx = 0;
                for (let i = 0; i < localChoice.pointTypeToSet.length; i++) {
                    let point = pointTypeMap.get(localChoice.pointTypeToSet[i]);
                    if (typeof point !== 'undefined') {
                        for (let j = mdObjects.length - 1; j >= 0; j--) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                let val = mdChoice.startingSumAtMultiply[i].value * mdChoice.startingSumAtMultiply[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtMultiply[i].value;
                            }
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                let val = mdChoice.startingSumAtDivide[i].value / mdChoice.startingSumAtDivide[i].calcVal;
                                val = point.allowFloat ? val : Math.floor(val);
                                point.startingSum -= val;
                                point.startingSum += mdChoice.startingSumAtDivide[i].value;
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                point.startingSum = mdChoice.startingSumAtSet[i].value;
                            }
                            if (mdChoice.id === localChoice.id) {
                                idx = j;
                                break;
                            }
                        }
                        for (let j = idx + 1;  j < mdObjects.length; j++) {
                            let mdChoice = mdObjects[j];
                            if (mdChoice.multiplyPointtypeIsOnCheck && typeof mdChoice.startingSumAtMultiply !== 'undefined') {
                                mdChoice.startingSumAtMultiply[i].value = point.startingSum;
                                point.startingSum *= mdChoice.startingSumAtMultiply[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                            if (mdChoice.dividePointtypeIsOnCheck && typeof mdChoice.startingSumAtDivide !== 'undefined') {
                                mdChoice.startingSumAtDivide[i].value = point.startingSum;
                                point.startingSum /= mdChoice.startingSumAtDivide[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                            if (mdChoice.setPointtypeIsOnCheck && typeof mdChoice.startingSumAtSet !== 'undefined') {
                                mdChoice.startingSumAtSet[i].value = point.startingSum;
                                point.startingSum = mdChoice.startingSumAtSet[i].calcVal;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                        }
                    }
                }
                delete localChoice.setPointtypeIsOnCheck;
                delete localChoice.startingSumAtSet;
                mdObjects.splice(idx, 1);
            }
            if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                for (let i = 0; i < localChoice.changedVariables.length; i++) {
                    const variable = variableMap.get(localChoice.changedVariables[i]);
                    if (typeof variable !== 'undefined') {
                        if (localChoice.changeType === '1') {
                            variable.isTrue = false;
                            variable.boolValue = false;
                        } else if (localChoice.changeType === '2') {
                            variable.isTrue = true;
                            variable.boolValue = true;
                        } else if (localChoice.changeType === '3') {
                            variable.isTrue = !variable.isTrue;
                            variable.boolValue = variable.isTrue;
                        }
                    }
                }
            }
            processVariableModifications(localChoice, true);
            if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                    const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                    if (typeof aRow !== 'undefined') {
                        aRow.allowedChoices -= localChoice.numbAddToAllowChoice;
                        if (aRow.allowedChoices >= 0 && aRow.currentChoices >= aRow.allowedChoices) {
                            for (let j = 0; j < aRow.objects.length; j++) {
                                const thisChoice = aRow.objects[j];
                                if (thisChoice.isActive) {
                                    if (!thisChoice.forcedActivated) {
                                        if (thisChoice.isSelectableMultiple) {
                                            let counter = thisChoice.multipleUseVariable;
                                            for (let k = 0; k < counter; k++) {
                                                selectedOneLess(thisChoice, aRow, options);
                                            }
                                        } else {
                                            deselectObject(thisChoice, aRow, options);
                                        }
                                    }
                                }    
                                if (aRow.allowedChoices >= aRow.currentChoices) {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
            if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
                const word = wordMap.get(localChoice.idOfTheTextfieldWord);
                if (typeof word !== 'undefined') {
                    word.replaceText = typeof localChoice.wordChangeDeselect === 'undefined' ? '' : localChoice.wordChangeDeselect;
                }
            }
            if (localChoice.isImageUpload) {
                if (typeof localChoice.defaultImage !== 'undefined') localChoice.image = localChoice.defaultImage;
            }
            if (localChoice.backpackBtnRequirement) {
                if (typeof app.btnBackpackIsOn !== 'undefined') {
                    app.btnBackpackIsOn -= 1;
                }
            }
            if (localChoice.showAllAddons) {
                if (typeof app.showAllAddons !== 'undefined') {
                    app.showAllAddons -= 1;
                }
            }
            if (localChoice.changeBackground) {
                if (localChoice.changeBgImage) {
                    if (typeof app.bgImageStack !== 'undefined') {
                        const idx = app.bgImageStack.findIndex(item => item.id === localChoice.id);
                        if (idx !== -1) app.bgImageStack.splice(idx, 1);
                        const leng = app.bgImageStack.length;
                        if (leng > 0) {
                            app.styling.backgroundImage = app.bgImageStack[leng - 1].data;
                        } else {
                            app.styling.backgroundImage = app.defaultBgImage || '';
                            delete app.bgImageStack;
                        }
                    }
                } else {
                    if (typeof localChoice.changedBgColorCode !== 'undefined') {
                        if (typeof app.bgColorStack !== 'undefined') {
                            const idx = app.bgColorStack.findIndex(item => item.id === localChoice.id);
                            if (idx !== -1) app.bgColorStack.splice(idx, 1);
                            const leng = app.bgColorStack.length;
                            if (leng > 0) {
                                app.styling.backgroundColor = app.bgColorStack[leng - 1].data;
                            } else {
                                app.styling.backgroundColor = app.defaultBgColor || '#FFFFFFFF';
                                delete app.bgColorStack;
                            }
                        }
                    }
                }
            }
            
            if (localChoice.changePointBar) {
                if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                    if (typeof app.barBgColorStack !== 'undefined') {
                        const idx = app.barBgColorStack.findIndex(item => item.id === localChoice.id);
                        if (idx !== -1) app.barBgColorStack.splice(idx, 1);
                        const leng = app.barBgColorStack.length;
                        if (leng > 0) {
                            app.styling.barBackgroundColor = app.barBgColorStack[leng - 1].data;
                        } else {
                            app.styling.barBackgroundColor = app.defaultBarBgColor || '#FFFFFFFF';
                            delete app.barBgColorStack;
                        }
                    }
                }
                if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                    if (typeof app.barIconColorStack !== 'undefined') {
                        const idx = app.barIconColorStack.findIndex(item => item.id === localChoice.id);
                        if (idx !== -1) app.barIconColorStack.splice(idx, 1);
                        const leng = app.barIconColorStack.length;
                        if (leng > 0) {
                            app.styling.barIconColor = app.barIconColorStack[leng - 1].data;
                        } else {
                            app.styling.barIconColor = app.defaultBarIconColor || '#0000008A';
                            delete app.barIconColorStack;
                        }
                    }
                }
                if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                    if (typeof app.barTextColorStack !== 'undefined') {
                        const idx = app.barTextColorStack.findIndex(item => item.id === localChoice.id);
                        if (idx !== -1) app.barTextColorStack.splice(idx, 1);
                        const leng = app.barTextColorStack.length;
                        if (leng > 0) {
                            app.styling.barTextColor = app.barTextColorStack[leng - 1].data;
                        } else {
                            app.styling.barTextColor = app.defaultBarIconColor || '#000000';
                            delete app.barTextColorStack;
                        }
                    }
                }
            }
            if (localChoice.changeTemplates) {
                if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                    const list = localChoice.changeTemplatesList.split(',');
                    
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i];
                        const cMap = choiceMap.get(item);
                        if (typeof cMap !== 'undefined') {
                            const tChoice = cMap.choice;
                            revertTemplate(tChoice, localChoice.id);
                            if (localChoice.changeAddonTemplate) {
                                for (let j = 0; j < tChoice.addons.length; j++) {
                                    const tAddon = tChoice.addons[j];
                                    revertTemplate(tAddon, localChoice.id);
                                }
                            }
                            continue;
                        }
                        const tRow = rowMap.get(item);
                        if (typeof tRow !== 'undefined') {
                            revertTemplate(tRow, localChoice.id);
                            continue;
                        }
                        const groupData = groupMap.get(item);
                        if (typeof groupData !== 'undefined') {
                            const groupRowEle = groupData.rowElements;
                            for (let j = 0; j < groupRowEle.length; j++) {
                                const gtRow = rowMap.get(groupRowEle[j]);
                                if (typeof gtRow !== 'undefined') {
                                    revertTemplate(gtRow, localChoice.id);
                                }
                            }
                            const groupEle = groupData.elements;                                    
                            for (let j = 0; j < groupEle.length; j++) {
                                const gcMap = choiceMap.get(groupEle[j]);
                                if (typeof gcMap !== 'undefined') {
                                    const gtChoice = gcMap.choice;
                                    revertTemplate(gtChoice, localChoice.id);
                                    if (localChoice.changeAddonTemplate) {
                                        for (let k = 0; k < gtChoice.addons.length; k++) {
                                            const gtAddon = gtChoice.addons[k];
                                            revertTemplate(gtAddon, localChoice.id);
                                        }
                                    }
                                }
                            }
                            continue;
                        }
                    }
                }
            }
            if (localChoice.changeWidth) {
                if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                    const list = localChoice.changeWidthList.split(',');
                    
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i];
                        const cMap = choiceMap.get(item);
                        if (typeof cMap !== 'undefined') {
                            const tChoice = cMap.choice;
                            revertWidth(tChoice, localChoice.id);
                            continue;
                        }
                        const tRow = rowMap.get(item);
                        if (typeof tRow !== 'undefined') {
                            revertWidth(tRow, localChoice.id);
                            continue;
                        }
                        const groupData = groupMap.get(item);
                        if (typeof groupData !== 'undefined') {
                            const groupRowEle = groupData.rowElements;
                            for (let j = 0; j < groupRowEle.length; j++) {
                                const gtRow = rowMap.get(groupRowEle[j]);
                                if (typeof gtRow !== 'undefined') {
                                    revertWidth(gtRow, localChoice.id);
                                }
                            }
                            const groupEle = groupData.elements;                                    
                            for (let j = 0; j < groupEle.length; j++) {
                                const gcMap = choiceMap.get(groupEle[j]);
                                if (typeof gcMap !== 'undefined') {
                                    const gtChoice = gcMap.choice;
                                    revertWidth(gtChoice, localChoice.id);
                                }
                            }
                            continue;
                        }
                    }
                }
            }
            if (localChoice.setBgmIsOn && musicPlayer) {
                if (localChoice.bgmId) {
                    bgmVariables.bgmIsPlaying = false;
                    playBgm(localChoice, localChoice.bgmId, 0);
                }
            }
            if (localChoice.muteBgm && musicPlayer) {
                const player = get(musicPlayer);
                app.isMute = false;
                if (player && typeof player.unMute === 'function') {
                    player.unMute();
                }
            }
            if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
                for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                    const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                    if (typeof hRow !== 'undefined') {
                        for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                            switch (localChoice.hiddenContentsType[j]) {
                                case '1':
                                    delete hRow.objectTitleRemoved;
                                    break;
                                case '2':
                                    delete hRow.objectImageRemoved;
                                    break;
                                case '3':
                                    delete hRow.objectTextRemoved;
                                    break;
                                case '4':
                                    delete hRow.objectScoreRemoved;
                                    break;
                                case '5':
                                    delete hRow.objectRequirementRemoved;
                                    break;
                                case '6':
                                    delete hRow.addonTitleRemoved;
                                    break;
                                case '7':
                                    delete hRow.addonImageRemoved;
                                    break;
                                case '8':
                                    delete hRow.addonTextRemoved;
                                    break;
                                default:
                                    break;
                            }
                        }
                    }
                }
            }
            delete localChoice.tempSlots;
            applyBatchModificationList(
                localChoice.batchModificationIdsOnDeselect,
                localChoice.batchModificationsRandomIsOnDeselect,
                localChoice.batchModificationsRandomCountDeselect,
                tmpScores
            );
            deselectUpdateScore(localChoice, tmpScores, 0, undefined, undefined, options);
            activateTempChoices(options);
            delete localChoice.appliedDisChoices;
            if (localChoice.isAutoActive) tmpActivatedMap.set(localChoice.id, {multiple: 0});
            if (!localChoice.isActive && localChoice.deselectParent && localChoice.parentId) {
                const pMap = choiceMap.get(localChoice.parentId);
                if (typeof pMap !== 'undefined') {
                    const pChoice = pMap.choice;
                    if (pChoice.isActive) {
                        if (pChoice.isSelectableMultiple && pChoice.isMultipleUseVariable) {
                            const pNum = pChoice.multipleUseVariable;
                            for (let i = 0; i < Math.abs(pNum); i++) {
                                if (pNum > 0) {
                                    selectedOneLess(pChoice, localRow, options);
                                } else {
                                    selectedOneMore(pChoice, localRow, options);
                                }
                            }
                        } else {
                            deselectObject(pChoice, localRow, options);
                        }
                    }
                }
            }
            reselectListedChoices(localChoice, options, 'deselect');
        }
        if (localChoice.isSelectDelayed && typeof localChoice.selectDelayTime !== 'undefined' && !localChoice.selectDelayTimer) {
            localChoice.selectDelayTimer = window.setTimeout(() => {
                if (localChoice.customTextfieldIsOn && !options.isOverDlg) {
                    wordDialog.choice = localChoice;
                    wordDialog.row = localRow;
                    wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                    wordDialog.isWord = true;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.isDeselect = true;
                    wordDialog.cFunc = (e, wordText) => {
                        if (e.detail.action === 'deselect') {
                            options.isOverDlg = true;
                            deselectObject(localChoice, localRow, options);
                        } else if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.choice.idOfTheTextfieldWord) {
                            if (wordDialog.isWord) {
                                wordDialog.choice.wordChangeSelect = wordText;
                                const word = wordMap.get(wordDialog.choice.idOfTheTextfieldWord);
                                if (typeof word !== 'undefined') {
                                    word.replaceText = wordDialog.choice.wordChangeSelect || '';
                                }
                            }
                            options.isOverDlg = true;
                        }
                        delete wordDialog.isDeselect;
                    }
                    return;
                }
                if (localChoice.confirmOnDeselect && !options.isOverDlg) {
                    wordDialog.choice = localChoice;
                    wordDialog.row = localRow;
                    wordDialog.context = getDeselectConfirmText(localChoice);
                    wordDialog.isWord = false;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.cFunc = (e) => {
                        if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                            options.isOverDlg = true;
                            deselectObject(wordDialog.choice, wordDialog.row, options);
                        }
                    }
                    return;
                }
            
                if (localChoice.isImageUpload && !options.isOverImg) {
                    imgDialog.currentDialog = 'appImageUpload';
                    imgDialog.data = localChoice;
                    imgDialog.imgProp = 'image';
                    imgDialog.isDeselect = true;
                    imgDialog.cFunc = (e) => {
                        if (e.detail.action === 'deselect') {
                            options.isOverImg = true;
                            deselectObject(localChoice, localRow, options);
                        }
                        delete imgDialog.isDeselect;
                    }
                    return;
                }
                if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                    if (localChoice.isFadeTransition) {
                        if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                            app.fadeTransitionColor = '000000FF';
                        } else {
                            app.fadeTransitionColor = localChoice.fadeTransitionColor;
                        }
                        if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                            app.fadeTransitionTime = 0.25;
                        } else {
                            app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                        }
                        app.fadeTransitionIsOn = true;
                        window.setTimeout(() => {
                            if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                            }
                            app.fadeTransitionIsOn = false;
                            deselectProcess();
                        }, app.fadeTransitionTime * 1000);
                    } else {
                        deselectProcess();
                    }
                }
                if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                    options.linkedObjects.splice(0);
                }
                localChoice.selectDelayTimer = 0;
                delete localChoice.selectDelayTimer;
            }, localChoice.selectDelayTime);
        } else {
            if (localChoice.customTextfieldIsOn && !options.isOverDlg) {
                wordDialog.choice = localChoice;
                wordDialog.row = localRow;
                wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                wordDialog.prevText = localChoice.wordChangeSelect || '';
                wordDialog.isWord = true;
                wordDialog.currentDialog = 'dlgCommon';
                wordDialog.isDeselect = true;
                wordDialog.cFunc = (e, wordText) => {
                    if (e.detail.action === 'deselect') {
                        options.isOverDlg = true;
                        deselectObject(localChoice, localRow, options);
                    } else if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.choice.idOfTheTextfieldWord) {
                        if (wordDialog.isWord) {
                            wordDialog.choice.wordChangeSelect = wordText;
                            const word = wordMap.get(wordDialog.choice.idOfTheTextfieldWord);
                            if (typeof word !== 'undefined') {
                                word.replaceText = wordDialog.choice.wordChangeSelect || '';
                            }
                        }
                        options.isOverDlg = true;
                    }
                    delete wordDialog.isDeselect;
                }
                return;
            }
            if (localChoice.confirmOnDeselect && !options.isOverDlg) {
                wordDialog.choice = localChoice;
                wordDialog.row = localRow;
                wordDialog.context = getDeselectConfirmText(localChoice);
                wordDialog.isWord = false;
                wordDialog.currentDialog = 'dlgCommon';
                wordDialog.cFunc = (e) => {
                    if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                        options.isOverDlg = true;
                        deselectObject(wordDialog.choice, wordDialog.row, options);
                    }
                }
                return;
            }
            
            if (localChoice.isImageUpload && !options.isOverImg) {
                imgDialog.currentDialog = 'appImageUpload';
                imgDialog.data = localChoice;
                imgDialog.imgProp = 'image';
                imgDialog.isDeselect = true;
                imgDialog.cFunc = (e) => {
                    if (e.detail.action === 'deselect') {
                        options.isOverImg = true;
                        deselectObject(localChoice, localRow, options);
                    }
                    delete imgDialog.isDeselect;
                }
                return;
            }
            if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                if (localChoice.isFadeTransition) {
                    if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                        app.fadeTransitionColor = '000000FF';
                    } else {
                        app.fadeTransitionColor = localChoice.fadeTransitionColor;
                    }
                    if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                        app.fadeTransitionTime = 0.25;
                    } else {
                        app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                    }
                    app.fadeTransitionIsOn = true;
                    window.setTimeout(() => {
                        if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                            app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                        }
                        app.fadeTransitionIsOn = false;
                        deselectProcess();
                    }, app.fadeTransitionTime * 1000);
                } else {
                    deselectProcess();
                }
            }
            if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                options.linkedObjects.splice(0);
            }
        }
    }
}

export function selectObject(localChoice: Choice | SelectableAddon, localRow: Row, options: ChoiceOptions) {
    resolveVarExpressions(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    let selectable = true;
    if (isChoice && localRow.allowedChoices >= 0 && localRow.currentChoices >= localRow.allowedChoices) {
        let count = 0;
        for (let i = 0; i < localRow.objects.length; i++) {
            const thisChoice = localRow.objects[i];
            if (thisChoice.isActive) {
                if (!thisChoice.forcedActivated && !thisChoice.selectOnce) {
                    if (thisChoice.isSelectableMultiple) {
                        let counter = thisChoice.multipleUseVariable;
                        for (let j = 0; j < counter; j++) {
                            selectedOneLess(thisChoice, localRow, options);
                        }
                    } else {
                        activateObject(thisChoice, localRow, false, options);
                    }
                    break;
                } else {
                    count++;
                }
            }
        }
        if (count >= localRow.allowedChoices) {
            selectable = false;
        }
    }
    if (selectable) {
        const pointCheck = checkPoints(localChoice, true);
        if (pointCheck) {
            const winningScores = getWinningScoreSetForSelection(localChoice, true);
            const selectProcess = () => {
                const tmpScores = new SvelteMap<string, number>();
                localChoice.isActive = true;
                activatedMap.set(localChoice.id, {multiple: 0});
                if (isChoice) localRow.currentChoices += 1;
                if (localChoice.playSfxOnSelect && localChoice.sfxOnSelectId) {
                    playSoundEffect(localChoice.sfxOnSelectId);
                }
                if (localChoice.discountOther) {
                    if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                        if (localChoice.isDisChoices) {
                            const dList = new Set<string>();
                            if (typeof localChoice.discountRows !== 'undefined') {
                                for (let i = 0; i < localChoice.discountRows.length; i++) {
                                    const dRow = rowMap.get(localChoice.discountRows[i]);
                                    if (typeof dRow !== 'undefined') {
                                        for (let j = 0; j < dRow.objects.length; j++) {
                                            const dChoice = dRow.objects[j];
                                            selectDiscount(localChoice, dChoice);
                                            dList.add(dChoice.id);
                                        }
                                    }
                                }
                            }
                            if (typeof localChoice.discountChoices !== 'undefined') {
                                for (let i = 0; i < localChoice.discountChoices.length; i++) {
                                    if (!dList.has(localChoice.discountChoices[i])) {
                                        const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                        if (typeof cMap !== 'undefined') {
                                            selectDiscount(localChoice, cMap.choice);
                                        }
                                    }
                                }
                            }
                        } else {
                            if (typeof localChoice.discountGroups !== 'undefined') {
                                for (let i = 0; i < localChoice.discountGroups.length; i++) {
                                    const groupData = groupMap.get(localChoice.discountGroups[i]);
                                    if (typeof groupData !== 'undefined') {
                                        for (let j = 0; j < groupData.elements.length; j++) {
                                            const cMap = choiceMap.get(groupData.elements[j]);
                                            if (typeof cMap !== 'undefined') {
                                                selectDiscount(localChoice, cMap.choice);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                let countSet = new Set<Choice | SelectableAddon>();
                for (let i = 0; i < localChoice.scores.length; i++) {
                    const score = localChoice.scores[i];
                    if (winningScores.has(score) && !score.isActive) {
                        const point = pointTypeMap.get(score.id);
                        if (typeof point !== 'undefined') {
                            let val = score.value;
                            if (score.useExpression && score.setValue) {
                                expDiscount(point, score);
                            }
                            if (score.appliedDiscount && typeof score.discountScore !== 'undefined') {
                                val = score.discountScore;
                            } else if (score.discountIsOn && typeof score.discountScore !== 'undefined' && score.discountedFrom && score.discountedFrom.length > 0) {
                                let isDiscounted = false;
                                for (let j = 0; j < score.discountedFrom.length; j++) {
                                    const cMap = choiceMap.get(score.discountedFrom[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const dChoice = cMap.choice;
                                        if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                            const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                                            if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                            if (count > dChoice.appliedDisChoices.length) {
                                                countSet.add(dChoice);
                                                val = score.discountScore;
                                                score.appliedDiscount = true;
                                                isDiscounted = true;
                                                break;
                                            }
                                        } else {
                                            val = score.discountScore;
                                            score.appliedDiscount = true;
                                            isDiscounted = true;
                                            break;
                                        }
                                    }
                                }
                                if (!isDiscounted && typeof score.tmpDiscount !== 'undefined') {
                                    for (let j = 0; j < score.tmpDiscount.length; j++) {
                                        if (val > score.tmpDiscount[j].discountedValue) val = score.tmpDiscount[j].discountedValue;
                                    }
                                }
                            }
                            val = point.allowFloat ? val : Math.floor(val);
                            point.startingSum -= val;
                            score.isActive = true;
                            let tmpScore = tmpScores.get(score.id);
                            if (typeof tmpScore !== 'undefined') {
                                tmpScores.set(score.id, val + tmpScore);
                            } else {
                                tmpScores.set(score.id, val);
                            }
                        }
                    }
                }
                
                if (countSet.size > 0) {
                    countSet.forEach((dChoice) => {
                        if (dChoice.appliedDisChoices) {
                            if (dChoice.appliedDisChoices.indexOf(localChoice.id) === -1) dChoice.appliedDisChoices.push(localChoice.id);
                        }
                    });
                }
                if (localChoice.duplicateRow) {
                    if (typeof localChoice.duplicateRowId !== 'undefined' && typeof localChoice.duplicateRowPlace !== 'undefined') {
                        duplicateRow(localChoice, localRow);
                    }
                }

                if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
                    if (localChoice.isActivateRandom) {
                        const newOptions = {...options};
                        newOptions.isOverDlg = false;
                        newOptions.isOverImg = false;
                        selectForceRandomActivate(localChoice, newOptions);
                    } else {
                        const list = localChoice.activateThisChoice.split(',');
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i].split('/ON#');
                            const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                            const cMap = choiceMap.get(item[0]);
                            if (typeof cMap !== 'undefined') {
                                const fRow = cMap.row;
                                const fChoice = cMap.choice;
                                const newOptions = {...options};
                                newOptions.isOverDlg = false;
                                newOptions.isOverImg = false;
                                selectForceActivate(localChoice, fChoice, fRow, forceNum, newOptions);
                            } else {
                                const groupData = groupMap.get(item[0]);
                                if (typeof groupData !== 'undefined') {
                                    const groupEle = groupData.elements;
                                    for (let j = 0; j < groupEle.length; j++) {
                                        const cMap = choiceMap.get(groupEle[j]);
                                        if (typeof cMap !== 'undefined') {
                                            const fRow = cMap.row;
                                            const fChoice = cMap.choice;
                                            const newOptions = {...options};
                                            newOptions.isOverDlg = false;
                                            newOptions.isOverImg = false;
                                            selectForceActivate(localChoice, fChoice, fRow, forceNum, newOptions);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                
                if (localChoice.deactivateOtherChoice && typeof localChoice.deactivateThisChoice !== 'undefined') {
                    const list = localChoice.deactivateThisChoice.split(',');
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i].split('/ON#');
                        const deactiveNum = item.length > 1 ? parseInt(item[1]) : 0;
                        const cMap = choiceMap.get(item[0]);
                        if (typeof cMap !== 'undefined') {
                            const dRow = cMap.row;
                            const dChoice = cMap.choice;
                            if (dChoice.isActive) {
                                if (dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable) {
                                    for (let j = 0; j < deactiveNum; j++) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = true;
                                        newOptions.isOverImg = true;
                                        selectedOneLess(dChoice, dRow, newOptions);
                                    }
                                } else {
                                    const newOptions = {...options};
                                    newOptions.isOverDlg = true;
                                    newOptions.isOverImg = true;
                                    deselectObject(dChoice, dRow, newOptions);
                                }
                            }
                        } else {
                            const groupData = groupMap.get(item[0]);
                            if (typeof groupData !== 'undefined') {
                                const groupEle = groupData.elements;
                                for (let j = 0; j < groupEle.length; j++) {
                                    const cMap = choiceMap.get(groupEle[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const dRow = cMap.row;
                                        const dChoice = cMap.choice;
                                        if (dChoice.isActive) {
                                            if (dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable) {
                                                for (let k = 0; k < deactiveNum; k++) {
                                                    const newOptions = {...options};
                                                    newOptions.isOverDlg = true;
                                                    newOptions.isOverImg = true;
                                                    selectedOneLess(dChoice, dRow, newOptions);
                                                }
                                            } else {
                                                const newOptions = {...options};
                                                newOptions.isOverDlg = true;
                                                newOptions.isOverImg = true;
                                                deselectObject(dChoice, dRow, newOptions);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                Array.from(activatedMap.entries()).forEach(([id, val]) => {
                    const cMap = choiceMap.get(id);
                    if (typeof cMap !== 'undefined') {
                        const aRow = cMap.row;
                        const aChoice = cMap.choice;
                        if (aChoice.id !== localChoice.id) {
                            if (!checkRequirements(aChoice.requireds)) {
                                if (aChoice.forcedActivated) {
                                    delete aChoice.forcedActivated;
                                    tmpActivatedMap.set(aChoice.id, {multiple: val.multiple});
                                }
                                if (val.multiple === 0) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = true;
                                        newOptions.isOverImg = true;
                                        deselectObject(aChoice, aRow, newOptions);
                                    }
                                } else if (val.multiple > 0) {
                                    for (let i = 0; i < val.multiple; i++) {
                                        if (aChoice.isActive) {
                                            const newOptions = {...options};
                                            newOptions.isOverDlg = true;
                                            newOptions.isOverImg = true;
                                            selectedOneLess(aChoice, aRow, newOptions);
                                        }
                                    }
                                }
                            }
                        }
                    }
                });
                applyBatchModificationList(
                    localChoice.batchModificationIds,
                    localChoice.batchModificationsRandomIsOn,
                    localChoice.batchModificationsRandomCount,
                    tmpScores
                );
                if (localChoice.multiplyPointtypeIsOn && typeof localChoice.pointTypeToMultiply !== 'undefined' && typeof localChoice.multiplyWithThis !== 'undefined') {
                    let count = 0;
                    localChoice.multiplyPointtypeIsOnCheck = true;
                    if (typeof localChoice.startingSumAtMultiply !== 'object') localChoice.startingSumAtMultiply = [];
                    for (let i = 0; i < localChoice.pointTypeToMultiply.length; i++) {
                        let point = pointTypeMap.get(localChoice.pointTypeToMultiply[i]);
                        if (typeof point !== 'undefined') {
                            if (localChoice.multiplyPointtypeIsId && typeof localChoice.multiplyWithThis === 'string') {
                                let calcPoint = pointTypeMap.get(localChoice.multiplyWithThis);
                                if (typeof calcPoint !== 'undefined') {
                                    localChoice.startingSumAtMultiply[i] = {value: point.startingSum, calcVal: calcPoint.startingSum};
                                    point.startingSum *= calcPoint.startingSum;
                                    point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                                } else {
                                    count++;
                                }
                            } else if (typeof localChoice.multiplyWithThis === 'number') {
                                localChoice.startingSumAtMultiply[i] = {value: point.startingSum, calcVal: localChoice.multiplyWithThis};
                                point.startingSum *= localChoice.multiplyWithThis;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                        } else {
                            count++;
                        }
                    }
                    if (count === localChoice.pointTypeToMultiply.length) delete localChoice.multiplyPointtypeIsOnCheck;
                    if (localChoice.multiplyPointtypeIsOnCheck) mdObjects.push(localChoice);
                }
                if (localChoice.dividePointtypeIsOn && typeof localChoice.pointTypeToDivide !== 'undefined' && typeof localChoice.divideWithThis !== 'undefined') {
                    let count = 0;
                    localChoice.dividePointtypeIsOnCheck = true;
                    if (typeof localChoice.startingSumAtDivide !== 'object') localChoice.startingSumAtDivide = [];
                    for (let i = 0; i < localChoice.pointTypeToDivide.length; i++) {
                        let point = pointTypeMap.get(localChoice.pointTypeToDivide[i]);
                        if (typeof point !== 'undefined') {
                            if (localChoice.dividedWithThis === 0) {
                                count++;
                            } else {
                                localChoice.startingSumAtDivide[i] = {value: point.startingSum, calcVal: localChoice.divideWithThis};
                                point.startingSum /= localChoice.divideWithThis;
                                point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                            }
                        } else {
                            count++;
                        }
                    }
                    if (count === localChoice.pointTypeToDivide.length) delete localChoice.dividePointtypeIsOnCheck;
                    if (!localChoice.multiplyPointtypeIsOnCheck && localChoice.dividePointtypeIsOnCheck) mdObjects.push(localChoice);
                }
                if (localChoice.setPointtypeIsOn && typeof localChoice.pointTypeToSet !== 'undefined' && typeof localChoice.setWithThis !== 'undefined') {
                    let count = 0;
                    localChoice.setPointtypeIsOnCheck = true;
                    if (typeof localChoice.startingSumAtSet !== 'object') localChoice.startingSumAtSet = [];
                    for (let i = 0; i < localChoice.pointTypeToSet.length; i++) {
                        let point = pointTypeMap.get(localChoice.pointTypeToSet[i]);
                        if (typeof point !== 'undefined') {
                            let val = 0;
                            try {
                                val = evaluateExpression(localChoice.setWithThis);
                                if (isNaN(val)) throw new Error('Invalid point set expression');
                                val = point.allowFloat ? val : Math.floor(val);
                            } catch (e) {
                                console.error(e);
                            }
                            localChoice.startingSumAtSet[i] = {value: point.startingSum, calcVal: val};
                            point.startingSum = val;
                        } else {
                            count++;
                        }
                    }
                    if (count === localChoice.pointTypeToSet.length) delete localChoice.setPointtypeIsOnCheck;
                    if (!localChoice.multiplyPointtypeIsOnCheck && !localChoice.dividePointtypeIsOnCheck && localChoice.setPointtypeIsOnCheck) mdObjects.push(localChoice);
                }
                if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                    for (let i = 0; i < localChoice.changedVariables.length; i++) {
                        const variable = variableMap.get(localChoice.changedVariables[i]);
                        if (typeof variable !== 'undefined') {
                            if (localChoice.changeType === '1') {
                                variable.isTrue = true;
                                variable.boolValue = true;
                            } else if (localChoice.changeType === '2') {
                                variable.isTrue = false;
                                variable.boolValue = false;
                            } else if (localChoice.changeType === '3') {
                                variable.isTrue = !variable.isTrue;
                                variable.boolValue = variable.isTrue;
                            }
                        }
                    }
                }
                processVariableModifications(localChoice, false);
                if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                        const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                        if (typeof aRow !== 'undefined') {
                            aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                            if (aRow.allowedChoices >= 0 && aRow.currentChoices >= aRow.allowedChoices) {
                                for (let j = 0; j < aRow.objects.length; j++) {
                                    const thisChoice = aRow.objects[j];
                                    if (thisChoice.isActive) {
                                        if (!thisChoice.forcedActivated) {
                                            if (thisChoice.isSelectableMultiple) {
                                                let counter = thisChoice.multipleUseVariable;
                                                for (let k = 0; k < counter; k++) {
                                                    const newOptions = {...options};
                                                    newOptions.isOverDlg = false;
                                                    newOptions.isOverImg = false;
                                                    selectedOneLess(thisChoice, aRow, newOptions);
                                                }
                                            } else {
                                                const newOptions = {...options};
                                                newOptions.isOverDlg = false;
                                                newOptions.isOverImg = false;
                                                deselectObject(thisChoice, aRow, newOptions);
                                            }
                                        }
                                    }
                                    if (aRow.allowedChoices >= aRow.currentChoices) {
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }
                if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
                    const word = wordMap.get(localChoice.idOfTheTextfieldWord);
                    if (typeof word !== 'undefined') {
                        word.replaceText = localChoice.wordChangeSelect;
                    }
                }
                if (localChoice.isImageUpload) {
                    localChoice.defaultImage = localChoice.image;
                    imgDialog.currentDialog = 'appImageUpload';
                    imgDialog.data = localChoice;
                    imgDialog.imgProp = 'image';
                }
                if (localChoice.backpackBtnRequirement) {
                    app.btnBackpackIsOn += 1;
                }
                if (localChoice.showAllAddons) {
                    app.showAllAddons += 1;
                }
                if (localChoice.changeBackground) {
                    if (localChoice.changeBgImage) {
                        if (typeof localChoice.bgImage !== 'undefined') {
                            if (typeof app.bgImageStack === 'undefined') {
                                app.bgImageStack = [];
                                app.defaultBgImage = app.styling.backgroundImage || '';
                            }
                            app.bgImageStack.push({id: localChoice.id, data: localChoice.bgImage});
                            app.styling.backgroundImage = localChoice.bgImage;
                        }
                    } else {
                        if (typeof localChoice.changedBgColorCode !== 'undefined') {
                            if (typeof app.bgColorStack === 'undefined') {
                                app.bgColorStack = [];
                                app.defaultBgColor = app.styling.backgroundColor || '';
                            }
                            app.bgColorStack.push({id: localChoice.id, data: localChoice.changedBgColorCode});
                            app.styling.backgroundColor = localChoice.changedBgColorCode;
                        }
                    }
                }
                
                if (localChoice.changePointBar) {
                    if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                        if (typeof app.barBgColorStack === 'undefined') {
                            app.barBgColorStack = [];
                            app.defaultBarBgColor = app.styling.barBackgroundColor || '#FFFFFFFF';
                        }
                        app.barBgColorStack.push({id: localChoice.id, data: localChoice.changedBarBgColor});
                        app.styling.barBackgroundColor = localChoice.changedBarBgColor;
                    }
                    if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                        if (typeof app.barIconColorStack === 'undefined') {
                            app.barIconColorStack = [];
                            app.defaultBarIconColor = app.styling.barIconColor || '#0000008A';
                        }
                        app.barIconColorStack.push({id: localChoice.id, data: localChoice.changedBarIconColor});
                        app.styling.barIconColor = localChoice.changedBarIconColor;
                    }
                    if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                        if (typeof app.barTextColorStack === 'undefined') {
                            app.barTextColorStack = [];
                            app.defaultBarTextColor = app.styling.barTextColor || '#000000';
                        }
                        app.barTextColorStack.push({id: localChoice.id, data: localChoice.changedBarTextColor});
                        app.styling.barTextColor = localChoice.changedBarTextColor;
                    }
                }
                if (localChoice.changeTemplates) {
                    if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                        const list = localChoice.changeTemplatesList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                applyTemplate(tChoice, localChoice.id, localChoice.changeToThisTemplate);
                                if (localChoice.changeAddonTemplate) {
                                    for (let j = 0; j < tChoice.addons.length; j++) {
                                        const tAddon = tChoice.addons[j];
                                        applyTemplate(tAddon, localChoice.id, localChoice.changeToThisTemplate);
                                    }
                                }
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                applyTemplate(tRow, localChoice.id, localChoice.changeToThisTemplate);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        applyTemplate(gtRow, localChoice.id, localChoice.changeToThisTemplate);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        applyTemplate(gtChoice, localChoice.id, localChoice.changeToThisTemplate);
                                        if (localChoice.changeAddonTemplate) {
                                            for (let k = 0; k < gtChoice.addons.length; k++) {
                                                const gtAddon = gtChoice.addons[k];
                                                applyTemplate(gtAddon, localChoice.id, localChoice.changeToThisTemplate);
                                            }
                                        }
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                if (localChoice.changeWidth) {
                    if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                        const list = localChoice.changeWidthList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                applyWidth(tChoice, localChoice.id, localChoice.changeToThisWidth);
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                applyWidth(tRow, localChoice.id, localChoice.changeToThisWidth);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        applyWidth(gtRow, localChoice.id, localChoice.changeToThisWidth);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        applyWidth(gtChoice, localChoice.id, localChoice.changeToThisWidth);
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                if (localChoice.setBgmIsOn) {
                    if (localChoice.bgmId) {
                        bgmVariables.bgmIsPlaying = true;
                        if (bgmVariables.isBgmInit || localChoice.useAudioURL) {
                            playBgm(localChoice, localChoice.bgmId, 0);
                        } else {
                            initYoutubePlayer(localChoice);
                            bgmVariables.isBgmInit = true;
                        }
                    }
                }
                if (localChoice.muteBgm && musicPlayer) {
                    const player = get(musicPlayer);
                    app.isMute = true;
                    if (player && typeof player.mute === 'function') {
                        player.mute();
                    }
                }
                if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
                    for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                        const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                        if (typeof hRow !== 'undefined') {
                            if (!hRow.textIsRemoved) hRow.textIsRemoved = true;
                            for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                                switch (localChoice.hiddenContentsType[j]) {
                                    case '1':
                                        hRow.objectTitleRemoved = true;
                                        break;
                                    case '2':
                                        hRow.objectImageRemoved = true;
                                        break;
                                    case '3':
                                        hRow.objectTextRemoved = true;
                                        break;
                                    case '4':
                                        hRow.objectScoreRemoved = true;
                                        break;
                                    case '5':
                                        hRow.objectRequirementRemoved = true;
                                        break;
                                    case '6':
                                        hRow.addonTitleRemoved = true;
                                        break;
                                    case '7':
                                        hRow.addonImageRemoved = true;
                                        break;
                                    case '8':
                                        hRow.addonTextRemoved = true;
                                        break;
                                    default:
                                        break;
                                }
                            }
                        }
                    }
                }
                if (localChoice.scrollToRow) {
                    tick().then(() => {
                        setTimeout(() => {
                            if (localChoice.scrollToObject) {
                                if (localChoice.scrollObjectId) {
                                    const cMap = choiceMap.get(localChoice.scrollObjectId);
                                    if (typeof cMap !== 'undefined') {
                                        const sChoice = cMap.choice;
                                        const sRow = cMap.row;
                                        const idx = app.useToolbarBtn || !options.bCreatorMode || currentComponent.value === 'appCyoaViewer' ? sRow.index : sRow.index + 1;
                                        const sIdx = currentComponent.value === 'appCyoaViewer' ? 0 : 1;
                                        const divs = options.mainDiv?.children[idx]?.children[sIdx]?.children[1]?.children;
                                        if (typeof divs !== 'undefined') {
                                            if (options.isBackpack) {
                                                const thisWindow = document.getElementById('backpackDialog');
                                                thisWindow?.scrollTo({top: divs[sChoice.index].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                            }
                                            window.scrollTo({top: divs[sChoice.index].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                        }
                                    }
                                }
                            } else {
                                if (localChoice.scrollRowId) {
                                    const sRow = rowMap.get(localChoice.scrollRowId);
                                    if (typeof sRow !== 'undefined') {
                                        const divs = options.mainDiv?.children;
                                        if (typeof divs !== 'undefined') {
                                            const idx = app.useToolbarBtn || !options.bCreatorMode ? sRow.index : sRow.index + 1;
                                            if (options.isBackpack) {
                                                const thisWindow = document.getElementById('backpackDialog');
                                                thisWindow?.scrollTo({top: divs[idx].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                            } else {
                                                window.scrollTo({top: divs[idx].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                            }
                                        }
                                    }
                                }
                            }
                        }, 10);
                    });
                }
                if (localChoice.cleanACtivatedOnSelect) {
                    cleanActivated();
                }
                selectUpdateScore(localChoice, tmpScores, 0, undefined, undefined, options);
                activateTempChoices(options);
                
                if (!checkRequirements(localChoice.requireds) && localChoice.isActive) {
                    deselectObject(localChoice, localRow, options);
                }

                reselectListedChoices(localChoice, options, 'select');
            }
            if (localChoice.isSelectDelayed && typeof localChoice.selectDelayTime !== 'undefined' && !localChoice.selectDelayTimer) {
                localChoice.selectDelayTimer = window.setTimeout(() => {
                    if (localChoice.customTextfieldIsOn && !options.isOverDlg) {
                        wordDialog.choice = localChoice;
                        wordDialog.row = localRow;
                        wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                        wordDialog.prevText = localChoice.wordChangeSelect || '';
                        wordDialog.isWord = true;
                        wordDialog.currentDialog = 'dlgCommon';
                        wordDialog.cFunc = (e, wordText) => {
                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                if (wordDialog.isWord) wordDialog.choice.wordChangeSelect = wordText;
                                options.isOverDlg = true;
                                wordDialog.isForced = false;
                                tmpActivatedMap.delete(wordDialog.choice.id);
                                selectObject(wordDialog.choice, wordDialog.row, options);
                            }
                        }
                        
                        return;
                    }
                    if (localChoice.confirmIsOn && !options.isOverDlg) {
                        wordDialog.choice = localChoice;
                        wordDialog.row = localRow;
                        wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                        wordDialog.isWord = false;
                        wordDialog.currentDialog = 'dlgCommon';
                        wordDialog.cFunc = (e) => {
                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                options.isOverDlg = true;
                                wordDialog.isForced = false;
                                tmpActivatedMap.delete(wordDialog.choice.id);
                                selectObject(wordDialog.choice, wordDialog.row, options);
                            }
                        }
                        
                        return;
                    }
                    if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                        if (localChoice.isFadeTransition) {
                            if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                                app.fadeTransitionColor = '000000FF';
                            } else {
                                app.fadeTransitionColor = localChoice.fadeTransitionColor;
                            }
                            if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                                app.fadeTransitionTime = 0.25;
                            } else {
                                app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                            }
                            app.fadeTransitionIsOn = true;
                            window.setTimeout(() => {
                                if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                    app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                                }
                                app.fadeTransitionIsOn = false;
                                selectProcess();
                            }, app.fadeTransitionTime * 1000);
                        } else {
                            selectProcess();
                        }
                    }
                    if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                        options.linkedObjects.splice(0);
                    }
                    localChoice.selectDelayTimer = 0;
                    delete localChoice.selectDelayTimer;
                }, localChoice.selectDelayTime);
            } else {
                if (localChoice.customTextfieldIsOn && !options.isOverDlg) {
                    wordDialog.choice = localChoice;
                    wordDialog.row = localRow;
                    wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                    wordDialog.isWord = true;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.cFunc = (e, wordText) => {
                        if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                            if (wordDialog.isWord) wordDialog.choice.wordChangeSelect = wordText;
                            options.isOverDlg = true;
                            wordDialog.isForced = false;
                            tmpActivatedMap.delete(wordDialog.choice.id);
                            selectObject(wordDialog.choice, wordDialog.row, options);
                        }
                    }
                    
                    return;
                }
                if (localChoice.confirmIsOn && !options.isOverDlg) {
                    wordDialog.choice = localChoice;
                    wordDialog.row = localRow;
                    wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                    wordDialog.isWord = false;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.cFunc = (e) => {
                        if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                            options.isOverDlg = true;
                            wordDialog.isForced = false;
                            tmpActivatedMap.delete(wordDialog.choice.id);
                            selectObject(wordDialog.choice, wordDialog.row, options);
                        }
                    }
                    
                    return;
                }
                if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                    if (localChoice.isFadeTransition) {
                        if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                            app.fadeTransitionColor = '000000FF';
                        } else {
                            app.fadeTransitionColor = localChoice.fadeTransitionColor;
                        }
                        if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                            app.fadeTransitionTime = 0.25;
                        } else {
                            app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                        }
                        app.fadeTransitionIsOn = true;
                        window.setTimeout(() => {
                            if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                            }
                            app.fadeTransitionIsOn = false;
                            selectProcess();
                        }, app.fadeTransitionTime * 1000);
                    } else {
                        selectProcess();
                    }
                }
                if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                    options.linkedObjects.splice(0);
                }
            }
        } else {
            for (let i = 0; i < localChoice.scores.length; i++) {
                const score = localChoice.scores[i];
                if (score.setValue) delete score.setValue;
            }
        }
    }
}

export function selectedOneMore(localChoice: Choice | SelectableAddon, localRow: Row, options: ChoiceOptions) {
    resolveVarExpressions(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    const reqCheck = checkRequirements(localChoice.requireds) && checkAllScriptRequirements(localChoice) && !localRow.isInfoRow && !localChoice.isNotSelectable;
    let selectable = true;
    let origRow = localRow;
    if (localRow.isResultRow) {
        const cMap = choiceMap.get(localChoice.id);
        if (typeof cMap !== 'undefined') {
            origRow = cMap.row;
        }
    }
    if (reqCheck && isChoice && localChoice.isMultipleUseVariable && localChoice.multipleUseVariable === 0) {
        if (origRow.allowedChoices >= 0 && origRow.currentChoices >= origRow.allowedChoices) {
            let count = 0;
            for (let i = 0; i < origRow.objects.length; i++) {
                const thisChoice = origRow.objects[i];
                if (thisChoice.isActive) {
                    if (!thisChoice.forcedActivated && !thisChoice.selectOnce) {
                        if (thisChoice.isSelectableMultiple) {
                            let counter = thisChoice.multipleUseVariable;
                            for (let j = 0; j < counter; j++) {
                                selectedOneLess(thisChoice, origRow, options);
                            }
                        } else {
                            activateObject(thisChoice, origRow, false, options);
                        }
                        break;
                    } else {
                        count++;
                    }
                }
            }
            if (count >= origRow.allowedChoices) {
                selectable = false;
            }
        }
    }
    if (selectable) {
        const pointCheck = checkPoints(localChoice, true);
        if (pointCheck) {
            const winningScores = getWinningScoreSetForSelection(localChoice, true);
            const selectProcess = () => {
                const tmpScores = new SvelteMap<string, number>();
                const wasActive = localChoice.isActive;
                const isPos = localChoice.multipleUseVariable >= 0;
                const selNum = Math.abs(localChoice.multipleUseVariable);
                localChoice.multipleUseVariable += 1;
                if (localChoice.multipleUseVariable === 0) {
                    activatedMap.delete(localChoice.id);
                    localChoice.isActive = false;
                    if (isChoice) origRow.currentChoices -= 1;
                } else {
                    if (localChoice.multipleUseVariable === 1) {
                        localChoice.isActive = true;
                        if (isChoice) origRow.currentChoices += 1;
                    }
                    activatedMap.set(localChoice.id, {multiple: localChoice.multipleUseVariable});
                }
                if (isPos) {
                    if (localChoice.discountOther) {
                        if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined' && (localChoice.stackableDiscount || !localChoice.stackableDiscount && localChoice.multipleUseVariable === 1)) {
                            if (localChoice.isDisChoices) {
                                const dList = new Set<string>();
                                if (typeof localChoice.discountRows !== 'undefined') {
                                    for (let i = 0; i < localChoice.discountRows.length; i++) {
                                        const dRow = rowMap.get(localChoice.discountRows[i]);
                                        if (typeof dRow !== 'undefined') {
                                            for (let j = 0; j < dRow.objects.length; j++) {
                                                const dChoice = dRow.objects[j];
                                                selectDiscount(localChoice, dChoice);
                                                dList.add(dChoice.id);
                                            }
                                        }
                                    }
                                }
                                if (typeof localChoice.discountChoices !== 'undefined') {
                                    for (let i = 0; i < localChoice.discountChoices.length; i++) {
                                        if (!dList.has(localChoice.discountChoices[i])) {
                                            const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                            if (typeof cMap !== 'undefined') {
                                                selectDiscount(localChoice, cMap.choice);
                                            }
                                        }
                                    }
                                }
                            } else {
                                if (typeof localChoice.discountGroups !== 'undefined') {
                                    for (let i = 0; i < localChoice.discountGroups.length; i++) {
                                        const groupData = groupMap.get(localChoice.discountGroups[i]);
                                        if (typeof groupData !== 'undefined') {
                                            for (let j = 0; j < groupData.elements.length; j++) {
                                                const cMap = choiceMap.get(groupData.elements[j]);
                                                if (typeof cMap !== 'undefined') {
                                                    selectDiscount(localChoice, cMap.choice);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    let countSet = new Set<Choice | SelectableAddon>();
                    for (let i = 0; i < localChoice.scores.length; i++) {
                        const score = localChoice.scores[i];
                        if (typeof score.isActiveMul === 'undefined') score.isActiveMul = [];
                        if (winningScores.has(score) && !score.isActiveMul[selNum]) {
                            const point = pointTypeMap.get(score.id);
                            if (typeof point !== 'undefined') {
                                let val = score.value;
                                if (score.useExpression && score.setValue) {
                                    expDiscount(point, score);
                                }
                                if (score.appliedDiscount && typeof score.discountScore !== 'undefined') {
                                    val = score.discountScore;
                                } else if (score.discountIsOn && typeof score.discountScore !== 'undefined' && score.discountedFrom && score.discountedFrom.length > 0) {
                                    let isDiscounted = false;
                                    for (let j = 0; j < score.discountedFrom.length; j++) {
                                        const cMap = choiceMap.get(score.discountedFrom[j]);
                                        if (typeof cMap !== 'undefined') {
                                            const dChoice = cMap.choice;
                                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                                const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                                                if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                                if (count > dChoice.appliedDisChoices.length) {
                                                    countSet.add(dChoice);
                                                    val = score.discountScore;
                                                    score.appliedDiscount = true;
                                                    isDiscounted = true;
                                                    break;
                                                }
                                            } else {
                                                val = score.discountScore;
                                                score.appliedDiscount = true;
                                                isDiscounted = true;
                                                break;
                                            }
                                        }
                                    }
                                    if (!isDiscounted && typeof score.tmpDiscount !== 'undefined') {
                                        for (let j = 0; j < score.tmpDiscount.length; j++) {
                                            if (val > score.tmpDiscount[j].discountedValue) val = score.tmpDiscount[j].discountedValue;
                                        }
                                    }
                                }
                                val = point.allowFloat ? val : Math.floor(val);
                                if (score.multiplyByTimes) {
                                    val = val * (selNum + 1);
                                }
                                point.startingSum -= val;
                                score.isActiveMul[selNum] = true;
                                let tmpScore = tmpScores.get(score.id);
                                if (typeof tmpScore !== 'undefined') {
                                    tmpScores.set(score.id, val + tmpScore);
                                } else {
                                    tmpScores.set(score.id, val);
                                }
                            }
                        }
                    }
                    if (countSet.size > 0) {
                        countSet.forEach((dChoice) => {
                            if (dChoice.appliedDisChoices) {
                                if (dChoice.appliedDisChoices.indexOf(localChoice.id) === -1) dChoice.appliedDisChoices.push(localChoice.id);
                            }
                        });
                    }
                } else {
                    for (let i = 0; i < localChoice.scores.length; i++) {
                        const score = localChoice.scores[i];
                        if (typeof score.isActiveMulMinus === 'undefined') score.isActiveMulMinus = [];
                        if (score.isActiveMulMinus[selNum]) {
                            const point = pointTypeMap.get(score.id);
                            if (typeof point !== 'undefined') {
                                let val = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                                val = point.allowFloat ? val : Math.floor(val);
                                if (score.multiplyByTimes) {
                                    val = val * (Math.abs(selNum));
                                }
                                point.startingSum -= val;
                                let tmpScore = tmpScores.get(score.id);
                                if (typeof tmpScore !== 'undefined') {
                                    tmpScores.set(score.id, val + tmpScore);
                                } else {
                                    tmpScores.set(score.id, val);
                                }
                                delete score.isActiveMulMinus[selNum];
                            }
                        }
                    }
                }
                if (isPos) {
                    if (localChoice.duplicateRow) {
                        if (typeof localChoice.duplicateRowId !== 'undefined' && typeof localChoice.duplicateRowPlace !== 'undefined') {
                            duplicateRow(localChoice, origRow);
                        }
                    }
                    
                    if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
                        if (localChoice.isActivateRandom) {
                            selectForceRandomActivate(localChoice, options);
                        } else {
                            const list = localChoice.activateThisChoice.split(',');
                            for (let i = 0; i < list.length; i++) {
                                const item = list[i].split('/ON#');
                                const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                                const cMap = choiceMap.get(item[0]);
                                if (typeof cMap !== 'undefined') {
                                    const fRow = cMap.row;
                                    const fChoice = cMap.choice;
                                    if (fChoice.isSelectableMultiple || !wasActive) selectForceActivate(localChoice, fChoice, fRow, forceNum, options);
                                } else {
                                    const groupData = groupMap.get(item[0]);
                                    if (typeof groupData !== 'undefined') {
                                        const groupEle = groupData.elements;
                                        for (let j = 0; j < groupEle.length; j++) {
                                            const cMap = choiceMap.get(groupEle[j]);
                                            if (typeof cMap !== 'undefined') {
                                                const fRow = cMap.row;
                                                const fChoice = cMap.choice;
                                                if (fChoice.isSelectableMultiple || !wasActive) selectForceActivate(localChoice, fChoice, fRow, forceNum, options);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                Array.from(activatedMap.entries()).forEach(([id, val]) => {
                    const cMap = choiceMap.get(id);
                    if (typeof cMap !== 'undefined') {
                        const aRow = cMap.row;
                        const aChoice = cMap.choice;
                        if (aChoice.id !== localChoice.id) {
                            if (!checkRequirements(aChoice.requireds)) {
                                if (aChoice.forcedActivated) {
                                    delete aChoice.forcedActivated;
                                    tmpActivatedMap.set(aChoice.id, {multiple: val.multiple});
                                }
                                if (val.multiple === 0) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = false;
                                        newOptions.isOverImg = false;
                                        deselectObject(aChoice, aRow, newOptions);
                                    }
                                } else if (val.multiple > 0) {
                                    for (let i = 0; i < val.multiple; i++) {
                                        if (aChoice.isActive) {
                                            const newOptions = {...options};
                                            newOptions.isOverDlg = false;
                                            newOptions.isOverImg = false;
                                            selectedOneLess(aChoice, aRow, newOptions);
                                        }
                                    }
                                }
                            }
                        }
                    }
                });
                applyBatchModificationList(
                    localChoice.batchModificationIds,
                    localChoice.batchModificationsRandomIsOn,
                    localChoice.batchModificationsRandomCount,
                    tmpScores
                );
                if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                        const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                        if (typeof aRow !== 'undefined') {
                            aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                            if (aRow.allowedChoices >= 0 && aRow.currentChoices >= aRow.allowedChoices) {
                                for (let j = 0; j < aRow.objects.length; j++) {
                                    const thisChoice = aRow.objects[j];
                                    if (thisChoice.isActive) {
                                        if (!thisChoice.forcedActivated) {
                                            if (thisChoice.isSelectableMultiple) {
                                                let counter = thisChoice.multipleUseVariable;
                                                for (let k = 0; k < counter; k++) {
                                                    const newOptions = {...options};
                                                    newOptions.isOverDlg = false;
                                                    newOptions.isOverImg = false;
                                                    selectedOneLess(thisChoice, aRow, newOptions);
                                                }
                                            } else {
                                                if (thisChoice.isActive) {
                                                    const newOptions = {...options};
                                                    newOptions.isOverDlg = false;
                                                    newOptions.isOverImg = false;
                                                    deselectObject(thisChoice, aRow, newOptions);
                                                }
                                            }
                                        }
                                    }
                                    if (aRow.allowedChoices >= aRow.currentChoices) {
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }
                if (!wasActive) {
                    if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                        for (let i = 0; i < localChoice.changedVariables.length; i++) {
                            const variable = variableMap.get(localChoice.changedVariables[i]);
                            if (typeof variable !== 'undefined') {
                                if (localChoice.changeType === '1') {
                                    variable.isTrue = true;
                                    variable.boolValue = true;
                                } else if (localChoice.changeType === '2') {
                                    variable.isTrue = false;
                                    variable.boolValue = false;
                                } else if (localChoice.changeType === '3') {
                                    variable.isTrue = !variable.isTrue;
                                    variable.boolValue = variable.isTrue;
                                }
                            }
                        }
                    }
                    processVariableModifications(localChoice, false);
                    if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
                        const word = wordMap.get(localChoice.idOfTheTextfieldWord);
                        if (typeof word !== 'undefined') {
                            word.replaceText = localChoice.wordChangeSelect;
                        }
                    }
                    if (localChoice.isImageUpload) {
                        localChoice.defaultImage = localChoice.image;
                        imgDialog.currentDialog = 'appImageUpload';
                        imgDialog.data = localChoice;
                        imgDialog.imgProp = 'image';
                    }
                    if (localChoice.backpackBtnRequirement) {
                        app.btnBackpackIsOn += 1;
                    }
                    if (localChoice.showAllAddons) {
                        app.showAllAddons += 1;
                    }
                    if (localChoice.changeBackground) {
                        if (localChoice.changeBgImage) {
                            if (typeof localChoice.bgImage !== 'undefined') {
                                if (typeof app.bgImageStack === 'undefined') {
                                    app.bgImageStack = [];
                                    app.defaultBgImage = app.styling.backgroundImage || '';
                                }
                                app.bgImageStack.push({id: localChoice.id, data: localChoice.bgImage});
                                app.styling.backgroundImage = localChoice.bgImage;
                            }
                        } else {
                            if (typeof localChoice.changedBgColorCode !== 'undefined') {
                                if (typeof app.bgColorStack === 'undefined') {
                                    app.bgColorStack = [];
                                    app.defaultBgColor = app.styling.backgroundColor || '';
                                }
                                app.bgColorStack.push({id: localChoice.id, data: localChoice.changedBgColorCode});
                                app.styling.backgroundColor = localChoice.changedBgColorCode;
                            }
                        }
                    }
                    
                    if (localChoice.changePointBar) {
                        if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                            if (typeof app.barBgColorStack === 'undefined') {
                                app.barBgColorStack = [];
                                app.defaultBarBgColor = app.styling.barBackgroundColor || '#FFFFFFFF';
                            }
                            app.barBgColorStack.push({id: localChoice.id, data: localChoice.changedBarBgColor});
                            app.styling.barBackgroundColor = localChoice.changedBarBgColor;
                        }
                        if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                            if (typeof app.barIconColorStack === 'undefined') {
                                app.barIconColorStack = [];
                                app.defaultBarIconColor = app.styling.barIconColor || '#0000008A';
                            }
                            app.barIconColorStack.push({id: localChoice.id, data: localChoice.changedBarIconColor});
                            app.styling.barIconColor = localChoice.changedBarIconColor;
                        }
                        if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                            if (typeof app.barTextColorStack === 'undefined') {
                                app.barTextColorStack = [];
                                app.defaultBarTextColor = app.styling.barTextColor || '#000000';
                            }
                            app.barTextColorStack.push({id: localChoice.id, data: localChoice.changedBarTextColor});
                            app.styling.barTextColor = localChoice.changedBarTextColor;
                        }
                    }
                    if (localChoice.changeTemplates) {
                        if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                            const list = localChoice.changeTemplatesList.split(',');
                            
                            for (let i = 0; i < list.length; i++) {
                                const item = list[i];
                                const cMap = choiceMap.get(item);
                                if (typeof cMap !== 'undefined') {
                                    const tChoice = cMap.choice;
                                    applyTemplate(tChoice, localChoice.id, localChoice.changeToThisTemplate);
                                    if (localChoice.changeAddonTemplate) {
                                        for (let j = 0; j < tChoice.addons.length; j++) {
                                            const tAddon = tChoice.addons[j];
                                            applyTemplate(tAddon, localChoice.id, localChoice.changeToThisTemplate);
                                        }
                                    }
                                    continue;
                                }
                                const tRow = rowMap.get(item);
                                if (typeof tRow !== 'undefined') {
                                    applyTemplate(tRow, localChoice.id, localChoice.changeToThisTemplate);
                                    continue;
                                }
                                const groupData = groupMap.get(item);
                                if (typeof groupData !== 'undefined') {
                                    const groupRowEle = groupData.rowElements;
                                    for (let j = 0; j < groupRowEle.length; j++) {
                                        const gtRow = rowMap.get(groupRowEle[j]);
                                        if (typeof gtRow !== 'undefined') {
                                            applyTemplate(gtRow, localChoice.id, localChoice.changeToThisTemplate);
                                        }
                                    }
                                    const groupEle = groupData.elements;                                    
                                    for (let j = 0; j < groupEle.length; j++) {
                                        const gcMap = choiceMap.get(groupEle[j]);
                                        if (typeof gcMap !== 'undefined') {
                                            const gtChoice = gcMap.choice;
                                            applyTemplate(gtChoice, localChoice.id, localChoice.changeToThisTemplate);
                                            if (localChoice.changeAddonTemplate) {
                                                for (let k = 0; k < gtChoice.addons.length; k++) {
                                                    const gtAddon = gtChoice.addons[k];
                                                    applyTemplate(gtAddon, localChoice.id, localChoice.changeToThisTemplate);
                                                }
                                            }
                                        }
                                    }
                                    continue;
                                }
                            }
                        }
                    }
                    if (localChoice.changeWidth) {
                        if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                            const list = localChoice.changeWidthList.split(',');
                            
                            for (let i = 0; i < list.length; i++) {
                                const item = list[i];
                                const cMap = choiceMap.get(item);
                                if (typeof cMap !== 'undefined') {
                                    const tChoice = cMap.choice;
                                    applyWidth(tChoice, localChoice.id, localChoice.changeToThisWidth);
                                    continue;
                                }
                                const tRow = rowMap.get(item);
                                if (typeof tRow !== 'undefined') {
                                    applyWidth(tRow, localChoice.id, localChoice.changeToThisWidth);
                                    continue;
                                }
                                const groupData = groupMap.get(item);
                                if (typeof groupData !== 'undefined') {
                                    const groupRowEle = groupData.rowElements;
                                    for (let j = 0; j < groupRowEle.length; j++) {
                                        const gtRow = rowMap.get(groupRowEle[j]);
                                        if (typeof gtRow !== 'undefined') {
                                            applyWidth(gtRow, localChoice.id, localChoice.changeToThisWidth);
                                        }
                                    }
                                    const groupEle = groupData.elements;                                    
                                    for (let j = 0; j < groupEle.length; j++) {
                                        const gcMap = choiceMap.get(groupEle[j]);
                                        if (typeof gcMap !== 'undefined') {
                                            const gtChoice = gcMap.choice;
                                            applyWidth(gtChoice, localChoice.id, localChoice.changeToThisWidth);
                                        }
                                    }
                                    continue;
                                }
                            }
                        }
                    }
                    if (localChoice.setBgmIsOn) {
                        if (localChoice.bgmId) {
                            bgmVariables.bgmIsPlaying = true;
                            
                            if (bgmVariables.isBgmInit || localChoice.useAudioURL) {
                                playBgm(localChoice, localChoice.bgmId, 0);
                            } else {
                                initYoutubePlayer(localChoice);
                                bgmVariables.isBgmInit = true;
                            }
                        }
                    }
                    if (localChoice.muteBgm && bgmPlayer) {
                        const player = get(bgmPlayer);
                        app.isMute = true;
                        if (player && typeof player.mute === 'function') {
                            player.mute();
                        }
                    }
                    if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
                        for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                            const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                            if (typeof hRow !== 'undefined') {
                                if (!hRow.textIsRemoved) hRow.textIsRemoved = true;
                                for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                                    switch (localChoice.hiddenContentsType[j]) {
                                        case '1':
                                            hRow.objectTitleRemoved = true;
                                            break;
                                        case '2':
                                            hRow.objectImageRemoved = true;
                                            break;
                                        case '3':
                                            hRow.objectTextRemoved = true;
                                            break;
                                        case '4':
                                            hRow.objectScoreRemoved = true;
                                            break;
                                        case '5':
                                            hRow.objectRequirementRemoved = true;
                                            break;
                                        case '6':
                                            hRow.addonTitleRemoved = true;
                                            break;
                                        case '7':
                                            hRow.addonImageRemoved = true;
                                            break;
                                        case '8':
                                            hRow.addonTextRemoved = true;
                                            break;
                                        default:
                                            break;
                                    }
                                }
                            }
                        }
                    }
                    if (localChoice.scrollToRow) {
                        tick().then(() => {
                            setTimeout(() => {
                                if (localChoice.scrollToObject) {
                                    if (localChoice.scrollObjectId) {
                                        const cMap = choiceMap.get(localChoice.scrollObjectId);
                                        if (typeof cMap !== 'undefined') {
                                            const sChoice = cMap.choice;
                                            const sRow = cMap.row;
                                            const idx = app.useToolbarBtn || !options.bCreatorMode || currentComponent.value === 'appCyoaViewer' ? sRow.index : sRow.index + 1;
                                            const sIdx = currentComponent.value === 'appCyoaViewer' ? 0 : 1;
                                            const divs = options.mainDiv?.children[idx]?.children[sIdx]?.children[1]?.children;
                                            if (typeof divs !== 'undefined') {
                                                if (options.isBackpack) {
                                                    const thisWindow = document.getElementById('backpackDialog');
                                                    thisWindow?.scrollTo({top: divs[sChoice.index].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                                }
                                                window.scrollTo({top: divs[sChoice.index].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                            }
                                        }
                                    }
                                } else {
                                    if (localChoice.scrollRowId) {
                                        const sRow = rowMap.get(localChoice.scrollRowId);
                                        if (typeof sRow !== 'undefined') {
                                            const divs = options.mainDiv?.children;
                                            if (typeof divs !== 'undefined') {
                                                const idx = app.useToolbarBtn || !options.bCreatorMode ? sRow.index : sRow.index + 1;
                                                if (options.isBackpack) {
                                                    const thisWindow = document.getElementById('backpackDialog');
                                                    thisWindow?.scrollTo({top: divs[idx].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                                } else {
                                                    window.scrollTo({top: divs[idx].getBoundingClientRect().top + window.scrollY, behavior: 'smooth'});
                                                }
                                            }
                                        }
                                    }
                                }
                            }, 10);
                        });
                    }
                }
                selectUpdateScore(localChoice, tmpScores, 0, undefined, undefined, options);
                activateTempChoices(options);
                if (!checkRequirements(localChoice.requireds) && localChoice.isActive) {
                    selectedOneLess(localChoice, localRow, options);
                }
                if (!localChoice.isActive && localChoice.deselectParent && localChoice.parentId) {
                    const pMap = choiceMap.get(localChoice.parentId);
                    if (typeof pMap !== 'undefined') {
                        const pChoice = pMap.choice;
                        if (pChoice.isActive) {
                            if (pChoice.isSelectableMultiple && pChoice.isMultipleUseVariable) {
                                const pNum = pChoice.multipleUseVariable;
                                for (let i = 0; i < Math.abs(pNum); i++) {
                                    if (pNum > 0) {
                                        selectedOneLess(pChoice, localRow, options);
                                    } else {
                                        selectedOneMore(pChoice, localRow, options);
                                    }
                                }
                            } else {
                                deselectObject(pChoice, localRow, options);
                            }
                        }
                    }
                }
            }
            if (reqCheck) {
                if (localChoice.isMultipleUseVariable) {
                    if (typeof localChoice.multipleUseVariable === 'undefined') localChoice.multipleUseVariable = 0;
                    if (typeof localChoice.numMultipleTimesPluss === 'undefined') localChoice.numMultipleTimesPluss = 0;
                    if (localChoice.numMultipleTimesPluss > localChoice.multipleUseVariable) {
                        if (localChoice.isSelectDelayed && typeof localChoice.selectDelayTime !== 'undefined') {
                            if (!localChoice.selectDelayTimer) {
                                localChoice.selectDelayTimer = window.setTimeout(() => {
                                    if (localChoice.customTextfieldIsOn && !options.isOverDlg && !localChoice.isActive) {
                                        wordDialog.choice = localChoice;
                                        wordDialog.row = localRow;
                                        wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                                        wordDialog.prevText = localChoice.wordChangeSelect || '';
                                        wordDialog.isWord = true;
                                        wordDialog.currentDialog = 'dlgCommon';
                                        wordDialog.cFunc = (e, wordText) => {
                                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                                if (wordDialog.isWord) wordDialog.choice.wordChangeSelect = wordText;
                                                options.isOverDlg = true;
                                                wordDialog.isForced = false;
                                                tmpActivatedMap.delete(wordDialog.choice.id);
                                                selectedOneMore(wordDialog.choice, wordDialog.row, options);
                                            }
                                        }
                                        
                                        return;
                                    }
                                    if (localChoice.confirmIsOn && !options.isOverDlg) {
                                        wordDialog.choice = localChoice;
                                        wordDialog.row = localRow;
                                        wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                                        wordDialog.isWord = false;
                                        wordDialog.currentDialog = 'dlgCommon';
                                        wordDialog.cFunc = (e) => {
                                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                                options.isOverDlg = true;
                                                wordDialog.isForced = false;
                                                tmpActivatedMap.delete(wordDialog.choice.id);
                                                selectedOneMore(wordDialog.choice, wordDialog.row, options);
                                            }
                                        }
                                        
                                        return;
                                    }
                                    if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                                        if (localChoice.isFadeTransition) {
                                            if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                                                app.fadeTransitionColor = '000000FF';
                                            } else {
                                                app.fadeTransitionColor = localChoice.fadeTransitionColor;
                                            }
                                            if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                                                app.fadeTransitionTime = 0.25;
                                            } else {
                                                app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                                            }
                                            app.fadeTransitionIsOn = true;
                                            window.setTimeout(() => {
                                                if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                                    app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                                                }
                                                app.fadeTransitionIsOn = false;
                                                selectProcess();
                                            }, app.fadeTransitionTime * 1000);
                                        } else {
                                            selectProcess();
                                        }
                                    }
                                    if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                                        options.linkedObjects.splice(0);
                                    }
                                    localChoice.selectDelayTimer = 0;
                                    delete localChoice.selectDelayTimer;
                                }, localChoice.selectDelayTime);
                            }
                        } else {
                            if (localChoice.customTextfieldIsOn && !options.isOverDlg && !localChoice.isActive) {
                                wordDialog.choice = localChoice;
                                wordDialog.row = localRow;
                                wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                                wordDialog.prevText = localChoice.wordChangeSelect || '';
                                wordDialog.isWord = true;
                                wordDialog.currentDialog = 'dlgCommon';
                                wordDialog.cFunc = (e, wordText) => {
                                    if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                        if (wordDialog.isWord) wordDialog.choice.wordChangeSelect = wordText;
                                        options.isOverDlg = true;
                                        wordDialog.isForced = false;
                                        tmpActivatedMap.delete(wordDialog.choice.id);
                                        selectedOneMore(wordDialog.choice, wordDialog.row, options);
                                    }
                                }
                                
                                return;
                            }
                            if (localChoice.confirmIsOn && !options.isOverDlg) {
                                wordDialog.choice = localChoice;
                                wordDialog.row = localRow;
                                wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                                wordDialog.isWord = false;
                                wordDialog.currentDialog = 'dlgCommon';
                                wordDialog.cFunc = (e) => {
                                    if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                        options.isOverDlg = true;
                                        wordDialog.isForced = false;
                                        tmpActivatedMap.delete(wordDialog.choice.id);
                                        selectedOneMore(wordDialog.choice, wordDialog.row, options);
                                    }
                                }
                                
                                return;
                            }
                            if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                                if (localChoice.isFadeTransition) {
                                    if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                                        app.fadeTransitionColor = '000000FF';
                                    } else {
                                        app.fadeTransitionColor = localChoice.fadeTransitionColor;
                                    }
                                    if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                                        app.fadeTransitionTime = 0.25;
                                    } else {
                                        app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                                    }
                                    app.fadeTransitionIsOn = true;
                                    window.setTimeout(() => {
                                        if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                            app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                                        }
                                        app.fadeTransitionIsOn = false;
                                        selectProcess();
                                    }, app.fadeTransitionTime * 1000);
                                } else {
                                    selectProcess();
                                }
                            }
                            if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                                options.linkedObjects.splice(0);
                            }
                        }
                    }
                } else if (typeof localChoice.multipleScoreId !== 'undefined') {
                    const point = pointTypeMap.get(localChoice.multipleScoreId);
                    if (typeof point !== 'undefined') {
                        if (typeof localChoice.numMultipleTimesPluss === 'undefined') localChoice.numMultipleTimesPluss = 0;
                        if (localChoice.numMultipleTimesPluss > point.startingSum) {
                            point.startingSum += 1;
                        }
                    }
                }
            }
        } else {
            for (let i = 0; i < localChoice.scores.length; i++) {
                const score = localChoice.scores[i];
                if (score.setValue) delete score.setValue;
            }
        }
    }
    checkDynamicRequirements();
}

export function selectedOneLess(localChoice: Choice | SelectableAddon, localRow: Row, options: ChoiceOptions) {
    resolveVarExpressions(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    const pointCheck = checkPoints(localChoice, false);
    let origRow = localRow;
    if (localRow.isResultRow) {
        const cMap = choiceMap.get(localChoice.id);
        if (typeof cMap !== 'undefined') {
            origRow = cMap.row;
        }
    }
    
    if (pointCheck) {
        const deselectProcess = () => {
            const tmpScores = new SvelteMap<string, number>();
            const isPos = localChoice.multipleUseVariable > 0;
            const selNum = Math.abs(localChoice.multipleUseVariable - 1);
            if (isPos) {
                for (let i = 0; i < localChoice.scores.length; i++) {
                    const score = localChoice.scores[i];
                    if (typeof score.isActiveMul !== 'undefined') {
                        if (score.isActiveMul[selNum]) {
                            const point = pointTypeMap.get(score.id);
                            if (typeof point !== 'undefined') {
                                let val = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.useExpression && score.mulValue && score.mulValue[selNum] ? score.mulValue[selNum] : score.value;
                                val = point.allowFloat ? val : Math.floor(val);
                                if (score.multiplyByTimes) {
                                    val = val * (selNum + 1);
                                }
                                point.startingSum += val;
                                let tmpScore = tmpScores.get(score.id);
                                if (typeof tmpScore !== 'undefined') {
                                    tmpScores.set(score.id, -val + tmpScore);
                                } else {
                                    tmpScores.set(score.id, -val);
                                }
                                delete score.isActiveMul[selNum];
                                if (score.mulValue) delete score.mulValue[selNum];
                                if (selNum === 0) delete score.setValue;
                            }
                        }
                    }
                }
                if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
                    if (localChoice.isActivateRandom && typeof localChoice.activatedRandomMul !== 'undefined' && typeof localChoice.activatedRandomMul[selNum] !== 'undefined') {
                        for (let i = 0; i < localChoice.activatedRandomMul[selNum].length; i++) {
                            const cID = localChoice.activatedRandomMul[selNum][i].split('/ON#');
                            const cMap = choiceMap.get(cID[0]);
                            if (typeof cMap !== 'undefined') {
                                const fRow = cMap.row;
                                const fChoice = cMap.choice;
                                const forceNum = cID.length > 1 ? Number(cID[1]) : 0;
                                const newOptions = {...options};
                                newOptions.isOverDlg = false;
                                newOptions.isOverImg = false;
                                deselectForceActivate(localChoice, fChoice, fRow, forceNum, newOptions);
                            }
                        }
                        localChoice.activatedRandomMul.splice(selNum, 1);
                    } else {
                        const list = localChoice.activateThisChoice.split(',');
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i].split('/ON#');
                            const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                            const cMap = choiceMap.get(item[0]);
                            if (typeof cMap !== 'undefined') {
                                const fRow = cMap.row;
                                const fChoice = cMap.choice;
                                if (selNum === 0 || fChoice.isSelectableMultiple) {
                                    const newOptions = {...options};
                                    newOptions.isOverDlg = false;
                                    newOptions.isOverImg = false;
                                    deselectForceActivate(localChoice, fChoice, fRow, forceNum, newOptions);
                                }
                            } else {
                                const groupData = groupMap.get(item[0]);
                                if (typeof groupData !== 'undefined') {
                                    const groupEle = groupData.elements;
                                    for (let j = 0; j < groupEle.length; j++) {
                                        const cMap = choiceMap.get(groupEle[j]);
                                        if (typeof cMap !== 'undefined') {
                                            const fRow = cMap.row;
                                            const fChoice = cMap.choice;
                                            if (selNum === 0 || fChoice.isSelectableMultiple) {
                                                const newOptions = {...options};
                                                newOptions.isOverDlg = false;
                                                newOptions.isOverImg = false;
                                                deselectForceActivate(localChoice, fChoice, fRow, forceNum, newOptions);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if (localChoice.discountOther) {
                    if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined' && (localChoice.stackableDiscount || !localChoice.stackableDiscount && localChoice.multipleUseVariable === 1)) {
                        if (typeof localChoice.discountPointTypes === 'undefined') localChoice.discountPointTypes = [];
                        if (localChoice.isDisChoices) {
                            const dList = new Set<string>();
                            if (typeof localChoice.discountRows !== 'undefined') {
                                for (let i = 0; i < localChoice.discountRows.length; i++) {
                                    const dRow = rowMap.get(localChoice.discountRows[i]);
                                    if (typeof dRow !== 'undefined') {
                                        for (let j = 0; j < dRow.objects.length; j++) {
                                            const dChoice = dRow.objects[j];
                                            deselectDiscount(localChoice, dChoice);
                                            dList.add(dChoice.id);
                                        }
                                    }
                                }
                            }
                            if (typeof localChoice.discountChoices !== 'undefined') {
                                for (let i = 0; i < localChoice.discountChoices.length; i++) {
                                    if (!dList.has(localChoice.discountChoices[i])) {
                                        const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                        if (typeof cMap !== 'undefined') {
                                            deselectDiscount(localChoice, cMap.choice);
                                        }
                                    }
                                }
                            }
                        } else {
                            if (typeof localChoice.discountGroups !== 'undefined') {
                                for (let i = 0; i < localChoice.discountGroups.length; i++) {
                                    const groupData = groupMap.get(localChoice.discountGroups[i]);
                                    if (typeof groupData !== 'undefined') {
                                        for (let j = 0; j < groupData.elements.length; j++) {
                                            const cMap = choiceMap.get(groupData.elements[j]);
                                            if (typeof cMap !== 'undefined') {
                                                deselectDiscount(localChoice, cMap.choice);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            } else {
                const winningScores = getWinningScoreSet(localChoice);
                for (let i = 0; i < localChoice.scores.length; i++) {
                    const score = localChoice.scores[i];
                    if (typeof score.isActiveMulMinus === 'undefined') score.isActiveMulMinus = [];
                    if (winningScores.has(score) && !score.isActiveMulMinus[selNum]) {
                        const point = pointTypeMap.get(score.id);
                        if (typeof point !== 'undefined') {
                            let val = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                            val = point.allowFloat ? val : Math.floor(val);
                            if (score.multiplyByTimes) {
                                val = val * selNum;
                            }
                            point.startingSum += val;
                            let tmpScore = tmpScores.get(score.id);
                            if (typeof tmpScore !== 'undefined') {
                                tmpScores.set(score.id, -val + tmpScore);
                            } else {
                                tmpScores.set(score.id, -val);
                            }
                            score.isActiveMulMinus[selNum] = true;
                        }
                    }
                }
            }
            localChoice.multipleUseVariable -= 1;
            if (localChoice.multipleUseVariable === 0) {
                localChoice.isActive = false;
                if (isChoice) origRow.currentChoices -= 1;
                activatedMap.delete(localChoice.id);
            } else {
                if (localChoice.multipleUseVariable === -1) {
                    localChoice.isActive = true;
                    if (isChoice) origRow.currentChoices += 1;
                }
                activatedMap.set(localChoice.id, {multiple: localChoice.multipleUseVariable});
            }
            Array.from(activatedMap.entries()).forEach(([id, val]) => {
                const cMap = choiceMap.get(id);
                if (typeof cMap !== 'undefined') {
                    const aRow = cMap.row;
                    const aChoice = cMap.choice;
                    if (aChoice.id !== localChoice.id) {
                        if (!checkRequirements(aChoice.requireds)) {
                            if (aChoice.forcedActivated) {
                                delete aChoice.forcedActivated;
                                tmpActivatedMap.set(aChoice.id, {multiple: val.multiple});
                            }
                            if (val.multiple === 0) {
                                if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                if (aChoice.isActive) {
                                    const newOptions = {...options};
                                    newOptions.isOverDlg = false;
                                    newOptions.isOverImg = false;
                                    deselectObject(aChoice, aRow, newOptions);
                                }
                            } else if (val.multiple > 0) {
                                for (let i = 0; i < val.multiple; i++) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = false;
                                        newOptions.isOverImg = false;
                                        selectedOneLess(aChoice, aRow, newOptions);
                                    }
                                }
                            }
                        }
                    }
                }
            });
            if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                    const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                    if (typeof aRow !== 'undefined') {
                        aRow.allowedChoices -= localChoice.numbAddToAllowChoice;
                        if (aRow.allowedChoices >= 0 && aRow.currentChoices >= aRow.allowedChoices) {
                            for (let j = 0; j < aRow.objects.length; j++) {
                                const thisChoice = aRow.objects[j];
                                if (thisChoice.isActive) {
                                    if (!thisChoice.forcedActivated) {
                                        if (thisChoice.isSelectableMultiple) {
                                            let counter = thisChoice.multipleUseVariable;
                                            for (let k = 0; k < counter; k++) {
                                                const newOptions = {...options};
                                                newOptions.isOverDlg = false;
                                                newOptions.isOverImg = false;
                                                selectedOneLess(thisChoice, aRow, newOptions);
                                            }
                                        } else {
                                            if (thisChoice.isActive) {
                                                const newOptions = {...options};
                                                newOptions.isOverDlg = false;
                                                newOptions.isOverImg = false;
                                                deselectObject(thisChoice, aRow, newOptions);
                                            }
                                        }
                                    }
                                }    
                                if (aRow.allowedChoices >= aRow.currentChoices) {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
            if (selNum === 0) {
                if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
                    const word = wordMap.get(localChoice.idOfTheTextfieldWord);
                    if (typeof word !== 'undefined') {
                        word.replaceText = typeof localChoice.wordChangeDeselect === 'undefined' ? '' : localChoice.wordChangeDeselect;
                    }
                }
                if (localChoice.isImageUpload) {
                    if (typeof localChoice.defaultImage !== 'undefined') localChoice.image = localChoice.defaultImage;
                }
                if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                    for (let i = 0; i < localChoice.changedVariables.length; i++) {
                        const variable = variableMap.get(localChoice.changedVariables[i]);
                        if (typeof variable !== 'undefined') {
                            if (localChoice.changeType === '1') {
                                variable.isTrue = false;
                                variable.boolValue = false;
                            } else if (localChoice.changeType === '2') {
                                variable.isTrue = true;
                                variable.boolValue = true;
                            } else if (localChoice.changeType === '3') {
                                variable.isTrue = !variable.isTrue;
                                variable.boolValue = variable.isTrue;
                            }
                        }
                    }
                }
                processVariableModifications(localChoice, true);
                if (localChoice.backpackBtnRequirement) {
                    if (typeof app.btnBackpackIsOn !== 'undefined') {
                        app.btnBackpackIsOn -= 1;
                    }
                }
                if (localChoice.showAllAddons) {
                    if (typeof app.showAllAddons !== 'undefined') {
                        app.showAllAddons -= 1;
                    }
                }
                if (localChoice.changeBackground) {
                    if (localChoice.changeBgImage) {
                        if (typeof app.bgImageStack !== 'undefined') {
                            const idx = app.bgImageStack.findIndex(item => item.id === localChoice.id);
                            if (idx !== -1) app.bgImageStack.splice(idx, 1);
                            const leng = app.bgImageStack.length;
                            if (leng > 0) {
                                app.styling.backgroundImage = app.bgImageStack[leng - 1].data;
                            } else {
                                app.styling.backgroundImage = app.defaultBgImage || '';
                                delete app.bgImageStack;
                            }
                        }
                    } else {
                        if (typeof localChoice.changedBgColorCode !== 'undefined') {
                            if (typeof app.bgColorStack !== 'undefined') {
                                const idx = app.bgColorStack.findIndex(item => item.id === localChoice.id);
                                if (idx !== -1) app.bgColorStack.splice(idx, 1);
                                const leng = app.bgColorStack.length;
                                if (leng > 0) {
                                    app.styling.backgroundColor = app.bgColorStack[leng - 1].data;
                                } else {
                                    app.styling.backgroundColor = app.defaultBgColor || '#FFFFFFFF';
                                    delete app.bgColorStack;
                                }
                            }
                        }
                    }
                }
                
                if (localChoice.changePointBar) {
                    if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                        if (typeof app.barBgColorStack !== 'undefined') {
                            const idx = app.barBgColorStack.findIndex(item => item.id === localChoice.id);
                            if (idx !== -1) app.barBgColorStack.splice(idx, 1);
                            const leng = app.barBgColorStack.length;
                            if (leng > 0) {
                                app.styling.barBackgroundColor = app.barBgColorStack[leng - 1].data;
                            } else {
                                app.styling.barBackgroundColor = app.defaultBarBgColor || '#FFFFFFFF';
                                delete app.barBgColorStack;
                            }
                        }
                    }
                    if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                        if (typeof app.barIconColorStack !== 'undefined') {
                            const idx = app.barIconColorStack.findIndex(item => item.id === localChoice.id);
                            if (idx !== -1) app.barIconColorStack.splice(idx, 1);
                            const leng = app.barIconColorStack.length;
                            if (leng > 0) {
                                app.styling.barIconColor = app.barIconColorStack[leng - 1].data;
                            } else {
                                app.styling.barIconColor = app.defaultBarIconColor || '#0000008A';
                                delete app.barIconColorStack;
                            }
                        }
                    }
                    if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                        if (typeof app.barTextColorStack !== 'undefined') {
                            const idx = app.barTextColorStack.findIndex(item => item.id === localChoice.id);
                            if (idx !== -1) app.barTextColorStack.splice(idx, 1);
                            const leng = app.barTextColorStack.length;
                            if (leng > 0) {
                                app.styling.barTextColor = app.barTextColorStack[leng - 1].data;
                            } else {
                                app.styling.barTextColor = app.defaultBarIconColor || '#000000';
                                delete app.barTextColorStack;
                            }
                        }
                    }
                }
                if (localChoice.changeTemplates) {
                    if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                        const list = localChoice.changeTemplatesList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                revertTemplate(tChoice, localChoice.id);
                                if (localChoice.changeAddonTemplate) {
                                    for (let j = 0; j < tChoice.addons.length; j++) {
                                        const tAddon = tChoice.addons[j];
                                        revertTemplate(tAddon, localChoice.id);
                                    }
                                }
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                revertTemplate(tRow, localChoice.id);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        revertTemplate(gtRow, localChoice.id);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        revertTemplate(gtChoice, localChoice.id);
                                        if (localChoice.changeAddonTemplate) {
                                            for (let k = 0; k < gtChoice.addons.length; k++) {
                                                const gtAddon = gtChoice.addons[k];
                                                revertTemplate(gtAddon, localChoice.id);
                                            }
                                        }
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                if (localChoice.changeWidth) {
                    if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                        const list = localChoice.changeWidthList.split(',');
                        
                        for (let i = 0; i < list.length; i++) {
                            const item = list[i];
                            const cMap = choiceMap.get(item);
                            if (typeof cMap !== 'undefined') {
                                const tChoice = cMap.choice;
                                revertWidth(tChoice, localChoice.id);
                                continue;
                            }
                            const tRow = rowMap.get(item);
                            if (typeof tRow !== 'undefined') {
                                revertWidth(tRow, localChoice.id);
                                continue;
                            }
                            const groupData = groupMap.get(item);
                            if (typeof groupData !== 'undefined') {
                                const groupRowEle = groupData.rowElements;
                                for (let j = 0; j < groupRowEle.length; j++) {
                                    const gtRow = rowMap.get(groupRowEle[j]);
                                    if (typeof gtRow !== 'undefined') {
                                        revertWidth(gtRow, localChoice.id);
                                    }
                                }
                                const groupEle = groupData.elements;                                    
                                for (let j = 0; j < groupEle.length; j++) {
                                    const gcMap = choiceMap.get(groupEle[j]);
                                    if (typeof gcMap !== 'undefined') {
                                        const gtChoice = gcMap.choice;
                                        revertWidth(gtChoice, localChoice.id);
                                    }
                                }
                                continue;
                            }
                        }
                    }
                }
                if (localChoice.setBgmIsOn && bgmPlayer) {
                    if (localChoice.bgmId) {
                        bgmVariables.bgmIsPlaying = false;
                        playBgm(localChoice, localChoice.bgmId, 0);
                    }
                }
                if (localChoice.muteBgm && bgmPlayer) {
                    const player = get(bgmPlayer);
                    app.isMute = false;
                    if (player && typeof player.unMute === 'function') {
                        player.unMute();
                    }
                }
                if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
                    for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                        const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                        if (typeof hRow !== 'undefined') {
                            for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                                switch (localChoice.hiddenContentsType[j]) {
                                    case '1':
                                        hRow.objectTitleRemoved = false;
                                        break;
                                    case '2':
                                        hRow.objectImageRemoved = false;
                                        break;
                                    case '3':
                                        hRow.objectTextRemoved = false;
                                        break;
                                    case '4':
                                        hRow.objectScoreRemoved = false;
                                        break;
                                    case '5':
                                        hRow.objectRequirementRemoved = false;
                                        break;
                                    case '6':
                                        hRow.addonTitleRemoved = false;
                                        break;
                                    case '7':
                                        hRow.addonImageRemoved = false;
                                        break;
                                    case '8':
                                        hRow.addonTextRemoved = false;
                                        break;
                                    default:
                                        break;
                                }
                            }
                        }
                    }
                }
            }
            applyBatchModificationList(
                localChoice.batchModificationIdsOnDeselect,
                localChoice.batchModificationsRandomIsOnDeselect,
                localChoice.batchModificationsRandomCountDeselect,
                tmpScores
            );
            deselectUpdateScore(localChoice, tmpScores, 0, undefined, undefined, options);
            activateTempChoices(options);
            if (!localChoice.isActive && localChoice.deselectParent && localChoice.parentId) {
                const pMap = choiceMap.get(localChoice.parentId);
                if (typeof pMap !== 'undefined') {
                    const pChoice = pMap.choice;
                    if (pChoice.isActive) {
                        if (pChoice.isSelectableMultiple && pChoice.isMultipleUseVariable) {
                            const pNum = pChoice.multipleUseVariable;
                            for (let i = 0; i < Math.abs(pNum); i++) {
                                if (pNum > 0) {
                                    selectedOneLess(pChoice, localRow, options);
                                } else {
                                    selectedOneMore(pChoice, localRow, options);
                                }
                            }
                        } else {
                            deselectObject(pChoice, localRow, options);
                        }
                    }
                }
            }
            reselectListedChoices(localChoice, options, 'deselect');
        }
        if (!localRow.isInfoRow && !localChoice.isNotSelectable && !localChoice.selectOnce) {
            if (localChoice.isMultipleUseVariable) {
                if (typeof localChoice.numMultipleTimesMinus === 'undefined') localChoice.numMultipleTimesMinus = 0;
                if (localChoice.multipleUseVariable > localChoice.numMultipleTimesMinus) {
                    if (localChoice.isSelectDelayed && typeof localChoice.selectDelayTime !== 'undefined') {
                        if (!localChoice.selectDelayTimer) {
                            localChoice.selectDelayTimer = window.setTimeout(() => {
                                if (localChoice.customTextfieldIsOn && !options.isOverDlg && localChoice.multipleUseVariable === localChoice.numMultipleTimesMinus! + 1) {
                                    wordDialog.choice = localChoice;
                                    wordDialog.row = localRow;
                                    wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                                    wordDialog.isWord = true;
                                    wordDialog.currentDialog = 'dlgCommon';
                                    wordDialog.isDeselect = true;
                                    wordDialog.cFunc = (e, wordText) => {
                                        if (e.detail.action === 'deselect') {
                                            options.isOverDlg = true;
                                            selectedOneLess(localChoice, localRow, options);
                                        } else if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.choice.idOfTheTextfieldWord) {
                                            if (wordDialog.isWord) {
                                                wordDialog.choice.wordChangeSelect = wordText;
                                                const word = wordMap.get(wordDialog.choice.idOfTheTextfieldWord);
                                                if (typeof word !== 'undefined') {
                                                    word.replaceText = wordDialog.choice.wordChangeSelect || '';
                                                }
                                            }
                                            options.isOverDlg = true;
                                        }
                                        delete wordDialog.isDeselect;
                                    }
                                    return;
                                }
                                if (localChoice.confirmOnDeselect && !options.isOverDlg && localChoice.multipleUseVariable === localChoice.numMultipleTimesMinus! + 1) {
                                    wordDialog.choice = localChoice;
                                    wordDialog.row = localRow;
                                    wordDialog.context = getDeselectConfirmText(localChoice);
                                    wordDialog.isWord = false;
                                    wordDialog.currentDialog = 'dlgCommon';
                                    wordDialog.cFunc = (e) => {
                                        if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                            options.isOverDlg = true;
                                            selectedOneLess(wordDialog.choice, wordDialog.row, options);
                                        }
                                    }
                                    return;
                                }
                                
                                if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                                    if (localChoice.isFadeTransition) {
                                        if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                                            app.fadeTransitionColor = '000000FF';
                                        } else {
                                            app.fadeTransitionColor = localChoice.fadeTransitionColor;
                                        }
                                        if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                                            app.fadeTransitionTime = 0.25;
                                        } else {
                                            app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                                        }
                                        app.fadeTransitionIsOn = true;
                                        window.setTimeout(() => {
                                            if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                                app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                                            }
                                            app.fadeTransitionIsOn = false;
                                            deselectProcess();
                                        }, app.fadeTransitionTime * 1000);
                                    } else {
                                        deselectProcess();
                                    }
                                }
                                if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                                    options.linkedObjects.splice(0);
                                }
                                localChoice.selectDelayTimer = 0;
                                delete localChoice.selectDelayTimer;
                            }, localChoice.selectDelayTime);
                        }
                    } else {
                        if (localChoice.customTextfieldIsOn && !options.isOverDlg && localChoice.multipleUseVariable === localChoice.numMultipleTimesMinus! + 1) {
                            wordDialog.choice = localChoice;
                            wordDialog.row = localRow;
                            wordDialog.context = typeof localChoice.wordPromptText !== 'undefined' ? localChoice.wordPromptText : '';
                            wordDialog.prevText = localChoice.wordChangeSelect || '';
                            wordDialog.isWord = true;
                            wordDialog.currentDialog = 'dlgCommon';
                            wordDialog.isDeselect = true;
                            wordDialog.cFunc = (e, wordText) => {
                                if (e.detail.action === 'deselect') {
                                    options.isOverDlg = true;
                                    selectedOneLess(localChoice, localRow, options);
                                } else if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.choice.idOfTheTextfieldWord) {
                                    if (wordDialog.isWord) {
                                        wordDialog.choice.wordChangeSelect = wordText;
                                        const word = wordMap.get(wordDialog.choice.idOfTheTextfieldWord);
                                        if (typeof word !== 'undefined') {
                                            word.replaceText = wordDialog.choice.wordChangeSelect || '';
                                        }
                                    }
                                    options.isOverDlg = true;
                                }
                                delete wordDialog.isDeselect;
                            }
                            return;
                        }
                        if (localChoice.confirmOnDeselect && !options.isOverDlg && localChoice.multipleUseVariable === localChoice.numMultipleTimesMinus! + 1) {
                            wordDialog.choice = localChoice;
                            wordDialog.row = localRow;
                            wordDialog.context = getDeselectConfirmText(localChoice);
                            wordDialog.isWord = false;
                            wordDialog.currentDialog = 'dlgCommon';
                            wordDialog.cFunc = (e) => {
                                if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                    options.isOverDlg = true;
                                    selectedOneLess(wordDialog.choice, wordDialog.row, options);
                                }
                            }
                            return;
                        }
                        
                        if (options.linkedObjects.indexOf(localChoice.id) === -1) {
                            if (localChoice.isFadeTransition) {
                                if (typeof localChoice.fadeTransitionColor === 'undefined' || localChoice.fadeTransitionColor === '') {
                                    app.fadeTransitionColor = '000000FF';
                                } else {
                                    app.fadeTransitionColor = localChoice.fadeTransitionColor;
                                }
                                if (typeof localChoice.fadeInTransitionTime === 'undefined') {
                                    app.fadeTransitionTime = 0.25;
                                } else {
                                    app.fadeTransitionTime = localChoice.fadeInTransitionTime / 1000;
                                }
                                app.fadeTransitionIsOn = true;
                                window.setTimeout(() => {
                                    if (typeof localChoice.fadeOutTransitionTime !== 'undefined') {
                                        app.fadeTransitionTime = localChoice.fadeOutTransitionTime / 1000;
                                    }
                                    app.fadeTransitionIsOn = false;
                                    deselectProcess();
                                }, app.fadeTransitionTime * 1000);
                            } else {
                                deselectProcess();
                            }
                        }
                        if (options.linkedObjects.indexOf(localChoice.id) === 0) {
                            options.linkedObjects.splice(0);
                        }
                    }
                }
            } else if (typeof localChoice.multipleScoreId !== 'undefined') {
                const point = pointTypeMap.get(localChoice.multipleScoreId);
                if (typeof point !== 'undefined') {
                    if (typeof localChoice.numMultipleTimesMinus === 'undefined') localChoice.numMultipleTimesMinus = 0;
                    if (point.startingSum > localChoice.numMultipleTimesMinus) {
                        point.startingSum -= 1;
                    }
                }
            }
        }
    }
}

function updateScores(localChoice: Choice | SelectableAddon, tmpScores: TempScore, count: number, changedScores = new Set<string>()) {
    const activated = Array.from(activatedMap.keys());
    for (let i = 0; i < activated.length; i++) {
        const id = activated[i];
        const cMap = choiceMap.get(id);
        if (typeof cMap !== 'undefined') {
            const aRow = cMap.row;
            const aChoice = cMap.choice;
            if (aChoice.id === localChoice.id) continue;
            const thisTmpScores = new SvelteMap<string, number>();
            let isDiscounted = false;
            let isChanged = false;
            if (localChoice.useDiscountCount && !localChoice.appliedDisChoices) localChoice.appliedDisChoices = [];
            for (let j = 0; j < aChoice.scores.length; j++) {
                const aScore = aChoice.scores[j];
                if (!aScore.isNotRecalculatable) {
                    const point = pointTypeMap.get(aScore.id);
                    if (typeof point !== 'undefined') {
                        if (localChoice.discountOther && aScore.isChangeDiscount && typeof aScore.tmpDisScore !== 'undefined') {
                            const mul = aChoice.multipleUseVariable;
                            const count = localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable && localChoice.stackableDiscount && localChoice.discountCount ? localChoice.discountCount * localChoice.multipleUseVariable : localChoice.discountCount;
                            if (!localChoice.useDiscountCount || (localChoice.useDiscountCount && count && count > localChoice.appliedDisChoices!.length)) {
                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                    for (let k = mul - 1; k >= 0; k--) {
                                        if (aChoice.isActive) {
                                            point.startingSum += aScore.tmpDisScore;
                                        }
                                    }
                                    if (aChoice.isActive) {
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                    }
                                } else if (!aChoice.isSelectableMultiple) {
                                        point.startingSum += aScore.tmpDisScore;
                                        thisTmpScores.set(aScore.id, aScore.tmpDisScore);
                                        delete aScore.isChangeDiscount;
                                        delete aScore.tmpDisScore;
                                }
                                isChanged = true;
                                if (aChoice.isActive) {
                                    aScore.appliedDiscount = true;
                                    isDiscounted = true;
                                }
                            }
                        }
                        if (!changedScores.has(aScore.idx)) {
                            const hasScore = localChoice.scores.length > 0;
                            const scoreLeng = localChoice.scores.length || 1;
                            for (let k = 0; k < scoreLeng; k++) {
                                const lScore = hasScore ? localChoice.scores[k] : null;
                                const tmpScore = lScore ? (tmpScores.get(lScore.id) || 0) : 0;
                                const lPoint = lScore ? pointTypeMap.get(lScore.id) : null;
                                if (!hasScore || hasScore && lPoint) {
                                    if (aChoice.isActive) {
                                        const afterSelected = isWinningScore(aChoice, aScore);
                                        const tmpActivated: SvelteMap<string, ActivatedMap> = new SvelteMap(JSON.parse(JSON.stringify([...activatedMap])));
                                        tmpActivated.delete(localChoice.id);
                                        aRow.currentChoices -= 1;
                                        if (lPoint) lPoint.startingSum += tmpScore;
                                        const beforeSelected = isWinningScore(aChoice, aScore, tmpActivated);
                                        aRow.currentChoices += 1;
                                        if (lPoint) lPoint.startingSum -= tmpScore;
                                        if (beforeSelected !== afterSelected) {
                                            if (!aScore.setValue) setScoreValue(point, aScore);
                                            let scoreVal = aScore.discountIsOn && aScore.appliedDiscount && typeof aScore.discountScore !== 'undefined' ? aScore.discountScore : aScore.value;
                                            scoreVal = point.allowFloat ? scoreVal : Math.floor(scoreVal);
                                            if (beforeSelected) {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (typeof aScore.isActiveMul !== 'undefined' && aScore.isActiveMul[l]) {
                                                            point.startingSum += scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            aScore.isActiveMul[l] = false;
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (aScore.isActive) {
                                                        point.startingSum += scoreVal;
                                                        thisTmpScores.set(aScore.id, scoreVal);
                                                        delete aScore.isActive;
                                                    }
                                                }
                                            } else {
                                                if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable && typeof aChoice.numMultipleTimesMinus !== 'undefined') {
                                                    const mul = aChoice.multipleUseVariable;
                                                    if (typeof aScore.isActiveMul === 'undefined') aScore.isActiveMul = [];
                                                    for (let l = mul - 1; l >= 0; l--) {
                                                        if (!aScore.isActiveMul[l]) {
                                                            point.startingSum -= scoreVal;
                                                            thisTmpScores.set(aScore.id, scoreVal);
                                                            aScore.isActiveMul[l] = true;
                                                        }
                                                    }
                                                } else if (!aChoice.isSelectableMultiple) {
                                                    if (!aScore.isActive) {
                                                        point.startingSum -= scoreVal;
                                                        thisTmpScores.set(aScore.id, scoreVal);
                                                        aScore.isActive = true;
                                                    }
                                                }
                                            }
                                            if (!isChanged) {
                                                isChanged = true;
                                            }
                                            changedScores.add(aScore.idx);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (isDiscounted && localChoice.appliedDisChoices) {
                if (localChoice.appliedDisChoices.indexOf(aChoice.id) === -1) localChoice.appliedDisChoices.push(aChoice.id);
            }
            if (isChanged) updateScores(aChoice, thisTmpScores, ++count, changedScores);
        }
    }
}
function selectObjectL(str: string, newActivatedList: string[]) {
    let cStr = str.split('/IMG#');
    const strImg = cStr.length > 1 ? cStr[1].replace(/\/CHAR#/g, ',') : '';
    cStr = cStr[0].split('/WORD#');
    const strWord = cStr.length > 1 ? cStr[1].replace(/\/CHAR#/g, ',') : '';
    cStr = cStr[0].split('/RND#');
    const strRnd = cStr.length > 1 ? cStr[1].split('/AND#') : '';
    cStr = cStr[0].split('/RS#');
    const strRS = cStr.length > 1 ? cStr[1] : '';
    const strId = cStr[0];
    const cMap = choiceMap.get(strId);
    if (typeof cMap !== 'undefined') {
        const localRow = cMap.row;
        const localChoice = cMap.choice;
        const strRSMap = new Map<number, number>();
        const isChoice = typeof localChoice.parentId === 'undefined';
        if (strRS) {
            const rStr = strRS.split('/AND#');
            for (let i = 0; i < rStr.length; i++) {
                const sStr = rStr[i].split(':');
                const index = Number(sStr[0]);
                const value = Number(sStr[1]);
                if (!Number.isNaN(index)) {
                    strRSMap.set(index, Number.isNaN(value) ? 0 : value);
                }
            }
        }
        for (let i = 0; i < localChoice.scores.length; i++) {
            const score = localChoice.scores[i];
            const point = pointTypeMap.get(score.id);
            if (typeof point !== 'undefined' && !score.setValue){
                if (strRSMap.size > 0 && strRSMap.has(i)) {
                    score.value = strRSMap.get(i)!;
                    score.setValue = true;
                } else {
                    setScoreValue(point, score);
                }
            }
        }
        const tmpScores = new SvelteMap<string, number>();
        localChoice.isActive = true;
        activatedMap.set(localChoice.id, {multiple: 0});
        if (isChoice) localRow.currentChoices += 1;
        if (localChoice.discountOther) {
            if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                if (localChoice.isDisChoices) {
                    const dList = new Set<string>();
                    if (typeof localChoice.discountRows !== 'undefined') {
                        for (let i = 0; i < localChoice.discountRows.length; i++) {
                            const dRow = rowMap.get(localChoice.discountRows[i]);
                            if (typeof dRow !== 'undefined') {
                                for (let j = 0; j < dRow.objects.length; j++) {
                                    const dChoice = dRow.objects[j];
                                    selectDiscount(localChoice, dChoice);
                                    dList.add(dChoice.id);
                                }
                            }
                        }
                    }
                    if (typeof localChoice.discountChoices !== 'undefined') {
                        for (let i = 0; i < localChoice.discountChoices.length; i++) {
                            if (!dList.has(localChoice.discountChoices[i])) {
                                const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                if (typeof cMap !== 'undefined') {
                                    const dChoice = cMap.choice;
                                    selectDiscount(localChoice, dChoice);
                                }
                            }
                        }
                    }
                } else {
                    if (typeof localChoice.discountGroups !== 'undefined') {
                        for (let i = 0; i < localChoice.discountGroups.length; i++) {
                            const groupData = groupMap.get(localChoice.discountGroups[i]);
                            if (typeof groupData !== 'undefined') {
                                for (let j = 0; j < groupData.elements.length; j++) {
                                    const cMap = choiceMap.get(groupData.elements[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const dChoice = cMap.choice;
                                        selectDiscount(localChoice, dChoice);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        let countSet = new Set<Choice | SelectableAddon>();
        const winningScores = getWinningScoreSet(localChoice);
        for (let i = 0; i < localChoice.scores.length; i++) {
            const score = localChoice.scores[i];
            if (winningScores.has(score) && !score.isActive) {
                const point = pointTypeMap.get(score.id);
                if (typeof point !== 'undefined') {
                    let val = score.value;
                    if (score.useExpression && score.setValue) {
                        expDiscount(point, score);
                    }
                    if (score.appliedDiscount && typeof score.discountScore !== 'undefined') {
                        val = score.discountScore;
                    } else if (score.discountIsOn && typeof score.discountScore !== 'undefined' && score.discountedFrom && score.discountedFrom.length > 0) {
                        let isDiscounted = false;
                        for (let j = 0; j < score.discountedFrom.length; j++) {
                            const cMap = choiceMap.get(score.discountedFrom[j]);
                            if (typeof cMap !== 'undefined') {
                                const dChoice = cMap.choice;
                                if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                    const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable && dChoice.stackableDiscount ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                                    if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                    if (count > dChoice.appliedDisChoices.length) {
                                        countSet.add(dChoice);
                                        val = score.discountScore;
                                        score.appliedDiscount = true;
                                        isDiscounted = true;
                                        break;
                                    }
                                } else {
                                    val = score.discountScore;
                                    score.appliedDiscount = true;
                                    isDiscounted = true;
                                    break;
                                }
                            }
                        }
                        if (!isDiscounted && typeof score.tmpDiscount !== 'undefined') {
                            for (let j = 0; j < score.tmpDiscount.length; j++) {
                                if (val > score.tmpDiscount[j].discountedValue) val = score.tmpDiscount[j].discountedValue;
                            }
                        }
                    }
                    val = point.allowFloat ? val : Math.floor(val);
                    point.startingSum -= val;
                    score.isActive = true;
                    let tmpScore = tmpScores.get(score.id);
                    if (typeof tmpScore !== 'undefined') {
                        tmpScores.set(score.id, val + tmpScore);
                    } else {
                        tmpScores.set(score.id, val);
                    }
                }
            }
        }
        if (countSet.size > 0) {
            countSet.forEach((dChoice) => {
                if (dChoice.appliedDisChoices) {
                    if (dChoice.appliedDisChoices.indexOf(localChoice.id) === -1) dChoice.appliedDisChoices.push(localChoice.id);
                }
            });
        }
        if (localChoice.duplicateRow) {
            if (typeof localChoice.duplicateRowId !== 'undefined' && typeof localChoice.duplicateRowPlace !== 'undefined') {
                duplicateRow(localChoice, localRow);
            }
        }
        
        if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
            const activatedIds = new Set(newActivatedList.map(item => item.split('/ON#')[0]));
            if (localChoice.isActivateRandom && typeof localChoice.numActivateRandom !== 'undefined') {
                if (strRnd === '') {
                    let rList = localChoice.activateThisChoice.split(',').filter(item => activatedIds.has(item.split('/ON#')[0]));
                    const rNum = localChoice.numActivateRandom > rList.length ? rList.length : localChoice.numActivateRandom;
                    let tmpSet = new Set<string>();
                    for (let i = 0; i < rList.length; i++) {
                        const cMap = choiceMap.get(rList[i]);
                        if (typeof cMap !== 'undefined') {
                            const rChoice = cMap.choice;
                            if (!checkRequirements(rChoice.requireds)) {
                                const tmp = rList[i];
                                rList.splice(i, 1);
                                rList.push(tmp);
                            }
                        }
                    }
                    for (let i = rList.length - 1; i >= 0; i--) {
                        tmpSet.add(rList[i]);
                    }
                    rList = [...tmpSet].reverse();
                    localChoice.activatedRandom = rList.slice(0, rNum);
                    for (let i = 0; i < rNum; i++) {
                        const rId = localChoice.activatedRandom[i].split('/ON#');
                        const cMap = choiceMap.get(rId[0]);
                        if (typeof cMap !== 'undefined') {
                            const rChoice = cMap.choice;
                            if (!localChoice.isAllowDeselect) {
                                if (rChoice.isSelectableMultiple && rChoice.isMultipleUseVariable) {
                                    const tmpNum = parseInt(rId[1]);
                                    for (let j = 0; j < Math.abs(tmpNum); j++) {
                                        if (tmpNum > 0 && typeof rChoice.numMultipleTimesMinus !== 'undefined') {
                                            rChoice.numMultipleTimesMinus++;
                                        } else if (tmpNum < 0 && typeof rChoice.numMultipleTimesPluss !== 'undefined') {
                                            rChoice.numMultipleTimesPluss--;
                                        }
                                    }
                                }
                                rChoice.forcedActivated = true;
                            }
                            if (!rChoice.isSelectableMultiple) {
                                if (typeof rChoice.activatedFrom === 'undefined') rChoice.activatedFrom = 0;
                                rChoice.activatedFrom += 1;
                            }
                        }
                    }
                } else {
                    let rList = strRnd.filter(item => activatedIds.has(item.split('/RON#')[0]));
                    localChoice.activatedRandom = rList;
                    for (let i = 0; i < rList.length; i++) {
                        const rId = localChoice.activatedRandom[i].split('/RON#');
                        const cMap = choiceMap.get(rId[0]);
                        
                        if (typeof cMap !== 'undefined') {
                            const rChoice = cMap.choice;
                            if (!localChoice.isAllowDeselect) {
                                if (rChoice.isSelectableMultiple && rChoice.isMultipleUseVariable) {
                                    const tmpNum = parseInt(rId[1]);
                                    for (let j = 0; j < Math.abs(tmpNum); j++) {
                                        if (tmpNum > 0 && typeof rChoice.numMultipleTimesMinus !== 'undefined') {
                                            rChoice.numMultipleTimesMinus++;
                                        } else if (tmpNum < 0 && typeof rChoice.numMultipleTimesPluss !== 'undefined') {
                                            rChoice.numMultipleTimesPluss--;
                                        }
                                    }
                                }
                                rChoice.forcedActivated = true;
                            }
                            if (!rChoice.isSelectableMultiple) {
                                if (typeof rChoice.activatedFrom === 'undefined') rChoice.activatedFrom = 0;
                                rChoice.activatedFrom += 1;
                            }
                        }
                    }
                }
            } else {
                const list = localChoice.activateThisChoice.split(',');
                const aList = list.filter(item => activatedIds.has(item.split('/ON#')[0]));
                const nList = list.filter(item => !activatedIds.has(item.split('/ON#')[0]));
                for (let i = 0; i < aList.length; i++) {
                    const item = aList[i].split('/ON#');
                    const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                    const cMap = choiceMap.get(item[0]);
                    if (typeof cMap !== 'undefined') {
                        const fChoice = cMap.choice;
                        
                        if (!localChoice.isAllowDeselect) {
                            if (fChoice.isSelectableMultiple && fChoice.isMultipleUseVariable) {
                                if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                                    for (let j = 0; j < Math.abs(localChoice.multipleUseVariable); j++) {
                                        for (let k = 0; k < Math.abs(forceNum); k++) {
                                            if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                fChoice.numMultipleTimesMinus++;
                                            } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                fChoice.numMultipleTimesPluss--;
                                            }
                                        }
                                    }
                                } else {
                                    for (let j = 0; j < Math.abs(forceNum); j++) {
                                        if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                            fChoice.numMultipleTimesMinus++;
                                        } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                            fChoice.numMultipleTimesPluss--;
                                        }
                                    }
                                }
                            }
                            fChoice.forcedActivated = true;
                        }
                        if (!fChoice.isSelectableMultiple) {
                            if (typeof fChoice.activatedFrom === 'undefined') fChoice.activatedFrom = 0;
                            fChoice.activatedFrom += 1;
                        }
                    } else {
                        const groupData = groupMap.get(item[0]);
                        if (typeof groupData !== 'undefined') {
                            const groupEle = groupData.elements;
                            for (let j = 0; j < groupEle.length; j++) {
                                const cMap = choiceMap.get(groupEle[j]);
                                if (typeof cMap !== 'undefined') {
                                    const fChoice = cMap.choice;
                                    
                                    if (!localChoice.isAllowDeselect) {
                                        if (fChoice.isSelectableMultiple && fChoice.isMultipleUseVariable) {
                                            if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                                                for (let k = 0; k < Math.abs(localChoice.multipleUseVariable); k++) {
                                                    for (let l = 0; l < Math.abs(forceNum); l++) {
                                                        if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                            fChoice.numMultipleTimesMinus++;
                                                        } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                            fChoice.numMultipleTimesPluss--;
                                                        }
                                                    }
                                                }
                                            } else {
                                                for (let k = 0; k < Math.abs(forceNum); k++) {
                                                    if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                        fChoice.numMultipleTimesMinus++;
                                                    } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                        fChoice.numMultipleTimesPluss--;
                                                    }
                                                }
                                            }
                                        }
                                        fChoice.forcedActivated = true;
                                    }
                                    
                                    if (!fChoice.isSelectableMultiple) {
                                        if (typeof fChoice.activatedFrom === 'undefined') fChoice.activatedFrom = 0;
                                        fChoice.activatedFrom += 1;
                                    }
                                }
                            }
                        }
                    }
                }
                for (let i = 0; i < nList.length; i++) {
                    const item = nList[i].split('/ON#');
                    const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                    const cMap = choiceMap.get(item[0]);
                    if (typeof cMap !== 'undefined') {
                        const fChoice = cMap.choice;
                        tmpActivatedMap.set(fChoice.id, {multiple: forceNum, isAllowDeselect: localChoice.isAllowDeselect || false});
                    }
                }
            }
        }
        applyBatchModificationList(
            localChoice.batchModificationIds,
            localChoice.batchModificationsRandomIsOn,
            localChoice.batchModificationsRandomCount,
            tmpScores
        );
        if (localChoice.multiplyPointtypeIsOn && typeof localChoice.pointTypeToMultiply !== 'undefined' && typeof localChoice.multiplyWithThis !== 'undefined') {
            let count = 0;
            localChoice.multiplyPointtypeIsOnCheck = true;
            if (typeof localChoice.startingSumAtMultiply !== 'object') localChoice.startingSumAtMultiply = [];
            for (let i = 0; i < localChoice.pointTypeToMultiply.length; i++) {
                let point = pointTypeMap.get(localChoice.pointTypeToMultiply[i]);
                if (typeof point !== 'undefined') {
                    if (localChoice.multiplyPointtypeIsId && typeof localChoice.multiplyWithThis === 'string') {
                        let calcPoint = pointTypeMap.get(localChoice.multiplyWithThis);
                        if (typeof calcPoint !== 'undefined') {
                            localChoice.startingSumAtMultiply[i] = {value: point.startingSum, calcVal: calcPoint.startingSum};
                            point.startingSum *= calcPoint.startingSum;
                            point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                        } else {
                            count++;
                        }
                    } else if (typeof localChoice.multiplyWithThis === 'number') {
                        localChoice.startingSumAtMultiply[i] = {value: point.startingSum, calcVal: localChoice.multiplyWithThis};
                        point.startingSum *= localChoice.multiplyWithThis;
                        point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                    }
                } else {
                    count++;
                }
            }
            if (count === localChoice.pointTypeToMultiply.length) delete localChoice.multiplyPointtypeIsOnCheck;
            if (localChoice.multiplyPointtypeIsOnCheck) mdObjects.push(localChoice);
        }
        if (localChoice.dividePointtypeIsOn && typeof localChoice.pointTypeToDivide !== 'undefined' && typeof localChoice.divideWithThis !== 'undefined') {
            let count = 0;
            localChoice.dividePointtypeIsOnCheck = true;
            if (typeof localChoice.startingSumAtDivide !== 'object') localChoice.startingSumAtDivide = [];
            for (let i = 0; i < localChoice.pointTypeToDivide.length; i++) {
                let point = pointTypeMap.get(localChoice.pointTypeToDivide[i]);
                if (typeof point !== 'undefined') {
                    if (localChoice.dividedWithThis === 0) {
                        count++;
                    } else {
                        localChoice.startingSumAtDivide[i] = {value: point.startingSum, calcVal: localChoice.divideWithThis};
                        point.startingSum /= localChoice.divideWithThis;
                        point.startingSum = point.allowFloat ? point.startingSum : Math.floor(point.startingSum);
                    }
                } else {
                    count++;
                }
            }
            if (count === localChoice.pointTypeToDivide.length) delete localChoice.dividePointtypeIsOnCheck;
            if (!localChoice.multiplyPointtypeIsOnCheck && localChoice.dividePointtypeIsOnCheck) mdObjects.push(localChoice);
        }
        if (localChoice.setPointtypeIsOn && typeof localChoice.pointTypeToSet !== 'undefined' && typeof localChoice.setWithThis !== 'undefined') {
            let count = 0;
            localChoice.setPointtypeIsOnCheck = true;
            if (typeof localChoice.startingSumAtSet !== 'object') localChoice.startingSumAtSet = [];
            for (let i = 0; i < localChoice.pointTypeToSet.length; i++) {
                let point = pointTypeMap.get(localChoice.pointTypeToSet[i]);
                if (typeof point !== 'undefined') {
                    let val = 0;
                    try {
                        val = evaluateExpression(localChoice.setWithThis);
                        if (isNaN(val)) throw new Error('Invalid point set expression');
                        val = point.allowFloat ? val : Math.floor(val);
                    } catch (e) {
                        console.error(e);
                    }
                    localChoice.startingSumAtSet[i] = {value: point.startingSum, calcVal: val};
                    point.startingSum = val;
                } else {
                    count++;
                }
            }
            if (count === localChoice.pointTypeToSet.length) delete localChoice.setPointtypeIsOnCheck;
            if (!localChoice.multiplyPointtypeIsOnCheck && !localChoice.dividePointtypeIsOnCheck && localChoice.setPointtypeIsOnCheck) mdObjects.push(localChoice);
        }
        if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
            for (let i = 0; i < localChoice.changedVariables.length; i++) {
                const variable = variableMap.get(localChoice.changedVariables[i]);
                if (typeof variable !== 'undefined') {
                    if (localChoice.changeType === '1') {
                        variable.isTrue = true;
                        variable.boolValue = true;
                    } else if (localChoice.changeType === '2') {
                        variable.isTrue = false;
                        variable.boolValue = false;
                    } else if (localChoice.changeType === '3') {
                        variable.isTrue = !variable.isTrue;
                        variable.boolValue = variable.isTrue;
                    }
                }
            }
        }
        processVariableModifications(localChoice as Choice, false);
        if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
            for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                if (typeof aRow !== 'undefined') {
                    aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                }
            }
        }
        if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
            const word = wordMap.get(localChoice.idOfTheTextfieldWord);
            if (typeof word !== 'undefined') {
                if (localChoice.customTextfieldIsOn) {
                    word.replaceText = strWord;
                } else {
                    word.replaceText = localChoice.wordChangeSelect;
                }
            }
        }
        if (localChoice.isImageUpload) {
            localChoice.defaultImage = localChoice.image;
            localChoice.image = strImg;
        }
        if (localChoice.backpackBtnRequirement) {
            if (typeof app.btnBackpackIsOn === 'undefined') app.btnBackpackIsOn = 0;
            app.btnBackpackIsOn += 1;
        }
        if (localChoice.showAllAddons) {
            if (typeof app.showAllAddons === 'undefined') app.showAllAddons = 0;
            app.showAllAddons += 1;
        }
        if (localChoice.changeBackground) {
            if (localChoice.changeBgImage) {
                if (typeof localChoice.bgImage !== 'undefined') {
                    if (typeof app.bgImageStack === 'undefined') {
                        app.bgImageStack = [];
                        app.defaultBgImage = app.styling.backgroundImage || '';
                    }
                    app.bgImageStack.push({id: localChoice.id, data: localChoice.bgImage});
                    app.styling.backgroundImage = localChoice.bgImage;
                }
            } else {
                if (typeof localChoice.changedBgColorCode !== 'undefined') {
                    if (typeof app.bgColorStack === 'undefined') {
                        app.bgColorStack = [];
                        app.defaultBgColor = app.styling.backgroundColor || '';
                    }
                    app.bgColorStack.push({id: localChoice.id, data: localChoice.changedBgColorCode});
                    app.styling.backgroundColor = localChoice.changedBgColorCode;
                }
            }
        }
        
        if (localChoice.changePointBar) {
            if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                if (typeof app.barBgColorStack === 'undefined') {
                    app.barBgColorStack = [];
                    app.defaultBarBgColor = app.styling.barBackgroundColor || '#FFFFFFFF';
                }
                app.barBgColorStack.push({id: localChoice.id, data: localChoice.changedBarBgColor});
                app.styling.barBackgroundColor = localChoice.changedBarBgColor;
            }
            if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                if (typeof app.barIconColorStack === 'undefined') {
                    app.barIconColorStack = [];
                    app.defaultBarIconColor = app.styling.barIconColor || '#0000008A';
                }
                app.barIconColorStack.push({id: localChoice.id, data: localChoice.changedBarIconColor});
                app.styling.barIconColor = localChoice.changedBarIconColor;
            }
            if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                if (typeof app.barTextColorStack === 'undefined') {
                    app.barTextColorStack = [];
                    app.defaultBarTextColor = app.styling.barTextColor || '#000000';
                }
                app.barTextColorStack.push({id: localChoice.id, data: localChoice.changedBarTextColor});
                app.styling.barTextColor = localChoice.changedBarTextColor;
            }
        }
        if (localChoice.changeTemplates) {
            if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                const list = localChoice.changeTemplatesList.split(',');
                
                for (let i = 0; i < list.length; i++) {
                    const item = list[i];
                    const cMap = choiceMap.get(item);
                    if (typeof cMap !== 'undefined') {
                        const tChoice = cMap.choice;
                        applyTemplate(tChoice, localChoice.id, localChoice.changeToThisTemplate);
                        if (localChoice.changeAddonTemplate) {
                            for (let j = 0; j < tChoice.addons.length; j++) {
                                const tAddon = tChoice.addons[j];
                                applyTemplate(tAddon, localChoice.id, localChoice.changeToThisTemplate);
                            }
                        }
                        continue;
                    }
                    const tRow = rowMap.get(item);
                    if (typeof tRow !== 'undefined') {
                        applyTemplate(tRow, localChoice.id, localChoice.changeToThisTemplate);
                        continue;
                    }
                    const groupData = groupMap.get(item);
                    if (typeof groupData !== 'undefined') {
                        const groupRowEle = groupData.rowElements;
                        for (let j = 0; j < groupRowEle.length; j++) {
                            const gtRow = rowMap.get(groupRowEle[j]);
                            if (typeof gtRow !== 'undefined') {
                                applyTemplate(gtRow, localChoice.id, localChoice.changeToThisTemplate);
                            }
                        }
                        const groupEle = groupData.elements;                                    
                        for (let j = 0; j < groupEle.length; j++) {
                            const gcMap = choiceMap.get(groupEle[j]);
                            if (typeof gcMap !== 'undefined') {
                                const gtChoice = gcMap.choice;
                                applyTemplate(gtChoice, localChoice.id, localChoice.changeToThisTemplate);
                                if (localChoice.changeAddonTemplate) {
                                    for (let k = 0; k < gtChoice.addons.length; k++) {
                                        const gtAddon = gtChoice.addons[k];
                                        applyTemplate(gtAddon, localChoice.id, localChoice.changeToThisTemplate);
                                    }
                                }
                            }
                        }
                        continue;
                    }
                }
            }
        }
        if (localChoice.changeWidth) {
            if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                const list = localChoice.changeWidthList.split(',');
                
                for (let i = 0; i < list.length; i++) {
                    const item = list[i];
                    const cMap = choiceMap.get(item);
                    if (typeof cMap !== 'undefined') {
                        const tChoice = cMap.choice;
                        applyWidth(tChoice, localChoice.id, localChoice.changeToThisWidth);
                        continue;
                    }
                    const tRow = rowMap.get(item);
                    if (typeof tRow !== 'undefined') {
                        applyWidth(tRow, localChoice.id, localChoice.changeToThisWidth);
                        continue;
                    }
                    const groupData = groupMap.get(item);
                    if (typeof groupData !== 'undefined') {
                        const groupRowEle = groupData.rowElements;
                        for (let j = 0; j < groupRowEle.length; j++) {
                            const gtRow = rowMap.get(groupRowEle[j]);
                            if (typeof gtRow !== 'undefined') {
                                applyWidth(gtRow, localChoice.id, localChoice.changeToThisWidth);
                            }
                        }
                        const groupEle = groupData.elements;                                    
                        for (let j = 0; j < groupEle.length; j++) {
                            const gcMap = choiceMap.get(groupEle[j]);
                            if (typeof gcMap !== 'undefined') {
                                const gtChoice = gcMap.choice;
                                applyWidth(gtChoice, localChoice.id, localChoice.changeToThisWidth);
                            }
                        }
                        continue;
                    }
                }
            }
        }
        if (localChoice.setBgmIsOn) {
            if (localChoice.bgmId) {
                bgmVariables.bgmIsPlaying = true;
                
                if (bgmVariables.isBgmInit || localChoice.useAudioURL) {
                    playBgm(localChoice, localChoice.bgmId, 0);
                } else {
                    initYoutubePlayer(localChoice);
                    bgmVariables.isBgmInit = true;
                }
            }
        }
        if (localChoice.muteBgm && bgmPlayer) {
            const player = get(bgmPlayer);
            app.isMute = true;
            if (player && typeof player.mute === 'function') {
                player.mute();
            }
        }
        if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
            for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                if (typeof hRow !== 'undefined') {
                    if (!hRow.textIsRemoved) hRow.textIsRemoved = true;
                    for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                        switch (localChoice.hiddenContentsType[j]) {
                            case '1':
                                hRow.objectTitleRemoved = true;
                                break;
                            case '2':
                                hRow.objectImageRemoved = true;
                                break;
                            case '3':
                                hRow.objectTextRemoved = true;
                                break;
                            case '4':
                                hRow.objectScoreRemoved = true;
                                break;
                            case '5':
                                hRow.objectRequirementRemoved = true;
                                break;
                            case '6':
                                hRow.addonTitleRemoved = true;
                                break;
                            case '7':
                                hRow.addonImageRemoved = true;
                                break;
                            case '8':
                                hRow.addonTextRemoved = true;
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        updateScores(localChoice, tmpScores, 0);
    }
}
function selectedOneMoreL(str: string, newActivatedList: string[]) {
    let cStr = str.split('/IMG#');
    const strImg = cStr.length > 1 ? cStr[1].replace(/\/CHAR#/g, ',') : '';
    cStr = cStr[0].split('/WORD#');
    const strWord = cStr.length > 1 ? cStr[1].replace(/\/CHAR#/g, ',') : '';
    cStr = cStr[0].split('/RND#');
    const strRnd = cStr.length > 1 ? cStr[1].split('/AND#') : '';
    cStr = cStr[0].split('/RS#');
    const strRS = cStr.length > 1 ? cStr[1] : '';
    const strId = cStr[0].split('/ON#');
    const cMap = choiceMap.get(strId[0]);
    if (typeof cMap !== 'undefined') {
        const localChoice = cMap.choice;
        const localRow = cMap.row;
        const strRSMap = new Map<number, number>();
        const isChoice = typeof localChoice.parentId === 'undefined';
        if (strRS) {
            const rStr = strRS.split('/AND#');
            for (let i = 0; i < rStr.length; i++) {
                const sStr = rStr[i].split(':');
                const index = Number(sStr[0]);
                const value = Number(sStr[1]);
                if (!Number.isNaN(index)) {
                    strRSMap.set(index, Number.isNaN(value) ? 0 : value);
                }
            }
        }
        for (let i = 0; i < localChoice.scores.length; i++) {
            const score = localChoice.scores[i];
            const point = pointTypeMap.get(score.id);
            if (typeof point !== 'undefined' && !score.setValue){
                if (strRSMap.size > 0 && strRSMap.has(i)) {
                    score.value = strRSMap.get(i)!;
                    score.setValue = true;
                } else {
                    setScoreValue(point, score);
                }
            }
        }
        const tmpScores = new SvelteMap<string, number>();
        const wasActive = localChoice.isActive;
        const isPos = localChoice.multipleUseVariable >= 0;
        const selNum = Math.abs(localChoice.multipleUseVariable);
        if (!localChoice.isActive) {
            localChoice.isActive = true;
            if (isChoice) localRow.currentChoices += 1;
        }
        localChoice.multipleUseVariable++;
        activatedMap.set(localChoice.id, {multiple: localChoice.multipleUseVariable});
        if (isPos) {
            if (localChoice.discountOther) {
                if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined') {
                    if (localChoice.isDisChoices) {
                        const dList = new Set<string>();
                        if (typeof localChoice.discountRows !== 'undefined') {
                            for (let i = 0; i < localChoice.discountRows.length; i++) {
                                const dRow = rowMap.get(localChoice.discountRows[i]);
                                if (typeof dRow !== 'undefined') {
                                    for (let j = 0; j < dRow.objects.length; j++) {
                                        const dChoice = dRow.objects[j];
                                        selectDiscount(localChoice, dChoice);
                                        dList.add(dChoice.id);
                                    }
                                }
                            }
                        }
                        if (typeof localChoice.discountChoices !== 'undefined') {
                            for (let i = 0; i < localChoice.discountChoices.length; i++) {
                                if (!dList.has(localChoice.discountChoices[i])) {
                                    const cMap = choiceMap.get(localChoice.discountChoices[i]);
                                    if (typeof cMap !== 'undefined') {
                                        const dChoice = cMap.choice;
                                        selectDiscount(localChoice, dChoice);
                                    }
                                }
                            }
                        }
                    } else {
                        if (typeof localChoice.discountGroups !== 'undefined') {
                            for (let i = 0; i < localChoice.discountGroups.length; i++) {
                                const groupData = groupMap.get(localChoice.discountGroups[i]);
                                if (typeof groupData !== 'undefined') {
                                    for (let j = 0; j < groupData.elements.length; j++) {
                                        const cMap = choiceMap.get(groupData.elements[j]);
                                        if (typeof cMap !== 'undefined') {
                                            const dChoice = cMap.choice;
                                            selectDiscount(localChoice, dChoice);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        let countSet = new Set<Choice | SelectableAddon>();
        const winningScores = getWinningScoreSet(localChoice);
        for (let i = 0; i < localChoice.scores.length; i++) {
            const score = localChoice.scores[i];
            if (typeof score.isActiveMul === 'undefined') score.isActiveMul = [];
            if (winningScores.has(score) && !score.isActiveMul[selNum]) {
                const point = pointTypeMap.get(score.id);
                if (typeof point !== 'undefined') {
                    let val = score.value;
                    if (score.useExpression && score.setValue) {
                        expDiscount(point, score);
                    }
                    if (score.discountIsOn && typeof score.discountScore !== 'undefined' && score.discountedFrom && score.discountedFrom.length > 0) {
                        const cMap = choiceMap.get(score.discountedFrom[0]);
                        if (typeof cMap !== 'undefined') {
                            const dChoice = cMap.choice;
                            if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined') {
                                if (!dChoice.appliedDisChoices) dChoice.appliedDisChoices = [];
                                if (dChoice.discountCount > dChoice.appliedDisChoices.length) {
                                    countSet.add(dChoice);
                                    val = score.discountScore;
                                    score.appliedDiscount = true;
                                } else {
                                    if (typeof score.tmpDiscount !== 'undefined') {
                                        for (let j = 0; j < score.tmpDiscount.length; j++) {
                                            if (val > score.tmpDiscount[j].discountedValue) val = score.tmpDiscount[j].discountedValue;
                                        }
                                    }
                                }
                            } else {
                                val = score.discountScore;
                                score.appliedDiscount = true;
                            }
                        }
                    }
                    val = point.allowFloat ? val : Math.floor(val);
                    if (score.multiplyByTimes) {
                        val = val * (selNum + 1);
                    }
                    point.startingSum -= val;
                    score.isActiveMul[selNum] = true;
                    let tmpScore = tmpScores.get(score.id);
                    if (typeof tmpScore !== 'undefined') {
                        tmpScores.set(score.id, val + tmpScore);
                    } else {
                        tmpScores.set(score.id, val);
                    }
                }
            }
        }
        if (countSet.size > 0) {
            countSet.forEach((dChoice) => {
                if (dChoice.appliedDisChoices) {
                    if (dChoice.appliedDisChoices.indexOf(localChoice.id) === -1) dChoice.appliedDisChoices.push(localChoice.id);
                }
            });
        }
        if (isPos) {
            if (localChoice.duplicateRow) {
                if (typeof localChoice.duplicateRowId !== 'undefined' && typeof localChoice.duplicateRowPlace !== 'undefined') {
                    duplicateRow(localChoice, localRow);
                }
            }
            
            if (localChoice.activateOtherChoice && typeof localChoice.activateThisChoice !== 'undefined') {
                const activatedIds = new Set(newActivatedList.map(item => item.split('/ON#')[0]));
                
                if (localChoice.isActivateRandom && typeof localChoice.numActivateRandom !== 'undefined') {
                    if (typeof localChoice.activatedRandomMul === 'undefined') localChoice.activatedRandomMul = [];
                    if (strRnd === '') {
                        if (localChoice.multipleUseVariable === 1) {
                            let rList = localChoice.activateThisChoice.split(',').filter(item => activatedIds.has(item.split('/ON#')[0]));
                            const rNum = localChoice.numActivateRandom > rList.length ? rList.length : localChoice.numActivateRandom;
                            let tmpSet = new Set<string>();
        
                            for (let i = 0; i < rList.length; i++) {
                                const cMap = choiceMap.get(rList[i]);
        
                                if (typeof cMap !== 'undefined') {
                                    const rChoice = cMap.choice;
        
                                    if (!checkRequirements(rChoice.requireds)) {
                                        const tmp = rList[i];
        
                                        rList.splice(i, 1);
                                        rList.push(tmp);
                                    }
                                }
                            }
        
                            for (let i = rList.length - 1; i >= 0; i--) {
                                tmpSet.add(rList[i]);
                            }
        
                            rList = [...tmpSet].reverse();
                            let tmpNum = 0;
                            let nList = [];
        
                            for (let i = 0; i < localChoice.numActivateRandom; i++) {
                                nList[i] = rList.length / (localChoice.numActivateRandom * (i + 1)) < 1 ? rList.length % (localChoice.numActivateRandom * (i + 1)) : localChoice.numActivateRandom;
                                localChoice.activatedRandomMul.push(rList.slice(tmpNum, nList[i] + tmpNum));
                                for (let j = 0; j < nList[i] - tmpNum; j++) {
                                    const rStr = localChoice.activatedRandomMul[i][j].split('/ON#');
                                    const tNum = rStr.length > 1 ? parseInt(rStr[1]) : 0;
                                    const cMap = choiceMap.get(rStr[0]);
                                    if (typeof cMap !== 'undefined') {
                                        const rChoice = cMap.choice;
                                        if (!localChoice.isAllowDeselect) {
                                            if (rChoice.isSelectableMultiple && rChoice.isMultipleUseVariable) {
                                                for (let k = 0; k < Math.abs(tNum); k++) {
                                                    if (tNum > 0 && typeof rChoice.numMultipleTimesMinus !== 'undefined') {
                                                        rChoice.numMultipleTimesMinus++;
                                                    } else if (tNum < 0 && typeof rChoice.numMultipleTimesPluss !== 'undefined') {
                                                        rChoice.numMultipleTimesPluss--;
                                                    }
                                                }
                                            }
                                            rChoice.forcedActivated = true;
                                        }
                                    }
                                }
                                tmpNum += nList[i];
                            }
                        }
                    } else {
                        const tmpNum = (localChoice.multipleUseVariable - 1) * localChoice.numActivateRandom;
                        const tmpList = strRnd.splice(tmpNum, tmpNum + localChoice.numActivateRandom);
                        localChoice.activatedRandomMul.push(tmpList);
                        for (let i = 0; i < localChoice.activatedRandomMul[localChoice.multipleUseVariable - 1].length; i++) {
                            const rStr = localChoice.activatedRandomMul[localChoice.multipleUseVariable - 1][i].split('/RON#');
                            const tNum = rStr.length > 1 ? parseInt(rStr[1]) : 0;
                            const cMap = choiceMap.get(rStr[0]);
                            
                            if (typeof cMap !== 'undefined') {
                                const rChoice = cMap.choice;
                                if (!localChoice.isAllowDeselect && activatedIds.has(rChoice.id)) {
                                    if (rChoice.isSelectableMultiple && rChoice.isMultipleUseVariable) {
                                        for (let j = 0; j < Math.abs(tNum); j++) {
                                            if (tNum > 0 && typeof rChoice.numMultipleTimesMinus !== 'undefined') {
                                                rChoice.numMultipleTimesMinus++;
                                            } else if (tNum < 0 && typeof rChoice.numMultipleTimesPluss !== 'undefined') {
                                                rChoice.numMultipleTimesPluss--;
                                            }
                                        }
                                    }
                                    rChoice.forcedActivated = true;
                                }
                            }
                        }
                    }
                } else {
                    const list = localChoice.activateThisChoice.split(',');
                    const aList = list.filter(item => activatedIds.has(item.split('/ON#')[0]));
                    const nList = list.filter(item => !activatedIds.has(item.split('/ON#')[0]));
                    for (let i = 0; i < aList.length; i++) {
                        const item = aList[i].split('/ON#');
                        const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                        const cMap = choiceMap.get(item[0]);
                        if (typeof cMap !== 'undefined') {
                            const fChoice = cMap.choice;
                            
                            if (!localChoice.isAllowDeselect) {
                                if (fChoice.isSelectableMultiple && fChoice.isMultipleUseVariable) {
                                    if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                                        for (let j = 0; j < Math.abs(localChoice.multipleUseVariable); j++) {
                                            for (let k = 0; k < Math.abs(forceNum); k++) {
                                                if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                    fChoice.numMultipleTimesMinus++;
                                                } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                    fChoice.numMultipleTimesPluss--;
                                                }
                                            }
                                        }
                                    } else {
                                        for (let j = 0; j < Math.abs(forceNum); j++) {
                                            if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                fChoice.numMultipleTimesMinus++;
                                            } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                fChoice.numMultipleTimesPluss--;
                                            }
                                        }
                                    }
                                }
                                fChoice.forcedActivated = true;
                            }
                        } else {
                            const groupData = groupMap.get(item[0]);
                            if (typeof groupData !== 'undefined') {
                                const groupEle = groupData.elements;
                                for (let j = 0; j < groupEle.length; j++) {
                                    const cMap = choiceMap.get(groupEle[j]);
                                    if (typeof cMap !== 'undefined') {
                                        const fChoice = cMap.choice;
                                        
                                        if (!localChoice.isAllowDeselect) {
                                            if (fChoice.isSelectableMultiple && fChoice.isMultipleUseVariable) {
                                                if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
                                                    for (let k = 0; k < Math.abs(localChoice.multipleUseVariable); k++) {
                                                        for (let l = 0; l < Math.abs(forceNum); l++) {
                                                            if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                                fChoice.numMultipleTimesMinus++;
                                                            } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                                fChoice.numMultipleTimesPluss--;
                                                            }
                                                        }
                                                    }
                                                } else {
                                                    for (let k = 0; k < Math.abs(forceNum); k++) {
                                                        if (forceNum > 0 && typeof fChoice.numMultipleTimesMinus !== 'undefined') {
                                                            fChoice.numMultipleTimesMinus++;
                                                        } else if (forceNum < 0 && typeof fChoice.numMultipleTimesPluss !== 'undefined') {
                                                            fChoice.numMultipleTimesPluss--;
                                                        }
                                                    }
                                                }
                                            }
                                            fChoice.forcedActivated = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                    for (let i = 0; i < nList.length; i++) {
                        const item = nList[i].split('/ON#');
                        const forceNum = item.length > 1 ? parseInt(item[1]) : 0;
                        const cMap = choiceMap.get(item[0]);
                        if (typeof cMap !== 'undefined') {
                            const fChoice = cMap.choice;
                            tmpActivatedMap.set(fChoice.id, {multiple: forceNum, isAllowDeselect: localChoice.isAllowDeselect || false});
                        }
                    }
                }
            }
        }
        applyBatchModificationList(
            localChoice.batchModificationIds,
            localChoice.batchModificationsRandomIsOn,
            localChoice.batchModificationsRandomCount,
            tmpScores
        );
        if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
            for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                if (typeof aRow !== 'undefined') {
                    aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                }
            }
        }
        if (!wasActive) {
            if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                for (let i = 0; i < localChoice.changedVariables.length; i++) {
                    const variable = variableMap.get(localChoice.changedVariables[i]);
                    if (typeof variable !== 'undefined') {
                        if (localChoice.changeType === '1') {
                            variable.isTrue = true;
                            variable.boolValue = true;
                        } else if (localChoice.changeType === '2') {
                            variable.isTrue = false;
                            variable.boolValue = false;
                        } else if (localChoice.changeType === '3') {
                            variable.isTrue = !variable.isTrue;
                            variable.boolValue = variable.isTrue;
                        }
                    }
                }
            }
            processVariableModifications(localChoice as Choice, false);
            if (localChoice.textfieldIsOn && typeof localChoice.idOfTheTextfieldWord !== 'undefined' && typeof localChoice.wordChangeSelect !== 'undefined') {
                const word = wordMap.get(localChoice.idOfTheTextfieldWord);
                if (typeof word !== 'undefined') {
                    if (localChoice.customTextfieldIsOn) {
                        word.replaceText = strWord;
                    } else {
                        word.replaceText = localChoice.wordChangeSelect;
                    }
                }
            }
            if (localChoice.isImageUpload) {
                localChoice.defaultImage = localChoice.image;
                localChoice.image = strImg;
            }
            if (localChoice.backpackBtnRequirement) {
                app.btnBackpackIsOn += 1;
            }
            if (localChoice.showAllAddons) {
                app.showAllAddons += 1;
            }
            if (localChoice.changeBackground) {
                if (localChoice.changeBgImage) {
                    if (typeof localChoice.bgImage !== 'undefined') {
                        if (typeof app.bgImageStack === 'undefined') {
                            app.bgImageStack = [];
                            app.defaultBgImage = app.styling.backgroundImage || '';
                        }
                        app.bgImageStack.push({id: localChoice.id, data: localChoice.bgImage});
                        app.styling.backgroundImage = localChoice.bgImage;
                    }
                } else {
                    if (typeof localChoice.changedBgColorCode !== 'undefined') {
                        if (typeof app.bgColorStack === 'undefined') {
                            app.bgColorStack = [];
                            app.defaultBgColor = app.styling.backgroundColor || '';
                        }
                        app.bgColorStack.push({id: localChoice.id, data: localChoice.changedBgColorCode});
                        app.styling.backgroundColor = localChoice.changedBgColorCode;
                    }
                }
            }
            
            if (localChoice.changePointBar) {
                if (localChoice.changeBarBgColorIsOn && typeof localChoice.changedBarBgColor !== 'undefined') {
                    if (typeof app.barBgColorStack === 'undefined') {
                        app.barBgColorStack = [];
                        app.defaultBarBgColor = app.styling.barBackgroundColor || '#FFFFFFFF';
                    }
                    app.barBgColorStack.push({id: localChoice.id, data: localChoice.changedBarBgColor});
                    app.styling.barBackgroundColor = localChoice.changedBarBgColor;
                }
                if (localChoice.changeBarIconColorIsOn && typeof localChoice.changedBarIconColor !== 'undefined') {
                    if (typeof app.barIconColorStack === 'undefined') {
                        app.barIconColorStack = [];
                        app.defaultBarIconColor = app.styling.barIconColor || '#0000008A';
                    }
                    app.barIconColorStack.push({id: localChoice.id, data: localChoice.changedBarIconColor});
                    app.styling.barIconColor = localChoice.changedBarIconColor;
                }
                if (localChoice.changeBarTextColorIsOn && typeof localChoice.changedBarTextColor !== 'undefined') {
                    if (typeof app.barTextColorStack === 'undefined') {
                        app.barTextColorStack = [];
                        app.defaultBarTextColor = app.styling.barTextColor || '#000000';
                    }
                    app.barTextColorStack.push({id: localChoice.id, data: localChoice.changedBarTextColor});
                    app.styling.barTextColor = localChoice.changedBarTextColor;
                }
            }
            if (localChoice.changeTemplates) {
                if (localChoice.changeTemplatesList && localChoice.changeToThisTemplate) {
                    const list = localChoice.changeTemplatesList.split(',');
                    
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i];
                        const cMap = choiceMap.get(item);
                        if (typeof cMap !== 'undefined') {
                            const tChoice = cMap.choice;
                            applyTemplate(tChoice, localChoice.id, localChoice.changeToThisTemplate);
                            if (localChoice.changeAddonTemplate) {
                                for (let j = 0; j < tChoice.addons.length; j++) {
                                    const tAddon = tChoice.addons[j];
                                    applyTemplate(tAddon, localChoice.id, localChoice.changeToThisTemplate);
                                }
                            }
                            continue;
                        }
                        const tRow = rowMap.get(item);
                        if (typeof tRow !== 'undefined') {
                            applyTemplate(tRow, localChoice.id, localChoice.changeToThisTemplate);
                            continue;
                        }
                        const groupData = groupMap.get(item);
                        if (typeof groupData !== 'undefined') {
                            const groupRowEle = groupData.rowElements;
                            for (let j = 0; j < groupRowEle.length; j++) {
                                const gtRow = rowMap.get(groupRowEle[j]);
                                if (typeof gtRow !== 'undefined') {
                                    applyTemplate(gtRow, localChoice.id, localChoice.changeToThisTemplate);
                                }
                            }
                            const groupEle = groupData.elements;                                    
                            for (let j = 0; j < groupEle.length; j++) {
                                const gcMap = choiceMap.get(groupEle[j]);
                                if (typeof gcMap !== 'undefined') {
                                    const gtChoice = gcMap.choice;
                                    applyTemplate(gtChoice, localChoice.id, localChoice.changeToThisTemplate);
                                    if (localChoice.changeAddonTemplate) {
                                        for (let k = 0; k < gtChoice.addons.length; k++) {
                                            const gtAddon = gtChoice.addons[k];
                                            applyTemplate(gtAddon, localChoice.id, localChoice.changeToThisTemplate);
                                        }
                                    }
                                }
                            }
                            continue;
                        }
                    }
                }
            }
            if (localChoice.changeWidth) {
                if (localChoice.changeWidthList && localChoice.changeToThisWidth) {
                    const list = localChoice.changeWidthList.split(',');
                    
                    for (let i = 0; i < list.length; i++) {
                        const item = list[i];
                        const cMap = choiceMap.get(item);
                        if (typeof cMap !== 'undefined') {
                            const tChoice = cMap.choice;
                            applyWidth(tChoice, localChoice.id, localChoice.changeToThisWidth);
                            continue;
                        }
                        const tRow = rowMap.get(item);
                        if (typeof tRow !== 'undefined') {
                            applyWidth(tRow, localChoice.id, localChoice.changeToThisWidth);
                            continue;
                        }
                        const groupData = groupMap.get(item);
                        if (typeof groupData !== 'undefined') {
                            const groupRowEle = groupData.rowElements;
                            for (let j = 0; j < groupRowEle.length; j++) {
                                const gtRow = rowMap.get(groupRowEle[j]);
                                if (typeof gtRow !== 'undefined') {
                                    applyWidth(gtRow, localChoice.id, localChoice.changeToThisWidth);
                                }
                            }
                            const groupEle = groupData.elements;                                    
                            for (let j = 0; j < groupEle.length; j++) {
                                const gcMap = choiceMap.get(groupEle[j]);
                                if (typeof gcMap !== 'undefined') {
                                    const gtChoice = gcMap.choice;
                                    applyWidth(gtChoice, localChoice.id, localChoice.changeToThisWidth);
                                }
                            }
                            continue;
                        }
                    }
                }
            }
            if (localChoice.setBgmIsOn) {
                if (localChoice.bgmId) {
                    bgmVariables.bgmIsPlaying = true;
                    
                    if (bgmVariables.isBgmInit || localChoice.useAudioURL) {
                        playBgm(localChoice, localChoice.bgmId, 0);
                    } else {
                        initYoutubePlayer(localChoice);
                        bgmVariables.isBgmInit = true;
                    }
                }
            }
            if (localChoice.muteBgm && bgmPlayer) {
                const player = get(bgmPlayer);
                app.isMute = true;
                if (player && typeof player.mute === 'function') {
                    player.mute();
                }
            }
            if (localChoice.isContentHidden && typeof localChoice.hiddenContentsRow !== 'undefined' && typeof localChoice.hiddenContentsType !== 'undefined') {
                for (let i = 0; i < localChoice.hiddenContentsRow.length; i++) {
                    const hRow = rowMap.get(localChoice.hiddenContentsRow[i]);
                    if (typeof hRow !== 'undefined') {
                        if (!hRow.textIsRemoved) hRow.textIsRemoved = true;
                        for (let j = 0; j < localChoice.hiddenContentsType.length; j++) {
                            switch (localChoice.hiddenContentsType[j]) {
                                case '1':
                                    hRow.objectTitleRemoved = true;
                                    break;
                                case '2':
                                    hRow.objectImageRemoved = true;
                                    break;
                                case '3':
                                    hRow.objectTextRemoved = true;
                                    break;
                                case '4':
                                    hRow.objectScoreRemoved = true;
                                    break;
                                case '5':
                                    hRow.objectRequirementRemoved = true;
                                    break;
                                case '6':
                                    hRow.addonTitleRemoved = true;
                                    break;
                                case '7':
                                    hRow.addonImageRemoved = true;
                                    break;
                                case '8':
                                    hRow.addonTextRemoved = true;
                                    break;
                                default:
                                    break;
                            }
                        }
                    }
                }
            }
        }
        updateScores(localChoice, tmpScores, 0);
    }
}
function selectedOneLessL(localChoice: Choice | SelectableAddon, localRow: Row) {
    
    const tmpScores = new SvelteMap<string, number>();
    const selNum = Math.abs(localChoice.multipleUseVariable - 1);
    const winningScores = getWinningScoreSet(localChoice);
    for (let i = 0; i < localChoice.scores.length; i++) {
        const score = localChoice.scores[i];
        if (typeof score.isActiveMulMinus === 'undefined') score.isActiveMulMinus = [];
        if (winningScores.has(score) && !score.isActiveMulMinus[selNum]) {
            const point = pointTypeMap.get(score.id);
            if (typeof point !== 'undefined') {
                let val = score.discountIsOn && typeof score.discountScore !== 'undefined' ? score.discountScore : score.value;
                val = point.allowFloat ? val : Math.floor(val);
                if (score.multiplyByTimes) {
                    val = val * (Math.abs(selNum));
                }
                point.startingSum += val;
                let tmpScore = tmpScores.get(score.id);
                if (typeof tmpScore !== 'undefined') {
                    tmpScores.set(score.id, -val + tmpScore);
                } else {
                    tmpScores.set(score.id, -val);
                }
                score.isActiveMulMinus[selNum] = true;
            }
        }
    }
    localChoice.multipleUseVariable -= 1;
    if (localChoice.multipleUseVariable === 0) {
        localChoice.isActive = false;
        localRow.currentChoices -= 1;
        activatedMap.delete(localChoice.id);
    } else {
        if (localChoice.multipleUseVariable === -1) {
            localChoice.isActive = true;
            localRow.currentChoices += 1;
        }
        activatedMap.set(localChoice.id, {multiple: localChoice.multipleUseVariable});
    }
    if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
        for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
            const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
            if (typeof aRow !== 'undefined') {
                aRow.allowedChoices -= localChoice.numbAddToAllowChoice;
            }
        }
    }
    updateScores(localChoice, tmpScores, 0);
    checkDynamicRequirements();
}
export function loadActivated(str: string) {
    cleanActivated();
    const strList = str.split(',');
    
    for (let i = 0; i < strList.length; i++) {
        const rStr = strList[i].split('/RP#');
        if (rStr.length > 1) {
            const pStr = rStr[1].split('/NUM#');
            const pNum = pStr.length > 1 ? parseInt(pStr[1]) : 0;
            const rPoint = pointTypeMap.get(pStr[0]);
            if (typeof rPoint !== 'undefined') {
                rPoint.startingSum += pNum;
            }
            activatedMap.set(rStr[0], {multiple: 0, isRowButton: true, rndPoint: pStr[0], pointNum: pNum});
        } else {
            const bStr = strList[i].split('/RB#');
            if (bStr.length > 1) {
                activatedMap.set(bStr[0], {multiple: 0, isRowButton: true, buttonPresses: parseInt(bStr[1]) || 0});
            } else {
                const cStr = strList[i].split(/\/(IMG|WORD|RND|RS)#/)[0];
                const baseId = cStr.split('/ON#');
                const tmpNum = baseId.length > 1 ? parseInt(baseId[1]) : 0;
                const cMap = choiceMap.get(baseId[0]);
                if (typeof cMap !== 'undefined') {
                    const aChoice = cMap.choice;
                    if (aChoice.isSelectableMultiple && aChoice.isMultipleUseVariable) {
                        for (let j = 0; j < Math.abs(tmpNum); j++) {
                            if (tmpNum > 0) { 
                                selectedOneMoreL(strList[i], strList);
                            } else {
                                selectedOneLessL(aChoice, cMap.row);
                            }
                        }
                    } else {
                        selectObjectL(strList[i], strList);
                    }
                } else {
                    const variable = variableMap.get(baseId[0]);
                    if (typeof variable !== 'undefined') {
                        variable.isTrue = true;
                        activatedMap.set(variable.id, {multiple: 0, isVariable: true});
                    }
                }
            }
        }
    }
}
export function duplicateRow(localChoice: Choice | SelectableAddon, localRow: Row) {
    if (typeof localChoice.duplicateRowId !== 'undefined' && typeof localChoice.duplicateRowPlace !== 'undefined') {
        const dRowId = localChoice.duplicateRowId;
        let num = 0;
        Array.from(rowMap.entries()).forEach(([id]) => {
            if (id.split('/D#')[0] === dRowId.split('/D#')[0]) {
                num++;
            }
        });
        const sRow = rowMap.get(localChoice.duplicateRowId);
        const tRow = rowMap.get(localChoice.duplicateRowPlace);
        const suffix = `/D#${num}`;
        if (typeof sRow !== 'undefined' && typeof tRow !== 'undefined') {
            const newRow: Row = JSON.parse(JSON.stringify(sRow));
            newRow.id = `${newRow.id.split('/D#')[0]}${suffix}`;
            if (tRow.isBackpack) {
                app.backpack.splice(tRow.index + 1, 0, newRow);
                rowMap.set(newRow.id, app.backpack[tRow.index + 1]);
                for (let i = tRow.index + 1; i < app.backpack.length; i++) {
                    app.backpack[i].index = i;
                }
            } else {
                app.rows.splice(tRow.index + 1, 0, newRow);
                rowMap.set(newRow.id, app.rows[tRow.index + 1]);
                for (let i = tRow.index + 1; i < app.rows.length; i++) {
                    app.rows[i].index = i;
                }
            }
            for (let i = 0; i < newRow.objects.length; i++) {
                const newChoice = newRow.objects[i];
                newChoice.id = `${newChoice.id.split('/D#')[0]}${suffix}`;
                newChoice.isActive = false;
                delete newChoice.forcedActivated;
                delete newChoice.appliedDisChoices;
                for (let j = 0; j < newChoice.scores.length; j++) {
                    const score = newChoice.scores[j];
                    score.idx = generateScoreId(0, 5);
                    scoreSet.add(score.idx);
                    if (newChoice.isSelectableMultiple) {
                        delete score.isActiveMul;
                        delete score.isActiveMulMinus;
                    } else {
                        delete score.isActive;
                    }
                    delete score.setValue;
                    deleteDiscount(score);
                }
                for (let j = 0; j < newChoice.addons.length; j++) {
                    const addon = newChoice.addons[j];
                    addon.parentId = newChoice.id;
                }
                if (!localChoice.dRowAddSufReq) {
                    for (let j = 0; j < newChoice.requireds.length; j++) {
                        const req = newChoice.requireds[j];
                        if (req.type === 'id') {
                            const reqId = req.reqId.split('/ON#');
                            const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                            if (reqId.length > 1) {
                                req.reqId = `${baseId}/ON#${reqId[1]}`;
                            } else {
                                req.reqId = baseId;
                            }
                        } else if (req.type === 'or') {
                            for (let k = 0; k < req.orRequired.length; k++) {
                                const orReq = req.orRequired[k];
                                if (typeof orReq.req !== 'undefined') {
                                    const reqId = orReq.req.split('/ON#');
                                    const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                    if (reqId.length > 1) {
                                        orReq.req = `${baseId}/ON#${reqId[1]}`;
                                    } else {
                                        orReq.req = baseId;
                                    }
                                }
                            }
                        }
                        if (typeof req.requireds !== 'undefined') {
                            for (let k = 0; k < req.requireds.length; k++) {
                                const iReq = newChoice.requireds[j];
                                if (iReq.type === 'id') {
                                    const reqId = iReq.reqId.split('/ON#');
                                    const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                    if (reqId.length > 1) {
                                        iReq.reqId = `${baseId}/ON#${reqId[1]}`;
                                    } else {
                                        iReq.reqId = baseId;
                                    }
                                } else if (iReq.type === 'or') {
                                    for (let l = 0; l < iReq.orRequired.length; l++) {
                                        const orReq = iReq.orRequired[l];
                                        if (typeof orReq.req !== 'undefined') {
                                            const reqId = orReq.req.split('/ON#');
                                            const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                            if (reqId.length > 1) {
                                                orReq.req = `${baseId}/ON#${reqId[1]}`;
                                            } else {
                                                orReq.req = baseId;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    for (let j = 0; j < newChoice.scores.length; j++) {
                        const score = newChoice.scores[j];
                        if (typeof score.requireds !== 'undefined') {
                            for (let k = 0; k < score.requireds.length; k++) {
                                const req = score.requireds[k];
                                if (req.type === 'id') {
                                    const reqId = req.reqId.split('/ON#');
                                    const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                    if (reqId.length > 1) {
                                        req.reqId = `${baseId}/ON#${reqId[1]}`;
                                    } else {
                                        req.reqId = baseId;
                                    }
                                } else if (req.type === 'or') {
                                    for (let l = 0; l < req.orRequired.length; l++) {
                                        const orReq = req.orRequired[l];
                                        if (typeof orReq.req !== 'undefined') {
                                            const reqId = orReq.req.split('/ON#');
                                            const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                            if (reqId.length > 1) {
                                                orReq.req = `${baseId}/ON#${reqId[1]}`;
                                            } else {
                                                orReq.req = baseId;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    for (let j = 0; j < newChoice.addons.length; j++) {
                        const addon = newChoice.addons[j];
                        if (typeof addon.requireds !== 'undefined') {
                            for (let k = 0; k < addon.requireds.length; k++) {
                                const req = addon.requireds[k];
                                if (req.type === 'id') {
                                    const reqId = req.reqId.split('/ON#');
                                    const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                    if (reqId.length > 1) {
                                        req.reqId = `${baseId}/ON#${reqId[1]}`;
                                    } else {
                                        req.reqId = baseId;
                                    }
                                } else if (req.type === 'or') {
                                    for (let l = 0; l < req.orRequired.length; l++) {
                                        const orReq = req.orRequired[l];
                                        if (typeof orReq.req !== 'undefined') {
                                            const reqId = orReq.req.split('/ON#');
                                            const baseId = `${reqId[0].split('/D#')[0]}${suffix}`;
                                            if (reqId.length > 1) {
                                                orReq.req = `${baseId}/ON#${reqId[1]}`;
                                            } else {
                                                orReq.req = baseId;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if (!localChoice.dRowAddSufFunc) {
                    if (newChoice.activateOtherChoice && typeof newChoice.activateThisChoice !== 'undefined') {
                        const aList = newChoice.activateThisChoice.split(',');
                        let newList = '';
                        for (let j = 0; j < aList.length; j++) {
                            const aId = aList[j].split('/ON#');
                            const baseId = `${aId[0].split('/D#')[0]}${suffix}`;
                            if (aId.length > 1) {
                                newList += `${baseId}/ON#${aId[1]},`;
                            } else {
                                newList += `${baseId},`;
                            }
                        }
                        newChoice.activateThisChoice = newList;
                    }
                    if (newChoice.deactivateOtherChoice && typeof newChoice.deactivateThisChoice !== 'undefined') {
                        const aList = newChoice.deactivateThisChoice.split(',');
                        let newList = '';
                        for (let j = 0; j < aList.length; j++) {
                            const aId = aList[j].split('/ON#');
                            const baseId = `${aId[0].split('/D#')[0]}${suffix}`;
                            if (aId.length > 1) {
                                newList += `${baseId}/ON#${aId[1]},`;
                            } else {
                                newList += `${baseId},`;
                            }
                        }
                        newChoice.deactivateThisChoice = newList;
                    }
                    if (newChoice.duplicateRow && typeof newChoice.duplicateRowId !== 'undefined' && typeof newChoice.duplicateRowPlace !== 'undefined') {
                        const osId = newChoice.duplicateRowId;
                        const otId = newChoice.duplicateRowPlace;
                        newChoice.duplicateRowId = `${osId.split('/D')[0]}${suffix}`;
                        newChoice.duplicateRowPlace = `${otId.split('/D')[0]}${suffix}`;
                    }
                }
                if (newChoice.backpackBtnRequirement) {
                    if (typeof app.hideBackpackBtn !== 'undefined') {
                        app.hideBackpackBtn += 1;
                    } else {
                        delete newChoice.backpackBtnRequirement;
                    }
                }
                if (tRow.isBackpack) {
                    choiceMap.set(newChoice.id, {choice: app.backpack[tRow.index + 1].objects[i], row: app.backpack[tRow.index + 1]});
                } else {
                    choiceMap.set(newChoice.id, {choice: app.rows[tRow.index + 1].objects[i], row: app.rows[tRow.index + 1]});
                }
                if (newChoice.groups) {
                    for (let j = 0; j < newChoice.groups.length; j++) {
                        let group = groupMap.get(newChoice.groups[j]);
                        if (typeof group !== 'undefined') {
                            let elementIndex = group.elements.indexOf(newChoice.id);
                            if (elementIndex === -1) group.elements.push(newChoice.id);
                        }
                    }
                }
                if (newChoice.objectDesignGroups) {
                    for (let j = 0; j < newChoice.objectDesignGroups.length; j++) {
                        let dGroup = objectDesignMap.get(newChoice.objectDesignGroups[j]);
                        if (typeof dGroup !== 'undefined') {
                            let elementIndex = dGroup.elements.indexOf(newChoice.id);
                            if (elementIndex === -1) dGroup.elements.push(newChoice.id);
                        }
                    }
                }
            }
        }
    }
}
export function getDataURL(str: string) {
    const match = str.match(/^data:.+;base64,(.+)$/);
    return match ? match[1] : str;
}
export function isDataURL(str: string) {
    const regex = /^data:[a-zA-Z]+\/[a-zA-Z]+;base64,/;
    return regex.test(str);
}
const filterStylingSchema = z.object({
    selFilterBlur: z.coerce.number().optional(),
    selFilterBright: z.coerce.number().optional(),
    selFilterCont: z.coerce.number().optional(),
    selFilterGray: z.coerce.number().optional(),
    selFilterHue: z.coerce.number().optional(),
    selFilterInvert: z.coerce.number().optional(),
    selFilterOpac: z.coerce.number().optional(),
    selFilterSatur: z.coerce.number().optional(),
    selFilterSepia: z.coerce.number().optional(),
    reqFilterBlur: z.coerce.number().optional(),
    reqFilterBright: z.coerce.number().optional(),
    reqFilterCont: z.coerce.number().optional(),
    reqFilterGray: z.coerce.number().optional(),
    reqFilterHue: z.coerce.number().optional(),
    reqFilterInvert: z.coerce.number().optional(),
    reqFilterOpac: z.coerce.number().optional(),
    reqFilterSatur: z.coerce.number().optional(),
    reqFilterSepia: z.coerce.number().optional(),
    unselFilterBlur: z.coerce.number().optional(),
    unselFilterBright: z.coerce.number().optional(),
    unselFilterCont: z.coerce.number().optional(),
    unselFilterGray: z.coerce.number().optional(),
    unselFilterHue: z.coerce.number().optional(),
    unselFilterInvert: z.coerce.number().optional(),
    unselFilterOpac: z.coerce.number().optional(),
    unselFilterSatur: z.coerce.number().optional(),
    unselFilterSepia: z.coerce.number().optional()
}).passthrough();
const textStylingSchema = z.object({
    rowTitleTextSize: z.coerce.number().optional(),
    rowTextTextSize: z.coerce.number().optional(),
    objectTitleTextSize: z.coerce.number().optional(),
    objectTextTextSize: z.coerce.number().optional(),
    addonTitleTextSize: z.coerce.number().optional(),
    addonTextTextSize: z.coerce.number().optional(),
    scoreTextSize: z.coerce.number().optional(),
}).passthrough();
const objectImageStylingSchema = z.object({
    objectImgBorderWidth: z.coerce.number().optional(),
    objectImageWidth: z.coerce.number().optional(),
    objectImageMarginTop: z.coerce.number().optional(),
    objectImageMarginBottom: z.coerce.number().optional(),
    objectImgBorderRadiusTopLeft: z.coerce.number().optional(),
    objectImgBorderRadiusTopRight: z.coerce.number().optional(),
    objectImgBorderRadiusBottomRight: z.coerce.number().optional(),
    objectImgBorderRadiusBottomLeft: z.coerce.number().optional(),
    objectImageBoxWidth: z.coerce.number().optional()
}).passthrough();
const rowImageStylingSchema = z.object({
    rowImgBorderWidth: z.coerce.number().optional(),
    rowImageWidth: z.coerce.number().optional(),
    rowImageMarginTop: z.coerce.number().optional(),
    rowImageMarginBottom: z.coerce.number().optional(),
    rowImgBorderRadiusTopLeft: z.coerce.number().optional(),
    rowImgBorderRadiusTopRight: z.coerce.number().optional(),
    rowImgBorderRadiusBottomRight: z.coerce.number().optional(),
    rowImgBorderRadiusBottomLeft: z.coerce.number().optional(),
    rowImageBoxWidth: z.coerce.number().optional()
}).passthrough();
const addonImageStylingSchema = z.object({
    addonImgBorderWidth: z.coerce.number().optional(),
    addonImageWidth: z.coerce.number().optional(),
    addonImageMarginTop: z.coerce.number().optional(),
    addonImageMarginBottom: z.coerce.number().optional(),
    addonImgBorderRadiusTopLeft: z.coerce.number().optional(),
    addonImgBorderRadiusTopRight: z.coerce.number().optional(),
    addonImgBorderRadiusBottomRight: z.coerce.number().optional(),
    addonImgBorderRadiusBottomLeft: z.coerce.number().optional(),
    addonImageBoxWidth: z.coerce.number().optional()
}).passthrough();
const objectStylingSchema = z.object({
    objectMargin: z.coerce.number().optional(),
    objectTextPadding: z.coerce.number().optional(),
    objectMinHeight: z.coerce.number().optional(),
    objectMaxHeight: z.coerce.number().optional(),
    objectMaxScreenWidthPercent: z.coerce.number().optional(),
    objectBorderWidth: z.coerce.number().optional(),
    objectDropShadowH: z.coerce.number().optional(),
    objectDropShadowV: z.coerce.number().optional(),
    objectDropShadowBlur: z.coerce.number().optional(),
    objectDropShadowSpread: z.coerce.number().optional(),
    objectBorderRadiusTopLeft: z.coerce.number().optional(),
    objectBorderRadiusTopRight: z.coerce.number().optional(),
    objectBorderRadiusBottomRight: z.coerce.number().optional(),
    objectBorderRadiusBottomLeft: z.coerce.number().optional(),
    objectBorderImageWidth: z.coerce.number().optional(),
    objectBorderImageSliceTop: z.coerce.number().optional(),
    objectBorderImageSliceBottom: z.coerce.number().optional(),
    objectBorderImageSliceLeft: z.coerce.number().optional(),
    objectBorderImageSliceRight: z.coerce.number().optional(),
}).passthrough();
const rowStylingSchema = z.object({
    rowMargin: z.coerce.number().optional(),
    rowBodyMarginSides: z.coerce.number().optional(),
    rowBodyMarginTop: z.coerce.number().optional(),
    rowBodyMarginBottom: z.coerce.number().optional(),
    rowTextPaddingY: z.coerce.number().optional(),
    rowTextPaddingX: z.coerce.number().optional(),
    rowDropShadowH: z.coerce.number().optional(),
    rowDropShadowV: z.coerce.number().optional(),
    rowDropShadowBlur: z.coerce.number().optional(),
    rowDropShadowSpread: z.coerce.number().optional(),
    rowButtonXPadding: z.coerce.number().optional(),
    rowButtonYPadding: z.coerce.number().optional(),
    rowButtonTextSize: z.coerce.number().optional(),
    rowButtonBorderRadiusTopLeft: z.coerce.number().optional(),
    rowButtonBorderRadiusTopRight: z.coerce.number().optional(),
    rowButtonBorderRadiusBottomRight: z.coerce.number().optional(),
    rowButtonBorderRadiusBottomLeft: z.coerce.number().optional(),
    rowButtonBorderWidth: z.coerce.number().optional(),
    rowBorderRadiusTopLeft: z.coerce.number().optional(),
    rowBorderRadiusTopRight: z.coerce.number().optional(),
    rowBorderRadiusBottomRight: z.coerce.number().optional(),
    rowBorderRadiusBottomLeft: z.coerce.number().optional(),
    rowBorderWidth: z.coerce.number().optional(),
    rowBorderImageWidth: z.coerce.number().optional(),
    rowBorderImageSliceTop: z.coerce.number().optional(),
    rowBorderImageSliceBottom: z.coerce.number().optional(),
    rowBorderImageSliceLeft: z.coerce.number().optional(),
    rowBorderImageSliceRight: z.coerce.number().optional(),
}).passthrough();
const addonStylingSchema = z.object({
    addonMargin: z.coerce.number().optional(),
    addonTextPadding: z.coerce.number().optional(),
    addonBorderWidth: z.coerce.number().optional(),
    addonDropShadowH: z.coerce.number().optional(),
    addonDropShadowV: z.coerce.number().optional(),
    addonDropShadowBlur: z.coerce.number().optional(),
    addonDropShadowSpread: z.coerce.number().optional(),
    addonBorderRadiusTopLeft: z.coerce.number().optional(),
    addonBorderRadiusTopRight: z.coerce.number().optional(),
    addonBorderRadiusBottomRight: z.coerce.number().optional(),
    addonBorderRadiusBottomLeft: z.coerce.number().optional(),
    addonBorderImageWidth: z.coerce.number().optional(),
    addonBorderImageSliceTop: z.coerce.number().optional(),
    addonBorderImageSliceBottom: z.coerce.number().optional(),
    addonBorderImageSliceLeft: z.coerce.number().optional(),
    addonBorderImageSliceRight: z.coerce.number().optional(),
}).passthrough();
const multiChoiceStylingSchema = z.object({
    multiChoiceCounterPosition: z.coerce.number().optional(),
    multiChoiceCounterSize: z.coerce.number().optional(),
    multiChoiceTextSize: z.coerce.number().optional()
}).passthrough();
const pointBarStylingSchema = z.object({
    barTextPadding: z.coerce.number().optional(),
    barTextMargin: z.coerce.number().optional(),
    barContentOffsetIsOn: z.coerce.boolean().optional(),
    barContentOffsetY: z.coerce.number().optional(),
    barBgOffsetIsOn: z.coerce.boolean().optional(),
    barBgOffsetY: z.coerce.number().optional(),
    barHeight: z.coerce.number().optional(),
    barScaleWithViewport: z.coerce.boolean().optional(),
    barContentScaleWithViewport: z.coerce.boolean().optional(),
    barContentViewScaleWithViewport: z.coerce.boolean().optional(),
    barContentViewScaleMultiplier: z.coerce.number().optional(),
    barPointBoxJustify: z.string().optional(),
    barTextAdvancedStylingIsOn: z.coerce.boolean().optional(),
    barTextOutlineIsOn: z.coerce.boolean().optional(),
    barTextOutlineWidth: z.coerce.number().optional(),
    barTextShadowIsOn: z.coerce.boolean().optional(),
    barTextShadowX: z.coerce.number().optional(),
    barTextShadowY: z.coerce.number().optional(),
    barTextShadowBlur: z.coerce.number().optional(),
    barPadding: z.coerce.number().optional(),
    barMargin: z.coerce.number().optional(),
    barTextSize: z.coerce.number().optional(),
    barPointIconInPointBoxIsOn: z.coerce.boolean().optional(),
}).passthrough();
const backpackStylingSchema = z.object({
    backPackWidth: z.coerce.number().optional()
}).passthrough();
export const StylingSchema = z.preprocess((val) => {
    if (val === '') return {};
    return val;
}, filterStylingSchema.merge(textStylingSchema).merge(objectImageStylingSchema).merge(rowImageStylingSchema).merge(addonImageStylingSchema).merge(objectStylingSchema).merge(rowStylingSchema).merge(addonStylingSchema).merge(multiChoiceStylingSchema).merge(pointBarStylingSchema).merge(backpackStylingSchema).passthrough());
const AddonSchema = z.object({
    template: z.coerce.number().optional()
}).passthrough();
const ScoreSchema = z.object({
    value: z.coerce.number().optional(),
    minValue: z.coerce.number().optional(),
    maxValue: z.coerce.number().optional(),
    discountScore: z.coerce.number().optional(),
    discountScoreCal: z.coerce.number().optional(),
    tmpDisScore: z.coerce.number().optional()
}).passthrough();
const ChoiceSchema = z.object({
    index: z.coerce.number().optional(),
    template: z.coerce.number().optional(),
    multipleUseVariable: z.coerce.number().optional(),
    initMultipleTimesMinus: z.coerce.number().optional(),
    selectedThisManyTimesProp: z.coerce.number().optional(),
    addons: z.array(AddonSchema).optional(),
    scores: z.array(ScoreSchema).optional(),
    styling: StylingSchema.optional(),
    numMultipleTimesMinus: z.coerce.number().optional(),
    numMultipleTimesPluss: z.coerce.number().optional(),
    numActivateRandom: z.coerce.number().optional(),
    discountLowLimit: z.coerce.number().optional(),
    discountValue: z.coerce.number().optional(),
    numbAddToAllowChoice: z.coerce.number().optional(),
    batchModificationsRandomCount: z.coerce.number().optional(),
    batchModificationsRandomCountDeselect: z.coerce.number().optional(),
    bgmFadeInSec: z.coerce.number().optional(),
    bgmFadeOutSec: z.coerce.number().optional(),
    fadeTransitionTime: z.coerce.number().optional(),
    divideWithThis: z.coerce.number().optional(),
    activatedFrom: z.coerce.number().optional()
}).passthrough();
const RowSchema = z.object({
    index: z.coerce.number().optional(),
    template: z.coerce.number().optional(),
    buttonRandomNumber: z.coerce.number().optional(),
    defaultAspectWidth: z.coerce.number().optional(),
    defaultAspectHeight: z.coerce.number().optional(),
    allowedChoices: z.coerce.number().optional(),
    currentChoices: z.coerce.number().optional(),
    objects: z.array(ChoiceSchema).optional(),
    styling: StylingSchema.optional(),
    objectImgObjectFillHeight: z.coerce.number().optional(),
    randomMin: z.coerce.number().optional(),
    randomMax: z.coerce.number().optional(),
    buttonBatchModificationsRandomCount: z.coerce.number().optional(),
    buttonPressLimit: z.coerce.number().optional()
}).passthrough();
const PointTypeSchema = z.object({
    startingSum: z.coerce.number().optional(),
    initValue: z.coerce.number().optional(),
    isRandomInit: z.coerce.boolean().optional(),
    randomMinValue: z.coerce.number().optional(),
    randomMaxValue: z.coerce.number().optional(),
    pointChoiceTextSize: z.coerce.number().optional(),
    pointChoiceTextOutlineIsOn: z.coerce.boolean().optional(),
    pointChoiceTextOutlineWidth: z.coerce.number().optional(),
    pointChoiceTextShadowIsOn: z.coerce.boolean().optional(),
    pointChoiceTextShadowX: z.coerce.number().optional(),
    pointChoiceTextShadowY: z.coerce.number().optional(),
    pointChoiceTextShadowBlur: z.coerce.number().optional(),
    pointPrivateTextSize: z.coerce.number().optional(),
    pointPrivateTextOutlineIsOn: z.coerce.boolean().optional(),
    pointPrivateTextOutlineWidth: z.coerce.number().optional(),
    pointPrivateTextShadowIsOn: z.coerce.boolean().optional(),
    pointPrivateTextShadowX: z.coerce.number().optional(),
    pointPrivateTextShadowY: z.coerce.number().optional(),
    pointPrivateTextShadowBlur: z.coerce.number().optional(),
    iconWidth: z.coerce.number().optional(),
    iconHeight: z.coerce.number().optional(),
    negativeIconWidth: z.coerce.number().optional(),
    negativeIconHeight: z.coerce.number().optional(),
    barPointIconWidth: z.coerce.number().optional(),
    barPointIconHeight: z.coerce.number().optional(),
    barPointIconScaleWithViewport: z.coerce.boolean().optional(),
}).passthrough();
const RowDesignGroupSchema = z.object({
    styling: StylingSchema.optional()
}).passthrough();
const ObjectDesignGroupSchema = z.object({
    styling: StylingSchema.optional()
}).passthrough();
const BatchVariableModificationSchema = z.object({
    value: z.any().optional(),
    randomMin: z.coerce.number().optional(),
    randomMax: z.coerce.number().optional(),
    randomValues: z.array(z.string()).optional()
}).passthrough();
const BatchVariableModificationGroupSchema = z.object({
    modifications: z.array(BatchVariableModificationSchema).optional()
}).passthrough();
const RequiredSchema = z.object({
    required: z.boolean(),
    requireds: z.array(z.any()),
    orRequired: z.array(z.any()),
    id: z.string(),
    type: z.string(),
    reqId: z.string(),
    reqId1: z.string(),
    reqId2: z.string(),
    reqId3: z.string(),
    reqPoints: z.number(),
    showRequired: z.boolean(),
    afterText: z.string(),
    beforeText: z.string(),
}).passthrough();
export const AppSchema = z.object({
    curVolume: z.coerce.number().optional(),
    fadeTransitionTime: z.coerce.number().optional(),
    hideBackpackBtn: z.coerce.number().optional(),
    btnBackpackIsOn: z.coerce.number().optional(),
    reselectDepth: z.coerce.number().optional(),
    rowIdLength: z.coerce.number().optional(),
    objectIdLength: z.coerce.number().optional(),
    rowDesignGroups: z.array(RowDesignGroupSchema).optional(),
    objectDesignGroups: z.array(ObjectDesignGroupSchema).optional(),
    batchVariableModifications: z.array(BatchVariableModificationGroupSchema).optional(),
    rows: z.array(RowSchema).optional(),
    pointTypes: z.array(PointTypeSchema).optional(),
    backpack: z.array(RowSchema).optional(),
    styling: StylingSchema.optional()
}).passthrough() as z.ZodObject<any>;
const keysToRemove = ['autoSaveInterval', 'bgmFadeInterval', 'bgmFadeTimer', 'bgmIsPlaying', 'bgmObjectId', 'bgmPlayInterval', 'bgmTitle', 'bgmTitleInterval', 'cancelForcedActivated', 'comp', 'compG', 'compODG', 'compR', 'compRDG', 'curBgmTime', 'curBgmLength', 'isSeeking', 'isFadingOut', 'lastFadeTime', 'objectMap', 'pointTypeMap', 'wordMap'];
export function removeNulls(obj: any): any {
    if (Array.isArray(obj)) {
        return obj.map(removeNulls).filter(item => item !== null && !(typeof item === 'object' && Object.keys(item).length === 0));
    } else if (obj && typeof obj === 'object') {
        const newObj: any = {};
        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            const val = removeNulls(obj[key]);
            if (val !== null) {
                newObj[key] = val;
            }
        }
        return Object.keys(newObj).length > 0 ? newObj : null;
    }
    return obj;
}
function initFilterStyling(data: any) {
    if (data.isPrivateStyling && data.privateFilterIsOn && typeof data.styling !== 'undefined') {
        if (typeof data.styling.unselFilterBlurIsOn === 'undefined') data.styling.unselFilterBlurIsOn = false;
        if (typeof data.styling.unselFilterBlur === 'undefined') data.styling.unselFilterBlur = 0;
        if (typeof data.styling.unselFilterBrightIsOn === 'undefined') data.styling.unselFilterBrightIsOn = false;
        if (typeof data.styling.unselFilterBright === 'undefined') data.styling.unselFilterBright = 100;
        if (typeof data.styling.unselFilterCont === 'undefined') data.styling.unselFilterCont = 100;
        if (typeof data.styling.unselFilterGrayIsOn === 'undefined') data.styling.unselFilterGrayIsOn = false;
        if (typeof data.styling.unselFilterGray === 'undefined') data.styling.unselFilterGray = 0;
        if (typeof data.styling.unselFilterHueIsOn === 'undefined') data.styling.unselFilterHueIsOn = false;
        if (typeof data.styling.unselFilterHue === 'undefined') data.styling.unselFilterHue = 0;
        if (typeof data.styling.unselFilterInvertIsOn === 'undefined') data.styling.unselFilterInvertIsOn = false;
        if (typeof data.styling.unselFilterInvert === 'undefined') data.styling.unselFilterInvert = 0;
        if (typeof data.styling.unselFilterOpacIsOn === 'undefined') data.styling.unselFilterOpacIsOn = false;
        if (typeof data.styling.unselFilterOpac === 'undefined') data.styling.unselFilterOpac = 100;
        if (typeof data.styling.unselFilterSaturIsOn === 'undefined') data.styling.unselFilterSaturIsOn = false;
        if (typeof data.styling.unselFilterSatur === 'undefined') data.styling.unselFilterSatur = 0;
        if (typeof data.styling.unselFilterSepiaIsOn === 'undefined') data.styling.unselFilterSepiaIsOn = false;
        if (typeof data.styling.unselFilterSepia === 'undefined') data.styling.unselFilterSepia = 0;
    }
}
function initPrivateStyling(data: any, isRow: boolean) {
    if (data.isPrivateStyling && typeof data.privateFilterIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(filterStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateFilterIsOn = true;
                    break;
                } else {
                    data.privateFilterIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateTextIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(textStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateTextIsOn = true;
                    break;
                } else {
                    data.privateTextIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateObjectImageIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(objectImageStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateObjectImageIsOn = true;
                    break;
                } else {
                    data.privateObjectImageIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateObjectIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(objectStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateObjectIsOn = true;
                    break;
                } else {
                    data.privateObjectIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateAddonImageIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(addonImageStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateAddonImageIsOn = true;
                    break;
                } else {
                    data.privateAddonImageIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateAddonIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(addonStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateAddonIsOn = true;
                    break;
                } else {
                    data.privateAddonIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateBackgroundIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(backgroundStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (data.styling.hasOwnProperty(key)) {
                    data.privateBackgroundIsOn = true;
                    break;
                } else {
                    data.privateBackgroundIsOn = false;
                }
            }
        }
    }
    if (isRow) {
        if (data.isPrivateStyling && typeof data.privateRowImageIsOn === 'undefined') {
            if (typeof data.styling !== 'undefined') {
                const keys = Object.keys(rowImageStyling);
                for (let i = 0; i < keys.length; i++) {
                    const key = keys[i];
                    if (data.styling.hasOwnProperty(key)) {
                        data.privateRowImageIsOn = true;
                        break;
                    } else {
                        data.privateRowImageIsOn = false;
                    }
                }
            }
        }
        if (data.isPrivateStyling && typeof data.privateRowIsOn === 'undefined') {
            if (typeof data.styling !== 'undefined') {
                const keys = Object.keys(rowStyling);
                for (let i = 0; i < keys.length; i++) {
                    const key = keys[i];
                    if (data.styling.hasOwnProperty(key)) {
                        data.privateRowIsOn = true;
                        break;
                    } else {
                        data.privateRowIsOn = false;
                    }
                }
            }
        }
    }
    
    initFilterStyling(data);
    if (!data.isPrivateStyling && typeof data.styling !== 'undefined') {
        if (typeof data.styling.objectImgObjectFillHeight !== 'undefined') data.objectImgObjectFillHeight = data.styling.objectImgObjectFillHeight;
        delete data.styling;
    }
    if (data.isPrivateStyling && data.privateAddonIsOn && !data.styling.useAddonDesign) {
        data.styling.useAddonDesign = true;
    }
    if (data.isPrivateStyling && data.privateAddonImageIsOn && !data.styling.useAddonImage) {
        data.styling.useAddonImage = true;
    }
}
export async function loadFromDisk(valueTypeFiles: FileList | null) {
    if (valueTypeFiles) {
        const file = valueTypeFiles[0];
        const ext = file.type === 'application/json' ? 'json' : (file.type === 'application/x-zip-compressed' || file.type === 'application/zip' || file.name.endsWith('.zip')) ? 'zip' : 'error';
        const reader = new FileReader;
        
        snackbarVariables.labelText = 'Loading data...';
        snackbarVariables.isOpen = true;
        reader.onload = async () => {
            try {
                if (!reader.result) return;
                if (ext === 'json') {
                    const cleanedData = removeNulls(JSON.parse(reader.result as string));
                    const parsed = AppSchema.safeParse(cleanedData);
                    if (parsed.success) {
                        initializeApp(parsed.data);
                        snackbarVariables.labelText = 'Data loaded successfully.';
                        snackbarVariables.isOpen = true;
                    } else {
                        snackbarVariables.labelText = 'Failed to load data.';
                        snackbarVariables.isOpen = true;
                        console.error(parsed.error);
                    }
                } else if (ext === 'zip') {
                    const zip = await new JSZip().loadAsync(reader.result as ArrayBuffer);
                    const requests: Promise<void>[] = [];
                    const imgMap: Map<string, string> = new Map();
                    let editorJsonFile: JSZip.JSZipObject | undefined;
                    let projectJsonFile: JSZip.JSZipObject | undefined;
                    const imageExtensions = /\.(png|jpg|jpeg|gif|bmp|webp|avif|svg|ico)$/i;
                    Object.keys(zip.files).forEach((fileName) => {
                        const zFile = zip.files[fileName];
                        if (fileName === 'project-editor.json') {
                            editorJsonFile = zFile;
                        } else if (fileName.endsWith('.json')) {
                            if (!projectJsonFile) projectJsonFile = zFile;
                        } else if (imageExtensions.test(fileName)) {
                            requests.push(
                                zFile.async('blob').then((blob) => {
                                    return new Promise<void>((resolve) => {
                                        const r = new FileReader();
                                        r.onload = () => {
                                            const mimeType = getMimeFromBlob(fileName);
                                            const dataUrl = (r.result as string).replace(
                                                'data:application/octet-stream',
                                                `data:${mimeType}`
                                            );
                                            imgMap.set(fileName, dataUrl);
                                            resolve();
                                        }
                                        r.readAsDataURL(blob);
                                    });
                                })
                            );
                        }
                    });
                    await Promise.all(requests);
                    const useEditorJson = !!editorJsonFile;
                    const jFile = editorJsonFile || projectJsonFile;
                    if (jFile) {
                        const jsonStr = await jFile.async('string');
                        const cleanedData = removeNulls(JSON.parse(jsonStr));
                        delete cleanedData.exportMode;
                        const parsed = AppSchema.safeParse(cleanedData);
                        if (parsed.success) {
                            initializeApp(parsed.data);
                            if (!useEditorJson) {
                                replaceImages(imgMap);
                            }
                            snackbarVariables.labelText = 'Data loaded successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            snackbarVariables.labelText = 'Failed to load data.';
                            snackbarVariables.isOpen = true;
                            console.error(parsed.error);
                        }
                    }
                }
            } catch (error) {
                snackbarVariables.labelText = 'Failed to load data.';
                snackbarVariables.isOpen = true;
                console.error(error);
            }
        }
        
        if (ext === 'json') {
            reader.readAsText(file);
        } else if (ext === 'zip') {
            reader.readAsArrayBuffer(file);
        } else {
            snackbarVariables.labelText = 'Invalid file type.';
            snackbarVariables.isOpen = true;
        }
    }
}
export function exportData(data: Row | Choice | Addon[] | Score[] | Requireds[], type: string) {
    if (Array.isArray(data) && data.length === 0) {
        snackbarVariables.labelText = `Cannot export empty data.`;
        snackbarVariables.isOpen = true;
        return;
    }
    const saveData = JSON.stringify(data);
    const blob = new Blob([saveData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `${!Array.isArray(data) && 'id' in data ? data.id || type : type}_${getTimestamp()}.${type}`;
    
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    snackbarVariables.labelText = `The exported ${type} has been downloaded.`;
    snackbarVariables.isOpen = true;
}
export async function importData(valueTypeFiles: FileList | null, num: number, type: string, parent: Row | Choice | Addon | null = null) {
    if (valueTypeFiles) {
        const file = valueTypeFiles[0];
        const ext = file.name.endsWith(`.${type}`) ? type : 'error';
        const reader = new FileReader;
        
        snackbarVariables.labelText = 'Loading data...';
        snackbarVariables.isOpen = true;
        reader.onload = async () => {
            try {
                if (!reader.result) return;
                if (ext === 'row') {
                    const cleanedData = removeNulls(JSON.parse(reader.result as string));
                    const parsed = RowSchema.safeParse(cleanedData);
                    if (parsed.success) {
                        const id = generateRowId(0, app.rowIdLength);
                        const clone = parsed.data as Row;
                        clone.id = id;
                        app.rows.splice(num, 0, clone);
                        app.rows[num].index = num;
                        rowMap.set(id, app.rows[num]);
                        
                        for (let i = 0; i < app.rows[num].objects.length; i++) {
                            const cChoice = app.rows[num].objects[i];
                            cChoice.id = generateObjectId(0, app.objectIdLength);
                            cChoice.index = i;
                            cChoice.isActive = false;
                            delete cChoice.forcedActivated;
                            delete cChoice.appliedDisChoices;
                            for (let j = 0; j < cChoice.scores.length; j++) {
                                const score = cChoice.scores[j];
                                score.idx = generateScoreId(0, 5);
                                scoreSet.add(score.idx);
                                if (clone.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);
                            }
                            for (let j = 0; j < cChoice.addons.length; j++) {
                                const addon = cChoice.addons[j];
                                addon.parentId = cChoice.id;
                            }
                            if (cChoice.backpackBtnRequirement) {
                                if (typeof app.hideBackpackBtn !== 'undefined') {
                                    app.hideBackpackBtn += 1;
                                } else {
                                    delete cChoice.backpackBtnRequirement;
                                }
                            }
                            if (cChoice.groups) {
                                for (let j = 0; j < cChoice.groups.length; j++) {
                                    let group = groupMap.get(cChoice.groups[j]);
                                    if (typeof group !== 'undefined') {
                                        let elementIndex = group.elements.indexOf(cChoice.id);
                                        if (elementIndex === -1) group.elements.push(cChoice.id);
                                    }
                                }
                            }
                            if (cChoice.objectDesignGroups) {
                                for (let j = 0; j < cChoice.objectDesignGroups.length; j++) {
                                    let dGroup = objectDesignMap.get(cChoice.objectDesignGroups[j]);
                                    if (typeof dGroup !== 'undefined') {
                                        let elementIndex = dGroup.elements.indexOf(cChoice.id);
                                        if (elementIndex === -1) dGroup.elements.push(cChoice.id);
                                    }
                                }
                            }
                            choiceMap.set(cChoice.id, {choice: app.rows[num].objects[i], row: app.rows[num]});
                        }
                        if (app.rows[num].groups) {
                            for (let i = 0; i < app.rows[num].groups.length; i++) {
                                let group = groupMap.get(app.rows[num].groups[i]);
                                if (typeof group !== 'undefined') {
                                    let elementIndex = group.rowElements.indexOf(app.rows[num].id);
                                    if (elementIndex === -1) group.rowElements.push(app.rows[num].id);
                                }
                            }
                        }
                        if (app.rows[num].rowDesignGroups) {
                            for (let i = 0; i < app.rows[num].rowDesignGroups.length; i++) {
                                let dGroup = rowDesignMap.get(app.rows[num].rowDesignGroups[i]);
                                if (typeof dGroup !== 'undefined') {
                                    let elementIndex = dGroup.elements.indexOf(app.rows[num].id);
                                    if (elementIndex === -1) dGroup.elements.push(app.rows[num].id);
                                }
                            }
                        }
                        for (let i = num + 1; i < app.rows.length; i++) {
                            app.rows[i].index = i;
                        }
                        snackbarVariables.labelText = 'Row Imported successfully.';
                        snackbarVariables.isOpen = true;
                    } else {
                        throw parsed.error;
                    }
                } else if (parent) {
                    if (ext === 'choice') {
                        const cleanedData = removeNulls(JSON.parse(reader.result as string));
                        const parsed = ChoiceSchema.safeParse(cleanedData);
                        if (parsed.success) {
                            const id = generateObjectId(0, app.objectIdLength);
                            const row = parent as Row;
                            const clone = parsed.data as Choice;
                            
                            clone.isActive = false;
                            clone.id = id;
                            delete clone.forcedActivated;
                            for (let i = 0; i < clone.scores.length; i++) {
                                const score = clone.scores[i];
                                score.idx = generateScoreId(0, 5);
                                scoreSet.add(score.idx);
                                if (clone.isSelectableMultiple) {
                                    delete score.isActiveMul;
                                    delete score.isActiveMulMinus;
                                } else {
                                    delete score.isActive;
                                }
                                delete score.setValue;
                                deleteDiscount(score);
                            }
                            for (let i = 0; i < clone.addons.length; i++) {
                                const addon = clone.addons[i];
                                addon.parentId = clone.id;
                            }
                            if (clone.backpackBtnRequirement) {
                                if (typeof app.hideBackpackBtn !== 'undefined') {
                                    app.hideBackpackBtn += 1;
                                } else {
                                    delete clone.backpackBtnRequirement;
                                }
                            }
                            row.objects.splice(num, 0, clone);
                            choiceMap.set(id, {choice: row.objects[num], row: row});
                            if (clone.groups) {
                                for (let i = 0; i < clone.groups.length; i++) {
                                    let group = groupMap.get(clone.groups[i]);
                                    if (typeof group !== 'undefined') {
                                        let elementIndex = group.elements.indexOf(id);
                                        if (elementIndex === -1) group.elements.push(id);
                                    }
                                }
                            }
                            if (clone.objectDesignGroups) {
                                for (let i = 0; i < clone.objectDesignGroups.length; i++) {
                                    let dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                                    if (typeof dGroup !== 'undefined') {
                                        let elementIndex = dGroup.elements.indexOf(id);
                                        if (elementIndex === -1) dGroup.elements.push(id);
                                    }
                                }
                            }
                            for (let i = num; i < row.objects.length; i++) {
                                row.objects[i].index = i;
                            }
                            snackbarVariables.labelText = 'Choice Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'addon') {
                        const cleanedData = removeNulls(JSON.parse(reader.result as string));
                        const parsed = z.array(AddonSchema).safeParse(cleanedData);
                        if (parsed.success) {
                            const clone = parsed.data as Addon[];
                            
                            for (let i = 0; i < clone.length; i++) {
                                clone[i].parentId = parent.id;
                            }
                            (parent as Choice).addons.push(...clone);
                            snackbarVariables.labelText = 'Addon Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'score') {
                        const cleanedData = removeNulls(JSON.parse(reader.result as string));
                        const parsed = z.array(ScoreSchema).safeParse(cleanedData);
                        if (parsed.success) {
                            const clone = parsed.data as Score[];
                            for (let i = 0; i < clone.length; i++) {
                                deleteDiscount(clone[i]);
                            }
                            (parent as Choice).scores.push(...clone);
                            snackbarVariables.labelText = 'Score Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    } else if (ext === 'req') {
                        const cleanedData = removeNulls(JSON.parse(reader.result as string));
                        const parsed = z.array(RequiredSchema).safeParse(cleanedData);
                        if (parsed.success) {
                            const clone = parsed.data as Requireds[];
                            parent.requireds.push(...clone);
                            snackbarVariables.labelText = 'Requirement Imported successfully.';
                            snackbarVariables.isOpen = true;
                        } else {
                            throw parsed.error;
                        }
                    }
                }
            } catch (error) {
                snackbarVariables.labelText = 'Failed to import data.';
                snackbarVariables.isOpen = true;
                console.error(error);
            } finally {
                menuVariables.importType = '';
                menuVariables.parent = null;
            }
        }
        
        if (ext === 'row' || ext === 'choice' || ext === 'addon' || ext === 'score' || ext === 'req') {
            reader.readAsText(file);
        } else {
            snackbarVariables.labelText = 'Invalid file type.';
            snackbarVariables.isOpen = true;
        }
    }
}
function getMimeFromBlob(str: string) {
    const ext = str.split('.').pop()?.toLowerCase();
    const mt: Record<string, string> = {
        jpg: 'image/jpeg',
        svg: 'image/svg+xml',
        ico: 'image/x-icon'
    }
    return ext ? (mt[ext] || `image/${ext}`) : 'application/octet-stream';
}
export function initializeApp(tempApp: any) {
    musicPlayer.set(null);
    cleanActivated();
    if (typeof tempApp.useTextEditor === 'undefined') tempApp.useTextEditor = false;
    tempApp.exportSiteTitle = normalizeExportSiteTitle(tempApp.exportSiteTitle);
    if (typeof tempApp.exportSiteFavicon !== 'string') tempApp.exportSiteFavicon = '';
    if (typeof tempApp.exportSiteShowBackpackButton !== 'boolean') tempApp.exportSiteShowBackpackButton = false;
    if (typeof tempApp.exportSiteShowSideMenuButton !== 'boolean') tempApp.exportSiteShowSideMenuButton = false;
    const keys = Object.keys(tempApp);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (keysToRemove.indexOf(key) !== -1) {
            delete tempApp[key];
        } else if (Array.isArray(tempApp[key])) {
            if (key === 'rows' || key === 'backpack') {
                for (let i = 0; i < tempApp[key].length; i++) {
                    const kRow = tempApp[key][i];
                    kRow.index = i;
                    if (key === 'backpack') {
                        kRow.isBackpack = true;
                    }
                    initPrivateStyling(kRow, true);
                    if (typeof kRow.styling !== 'undefined') {
                        initStyling(kRow.styling, typeof tempApp.version === 'undefined' || tempApp.version === '2.0.0-beta');
                    }
                    if (typeof kRow.rowDesignGroups !== 'undefined') {
                        for (let j = 0; j < kRow.rowDesignGroups.length; j++) {
                            if (typeof kRow.rowDesignGroups[j] === 'object') kRow.rowDesignGroups[j] = kRow.rowDesignGroups[j].id;
                        }
                    }
                    if (typeof kRow.width === 'string') {
                        kRow.width = false;
                    }
                    if (typeof kRow.defaultWidth === 'boolean') {
                        delete kRow.defaultWidth;
                    }
                    // Migrate allowedChoices: old 0 = unlimited -> new -1 = unlimited
                    if (kRow.allowedChoices === 0 && !tempApp.projectVersion) {
                        kRow.allowedChoices = -1;
                    }
                    if (typeof kRow.requireds !== 'undefined') {
                        for (let j = 0; j < kRow.requireds.length; j++) {
                            const req: Requireds = kRow.requireds[j];
                            if (req.type === 'or' && req.orRequired && typeof req.orRequireds === 'undefined') {
                                req.orRequireds = [];
                                for (let k = 0; k < req.orRequired.length; k++) {
                                    req.orRequireds.push({
                                        required: true,
                                        requireds: [],
                                        orRequired: [],
                                        orRequireds: [],
                                        id: '',
                                        type: 'id',
                                        reqId: req.orRequired[k].req || '',
                                        reqId1: '',
                                        reqId2: '',
                                        reqId3: '',
                                        reqPoints: 0,
                                        showRequired: req.showRequired,
                                        operator: req.operator,
                                        afterText: req.afterText,
                                        beforeText: req.beforeText,
                                        orNum: req.orNum,
                                        selNum: req.selNum,
                                        selFromOperators: '1',
                                        more: []
                                    });
                                }
                            }
                            if (typeof req.requireds !== 'undefined') {
                                for (let l = 0; l < req.requireds.length; l++) {
                                    const rReq: Requireds = req.requireds[l];
                                    if (rReq.type === 'or' && rReq.orRequired && typeof rReq.orRequireds === 'undefined') {
                                        rReq.orRequireds = [];
                                        for (let m = 0; m < rReq.orRequired.length; m++) {
                                            rReq.orRequireds.push({
                                                required: true,
                                                requireds: [],
                                                orRequired: [],
                                                orRequireds: [],
                                                id: '',
                                                type: 'id',
                                                reqId: rReq.orRequired[m].req || '',
                                                reqId1: '',
                                                reqId2: '',
                                                reqId3: '',
                                                reqPoints: 0,
                                                showRequired: rReq.showRequired,
                                                operator: rReq.operator,
                                                afterText: rReq.afterText,
                                                beforeText: rReq.beforeText,
                                                orNum: rReq.orNum,
                                                selNum: rReq.selNum,
                                                selFromOperators: '1',
                                                more: []
                                            });
                                        }
                                    }
                                }
                            }
                        }
                    }
                    
                    if (typeof kRow.objects !== 'undefined') {
                        for (let j = 0; j < kRow.objects.length; j++) {
                            const kObj = kRow.objects[j];
                            kObj.index = j;
                            initPrivateStyling(kObj, false);
                            if (typeof kObj.styling !== 'undefined') {
                                initStyling(kObj.styling, typeof tempApp.version === 'undefined' || tempApp.version === '2.0.0-beta');
                            }
                            if (kObj.multiplyPointtypeIsOn) {
                                if (typeof kObj.pointTypeToMultiply === 'string') kObj.pointTypeToMultiply = [kObj.pointTypeToMultiply];
                                if (typeof kObj.startingSumAtMultiply === 'number') kObj.startingSumAtMultiply = [kObj.startingSumAtMultiply];
                            }
                            if (kObj.dividePointtypeIsOn) {
                                if (typeof kObj.pointTypeToDivide === 'string') kObj.pointTypeToDivide = [kObj.pointTypeToDivide];
                                if (typeof kObj.startingSumAtDivide === 'number') kObj.startingSumAtDivide = [kObj.startingSumAtDivide];
                            }
                            if (kObj.fadeTransitionIsOn && typeof kObj.fadeTransitionTime !== 'undefined') {
                                kObj.fadeInTransitionTime = kObj.fadeTransitionTime;
                                kObj.fadeOutTransitionTime = kObj.fadeTransitionTime;
                                delete kObj.fadeTransitionTime;
                            }
                            if (kObj.addToAllowChoice && typeof kObj.idOfAllowChoice === 'string') {
                                kObj.idOfAllowChoice = [kObj.idOfAllowChoice];
                            }
                            
                            if (typeof kObj.groups !== 'undefined') {
                                for (let k = 0; k < kObj.groups.length; k++) {
                                    if (typeof kObj.groups[k] === 'object') kObj.groups[k] = kObj.groups[k].id;
                                }
                            }
                            if (typeof kObj.objectDesignGroups !== 'undefined') {
                                for (let k = 0; k < kObj.objectDesignGroups.length; k++) {
                                    if (typeof kObj.objectDesignGroups[k] === 'object') kObj.objectDesignGroups[k] = kObj.objectDesignGroups[k].id;
                                }
                            }
                            if (typeof kObj.defaultAspectHeight !== 'undefined') {
                                delete kObj.defaultAspectHeight;
                            }
                            if (typeof kObj.defaultAspectWidth !== 'undefined') {
                                delete kObj.defaultAspectWidth;
                            }
                            if (kObj.isSelectableMultiple && typeof kObj.numMultipleTimesMinus !== 'undefined' && typeof kObj.initMultipleTimesMinus === 'undefined') {
                                kObj.initMultipleTimesMinus = kObj.forcedActivated ? 0 : kObj.numMultipleTimesMinus;
                            }
                            if (typeof kObj.width === 'string') {
                                delete kObj.width;
                            }
                            if (typeof kObj.defaultWidth === 'boolean') {
                                delete kObj.defaultWidth;
                            }
                            if (typeof kObj.scores !== 'undefined') {
                                for (let k = 0; k < kObj.scores.length; k++) {
                                    const kScore = kObj.scores[k];
                                    if (typeof kScore.requireds !== 'undefined') {
                                        for (let l = 0; l < kScore.requireds.length; l++) {
                                            const req: Requireds = kScore.requireds[l];
                                            if (req.type === 'or' && req.orRequired && typeof req.orRequireds === 'undefined') {
                                                req.orRequireds = [];
                                                for (let m = 0; m < req.orRequired.length; m++) {
                                                    req.orRequireds.push({
                                                        required: true,
                                                        requireds: [],
                                                        orRequired: [],
                                                        orRequireds: [],
                                                        id: '',
                                                        type: 'id',
                                                        reqId: req.orRequired[m].req || '',
                                                        reqId1: '',
                                                        reqId2: '',
                                                        reqId3: '',
                                                        reqPoints: 0,
                                                        showRequired: req.showRequired,
                                                        operator: req.operator,
                                                        afterText: req.afterText,
                                                        beforeText: req.beforeText,
                                                        orNum: req.orNum,
                                                        selNum: req.selNum,
                                                        selFromOperators: '1',
                                                        more: []
                                                    });
                                                }
                                            }
                                            if (typeof req.requireds !== 'undefined') {
                                                for (let m = 0; m < req.requireds.length; m++) {
                                                    const rReq: Requireds = req.requireds[m];
                                                    if (rReq.type === 'or' && rReq.orRequired && typeof rReq.orRequireds === 'undefined') {
                                                        rReq.orRequireds = [];
                                                        for (let n = 0; n < rReq.orRequired.length; n++) {
                                                            rReq.orRequireds.push({
                                                                required: true,
                                                                requireds: [],
                                                                orRequired: [],
                                                                orRequireds: [],
                                                                id: '',
                                                                type: 'id',
                                                                reqId: rReq.orRequired[n].req || '',
                                                                reqId1: '',
                                                                reqId2: '',
                                                                reqId3: '',
                                                                reqPoints: 0,
                                                                showRequired: rReq.showRequired,
                                                                operator: rReq.operator,
                                                                afterText: rReq.afterText,
                                                                beforeText: rReq.beforeText,
                                                                orNum: rReq.orNum,
                                                                selNum: rReq.selNum,
                                                                selFromOperators: '1',
                                                                more: []
                                                            });
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            if (typeof kObj.requireds !== 'undefined') {
                                for (let k = 0; k < kObj.requireds.length; k++) {
                                    const req: Requireds = kObj.requireds[k];
                                    if (req.type === 'or' && req.orRequired && typeof req.orRequireds === 'undefined') {
                                        req.orRequireds = [];
                                        for (let l = 0; l < req.orRequired.length; l++) {
                                            req.orRequireds.push({
                                                required: true,
                                                requireds: [],
                                                orRequired: [],
                                                orRequireds: [],
                                                id: '',
                                                type: 'id',
                                                reqId: req.orRequired[l].req || '',
                                                reqId1: '',
                                                reqId2: '',
                                                reqId3: '',
                                                reqPoints: 0,
                                                showRequired: req.showRequired,
                                                operator: req.operator,
                                                afterText: req.afterText,
                                                beforeText: req.beforeText,
                                                orNum: req.orNum,
                                                selNum: req.selNum,
                                                selFromOperators: '1',
                                                more: []
                                            });
                                        }
                                    }
                                    if (typeof req.requireds !== 'undefined') {
                                        for (let l = 0; l < req.requireds.length; l++) {
                                            const rReq: Requireds = req.requireds[l];
                                            if (rReq.type === 'or' && rReq.orRequired && typeof rReq.orRequireds === 'undefined') {
                                                rReq.orRequireds = [];
                                                for (let m = 0; m < rReq.orRequired.length; m++) {
                                                    rReq.orRequireds.push({
                                                        required: true,
                                                        requireds: [],
                                                        orRequired: [],
                                                        orRequireds: [],
                                                        id: '',
                                                        type: 'id',
                                                        reqId: rReq.orRequired[m].req || '',
                                                        reqId1: '',
                                                        reqId2: '',
                                                        reqId3: '',
                                                        reqPoints: 0,
                                                        showRequired: rReq.showRequired,
                                                        operator: rReq.operator,
                                                        afterText: rReq.afterText,
                                                        beforeText: rReq.beforeText,
                                                        orNum: rReq.orNum,
                                                        selNum: rReq.selNum,
                                                        selFromOperators: '1',
                                                        more: []
                                                    });
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            for (let k = 0; k < kObj.addons.length; k++) {
                                const kAddon = kObj.addons[k];
                                if (typeof kAddon.template === 'undefined' || kAddon.template === 0) kAddon.template = 1;
                                kAddon.parentId = kObj.id;
                                if (typeof kAddon.requireds !== 'undefined') {
                                    for (let l = 0; l < kAddon.requireds.length; l++) {
                                        const req: Requireds = kAddon.requireds[l];
                                        if (req.type === 'or' && req.orRequired && typeof req.orRequireds === 'undefined') {
                                            req.orRequireds = [];
                                            for (let m = 0; m < req.orRequired.length; m++) {
                                                req.orRequireds.push({
                                                    required: true,
                                                    requireds: [],
                                                    orRequired: [],
                                                    orRequireds: [],
                                                    id: '',
                                                    type: 'id',
                                                    reqId: req.orRequired[m].req || '',
                                                    reqId1: '',
                                                    reqId2: '',
                                                    reqId3: '',
                                                    reqPoints: 0,
                                                    showRequired: req.showRequired,
                                                    operator: req.operator,
                                                    afterText: req.afterText,
                                                    beforeText: req.beforeText,
                                                    orNum: req.orNum,
                                                    selNum: req.selNum,
                                                    selFromOperators: '1',
                                                    more: []
                                                });
                                            }
                                        }
                                        if (typeof req.requireds !== 'undefined') {
                                            for (let m = 0; m < req.requireds.length; m++) {
                                                const rReq: Requireds = req.requireds[m];
                                                if (rReq.type === 'or' && rReq.orRequired && typeof rReq.orRequireds === 'undefined') {
                                                    rReq.orRequireds = [];
                                                    for (let n = 0; n < rReq.orRequired.length; n++) {
                                                        rReq.orRequireds.push({
                                                            required: true,
                                                            requireds: [],
                                                            orRequired: [],
                                                            orRequireds: [],
                                                            id: '',
                                                            type: 'id',
                                                            reqId: rReq.orRequired[n].req || '',
                                                            reqId1: '',
                                                            reqId2: '',
                                                            reqId3: '',
                                                            reqPoints: 0,
                                                            showRequired: rReq.showRequired,
                                                            operator: rReq.operator,
                                                            afterText: rReq.afterText,
                                                            beforeText: rReq.beforeText,
                                                            orNum: rReq.orNum,
                                                            selNum: rReq.selNum,
                                                            selFromOperators: '1',
                                                            more: []
                                                        });
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            } else if (key === 'objectDesignGroups' || key === 'rowDesignGroups') {
                for (let i = 0; i < tempApp[key].length; i++) {
                    const dGroup = tempApp[key][i];
                    if (typeof dGroup.activatedId === 'undefined') dGroup.activatedId = '';
                    if (typeof dGroup.elements === 'undefined') dGroup.elements = [];
                    if (typeof dGroup.backpackElements === 'undefined') dGroup.backpackElements = [];
                    if (typeof dGroup.groupElements === 'undefined') dGroup.groupElements = [];
                    for (let j = 0; j < dGroup.elements.length; j++) {
                        if (typeof dGroup.elements[j] === 'object') dGroup.elements[j] = dGroup.elements[j].id;
                    }
                    for (let j = 0; j < dGroup.backpackElements.length; j++) {
                        if (typeof dGroup.backpackElements[j] === 'object') dGroup.backpackElements[j] = dGroup.backpackElements[j].id;
                    }
                    initFilterStyling(dGroup);
                    initStyling(dGroup.styling, typeof tempApp.version === 'undefined' || tempApp.version === '2.0.0-beta');
                }
            } else if (key === 'pointTypes') {
                for (let i = 0; i < tempApp[key].length; i++) {
                    const kPoint = tempApp[key][i];
                    if (typeof kPoint.initValue === 'undefined') kPoint.initValue = kPoint.startingSum;
                    if (typeof kPoint.positiveColor === 'object' && typeof kPoint.positiveColor.hexa !== 'undefined') kPoint.positiveColor = kPoint.positiveColor.hexa;
                    if (typeof kPoint.negativeColor === 'object' && typeof kPoint.negativeColor.hexa !== 'undefined') kPoint.negativeColor = kPoint.negativeColor.hexa;
                    if (typeof kPoint.privateColor === 'object' && typeof kPoint.privateColor.hexa !== 'undefined') kPoint.privateColor = kPoint.privateColor.hexa;
                    if (typeof kPoint.privateNegativeColor === 'object' && typeof kPoint.privateNegativeColor.hexa !== 'undefined') kPoint.privateNegativeColor = kPoint.privateNegativeColor.hexa;
                }
            } else if (key === 'groups') {
                for (let i = 0; i < tempApp[key].length; i++) {
                    const group = tempApp[key][i];
                    if (typeof group.elements === 'undefined') group.elements = [];
                    if (typeof group.rowElements === 'undefined') group.rowElements = [];
                    for (let j = 0; j < group.elements.length; j++) {
                        if (typeof group.elements[j] === 'object') {
                            group.elements[j] = group.elements[j].id;
                        }
                    }
                    for (let j = 0; j < group.rowElements.length; j++) {
                        if (typeof group.rowElements[j] === 'object') {
                            group.rowElements[j] = group.rowElements[j].id;
                        }
                    }
                }
            } else if (key === 'globalRequirements') {
                for (let i = 0; i < tempApp[key].length; i++) {
                    const gReq = tempApp[key][i];
                    if (typeof gReq.requireds !== 'undefined') {
                        for (let j = 0; j < gReq.requireds.length; j++) {
                            const req: Requireds = gReq.requireds[j];
                            if (req.type === 'or' && req.orRequired && typeof req.orRequireds === 'undefined') {
                                req.orRequireds = [];
                                for (let k = 0; k < req.orRequired.length; k++) {
                                    req.orRequireds.push({
                                        required: true,
                                        requireds: [],
                                        orRequired: [],
                                        orRequireds: [],
                                        id: '',
                                        type: 'id',
                                        reqId: req.orRequired[k].req || '',
                                        reqId1: '',
                                        reqId2: '',
                                        reqId3: '',
                                        reqPoints: 0,
                                        showRequired: req.showRequired,
                                        operator: req.operator,
                                        afterText: req.afterText,
                                        beforeText: req.beforeText,
                                        orNum: req.orNum,
                                        selNum: req.selNum,
                                        selFromOperators: '1',
                                        more: []
                                    });
                                }
                            }
                            if (typeof req.requireds !== 'undefined') {
                                for (let l = 0; l < req.requireds.length; l++) {
                                    const rReq: Requireds = req.requireds[l];
                                    if (rReq.type === 'or' && rReq.orRequired && typeof rReq.orRequireds === 'undefined') {
                                        rReq.orRequireds = [];
                                        for (let m = 0; m < rReq.orRequired.length; m++) {
                                            rReq.orRequireds.push({
                                                required: true,
                                                requireds: [],
                                                orRequired: [],
                                                orRequireds: [],
                                                id: '',
                                                type: 'id',
                                                reqId: rReq.orRequired[m].req || '',
                                                reqId1: '',
                                                reqId2: '',
                                                reqId3: '',
                                                reqPoints: 0,
                                                showRequired: rReq.showRequired,
                                                operator: rReq.operator,
                                                afterText: rReq.afterText,
                                                beforeText: rReq.beforeText,
                                                orNum: rReq.orNum,
                                                selNum: rReq.selNum,
                                                selFromOperators: '1',
                                                more: []
                                            });
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        } else if (typeof tempApp[key] === 'object') {
            if (key === 'styling') {
                initStyling(tempApp[key], typeof tempApp.version === 'undefined' || tempApp.version === '2.0.0-beta', true);
            }
        }
    }
    activatedMap.clear();
    pointTypeMap.clear();
    rowMap.clear();
    choiceMap.clear();
    groupMap.clear();
    globalReqMap.clear();
    wordMap.clear();
    variableMap.clear();
    rowDesignMap.clear();
    objectDesignMap.clear();
    mdObjects.splice(0);
    scoreSet.clear();
    categoryMap.clear();
    if (bgmVariables.bgmTitleInterval !== 0) {
        window.clearInterval(bgmVariables.bgmTitleInterval);
        bgmVariables.bgmTitleInterval = 0;
    }
    if (bgmVariables.bgmPlayInterval !== 0) {
        window.clearInterval(bgmVariables.bgmPlayInterval);
        bgmVariables.bgmPlayInterval = 0;
    }
    if (bgmVariables.bgmFadeInterval !== 0) {
        window.clearInterval(bgmVariables.bgmFadeInterval);
        bgmVariables.bgmFadeInterval = 0;
    }
    if (bgmVariables.bgmFadeTimer !== 0) {
        window.clearTimeout(bgmVariables.bgmFadeTimer);
        bgmVariables.bgmFadeTimer = 0;
    }
    
    bgmVariables.isBgmInit = false;
    bgmVariables.bgmIsPlaying = false;
    bgmVariables.bgmTitle = 'No Audio Title';
    bgmVariables.curBgmTime = 0;
    bgmVariables.curBgmLength = 0;
    bgmVariables.isSeeking = false;
    bgmVariables.lastFadeTime = 0;
    bgmVariables.isFadingOut = false;
    bgmVariables.bgmObjectId = '';
    bgmPlayer.update(p => {
        p?.destroy();
        return null;
    });
    const defaultKeys = Object.keys(defaultApp);
    for (let i = 0; i < defaultKeys.length; i++) {
        const key = defaultKeys[i];
        
        if (defaultApp.hasOwnProperty(key)) {
            app[key] = defaultApp[key];
        } else {
            delete app[key];
        }
    }
    
    const tempKeys = Object.keys(tempApp);
    for (let i = 0; i < tempKeys.length; i++) {
        const key = tempKeys[i];
        
        app[key] = tempApp[key];
    }
    for (let i = 0; i < app.googleFonts.length; i++) {
        const fontId = app.googleFonts[i].replace(/ /g, '+');
        const url = `https://fonts.googleapis.com/css2?family=${fontId}&display=swap`;
        const link = document.createElement('link');
        link.id = fontId;
        link.rel = 'stylesheet';
        link.href = url;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
        textFonts.push(app.googleFonts[i]);
    }
    for (let i = 0; i < app.customFonts.length; i++) {
        const url = app.customFonts[i];
        const link = document.createElement('link');
        
        link.id = url;
        link.rel = 'stylesheet';
        link.href = url;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    }
    for (let i = 0; i < app.pointTypes.length; i++) {
        const iPoint = app.pointTypes[i];
        if (typeof iPoint.id === 'undefined' || iPoint.id === '') iPoint.id = generatePointTypeId(0, 4);
        iPoint.id = checkDupId(iPoint.id, pointTypeMap);
        if (typeof iPoint.initValue === 'undefined') iPoint.initValue = iPoint.startingSum;
        if (typeof iPoint.isNotShownObjects === 'undefined' && iPoint.activatedId !== '') iPoint.isNotShownObjects = true;
        if (typeof iPoint.isNotShownPointBar === 'undefined' && iPoint.activatedId !== '') iPoint.isNotShownPointBar = true;
        pointTypeMap.set(iPoint.id, iPoint);
    }
    applyInitialPointValues();
    for (let i = 0; i < app.rows.length; i++) {
        const iRow = app.rows[i];
        if (typeof iRow.id === 'undefined' || iRow.id === '') iRow.id = generateRowId(0, 4);
        iRow.id = checkDupId(iRow.id, rowMap);
        rowMap.set(iRow.id, iRow);
        for (let j = 0; j < iRow.objects.length; j++) {
            const iChoice = iRow.objects[j];
            if (typeof iChoice.id === 'undefined' || iChoice.id === '') iChoice.id = generateObjectId(0, 4);
            iChoice.id = checkDupId(iChoice.id, choiceMap);
            choiceMap.set(iChoice.id, {choice: iChoice, row: iRow});
            for (let k = 0; k < iChoice.scores.length; k++) {
                const iScore = iChoice.scores[k];
                if (typeof iScore.idx === 'undefined' || iScore.idx === '') iScore.idx = generateScoreId(0, 5);
                iScore.idx = checkDupId(iScore.idx, scoreSet);
                scoreSet.add(iScore.idx);
            }
            if (iChoice.addons && iChoice.addons.length > 0) {
                for (let k = 0; k < iChoice.addons.length; k++) {
                    const iAddon = iChoice.addons[k];
                    if (iAddon.isSelectable) {
                        iAddon.id = checkDupId(iAddon.id, choiceMap);
                        choiceMap.set(iAddon.id, {choice: iAddon as SelectableAddon, row: iRow});
                        if (iAddon.scores && iAddon.scores.length > 0) {
                            for(let l = 0; l < iAddon.scores.length; l++) {
                                const iScore = iAddon.scores[l];
                                if (typeof iScore.idx === 'undefined' || iScore.idx === '') iScore.idx = generateScoreId(0, 5);
                                iScore.idx = checkDupId(iScore.idx, scoreSet);
                                scoreSet.add(iScore.idx);
                            }
                        }
                    }
                }
            }
        }
    }
    for (let i = 0; i < app.backpack.length; i++) {
        const iRow = app.backpack[i];
        if (typeof iRow.id === 'undefined' || iRow.id === '') iRow.id = generateRowId(0, 4);
        iRow.id = checkDupId(iRow.id, rowMap);
        rowMap.set(iRow.id, iRow);
        for (let j = 0; j < iRow.objects.length; j++) {
            const iChoice = iRow.objects[j];
            if (typeof iChoice.id === 'undefined' || iChoice.id === '') iChoice.id = generateObjectId(0, 4);
            iChoice.id = checkDupId(iChoice.id, choiceMap);
            choiceMap.set(iChoice.id, {choice: iChoice, row: iRow});
            for (let k = 0; k < iChoice.scores.length; k++) {
                const iScore = iChoice.scores[k];
                if (typeof iScore.idx === 'undefined' || iScore.idx === '') iScore.idx = generateScoreId(0, 5);
                iScore.idx = checkDupId(iScore.idx, scoreSet);
                scoreSet.add(iScore.idx);
            }
            if (iChoice.addons && iChoice.addons.length > 0) {
                for (let k = 0; k < iChoice.addons.length; k++) {
                    const iAddon = iChoice.addons[k];
                    if (iAddon.isSelectable) {
                        iAddon.id = checkDupId(iAddon.id, choiceMap);
                        choiceMap.set(iAddon.id, {choice: iAddon as SelectableAddon, row: iRow});
                        if (iAddon.scores && iAddon.scores.length > 0) {
                            for(let l = 0; l < iAddon.scores.length; l++) {
                                const iScore = iAddon.scores[l];
                                if (typeof iScore.idx === 'undefined' || iScore.idx === '') iScore.idx = generateScoreId(0, 5);
                                iScore.idx = checkDupId(iScore.idx, scoreSet);
                                scoreSet.add(iScore.idx);
                            }
                        }
                    }
                }
            }
        }
    }
    for (let i = 0; i < app.groups.length; i++) {
        const iGroup = app.groups[i];
        if (typeof iGroup.id === 'undefined' || iGroup.id === '') iGroup.id = generateGroupId(0, 4);
        iGroup.id = checkDupId(iGroup.id, groupMap);
        groupMap.set(iGroup.id, app.groups[i]);
        for (let j = iGroup.elements.length - 1; j >= 0; j--) {
            if (!choiceMap.has(iGroup.elements[j])) {
                iGroup.elements.splice(j, 1);
            }
        }
        for (let j = iGroup.rowElements.length - 1; j >= 0; j--) {
            if (!rowMap.has(iGroup.rowElements[j])) {
                iGroup.rowElements.splice(j, 1);
            }
        }
    }
    for (let i = 0; i < app.rows.length; i++) {
        const iRow = app.rows[i];
        if (typeof iRow.groups !== 'undefined') {
            for (let j = iRow.groups.length - 1; j >= 0; j--) {
                if (!groupMap.has(iRow.groups[j])) {
                    iRow.groups.splice(j, 1);
                }
            }
        }
        for (let j = 0; j < iRow.objects.length; j++) {
            const iChoice = iRow.objects[j];
            if (typeof iChoice.groups !== 'undefined') {
                for (let k = iChoice.groups.length - 1; k >= 0; k--) {
                    if (!groupMap.has(iChoice.groups[k])) {
                        iChoice.groups.splice(k, 1);
                    }
                }
            }
        }
    }
    for (let i = 0; i < app.backpack.length; i++) {
        const iRow = app.backpack[i];
        if (typeof iRow.groups !== 'undefined') {
            for (let j = iRow.groups.length - 1; j >= 0; j--) {
                if (!groupMap.has(iRow.groups[j])) {
                    iRow.groups.splice(j, 1);
                }
            }
        }
        for (let j = 0; j < iRow.objects.length; j++) {
            const iChoice = iRow.objects[j];
            if (typeof iChoice.groups !== 'undefined') {
                for (let k = iChoice.groups.length - 1; k >= 0; k--) {
                    if (!groupMap.has(iChoice.groups[k])) {
                        iChoice.groups.splice(k, 1);
                    }
                }
            }
        }
    }
    for (let i = 0; i < app.words.length; i++) {
        const iWord = app.words[i];
        if (typeof iWord.id === 'undefined' || iWord.id === '') iWord.id = generateWordId(0, 4);
        iWord.id = checkDupId(iWord.id, wordMap);
        wordMap.set(iWord.id, app.words[i]);
    }
    for (let i = 0; i < app.variables.length; i++) {
        const iVariable = app.variables[i];
        if (typeof iVariable.id === 'undefined' || iVariable.id === '') iVariable.id = generateVariableId(0, 4);
        // Migrate old boolean-only variables to new format
        if (typeof iVariable.varType === 'undefined') {
            iVariable.varType = 'boolean';
            iVariable.boolValue = iVariable.isTrue ?? false;
        }
        iVariable.id = checkDupId(iVariable.id, variableMap);
        variableMap.set(iVariable.id, app.variables[i]);
    }
    // Migration: Words -> Variables (string type)
    if (!app.projectVersion || app.projectVersion < '3.0.0') {
        if (app.words && app.words.length > 0) {
            for (let i = 0; i < app.words.length; i++) {
                const word = app.words[i];
                // Only migrate if not already in variableMap
                if (!variableMap.has(word.id)) {
                    const newVar: Variable = {
                        id: word.id,
                        varType: 'string',
                        stringValue: word.replaceText || '',
                        migratedFromWord: true,
                        category: word.category,
                    };
                    app.variables.push(newVar);
                    variableMap.set(newVar.id, newVar);
                }
            }
        }
        // Migrate requirements to scripts
        function migrateElementRequirements(element: { requireds?: Requireds[], requirementScript?: RequirementScript }) {
            if (element.requireds && element.requireds.length > 0 && !element.requirementScript) {
                const script = migrateRequiredsToScript(element.requireds);
                if (script) {
                    element.requirementScript = {
                        script,
                        showRequired: element.requireds[0]?.showRequired ?? false,
                        beforeText: element.requireds[0]?.beforeText ?? '',
                        afterText: element.requireds[0]?.afterText ?? '',
                        customTextIsOn: element.requireds[0]?.customTextIsOn,
                        customText: element.requireds[0]?.customText,
                        hideRequired: element.requireds[0]?.hideRequired,
                        hideRequired2: element.requireds[0]?.hideRequired2,
                    };
                }
            }
        }
        // Walk all rows, choices, addons, scores, global requirements
        const allRows = [...app.rows, ...app.backpack];
        for (const row of allRows) {
            migrateElementRequirements(row);
            for (const choice of row.objects) {
                migrateElementRequirements(choice);
                for (const addon of choice.addons) {
                    migrateElementRequirements(addon);
                }
                for (const score of choice.scores) {
                    migrateElementRequirements(score);
                }
            }
        }
        if (app.globalRequirements) {
            for (const globalReq of app.globalRequirements) {
                migrateElementRequirements(globalReq);
            }
        }
        app.projectVersion = '3.0.0';
    }
    applyRandomVariableInit();
    if (typeof app.rowDesignGroups !== 'undefined') {
        for (let i = 0; i < app.rowDesignGroups.length; i++) {
            const designGroup = app.rowDesignGroups[i];
            if (typeof designGroup.id === 'undefined' || designGroup.id === '') designGroup.id = generateDesignId(0, 4, true);
            designGroup.id = checkDupId(designGroup.id, rowDesignMap);
            for (let j = designGroup.elements.length - 1; j >= 0; j--) {
                if (!rowMap.has(designGroup.elements[j])) {
                    designGroup.elements.splice(j, 1);
                }
            }
            for (let j = designGroup.backpackElements.length - 1; j >= 0; j--) {
                if (!rowMap.has(designGroup.backpackElements[j])) {
                    designGroup.backpackElements.splice(j, 1);
                }
            }
            if (typeof designGroup.groupElements !== 'undefined') {
                for (let j = designGroup.groupElements.length - 1; j >= 0; j--) {
                    if (!groupMap.has(designGroup.groupElements[j])) {
                        designGroup.groupElements.splice(j, 1);
                    }
                }
            }
            rowDesignMap.set(designGroup.id, designGroup);
        }
    }
    if (typeof app.objectDesignGroups !== 'undefined') {
        for (let i = 0; i < app.objectDesignGroups.length; i++) {
            const designGroup = app.objectDesignGroups[i];
            if (typeof designGroup.id === 'undefined' || designGroup.id === '') designGroup.id = generateDesignId(0, 4, false);
            designGroup.id = checkDupId(designGroup.id, objectDesignMap);
            for (let j = designGroup.elements.length - 1; j >= 0; j--) {
                if (!choiceMap.has(designGroup.elements[j])) {
                    designGroup.elements.splice(j, 1);
                }
            }
            for (let j = designGroup.backpackElements.length - 1; j >= 0; j--) {
                if (!choiceMap.has(designGroup.backpackElements[j])) {
                    designGroup.backpackElements.splice(j, 1);
                }
            }
            if (typeof designGroup.groupElements !== 'undefined') {
                for (let j = designGroup.groupElements.length - 1; j >= 0; j--) {
                    if (!groupMap.has(designGroup.groupElements[j])) {
                        designGroup.groupElements.splice(j, 1);
                    }
                }
            }
            objectDesignMap.set(app.objectDesignGroups[i].id, app.objectDesignGroups[i]);
        }
    }
    for (let i = 0; i < app.groups.length; i++) {
        const iGroup = app.groups[i];
        if (typeof iGroup.designGroups !== 'undefined') {
            for (let j = iGroup.designGroups.length - 1; j >= 0; j--) {
                if (!rowDesignMap.has(iGroup.designGroups[j]) && !objectDesignMap.has(iGroup.designGroups[j])) {
                    iGroup.designGroups.splice(j, 1);
                }
            }
        }
    }
    if (typeof app.globalRequirements !== 'undefined') {
        for (let i = 0; i < app.globalRequirements.length; i++) {
            const globalReq = app.globalRequirements[i];
            globalReqMap.set(globalReq.id, globalReq);
        }
    }
    if (typeof app.categories !== 'undefined') {
        for (let i = 0; i < app.categories.length; i++) {
            const cat = app.categories[i];
            categoryMap.set(`${cat.type}_${cat.idx}`, cat);
        }
    }
    
    if (app.activated.length > 0) {
        loadActivated(app.activated.join(','));
    }
    if (typeof app.customCSS !== 'undefined') {
        applyCustomCSS(app.customCSS);
    }
    if (app.autoSaveIsOn) {
        if (cyoaAbortController) {
            cyoaAbortController.abort();
        }
        autoSave();
    }
    if (app.buildAutoSaveIsOn) {
        if (buildAbortController) {
            buildAbortController.abort();
        }
        buildAutoSave();
    }
    if (typeof app.isMute !== 'boolean') {
        app.curVolume = 100;
        app.isMute = false;
    }
    window.removeEventListener('keydown', setShortcut);
    if (app.enableShortcut) {
        window.addEventListener('keydown', setShortcut);
    }

}
function replaceFields(obj: any, keysToReplace: string[], imgMap: Map<string, string>) {
    for (let i = 0; i < keysToReplace.length; i++) {
        const key = keysToReplace[i];
        if (typeof obj[key] === 'string') {
            const img = imgMap.get(obj[key]);
            if (img) {
                obj[key] = img;
            }
        }
    }
}
function replaceImages(imgMap: Map<string, string>) {
    const styleKeysToReplace = [
        'backgroundImage', 'rowBackgroundImage', 'objectBackgroundImage', 'addonBackgroundImage',
        'rowBorderImage', 'objectBorderImage', 'addonBorderImage',
        'bgNineTopLeftImage', 'bgNineTopImage', 'bgNineTopRightImage', 'bgNineLeftImage', 'bgNineCenterImage', 'bgNineRightImage', 'bgNineBottomLeftImage', 'bgNineBottomImage', 'bgNineBottomRightImage',
        'rowBgNineTopLeftImage', 'rowBgNineTopImage', 'rowBgNineTopRightImage', 'rowBgNineLeftImage', 'rowBgNineCenterImage', 'rowBgNineRightImage', 'rowBgNineBottomLeftImage', 'rowBgNineBottomImage', 'rowBgNineBottomRightImage',
        'objectBgNineTopLeftImage', 'objectBgNineTopImage', 'objectBgNineTopRightImage', 'objectBgNineLeftImage', 'objectBgNineCenterImage', 'objectBgNineRightImage', 'objectBgNineBottomLeftImage', 'objectBgNineBottomImage', 'objectBgNineBottomRightImage',
        'addonBgNineTopLeftImage', 'addonBgNineTopImage', 'addonBgNineTopRightImage', 'addonBgNineLeftImage', 'addonBgNineCenterImage', 'addonBgNineRightImage', 'addonBgNineBottomLeftImage', 'addonBgNineBottomImage', 'addonBgNineBottomRightImage',
        'backpackBgNineTopLeftImage', 'backpackBgNineTopImage', 'backpackBgNineTopRightImage', 'backpackBgNineLeftImage', 'backpackBgNineCenterImage', 'backpackBgNineRightImage', 'backpackBgNineBottomLeftImage', 'backpackBgNineBottomImage', 'backpackBgNineBottomRightImage',
        'barBgNineTopLeftImage', 'barBgNineTopImage', 'barBgNineTopRightImage', 'barBgNineLeftImage', 'barBgNineCenterImage', 'barBgNineRightImage', 'barBgNineBottomLeftImage', 'barBgNineBottomImage', 'barBgNineBottomRightImage',
        'barItemBgNineTopLeftImage', 'barItemBgNineTopImage', 'barItemBgNineTopRightImage', 'barItemBgNineLeftImage', 'barItemBgNineCenterImage', 'barItemBgNineRightImage', 'barItemBgNineBottomLeftImage', 'barItemBgNineBottomImage', 'barItemBgNineBottomRightImage'
    ];
    const imageKeyToReplace = ['image'];
    const choiceKeysToReplace = ['image', 'bgImage'];
    replaceFields(app.styling, styleKeysToReplace, imgMap);
    for (let i = 0; i < app.rows.length; i++) {
        const row = app.rows[i];
        if (typeof row.styling !== 'undefined') {
            replaceFields(row.styling, styleKeysToReplace, imgMap);
        }
        replaceFields(row, imageKeyToReplace, imgMap);
        for (let j = 0; j < row.objects.length; j++) {
            const choice = row.objects[j];
            if (typeof choice.styling !== 'undefined') {
                replaceFields(choice.styling, styleKeysToReplace, imgMap);
            }
            replaceFields(choice, choiceKeysToReplace, imgMap);
            for (let k = 0; k < choice.addons.length; k++) {
                const addon = choice.addons[k];
                replaceFields(addon, imageKeyToReplace, imgMap);
            }
        }
    }
    
    for (let i = 0; i < app.backpack.length; i++) {
        const row = app.backpack[i];
        if (typeof row.styling !== 'undefined') {
            replaceFields(row.styling, styleKeysToReplace, imgMap)
        }
        replaceFields(row, imageKeyToReplace, imgMap);
        for (let j = 0; j < row.objects.length; j++) {
            const choice = row.objects[j];
            if (typeof choice.styling !== 'undefined') {
                replaceFields(choice.styling, styleKeysToReplace, imgMap);
            }
            replaceFields(choice, choiceKeysToReplace, imgMap);
            for (let k = 0; k < choice.addons.length; k++) {
                const addon = choice.addons[k];
                replaceFields(addon, imageKeyToReplace, imgMap);
            }
        }
    }
    for (let i = 0; i < app.pointTypes.length; i++) {
        replaceFields(app.pointTypes[i], ['image', 'negativeImage', 'barPointIconImage'], imgMap);
    }
    if (typeof app.rowDesignGroups !== 'undefined') {
        for (let i = 0; i < app.rowDesignGroups.length; i++) {
            const dGroup = app.rowDesignGroups[i];
            if (typeof dGroup.styling !== 'undefined') {
                replaceFields(dGroup.styling, styleKeysToReplace, imgMap);
            }
        }
    }
    if (typeof app.objectDesignGroups !== 'undefined') {
        for (let i = 0; i < app.objectDesignGroups.length; i++) {
            const dGroup = app.objectDesignGroups[i];
            if (typeof dGroup.styling !== 'undefined') {
                replaceFields(dGroup.styling, styleKeysToReplace, imgMap);
            }
        }
    }
}
async function waitForImagesToLoad(container: HTMLElement): Promise<void> {
    const imgs = container.querySelectorAll('img');
    const promises = Array.from(imgs).map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve;
        });
    });
    return Promise.all(promises).then(() => {});
}

function forceEagerImageLoading(container: HTMLElement) {
    const images = container.querySelectorAll('img');
    images.forEach(img => {
        if (img.loading === 'lazy') {
            img.loading = 'eager';
        }
    });
}

function copyComputedStyles(source: HTMLElement, target: HTMLElement) {
    const computed = window.getComputedStyle(source);
    for (const key of computed) {
        try {
            target.style.setProperty(key, computed.getPropertyValue(key), computed.getPropertyPriority(key));
        } catch (error) {
            console.error(error);
        }
    }
}

function deepCopyStyles(source: HTMLElement, target: HTMLElement) {
    copyComputedStyles(source, target);
    const sourceChildren = source.children;
    const targetChildren = target.children;
    for (let i = 0; i < sourceChildren.length; i++) {
        deepCopyStyles(sourceChildren[i] as HTMLElement, targetChildren[i] as HTMLElement);
    }
}

async function waitForBorderImagesToLoad(container: HTMLElement) {
    const elements = container.querySelectorAll<HTMLElement>('*');
    const borderImageUrls: string[] = [];
    elements.forEach(el => {
        const style = getComputedStyle(el);
        const urlMatch = style.borderImageSource.match(/url\(["']?(.*?)["']?\)/);
        if (urlMatch && urlMatch[1]) {
            borderImageUrls.push(urlMatch[1]);
        }
    });
    const loadPromises = borderImageUrls.map(src => {
        return new Promise(resolve => {
            const img = new Image();
            img.src = src;
            img.onload = resolve;
            img.onerror = resolve;
        });
    });
    await Promise.all(loadPromises);
}
function waitForRenderFrames(frames = 2): Promise<void> {
    return new Promise(resolve => {
        let count = 0;
        function next() {
            if (++count >= frames) return resolve();
                requestAnimationFrame(next);
        }
        requestAnimationFrame(next);
    });
}
export async function downloadAsImage(printDiv?: HTMLDivElement) {
    if (printDiv) {
        let tmpElements: HTMLSpanElement[] = [];
        try {
            snackbarVariables.labelText = 'Downloading image...';
            snackbarVariables.isOpen = true;
            forceEagerImageLoading(printDiv);
            await waitForImagesToLoad(printDiv);
            const maxArea = await canvasSize.maxArea({ usePromise: true });
            const maxHeight = maxArea.height;
            const divHeight = printDiv.offsetHeight;
            const divWidth = printDiv.offsetWidth;
            if (!viewerSettings.isSingleFile && divHeight > maxHeight) {
                let offset = 0;
                let part = 1;
                const maxPart = Math.ceil(divHeight / maxHeight);
                while (offset < divHeight) {
                    const currentHeight = Math.min(maxHeight, divHeight - offset);
                    const wrapper = document.createElement('div');
                    snackbarVariables.labelText = `Splitting large image...(${part} / ${maxPart})`;
                    snackbarVariables.isOpen = true;
                    if (app.styling.useBackpackDesign) {
                        if (app.styling.backpackBgImage) {
                            wrapper.style.backgroundImage = app.styling.backpackBgImage;
                        }
                        if (app.styling.backpackBgColor) {
                            wrapper.style.backgroundColor = hexToRgba(app.styling.backpackBgColor);
                        }
                        if (app.styling.isBackpackBgRepeat) {
                            wrapper.style.backgroundRepeat = 'repeat';
                        } else if (app.styling.isBackpackBgFitIn) {
                            wrapper.style.backgroundSize = '100% 100%';
                        } else {
                            wrapper.style.backgroundSize = 'cover';
                        }
                    } else {
                        if (app.styling.backgroundImage) {
                            wrapper.style.backgroundImage = app.styling.backgroundImage;
                        }
                        if (app.styling.backgroundColor) {
                            wrapper.style.backgroundColor = hexToRgba(app.styling.backgroundColor);
                        }
                        if (app.styling.isBackgroundRepeat) {
                            wrapper.style.backgroundRepeat = 'repeat';
                        } else if (app.styling.isBackgroundFitIn) {
                            wrapper.style.backgroundSize = '100% 100%';
                        } else {
                            wrapper.style.backgroundSize = 'cover';
                        }
                    }
                    if (printDiv.parentElement && printDiv.parentElement.classList.contains('mdc-dialog__content')) {
                        wrapper.classList.add('backpack-wrapper');
                    }
                    wrapper.style.width = `${divWidth}px`;
                    wrapper.style.height = `${currentHeight}px`;
                    wrapper.style.overflow = 'hidden';
                    wrapper.style.position = 'absolute';
                    wrapper.style.display = 'block';
                    wrapper.style.top = '0';
                    wrapper.style.left = '0';
                    wrapper.style.zIndex = '-9999';
                    wrapper.style.pointerEvents = 'none';
                    const clone = printDiv.cloneNode(true) as HTMLElement;
                    forceEagerImageLoading(clone);
                    
                    clone.style.position = 'relative';
                    clone.style.top = `-${offset}px`;
                    wrapper.appendChild(clone);
                    document.body.appendChild(wrapper);
                    await waitForImagesToLoad(wrapper);
                    await waitForBorderImagesToLoad(wrapper);
                    await waitForRenderFrames(5);
                    try {
                        const blob = await toBlob(wrapper, { filter: (node) => {return !node.classList?.contains('mdc-top-app-bar') && !node.classList?.contains('hidden') && node.nodeType !== Node.COMMENT_NODE} });
                        if (!blob) {
                            throw new Error('blob creation failed');
                        }
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Build_${getTimestamp()}_part${part++}.png`;
                        a.target = '_blank';
                        a.click();
                        setTimeout(() => {
                            URL.revokeObjectURL(url);
                        }, 1000);
                    } catch (error) {
                        snackbarVariables.labelText = 'Download failed: Restricted content detected.';
                        snackbarVariables.isOpen = true;
                        console.error(error);
                    } finally {
                        document.body.removeChild(wrapper);
                    }
                    offset += maxHeight;
                }
                snackbarVariables.labelText = 'Image downloads complete.';
                snackbarVariables.isOpen = true;
            } else {
                const blob = await toBlob(printDiv, { filter: (node) => {return !node.classList?.contains('mdc-top-app-bar') && !node.classList?.contains('hidden') && node.nodeType !== Node.COMMENT_NODE} });
                if (!blob) {
                    throw new Error('blob creation failed');
                }
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `Build_${getTimestamp()}.png`;
                a.target = '_blank';
                a.click();
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
                snackbarVariables.labelText = 'Image download complete.';
                snackbarVariables.isOpen = true;
            }
        } catch (error) {
            snackbarVariables.labelText = 'Download failed: Restricted content detected.';
            snackbarVariables.isOpen = true;
            console.error(error);
        } finally {
            for (let i = 0; i < tmpElements.length; i++) {
                const span = tmpElements[i];
                span.style.removeProperty('height');
                if (span.getAttribute('style')?.trim() === '') {
                    span.removeAttribute('style');
                }
            }
        }
    } else {
        snackbarVariables.labelText = 'Download failed: Cannot find window.';
        snackbarVariables.isOpen = true;
    }
}
export function isMediaSupport() {
    if (!window.matchMedia) return false;
    try {
        const mq = window.matchMedia('(prefers-color-scheme: dark)').media;
        return mq !== 'not all';
    } catch (e) {
        return false;
    }
}
export function applyThemeVariables(theme: string) {
    const root = document.documentElement.style;
    if (theme === 'dark') {
        root.setProperty('--mdc-theme-surface', '#212125');
        root.setProperty('--mdc-theme-primary', 'rgb(82, 82, 120)');
        root.setProperty('--mdc-theme-on-primary', '#fff');
        root.setProperty('--mdc-theme-secondary', 'rgb(20, 116, 210)');
        root.setProperty('--mdc-theme-on-surface', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--mdc-theme-text-primary-on-background', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--mdc-theme-text-secondary-on-background', 'rgba(255, 255, 255, 0.6)');
        root.setProperty('--mdc-theme-text-hint-on-background', 'rgba(255, 255, 255, 0.38)');
        root.setProperty('--mdc-theme-text-disabled-on-background', 'rgba(255, 255, 255, 0.38)');
        root.setProperty('--var-field-bg', '#333');
        root.setProperty('--var-field-border', 'rgba(255,255,255,0.3)');
        root.setProperty('--var-field-text', 'rgba(255,255,255,0.87)');
        root.setProperty('--var-field-label', 'rgba(255,255,255,0.6)');
        root.setProperty('--var-field-expr-bg', '#2a2a3d');
        root.setProperty('--app-bg', '#1a1a1e');
        root.setProperty('--app-text', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--app-text-secondary', 'rgba(255, 255, 255, 0.6)');
        root.setProperty('--app-border', 'rgba(255, 255, 255, 0.12)');
        root.setProperty('--app-card-bg', '#2a2a2e');
        root.setProperty('--app-input-bg', '#333');
        root.setProperty('--app-toolbar-bg', '#333');
        root.setProperty('--app-input-hover-bg', 'rgb(57, 57, 61)');
        root.setProperty('--app-input-focus-bg', 'rgb(86, 86, 89)');
        root.setProperty('--app-option-active-bg', 'rgb(57, 57, 61)');
        root.setProperty('--app-option-active-text', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--app-native-option-bg', '#2a2a2e');
        root.setProperty('--app-native-option-text', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--app-native-option-scheme', 'dark');
        root.setProperty('--cp-input-color', '#3a3a3a');
        root.setProperty('--cp-text-color', 'rgba(255, 255, 255, 0.87)');
        root.setProperty('--cp-border-color', 'rgba(255, 255, 255, 0.5)');
        root.setProperty('--cp-button-hover-color', '#555');
        root.setProperty('--cp-bg-color', '#2a2a2e');
    } else {
        ['--mdc-theme-surface', '--mdc-theme-primary', '--mdc-theme-on-primary',
         '--mdc-theme-secondary', '--mdc-theme-on-surface',
         '--mdc-theme-text-primary-on-background', '--mdc-theme-text-secondary-on-background',
         '--mdc-theme-text-hint-on-background', '--mdc-theme-text-disabled-on-background'
        ].forEach(v => root.removeProperty(v));
        root.setProperty('--var-field-bg', '#f5f5f5');
        root.setProperty('--var-field-border', 'rgba(0,0,0,0.42)');
        root.setProperty('--var-field-text', 'inherit');
        root.setProperty('--var-field-label', 'rgba(0,0,0,0.6)');
        root.setProperty('--var-field-expr-bg', '#f0e8f5');
        root.setProperty('--app-bg', '#fff');
        root.setProperty('--app-text', 'rgba(0, 0, 0, 0.87)');
        root.setProperty('--app-text-secondary', 'rgba(0, 0, 0, 0.6)');
        root.setProperty('--app-border', 'rgba(0, 0, 0, 0.12)');
        root.setProperty('--app-card-bg', '#fff');
        root.setProperty('--app-input-bg', '#f5f5f5');
        root.setProperty('--app-toolbar-bg', '#f5f5f5');
        root.setProperty('--app-input-hover-bg', 'rgb(236, 236, 236)');
        root.setProperty('--app-input-focus-bg', 'rgb(219, 219, 219)');
        root.setProperty('--app-option-active-bg', 'rgb(236, 236, 236)');
        root.setProperty('--app-option-active-text', 'rgba(0, 0, 0, 0.87)');
        root.setProperty('--app-native-option-bg', '#fff');
        root.setProperty('--app-native-option-text', 'rgba(0, 0, 0, 0.87)');
        root.setProperty('--app-native-option-scheme', 'light');
        root.removeProperty('--cp-input-color');
        root.removeProperty('--cp-text-color');
        root.removeProperty('--cp-border-color');
        root.removeProperty('--cp-button-hover-color');
        root.setProperty('--cp-bg-color', '#fff');
    }
}
export function toggleTheme() {
    const t = localStorage.getItem('theme') as string;
    currentTheme.value = t === 'dark' ? 'light' : 'dark';
    let themeDarkLink: HTMLLinkElement | null = document.head.querySelector('#theme-dark');
    let themeLightLink: HTMLLinkElement | null = document.head.querySelector('#theme-light');
    let isSupport = isMediaSupport();
    if (currentTheme.value === 'dark') {
        if (isSupport) {
            if (themeDarkLink) {
                themeDarkLink.media = 'screen and (prefers-color-scheme: light)';
            }
            if (themeLightLink) {
                themeLightLink.media = 'screen and (prefers-color-scheme: dark)';
            }
        } else {
            if (themeDarkLink) {
                themeDarkLink.media = 'all';
            }
            if (themeLightLink) {
                themeLightLink.media = 'not all';
            }
        }
    } else {
        if (isSupport) {
            if (themeDarkLink) {
                themeDarkLink.media = 'screen and (prefers-color-scheme: dark)';
            }
            if (themeLightLink) {
                themeLightLink.media = 'screen and (prefers-color-scheme: light)';
            }
        } else {
            if (themeDarkLink) {
                themeDarkLink.media = 'not all';
            }
            if (themeLightLink) {
                themeLightLink.media = 'all';
            }
        }
    }
    applyThemeVariables(currentTheme.value);
    // Apply editor theme overrides for the new theme
    try {
        const overrideKey = currentTheme.value === 'dark' ? 'editor-theme-overrides-dark' : 'editor-theme-overrides-light';
        const raw = localStorage.getItem(overrideKey);
        if (raw) {
            const overrides = JSON.parse(raw);
            for (const [key, value] of Object.entries(overrides)) {
                document.documentElement.style.setProperty(key, value as string);
            }
        }
    } catch { /* ignore */ }
    localStorage.setItem('theme', currentTheme.value);
}
export function setShortcut(e: KeyboardEvent) {
    if (e.altKey) {
        switch (e.key) {
            case '1':
                currentComponent.value = 'appCyoaCreator';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
            case '2':
                currentComponent.value = 'appCyoaViewer';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
            case '3':
                currentComponent.value = 'appInformation';
                document.body.classList.remove('mdc-dialog-scroll-lock');
                break;
        }
    }
}
export function applyTemplate(target: Row | Choice | Addon, id: string, template: number) {
    if (typeof target.templateStack === 'undefined') {
        target.templateStack = [];
        target.defaultTemplate = typeof target.template !== 'undefined' ? target.template : 1;
    }
    target.templateStack.push({ id: id, data: template });
    target.template = template;
}
export function revertTemplate(target: Row | Choice | Addon, id: string) {
    if (typeof target.templateStack !== 'undefined') {
        const idx = target.templateStack.findIndex(item => item.id === id);
        if (idx !== -1) target.templateStack.splice(idx, 1);
        const leng = target.templateStack.length;
        if (leng > 0) {
            target.template = target.templateStack[leng - 1].data;
        } else {
            target.template = typeof target.defaultTemplate !== 'undefined' ? target.defaultTemplate : 1;
            delete target.templateStack;
        }
    }
}
export function applyWidth(target: Row | Choice | SelectableAddon, id: string, width: string) {
    if (typeof target.widthStack === 'undefined') {
        target.widthStack = [];
        target.defaultWidth = typeof target.objectWidth !== 'undefined' ? target.objectWidth : 'col-md-3';
    }
    target.widthStack.push({ id: id, data: width });
    target.objectWidth = width;
}
export function revertWidth(target: Row | Choice | SelectableAddon, id: string) {
    if (typeof target.widthStack !== 'undefined') {
        const idx = target.widthStack.findIndex(item => item.id === id);
        if (idx !== -1) target.widthStack.splice(idx, 1);
        const leng = target.widthStack.length;
        if (leng > 0) {
            target.objectWidth = target.widthStack[leng - 1].data;
        } else {
            target.objectWidth = typeof target.defaultWidth !== 'undefined' ? target.defaultWidth : 'col-md-3';
            delete target.widthStack;
        }
    }
}
export function getDate(time: string) {
    const userLocale = navigator.language;
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const updated = new Date(time);
    const formatDate = new Intl.DateTimeFormat(userLocale, {
        timeZone: userTimeZone,
        dateStyle: 'medium'
    }).format(updated);
    return formatDate;
}
export function scrollToLastRow(virtualizer: SvelteVirtualizer<HTMLDivElement, Element>
, virtualListEl: HTMLDivElement, lastIndex: number) {
    let retryCount = 0;
    virtualListEl.scrollTo({ top: virtualListEl.scrollHeight, behavior: 'smooth' });
    function tryScroll() {
        const virtualItem = virtualizer.getVirtualItems().find(item => item.index === lastIndex);
        if (virtualItem) {
            virtualizer.scrollToIndex(lastIndex, { align: 'end', behavior: 'smooth' });
        } else {
            if (retryCount < 10) {
                retryCount++;
                requestAnimationFrame(tryScroll);
            }
        }
    }
    tryScroll();
}
export function applyCustomCSS(text: string) {
    let style = document.getElementById('customCSS');
    if (style) {
        if (text === '') {
            style.remove();
            delete app.customCSS;
        } else {
            style.textContent = text;
            app.customCSS = text;
        }
    } else {
       style = document.createElement('style');
       style.id = 'customCSS';
       style.textContent = text;
       app.customCSS = text;
       document.head.appendChild(style);
    }
}
const isSupport8DigitHex = CSS.supports('color', '#00000080');
export function hexToRgba(hex?: string) {
    if (typeof hex === 'undefined') return '';
    if (isSupport8DigitHex || !/^#([\da-f]{8})$/i.test(hex)) return hex;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const a = parseInt(hex.slice(7, 9), 16) / 255;
    return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
}
export function rgbToHex(rgb?: string): string | null {
    if (typeof rgb === 'undefined') return null;
    if (/^#([0-9a-f]{3}){1,2}$/i.test(rgb)) {
        return rgb.toLowerCase();
    }
    const result = rgb.match(/\d+/g);
    if (!result || result.length < 3) return null;
    const [r, g, b] = result.map(Number);
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}
export function toggleAltMenu() {
    const altMenu = useAltMenu.value ? 'true' : 'false';
    localStorage.setItem('altMenu', altMenu);
}
export function removeAnchor() {
    if (menuVariables.anchor) {
        menuVariables.isOpen = false;
        menuVariables.copy = () => {};
        menuVariables.paste = () => {};
        menuVariables.clear = () => {};
        menuVariables.export = () => {};
        menuVariables.anchor = null;
    }
}
export function pasteObject(row: Row, num: number) {
    if (typeof app.tmpChoice === 'undefined' || app.tmpChoice.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        const id = generateObjectId(0, app.objectIdLength);
        const clone: Choice = JSON.parse(JSON.stringify(app.tmpChoice[0]));
        const index = num === -1 ? row.objects.length : num + 1;
        
        clone.id = id;
        clone.index = index;
        clone.isActive = false;
        delete clone.forcedActivated;
        for (let i = 0; i < clone.scores.length; i++) {
            const score = clone.scores[i];
            score.idx = generateScoreId(0, 5);
            scoreSet.add(score.idx);
            if (clone.isSelectableMultiple) {
                delete score.isActiveMul;
                delete score.isActiveMulMinus;
            } else {
                delete score.isActive;
            }
            delete score.setValue;
            deleteDiscount(score);
        }
        for (let i = 0; i < clone.addons.length; i++) {
            const addon = clone.addons[i];
            addon.parentId = clone.id;
            if (addon.isSelectable) {
                addon.isActive = false;
                delete addon.forcedActivated;
                delete addon.appliedDisChoices;
                addon.id = generateObjectId(0, 4, true);
                if (addon.scores) {
                    for (let j = 0; j < addon.scores.length; j++) {
                        const score = addon.scores[j];
                        score.idx = generateScoreId(0, 5);
                        scoreSet.add(score.idx);
                        if (addon.isSelectableMultiple) {
                            delete score.isActiveMul;
                            delete score.isActiveMulMinus;
                        } else {
                            delete score.isActive;
                        }
                        delete score.setValue;
                        deleteDiscount(score);
                    }
                }
            }
        }
        if (clone.backpackBtnRequirement) {
            if (typeof app.hideBackpackBtn !== 'undefined') {
                app.hideBackpackBtn += 1;
            } else {
                delete clone.backpackBtnRequirement;
            }
        }
        if (num === -1) {
            row.objects.push(clone);
        } else {
            row.objects.splice(num, 0, clone);
        }
        choiceMap.set(id, {choice: row.objects[index], row: row});
        if (clone.addons) {
            for (let i = 0; i < clone.addons.length; i++) {
                const addon = clone.addons[i];
                if (addon.isSelectable) {
                    choiceMap.set(addon.id, {choice: row.objects[index].addons[i] as SelectableAddon, row: row});
                }
            }
        }
        if (clone.groups) {
            for (let i = 0; i < clone.groups.length; i++) {
                let group = groupMap.get(clone.groups[i]);
                if (typeof group !== 'undefined') {
                    let elementIndex = group.elements.indexOf(id);
                    if (elementIndex === -1) group.elements.push(id);
                }
            }
        }
        if (clone.objectDesignGroups) {
            for (let i = 0; i < clone.objectDesignGroups.length; i++) {
                let dGroup = objectDesignMap.get(clone.objectDesignGroups[i]);
                if (typeof dGroup !== 'undefined') {
                    let elementIndex = dGroup.elements.indexOf(id);
                    if (elementIndex === -1) dGroup.elements.push(id);
                }
            }
        }
        if (num !== -1) {
            for (let i = num; i < row.objects.length; i++) {
                row.objects[i].index = i;
            }
        }
    }
}
export function clearClipboard(type: number) {
    switch (type) {
        case 0:
            app.tmpRow = [];
            snackbarVariables.labelText = 'Row clipboard cleared.';
            break;
        case 1:
            app.tmpChoice = [];
            snackbarVariables.labelText = 'Choice clipboard cleared.';
            break;
        case 2:
            app.tmpRequired = [];
            snackbarVariables.labelText = 'Requirement clipboard cleared.';
            break;
        case 3:
            app.tmpScore = [];
            snackbarVariables.labelText = 'Score clipboard cleared.';
            break;
        case 4:
            app.tmpAddon = [];
            snackbarVariables.labelText = 'Addon clipboard cleared.';
            break;
        case 5:
            app.tmpGroup = [];
            snackbarVariables.labelText = 'Group clipboard cleared.';
            break;
    }
    snackbarVariables.isOpen = true;
}
export function closestByClassPrefix(el: HTMLElement, prefix: string, endpoint: string) {
    let current: HTMLElement | null = el;
    let isEnd = false;
    while (current) {
        for (const cls of current.classList) {
            if (cls.startsWith(prefix)) return true;
            if (cls.startsWith(endpoint)) isEnd = true;
        }
        if (isEnd) return false;
        current = current.parentElement;
    }
    return false;
}

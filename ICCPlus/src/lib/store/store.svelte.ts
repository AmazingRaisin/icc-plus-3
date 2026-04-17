import { get, readable, writable } from 'svelte/store';
import type { App, RowDesignGroup, ObjectDesignGroup, Group, Row, Choice, PointType, GlobalRequirement, Word, Variable, Requireds, Score, ActivatedMap, ChoiceMap, BgmPlayer, SaveSlot, Discount, TempScore, DlgVariables, SnackBarVariables, Addon, ViewerSetting, MenuVariables, ExprNode, Category, MusicPlayer, ChoiceOptions, WordDialog, ImgDialog, JumpchainDialog, SelectableAddon, MDObject, RequirementScript, VariableModification, BatchVariableModification, BatchVariableModificationGroup } from './types';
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
export function generateJumpchainCyoaId(length = 20): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < length; i++) {
        id += chars[Math.floor(Math.random() * chars.length)];
    }
    return id;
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
    selFilterTopHeightAdd: 0,
    selFilterBottomHeightAdd: 0,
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
    reqFilterTopHeightAdd: 0,
    reqFilterBottomHeightAdd: 0,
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
    unselFilterTopHeightAdd: 0,
    unselFilterBottomHeightAdd: 0,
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
    customRowButtonText: false,
    rowButtonText: 'Times New Roman',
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
    scoreTextAlign: 'center',
    rowButtonTextAlign: 'center',
    rowTitleAdvancedStylingIsOn: false,
    rowTitleGradientIsOn: false,
    rowTitleGradientType: 'linear-gradient',
    rowTitleGradient: '',
    rowTitleOutlineIsOn: false,
    rowTitleOutlineColor: '#000000',
    rowTitleOutlineWidth: 1,
    rowTitleShadowIsOn: false,
    rowTitleShadowColor: '#000000',
    rowTitleShadowX: 0,
    rowTitleShadowY: 0,
    rowTitleShadowBlur: 0,
    rowTitleShadowUseCssIsOn: false,
    rowTitleShadowCss: '',
    rowTextAdvancedStylingIsOn: false,
    rowTextGradientIsOn: false,
    rowTextGradientType: 'linear-gradient',
    rowTextGradient: '',
    rowTextOutlineIsOn: false,
    rowTextOutlineColor: '#000000',
    rowTextOutlineWidth: 1,
    rowTextShadowIsOn: false,
    rowTextShadowColor: '#000000',
    rowTextShadowX: 0,
    rowTextShadowY: 0,
    rowTextShadowBlur: 0,
    rowTextShadowUseCssIsOn: false,
    rowTextShadowCss: '',
    objectTitleAdvancedStylingIsOn: false,
    objectTitleGradientIsOn: false,
    objectTitleGradientType: 'linear-gradient',
    objectTitleGradient: '',
    objectTitleOutlineIsOn: false,
    objectTitleOutlineColor: '#000000',
    objectTitleOutlineWidth: 1,
    objectTitleShadowIsOn: false,
    objectTitleShadowColor: '#000000',
    objectTitleShadowX: 0,
    objectTitleShadowY: 0,
    objectTitleShadowBlur: 0,
    objectTitleShadowUseCssIsOn: false,
    objectTitleShadowCss: '',
    objectTextAdvancedStylingIsOn: false,
    objectTextGradientIsOn: false,
    objectTextGradientType: 'linear-gradient',
    objectTextGradient: '',
    objectTextOutlineIsOn: false,
    objectTextOutlineColor: '#000000',
    objectTextOutlineWidth: 1,
    objectTextShadowIsOn: false,
    objectTextShadowColor: '#000000',
    objectTextShadowX: 0,
    objectTextShadowY: 0,
    objectTextShadowBlur: 0,
    objectTextShadowUseCssIsOn: false,
    objectTextShadowCss: '',
    addonTitleAdvancedStylingIsOn: false,
    addonTitleGradientIsOn: false,
    addonTitleGradientType: 'linear-gradient',
    addonTitleGradient: '',
    addonTitleOutlineIsOn: false,
    addonTitleOutlineColor: '#000000',
    addonTitleOutlineWidth: 1,
    addonTitleShadowIsOn: false,
    addonTitleShadowColor: '#000000',
    addonTitleShadowX: 0,
    addonTitleShadowY: 0,
    addonTitleShadowBlur: 0,
    addonTitleShadowUseCssIsOn: false,
    addonTitleShadowCss: '',
    addonTextAdvancedStylingIsOn: false,
    addonTextGradientIsOn: false,
    addonTextGradientType: 'linear-gradient',
    addonTextGradient: '',
    addonTextOutlineIsOn: false,
    addonTextOutlineColor: '#000000',
    addonTextOutlineWidth: 1,
    addonTextShadowIsOn: false,
    addonTextShadowColor: '#000000',
    addonTextShadowX: 0,
    addonTextShadowY: 0,
    addonTextShadowBlur: 0,
    addonTextShadowUseCssIsOn: false,
    addonTextShadowCss: '',
    scoreTextAdvancedStylingIsOn: false,
    scoreTextGradientIsOn: false,
    scoreTextGradientType: 'linear-gradient',
    scoreTextGradient: '',
    scoreTextOutlineIsOn: false,
    scoreTextOutlineColor: '#000000',
    scoreTextOutlineWidth: 1,
    scoreTextShadowIsOn: false,
    scoreTextShadowColor: '#000000',
    scoreTextShadowX: 0,
    scoreTextShadowY: 0,
    scoreTextShadowBlur: 0,
    scoreTextShadowUseCssIsOn: false,
    scoreTextShadowCss: '',
    rowButtonTextSize: 100,
    rowButtonTextColorIsOn: false,
    rowButtonTextColor: '#FFFFFF',
    rowButtonTextAdvancedStylingIsOn: false,
    rowButtonTextGradientIsOn: false,
    rowButtonTextGradientType: 'linear-gradient',
    rowButtonTextGradient: '',
    rowButtonTextOutlineIsOn: false,
    rowButtonTextOutlineColor: '#000000',
    rowButtonTextOutlineWidth: 1,
    rowButtonTextShadowIsOn: false,
    rowButtonTextShadowColor: '#000000',
    rowButtonTextShadowX: 0,
    rowButtonTextShadowY: 0,
    rowButtonTextShadowBlur: 0,
    rowButtonTextShadowUseCssIsOn: false,
    rowButtonTextShadowCss: '',
    rowTitleDynamicSizeIsOn: false,
    rowTextDynamicSizeIsOn: false,
    objectTitleDynamicSizeIsOn: false,
    objectTextDynamicSizeIsOn: false,
    addonTitleDynamicSizeIsOn: false,
    addonTextDynamicSizeIsOn: false,
    scoreTextDynamicSizeIsOn: false,
    rowButtonTextDynamicSizeIsOn: false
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
    objectImgBypassFiltersIsOn: false,
    objectImgObjectFillHeight: 0,
    objectImageBoxWidth: 50,
    objectImgVignetteIsOn: false,
    objectImgVignetteType: 'colored',
    objectImgVignetteAxis: 'both',
    objectImgVignetteShape: 'circle',
    objectImgVignetteReverseIsOn: false,
    objectImgVignetteStrength: 50,
    objectImgVignetteStart: 60,
    objectImgVignetteEnd: 100,
    objectImgVignetteColor: '#000000',
    objectImgVignetteOpacity: 65,
    objectImgVignetteScaleWithViewport: false,
    objectImgVignetteDynamicSize: false,
    objectImgVignetteAffectText: true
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
    rowImgBypassFiltersIsOn: false,
    rowImgObjectFillHeight: 0,
    rowImgVignetteIsOn: false,
    rowImgVignetteType: 'colored',
    rowImgVignetteAxis: 'both',
    rowImgVignetteShape: 'circle',
    rowImgVignetteReverseIsOn: false,
    rowImgVignetteStrength: 50,
    rowImgVignetteStart: 60,
    rowImgVignetteEnd: 100,
    rowImgVignetteColor: '#000000',
    rowImgVignetteOpacity: 65,
    rowImgVignetteScaleWithViewport: false,
    rowImgVignetteDynamicSize: false,
    rowImgVignetteAffectText: true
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
    addonImgBypassFiltersIsOn: false,
    addonImgObjectFillHeight: 0,
    addonImageBoxWidth: 50,
    addonImgVignetteIsOn: false,
    addonImgVignetteType: 'colored',
    addonImgVignetteAxis: 'both',
    addonImgVignetteShape: 'circle',
    addonImgVignetteReverseIsOn: false,
    addonImgVignetteStrength: 50,
    addonImgVignetteStart: 60,
    addonImgVignetteEnd: 100,
    addonImgVignetteColor: '#000000',
    addonImgVignetteOpacity: 65,
    addonImgVignetteScaleWithViewport: false,
    addonImgVignetteDynamicSize: false,
    addonImgVignetteAffectText: true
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
    isMobileBackgroundAutoExpand: false,
    mobileBackgroundImage: '',
    isMobileBackgroundOverrideRepeat: false,
    isMobileBackgroundOverrideFitIn: false,
    isMobileBackgroundOverrideAutoExpand: false,
    mobileBgTileSize: 0,
    mobileBgTileShiftX: 0,
    mobileBgTileShiftY: 0,
    mobileBgTileScale: false,
    backgroundImage: '',
    bgVignetteIsOn: false,
    bgVignetteType: 'colored',
    bgVignetteAxis: 'both',
    bgVignetteShape: 'circle',
    bgVignetteReverseIsOn: false,
    bgVignetteStrength: 50,
    bgVignetteStart: 60,
    bgVignetteEnd: 100,
    bgVignetteColor: '#000000',
    bgVignetteOpacity: 65,
    bgVignetteScaleWithViewport: false,
    bgVignetteDynamicSize: false,
    bgVignetteAffectText: true,
    isRowBackgroundRepeat: false,
    isRowBackgroundFitIn: false,
    rowBackgroundImage: '',
    rowBgVignetteIsOn: false,
    rowBgVignetteType: 'colored',
    rowBgVignetteAxis: 'both',
    rowBgVignetteShape: 'circle',
    rowBgVignetteReverseIsOn: false,
    rowBgVignetteStrength: 50,
    rowBgVignetteStart: 60,
    rowBgVignetteEnd: 100,
    rowBgVignetteColor: '#000000',
    rowBgVignetteOpacity: 65,
    rowBgVignetteScaleWithViewport: false,
    rowBgVignetteDynamicSize: false,
    rowBgVignetteAffectText: true,
    isObjectBackgroundRepeat: false,
    isObjectBackgroundFitIn: false,
    objectBackgroundImage: '',
    objectBgVignetteIsOn: false,
    objectBgVignetteType: 'colored',
    objectBgVignetteAxis: 'both',
    objectBgVignetteShape: 'circle',
    objectBgVignetteReverseIsOn: false,
    objectBgVignetteStrength: 50,
    objectBgVignetteStart: 60,
    objectBgVignetteEnd: 100,
    objectBgVignetteColor: '#000000',
    objectBgVignetteOpacity: 65,
    objectBgVignetteScaleWithViewport: false,
    objectBgVignetteDynamicSize: false,
    objectBgVignetteAffectText: true,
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
export const foregroundStyling = JSON.parse(JSON.stringify(backgroundStyling));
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
    objectDropShadowUseCssIsOn: false,
    objectDropShadowCss: '',
    objectBorderRadiusTopLeft: 0,
    objectBorderRadiusTopRight: 0,
    objectBorderRadiusBottomRight: 0,
    objectBorderRadiusBottomLeft: 0,
    objectBorderRadiusIsPixels: true,
    objectOverflowIsOn: true,
    objectDropShadowColor: 'grey',
    objectGradientIsOn: false,
    objectGradientType: 'linear-gradient',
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
    titlePaddingIsOn: false,
    choiceAddonPagesIsOn: false,
    choiceAddonPagesPrevText: 'Prev.',
    choiceAddonPagesNextText: 'Next.',
    choiceAddonPagesPrevUseImage: false,
    choiceAddonPagesPrevImage: '',
    choiceAddonPagesNextUseImage: false,
    choiceAddonPagesNextImage: '',
    choiceAddonPagesMinHeight: 44,
    choiceAddonPagesGap: 8,
    choiceAddonPagesPaddingX: 8,
    choiceAddonPagesPaddingY: 8,
    choiceAddonPagesIconSize: 24,
    choiceAddonPagesBgColorIsOn: false,
    choiceAddonPagesBgColor: '#00000000',
    choiceAddonPagesBackgroundImageIsOn: false,
    choiceAddonPagesBackgroundImage: '',
    choiceAddonPagesVignetteIsOn: false,
    choiceAddonPagesVignetteColor: '#00000088',
    choiceAddonPagesVignetteStrength: 24,
    choiceAddonPagesApplyFilterBgOnOverride: false,
    choiceAddonPagesBorderIsOn: false,
    choiceAddonPagesBorderStyle: 'solid',
    choiceAddonPagesBorderWidth: 1,
    choiceAddonPagesBorderRadius: 0,
    choiceAddonPagesBorderColor: '#000000FF',
    choiceAddonPagesInnerBorderIsOn: false,
    choiceAddonPagesTopAndInnerBorderOnlyIsOn: false,
    choiceAddonPagesPrevContentJustify: 'center',
    choiceAddonPagesPrevContentAlign: 'center',
    choiceAddonPagesNextContentJustify: 'center',
    choiceAddonPagesNextContentAlign: 'center',
    choiceAddonPagesNumberContentJustify: 'center',
    choiceAddonPagesNumberContentAlign: 'center',
    choiceAddonPagesPrevUnavailableText: '',
    choiceAddonPagesNextUnavailableText: '',
    choiceAddonPagesPrevUnavailableUseImage: false,
    choiceAddonPagesPrevUnavailableImage: '',
    choiceAddonPagesNextUnavailableUseImage: false,
    choiceAddonPagesNextUnavailableImage: '',
    customChoicePagePrevText: false,
    choicePagePrevText: 'Times New Roman',
    choicePagePrevTextSize: 100,
    choicePagePrevTextDynamicSizeIsOn: false,
    choicePagePrevTextAlign: 'center',
    choicePagePrevTextColor: '#FFFFFFFF',
    choicePagePrevUnavailableTextColor: '#FFFFFFFF',
    choicePagePrevTextAdvancedStylingIsOn: false,
    choicePagePrevTextOutlineIsOn: false,
    choicePagePrevTextOutlineColor: '#000000FF',
    choicePagePrevTextOutlineWidth: 1,
    choicePagePrevTextShadowIsOn: false,
    choicePagePrevTextShadowColor: '#00000080',
    choicePagePrevTextShadowX: 0,
    choicePagePrevTextShadowY: 0,
    choicePagePrevTextShadowBlur: 0,
    choicePagePrevTextShadowUseCssIsOn: false,
    choicePagePrevTextShadowCss: '',
    customChoicePageNextText: false,
    choicePageNextText: 'Times New Roman',
    choicePageNextTextSize: 100,
    choicePageNextTextDynamicSizeIsOn: false,
    choicePageNextTextAlign: 'center',
    choicePageNextTextColor: '#FFFFFFFF',
    choicePageNextUnavailableTextColor: '#FFFFFFFF',
    choicePageNextTextAdvancedStylingIsOn: false,
    choicePageNextTextOutlineIsOn: false,
    choicePageNextTextOutlineColor: '#000000FF',
    choicePageNextTextOutlineWidth: 1,
    choicePageNextTextShadowIsOn: false,
    choicePageNextTextShadowColor: '#00000080',
    choicePageNextTextShadowX: 0,
    choicePageNextTextShadowY: 0,
    choicePageNextTextShadowBlur: 0,
    choicePageNextTextShadowUseCssIsOn: false,
    choicePageNextTextShadowCss: '',
    customChoicePageNumberText: false,
    choicePageNumberText: 'Times New Roman',
    choicePageNumberTextSize: 100,
    choicePageNumberTextDynamicSizeIsOn: false,
    choicePageNumberTextAlign: 'center',
    choicePageNumberTextColor: '#FFFFFFFF',
    choicePageNumberTextAdvancedStylingIsOn: false,
    choicePageNumberTextOutlineIsOn: false,
    choicePageNumberTextOutlineColor: '#000000FF',
    choicePageNumberTextOutlineWidth: 1,
    choicePageNumberTextShadowIsOn: false,
    choicePageNumberTextShadowColor: '#00000080',
    choicePageNumberTextShadowX: 0,
    choicePageNumberTextShadowY: 0,
    choicePageNumberTextShadowBlur: 0,
    choicePageNumberTextShadowUseCssIsOn: false,
    choicePageNumberTextShadowCss: ''
}
export const rowStyling = {
    rowDesignIsAdvanced: false,
    rowMargin: 10,
    rowBodyMarginSides: 1,
    rowBodyMarginTop: 25,
    rowBodyMarginBottom: 25,
    rowContentMarginTopPx: 0,
    rowContentMarginBottomPx: 0,
    rowTextPaddingY: 5,
    rowTextPaddingX: 10,
    rowContainerBorderIsOn: false,
    rowContainerBorderStyle: 'solid',
    rowContainerBorderWidth: 1,
    rowContainerBorderColor: '#000000',
    rowContainerBorderRadiusTopLeft: 0,
    rowContainerBorderRadiusTopRight: 0,
    rowContainerBorderRadiusBottomRight: 0,
    rowContainerBorderRadiusBottomLeft: 0,
    rowContainerBorderRadiusIsPixels: true,
    rowContainerOverflowIsOn: true,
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
    rowDropShadowUseCssIsOn: false,
    rowDropShadowCss: '',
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
    rowGradientType: 'linear-gradient',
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
    addonBottomOverlapIsOn: false,
    addonBottomOverlapChoiceIsOn: false,
    addonBottomOverlapNonSelectableIsOn: false,
    addonBottomOverlapSelectableIsOn: false,
    addonBorderStyle: 'solid',
    addonBorderWidth: 2,
    addonBorderIsOn: false,
    addonDropShadowH: 0,
    addonDropShadowV: 0,
    addonDropShadowBlur: 0,
    addonDropShadowSpread: 0,
    addonDropShadowIsOn: false,
    addonUseBoxShadowIsOn: false,
    addonDropShadowUseCssIsOn: false,
    addonDropShadowCss: '',
    addonBorderRadiusTopLeft: 0,
    addonBorderRadiusTopRight: 0,
    addonBorderRadiusBottomRight: 0,
    addonBorderRadiusBottomLeft: 0,
    addonBorderRadiusIsPixels: true,
    addonOverflowIsOn: true,
    addonDropShadowColor: 'grey',
    addonGradientIsOn: false,
    addonGradientType: 'linear-gradient',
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
    isAddonBackgroundIndividualImages: false,
    addonBackgroundImage: '',
    isAddonBackgroundFitIn: false,
    isAddonBackgroundRepeat: false,
    addonBgColorIsOn: false,
    addonBgColor: '#FFFFFFFF',
    addonBgVignetteIsOn: false,
    addonBgVignetteType: 'colored',
    addonBgVignetteAxis: 'both',
    addonBgVignetteShape: 'circle',
    addonBgVignetteReverseIsOn: false,
    addonBgVignetteStrength: 50,
    addonBgVignetteStart: 60,
    addonBgVignetteEnd: 100,
    addonBgVignetteColor: '#000000',
    addonBgVignetteOpacity: 65,
    addonBgVignetteScaleWithViewport: false,
    addonBgVignetteDynamicSize: false,
    addonBgVignetteAffectText: true,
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
    multiChoiceCounterDynamicSizeIsOn: false,
    multiChoiceTextFont: 'Times New Roman',
    multiChoiceTextSize: 100,
    multiChoiceTextDynamicSizeIsOn: false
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
    barTextShadowUseCssIsOn: false,
    barTextShadowCss: '',
    customBarTextFont: false,
    barTextFont: 'Times New Roman',
    barPadding: 0,
    barMargin: 0,
    barTextSize: 15,
    barTextDynamicSizeIsOn: false,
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
export const loadingPageStyling = {
    loadingPageBgColor: '#FFFFFF',
    loadingPageBgImage: '',
    loadingPageBgRepeat: false,
    loadingPageBgFitIn: false,
    loadingPageBgTileSize: 0,
    loadingPageBgTileShiftX: 0,
    loadingPageBgTileShiftY: 0,
    loadingPageBgTileScale: false,
    loadingPageBgVignetteIsOn: false,
    loadingPageBgVignetteType: 'colored',
    loadingPageBgVignetteAxis: 'both',
    loadingPageBgVignetteShape: 'circle',
    loadingPageBgVignetteReverseIsOn: false,
    loadingPageBgVignetteStrength: 50,
    loadingPageBgVignetteStart: 60,
    loadingPageBgVignetteEnd: 100,
    loadingPageBgVignetteColor: '#000000',
    loadingPageBgVignetteOpacity: 65,
    loadingPageBgVignetteScaleWithViewport: false,
    loadingPageBgVignetteDynamicSize: false,
    loadingPageWidgetMessage: 'Loading',
    loadingPageWidgetSize: 160,
    loadingPageWidgetBorderWidth: 3,
    loadingPageWidgetBorderColor: '#111111',
    loadingPageWidgetBgColor: '#FFFFFF',
    loadingPageWidgetTextColor: '#111111',
    loadingPageWidgetSpinnerColor: '#111111',
    loadingPageWidgetShadowColor: '#00000033',
    loadingPageWidgetSpinSeconds: 2,
    loadingPageShowProgressBar: false,
    loadingPageProgressBarHeight: 8,
    loadingPageProgressTrackColor: '#E5E5E5',
    loadingPageProgressFillColor: '#111111',
    loadingPageProgressTextColor: '#111111'
}
export const selectableAddonItems = ['isSelectable', 'scores', 'multipleUseVariable', 'hideMultipleCounter', 'allowSelectByClick', 'hideCounterUntilSelect', 'isSelectableMultiple', 'isMultipleUseVariable', 'multipleScoreId', 'numMultipleTimesMinus', 'numMultipleTimesPluss', 'isNotSelectable', 'requireFulfillableScore', 'selectOnce', 'notDeselectedByClean', 'isNotResult', 'isImageUpload', 'isJumpchainUpload', 'cleanACtivatedOnSelect', 'activateOtherChoice', 'isNotDeactivate', 'isAllowDeselect', 'activateAfterReset', 'isActivateRandom', 'numActivateRandom', 'activateThisChoice', 'isNotActiveUnselectable', 'reselectChoices', 'reselectTargets', 'reselectOnSelect', 'reselectOnDeselect', 'reselectIgnoreModifications', 'deactivateOtherChoice', 'deactivateThisChoice', 'discountOther', 'discountLowLimitIsOn', 'discountLowLimit', 'discountShow', 'replaceScoreText', 'hideScoreValue', 'hideScoreIcon', 'discountBeforeText', 'discountAfterText', 'isDisChoices', 'discountRows', 'discountChoices', 'discountGroups', 'discountPointTypes', 'discountOperator', 'discountValue', 'stackableDiscount', 'useDiscountCount', 'discountCount', 'numDiscountChoices', 'appliedDisChoices', 'duplicateRow', 'dRowAddSufReq', 'dRowAddSufFunc', 'duplicateRowId', 'duplicateRowPlace', 'isContentHidden', 'hiddenContentsRow', 'hiddenContentsType', 'addToAllowChoice', 'idOfAllowChoice', 'numbAddToAllowChoice', 'showAllAddons', 'changeTemplates', 'changeAddonTemplate', 'changeWidth', 'changeTemplatesList', 'changeToThisTemplate', 'changeWidthList', 'changeToThisWidth', 'defaultTemplate', 'defaultWidth', 'scrollToRow', 'scrollToObject', 'scrollObjectId', 'scrollRowId', 'changePointBar', 'changeBarBgColorIsOn', 'changeBarTextColorIsOn', 'changeBarIconColorIsOn', 'changedBarBgColor', 'changedBarTextColor', 'changedBarIconColor', 'changeBackground', 'changeBgImage', 'changedBgColorCode', 'bgImage', 'setBgmIsOn', 'bgmId', 'bgmFadeIn', 'bgmFadeOut', 'bgmFadeInSec', 'bgmFadeOutSec', 'bgmNoLoop', 'muteBgm', 'useAudioURL', 'isFadeTransition', 'fadeTransitionColor', 'fadeTransitionTime', 'fadeInTransitionTime', 'fadeOutTransitionTime', 'multiplyPointtypeIsOn', 'pointTypeToMultiply', 'multiplyWithThis', 'multiplyPointtypeIsId', 'dividePointtypeIsOn', 'pointTypeToDivide', 'divideWithThis', 'startingSumAtMultiply', 'startingSumAtDivide', 'startingSumAtSet', 'multiplyPointtypeIsOnCheck', 'dividePointtypeIsOnCheck', 'setPointtypeIsOnCheck', 'isChangeVariables', 'changedVariables', 'changeType', 'textfieldIsOn', 'customTextfieldIsOn', 'idOfTheTextfieldWord', 'wordPromptText', 'wordPromptTextDeselect', 'wordChangeSelect', 'wordChangeDeselect', 'confirmIsOn', 'confirmOnDeselect', 'backpackBtnRequirement', 'forcedActivated', 'activatedFrom', 'activatedRandom', 'activatedRandomMul', 'defaultImage', 'tempMultipleValue', 'randomWeight', 'useSeperateAddon', 'useSlider', 'hideCounter', 'templateStack', 'widthStack', 'isEditModeOn', 'isSelectDelayed', 'selectDelayTime', 'selectDelayTimer', 'showScoreInAddon', 'showReqInAddon', 'setPointtypeIsOn', 'pointTypeToSet', 'setWithThis'];
export const app = $state<App>({
    version: appVersion,
    editor_id: 'iccremix',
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
    savedImages: [],
    imageTransformPresets: [],
    jumpchainCyoaId: generateJumpchainCyoaId(),
    jumpchainExportRules: [],
    jumpchainImportRules: [],
    jumpchainExclusions: {
        rowIds: [],
        groupIds: [],
        choiceIds: []
    },
    groups: [],
    batchVariableModifications: [],
    rowDesignGroups: [],
    objectDesignGroups: [],
    objectsPerRow: 'col-6',
    globalRequirements: [],
    googleFonts: [],
    customFonts: [],
    compressImageAuto: false,
    showResizePopupOnLargeImport: true,
    nearestSamplingDefaultOnImport: false,
    useTextEditor: true,
    useToolbarBtn: false,
    useChoiceEditBtn: true,
    hideScoresUpdated: false,
    hideChoiceDT: false,
    hideImages: false,
    viewerModeDefaultOn: false,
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
    exportSiteShowBackpackButton: true,
    exportSiteShowSideMenuButton: true,
    exportSiteHideScoresUpdated: true,
    enableSmoothImageSwap: true,
    disableFastMobilePressDetectionMode: true,
    globalSprites: [],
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
    styling: {...filterStyling, ...textStyling, ...objectImageStyling, ...rowImageStyling, ...addonImageStyling, ...backgroundStyling, ...objectStyling, ...rowStyling, ...addonStyling, ...multiChoiceStyling, ...pointBarStyling, ...backpackStyling, ...loadingPageStyling}
});
export const defaultApp: App = {
    version: appVersion,
    editor_id: 'iccremix',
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
    savedImages: [],
    imageTransformPresets: [],
    jumpchainCyoaId: generateJumpchainCyoaId(),
    jumpchainExportRules: [],
    jumpchainImportRules: [],
    jumpchainExclusions: {
        rowIds: [],
        groupIds: [],
        choiceIds: []
    },
    groups: [],
    batchVariableModifications: [],
    rowDesignGroups: [],
    objectDesignGroups: [],
    objectsPerRow: 'col-6',
    globalRequirements: [],
    googleFonts: [],
    customFonts: [],
    compressImageAuto: false,
    showResizePopupOnLargeImport: true,
    nearestSamplingDefaultOnImport: false,
    useTextEditor: true,
    useToolbarBtn: false,
    useChoiceEditBtn: true,
    hideScoresUpdated: false,
    hideChoiceDT: false,
    hideImages: false,
    viewerModeDefaultOn: false,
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
    exportSiteShowBackpackButton: true,
    exportSiteShowSideMenuButton: true,
    exportSiteHideScoresUpdated: true,
    enableSmoothImageSwap: true,
    disableFastMobilePressDetectionMode: true,
    globalSprites: [],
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
    styling: {...filterStyling, ...textStyling, ...objectImageStyling, ...rowImageStyling, ...addonImageStyling, ...backgroundStyling, ...objectStyling, ...rowStyling, ...addonStyling, ...multiChoiceStyling, ...pointBarStyling, ...backpackStyling, ...loadingPageStyling}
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
export const gradientTypeOptions = ['linear-gradient', 'repeating-linear-gradient', 'radial-gradient', 'repeating-radial-gradient', 'conic-gradient', 'repeating-conic-gradient'] as const;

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
    if (field.endsWith('GradientType')) {
        return gradientTypeOptions[idx];
    }
    // Fallback to matching by the current option value when field naming is inconsistent.
    if (typeof fallback === 'string') {
        if (borderStyleOptions.includes(fallback as any)) return borderStyleOptions[idx];
        if (objectFitOptions.includes(fallback as any)) return objectFitOptions[idx];
        if (rowJustifyOptions.includes(fallback as any)) return rowJustifyOptions[idx];
        if (borderImageRepeatOptions.includes(fallback as any)) return borderImageRepeatOptions[idx];
        if (textAlignOptions.includes(fallback as any)) return textAlignOptions[idx];
        if (beforeAfterOptions.includes(fallback as any)) return beforeAfterOptions[idx];
        if (gradientTypeOptions.includes(fallback as any)) return gradientTypeOptions[idx];
        if (objectWidths.some((opt) => String(opt.value) === fallback)) return objectWidths[idx]?.value;
    }
    return;
}

function normalizeOptionBool(value: any, fallback = false): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value !== 0;
    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (!normalized) return fallback;
        if (normalized === '0' || normalized === 'false' || normalized === 'off' || normalized === 'no' || normalized === 'null' || normalized === 'undefined') {
            return false;
        }
        return true;
    }
    return fallback;
}

export function resolveGradientType(type: any, fallback: string = gradientTypeOptions[0]): string {
    return gradientTypeOptions.includes(type as any) ? type : fallback;
}

export function buildGradientBackground(type: any, value: any, fallbackType: string = gradientTypeOptions[0]): string {
    const normalizedType = resolveGradientType(type, fallbackType);
    const normalizedValue = typeof value === 'string' ? value.trim() : String(value ?? '').trim();
    if (!normalizedValue) return '';
    return `${normalizedType}(${normalizedValue})`;
}

const legacyObjectGradientStyleKeys = [
    'objectGradientIsOn',
    'objectGradientType',
    'objectGradient',
    'objectGradientOnSelect',
    'objectGradientOnReq'
] as const;

const legacyObjectGradientTargets = [
    { source: 'objectGradient', colorKey: 'unselFilterBgColor', enabledKey: 'unselBgColorIsOn' },
    { source: 'objectGradientOnSelect', colorKey: 'selFilterBgColor', enabledKey: 'selBgColorIsOn' },
    { source: 'objectGradientOnReq', colorKey: 'reqFilterBgColor', enabledKey: 'reqBgColorIsOn' }
] as const;

function removeObjectKeys(target: any, keys: readonly string[]): number {
    if (!target || typeof target !== 'object') return 0;
    let removed = 0;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (Object.prototype.hasOwnProperty.call(target, key)) {
            delete target[key];
            removed++;
        }
    }
    return removed;
}

function cleanupLegacyObjectGradientFields(styling: any): number {
    if (!styling || typeof styling !== 'object') return 0;
    let removed = removeObjectKeys(styling, legacyObjectGradientStyleKeys);
    if (styling.varExpressions && typeof styling.varExpressions === 'object') {
        removed += removeObjectKeys(styling.varExpressions, legacyObjectGradientStyleKeys);
    }
    return removed;
}

function migrateLegacyObjectGradientToFilterBg(styling: any): number {
    if (!styling || typeof styling !== 'object') return 0;

    const hasLegacyValue = legacyObjectGradientStyleKeys.some((key) => Object.prototype.hasOwnProperty.call(styling, key));
    const hasLegacyExpr = !!(styling.varExpressions && typeof styling.varExpressions === 'object'
        && legacyObjectGradientStyleKeys.some((key) => Object.prototype.hasOwnProperty.call(styling.varExpressions, key)));
    if (!hasLegacyValue && !hasLegacyExpr) return 0;

    const gradientTypeValue = resolveGradientType(styling.objectGradientType, gradientTypeOptions[0]);
    const gradientTypeExpr = typeof styling.varExpressions?.objectGradientType === 'string'
        ? styling.varExpressions.objectGradientType
        : '';
    const gradientEnabledExpr = typeof styling.varExpressions?.objectGradientIsOn === 'string'
        ? styling.varExpressions.objectGradientIsOn
        : '';
    const gradientEnabled = normalizeOptionBool(styling.objectGradientIsOn, false) || gradientEnabledExpr.trim() !== '';

    let migrated = 0;
    for (let i = 0; i < legacyObjectGradientTargets.length; i++) {
        const target = legacyObjectGradientTargets[i];
        const paramsRaw = String(styling[target.source] ?? '').trim();
        const paramsExpr = typeof styling.varExpressions?.[target.source] === 'string'
            ? styling.varExpressions[target.source]
            : '';
        if (!gradientEnabled && paramsRaw === '' && paramsExpr.trim() === '') continue;

        const gradientValue = buildGradientBackground(gradientTypeValue, paramsRaw, gradientTypeOptions[0]);
        if (gradientValue) {
            styling[target.colorKey] = gradientValue;
        }

        if (gradientTypeExpr.trim() !== '' || paramsExpr.trim() !== '') {
            if (!styling.varExpressions || typeof styling.varExpressions !== 'object') styling.varExpressions = {};
            const encoded = encodeGradientExpressionPayload({
                type: {
                    mode: gradientTypeExpr.trim() !== '' ? 'expr' : 'value',
                    value: gradientTypeExpr.trim() !== '' ? gradientTypeExpr : gradientTypeValue
                },
                params: {
                    mode: paramsExpr.trim() !== '' ? 'expr' : 'value',
                    value: paramsExpr.trim() !== '' ? paramsExpr : paramsRaw
                }
            });
            if (encoded !== '') {
                styling.varExpressions[target.colorKey] = encoded;
            }
        }

        styling[target.enabledKey] = true;
        if (gradientEnabledExpr.trim() !== '') {
            if (!styling.varExpressions || typeof styling.varExpressions !== 'object') styling.varExpressions = {};
            styling.varExpressions[target.enabledKey] = gradientEnabledExpr;
        }
        migrated++;
    }

    cleanupLegacyObjectGradientFields(styling);
    return migrated;
}

function isGradientCssString(value: any): boolean {
    if (typeof value !== 'string') return false;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return false;
    return /^(linear-gradient|repeating-linear-gradient|radial-gradient|repeating-radial-gradient|conic-gradient|repeating-conic-gradient)\s*\(/.test(normalized);
}

export function buildBorderCss(width: any, style: any, color: any): string {
    const borderWidth = Number(width ?? 0);
    const normalizedWidth = Number.isFinite(borderWidth) ? borderWidth : 0;
    const normalizedStyleRaw = String(style ?? 'solid').trim().toLowerCase();
    const normalizedStyle = normalizedStyleRaw || 'solid';
    if (isGradientCssString(color)) {
        const gradient = String(color).trim();
        const gradientStyle = normalizedStyle === 'none' ? 'solid' : normalizedStyle;
        return `border: ${normalizedWidth}px ${gradientStyle} transparent; border-image: ${gradient} 1;`;
    }
    return `border: ${normalizedWidth}px ${normalizedStyle} ${hexToRgba(color)};`;
}

export function buildColorOrGradientTextCss(value: any): string {
    const resolved = String(hexToRgba(value) ?? '').trim();
    if (!resolved) return '';
    if (isGradientCssString(resolved)) {
        return `background-image: ${resolved}; background-clip: text; -webkit-background-clip: text; color: transparent; -webkit-text-fill-color: transparent;`;
    }
    return `color: ${resolved};`;
}

function resolveSolidOutlineColor(value: any, fallback = '#000000'): string {
    if (isGradientCssString(value)) return fallback;
    return hexToRgba(value ?? fallback);
}

function getTextGradientCss(styleSource: any, prefix: string): string {
    if (!styleSource || typeof styleSource !== 'object') return '';

    // New behavior: text color itself can be a gradient from ColorVarField gradient mode.
    const colorValue = styleSource[`${prefix}Color`];
    if (isGradientCssString(colorValue)) {
        return String(colorValue).trim();
    }

    // Backward compatibility for legacy text gradient fields.
    const hasLegacyGradient =
        normalizeOptionBool(styleSource[`${prefix}AdvancedStylingIsOn`], false)
        && normalizeOptionBool(styleSource[`${prefix}GradientIsOn`], false);
    if (!hasLegacyGradient) return '';
    return buildGradientBackground(styleSource[`${prefix}GradientType`], styleSource[`${prefix}Gradient`], gradientTypeOptions[0]);
}

export function shouldUseDualLayerText(styleSource: any, prefix: string): boolean {
    if (!styleSource || typeof styleSource !== 'object') return false;
    if (!normalizeOptionBool(styleSource[`${prefix}AdvancedStylingIsOn`], false)) return false;
    const hasGradient = !!getTextGradientCss(styleSource, prefix);
    const outlineWidth = Number(styleSource[`${prefix}OutlineWidth`] ?? 0);
    const outlineEnabled = normalizeOptionBool(styleSource[`${prefix}OutlineIsOn`], false) && Number.isFinite(outlineWidth) && outlineWidth > 0;
    const shadowEnabled = normalizeOptionBool(styleSource[`${prefix}ShadowIsOn`], false)
        && (
            normalizeOptionBool(styleSource[`${prefix}ShadowUseCssIsOn`], false)
                ? String(styleSource[`${prefix}ShadowCss`] ?? '').trim().length > 0
                : true
        );
    return (hasGradient && (outlineEnabled || shadowEnabled)) || (outlineEnabled && shadowEnabled);
}

function collectTextShadowParts(styleSource: any, prefix: string): string[] {
    const textShadowParts: string[] = [];
    if (!normalizeOptionBool(styleSource[`${prefix}ShadowIsOn`], false)) return textShadowParts;
    if (normalizeOptionBool(styleSource[`${prefix}ShadowUseCssIsOn`], false)) {
        const cssShadow = String(styleSource[`${prefix}ShadowCss`] ?? '').trim();
        if (cssShadow) textShadowParts.push(cssShadow);
    } else {
        const shadowX = Number(styleSource[`${prefix}ShadowX`] ?? 0);
        const shadowY = Number(styleSource[`${prefix}ShadowY`] ?? 0);
        const shadowBlur = Number(styleSource[`${prefix}ShadowBlur`] ?? 0);
        const shadowColor = hexToRgba(styleSource[`${prefix}ShadowColor`] ?? '#000000');
        textShadowParts.push(`${shadowX}px ${shadowY}px ${shadowBlur}px ${shadowColor}`);
    }
    return textShadowParts;
}

function splitCssShadowList(shadowValue: string): string[] {
    const result: string[] = [];
    let current = '';
    let depth = 0;
    for (let i = 0; i < shadowValue.length; i++) {
        const ch = shadowValue[i];
        if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        if (ch === ',' && depth === 0) {
            const trimmed = current.trim();
            if (trimmed) result.push(trimmed);
            current = '';
            continue;
        }
        current += ch;
    }
    const final = current.trim();
    if (final) result.push(final);
    return result;
}

function toDropShadowFilter(shadowParts: string[]): string {
    const expandedParts = shadowParts.flatMap(splitCssShadowList).filter((part) => part.length > 0);
    return expandedParts.map((part) => `drop-shadow(${part})`).join(' ');
}

export function buildTextAdvancedOutlineStyles(styleSource: any, prefix: string): string[] {
    if (!shouldUseDualLayerText(styleSource, prefix)) return [];
    const styles: string[] = [
        'color: transparent;',
        '-webkit-text-fill-color: transparent;'
    ];
    const outlineWidth = Number(styleSource[`${prefix}OutlineWidth`] ?? 0);
    if (normalizeOptionBool(styleSource[`${prefix}OutlineIsOn`], false) && outlineWidth > 0) {
        const outlineColor = resolveSolidOutlineColor(styleSource[`${prefix}OutlineColor`], '#000000');
        styles.push(`-webkit-text-stroke: ${outlineWidth}px ${outlineColor};`);
        styles.push('paint-order: stroke fill;');
    }
    const shadowParts = collectTextShadowParts(styleSource, prefix);
    if (shadowParts.length > 0) {
        if (normalizeOptionBool(styleSource[`${prefix}OutlineIsOn`], false) && outlineWidth > 0) {
            const dropShadowFilter = toDropShadowFilter(shadowParts);
            if (dropShadowFilter) {
                styles.push(`filter: ${dropShadowFilter};`);
                styles.push(`-webkit-filter: ${dropShadowFilter};`);
            }
        } else {
            styles.push(`text-shadow: ${shadowParts.join(', ')};`);
        }
    }
    return styles;
}

export function buildTextAdvancedStyles(styleSource: any, prefix: string, options?: { forDualLayer?: boolean }): string[] {
    if (!styleSource || typeof styleSource !== 'object') return [];
    const styles: string[] = [];
    const advancedIsOn = normalizeOptionBool(styleSource[`${prefix}AdvancedStylingIsOn`], false);
    const gradientCss = getTextGradientCss(styleSource, prefix);
    const useDualLayer = !!options?.forDualLayer && shouldUseDualLayerText(styleSource, prefix);
    if (gradientCss) {
        styles.push(`background-image: ${gradientCss};`);
        styles.push('background-clip: text;');
        styles.push('-webkit-background-clip: text;');
        styles.push('color: transparent;');
        styles.push('-webkit-text-fill-color: transparent;');
    }

    if (!advancedIsOn) return styles;

    const textShadowParts: string[] = [];
    if (normalizeOptionBool(styleSource[`${prefix}OutlineIsOn`], false)) {
        const outlineWidth = Number(styleSource[`${prefix}OutlineWidth`] ?? 0);
        if (outlineWidth > 0) {
            const outlineColor = resolveSolidOutlineColor(styleSource[`${prefix}OutlineColor`], '#000000');
            if (!useDualLayer) {
                styles.push(`-webkit-text-stroke: ${outlineWidth}px ${outlineColor};`);
                styles.push('paint-order: stroke fill;');
            }
        }
    }

    if (!useDualLayer) {
        textShadowParts.push(...collectTextShadowParts(styleSource, prefix));
    }

    if (textShadowParts.length > 0) {
        styles.push(`text-shadow: ${textShadowParts.join(', ')};`);
    }

    return styles;
}

export function resolveDynamicTextScale(styleSource: any, prefix: string, viewportWidth: number): number {
    if (!styleSource || typeof styleSource !== 'object') return 1;
    if (!normalizeOptionBool(styleSource[`${prefix}DynamicSizeIsOn`], false)) return 1;
    const width = Number(viewportWidth);
    if (!Number.isFinite(width) || width <= 0) return 1;

    const defaultMin = 0.6;
    const defaultMax = 1.5;
    const minRaw = Number(styleSource[`${prefix}DynamicMinScale`]);
    const maxRaw = Number(styleSource[`${prefix}DynamicMaxScale`]);
    const minScale = Number.isFinite(minRaw) && minRaw > 0 ? minRaw : defaultMin;
    const maxScaleCandidate = Number.isFinite(maxRaw) && maxRaw > 0 ? maxRaw : defaultMax;
    const maxScale = Math.max(minScale, maxScaleCandidate);
    const scaleFactorRaw = Number(styleSource[`${prefix}DynamicScaleFactor`]);
    const scaleFactor = Number.isFinite(scaleFactorRaw) && scaleFactorRaw >= 0 ? scaleFactorRaw : 1;
    const reverse = normalizeOptionBool(styleSource[`${prefix}DynamicReverseIsOn`], false);

    // Center dynamic sizing around desktop-ish widths while preserving configured limits.
    const normalized = width / 1280;
    const delta = reverse ? (1 - normalized) : (normalized - 1);
    const adjusted = 1 + (delta * scaleFactor);
    return Math.max(minScale, Math.min(maxScale, adjusted));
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
export const jumpchainDialog = $state<JumpchainDialog>({
    currentDialog: 'none',
    autoOpenRequestId: 0,
    autoApplyOnFileLoad: false
});
export const snackbarVariables = $state<SnackBarVariables>({
    labelText: '',
    timeoutMs: 4000,
    isOpen: false
});
export const viewerSettings = $state<ViewerSetting>({
    allowDeselect: false,
    isSingleFile: false,
    fastMobilePressDetectionEnabled: false,
    fastMobilePressDetectionManualOverride: false
});
export const menuVariables = $state<MenuVariables>({
    anchor: null,
    isOpen: false,
    importType: '',
    importNum: 0,
    parent: null,
    menu: undefined,
    copy: () => {},
    paste: () => {},
    clear: () => {},
    export: () => {}
})

function openJumpchainUploadDialog() {
    jumpchainDialog.autoOpenRequestId = (jumpchainDialog.autoOpenRequestId ?? 0) + 1;
    jumpchainDialog.autoApplyOnFileLoad = true;
    jumpchainDialog.openFilePicker?.();
}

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

type ScopeContext = {
    row?: Row,
    choice?: Choice
};

type ScopedVariableLookup = {
    variable: Variable,
    key: string,
    scope: 'choice' | 'row' | 'global'
};

type ScopedBatchLookup = {
    group: BatchVariableModificationGroup,
    key: string,
    scope: 'choice' | 'row' | 'global'
};

type ResolvedBatchGroup = {
    group: BatchVariableModificationGroup,
    contextEntity?: any
};

function isRowLikeEntity(entity: any): entity is Row {
    return !!entity && typeof entity === 'object' && Array.isArray(entity.objects) && typeof entity.allowedChoices !== 'undefined';
}

function isChoiceLikeEntity(entity: any): entity is Choice {
    return !!entity && typeof entity === 'object' && Array.isArray(entity.scores) && Array.isArray(entity.addons);
}

function getChoiceFromMapEntry(entry: ChoiceMap | undefined): Choice | undefined {
    if (!entry) return undefined;
    if (isChoiceLikeEntity(entry.choice)) {
        return entry.choice;
    }
    const mappedAddon = entry.choice;
    if (mappedAddon && typeof mappedAddon === 'object' && typeof mappedAddon.parentId === 'string' && mappedAddon.parentId.trim() !== '') {
        const parentEntry = choiceMap.get(mappedAddon.parentId);
        if (parentEntry && isChoiceLikeEntity(parentEntry.choice)) {
            return parentEntry.choice;
        }
    }
    return undefined;
}

function getChoiceFromAddon(entity: any): Choice | undefined {
    if (!entity || typeof entity !== 'object') return undefined;
    if (typeof entity.parentId === 'string' && entity.parentId.trim() !== '') {
        const parentChoice = getChoiceFromMapEntry(choiceMap.get(entity.parentId));
        if (parentChoice) return parentChoice;
    }
    if (typeof entity.id === 'string' && entity.id.trim() !== '') {
        for (const [, cMap] of choiceMap) {
            const choice = getChoiceFromMapEntry(cMap);
            if (!choice || !Array.isArray(choice.addons)) continue;
            if (choice.addons.some((addon) => addon.id === entity.id)) {
                return choice;
            }
        }
    }
    return undefined;
}

function getScopeContext(contextEntity?: any): ScopeContext {
    if (!contextEntity || typeof contextEntity !== 'object') return {};
    if (isRowLikeEntity(contextEntity)) {
        return { row: contextEntity };
    }
    if (isChoiceLikeEntity(contextEntity)) {
        return { choice: contextEntity, row: choiceMap.get(contextEntity.id)?.row };
    }
    if (contextEntity.row && isRowLikeEntity(contextEntity.row)) {
        if (contextEntity.choice) {
            if (isChoiceLikeEntity(contextEntity.choice)) {
                return { row: contextEntity.row, choice: contextEntity.choice };
            }
            const nestedParentChoice = getChoiceFromAddon(contextEntity.choice);
            if (nestedParentChoice) {
                return { row: contextEntity.row, choice: nestedParentChoice };
            }
        }
        return { row: contextEntity.row };
    }
    if (contextEntity.choice) {
        if (isChoiceLikeEntity(contextEntity.choice)) {
            return { choice: contextEntity.choice, row: choiceMap.get(contextEntity.choice.id)?.row };
        }
        const nestedParentChoice = getChoiceFromAddon(contextEntity.choice);
        if (nestedParentChoice) {
            return { choice: nestedParentChoice, row: choiceMap.get(nestedParentChoice.id)?.row };
        }
    }

    const mapEntry = typeof contextEntity.id === 'string' ? choiceMap.get(contextEntity.id) : undefined;
    if (mapEntry) {
        const mappedChoice = getChoiceFromMapEntry(mapEntry);
        if (mappedChoice) {
            return { choice: mappedChoice, row: mapEntry.row ?? choiceMap.get(mappedChoice.id)?.row };
        }
    }

    const parentChoice = getChoiceFromAddon(contextEntity);
    if (parentChoice) {
        return { choice: parentChoice, row: choiceMap.get(parentChoice.id)?.row };
    }

    for (const [, cMap] of choiceMap) {
        const choice = getChoiceFromMapEntry(cMap);
        if (choice && Array.isArray(choice.scores) && choice.scores.includes(contextEntity)) {
            return { choice, row: cMap.row };
        }
    }

    return {};
}

function getLocalVariables(entity: any): Variable[] {
    if (!entity || typeof entity !== 'object') return [];
    if (!Array.isArray(entity.localVariables)) return [];
    return entity.localVariables as Variable[];
}

function getLocalBatchGroups(entity: any): BatchVariableModificationGroup[] {
    if (!entity || typeof entity !== 'object') return [];
    if (!Array.isArray(entity.localBatchVariableModifications)) return [];
    return entity.localBatchVariableModifications as BatchVariableModificationGroup[];
}

export function getScopedVariableLookup(variableId: string, contextEntity?: any): ScopedVariableLookup | undefined {
    const id = variableId?.trim?.() ?? '';
    if (!id) return undefined;

    const scope = getScopeContext(contextEntity);
    if (scope.choice) {
        const localChoiceVar = getLocalVariables(scope.choice).find((item) => item.id === id);
        if (localChoiceVar) {
            return { variable: localChoiceVar, key: `choice:${scope.choice.id}:${id}`, scope: 'choice' };
        }
    }

    if (scope.row) {
        const localRowVar = getLocalVariables(scope.row).find((item) => item.id === id);
        if (localRowVar) {
            return { variable: localRowVar, key: `row:${scope.row.id}:${id}`, scope: 'row' };
        }
    }

    const globalVar = variableMap.get(id);
    if (globalVar) {
        return { variable: globalVar, key: `global:${id}`, scope: 'global' };
    }
    return undefined;
}

export function getScopedVariable(variableId: string, contextEntity?: any): Variable | undefined {
    return getScopedVariableLookup(variableId, contextEntity)?.variable;
}

export function getScopedVariableIds(contextEntity?: any): string[] {
    const ids: string[] = [];
    const seen = new Set<string>();
    const scope = getScopeContext(contextEntity);

    const addId = (id: string) => {
        if (!id || seen.has(id)) return;
        seen.add(id);
        ids.push(id);
    };

    if (scope.choice) {
        for (const variable of getLocalVariables(scope.choice)) addId(variable.id);
    }
    if (scope.row) {
        for (const variable of getLocalVariables(scope.row)) addId(variable.id);
    }
    for (const id of optimizedVariables) addId(id);

    return ids;
}

export function getScopedBatchGroupLookup(batchId: string, contextEntity?: any): ScopedBatchLookup | undefined {
    const id = batchId?.trim?.() ?? '';
    if (!id) return undefined;

    const scope = getScopeContext(contextEntity);
    if (scope.choice) {
        const localChoiceGroup = getLocalBatchGroups(scope.choice).find((item) => item.id === id);
        if (localChoiceGroup) {
            return { group: localChoiceGroup, key: `choice:${scope.choice.id}:${id}`, scope: 'choice' };
        }
    }

    if (scope.row) {
        const localRowGroup = getLocalBatchGroups(scope.row).find((item) => item.id === id);
        if (localRowGroup) {
            return { group: localRowGroup, key: `row:${scope.row.id}:${id}`, scope: 'row' };
        }
    }

    if (Array.isArray(app.batchVariableModifications)) {
        const globalGroup = app.batchVariableModifications.find((item) => item.id === id);
        if (globalGroup) {
            return { group: globalGroup, key: `global:${id}`, scope: 'global' };
        }
    }

    return undefined;
}

export function getScopedBatchVariableModificationIds(contextEntity?: any): string[] {
    const ids: string[] = [];
    const seen = new Set<string>();
    const scope = getScopeContext(contextEntity);

    const addId = (id: string) => {
        if (!id || seen.has(id)) return;
        seen.add(id);
        ids.push(id);
    };

    if (scope.choice) {
        for (const group of getLocalBatchGroups(scope.choice)) addId(group.id);
    }
    if (scope.row) {
        for (const group of getLocalBatchGroups(scope.row)) addId(group.id);
    }
    if (Array.isArray(app.batchVariableModifications)) {
        for (const group of app.batchVariableModifications) addId(group.id);
    }

    return ids;
}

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
export function getVariables(contextEntity?: any) {
    if (typeof contextEntity === 'undefined') return optimizedVariables;
    return getScopedVariableIds(contextEntity);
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
        flushPendingModificationTimers();
        app.activated = getSelectedObjectId().split(',');
        const saveAppSnapshot = JSON.parse(JSON.stringify(app));
        normalizePrivateStylingFlagsForSave(saveAppSnapshot);
        attachVariableModificationSaveState(saveAppSnapshot);
        const saveSlot: SaveSlot = {
            stored: true,
            name: 'Auto Save',
            time: currentTimeString,
            app: saveAppSnapshot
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
                if (choiceMultipleIsDeselected(aChoice, val.multiple)) {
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
                    text += `/ON#${choiceMultipleSelectionCount(aChoice, val.multiple)}`;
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
export function getBatchVariableModificationIds(contextEntity?: any) {
    if (typeof contextEntity === 'undefined') {
        const ids: string[] = [];
        if (!app.batchVariableModifications) return ids;
        for (let i = 0; i < app.batchVariableModifications.length; i++) {
            const group = app.batchVariableModifications[i];
            if (group.id) ids.push(group.id);
        }
        return ids;
    }
    return getScopedBatchVariableModificationIds(contextEntity);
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
function normalizeAltVariableRefSyntax(value: string): string {
    // Some rich-text/edit flows can HTML-encode &/id/& into &amp;/id/&amp;.
    // Normalize once so both syntaxes work the same at runtime.
    return value.replace(/&amp;\/([^/]+)\/&amp;/g, '&/$1/&');
}
export function replaceText(str: string, contextEntity?: any) {
    let text = normalizeAltVariableRefSyntax(str);
    // New variable reference: {/var_name/} or &/var_name/&
    text = text.replace(/\{\/([^/]+)\/\}/g, (_match, id) => {
        const lookup = getScopedVariableLookup(id, contextEntity);
        if (!lookup) return _match;
        return String(getResolvedVariableValue(lookup, contextEntity));
    });
    text = text.replace(/&\/([^/]+)\/&/g, (_match, id) => {
        const lookup = getScopedVariableLookup(id, contextEntity);
        if (!lookup) return _match;
        return String(getResolvedVariableValue(lookup, contextEntity));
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

export function getElementState(
    id: string,
    actMap: SvelteMap<string, ActivatedMap> = activatedMap,
    resolvingStates: Set<string> = new Set()
): number {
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
        if (!checkRequirements(choice.requireds, actMap)) return 1; // disabled
        const selectedState = actMap.has(choice.id) ? 4 : 3; // selected/unselected
        if (resolvingStates.has(choice.id)) return selectedState;
        resolvingStates.add(choice.id);
        const scriptsMet = checkAllScriptRequirements(choice, actMap, undefined, resolvingStates);
        resolvingStates.delete(choice.id);
        if (!scriptsMet) return 1; // disabled by script requirements
        if (resolveHidden(choice) === '0') return 2; // hidden
        return selectedState;
    }
    // Check if it's a row
    const rMap = rowMap.get(id);
    if (typeof rMap !== 'undefined') {
        if (!checkRequirements(rMap.requireds, actMap)) return 1;
        if (resolvingStates.has(rMap.id)) return 3;
        resolvingStates.add(rMap.id);
        const scriptsMet = checkAllScriptRequirements(rMap, actMap, undefined, resolvingStates);
        resolvingStates.delete(rMap.id);
        if (!scriptsMet) return 1;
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
        return replaceText(hidden, elementOrHidden).trim();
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
export function checkScriptRequirement(
    reqScript: RequirementScript,
    actMap: SvelteMap<string, ActivatedMap> | undefined = activatedMap,
    contextEntity?: any,
    resolvingStates: Set<string> = new Set()
): boolean {
    if (!reqScript || !reqScript.script || reqScript.script.trim() === '') return true;
    const resolvedActMap = actMap ?? activatedMap;
    return evaluateScript(reqScript.script, {
        getPointValue: (id: string) => {
            const point = pointTypeMap.get(id);
            return point ? point.startingSum : 0;
        },
        getElementState: (id: string) => getElementState(id, resolvedActMap, resolvingStates),
        getVariableValue: (id: string) => {
            const lookup = getScopedVariableLookup(id, contextEntity);
            if (!lookup) return '';
            return getResolvedVariableValue(lookup, contextEntity);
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

const variableExpressionRuntimeOverrides = new Map<Variable, VariableRuntimeOverrideValue>();
type ActiveVariableModificationEvent = {
    source: Choice | SelectableAddon,
    mods: VariableModification[]
};
const activeVariableModificationEvents: ActiveVariableModificationEvent[] = [];
const variableModificationBaseValues = new Map<string, VariableRuntimeOverrideValue>();
type SerializedVariableRuntimeBaseline = {
    key: string,
    kind: VariableRuntimeOverrideValue['kind'],
    value: number | boolean | string
};
const variableRuntimeBaselineSaveKey = '__runtimeVariableBaselines';
type PendingVariableModificationTimer = {
    source: Choice | SelectableAddon,
    sourceId: string,
    applyAt: number,
    sequence: number,
    mods: VariableModification[],
    timerId: number
};
type PendingBatchModificationTimer = {
    group: BatchVariableModificationGroup,
    contextEntity?: any,
    applyAt: number,
    sequence: number,
    timerId: number
};
const pendingVariableModificationTimers: PendingVariableModificationTimer[] = [];
const pendingBatchModificationTimers: PendingBatchModificationTimer[] = [];
let pendingModificationTimerSequence = 0;

function nextPendingTimerSequence(): number {
    pendingModificationTimerSequence += 1;
    return pendingModificationTimerSequence;
}

function normalizeModificationDelayMs(value: unknown): number {
    const parsed = Number(value ?? 0);
    if (!Number.isFinite(parsed)) return 0;
    if (parsed <= 0) return 0;
    return Math.floor(parsed);
}

function decodeVariableRuntimeKeyPart(value: string): string {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
}

function getVariableFromScopedRuntimeKey(scopedKey: string): Variable | undefined {
    if (typeof scopedKey !== 'string' || scopedKey === '') return undefined;

    if (scopedKey.startsWith('global:')) {
        const id = decodeVariableRuntimeKeyPart(scopedKey.slice('global:'.length));
        return variableMap.get(id);
    }

    if (scopedKey.startsWith('row:')) {
        const payload = scopedKey.slice('row:'.length);
        const splitIndex = payload.indexOf(':');
        if (splitIndex <= 0) return undefined;
        const rowId = decodeVariableRuntimeKeyPart(payload.slice(0, splitIndex));
        const variableId = decodeVariableRuntimeKeyPart(payload.slice(splitIndex + 1));
        const row = rowMap.get(rowId);
        if (!row) return undefined;
        return getLocalVariables(row).find((item) => item.id === variableId);
    }

    if (scopedKey.startsWith('choice:')) {
        const payload = scopedKey.slice('choice:'.length);
        const splitIndex = payload.indexOf(':');
        if (splitIndex <= 0) return undefined;
        const choiceId = decodeVariableRuntimeKeyPart(payload.slice(0, splitIndex));
        const variableId = decodeVariableRuntimeKeyPart(payload.slice(splitIndex + 1));
        const cMap = choiceMap.get(choiceId);
        const choice = getChoiceFromMapEntry(cMap);
        if (!choice) return undefined;
        return getLocalVariables(choice).find((item) => item.id === variableId);
    }

    return undefined;
}

function collectSerializedVariableRuntimeBaselines(): SerializedVariableRuntimeBaseline[] {
    const serialized: SerializedVariableRuntimeBaseline[] = [];

    for (const [scopedKey, snapshot] of variableModificationBaseValues) {
        serialized.push({
            key: scopedKey,
            kind: snapshot.kind,
            value: snapshot.value
        });
    }

    return serialized;
}

function applySerializedVariableRuntimeBaselines(rawBaselines: unknown): void {
    if (!Array.isArray(rawBaselines)) return;

    for (let i = 0; i < rawBaselines.length; i++) {
        const raw = rawBaselines[i];
        if (!raw || typeof raw !== 'object') continue;
        const entry = raw as Partial<SerializedVariableRuntimeBaseline>;
        if (typeof entry.key !== 'string' || entry.key === '') continue;

        const variable = getVariableFromScopedRuntimeKey(entry.key);
        if (!variable) continue;

        if (entry.kind === 'number') {
            const value = Number(entry.value ?? 0);
            if (!Number.isFinite(value)) continue;
            applyVariableSnapshotValue(variable, { kind: 'number', value });
            continue;
        }
        if (entry.kind === 'boolean') {
            const value = typeof entry.value === 'boolean'
                ? entry.value
                : String(entry.value ?? '').trim().toLowerCase() === 'true';
            applyVariableSnapshotValue(variable, { kind: 'boolean', value });
            continue;
        }
        if (entry.kind === 'string') {
            applyVariableSnapshotValue(variable, { kind: 'string', value: String(entry.value ?? '') });
        }
    }
}

function clearPendingModificationTimers(): void {
    for (let i = 0; i < pendingVariableModificationTimers.length; i++) {
        window.clearTimeout(pendingVariableModificationTimers[i].timerId);
    }
    pendingVariableModificationTimers.splice(0);
    for (let i = 0; i < pendingBatchModificationTimers.length; i++) {
        window.clearTimeout(pendingBatchModificationTimers[i].timerId);
    }
    pendingBatchModificationTimers.splice(0);
}

export function flushPendingModificationTimers(): void {
    if (pendingVariableModificationTimers.length === 0 && pendingBatchModificationTimers.length === 0) return;

    const pending: Array<{ applyAt: number; sequence: number; run: () => void }> = [];

    for (let i = 0; i < pendingVariableModificationTimers.length; i++) {
        const timer = pendingVariableModificationTimers[i];
        window.clearTimeout(timer.timerId);
        pending.push({
            applyAt: timer.applyAt,
            sequence: timer.sequence,
            run: () => {
                applyVariableModificationEvent(timer.source, timer.mods);
                recalculateVariableModificationsState();
            }
        });
    }
    pendingVariableModificationTimers.splice(0);

    for (let i = 0; i < pendingBatchModificationTimers.length; i++) {
        const timer = pendingBatchModificationTimers[i];
        window.clearTimeout(timer.timerId);
        pending.push({
            applyAt: timer.applyAt,
            sequence: timer.sequence,
            run: () => {
                applyResolvedBatchGroup(timer.group, timer.contextEntity);
                checkDynamicRequirements();
            }
        });
    }
    pendingBatchModificationTimers.splice(0);

    pending.sort((a, b) => {
        if (a.applyAt !== b.applyAt) return a.applyAt - b.applyAt;
        return a.sequence - b.sequence;
    });

    for (let i = 0; i < pending.length; i++) {
        pending[i].run();
    }
}

export function attachVariableModificationSaveState(targetApp: any): void {
    if (!targetApp || typeof targetApp !== 'object') return;
    const serialized = collectSerializedVariableRuntimeBaselines();
    if (serialized.length > 0) {
        targetApp[variableRuntimeBaselineSaveKey] = serialized;
    } else {
        delete targetApp[variableRuntimeBaselineSaveKey];
    }
}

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

function getVariableExpressionNumber(variable: Variable, variableKey: string, stack: Set<string>, contextEntity?: any): number {
    const runtimeOverride = variableExpressionRuntimeOverrides.get(variable);
    if (runtimeOverride) return getVariableRuntimeOverrideAsNumber(runtimeOverride);
    const currentValue = getVariableCurrentValueAsNumber(variable);
    const expr = variable.valueExpression?.trim();
    if (!expr) return currentValue;
    if (stack.has(variableKey)) return currentValue; // circular reference fallback
    const nextStack = new Set(stack);
    nextStack.add(variableKey);
    const evaluated = evaluateExpressionWithStack(expr, nextStack, contextEntity);
    return isNaN(evaluated) ? currentValue : evaluated;
}

function getResolvedVariableValue(lookup: ScopedVariableLookup, contextEntity?: any): string | number | boolean {
    const variable = lookup.variable;
    if (!variable.valueExpression?.trim()) {
        if (variable.varType === 'string') return variable.stringValue || '';
        if (variable.varType === 'int' || variable.varType === 'float') return variable.numValue ?? 0;
        if (variable.varType === 'boolean') return variable.boolValue ?? false;
        return variable.isTrue ?? false;
    }

    const result = getVariableExpressionNumber(variable, lookup.key, new Set(), contextEntity);
    if (isNaN(result)) {
        if (variable.varType === 'string') return variable.stringValue || '';
        if (variable.varType === 'int' || variable.varType === 'float') return variable.numValue ?? 0;
        if (variable.varType === 'boolean') return variable.boolValue ?? false;
        return variable.isTrue ?? false;
    }
    if (variable.varType === 'string') return String(result);
    if (variable.varType === 'boolean') return !!result;
    if (variable.varType === 'int') return Math.floor(result);
    return result;
}

export function replaceExpressionRefs(expr: string, stack: Set<string> = new Set(), contextEntity?: any): string {
    if (!EXPRESSION_REFERENCE_PATTERN.test(expr) && !ALT_VARIABLE_SYNTAX_PATTERN.test(expr)) {
        return expr;
    }
    const replaceVariableRef = (_match: string, varId: string) => {
        const lookup = getScopedVariableLookup(varId, contextEntity);
        if (!lookup) return '0';
        return `${getVariableExpressionNumber(lookup.variable, lookup.key, stack, contextEntity)}`;
    };

    // First normalize any alt syntax and replace variable refs.
    let replaced = ALT_VARIABLE_SYNTAX_PATTERN.test(expr) ? normalizeAltVariableRefSyntax(expr) : expr;
    if (replaced.includes('{/')) {
        replaced = replaced.replace(/\{\/([^/]+)\/\}/g, replaceVariableRef);
    }
    if (replaced.includes('&/')) {
        replaced = replaced.replace(/&\/([^/]+)\/&/g, replaceVariableRef);
    }
    // Then replace point and element refs.
    if (replaced.includes('?/')) {
        replaced = replaced.replace(/\?\/([^/]+)\/\?/g, (_, pointId) => {
            const point = pointTypeMap.get(pointId);
            if (point) return `${point.startingSum}`;
            return '0';
        });
    }
    if (replaced.includes('[/')) {
        replaced = replaced.replace(/\[\/([^/]+)\/\]/g, (_, elementId) => {
            return `${getElementState(elementId)}`;
        });
    }
    // Finally replace legacy {point_id} refs.
    if (replaced.includes('{')) {
        replaced = replaced.replace(/\{([^{}\/]+)\}/g, (_, pointId) => {
            const point = pointTypeMap.get(pointId);
            if (point) return `${point.startingSum}`;
            return '0';
        });
    }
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

const EXPRESSION_FUNCTION_CALL_PATTERN = /\b(?:abs|ceil|floor|int|round|sqrt|pow|min|max|clamp)\s*\(/;
const EXPRESSION_OPERATOR_ALIAS_PATTERN = /===|!==|==|!=|\b(?:AND|OR|NOT|TRUE|FALSE|NULL)\b/;
const EXPRESSION_REFERENCE_PATTERN = /\{\/[^/]+\/\}|&\/[^/]+\/&|\?\/[^/]+\/\?|\[\/[^/]+\/\]|\{[^{}\/]+\}/;
const ALT_VARIABLE_SYNTAX_PATTERN = /&\/[^/]+\/&|&amp;\/[^/]+\/&amp;/;
const normalizedExpressionCache = new Map<string, string>();
const MAX_NORMALIZED_EXPRESSION_CACHE = 1500;

function setNormalizedExpressionCache(expr: string, normalized: string): void {
    if (normalizedExpressionCache.size >= MAX_NORMALIZED_EXPRESSION_CACHE) {
        const firstKey = normalizedExpressionCache.keys().next().value;
        if (typeof firstKey !== 'undefined') normalizedExpressionCache.delete(firstKey);
    }
    normalizedExpressionCache.set(expr, normalized);
}

function getNormalizedExpression(expr: string): string {
    const cached = normalizedExpressionCache.get(expr);
    if (typeof cached !== 'undefined') return cached;

    let normalized = expr;
    if (ALT_VARIABLE_SYNTAX_PATTERN.test(normalized)) {
        normalized = normalizeAltVariableRefSyntax(normalized);
    }
    if (EXPRESSION_FUNCTION_CALL_PATTERN.test(normalized)) {
        normalized = normalizeExpressionFunctions(normalized);
    }
    if (EXPRESSION_OPERATOR_ALIAS_PATTERN.test(normalized)) {
        normalized = normalizeExpressionOperators(normalized);
    }

    setNormalizedExpressionCache(expr, normalized);
    return normalized;
}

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

function buildEvaluableExpression(expr: string, stack: Set<string>, contextEntity?: any): string {
    const normalized = getNormalizedExpression(expr);
    if (!EXPRESSION_REFERENCE_PATTERN.test(normalized)) return normalized;
    return replaceExpressionRefs(normalized, stack, contextEntity);
}

/**
 * Evaluate an expression string, normalizing logic aliases and replacing runtime refs.
 * Boolean results are coerced to 1/0 so logical expressions compose with numeric fields.
 */
export function evaluateExpression(expr: string, contextEntity?: any): number {
    return evaluateExpressionWithStack(expr, new Set(), contextEntity);
}

function evaluateExpressionWithStack(expr: string, stack: Set<string>, contextEntity?: any): number {
    try {
        return coerceExpressionResultToNumber(evaluate(buildEvaluableExpression(expr, stack, contextEntity)));
    } catch {
        return NaN;
    }
}

function evaluateVariableExpressionBase(variable: Variable, contextEntity?: any): number {
    const expr = variable.valueExpression?.trim();
    if (!expr) return NaN;
    const prevOverride = variableExpressionRuntimeOverrides.get(variable);
    variableExpressionRuntimeOverrides.delete(variable);
    try {
        return evaluateExpression(expr, contextEntity);
    } finally {
        if (prevOverride) {
            variableExpressionRuntimeOverrides.set(variable, prevOverride);
        }
    }
}

function syncVariableExpressionRuntimeOverride(variable: Variable, contextEntity?: any): void {
    if (!variable.valueExpression?.trim()) {
        variableExpressionRuntimeOverrides.delete(variable);
        return;
    }
    const baseResult = evaluateVariableExpressionBase(variable, contextEntity);
    if (isNaN(baseResult)) {
        variableExpressionRuntimeOverrides.set(variable, getVariableRuntimeOverrideValue(variable));
        return;
    }
    if (variable.varType === 'boolean') {
        const current = !!(variable.boolValue ?? variable.isTrue ?? false);
        if (current === !!baseResult) {
            variableExpressionRuntimeOverrides.delete(variable);
        } else {
            variableExpressionRuntimeOverrides.set(variable, { kind: 'boolean', value: current });
        }
        return;
    }
    if (variable.varType === 'string') {
        const current = variable.stringValue ?? '';
        const base = String(baseResult);
        if (current === base) {
            variableExpressionRuntimeOverrides.delete(variable);
        } else {
            variableExpressionRuntimeOverrides.set(variable, { kind: 'string', value: current });
        }
        return;
    }
    const current = variable.numValue ?? 0;
    if (current === baseResult) {
        variableExpressionRuntimeOverrides.delete(variable);
    } else {
        variableExpressionRuntimeOverrides.set(variable, { kind: 'number', value: current });
    }
}

/**
 * Resolve a value that may contain variable expressions.
 * If the value is a string containing {/var_name/} patterns, evaluate it.
 * Otherwise return the value as-is.
 */
export function resolveValue(value: any, contextEntity?: any): any {
    if (typeof value === 'string') {
        const normalized = normalizeAltVariableRefSyntax(value);
        if (/\{\/[^/]+\/\}/.test(normalized) || /&\/[^/]+\/&/.test(normalized)) {
            const result = evaluateExpression(normalized, contextEntity);
            return isNaN(result) ? value : result;
        }
    }
    return value;
}

const gradientExpressionPrefix = '@iccGradient:';
const gradientTypes = new Set<string>([
    'linear-gradient',
    'repeating-linear-gradient',
    'radial-gradient',
    'repeating-radial-gradient',
    'conic-gradient',
    'repeating-conic-gradient'
]);

type GradientExpressionMode = 'value' | 'expr';
type GradientExpressionPart = {
    mode?: GradientExpressionMode,
    value?: string
};
type GradientExpressionPayload = {
    type?: GradientExpressionPart,
    params?: GradientExpressionPart
};

function normalizeGradientType(typeValue?: string): string {
    const normalized = String(typeValue ?? '').trim().toLowerCase();
    if (gradientTypes.has(normalized)) return normalized;
    return 'linear-gradient';
}

function composeGradientValue(typeValue?: string, paramsValue?: string): string {
    return `${normalizeGradientType(typeValue)}(${String(paramsValue ?? '').trim()})`;
}

function decodeGradientExpressionPayload(rawExpr?: string): GradientExpressionPayload | null {
    if (typeof rawExpr !== 'string' || !rawExpr.startsWith(gradientExpressionPrefix)) return null;
    const encodedPayload = rawExpr.slice(gradientExpressionPrefix.length);
    if (!encodedPayload) return null;
    try {
        const parsed = JSON.parse(decodeURIComponent(encodedPayload));
        if (!parsed || typeof parsed !== 'object') return null;
        return parsed as GradientExpressionPayload;
    } catch {
        return null;
    }
}

function encodeGradientExpressionPayload(payload: GradientExpressionPayload): string {
    try {
        return `${gradientExpressionPrefix}${encodeURIComponent(JSON.stringify(payload))}`;
    } catch {
        return '';
    }
}

function resolveGradientExpressionPart(part: GradientExpressionPart | undefined, resolvedContext: any, fallback = ''): string {
    if (!part || typeof part !== 'object') return fallback;
    const mode: GradientExpressionMode = part.mode === 'expr' ? 'expr' : 'value';
    const rawValue = String(part.value ?? '');
    if (mode === 'value') return rawValue;

    const expr = normalizeAltVariableRefSyntax(rawValue);
    if (!expr.trim()) return fallback;
    const directVarRef = expr.trim().match(/^\{\/([^/]+)\/\}$/) ?? expr.trim().match(/^&\/([^/]+)\/&$/);
    if (directVarRef) {
        const lookup = getScopedVariableLookup(directVarRef[1], resolvedContext);
        if (lookup) {
            const variableValue = getResolvedVariableValue(lookup, resolvedContext);
            if (typeof variableValue === 'string') return variableValue;
            if (typeof variableValue === 'number' || typeof variableValue === 'boolean') return String(variableValue);
        }
    }
    const numericResult = evaluateExpression(expr, resolvedContext);
    if (!isNaN(numericResult)) return String(numericResult);
    return fallback;
}

/**
 * Resolve a field value from an entity, checking varExpressions first.
 * If the entity has varExpressions[field] set, evaluate it; otherwise return the fallback value.
 */
export function resolveField(entity: any, field: string, fallback: any = 0, contextEntity?: any): any {
    const rawEntity = (entity && typeof entity === 'object')
        ? ((entity as any)[RAW_EXPRESSION_PROXY] ?? entity)
        : entity;
    const resolvedContext = contextEntity ?? rawEntity;
    const hasExpression = !!(rawEntity && rawEntity.varExpressions && rawEntity.varExpressions[field]);
    // For expression-backed fields, avoid reading through expression proxies first.
    // Nested objects (for example requirement scripts) may be proxied without owner context,
    // so we evaluate from the raw object and explicit context.
    let resolvedValue = hasExpression
        ? (rawEntity?.[field] ?? fallback)
        : (entity?.[field] ?? fallback);
    let usedDirectStringRef = false;
    if (hasExpression) {
        const rawExpr = rawEntity.varExpressions[field];
        const gradientPayload = decodeGradientExpressionPayload(rawExpr);
        const expr = typeof rawExpr === 'string' ? normalizeAltVariableRefSyntax(rawExpr) : rawExpr;
        if (gradientPayload) {
            const gradientType = resolveGradientExpressionPart(gradientPayload.type, resolvedContext, 'linear-gradient');
            const gradientParams = resolveGradientExpressionPart(gradientPayload.params, resolvedContext, '');
            resolvedValue = composeGradientValue(gradientType, gradientParams);
            usedDirectStringRef = true;
        }
        if (typeof expr === 'string') {
            const directVarRef = expr.trim().match(/^\{\/([^/]+)\/\}$/) ?? expr.trim().match(/^&\/([^/]+)\/&$/);
            if (directVarRef) {
                const lookup = getScopedVariableLookup(directVarRef[1], resolvedContext);
                if (lookup) {
                    const expectsStringField =
                        typeof fallback === 'string'
                        || typeof fallback === 'undefined'
                        || field.endsWith('SavedImageId');
                    const resolvedVariableValue = getResolvedVariableValue(lookup, resolvedContext);
                    // Preserve direct string variable refs for string-style fields (e.g. colors/fonts).
                    // Numeric variables should continue through numeric evaluation so select index mapping works.
                    if (typeof resolvedVariableValue === 'string' && expectsStringField) {
                        resolvedValue = resolvedVariableValue ?? (typeof fallback === 'string' ? fallback : '');
                        usedDirectStringRef = true;
                    }
                }
            }
        }
        if (!usedDirectStringRef) {
            const result = evaluateExpression(expr, resolvedContext);
            if (!isNaN(result)) {
                const mapped = mapSelectExpressionIndex(field, result, typeof fallback === 'string' ? fallback : undefined);
                if (typeof mapped !== 'undefined') {
                    if (typeof fallback === 'boolean') resolvedValue = mapped !== '0';
                    else if (typeof fallback === 'number') resolvedValue = Number(mapped);
                    else resolvedValue = mapped;
                } else if (typeof fallback === 'string') {
                    // Many enum fields are stored as numeric strings (e.g. operators "1".."5").
                    // Preserve string typing so downstream switch/case logic keeps matching.
                    resolvedValue = String(result);
                } else if (typeof fallback === 'boolean') {
                    resolvedValue = !!result;
                } else {
                    resolvedValue = result;
                }
            } else {
                resolvedValue = fallback;
            }
        }
    }

    // Image fields can optionally reference the shared saved-image registry by id.
    const isSavedImageMetaField = field.endsWith('UseSavedImage') || field.endsWith('SavedImageId');
    if (!isSavedImageMetaField && field.toLowerCase().includes('image')) {
        const useSavedImageKey = `${field}UseSavedImage`;
        const useSavedImage = !!resolveField(entity, useSavedImageKey, entity[useSavedImageKey] ?? false, resolvedContext);
        if (useSavedImage) {
            const savedImageIdKey = `${field}SavedImageId`;
            const savedImageIdRaw = resolveField(entity, savedImageIdKey, entity[savedImageIdKey] ?? '', resolvedContext);
            const savedImageId = String(savedImageIdRaw ?? '').trim();
            if (!savedImageId) return '';
            const savedImage = app.savedImages?.find((item) => item.id === savedImageId);
            return savedImage?.image ?? '';
        }
    }

    return resolvedValue;
}

function normalizeSamplingBool(value: unknown): boolean | null {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value !== 0;
    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (!normalized) return null;
        return !['0', 'false', 'off', 'no', 'null', 'undefined'].includes(normalized);
    }
    return null;
}

export function getImageSamplingNearestForField(entity: any, field: string, fallback = false): boolean {
    if (!entity || typeof entity !== 'object' || !field) return !!fallback;

    const useSavedImageKey = `${field}UseSavedImage`;
    const useSavedImage = normalizeSamplingBool(resolveField(entity, useSavedImageKey, entity[useSavedImageKey] ?? false, entity));
    if (useSavedImage) {
        const savedImageIdKey = `${field}SavedImageId`;
        const savedImageIdRaw = resolveField(entity, savedImageIdKey, entity[savedImageIdKey] ?? '', entity);
        const savedImageId = String(savedImageIdRaw ?? '').trim();
        if (!savedImageId) return !!fallback;

        const savedImage = app.savedImages?.find((item: any) => item?.id === savedImageId);
        if (!savedImage) return !!fallback;

        const savedSampling = normalizeSamplingBool(resolveField(savedImage, 'imageSamplingNearest', savedImage.imageSamplingNearest ?? undefined, savedImage));
        if (savedSampling !== null) return savedSampling;

        return !!fallback;
    }

    const fieldSamplingKey = `${field}SamplingNearest`;
    const directSampling = normalizeSamplingBool(resolveField(entity, fieldSamplingKey, entity[fieldSamplingKey] ?? undefined, entity));
    if (directSampling !== null) return directSampling;

    return !!fallback;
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
        resolved[field] = resolveField(source, field, source[field], source);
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
    // Clone so we don't mutate shared styling objects.
    let resolved = { ...(getResolvedEntity(styling) as any) };
    if (ownerEntity && typeof ownerEntity === 'object' && ownerEntity.varExpressions && typeof ownerEntity.varExpressions === 'object') {
        for (const field of Object.keys(ownerEntity.varExpressions)) {
            resolved[field] = resolveField(ownerEntity, field, resolved[field], ownerEntity);
        }
    }

    const imageFields = new Set<string>();
    const collectImageField = (key: string) => {
        if (typeof key !== 'string' || !key.toLowerCase().includes('image')) return;
        if (key.endsWith('UseSavedImage')) {
            imageFields.add(key.substring(0, key.length - 'UseSavedImage'.length));
            return;
        }
        if (key.endsWith('SavedImageId')) {
            imageFields.add(key.substring(0, key.length - 'SavedImageId'.length));
            return;
        }
        imageFields.add(key);
    };

    for (const key of Object.keys(resolved)) collectImageField(key);
    if (resolved.varExpressions && typeof resolved.varExpressions === 'object') {
        for (const key of Object.keys(resolved.varExpressions)) collectImageField(key);
    }

    for (const field of imageFields) {
        if (!field) continue;
        resolved[field] = resolveField(resolved, field, resolved[field], ownerEntity ?? resolved);
    }

    return resolved as T;
}

const RAW_EXPRESSION_PROXY = Symbol('raw_expression_proxy');
const expressionProxyCache = new WeakMap<object, any>();
const expressionStylingProxyCache = new WeakMap<object, WeakMap<object, any>>();

function getResolvedProxyField(target: any, field: string, rawValue: any, ownerEntity?: any) {
    const isImageField = field.toLowerCase().includes('image') && !field.endsWith('UseSavedImage') && !field.endsWith('SavedImageId');

    // Nested styling proxy: allow both styling.varExpressions and owner.varExpressions to override.
    if (ownerEntity && target && typeof target === 'object') {
        if (target.varExpressions && Object.prototype.hasOwnProperty.call(target.varExpressions, field)) {
            return resolveField(target, field, rawValue, ownerEntity);
        }
        if (ownerEntity.varExpressions && Object.prototype.hasOwnProperty.call(ownerEntity.varExpressions, field)) {
            return resolveField(ownerEntity, field, rawValue, ownerEntity);
        }
        if (isImageField) {
            return resolveField(target, field, rawValue, ownerEntity);
        }
        return rawValue;
    }
    if (target && typeof target === 'object' && target.varExpressions && Object.prototype.hasOwnProperty.call(target.varExpressions, field)) {
        return resolveField(target, field, rawValue, target);
    }
    if (isImageField && target && typeof target === 'object') {
        return resolveField(target, field, rawValue, target);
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
            const normalizedExpr = normalizeAltVariableRefSyntax(expr);
            const directVarRef = normalizedExpr.trim().match(/^\{\/([^/]+)\/\}$/) ?? normalizedExpr.trim().match(/^&\/([^/]+)\/&$/);
            if (directVarRef) {
                const variable = getScopedVariable(directVarRef[1], entity);
                const currentValue = entity[field];
                const expectsString =
                    typeof currentValue === 'string'
                    || typeof currentValue === 'undefined'
                    || field.endsWith('SavedImageId');
                if (variable?.varType === 'string' && expectsString) {
                    entity[field] = variable.stringValue ?? '';
                    continue;
                }
            }
            const result = evaluateExpression(normalizedExpr, entity);
            if (!isNaN(result)) {
                entity[field] = result;
            }
        }
    }
}

/**
 * Check all requirement scripts (single + array) for an entity. All must pass.
 */
export function checkAllScriptRequirements(
    entity: { requirementScript?: RequirementScript; requirementScripts?: RequirementScript[] },
    actMap: SvelteMap<string, ActivatedMap> = activatedMap,
    contextEntity?: any,
    resolvingStates: Set<string> = new Set()
): boolean {
    entity = getExpressionProxy(entity);
    const reqContext = typeof contextEntity === 'undefined' ? entity : getExpressionProxy(contextEntity);
    if (entity.requirementScript) {
        if (!checkScriptRequirement(entity.requirementScript, actMap, reqContext, resolvingStates)) return false;
    }
    if (entity.requirementScripts) {
        for (const rs of entity.requirementScripts) {
            if (!checkScriptRequirement(rs, actMap, reqContext, resolvingStates)) return false;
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

export function checkScoreRequirementsAndScripts(score: Score, actMap: SvelteMap<string, ActivatedMap> = activatedMap, contextEntity?: any): boolean {
    const resolvedScore = getExpressionProxy(score) as Score;
    const requireds = Array.isArray((resolvedScore as any).requireds) ? (resolvedScore as any).requireds : [];
    if (!checkRequirements(requireds, actMap)) return false;
    if (resolvedScore.requirementScript && !checkScriptRequirement(resolvedScore.requirementScript, actMap, contextEntity)) return false;
    if (resolvedScore.requirementScripts) {
        for (const script of resolvedScore.requirementScripts) {
            if (!checkScriptRequirement(script, actMap, contextEntity)) return false;
        }
    }
    return true;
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

        const allPass = group.every(score => checkScoreRequirementsAndScripts(score, actMap, localChoice));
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
    const hasDynamicScriptRequirements = (entity: { requirementScript?: RequirementScript; requirementScripts?: RequirementScript[] }) => {
        const singleScript = entity.requirementScript;
        if (singleScript) {
            const isDynamic = !!resolveField(singleScript, 'isDynamic', singleScript.isDynamic ?? false, entity);
            const script = String(resolveField(singleScript, 'script', singleScript.script ?? '', entity) ?? '');
            if (isDynamic && script.trim()) return true;
        }
        return !!entity.requirementScripts?.some((rs) => {
            const isDynamic = !!resolveField(rs, 'isDynamic', rs?.isDynamic ?? false, entity);
            const script = String(resolveField(rs, 'script', rs?.script ?? '', entity) ?? '');
            return !!(isDynamic && script.trim());
        });
    };

    for (const row of getExpressionProxy(app.rows)) {
        for (const choice of row.objects) {
            if (choice.isActive && hasDynamicScriptRequirements(choice)) {
                const passed = checkAllScriptRequirements(choice);
                if (!passed) {
                    // Auto-deselect: use activateObject to properly toggle off
                    activateObject(choice, row, false, { linkedObjects: [] });
                }
            }

            for (const addon of choice.addons ?? []) {
                const selectableAddon = addon as SelectableAddon;
                if (!selectableAddon.isSelectable || !selectableAddon.isActive) continue;
                if (!hasDynamicScriptRequirements(selectableAddon)) continue;

                const addonPassed = checkAllScriptRequirements(selectableAddon, activatedMap, choice);
                if (!addonPassed) {
                    activateObject(selectableAddon, row, false, { linkedObjects: [] });
                }
            }
        }
    }
}

/**
 * Apply a variable modification to a variable
 */
export function applyVariableModification(variable: Variable, mod: VariableModification, contextEntity?: any): void {
    // For expression-backed variables, arithmetic/set/random modifications should apply to the
    // *current evaluated expression result* (using current modified dependency values), not the
    // last stored stale value.
    if (variable.valueExpression?.trim() && !variableExpressionRuntimeOverrides.has(variable)) {
        const currentExprValue = evaluateVariableExpressionBase(variable, contextEntity);
        if (!isNaN(currentExprValue)) {
            applyVariableExpressionResult(variable, currentExprValue);
        }
    }
    const resolvedValue = resolveValue(mod.value, contextEntity);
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
            } else if (variable.varType === 'string') {
                variable.stringValue = `${variable.stringValue ?? ''}${String(resolvedValue ?? '')}`;
            } else if (variable.varType === 'boolean') {
                setBoolFromNumeric(getBoolAsNumber() + Number(resolvedValue ?? 0));
            }
            break;
        case 'subtract':
            if (variable.varType === 'int' || variable.varType === 'float') {
                variable.numValue = (variable.numValue ?? 0) - Number(resolvedValue ?? 0);
                if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
            } else if (variable.varType === 'string') {
                const current = String(variable.stringValue ?? '');
                const removeCount = String(resolvedValue ?? '').length;
                variable.stringValue = removeCount <= 0
                    ? current
                    : current.slice(0, Math.max(0, current.length - removeCount));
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
            if (typeof mod.resolvedRandomValue === 'number' && Number.isFinite(mod.resolvedRandomValue)) {
                if (variable.varType === 'int' || variable.varType === 'float') {
                    variable.numValue = Number(mod.resolvedRandomValue);
                    if (variable.varType === 'int') variable.numValue = Math.floor(variable.numValue);
                } else if (variable.varType === 'boolean') {
                    setBoolFromNumeric(Number(mod.resolvedRandomValue));
                }
                break;
            }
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
    syncVariableExpressionRuntimeOverride(variable, contextEntity);
}

function setTempScoreDelta(tmpScores: TempScore | undefined, pointId: string, delta: number) {
    if (!tmpScores || delta === 0) return;
    const current = tmpScores.get(pointId) ?? 0;
    tmpScores.set(pointId, current + delta);
}

function normalizeVariableRandomBound(value: unknown, fallback: number): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function getFrozenVariableRandomValue(mod: VariableModification, variable?: Variable): number {
    const min = normalizeVariableRandomBound(mod.randomMin, 0);
    const max = normalizeVariableRandomBound(mod.randomMax, min);
    const low = Math.min(min, max);
    const high = Math.max(min, max);

    if (variable?.varType === 'boolean') {
        const lowInt = Math.ceil(low);
        const highInt = Math.floor(high);
        if (highInt < lowInt) return lowInt;
        return Math.floor(Math.random() * (highInt - lowInt + 1)) + lowInt;
    }

    if (variable?.varType === 'int') {
        const rand = Math.random() * (high - low) + low;
        return Math.floor(rand);
    }

    return Math.random() * (high - low) + low;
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
    point?: PointType,
    contextEntity?: any
): number | string {
    if (resolveField(mod as any, 'randomIsOn', mod.randomIsOn ?? false, contextEntity)) {
        if (variable?.varType === 'string') {
            const values = (mod.randomValues ?? []).filter((value) => value !== '');
            if (values.length === 0) return String(mod.value ?? '');
            const index = Math.floor(Math.random() * values.length);
            return values[index];
        }
        const minValue = Number(resolveField(mod as any, 'randomMin', mod.randomMin ?? 0, contextEntity));
        const maxValue = Number(resolveField(mod as any, 'randomMax', mod.randomMax ?? minValue, contextEntity));
        const allowFloat = point?.allowFloat || variable?.varType === 'float';
        return getBatchRandomNumericValue(minValue, maxValue, !!allowFloat);
    }
    const fallbackValue = typeof mod.value !== 'undefined' ? mod.value : variable?.varType === 'string' ? '' : 0;
    return resolveField(mod as any, 'value', fallbackValue, contextEntity);
}

function applyPointTypeBatchModification(point: PointType, mod: BatchVariableModification, tmpScores?: TempScore, contextEntity?: any): boolean {
    const oldValue = point.startingSum ?? 0;
    const resolvedValue = Number(resolveBatchModificationValue(mod, undefined, point, contextEntity) ?? 0);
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

type SingleBatchApplyResult = {
    applied: boolean,
    adjustedTrackedBaseline: boolean
};

function snapshotToNumber(snapshot: VariableRuntimeOverrideValue): number {
    if (snapshot.kind === 'number') return snapshot.value;
    if (snapshot.kind === 'boolean') return snapshot.value ? 1 : 0;
    const parsed = Number(snapshot.value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}

function coerceValueToBoolean(value: unknown): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return Number.isFinite(value) && value !== 0;
    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (normalized === 'true') return true;
        if (normalized === 'false' || normalized === '') return false;
        const parsed = Number(normalized);
        return Number.isFinite(parsed) && parsed !== 0;
    }
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) && parsed !== 0;
}

function applyBatchModificationToTrackedVariableBaseline(
    mod: BatchVariableModification,
    lookup: ScopedVariableLookup,
    contextEntity?: any
): boolean {
    const snapshot = variableModificationBaseValues.get(lookup.key);
    if (!snapshot) return false;

    const variable = lookup.variable;
    const resolvedValue = resolveBatchModificationValue(mod, variable, undefined, contextEntity);
    const operation: VariableModification['operation'] =
        variable.varType === 'string'
            ? (mod.operation === 'add' || mod.operation === 'subtract' || mod.operation === 'set' ? mod.operation : 'set')
            : mod.operation;

    if (variable.varType === 'string') {
        const current = snapshot.kind === 'string' ? snapshot.value : String(snapshotToNumber(snapshot));
        let next = current;
        if (operation === 'add') {
            next = `${current}${String(resolvedValue ?? '')}`;
        } else if (operation === 'subtract') {
            const removeCount = String(resolvedValue ?? '').length;
            next = removeCount <= 0 ? current : current.slice(0, Math.max(0, current.length - removeCount));
        } else {
            next = String(resolvedValue ?? '');
        }
        variableModificationBaseValues.set(lookup.key, { kind: 'string', value: next });
        return true;
    }

    if (variable.varType === 'boolean') {
        let current = snapshotToNumber(snapshot);
        if (operation === 'add') {
            current += Number(resolvedValue ?? 0);
        } else if (operation === 'subtract') {
            current -= Number(resolvedValue ?? 0);
        } else if (operation === 'multiply') {
            current *= Number(resolvedValue ?? 1);
        } else if (operation === 'divide') {
            const divisor = Number(resolvedValue ?? 1);
            if (divisor !== 0) current /= divisor;
        } else {
            variableModificationBaseValues.set(lookup.key, { kind: 'boolean', value: coerceValueToBoolean(resolvedValue) });
            return true;
        }
        variableModificationBaseValues.set(lookup.key, { kind: 'boolean', value: Number.isFinite(current) && current !== 0 });
        return true;
    }

    let nextValue = snapshotToNumber(snapshot);
    if (operation === 'add') {
        nextValue += Number(resolvedValue ?? 0);
    } else if (operation === 'subtract') {
        nextValue -= Number(resolvedValue ?? 0);
    } else if (operation === 'multiply') {
        nextValue *= Number(resolvedValue ?? 1);
    } else if (operation === 'divide') {
        const divisor = Number(resolvedValue ?? 1);
        if (divisor !== 0) nextValue /= divisor;
    } else {
        nextValue = Number(resolvedValue ?? 0);
    }
    if (!Number.isFinite(nextValue)) nextValue = 0;
    if (variable.varType === 'int') nextValue = Math.floor(nextValue);

    variableModificationBaseValues.set(lookup.key, { kind: 'number', value: nextValue });
    return true;
}

function applySingleBatchModification(mod: BatchVariableModification, tmpScores?: TempScore, contextEntity?: any): SingleBatchApplyResult {
    if (!mod.targetId) return { applied: false, adjustedTrackedBaseline: false };

    if (mod.targetType === 'point') {
        const point = pointTypeMap.get(mod.targetId);
        if (!point) return { applied: false, adjustedTrackedBaseline: false };
        return { applied: applyPointTypeBatchModification(point, mod, tmpScores, contextEntity), adjustedTrackedBaseline: false };
    }

    const variableLookup = getScopedVariableLookup(mod.targetId, contextEntity);
    if (!variableLookup) return { applied: false, adjustedTrackedBaseline: false };
    const variable = variableLookup.variable;

    if (applyBatchModificationToTrackedVariableBaseline(mod, variableLookup, contextEntity)) {
        return { applied: true, adjustedTrackedBaseline: true };
    }

    const resolvedValue = resolveBatchModificationValue(mod, variable, undefined, contextEntity);
    const operation: VariableModification['operation'] =
        variable.varType === 'string'
            ? (mod.operation === 'add' || mod.operation === 'subtract' || mod.operation === 'set' ? mod.operation : 'set')
            : mod.operation;
    applyVariableModification(variable, {
        variableId: variable.id,
        operation,
        value: resolvedValue
    }, contextEntity);
    return { applied: true, adjustedTrackedBaseline: false };
}

function getBatchGroupsInApplyOrder(
    batchIds: string[] | undefined,
    randomIsOn?: boolean,
    randomCount?: number,
    contextEntity?: any
): ResolvedBatchGroup[] {
    if (!batchIds || batchIds.length === 0) {
        return [];
    }
    // Batch IDs can come from local row/global groups, but variable resolution inside the
    // batch should always prioritize the caller scope (choice/addon -> row -> global).
    const resolvedContext = contextEntity;

    if (!randomIsOn) {
        const groups: ResolvedBatchGroup[] = [];
        for (let i = 0; i < batchIds.length; i++) {
            const lookup = getScopedBatchGroupLookup(batchIds[i], contextEntity);
            if (lookup?.group) groups.push({ group: lookup.group, contextEntity: resolvedContext });
        }
        return groups;
    }

    const pickCount = Math.max(0, Math.min(batchIds.length, Math.floor(randomCount ?? 0)));
    if (pickCount === 0) return [];

    const chosenIndexes = new Set<number>();
    while (chosenIndexes.size < pickCount) {
        chosenIndexes.add(Math.floor(Math.random() * batchIds.length));
    }

    const groups: ResolvedBatchGroup[] = [];
    for (let i = 0; i < batchIds.length; i++) {
        if (!chosenIndexes.has(i)) continue;
        const lookup = getScopedBatchGroupLookup(batchIds[i], contextEntity);
        if (lookup?.group) groups.push({ group: lookup.group, contextEntity: resolvedContext });
    }
    return groups;
}

type ApplyBatchModificationListOptions = {
    allowDelay?: boolean
};

function cloneBatchVariableModificationGroup(group: BatchVariableModificationGroup): BatchVariableModificationGroup {
    return {
        id: group.id,
        category: group.category,
        delayMs: group.delayMs,
        modifications: Array.isArray(group.modifications)
            ? group.modifications.map((mod) => ({
                ...mod,
                randomValues: Array.isArray(mod.randomValues) ? [...mod.randomValues] : mod.randomValues,
                varExpressions: mod.varExpressions ? { ...mod.varExpressions } : mod.varExpressions
            }))
            : []
    };
}

function applyResolvedBatchGroup(group: BatchVariableModificationGroup, contextEntity?: any, tmpScores?: TempScore): boolean {
    if (!group || !Array.isArray(group.modifications) || group.modifications.length === 0) return false;
    let groupApplied = false;
    let adjustedTrackedBaseline = false;
    for (let i = 0; i < group.modifications.length; i++) {
        const result = applySingleBatchModification(group.modifications[i], tmpScores, contextEntity);
        if (result.applied) groupApplied = true;
        if (result.adjustedTrackedBaseline) adjustedTrackedBaseline = true;
    }
    if (adjustedTrackedBaseline) recalculateVariableModificationsState();
    return groupApplied;
}

function scheduleDelayedBatchGroupApplication(
    resolvedGroup: ResolvedBatchGroup,
    delayMs: number
): void {
    if (delayMs <= 0) return;

    const pending: PendingBatchModificationTimer = {
        group: cloneBatchVariableModificationGroup(resolvedGroup.group),
        contextEntity: resolvedGroup.contextEntity,
        applyAt: Date.now() + delayMs,
        sequence: nextPendingTimerSequence(),
        timerId: 0
    };

    pending.timerId = window.setTimeout(() => {
        const index = pendingBatchModificationTimers.indexOf(pending);
        if (index !== -1) pendingBatchModificationTimers.splice(index, 1);
        applyResolvedBatchGroup(pending.group, pending.contextEntity);
        checkDynamicRequirements();
    }, delayMs);

    pendingBatchModificationTimers.push(pending);
}

export function applyBatchModificationList(
    batchIds: string[] | undefined,
    randomIsOn?: boolean,
    randomCount?: number,
    tmpScores?: TempScore,
    contextEntity?: any,
    options?: ApplyBatchModificationListOptions
): number {
    const groups = getBatchGroupsInApplyOrder(batchIds, randomIsOn, randomCount, contextEntity);
    let appliedGroups = 0;

    for (let i = 0; i < groups.length; i++) {
        const group = groups[i];
        const delayMs = normalizeModificationDelayMs(group.group.delayMs);
        if (options?.allowDelay && delayMs > 0) {
            scheduleDelayedBatchGroupApplication(group, delayMs);
            appliedGroups++;
            continue;
        }
        if (applyResolvedBatchGroup(group.group, group.contextEntity, tmpScores)) {
            appliedGroups++;
        }
    }

    return appliedGroups;
}

function getInverseVariableOperation(operation: VariableModification['operation']): VariableModification['operation'] | null {
    switch (operation) {
        case 'add':
            return 'subtract';
        case 'subtract':
            return 'add';
        case 'multiply':
            return 'divide';
        case 'divide':
            return 'multiply';
        default:
            return null;
    }
}

function applyInverseVariableModificationDefinition(mod: VariableModification, contextEntity?: any): boolean {
    if (!mod?.variableId) return false;
    const variable = getScopedVariable(mod.variableId, contextEntity);
    if (!variable) return false;
    const inverseOperation = getInverseVariableOperation(mod.operation);
    if (!inverseOperation) return false;
    applyVariableModification(variable, { ...mod, operation: inverseOperation }, contextEntity);
    return true;
}

function applyInverseBatchVariableModification(mod: BatchVariableModification, contextEntity?: any): boolean {
    if (!mod?.targetId || mod.targetType !== 'variable') return false;
    if (resolveField(mod as any, 'randomIsOn', mod.randomIsOn ?? false, contextEntity)) return false;
    const variable = getScopedVariable(mod.targetId, contextEntity);
    if (!variable) return false;

    const resolvedValue = resolveBatchModificationValue(mod, variable, undefined, contextEntity);
    const inverseOperation = getInverseVariableOperation(mod.operation as VariableModification['operation']);
    if (!inverseOperation) return false;

    applyVariableModification(variable, {
        variableId: variable.id,
        operation: inverseOperation,
        value: resolvedValue
    }, contextEntity);
    return true;
}

function unapplyLoadedBatchVariableModifications(
    batchIds: string[] | undefined,
    randomIsOn?: boolean,
    randomCount?: number,
    repeatCount: number = 1,
    contextEntity?: any
): void {
    if (!batchIds || batchIds.length === 0) return;
    if (repeatCount <= 0) return;
    // Randomly-selected groups cannot be deterministically inverted from serialized runtime state.
    if (randomIsOn) return;

    const groups = getBatchGroupsInApplyOrder(batchIds, false, randomCount, contextEntity);
    if (groups.length === 0) return;

    for (let repeat = 0; repeat < repeatCount; repeat++) {
        for (let i = groups.length - 1; i >= 0; i--) {
            const group = groups[i];
            for (let j = group.group.modifications.length - 1; j >= 0; j--) {
                applyInverseBatchVariableModification(group.group.modifications[j], group.contextEntity);
            }
        }
    }
}

function parseActivatedChoiceEntry(entry: string): { choice: Choice | SelectableAddon; multiple: number } | null {
    if (!entry || entry.includes('/RP#') || entry.includes('/RB#')) return null;
    const rawChoiceData = entry.split(/\/(IMG|WORD|RND|RS)#/)[0];
    const parts = rawChoiceData.split('/ON#');
    const id = parts[0]?.trim() ?? '';
    if (id === '') return null;

    const cMap = choiceMap.get(id);
    if (!cMap) return null;

    const parsedMultiple = Number.parseInt(parts[1] ?? '0', 10);
    return {
        choice: cMap.choice,
        multiple: Number.isFinite(parsedMultiple) ? parsedMultiple : 0
    };
}

function getActivatedChoiceApplyCount(localChoice: Choice | SelectableAddon, multiple: number): number {
    if (localChoice.isSelectableMultiple && localChoice.isMultipleUseVariable) {
        return Math.max(0, Math.abs(Math.trunc(multiple)));
    }
    return 1;
}

function unapplySerializedSelectionVariableEffects(activatedEntries: string[]): void {
    if (!Array.isArray(activatedEntries) || activatedEntries.length === 0) return;

    for (let i = 0; i < activatedEntries.length; i++) {
        const parsed = parseActivatedChoiceEntry(activatedEntries[i]);
        if (!parsed) continue;

        const localChoice = parsed.choice;
        const applyCount = getActivatedChoiceApplyCount(localChoice, parsed.multiple);
        if (applyCount <= 0) continue;

        if (Array.isArray(localChoice.variableModifications)) {
            for (let j = localChoice.variableModifications.length - 1; j >= 0; j--) {
                // Direct variable modifications apply once when the source transitions inactive -> active.
                applyInverseVariableModificationDefinition(localChoice.variableModifications[j], localChoice);
            }
        }

        // Batch modifications apply on each incremental selectable-multiple activation step.
        unapplyLoadedBatchVariableModifications(
            localChoice.batchModificationIds,
            localChoice.batchModificationsRandomIsOn,
            localChoice.batchModificationsRandomCount,
            applyCount,
            localChoice
        );
    }
}

function clearVariableModificationRuntimeState(resetValues: boolean): void {
    clearPendingModificationTimers();
    if (resetValues) {
        for (const [variableKey, snapshot] of variableModificationBaseValues) {
            const variable = getVariableFromScopedRuntimeKey(variableKey);
            if (!variable) continue;
            applyVariableSnapshotValue(variable, snapshot);
        }
    }
    activeVariableModificationEvents.splice(0);
    variableModificationBaseValues.clear();
    variableExpressionRuntimeOverrides.clear();
    if (resetValues) {
        resolveVariableExpressionsInternal(false);
    }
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

function applyRandomInitToVariable(variable: Variable, contextEntity?: any): void {
    // Expression-backed variables compute from their expression value, so random init does not apply.
    if (variable.valueExpression && variable.valueExpression.trim() !== '') return;
    if (!variable.isRandomInit) return;

    if (variable.varType === 'int' || variable.varType === 'float') {
        const resolvedVariable = getExpressionProxy(variable, contextEntity) as Variable;
        let min = Number((resolvedVariable as any).randomMinValue ?? 0);
        let max = Number((resolvedVariable as any).randomMaxValue ?? 100);
        if (!Number.isFinite(min)) min = 0;
        if (!Number.isFinite(max)) max = 100;
        if (max < min) [min, max] = [max, min];
        const rand = Math.random() * (max - min) + min;
        variable.numValue = variable.varType === 'int' ? Math.floor(rand) : rand;
        return;
    }

    if (variable.varType === 'boolean') {
        variable.boolValue = Math.random() < 0.5;
        variable.isTrue = variable.boolValue;
        return;
    }

    if (variable.varType === 'string') {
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

function forEachLocalVariable(callback: (variable: Variable, contextEntity: Row | Choice) => void): void {
    const rows = [...app.rows, ...app.backpack];
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowVariables = getLocalVariables(row);
        for (let j = 0; j < rowVariables.length; j++) {
            callback(rowVariables[j], row);
        }
        for (let j = 0; j < row.objects.length; j++) {
            const choice = row.objects[j];
            const choiceVariables = getLocalVariables(choice);
            for (let k = 0; k < choiceVariables.length; k++) {
                callback(choiceVariables[k], choice);
            }
        }
    }
}

function applyRandomVariableInit(): void {
    for (const [, variable] of variableMap) {
        applyRandomInitToVariable(variable);
    }
    forEachLocalVariable((variable, contextEntity) => {
        applyRandomInitToVariable(variable, contextEntity);
    });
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
            if (preserveRuntimeOverrides && variableExpressionRuntimeOverrides.has(variable)) continue;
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
    const affectedVariableKeys = new Set<string>();
    for (const event of activeVariableModificationEvents) {
        for (const mod of event.mods) {
            if (!mod.variableId) continue;
            const lookup = getScopedVariableLookup(mod.variableId, event.source);
            if (lookup?.key) affectedVariableKeys.add(lookup.key);
        }
    }
    // Restore direct-modified variables back to their original baseline before replay.
    // Expression-backed variables are restored by expression resolution, not snapshots.
    for (const [variableKey, snapshot] of Array.from(variableModificationBaseValues.entries())) {
        const variable = getVariableFromScopedRuntimeKey(variableKey);
        if (!variable) {
            variableModificationBaseValues.delete(variableKey);
            continue;
        }
        // Always restore normal-value variables to their captured baseline before replay.
        // This also fixes the "last deselect" case (no active modifiers left).
        if (!variable.valueExpression?.trim()) {
            applyVariableSnapshotValue(variable, snapshot);
        }
        if (!affectedVariableKeys.has(variableKey)) {
            variableModificationBaseValues.delete(variableKey);
        }
    }
    // Recompute expression variables from their base expressions, clearing prior runtime overrides.
    resolveVariableExpressionsInternal(false);
    const processedExpressionVariableMods: Array<{ variable: Variable; mod: VariableModification; source: Choice | SelectableAddon }> = [];
    const refreshExpressionVariablesPreservingProcessedExprMods = () => {
        // Recompute all expression variables from current dependency values...
        resolveVariableExpressionsInternal(false);
        // ...then re-apply previously processed direct mods on expression-backed variables.
        for (const item of processedExpressionVariableMods) {
            applyVariableModification(item.variable, item.mod, item.source);
        }
    };
    // Replay all currently active variable-modification events in application order.
    for (const event of activeVariableModificationEvents) {
        for (const mod of event.mods) {
            const variable = getScopedVariable(mod.variableId, event.source);
            if (typeof variable !== 'undefined') {
                const isExpressionBacked = !!variable.valueExpression?.trim();
                applyVariableModification(variable, mod, event.source);
                if (isExpressionBacked) {
                    processedExpressionVariableMods.push({ variable, mod, source: event.source });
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

function getVariableModificationSourceId(source: Choice | SelectableAddon | undefined): string {
    const id = source?.id;
    return typeof id === 'string' ? id : '';
}

function isSameVariableModificationSource(
    left: Choice | SelectableAddon | undefined,
    right: Choice | SelectableAddon | undefined
): boolean {
    if (left === right) return true;
    const leftId = getVariableModificationSourceId(left);
    const rightId = getVariableModificationSourceId(right);
    return leftId !== '' && leftId === rightId;
}

function clearPendingVariableModificationTimersForSource(source: Choice | SelectableAddon): void {
    const sourceId = getVariableModificationSourceId(source);
    if (!sourceId) return;
    for (let i = pendingVariableModificationTimers.length - 1; i >= 0; i--) {
        const pending = pendingVariableModificationTimers[i];
        if (pending.sourceId !== sourceId) continue;
        window.clearTimeout(pending.timerId);
        pendingVariableModificationTimers.splice(i, 1);
    }
}

function applyVariableModificationEvent(source: Choice | SelectableAddon, mods: VariableModification[]): void {
    if (!mods || mods.length === 0) return;
    const eventMods: VariableModification[] = [];
    for (let i = 0; i < mods.length; i++) {
        const mod = mods[i];
        const variableLookup = getScopedVariableLookup(mod.variableId, source);
        if (variableLookup && !variableModificationBaseValues.has(variableLookup.key)) {
            variableModificationBaseValues.set(variableLookup.key, getVariableRuntimeOverrideValue(variableLookup.variable));
        }
        const eventMod: VariableModification = { ...mod };
        if (eventMod.operation === 'random') {
            eventMod.resolvedRandomValue = getFrozenVariableRandomValue(eventMod, variableLookup?.variable);
        } else if (typeof eventMod.resolvedRandomValue !== 'undefined') {
            delete eventMod.resolvedRandomValue;
        }
        eventMods.push(eventMod);
    }
    activeVariableModificationEvents.push({
        source,
        mods: eventMods
    });
}

function scheduleDelayedVariableModificationEvent(
    source: Choice | SelectableAddon,
    mods: VariableModification[],
    delayMs: number
): void {
    if (!mods || mods.length === 0 || delayMs <= 0) return;

    const pending: PendingVariableModificationTimer = {
        source,
        sourceId: getVariableModificationSourceId(source),
        applyAt: Date.now() + delayMs,
        sequence: nextPendingTimerSequence(),
        mods: mods.map((mod) => ({ ...mod })),
        timerId: 0
    };

    pending.timerId = window.setTimeout(() => {
        const index = pendingVariableModificationTimers.indexOf(pending);
        if (index !== -1) pendingVariableModificationTimers.splice(index, 1);
        applyVariableModificationEvent(pending.source, pending.mods);
        recalculateVariableModificationsState();
    }, delayMs);

    pendingVariableModificationTimers.push(pending);
}

function processVariableModifications(choice: Choice | SelectableAddon, isDeselect: boolean, forceImmediate: boolean = false): void {
    const modifications = Array.isArray(choice.variableModifications) ? choice.variableModifications : [];
    if (!isDeselect && modifications.length === 0) return;
    clearPendingVariableModificationTimersForSource(choice);
    if (isDeselect) {
        for (let i = activeVariableModificationEvents.length - 1; i >= 0; i--) {
            if (isSameVariableModificationSource(activeVariableModificationEvents[i].source, choice)) {
                activeVariableModificationEvents.splice(i, 1);
            }
        }
    } else {
        // Avoid duplicate events when the same choice/addon reference differs across load/UI proxies.
        for (let i = activeVariableModificationEvents.length - 1; i >= 0; i--) {
            if (isSameVariableModificationSource(activeVariableModificationEvents[i].source, choice)) {
                activeVariableModificationEvents.splice(i, 1);
            }
        }
        const immediateMods: VariableModification[] = [];
        const delayedModsByMs = new Map<number, VariableModification[]>();
        for (let i = 0; i < modifications.length; i++) {
            const mod = modifications[i];
            const delayMs = forceImmediate ? 0 : normalizeModificationDelayMs(mod.delayMs);
            if (delayMs <= 0) {
                immediateMods.push(mod);
                continue;
            }
            const existing = delayedModsByMs.get(delayMs);
            if (existing) {
                existing.push(mod);
            } else {
                delayedModsByMs.set(delayMs, [mod]);
            }
        }
        if (immediateMods.length > 0) {
            applyVariableModificationEvent(choice, immediateMods);
        }
        if (delayedModsByMs.size > 0) {
            const sortedDelayGroups = Array.from(delayedModsByMs.entries()).sort((a, b) => a[0] - b[0]);
            for (let i = 0; i < sortedDelayGroups.length; i++) {
                const [delayMs, mods] = sortedDelayGroups[i];
                scheduleDelayedVariableModificationEvent(choice, mods, delayMs);
            }
        }
    }
    recalculateVariableModificationsState();
}
export function getStyling(prop: string, row?: Row, choice?: Choice, includeGlobalFallback = true) {
    const hasResolvedProp = (entity: any) => {
        if (!entity || (typeof entity !== 'object' && typeof entity !== 'function')) {
            return !!resolveField(entity, prop, entity?.[prop]);
        }
        const epoch = getStylingResolveCacheEpoch();
        let entityCache = stylingResolvedPropCache.get(entity);
        if (!entityCache) {
            entityCache = new Map<string, { epoch: number; result: boolean }>();
            stylingResolvedPropCache.set(entity, entityCache);
        }
        const cached = entityCache.get(prop);
        if (cached && cached.epoch === epoch) {
            return cached.result;
        }
        const result = !!resolveField(entity, prop, entity[prop]);
        entityCache.set(prop, { epoch, result });
        return result;
    };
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
    if (includeGlobalFallback) {
        return getExpressionProxy(app.styling, app);
    }
    return undefined as any;
}

let stylingResolveCacheEpoch = 0;
let stylingResolveCacheScheduled = false;
const stylingResolvedPropCache = new WeakMap<object, Map<string, { epoch: number; result: boolean }>>();

function getStylingResolveCacheEpoch(): number {
    if (!stylingResolveCacheScheduled) {
        stylingResolveCacheScheduled = true;
        const bumpEpoch = () => {
            stylingResolveCacheEpoch += 1;
            stylingResolveCacheScheduled = false;
        };
        if (typeof queueMicrotask === 'function') {
            queueMicrotask(bumpEpoch);
        } else {
            Promise.resolve().then(bumpEpoch);
        }
    }
    return stylingResolveCacheEpoch;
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
export function extractYouTubeVideoId(raw: unknown): string {
    const value = String(raw ?? '').trim();
    if (!value) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(value)) return value;
    try {
        const parsed = new URL(value);
        const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
        if (host === 'youtu.be') {
            const seg = parsed.pathname.split('/').filter(Boolean)[0] || '';
            return /^[A-Za-z0-9_-]{11}$/.test(seg) ? seg : '';
        }
        if (host.endsWith('youtube.com')) {
            const fromQuery = parsed.searchParams.get('v') || '';
            if (/^[A-Za-z0-9_-]{11}$/.test(fromQuery)) return fromQuery;
            const parts = parsed.pathname.split('/').filter(Boolean);
            for (let i = 0; i < parts.length; i += 1) {
                if ((parts[i] === 'embed' || parts[i] === 'shorts' || parts[i] === 'live') && parts[i + 1]) {
                    const next = parts[i + 1];
                    if (/^[A-Za-z0-9_-]{11}$/.test(next)) return next;
                }
            }
        }
    } catch (_error) {
        const fallback = value.match(/(?:v=|\/)([A-Za-z0-9_-]{11})(?:[?&/]|$)/);
        return fallback?.[1] || '';
    }
    return '';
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
            const keysToMultiply = ['addonBorderRadiusTopLeft', 'addonBorderRadiusTopRight', 'addonBorderRadiusBottomLeft', 'addonBorderRadiusBottomRight', 'addonImgBorderRadiusTopLeft', 'addonImgBorderRadiusTopRight', 'addonImgBorderRadiusBottomLeft', 'addonImgBorderRadiusBottomRight', 'objectBorderRadiusTopLeft', 'objectBorderRadiusTopRight', 'objectBorderRadiusBottomLeft', 'objectBorderRadiusBottomRight', 'objectImgBorderRadiusTopLeft', 'objectImgBorderRadiusTopRight', 'objectImgBorderRadiusBottomLeft', 'objectImgBorderRadiusBottomRight', 'rowBorderRadiusTopLeft', 'rowBorderRadiusTopRight', 'rowBorderRadiusBottomLeft', 'rowBorderRadiusBottomRight', 'rowContainerBorderRadiusTopLeft', 'rowContainerBorderRadiusTopRight', 'rowContainerBorderRadiusBottomLeft', 'rowContainerBorderRadiusBottomRight', 'rowImgBorderRadiusTopLeft', 'rowImgBorderRadiusTopRight', 'rowImgBorderRadiusBottomLeft', 'rowImgBorderRadiusBottomRight']
            
            for (let i = 0; i < keysToMultiply.length; i++) {
                const key = keysToMultiply[i];
                if (typeof styling[key] !== 'undefined') {
                    styling[key] = styling[key] * 10;
                }
            }
        }
        
        const keysToChange = ['selFilterBgColor', 'selFilterBorderColor', 'selFilterCTitleColor', 'selFilterCTextColor', 'selFilterATitleColor', 'selFilterATextColor', 'selFilterSTextColor', 'reqFilterBgColor', 'reqFilterBorderColor', 'reqFilterCTitleColor', 'reqFilterCTextColor', 'reqFilterATitleColor', 'reqFilterATextColor', 'reqFilterSTextColor', 'rowTitleColor', 'rowTextColor', 'objectTitleColor', 'objectTextColor', 'addonTitleColor', 'addonTextColor', 'scoreTextColor', 'objectImgBorderColor', 'rowImgBorderColor', 'addonImgBorderColor', 'backgroundColor', 'rowBgColor', 'objectBgColor', 'objectDropShadowColor', 'objectBorderColor', 'rowDropShadowColor', 'rowBorderColor', 'addonDropShadowColor', 'addonBorderColor', 'addonBgColor', 'barTextColor', 'barIconColor', 'barBackgroundColor', 'backpackBgColor', 'barPointNeg', 'barPointPos', 'loadingPageBgColor', 'loadingPageBgVignetteColor', 'loadingPageWidgetBorderColor', 'loadingPageWidgetBgColor', 'loadingPageWidgetTextColor', 'loadingPageWidgetSpinnerColor', 'loadingPageWidgetShadowColor', 'loadingPageProgressTrackColor', 'loadingPageProgressFillColor', 'loadingPageProgressTextColor'];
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

const legacyUnmigratedChoiceKeys = [
    'discountOther', 'discountLowLimitIsOn', 'discountLowLimit', 'discountShow', 'replaceScoreText', 'hideScoreValue', 'hideScoreIcon', 'discountBeforeText', 'discountAfterText',
    'isDisChoices', 'discountRows', 'discountChoices', 'discountGroups', 'discountPointTypes', 'discountOperator', 'discountValue', 'stackableDiscount', 'useDiscountCount', 'discountCount',
    'numDiscountChoices', 'appliedDisChoices',
    'changeWidth', 'changeWidthList', 'changeToThisWidth', 'defaultWidth', 'widthStack'
] as const;

function cleanLegacyChoiceFields(choiceLike: any): number {
    if (!choiceLike || typeof choiceLike !== 'object') return 0;
    let removed = removeObjectKeys(choiceLike, legacyUnmigratedChoiceKeys);
    if (choiceLike.varExpressions && typeof choiceLike.varExpressions === 'object') {
        removed += removeObjectKeys(choiceLike.varExpressions, legacyUnmigratedChoiceKeys);
    }
    if (choiceLike.styling && typeof choiceLike.styling === 'object') {
        removed += cleanupLegacyObjectGradientFields(choiceLike.styling);
    }
    return removed;
}

function cleanLegacyRowFields(rowLike: any): number {
    if (!rowLike || typeof rowLike !== 'object') return 0;
    let removed = 0;
    if (rowLike.styling && typeof rowLike.styling === 'object') {
        removed += cleanupLegacyObjectGradientFields(rowLike.styling);
    }
    return removed;
}

export function cleanUnknownChoiceFields(choice: Choice): number {
    return cleanLegacyChoiceFields(choice);
}

export function cleanUnknownRowFields(row: Row): number {
    return cleanLegacyRowFields(row);
}

export function cleanUnknownChoicesInRow(row: Row): number {
    if (!row || !Array.isArray(row.objects)) return 0;
    let removed = 0;
    for (let i = 0; i < row.objects.length; i++) {
        removed += cleanLegacyChoiceFields(row.objects[i]);
    }
    return removed;
}

export function cleanUnknownFieldsGlobally(): number {
    let removed = 0;
    const cleanRows = (rows: Row[] | undefined) => {
        if (!Array.isArray(rows)) return;
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            removed += cleanLegacyRowFields(row);
            if (!row || !Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j++) {
                removed += cleanLegacyChoiceFields(row.objects[j]);
            }
        }
    };
    cleanRows(app.rows);
    cleanRows(app.backpack);
    if (app.styling && typeof app.styling === 'object') {
        removed += cleanupLegacyObjectGradientFields(app.styling);
    }
    return removed;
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
                        const minValue = evaluateExpression(score.expMinValue, localChoice);
                        const maxValue = evaluateExpression(score.expMaxValue, localChoice);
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
                        score.value = evaluateExpression(score.expValue, localChoice);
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
                scoreVal = scoreVal * (choiceMultipleSelectionCount(localChoice) + 1);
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
                if (choiceIsSelectOnce(addon)) return false;
                
                if (choiceIsSelectableMultiple(addon) && addon.isMultipleUseVariable) {
                    const pNum = choiceMultipleUseValue(addon);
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
    clearVariableModificationRuntimeState(true);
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
                const variable = getScopedVariable(cChoice.changedVariables[i], cChoice);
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
        if (cChoice.textfieldIsOn) {
            applyTextInputDeselectValue(cChoice);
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
        cChoice.multipleUseVariable = choiceMultipleMinStop(cChoice);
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

function resolveEntityBooleanField(entity: any, field: string, fallback = false): boolean {
    const resolved = resolveField(entity, field, fallback, entity);
    if (typeof resolved === 'boolean') return resolved;
    if (typeof resolved === 'number') return resolved !== 0;
    if (typeof resolved === 'string') {
        const normalized = resolved.trim().toLowerCase();
        if (!normalized) return false;
        return !['0', 'false', 'off', 'no', 'null', 'undefined'].includes(normalized);
    }
    return !!resolved;
}

function resolveEntityNumberField(entity: any, field: string, fallback = 0): number {
    const resolved = resolveField(entity, field, fallback, entity);
    const numeric = Number(resolved);
    return Number.isFinite(numeric) ? numeric : fallback;
}

function rowAllowedChoices(localRow: Row): number {
    return resolveEntityNumberField(localRow as any, 'allowedChoices', Number(localRow.allowedChoices ?? -1));
}

function rowCurrentChoices(localRow: Row): number {
    return resolveEntityNumberField(localRow as any, 'currentChoices', Number(localRow.currentChoices ?? 0));
}

function rowIsInfoRow(localRow: Row): boolean {
    return resolveEntityBooleanField(localRow as any, 'isInfoRow', !!localRow.isInfoRow);
}

function choiceIsNotSelectable(localChoice: Choice | SelectableAddon): boolean {
    return resolveEntityBooleanField(localChoice as any, 'isNotSelectable', !!localChoice.isNotSelectable);
}

function choiceIsSelectOnce(localChoice: Choice | SelectableAddon): boolean {
    return resolveEntityBooleanField(localChoice as any, 'selectOnce', !!localChoice.selectOnce);
}

function choiceIsSelectableMultiple(localChoice: Choice | SelectableAddon): boolean {
    return resolveEntityBooleanField(localChoice as any, 'isSelectableMultiple', !!localChoice.isSelectableMultiple);
}

function getChoiceMultipleRange(localChoice: Choice | SelectableAddon): { min: number, max: number } {
    const rawMin = resolveEntityNumberField(localChoice as any, 'numMultipleTimesMinus', Number(localChoice.numMultipleTimesMinus ?? 0));
    const min = Number.isFinite(rawMin) ? Math.trunc(rawMin) : 0;
    const rawMax = resolveEntityNumberField(localChoice as any, 'numMultipleTimesPluss', Number(localChoice.numMultipleTimesPluss ?? min));
    const max = Number.isFinite(rawMax) ? Math.trunc(rawMax) : min;
    return { min, max: Math.max(min, max) };
}

function choiceMultipleMinStop(localChoice: Choice | SelectableAddon): number {
    return getChoiceMultipleRange(localChoice).min;
}

function choiceMultipleMaxStop(localChoice: Choice | SelectableAddon): number {
    return getChoiceMultipleRange(localChoice).max;
}

function choiceMultipleUseValue(localChoice: Choice | SelectableAddon): number {
    const { min, max } = getChoiceMultipleRange(localChoice);
    const resolved = resolveEntityNumberField(localChoice as any, 'multipleUseVariable', Number(localChoice.multipleUseVariable ?? min));
    const value = Number.isFinite(resolved) ? Math.trunc(resolved) : min;
    return Math.min(Math.max(value, min), max);
}

function clampChoiceMultipleUseValue(localChoice: Choice | SelectableAddon): number {
    const clamped = choiceMultipleUseValue(localChoice);
    if (localChoice.multipleUseVariable !== clamped) {
        localChoice.multipleUseVariable = clamped;
    }
    return clamped;
}

function choiceMultipleSelectionCount(localChoice: Choice | SelectableAddon, valueOverride?: number): number {
    const { min, max } = getChoiceMultipleRange(localChoice);
    const raw = typeof valueOverride === 'number' ? valueOverride : choiceMultipleUseValue(localChoice);
    const value = Math.min(Math.max(Math.trunc(raw), min), max);
    return Math.max(0, value - min);
}

function choiceMultipleIsDeselected(localChoice: Choice | SelectableAddon, valueOverride?: number): boolean {
    return choiceMultipleSelectionCount(localChoice, valueOverride) === 0;
}

function activateObject(localChoice: Choice | SelectableAddon, localRow: Row, isManually: boolean = false, options: ChoiceOptions = {linkedObjects: []}) {
    let origRow = localRow;
    if (localRow.isResultRow || localRow.isGroupRow) {
        const cMap = choiceMap.get(localChoice.id);
        if (typeof cMap !== 'undefined') {
            origRow = cMap.row;
        }
    }
    if (checkRequirements(localChoice.requireds) && !rowIsInfoRow(localRow) && (!isManually || !choiceIsNotSelectable(localChoice))) {
        if (localChoice.isActive) {
            if (!choiceIsSelectOnce(localChoice) && !localChoice.forcedActivated) deselectObject(localChoice, origRow, options);
        } else {
            selectObject(localChoice, origRow, options);
        }
    }
}

function selectForceActivate(localChoice: Choice | SelectableAddon, fChoice: Choice | SelectableAddon, fRow: Row, num: number, options: ChoiceOptions) {
    if (!choiceIsNotSelectable(fChoice) || !localChoice.isNotActiveUnselectable) {
        let isLinked = false;
        if (fChoice.activateOtherChoice && typeof fChoice.activateThisChoice !== 'undefined' && options.linkedObjects.indexOf(localChoice.id) === -1 && fChoice.activateThisChoice.split(',').some(item => item.split('/ON#')[0] === localChoice.id)) {
            options.linkedObjects.push(localChoice.id);
            isLinked = true;
        }
        if (choiceIsSelectableMultiple(fChoice)) {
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
                        const reqCheck = choiceIsSelectableMultiple(gChoice) && gChoice.isMultipleUseVariable && typeof gChoice.numMultipleTimesPluss !== 'undefined' && gChoice.numMultipleTimesPluss >= choiceMultipleUseValue(gChoice) + num && !gChoice.isInfoRow && !choiceIsNotSelectable(gChoice) && checkRequirements(gChoice.requireds);
                        if (!activatedMap.has(gChoice.id) || reqCheck) {
                            listMap.set(gChoice.id, num);
                        }
                    }
                }
            } else {
                const cMap = choiceMap.get(key);
                if (typeof cMap !== 'undefined') {
                    const lChoice = cMap.choice;
                    const reqCheck = choiceIsSelectableMultiple(lChoice) && lChoice.isMultipleUseVariable && typeof lChoice.numMultipleTimesPluss !== 'undefined' && lChoice.numMultipleTimesPluss >= choiceMultipleUseValue(lChoice) + num && !lChoice.isInfoRow && !choiceIsNotSelectable(lChoice) && checkRequirements(lChoice.requireds);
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
            localChoice.activatedRandomMul[choiceMultipleSelectionCount(localChoice) - 1] = [...result];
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
    if (typeof localChoice.wordPromptTextDeselect !== 'undefined') return replaceText(localChoice.wordPromptTextDeselect, localChoice);
    if (typeof localChoice.wordPromptText !== 'undefined') return replaceText(localChoice.wordPromptText, localChoice);
    return '';
}

function getSelectConfirmText(localChoice: Choice | SelectableAddon): string {
    if (typeof localChoice.wordPromptText !== 'undefined') return replaceText(localChoice.wordPromptText, localChoice);
    return '';
}

function getTextInputTargetVariable(localChoice: Choice | SelectableAddon): Variable | undefined {
    if (typeof localChoice.idOfTheTextfieldWord !== 'string') return undefined;
    const variableId = localChoice.idOfTheTextfieldWord.trim();
    if (variableId === '') return undefined;
    return getScopedVariable(variableId, localChoice);
}

function parseBooleanTextInput(raw: string): boolean | undefined {
    const value = raw.trim().toLowerCase();
    if (value === '1' || value === 'true' || value === 'yes' || value === 'on') return true;
    if (value === '0' || value === 'false' || value === 'no' || value === 'off') return false;
    return undefined;
}

function setVariableFromTextInput(variable: Variable, rawInput: string): boolean {
    if (variable.varType === 'string') {
        variable.stringValue = rawInput;
        return true;
    }

    if (variable.varType === 'boolean') {
        const parsed = parseBooleanTextInput(rawInput);
        if (typeof parsed === 'undefined') return false;
        variable.boolValue = parsed;
        variable.isTrue = parsed;
        return true;
    }

    const parsed = Number(rawInput);
    if (!Number.isFinite(parsed)) return false;
    variable.numValue = variable.varType === 'int' ? Math.floor(parsed) : parsed;
    return true;
}

function applyTextInputSelectionValue(localChoice: Choice | SelectableAddon, value: string): boolean {
    localChoice.wordChangeSelect = value;
    const variable = getTextInputTargetVariable(localChoice);
    if (!variable) {
        snackbarVariables.labelText = 'Write Variable failed: target variable was not found.';
        snackbarVariables.isOpen = true;
        return false;
    }
    if (!setVariableFromTextInput(variable, value)) {
        snackbarVariables.labelText = `Write Variable rejected: "${value}" is not valid for ${variable.varType} variable "${variable.id}".`;
        snackbarVariables.isOpen = true;
        return false;
    }
    return true;
}

function applyTextInputDeselectValue(localChoice: Choice | SelectableAddon): void {
    const variable = getTextInputTargetVariable(localChoice);
    if (!variable) return;

    const rawValue = typeof localChoice.wordChangeDeselect === 'undefined'
        ? ''
        : String(localChoice.wordChangeDeselect);

    if (rawValue.trim() === '') {
        if (variable.varType === 'string') {
            variable.stringValue = '';
        }
        return;
    }

    if (!setVariableFromTextInput(variable, rawValue)) {
        snackbarVariables.labelText = `Write Variable deselect value is invalid for ${variable.varType} variable "${variable.id}".`;
        snackbarVariables.isOpen = true;
    }
}

function canManuallyInteractWithChoice(localChoice: Choice | SelectableAddon, localRow: Row): boolean {
    return checkRequirements(localChoice.requireds) && checkAllScriptRequirements(localChoice) && !rowIsInfoRow(localRow) && !choiceIsNotSelectable(localChoice);
}

function moveMultiChoiceTowardsValue(localChoice: Choice | SelectableAddon, localRow: Row, targetValue: number, options: ChoiceOptions): void {
    if (!choiceIsSelectableMultiple(localChoice) || typeof localChoice.multipleUseVariable !== 'number') return;
    const { min, max } = getChoiceMultipleRange(localChoice);
    const clampedTarget = Math.min(Math.max(Math.trunc(targetValue), min), max);

    let safety = 0;
    while (localChoice.multipleUseVariable !== clampedTarget) {
        if (!canManuallyInteractWithChoice(localChoice, localRow)) break;

        const previousValue = localChoice.multipleUseVariable;
        if (previousValue < clampedTarget) {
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
                targetValue: choiceIsSelectableMultiple(cMap.choice) && typeof cMap.choice.multipleUseVariable === 'number' ? choiceMultipleUseValue(cMap.choice) : 1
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
                targetValue: choiceIsSelectableMultiple(cMap.choice) && typeof cMap.choice.multipleUseVariable === 'number' ? choiceMultipleUseValue(cMap.choice) : 1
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
        reselectChainDepth: nextDepth,
        ignoreModifications: options.ignoreModifications || !!localChoice.reselectIgnoreModifications
    };

    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        if (choiceIsSelectableMultiple(target.choice) && typeof target.choice.multipleUseVariable === 'number') {
            moveMultiChoiceTowardsValue(target.choice, target.row, choiceMultipleMinStop(target.choice), reselectOptions);
        } else if (target.choice.isActive && canManuallyInteractWithChoice(target.choice, target.row)) {
            activateObject(target.choice, target.row, true, reselectOptions);
        }
    }

    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        if (choiceIsSelectableMultiple(target.choice) && typeof target.choice.multipleUseVariable === 'number') {
            moveMultiChoiceTowardsValue(target.choice, target.row, target.targetValue, reselectOptions);
        } else if (target.targetValue !== 0 && !target.choice.isActive && canManuallyInteractWithChoice(target.choice, target.row)) {
            activateObject(target.choice, target.row, true, reselectOptions);
        }
    }
}

type DeactivateTarget = {
    choice: Choice | SelectableAddon;
    row: Row;
    deactivateCount: number;
};

function getDeactivateTargets(localChoice: Choice | SelectableAddon): DeactivateTarget[] {
    if (!localChoice.deactivateOtherChoice || !localChoice.deactivateThisChoice) return [];

    const targetMap = new Map<string, DeactivateTarget>();
    const parts = localChoice.deactivateThisChoice.split(',');
    for (let i = 0; i < parts.length; i++) {
        const raw = parts[i].trim();
        if (!raw) continue;

        const itemParts = raw.split('/ON#');
        const idToken = itemParts[0]?.trim() ?? '';
        if (!idToken) continue;

        const parsedCount = Number.parseInt((itemParts[1] ?? '').trim(), 10);
        const deactivateCount = Number.isFinite(parsedCount) ? parsedCount : 0;

        let resolvedId = idToken;
        const choiceMatch = resolvedId.match(/^\[\s*\/(.+)\/\s*\]$/);
        if (choiceMatch) resolvedId = choiceMatch[1].trim();
        const groupMatch = resolvedId.match(/^\(\s*\/(.+)\/\s*\)$/);
        if (groupMatch) resolvedId = groupMatch[1].trim();
        if (!resolvedId) continue;

        const addTarget = (choice: Choice | SelectableAddon, row: Row) => {
            const existing = targetMap.get(choice.id);
            if (existing) {
                if (Math.abs(deactivateCount) > Math.abs(existing.deactivateCount)) {
                    existing.deactivateCount = deactivateCount;
                }
                return;
            }
            targetMap.set(choice.id, {
                choice,
                row,
                deactivateCount
            });
        };

        const cMap = choiceMap.get(resolvedId);
        if (typeof cMap !== 'undefined') {
            addTarget(cMap.choice, cMap.row);
            continue;
        }

        const groupData = groupMap.get(resolvedId);
        if (typeof groupData === 'undefined') continue;
        for (let j = 0; j < groupData.elements.length; j++) {
            const gcMap = choiceMap.get(groupData.elements[j]);
            if (typeof gcMap !== 'undefined') addTarget(gcMap.choice, gcMap.row);
        }
    }

    return [...targetMap.values()];
}

function runDeactivateTarget(target: DeactivateTarget, options: ChoiceOptions, isSecondPass: boolean): void {
    if (!target.choice.isActive) return;
    if (!isSecondPass && target.choice.forcedActivated) return;

    if (choiceIsSelectableMultiple(target.choice) && target.choice.isMultipleUseVariable && typeof target.choice.multipleUseVariable === 'number') {
        const currentValue = choiceMultipleUseValue(target.choice);
        const deselectedValue = choiceMultipleMinStop(target.choice);
        const currentSelectionCount = choiceMultipleSelectionCount(target.choice, currentValue);
        let iterations = target.deactivateCount !== 0 ? Math.abs(target.deactivateCount) : currentSelectionCount;
        if (iterations <= 0 && target.choice.isActive) iterations = 1;

        for (let i = 0; i < iterations; i++) {
            if (!target.choice.isActive) break;
            if (target.deactivateCount > 0) {
                selectedOneLess(target.choice, target.row, options);
            } else if (target.deactivateCount < 0) {
                selectedOneMore(target.choice, target.row, options);
            } else {
                const value = choiceMultipleUseValue(target.choice);
                if (value > deselectedValue) {
                    selectedOneLess(target.choice, target.row, options);
                } else if (value < deselectedValue) {
                    selectedOneMore(target.choice, target.row, options);
                } else {
                    break;
                }
            }
        }

        if (isSecondPass && target.choice.isActive && !choiceMultipleIsDeselected(target.choice)) {
            moveMultiChoiceTowardsValue(target.choice, target.row, deselectedValue, options);
        }
        return;
    }

    if (target.choice.isActive) {
        if (isSecondPass) {
            deselectObject(target.choice, target.row, options);
        } else {
            activateObject(target.choice, target.row, true, options);
        }
    }
}

function deactivateListedChoices(localChoice: Choice | SelectableAddon, options: ChoiceOptions): void {
    if (!localChoice.deactivateOtherChoice || !localChoice.deactivateThisChoice) return;

    const targets = getDeactivateTargets(localChoice);
    if (targets.length === 0) return;

    const firstPassOptions: ChoiceOptions = {
        ...options,
        isOverDlg: false,
        isOverImg: false
    };
    for (let i = 0; i < targets.length; i++) {
        runDeactivateTarget(targets[i], firstPassOptions, false);
    }

    const unresolved = targets.filter((target) => target.choice.isActive);
    if (unresolved.length === 0) return;

    const secondPassOptions: ChoiceOptions = {
        ...options,
        isOverDlg: true,
        isOverImg: true
    };
    for (let i = 0; i < unresolved.length; i++) {
        const target = unresolved[i];

        // Programmatic second-pass: if a choice still has active selectable addons,
        // clear them first, then try deselection again.
        if (typeof target.choice.parentId === 'undefined' && target.choice.addons) {
            for (let j = 0; j < target.choice.addons.length; j++) {
                const addon = target.choice.addons[j];
                if (!addon.isSelectable || !addon.isActive) continue;
                runDeactivateTarget({
                    choice: addon,
                    row: target.row,
                    deactivateCount: 0
                }, secondPassOptions, true);
            }
        }

        if (target.choice.isActive) {
            runDeactivateTarget(target, secondPassOptions, true);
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
                            const mappedSelectionCount = choiceMultipleSelectionCount(aChoice, val.multiple);
                            if (mappedSelectionCount === 0) {
                                if (aChoice.isActive) {
                                    deselectObject(aChoice, aRow, options);
                                }
                            } else {
                                for (let i = 0; i < mappedSelectionCount; i++) {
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
                    const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
            if (!options.ignoreModifications) {
                processVariableModifications(localChoice, true);
            }
            if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                    const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                    if (typeof aRow !== 'undefined') {
                        aRow.allowedChoices -= localChoice.numbAddToAllowChoice;
                        if (rowAllowedChoices(aRow) >= 0 && rowCurrentChoices(aRow) >= rowAllowedChoices(aRow)) {
                            for (let j = 0; j < aRow.objects.length; j++) {
                                const thisChoice = aRow.objects[j];
                                if (thisChoice.isActive) {
                                    if (!thisChoice.forcedActivated) {
                                        if (choiceIsSelectableMultiple(thisChoice)) {
                                            let counter = choiceMultipleSelectionCount(thisChoice);
                                            for (let k = 0; k < counter; k++) {
                                                selectedOneLess(thisChoice, aRow, options);
                                            }
                                        } else {
                                            deselectObject(thisChoice, aRow, options);
                                        }
                                    }
                                }    
                                if (rowAllowedChoices(aRow) >= rowCurrentChoices(aRow)) {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
            if (localChoice.textfieldIsOn) {
                applyTextInputDeselectValue(localChoice);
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
            if (!options.ignoreModifications) {
                applyBatchModificationList(
                    localChoice.batchModificationIdsOnDeselect,
                    localChoice.batchModificationsRandomIsOnDeselect,
                    localChoice.batchModificationsRandomCountDeselect,
                    tmpScores,
                    localChoice,
                    { allowDelay: true }
                );
            }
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
                    wordDialog.context = getSelectConfirmText(localChoice);
                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                    wordDialog.isWord = true;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.isDeselect = true;
                    wordDialog.cFunc = (e, wordText) => {
                        if (e.detail.action === 'deselect') {
                            options.isOverDlg = true;
                            deselectObject(localChoice, localRow, options);
                        } else if (e.detail.action === 'accept' && wordDialog.choice) {
                            if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) {
                                return;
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
                wordDialog.context = getSelectConfirmText(localChoice);
                wordDialog.prevText = localChoice.wordChangeSelect || '';
                wordDialog.isWord = true;
                wordDialog.currentDialog = 'dlgCommon';
                wordDialog.isDeselect = true;
                wordDialog.cFunc = (e, wordText) => {
                    if (e.detail.action === 'deselect') {
                        options.isOverDlg = true;
                        deselectObject(localChoice, localRow, options);
                    } else if (e.detail.action === 'accept' && wordDialog.choice) {
                        if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) {
                            return;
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
    const rowAllowed = rowAllowedChoices(localRow);
    const rowCurrent = rowCurrentChoices(localRow);
    if (isChoice && rowAllowed >= 0 && rowCurrent >= rowAllowed) {
        let count = 0;
        for (let i = 0; i < localRow.objects.length; i++) {
            const thisChoice = localRow.objects[i];
            if (thisChoice.isActive) {
                if (!thisChoice.forcedActivated && !choiceIsSelectOnce(thisChoice)) {
                    if (choiceIsSelectableMultiple(thisChoice)) {
                        let counter = choiceMultipleSelectionCount(thisChoice);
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
        if (count >= rowAllowed) {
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
                
                deactivateListedChoices(localChoice, options);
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
                                const mappedSelectionCount = choiceMultipleSelectionCount(aChoice, val.multiple);
                                if (mappedSelectionCount === 0) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = true;
                                        newOptions.isOverImg = true;
                                        deselectObject(aChoice, aRow, newOptions);
                                    }
                                } else {
                                    for (let i = 0; i < mappedSelectionCount; i++) {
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
                if (!options.ignoreModifications) {
                    applyBatchModificationList(
                        localChoice.batchModificationIds,
                        localChoice.batchModificationsRandomIsOn,
                        localChoice.batchModificationsRandomCount,
                        tmpScores,
                        localChoice,
                        { allowDelay: true }
                    );
                }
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
                                val = evaluateExpression(localChoice.setWithThis, localChoice);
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
                        const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
                if (!options.ignoreModifications) {
                    processVariableModifications(localChoice, false);
                }
                if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                        const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                        if (typeof aRow !== 'undefined') {
                            aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                            if (rowAllowedChoices(aRow) >= 0 && rowCurrentChoices(aRow) >= rowAllowedChoices(aRow)) {
                                for (let j = 0; j < aRow.objects.length; j++) {
                                    const thisChoice = aRow.objects[j];
                                    if (thisChoice.isActive) {
                                        if (!thisChoice.forcedActivated) {
                                            if (choiceIsSelectableMultiple(thisChoice)) {
                                                let counter = choiceMultipleSelectionCount(thisChoice);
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
                                    if (rowAllowedChoices(aRow) >= rowCurrentChoices(aRow)) {
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }
                if (localChoice.textfieldIsOn) {
                    applyTextInputSelectionValue(localChoice, String(localChoice.wordChangeSelect ?? ''));
                }
                if (localChoice.isImageUpload) {
                    localChoice.defaultImage = localChoice.image;
                    imgDialog.currentDialog = 'appImageUpload';
                    imgDialog.data = localChoice;
                    imgDialog.imgProp = 'image';
                }
                if (localChoice.isJumpchainUpload) {
                    openJumpchainUploadDialog();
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
                        wordDialog.context = getSelectConfirmText(localChoice);
                        wordDialog.prevText = localChoice.wordChangeSelect || '';
                        wordDialog.isWord = true;
                        wordDialog.currentDialog = 'dlgCommon';
                        wordDialog.cFunc = (e, wordText) => {
                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) return;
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
                        wordDialog.context = getSelectConfirmText(localChoice);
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
                    wordDialog.context = getSelectConfirmText(localChoice);
                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                    wordDialog.isWord = true;
                    wordDialog.currentDialog = 'dlgCommon';
                    wordDialog.cFunc = (e, wordText) => {
                        if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                            if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) return;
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
                    wordDialog.context = getSelectConfirmText(localChoice);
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
    clampChoiceMultipleUseValue(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    const reqCheck = checkRequirements(localChoice.requireds) && checkAllScriptRequirements(localChoice) && !rowIsInfoRow(localRow) && !choiceIsNotSelectable(localChoice);
    let selectable = true;
    let origRow = localRow;
    if (localRow.isResultRow) {
        const cMap = choiceMap.get(localChoice.id);
        if (typeof cMap !== 'undefined') {
            origRow = cMap.row;
        }
    }
    if (reqCheck && isChoice && localChoice.isMultipleUseVariable && choiceMultipleIsDeselected(localChoice)) {
        const rowAllowed = rowAllowedChoices(origRow);
        if (rowAllowed >= 0 && rowCurrentChoices(origRow) >= rowAllowed) {
            let count = 0;
            for (let i = 0; i < origRow.objects.length; i++) {
                const thisChoice = origRow.objects[i];
                if (thisChoice.isActive) {
                    if (!thisChoice.forcedActivated && !choiceIsSelectOnce(thisChoice)) {
                        if (choiceIsSelectableMultiple(thisChoice)) {
                            let counter = choiceMultipleSelectionCount(thisChoice);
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
            if (count >= rowAllowed) {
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
                const isPos = true;
                const previousSelectionCount = choiceMultipleSelectionCount(localChoice);
                const selNum = previousSelectionCount;
                const currentValue = choiceMultipleUseValue(localChoice);
                const nextValue = Math.min(currentValue + 1, choiceMultipleMaxStop(localChoice));
                if (nextValue === currentValue) return;
                localChoice.multipleUseVariable = nextValue;
                const currentSelectionCount = choiceMultipleSelectionCount(localChoice);
                if (currentSelectionCount === 0) {
                    activatedMap.delete(localChoice.id);
                    localChoice.isActive = false;
                    if (isChoice) origRow.currentChoices -= 1;
                } else {
                    if (previousSelectionCount === 0) {
                        localChoice.isActive = true;
                        if (isChoice) origRow.currentChoices += 1;
                    }
                    activatedMap.set(localChoice.id, {multiple: localChoice.multipleUseVariable});
                }
                if (isPos) {
                    if (localChoice.discountOther) {
                        if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined' && (localChoice.stackableDiscount || !localChoice.stackableDiscount && currentSelectionCount === 1)) {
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

                    deactivateListedChoices(localChoice, options);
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
                                const mappedSelectionCount = choiceMultipleSelectionCount(aChoice, val.multiple);
                                if (mappedSelectionCount === 0) {
                                    if (aChoice.isActive) {
                                        const newOptions = {...options};
                                        newOptions.isOverDlg = false;
                                        newOptions.isOverImg = false;
                                        deselectObject(aChoice, aRow, newOptions);
                                    }
                                } else {
                                    for (let i = 0; i < mappedSelectionCount; i++) {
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
                if (!options.ignoreModifications) {
                    applyBatchModificationList(
                        localChoice.batchModificationIds,
                        localChoice.batchModificationsRandomIsOn,
                        localChoice.batchModificationsRandomCount,
                        tmpScores,
                        localChoice,
                        { allowDelay: true }
                    );
                }
                if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
                    for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                        const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                        if (typeof aRow !== 'undefined') {
                            aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                            if (rowAllowedChoices(aRow) >= 0 && rowCurrentChoices(aRow) >= rowAllowedChoices(aRow)) {
                                for (let j = 0; j < aRow.objects.length; j++) {
                                    const thisChoice = aRow.objects[j];
                                    if (thisChoice.isActive) {
                                        if (!thisChoice.forcedActivated) {
                                            if (choiceIsSelectableMultiple(thisChoice)) {
                                                let counter = choiceMultipleSelectionCount(thisChoice);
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
                                    if (rowAllowedChoices(aRow) >= rowCurrentChoices(aRow)) {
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
                            const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
                    if (!options.ignoreModifications) {
                        processVariableModifications(localChoice, false);
                    }
                    if (localChoice.textfieldIsOn) {
                        applyTextInputSelectionValue(localChoice, String(localChoice.wordChangeSelect ?? ''));
                    }
                    if (localChoice.isImageUpload) {
                        localChoice.defaultImage = localChoice.image;
                        imgDialog.currentDialog = 'appImageUpload';
                        imgDialog.data = localChoice;
                        imgDialog.imgProp = 'image';
                    }
                    if (localChoice.isJumpchainUpload) {
                        openJumpchainUploadDialog();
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
                                        wordDialog.context = getSelectConfirmText(localChoice);
                                        wordDialog.prevText = localChoice.wordChangeSelect || '';
                                        wordDialog.isWord = true;
                                        wordDialog.currentDialog = 'dlgCommon';
                                        wordDialog.cFunc = (e, wordText) => {
                                            if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                                if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) return;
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
                                        wordDialog.context = getSelectConfirmText(localChoice);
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
                                wordDialog.context = getSelectConfirmText(localChoice);
                                wordDialog.prevText = localChoice.wordChangeSelect || '';
                                wordDialog.isWord = true;
                                wordDialog.currentDialog = 'dlgCommon';
                                wordDialog.cFunc = (e, wordText) => {
                                    if (e.detail.action === 'accept' && wordDialog.choice && wordDialog.row) {
                                        if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) return;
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
                                wordDialog.context = getSelectConfirmText(localChoice);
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
    clampChoiceMultipleUseValue(localChoice);
    const isChoice = typeof localChoice.parentId === 'undefined';
    if (choiceMultipleIsDeselected(localChoice)) return;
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
            const previousSelectionCount = choiceMultipleSelectionCount(localChoice);
            const isPos = previousSelectionCount > 0;
            const selNum = Math.max(previousSelectionCount - 1, 0);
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
                    if (typeof localChoice.discountOperator !== 'undefined' && typeof localChoice.discountValue !== 'undefined' && (localChoice.stackableDiscount || !localChoice.stackableDiscount && previousSelectionCount === 1)) {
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
            localChoice.multipleUseVariable = Math.max(choiceMultipleUseValue(localChoice) - 1, choiceMultipleMinStop(localChoice));
            const currentSelectionCount = choiceMultipleSelectionCount(localChoice);
            if (currentSelectionCount === 0) {
                localChoice.isActive = false;
                if (isChoice) origRow.currentChoices -= 1;
                activatedMap.delete(localChoice.id);
            } else {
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
                            const mappedSelectionCount = choiceMultipleSelectionCount(aChoice, val.multiple);
                            if (mappedSelectionCount === 0) {
                                if (aChoice.forcedActivated) delete aChoice.forcedActivated;
                                if (aChoice.isActive) {
                                    const newOptions = {...options};
                                    newOptions.isOverDlg = false;
                                    newOptions.isOverImg = false;
                                    deselectObject(aChoice, aRow, newOptions);
                                }
                            } else {
                                for (let i = 0; i < mappedSelectionCount; i++) {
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
                        if (rowAllowedChoices(aRow) >= 0 && rowCurrentChoices(aRow) >= rowAllowedChoices(aRow)) {
                            for (let j = 0; j < aRow.objects.length; j++) {
                                const thisChoice = aRow.objects[j];
                                if (thisChoice.isActive) {
                                    if (!thisChoice.forcedActivated) {
                                        if (choiceIsSelectableMultiple(thisChoice)) {
                                            let counter = choiceMultipleSelectionCount(thisChoice);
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
                                if (rowAllowedChoices(aRow) >= rowCurrentChoices(aRow)) {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
            if (selNum === 0) {
                if (localChoice.textfieldIsOn) {
                    applyTextInputDeselectValue(localChoice);
                }
                if (localChoice.isImageUpload) {
                    if (typeof localChoice.defaultImage !== 'undefined') localChoice.image = localChoice.defaultImage;
                }
                if (localChoice.isChangeVariables && typeof localChoice.changedVariables !== 'undefined') {
                    for (let i = 0; i < localChoice.changedVariables.length; i++) {
                        const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
                if (!options.ignoreModifications) {
                    processVariableModifications(localChoice, true);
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
            if (!options.ignoreModifications) {
                applyBatchModificationList(
                    localChoice.batchModificationIdsOnDeselect,
                    localChoice.batchModificationsRandomIsOnDeselect,
                    localChoice.batchModificationsRandomCountDeselect,
                    tmpScores,
                    localChoice,
                    { allowDelay: true }
                );
            }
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
        if (!rowIsInfoRow(localRow) && !choiceIsNotSelectable(localChoice) && !choiceIsSelectOnce(localChoice)) {
            if (localChoice.isMultipleUseVariable) {
                if (typeof localChoice.numMultipleTimesMinus === 'undefined') localChoice.numMultipleTimesMinus = 0;
                if (localChoice.multipleUseVariable > localChoice.numMultipleTimesMinus) {
                    if (localChoice.isSelectDelayed && typeof localChoice.selectDelayTime !== 'undefined') {
                        if (!localChoice.selectDelayTimer) {
                            localChoice.selectDelayTimer = window.setTimeout(() => {
                                if (localChoice.customTextfieldIsOn && !options.isOverDlg && localChoice.multipleUseVariable === localChoice.numMultipleTimesMinus! + 1) {
                                    wordDialog.choice = localChoice;
                                    wordDialog.row = localRow;
                                    wordDialog.context = getSelectConfirmText(localChoice);
                                    wordDialog.prevText = localChoice.wordChangeSelect || '';
                                    wordDialog.isWord = true;
                                    wordDialog.currentDialog = 'dlgCommon';
                                    wordDialog.isDeselect = true;
                                    wordDialog.cFunc = (e, wordText) => {
                                        if (e.detail.action === 'deselect') {
                                            options.isOverDlg = true;
                                            selectedOneLess(localChoice, localRow, options);
                                        } else if (e.detail.action === 'accept' && wordDialog.choice) {
                                            if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) {
                                                return;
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
                            wordDialog.context = getSelectConfirmText(localChoice);
                            wordDialog.prevText = localChoice.wordChangeSelect || '';
                            wordDialog.isWord = true;
                            wordDialog.currentDialog = 'dlgCommon';
                            wordDialog.isDeselect = true;
                            wordDialog.cFunc = (e, wordText) => {
                                if (e.detail.action === 'deselect') {
                                    options.isOverDlg = true;
                                    selectedOneLess(localChoice, localRow, options);
                                } else if (e.detail.action === 'accept' && wordDialog.choice) {
                                    if (wordDialog.isWord && !applyTextInputSelectionValue(wordDialog.choice, wordText)) {
                                        return;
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
                                    for (let j = 0; j < choiceMultipleSelectionCount(localChoice); j++) {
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
                                                for (let k = 0; k < choiceMultipleSelectionCount(localChoice); k++) {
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
            tmpScores,
            localChoice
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
                        val = evaluateExpression(localChoice.setWithThis, localChoice);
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
                const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
        processVariableModifications(localChoice as Choice, false, true);
        if (localChoice.addToAllowChoice && typeof localChoice.idOfAllowChoice !== 'undefined' && typeof localChoice.numbAddToAllowChoice !== 'undefined') {
            for (let i = 0; i < localChoice.idOfAllowChoice.length; i++) {
                const aRow = rowMap.get(localChoice.idOfAllowChoice[i]);
                if (typeof aRow !== 'undefined') {
                    aRow.allowedChoices += localChoice.numbAddToAllowChoice;
                }
            }
        }
        if (localChoice.textfieldIsOn) {
            const inputValue = localChoice.customTextfieldIsOn ? strWord : String(localChoice.wordChangeSelect ?? '');
            applyTextInputSelectionValue(localChoice, inputValue);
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
        const previousSelectionCount = choiceMultipleSelectionCount(localChoice);
        const isPos = true;
        const selNum = previousSelectionCount;
        if (!localChoice.isActive && previousSelectionCount === 0) {
            localChoice.isActive = true;
            if (isChoice) localRow.currentChoices += 1;
        }
        localChoice.multipleUseVariable = Math.min(choiceMultipleUseValue(localChoice) + 1, choiceMultipleMaxStop(localChoice));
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
                        const tmpNum = (choiceMultipleSelectionCount(localChoice) - 1) * localChoice.numActivateRandom;
                        const tmpList = strRnd.splice(tmpNum, tmpNum + localChoice.numActivateRandom);
                        localChoice.activatedRandomMul.push(tmpList);
                        for (let i = 0; i < localChoice.activatedRandomMul[choiceMultipleSelectionCount(localChoice) - 1].length; i++) {
                            const rStr = localChoice.activatedRandomMul[choiceMultipleSelectionCount(localChoice) - 1][i].split('/RON#');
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
                                        for (let j = 0; j < choiceMultipleSelectionCount(localChoice); j++) {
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
                                                    for (let k = 0; k < choiceMultipleSelectionCount(localChoice); k++) {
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
            tmpScores,
            localChoice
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
                    const variable = getScopedVariable(localChoice.changedVariables[i], localChoice);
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
            processVariableModifications(localChoice as Choice, false, true);
            if (localChoice.textfieldIsOn) {
                const inputValue = localChoice.customTextfieldIsOn ? strWord : String(localChoice.wordChangeSelect ?? '');
                applyTextInputSelectionValue(localChoice, inputValue);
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
    const previousSelectionCount = choiceMultipleSelectionCount(localChoice);
    const selNum = Math.max(previousSelectionCount - 1, 0);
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
    localChoice.multipleUseVariable = Math.max(choiceMultipleUseValue(localChoice) - 1, choiceMultipleMinStop(localChoice));
    if (choiceMultipleIsDeselected(localChoice)) {
        localChoice.isActive = false;
        localRow.currentChoices -= 1;
        activatedMap.delete(localChoice.id);
    } else {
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
    selFilterTopHeightAdd: z.coerce.number().optional(),
    selFilterBottomHeightAdd: z.coerce.number().optional(),
    reqFilterBlur: z.coerce.number().optional(),
    reqFilterBright: z.coerce.number().optional(),
    reqFilterCont: z.coerce.number().optional(),
    reqFilterGray: z.coerce.number().optional(),
    reqFilterHue: z.coerce.number().optional(),
    reqFilterInvert: z.coerce.number().optional(),
    reqFilterOpac: z.coerce.number().optional(),
    reqFilterSatur: z.coerce.number().optional(),
    reqFilterSepia: z.coerce.number().optional(),
    reqFilterTopHeightAdd: z.coerce.number().optional(),
    reqFilterBottomHeightAdd: z.coerce.number().optional(),
    unselFilterBlur: z.coerce.number().optional(),
    unselFilterBright: z.coerce.number().optional(),
    unselFilterCont: z.coerce.number().optional(),
    unselFilterGray: z.coerce.number().optional(),
    unselFilterHue: z.coerce.number().optional(),
    unselFilterInvert: z.coerce.number().optional(),
    unselFilterOpac: z.coerce.number().optional(),
    unselFilterSatur: z.coerce.number().optional(),
    unselFilterSepia: z.coerce.number().optional(),
    unselFilterTopHeightAdd: z.coerce.number().optional(),
    unselFilterBottomHeightAdd: z.coerce.number().optional()
}).passthrough();
const textStylingSchema = z.object({
    rowTitleTextSize: z.coerce.number().optional(),
    rowTextTextSize: z.coerce.number().optional(),
    objectTitleTextSize: z.coerce.number().optional(),
    objectTextTextSize: z.coerce.number().optional(),
    addonTitleTextSize: z.coerce.number().optional(),
    addonTextTextSize: z.coerce.number().optional(),
    scoreTextSize: z.coerce.number().optional(),
    rowTitleDynamicSizeIsOn: z.coerce.boolean().optional(),
    rowTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    objectTitleDynamicSizeIsOn: z.coerce.boolean().optional(),
    objectTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    addonTitleDynamicSizeIsOn: z.coerce.boolean().optional(),
    addonTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    scoreTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    rowButtonTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    rowTitleDynamicMinScale: z.coerce.number().optional(),
    rowTitleDynamicMaxScale: z.coerce.number().optional(),
    rowTitleDynamicScaleFactor: z.coerce.number().optional(),
    rowTitleDynamicReverseIsOn: z.coerce.boolean().optional(),
    rowTextDynamicMinScale: z.coerce.number().optional(),
    rowTextDynamicMaxScale: z.coerce.number().optional(),
    rowTextDynamicScaleFactor: z.coerce.number().optional(),
    rowTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    objectTitleDynamicMinScale: z.coerce.number().optional(),
    objectTitleDynamicMaxScale: z.coerce.number().optional(),
    objectTitleDynamicScaleFactor: z.coerce.number().optional(),
    objectTitleDynamicReverseIsOn: z.coerce.boolean().optional(),
    objectTextDynamicMinScale: z.coerce.number().optional(),
    objectTextDynamicMaxScale: z.coerce.number().optional(),
    objectTextDynamicScaleFactor: z.coerce.number().optional(),
    objectTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    addonTitleDynamicMinScale: z.coerce.number().optional(),
    addonTitleDynamicMaxScale: z.coerce.number().optional(),
    addonTitleDynamicScaleFactor: z.coerce.number().optional(),
    addonTitleDynamicReverseIsOn: z.coerce.boolean().optional(),
    addonTextDynamicMinScale: z.coerce.number().optional(),
    addonTextDynamicMaxScale: z.coerce.number().optional(),
    addonTextDynamicScaleFactor: z.coerce.number().optional(),
    addonTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    scoreTextDynamicMinScale: z.coerce.number().optional(),
    scoreTextDynamicMaxScale: z.coerce.number().optional(),
    scoreTextDynamicScaleFactor: z.coerce.number().optional(),
    scoreTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    rowButtonTextDynamicMinScale: z.coerce.number().optional(),
    rowButtonTextDynamicMaxScale: z.coerce.number().optional(),
    rowButtonTextDynamicScaleFactor: z.coerce.number().optional(),
    rowButtonTextDynamicReverseIsOn: z.coerce.boolean().optional(),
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
    objectDropShadowUseCssIsOn: z.coerce.boolean().optional(),
    objectDropShadowCss: z.string().optional(),
    objectBorderRadiusTopLeft: z.coerce.number().optional(),
    objectBorderRadiusTopRight: z.coerce.number().optional(),
    objectBorderRadiusBottomRight: z.coerce.number().optional(),
    objectBorderRadiusBottomLeft: z.coerce.number().optional(),
    objectBorderImageWidth: z.coerce.number().optional(),
    objectBorderImageSliceTop: z.coerce.number().optional(),
    objectBorderImageSliceBottom: z.coerce.number().optional(),
    objectBorderImageSliceLeft: z.coerce.number().optional(),
    objectBorderImageSliceRight: z.coerce.number().optional(),
    choicePagePrevTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    choicePageNextTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    choicePageNumberTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    choicePagePrevTextDynamicMinScale: z.coerce.number().optional(),
    choicePagePrevTextDynamicMaxScale: z.coerce.number().optional(),
    choicePagePrevTextDynamicScaleFactor: z.coerce.number().optional(),
    choicePagePrevTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    choicePageNextTextDynamicMinScale: z.coerce.number().optional(),
    choicePageNextTextDynamicMaxScale: z.coerce.number().optional(),
    choicePageNextTextDynamicScaleFactor: z.coerce.number().optional(),
    choicePageNextTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    choicePageNumberTextDynamicMinScale: z.coerce.number().optional(),
    choicePageNumberTextDynamicMaxScale: z.coerce.number().optional(),
    choicePageNumberTextDynamicScaleFactor: z.coerce.number().optional(),
    choicePageNumberTextDynamicReverseIsOn: z.coerce.boolean().optional(),
}).passthrough();
const rowStylingSchema = z.object({
    rowMargin: z.coerce.number().optional(),
    rowBodyMarginSides: z.coerce.number().optional(),
    rowBodyMarginTop: z.coerce.number().optional(),
    rowBodyMarginBottom: z.coerce.number().optional(),
    rowContentMarginTopPx: z.coerce.number().optional(),
    rowContentMarginBottomPx: z.coerce.number().optional(),
    rowTextPaddingY: z.coerce.number().optional(),
    rowTextPaddingX: z.coerce.number().optional(),
    rowContainerBorderIsOn: z.coerce.boolean().optional(),
    rowContainerBorderStyle: z.string().optional(),
    rowContainerBorderWidth: z.coerce.number().optional(),
    rowContainerBorderColor: z.string().optional(),
    rowContainerBorderRadiusTopLeft: z.coerce.number().optional(),
    rowContainerBorderRadiusTopRight: z.coerce.number().optional(),
    rowContainerBorderRadiusBottomRight: z.coerce.number().optional(),
    rowContainerBorderRadiusBottomLeft: z.coerce.number().optional(),
    rowContainerBorderRadiusIsPixels: z.coerce.boolean().optional(),
    rowContainerOverflowIsOn: z.coerce.boolean().optional(),
    rowDropShadowH: z.coerce.number().optional(),
    rowDropShadowV: z.coerce.number().optional(),
    rowDropShadowBlur: z.coerce.number().optional(),
    rowDropShadowSpread: z.coerce.number().optional(),
    rowDropShadowUseCssIsOn: z.coerce.boolean().optional(),
    rowDropShadowCss: z.string().optional(),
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
    addonBottomOverlapIsOn: z.coerce.boolean().optional(),
    addonBottomOverlapChoiceIsOn: z.coerce.boolean().optional(),
    addonBottomOverlapNonSelectableIsOn: z.coerce.boolean().optional(),
    addonBottomOverlapSelectableIsOn: z.coerce.boolean().optional(),
    addonBorderWidth: z.coerce.number().optional(),
    addonDropShadowH: z.coerce.number().optional(),
    addonDropShadowV: z.coerce.number().optional(),
    addonDropShadowBlur: z.coerce.number().optional(),
    addonDropShadowSpread: z.coerce.number().optional(),
    addonDropShadowUseCssIsOn: z.coerce.boolean().optional(),
    addonDropShadowCss: z.string().optional(),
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
    multiChoiceTextSize: z.coerce.number().optional(),
    multiChoiceTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    multiChoiceCounterDynamicSizeIsOn: z.coerce.boolean().optional(),
    multiChoiceTextDynamicMinScale: z.coerce.number().optional(),
    multiChoiceTextDynamicMaxScale: z.coerce.number().optional(),
    multiChoiceTextDynamicScaleFactor: z.coerce.number().optional(),
    multiChoiceTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    multiChoiceCounterDynamicMinScale: z.coerce.number().optional(),
    multiChoiceCounterDynamicMaxScale: z.coerce.number().optional(),
    multiChoiceCounterDynamicScaleFactor: z.coerce.number().optional(),
    multiChoiceCounterDynamicReverseIsOn: z.coerce.boolean().optional()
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
    barTextShadowUseCssIsOn: z.coerce.boolean().optional(),
    barTextShadowCss: z.string().optional(),
    barPadding: z.coerce.number().optional(),
    barMargin: z.coerce.number().optional(),
    barTextSize: z.coerce.number().optional(),
    barTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    barTextDynamicMinScale: z.coerce.number().optional(),
    barTextDynamicMaxScale: z.coerce.number().optional(),
    barTextDynamicScaleFactor: z.coerce.number().optional(),
    barTextDynamicReverseIsOn: z.coerce.boolean().optional(),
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
    pointChoiceTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    pointChoiceTextDynamicMinScale: z.coerce.number().optional(),
    pointChoiceTextDynamicMaxScale: z.coerce.number().optional(),
    pointChoiceTextDynamicScaleFactor: z.coerce.number().optional(),
    pointChoiceTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    pointChoiceTextOutlineIsOn: z.coerce.boolean().optional(),
    pointChoiceTextOutlineWidth: z.coerce.number().optional(),
    pointChoiceTextShadowIsOn: z.coerce.boolean().optional(),
    pointChoiceTextShadowX: z.coerce.number().optional(),
    pointChoiceTextShadowY: z.coerce.number().optional(),
    pointChoiceTextShadowBlur: z.coerce.number().optional(),
    pointChoiceTextShadowUseCssIsOn: z.coerce.boolean().optional(),
    pointChoiceTextShadowCss: z.string().optional(),
    pointPrivateTextSize: z.coerce.number().optional(),
    pointPrivateTextDynamicSizeIsOn: z.coerce.boolean().optional(),
    pointPrivateTextDynamicMinScale: z.coerce.number().optional(),
    pointPrivateTextDynamicMaxScale: z.coerce.number().optional(),
    pointPrivateTextDynamicScaleFactor: z.coerce.number().optional(),
    pointPrivateTextDynamicReverseIsOn: z.coerce.boolean().optional(),
    pointPrivateTextOutlineIsOn: z.coerce.boolean().optional(),
    pointPrivateTextOutlineWidth: z.coerce.number().optional(),
    pointPrivateTextShadowIsOn: z.coerce.boolean().optional(),
    pointPrivateTextShadowX: z.coerce.number().optional(),
    pointPrivateTextShadowY: z.coerce.number().optional(),
    pointPrivateTextShadowBlur: z.coerce.number().optional(),
    pointPrivateTextShadowUseCssIsOn: z.coerce.boolean().optional(),
    pointPrivateTextShadowCss: z.string().optional(),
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
const GlobalSpriteSchema = z.object({
    id: z.string().optional(),
    image: z.string().optional(),
    x: z.coerce.number().optional(),
    y: z.coerce.number().optional(),
    width: z.coerce.number().optional(),
    height: z.coerce.number().optional(),
    positionMode: z.string().optional(),
    scaleMode: z.string().optional(),
    scaleBy: z.string().optional(),
    showOnScreenWidth: z.coerce.number().optional(),
    hideWhenPxLess: z.coerce.number().optional(),
    hideWhenPxGreater: z.coerce.number().optional(),
    zIndex: z.coerce.number().optional(),
    opacity: z.coerce.number().optional(),
    hidden: z.coerce.boolean().optional(),
    ignoreInteractions: z.coerce.boolean().optional(),
    varExpressions: z.record(z.string(), z.string()).optional()
}).passthrough();
const SavedImageSchema = z.object({
    id: z.string().optional(),
    image: z.string().optional(),
    category: z.coerce.number().optional()
}).passthrough();
const ImageTransformPresetSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    operations: z.array(z.any()).optional(),
    createdAt: z.coerce.number().optional()
}).passthrough();
const JumpchainExportRuleSchema = z.object({
    id: z.string().optional(),
    targetCyoaId: z.string().optional(),
    name: z.string().optional(),
    pointMappings: z.record(z.string(), z.string()).optional(),
    rowMappings: z.record(z.string(), z.string()).optional(),
    choiceMappings: z.record(z.string(), z.string()).optional()
}).passthrough();
const JumpchainImportElementSchema = z.object({
    id: z.string().optional(),
    sourceId: z.string().optional(),
    elementType: z.enum(['row', 'choice', 'point']).optional(),
    targetId: z.string().optional()
}).passthrough();
const JumpchainImportRuleSchema = z.object({
    id: z.string().optional(),
    sourceCyoaId: z.string().optional(),
    name: z.string().optional(),
    elements: z.array(JumpchainImportElementSchema).optional(),
    pointMappings: z.record(z.string(), z.string()).optional(),
    rowMappings: z.record(z.string(), z.string()).optional(),
    choiceMappings: z.record(z.string(), z.string()).optional()
}).passthrough();
const JumpchainExclusionsSchema = z.object({
    rowIds: z.array(z.string()).optional(),
    groupIds: z.array(z.string()).optional(),
    choiceIds: z.array(z.string()).optional()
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
    editor_id: z.string().optional(),
    viewerModeDefaultOn: z.coerce.boolean().optional(),
    exportSiteHideScoresUpdated: z.coerce.boolean().optional(),
    enableSmoothImageSwap: z.coerce.boolean().optional(),
    disableFastMobilePressDetectionMode: z.coerce.boolean().optional(),
    nearestSamplingDefaultOnImport: z.coerce.boolean().optional(),
    globalSprites: z.array(GlobalSpriteSchema).optional(),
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
    savedImages: z.array(SavedImageSchema).optional(),
    imageTransformPresets: z.array(ImageTransformPresetSchema).optional(),
    jumpchainCyoaId: z.string().optional(),
    jumpchainExportRules: z.array(JumpchainExportRuleSchema).optional(),
    jumpchainImportRules: z.array(JumpchainImportRuleSchema).optional(),
    jumpchainExclusions: JumpchainExclusionsSchema.optional(),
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
function isChoiceCollapseStylingKey(key: string): boolean {
    return key.startsWith('choiceAddonPages') || key.startsWith('choicePage');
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
                if (isChoiceCollapseStylingKey(key)) continue;
                if (data.styling.hasOwnProperty(key)) {
                    data.privateObjectIsOn = true;
                    break;
                } else {
                    data.privateObjectIsOn = false;
                }
            }
        }
    }
    if (data.isPrivateStyling && typeof data.privateChoiceCollapseIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const keys = Object.keys(objectStyling);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (!isChoiceCollapseStylingKey(key)) continue;
                if (data.styling.hasOwnProperty(key)) {
                    data.privateChoiceCollapseIsOn = true;
                    break;
                } else {
                    data.privateChoiceCollapseIsOn = false;
                }
            }
            if (typeof data.privateChoiceCollapseIsOn === 'undefined') {
                data.privateChoiceCollapseIsOn = false;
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
    if (data.isPrivateStyling && typeof data.privateForegroundIsOn === 'undefined') {
        if (typeof data.styling !== 'undefined') {
            const foreground = data.styling.foreground;
            if (foreground && typeof foreground === 'object') {
                const keys = Object.keys(foregroundStyling);
                data.privateForegroundIsOn = false;
                for (let i = 0; i < keys.length; i++) {
                    const key = keys[i];
                    if (Object.prototype.hasOwnProperty.call(foreground, key)) {
                        data.privateForegroundIsOn = true;
                        break;
                    }
                }
            } else {
                data.privateForegroundIsOn = false;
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
    if (data.isPrivateStyling && data.privateAddonIsOn && typeof data.styling.useAddonDesign === 'undefined') {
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
                        const migrated = initializeApp(parsed.data);
                        snackbarVariables.labelText = migrated ? 'Migration completed successfully.' : 'Data loaded successfully.';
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
                            const migrated = initializeApp(parsed.data);
                            if (!useEditorJson) {
                                replaceImages(imgMap);
                            }
                            snackbarVariables.labelText = migrated ? 'Migration completed successfully.' : 'Data loaded successfully.';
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
    const exportPayload = cloneWithoutTransientImageLoadingState(data);
    const saveData = JSON.stringify(exportPayload);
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
export function initializeApp(tempApp: any): boolean {
    const cloneResetValue = <T>(value: T): T => {
        if (value === null || typeof value !== 'object') return value;
        try {
            return structuredClone(value);
        } catch {
            return JSON.parse(JSON.stringify(value)) as T;
        }
    };
    flushPendingModificationTimers();
    musicPlayer.set(null);
    cleanActivated();
    const serializedVariableRuntimeBaselines = Array.isArray(tempApp?.[variableRuntimeBaselineSaveKey])
        ? tempApp[variableRuntimeBaselineSaveKey]
        : [];
    if (tempApp && typeof tempApp === 'object') {
        delete tempApp[variableRuntimeBaselineSaveKey];
    }
    const parseVersionParts = (value: unknown) => {
        if (typeof value !== 'string' || value.trim() === '') return null;
        const matches = value.match(/\d+/g);
        if (!matches || matches.length === 0) return null;
        return matches.map((part) => Number.parseInt(part, 10));
    };
    const isVersionLessThan = (value: unknown, target: string) => {
        const left = parseVersionParts(value);
        const right = parseVersionParts(target);
        if (!left || !right) return false;
        const maxLength = Math.max(left.length, right.length);
        for (let i = 0; i < maxLength; i++) {
            const l = left[i] ?? 0;
            const r = right[i] ?? 0;
            if (l < r) return true;
            if (l > r) return false;
        }
        return false;
    };
    const hasLegacyWordChangeEntity = (entity: any) => {
        if (!entity || typeof entity.idOfTheTextfieldWord !== 'string' || entity.idOfTheTextfieldWord === '') return false;
        return !!(
            entity.textfieldIsOn ||
            entity.customTextfieldIsOn ||
            typeof entity.wordChangeSelect !== 'undefined' ||
            typeof entity.wordChangeDeselect !== 'undefined'
        );
    };
    const hasLegacyWordChangeInRows = (rows: any[] | undefined) => {
        if (!Array.isArray(rows) || rows.length === 0) return false;
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            if (!row || !Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j++) {
                const choice = row.objects[j];
                if (hasLegacyWordChangeEntity(choice)) return true;
                if (!choice || !Array.isArray(choice.addons)) continue;
                for (let k = 0; k < choice.addons.length; k++) {
                    if ((choice.addons[k] as SelectableAddon)?.isSelectable && hasLegacyWordChangeEntity(choice.addons[k])) {
                        return true;
                    }
                }
            }
        }
        return false;
    };
    const hasLegacyChoiceFunctionEntity = (entity: any) => {
        if (!entity || typeof entity !== 'object') return false;
        return !!(
            entity.multiplyPointtypeIsOn ||
            entity.dividePointtypeIsOn ||
            entity.setPointtypeIsOn ||
            entity.addToAllowChoice ||
            typeof entity.idOfAllowChoice !== 'undefined' ||
            typeof entity.numbAddToAllowChoice !== 'undefined' ||
            entity.discountOther ||
            entity.changeWidth ||
            typeof entity.changeWidthList !== 'undefined' ||
            typeof entity.changeToThisWidth !== 'undefined' ||
            entity.deactivateOtherChoice ||
            typeof entity.deactivateThisChoice !== 'undefined' ||
            entity.changePointBar ||
            entity.changeBarBgColorIsOn ||
            entity.changeBarTextColorIsOn ||
            entity.changeBarIconColorIsOn ||
            typeof entity.changedBarBgColor !== 'undefined' ||
            typeof entity.changedBarTextColor !== 'undefined' ||
            typeof entity.changedBarIconColor !== 'undefined' ||
            entity.changeBackground ||
            entity.changeBgImage ||
            typeof entity.changedBgColorCode !== 'undefined' ||
            typeof entity.bgImage !== 'undefined'
        );
    };
    const hasLegacyChoiceFunctionInRows = (rows: any[] | undefined) => {
        if (!Array.isArray(rows) || rows.length === 0) return false;
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            if (!row || !Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j++) {
                const choice = row.objects[j];
                if (hasLegacyChoiceFunctionEntity(choice)) return true;
                if (!choice || !Array.isArray(choice.addons)) continue;
                for (let k = 0; k < choice.addons.length; k++) {
                    const addon = choice.addons[k] as SelectableAddon;
                    if (!addon?.isSelectable) continue;
                    if (hasLegacyChoiceFunctionEntity(addon)) return true;
                }
            }
        }
        return false;
    };
    const sourceEditorId = typeof tempApp.editor_id === 'string' ? tempApp.editor_id.trim().toLowerCase() : '';
    const sourceHasLegacyWords = Array.isArray(tempApp.words) && tempApp.words.some((word: any) => typeof word?.id === 'string' && word.id !== '');
    const sourceHasLegacyWordCategory = Array.isArray(tempApp.categories) && tempApp.categories.some((category: any) => category?.type === 'word');
    const sourceHasLegacyWordChanges = hasLegacyWordChangeInRows(tempApp.rows) || hasLegacyWordChangeInRows(tempApp.backpack);
    const sourceHasLegacyChoiceFunctions = hasLegacyChoiceFunctionInRows(tempApp.rows) || hasLegacyChoiceFunctionInRows(tempApp.backpack);
    const isLegacyEditorImport =
        sourceEditorId !== 'iccremix' ||
        sourceHasLegacyWords ||
        sourceHasLegacyWordCategory ||
        sourceHasLegacyWordChanges ||
        sourceHasLegacyChoiceFunctions;
    const shouldRunLegacyWordMigration =
        isLegacyEditorImport && (
            sourceHasLegacyWords ||
            sourceHasLegacyWordCategory ||
            sourceHasLegacyWordChanges ||
            isVersionLessThan(tempApp.projectVersion, '3.0.0') ||
            isVersionLessThan(tempApp.version, '3.0.0')
        );
    const normalizeMusicTrackSourceType = (track: any): 'audio' | 'youtube' => {
        const explicit = track?.sourceType;
        if (explicit === 'audio' || explicit === 'youtube') return explicit;
        const ytId = extractYouTubeVideoId(track?.data ?? '');
        return ytId ? 'youtube' : 'audio';
    };
    const normalizeMusicTrackData = (track: any): string => {
        const sourceType = normalizeMusicTrackSourceType(track);
        const rawData = String(track?.data ?? '').trim();
        if (sourceType === 'youtube') {
            const ytId = extractYouTubeVideoId(rawData);
            return ytId || rawData;
        }
        return rawData;
    };
    const ensureMusicSettings = (target: any) => {
        if (!target.musicSettings || typeof target.musicSettings !== 'object') target.musicSettings = {};
        const settings = target.musicSettings;
        if (!Array.isArray(settings.tracks)) settings.tracks = [];
        if (!Array.isArray(settings.soundEffects)) settings.soundEffects = [];
        if (settings.playbackMode !== 'shuffle' && settings.playbackMode !== 'loop-one' && settings.playbackMode !== 'loop-all' && settings.playbackMode !== 'ordered') {
            settings.playbackMode = 'loop-all';
        }
        if (typeof settings.autoPlay !== 'boolean') settings.autoPlay = false;
        for (let i = 0; i < settings.tracks.length; i += 1) {
            const track = settings.tracks[i];
            if (!track || typeof track !== 'object') {
                settings.tracks[i] = {
                    id: generateObjectId(0, 8),
                    name: `Track ${i + 1}`,
                    data: '',
                    sourceType: 'audio',
                    volume: 100,
                    pitch: 1,
                    order: i,
                    legacyBgmTargets: []
                };
                continue;
            }
            if (typeof track.id !== 'string' || track.id.trim() === '') track.id = generateObjectId(0, 8);
            if (typeof track.name !== 'string' || track.name.trim() === '') track.name = `Track ${i + 1}`;
            track.sourceType = normalizeMusicTrackSourceType(track);
            track.data = normalizeMusicTrackData(track);
            track.volume = Number.isFinite(Number(track.volume)) ? Number(track.volume) : 100;
            track.pitch = Number.isFinite(Number(track.pitch)) ? Number(track.pitch) : 1;
            track.order = i;
            if (!Array.isArray(track.legacyBgmTargets)) track.legacyBgmTargets = [];
            track.legacyBgmTargets = Array.from(new Set(track.legacyBgmTargets.filter((id: any) => typeof id === 'string' && id !== '')));
        }
        for (let i = 0; i < settings.soundEffects.length; i += 1) {
            const sfx = settings.soundEffects[i];
            if (!sfx || typeof sfx !== 'object') {
                settings.soundEffects[i] = {
                    id: `sfx_${generateObjectId(0, 8)}`,
                    name: `SFX ${i + 1}`,
                    data: '',
                    volume: 100,
                    pitch: 1
                };
                continue;
            }
            if (typeof sfx.id !== 'string' || sfx.id.trim() === '') sfx.id = `sfx_${generateObjectId(0, 8)}`;
            if (typeof sfx.name !== 'string' || sfx.name.trim() === '') sfx.name = `SFX ${i + 1}`;
            sfx.data = String(sfx.data ?? '');
            sfx.volume = Number.isFinite(Number(sfx.volume)) ? Number(sfx.volume) : 100;
            sfx.pitch = Number.isFinite(Number(sfx.pitch)) ? Number(sfx.pitch) : 1;
        }
        return settings;
    };
    type LegacyBgmRef = {
        id: string;
        name: string;
        sourceType: 'audio' | 'youtube';
        data: string;
    };
    const collectLegacyBgmRefsFromRows = (rows: any[] | undefined, refs: LegacyBgmRef[]) => {
        if (!Array.isArray(rows)) return;
        const pushRef = (entity: any) => {
            if (!entity || typeof entity !== 'object') return;
            if (!entity.setBgmIsOn || typeof entity.bgmId !== 'string' || entity.bgmId.trim() === '') return;
            const id = typeof entity.id === 'string' ? entity.id : '';
            if (!id) return;
            const sourceType: 'audio' | 'youtube' = entity.useAudioURL ? 'audio' : 'youtube';
            let data = String(entity.bgmId || '').trim();
            if (sourceType === 'youtube') {
                const ytId = extractYouTubeVideoId(data);
                data = ytId || data;
            }
            if (!data) return;
            const nameSource = String(entity.title || entity.debugTitle || entity.id || 'Legacy BGM').trim();
            refs.push({
                id,
                name: nameSource || 'Legacy BGM',
                sourceType,
                data
            });
        };
        for (let i = 0; i < rows.length; i += 1) {
            const row = rows[i];
            if (!row || !Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j += 1) {
                const choice = row.objects[j];
                pushRef(choice);
                if (!choice || !Array.isArray(choice.addons)) continue;
                for (let k = 0; k < choice.addons.length; k += 1) {
                    pushRef(choice.addons[k]);
                }
            }
        }
    };
    const migrateLegacyBgmRefsToMusicTracks = (target: any) => {
        const settings = ensureMusicSettings(target);
        const legacyRefs: LegacyBgmRef[] = [];
        collectLegacyBgmRefsFromRows(target.rows, legacyRefs);
        collectLegacyBgmRefsFromRows(target.backpack, legacyRefs);
        if (legacyRefs.length === 0) return;
        const trackLookup = new Map<string, any>();
        for (let i = 0; i < settings.tracks.length; i += 1) {
            const track = settings.tracks[i];
            const sourceType = normalizeMusicTrackSourceType(track);
            const data = normalizeMusicTrackData(track);
            const key = `${sourceType}::${data}`;
            trackLookup.set(key, track);
        }
        for (let i = 0; i < legacyRefs.length; i += 1) {
            const legacy = legacyRefs[i];
            const key = `${legacy.sourceType}::${legacy.data}`;
            let track = trackLookup.get(key);
            if (!track) {
                track = {
                    id: generateObjectId(0, 8),
                    name: legacy.name || `Legacy BGM ${settings.tracks.length + 1}`,
                    data: legacy.data,
                    sourceType: legacy.sourceType,
                    volume: 100,
                    pitch: 1,
                    order: settings.tracks.length,
                    legacyBgmTargets: []
                };
                settings.tracks.push(track);
                trackLookup.set(key, track);
            }
            if (!Array.isArray(track.legacyBgmTargets)) track.legacyBgmTargets = [];
            if (!track.legacyBgmTargets.includes(legacy.id)) {
                track.legacyBgmTargets.push(legacy.id);
            }
        }
        for (let i = 0; i < settings.tracks.length; i += 1) {
            settings.tracks[i].order = i;
        }
    };
    migrateLegacyBgmRefsToMusicTracks(tempApp);
    if (typeof tempApp.useTextEditor === 'undefined') tempApp.useTextEditor = false;
    tempApp.exportSiteTitle = normalizeExportSiteTitle(tempApp.exportSiteTitle);
    if (typeof tempApp.exportSiteFavicon !== 'string') tempApp.exportSiteFavicon = '';
    if (typeof tempApp.exportSiteShowBackpackButton !== 'boolean') tempApp.exportSiteShowBackpackButton = true;
    if (typeof tempApp.exportSiteShowSideMenuButton !== 'boolean') tempApp.exportSiteShowSideMenuButton = true;
    if (typeof tempApp.exportSiteHideScoresUpdated !== 'boolean') tempApp.exportSiteHideScoresUpdated = true;
    if (typeof tempApp.enableSmoothImageSwap !== 'boolean') tempApp.enableSmoothImageSwap = true;
    if (typeof tempApp.disableFastMobilePressDetectionMode !== 'boolean') tempApp.disableFastMobilePressDetectionMode = true;
    if (typeof tempApp.nearestSamplingDefaultOnImport !== 'boolean') tempApp.nearestSamplingDefaultOnImport = false;
    if (!Array.isArray(tempApp.globalSprites)) tempApp.globalSprites = [];
    if (typeof tempApp.viewerModeDefaultOn !== 'boolean') tempApp.viewerModeDefaultOn = false;
    if (typeof tempApp.showResizePopupOnLargeImport !== 'boolean') tempApp.showResizePopupOnLargeImport = true;
    if (typeof tempApp.jumpchainCyoaId !== 'string' || tempApp.jumpchainCyoaId.trim() === '') tempApp.jumpchainCyoaId = generateJumpchainCyoaId();
    if (!Array.isArray(tempApp.jumpchainExportRules)) tempApp.jumpchainExportRules = [];
    if (!Array.isArray(tempApp.jumpchainImportRules)) tempApp.jumpchainImportRules = [];
    if (!tempApp.jumpchainExclusions || typeof tempApp.jumpchainExclusions !== 'object') tempApp.jumpchainExclusions = {};
    if (!Array.isArray(tempApp.jumpchainExclusions.rowIds)) tempApp.jumpchainExclusions.rowIds = [];
    if (!Array.isArray(tempApp.jumpchainExclusions.groupIds)) tempApp.jumpchainExclusions.groupIds = [];
    if (!Array.isArray(tempApp.jumpchainExclusions.choiceIds)) tempApp.jumpchainExclusions.choiceIds = [];
    tempApp.jumpchainExclusions.rowIds = Array.from(new Set(tempApp.jumpchainExclusions.rowIds.filter((id: any) => typeof id === 'string' && id !== '')));
    tempApp.jumpchainExclusions.groupIds = Array.from(new Set(tempApp.jumpchainExclusions.groupIds.filter((id: any) => typeof id === 'string' && id !== '')));
    tempApp.jumpchainExclusions.choiceIds = Array.from(new Set(tempApp.jumpchainExclusions.choiceIds.filter((id: any) => typeof id === 'string' && id !== '')));
    for (let i = 0; i < tempApp.jumpchainExportRules.length; i++) {
        const rule = tempApp.jumpchainExportRules[i];
        if (!rule || typeof rule !== 'object') {
            tempApp.jumpchainExportRules.splice(i, 1);
            i--;
            continue;
        }
        if (typeof rule.id !== 'string' || rule.id === '') rule.id = generateObjectId(0, 8);
        if (typeof rule.targetCyoaId !== 'string') rule.targetCyoaId = '';
        if (typeof rule.name !== 'string') rule.name = '';
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};
    }
    for (let i = 0; i < tempApp.jumpchainImportRules.length; i++) {
        const rule = tempApp.jumpchainImportRules[i];
        if (!rule || typeof rule !== 'object') {
            tempApp.jumpchainImportRules.splice(i, 1);
            i--;
            continue;
        }
        if (typeof rule.id !== 'string' || rule.id === '') rule.id = generateObjectId(0, 8);
        if (typeof rule.sourceCyoaId !== 'string') rule.sourceCyoaId = '';
        if (typeof rule.name !== 'string') rule.name = '';
        if (!Array.isArray(rule.elements)) rule.elements = [];
        if (!rule.pointMappings || typeof rule.pointMappings !== 'object') rule.pointMappings = {};
        if (!rule.rowMappings || typeof rule.rowMappings !== 'object') rule.rowMappings = {};
        if (!rule.choiceMappings || typeof rule.choiceMappings !== 'object') rule.choiceMappings = {};

        const normalizedElements: any[] = [];
        for (let j = 0; j < rule.elements.length; j++) {
            const element = rule.elements[j];
            if (!element || typeof element !== 'object') continue;
            const sourceId = typeof element.sourceId === 'string' ? element.sourceId : '';
            const targetId = typeof element.targetId === 'string' ? element.targetId : '';
            const elementType = element.elementType === 'row' || element.elementType === 'choice' || element.elementType === 'point'
                ? element.elementType
                : 'row';
            const elementId = typeof element.id === 'string' && element.id !== '' ? element.id : generateObjectId(0, 8);
            normalizedElements.push({
                ...element,
                id: elementId,
                sourceId,
                targetId,
                elementType
            });
        }

        if (normalizedElements.length === 0) {
            const pushFromMap = (mapObject: any, elementType: 'point' | 'row' | 'choice') => {
                if (!mapObject || typeof mapObject !== 'object') return;
                const keys = Object.keys(mapObject);
                for (let k = 0; k < keys.length; k++) {
                    const sourceId = typeof keys[k] === 'string' ? keys[k] : '';
                    if (sourceId === '') continue;
                    const targetId = typeof mapObject[sourceId] === 'string' ? mapObject[sourceId] : '';
                    normalizedElements.push({
                        id: generateObjectId(0, 8),
                        sourceId,
                        elementType,
                        targetId
                    });
                }
            };
            pushFromMap(rule.pointMappings, 'point');
            pushFromMap(rule.rowMappings, 'row');
            pushFromMap(rule.choiceMappings, 'choice');
        }

        rule.elements = normalizedElements;
    }
    if (!Array.isArray(tempApp.savedImages)) tempApp.savedImages = [];
    tempApp.savedImages = tempApp.savedImages
        .filter((savedImage: any) => savedImage && typeof savedImage === 'object')
        .map((savedImage: any, index: number) => ({
            ...savedImage,
            id: typeof savedImage.id === 'string' && savedImage.id !== '' ? savedImage.id : `saved-image-${index + 1}`,
            image: typeof savedImage.image === 'string' ? savedImage.image : '',
            category: Number.isFinite(Number(savedImage.category)) ? Number(savedImage.category) : -1
        }));
    if (!Array.isArray(tempApp.imageTransformPresets)) tempApp.imageTransformPresets = [];
    tempApp.imageTransformPresets = tempApp.imageTransformPresets
        .filter((preset: any) => preset && typeof preset === 'object')
        .map((preset: any) => ({
            ...preset,
            id: typeof preset.id === 'string' && preset.id !== '' ? preset.id : generateObjectId(0, 8),
            name: typeof preset.name === 'string' && preset.name.trim() !== '' ? preset.name.trim() : 'Unnamed Preset',
            operations: Array.isArray(preset.operations)
                ? preset.operations.filter((op: any) => op && typeof op === 'object').map((op: any) => ({ ...op }))
                : [],
            createdAt: Number.isFinite(Number(preset.createdAt)) ? Number(preset.createdAt) : Date.now()
        }));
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
    clearVariableModificationRuntimeState(false);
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
    const appKeys = Object.keys(app);
    for (let i = 0; i < appKeys.length; i++) {
        const key = appKeys[i];
        if (!Object.prototype.hasOwnProperty.call(defaultApp, key)) {
            delete app[key];
        }
    }
    for (let i = 0; i < defaultKeys.length; i++) {
        const key = defaultKeys[i];
        app[key] = cloneResetValue(defaultApp[key]);
    }

    const migrateLegacyObjectGradientsInRows = (rows: any[] | undefined) => {
        if (!Array.isArray(rows)) return;
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            if (!row || typeof row !== 'object') continue;
            migrateLegacyObjectGradientToFilterBg(row.styling);
            if (!Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j++) {
                const choice = row.objects[j];
                if (!choice || typeof choice !== 'object') continue;
                migrateLegacyObjectGradientToFilterBg(choice.styling);
                if (!Array.isArray(choice.addons)) continue;
                for (let k = 0; k < choice.addons.length; k++) {
                    const addon = choice.addons[k];
                    if (!addon || typeof addon !== 'object') continue;
                    migrateLegacyObjectGradientToFilterBg(addon.styling);
                }
            }
        }
    };
    migrateLegacyObjectGradientToFilterBg(tempApp.styling);
    migrateLegacyObjectGradientsInRows(tempApp.rows);
    migrateLegacyObjectGradientsInRows(tempApp.backpack);
    if (Array.isArray(tempApp.rowDesignGroups)) {
        for (let i = 0; i < tempApp.rowDesignGroups.length; i++) {
            migrateLegacyObjectGradientToFilterBg(tempApp.rowDesignGroups[i]?.styling);
        }
    }
    if (Array.isArray(tempApp.objectDesignGroups)) {
        for (let i = 0; i < tempApp.objectDesignGroups.length; i++) {
            migrateLegacyObjectGradientToFilterBg(tempApp.objectDesignGroups[i]?.styling);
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
    // Migration: ICC Plus 2 words -> Remix variables + batch modifications
    if (isLegacyEditorImport || shouldRunLegacyWordMigration) {
        const wordToVariableId = new Map<string, string>();

        if (app.words && app.words.length > 0) {
            for (let i = 0; i < app.words.length; i++) {
                const word = app.words[i];
                if (!word?.id) continue;

                let variableId = word.id;
                const existingVariable = variableMap.get(variableId);

                if (!existingVariable) {
                    const newVar: Variable = {
                        id: variableId,
                        varType: 'string',
                        stringValue: word.replaceText || '',
                        migratedFromWord: true,
                        category: word.category,
                    };
                    app.variables.push(newVar);
                    variableMap.set(newVar.id, app.variables[app.variables.length - 1]);
                } else if (existingVariable.varType === 'string') {
                    if (typeof existingVariable.stringValue === 'undefined') {
                        existingVariable.stringValue = word.replaceText || '';
                    }
                } else {
                    variableId = checkDupId(`${word.id}_word`, variableMap);
                    const newVar: Variable = {
                        id: variableId,
                        varType: 'string',
                        stringValue: word.replaceText || '',
                        migratedFromWord: true,
                        category: word.category,
                    };
                    app.variables.push(newVar);
                    variableMap.set(newVar.id, app.variables[app.variables.length - 1]);
                }

                wordToVariableId.set(word.id, variableId);
            }
        }

        // Word categories were removed in Remix; map them to variable categories.
        if (app.categories && app.categories.length > 0) {
            for (let i = 0; i < app.categories.length; i++) {
                if (app.categories[i].type === 'word') {
                    app.categories[i].type = 'variable';
                }
            }
        }

        const textFieldKeys = new Set([
            'title', 'titleText', 'text', 'buttonText', 'debugTitle',
            'beforeText', 'afterText', 'customText', 'script',
            'defaultRowTitle', 'defaultRowText', 'defaultChoiceTitle', 'defaultChoiceText',
            'defaultAddonTitle', 'defaultAddonText',
            'defaultBeforePoint', 'defaultAfterPoint', 'defaultBeforeReq', 'defaultAfterReq',
            'defaultOrReq', 'defaultSelReq',
            'wordPromptText', 'wordPromptTextDeselect'
        ]);
        const sortedWordIds = Array.from(wordToVariableId.keys()).sort((a, b) => b.length - a.length);
        const replaceLegacyWordIdsInText = (input: string) => {
            let output = input;
            for (let i = 0; i < sortedWordIds.length; i++) {
                const wordId = sortedWordIds[i];
                const variableId = wordToVariableId.get(wordId) ?? wordId;
                const ref = `{/${variableId}/}`;
                const marker = `__ICC_WORD_REF_${i}__`;
                // Protect already-converted refs before replacing legacy raw IDs.
                output = output.split(ref).join(marker);
                output = output.split(wordId).join(ref);
                output = output.split(marker).join(ref);
            }
            return output;
        };
        const migrateWordTextReferences = (node: any) => {
            if (!node || typeof node !== 'object') return;
            if (Array.isArray(node)) {
                for (let i = 0; i < node.length; i++) {
                    migrateWordTextReferences(node[i]);
                }
                return;
            }
            const keys = Object.keys(node);
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                const value = node[key];
                if (typeof value === 'string') {
                    if (textFieldKeys.has(key)) {
                        node[key] = replaceLegacyWordIdsInText(value);
                    }
                } else if (value && typeof value === 'object') {
                    migrateWordTextReferences(value);
                }
            }
        };
        if (wordToVariableId.size > 0) {
            migrateWordTextReferences(app);
        }

        if (!app.batchVariableModifications) {
            app.batchVariableModifications = [];
        }
        const legacyBatchCategoryIdx = 0;
        let legacyBatchCategoryReady = false;
        const ensureLegacyBatchCategory = () => {
            if (legacyBatchCategoryReady) return;
            if (!app.categories) {
                app.categories = [];
            }
            const hasLegacyBatchCategory = app.categories.some((cat) => cat.type === 'batchVarMod' && cat.idx === legacyBatchCategoryIdx);
            if (!hasLegacyBatchCategory) {
                app.categories.push({
                    idx: legacyBatchCategoryIdx,
                    name: `Slot ${legacyBatchCategoryIdx + 1}`,
                    type: 'batchVarMod'
                });
            }
            legacyBatchCategoryReady = true;
        };
        const batchGroupIds = new Set(app.batchVariableModifications.map((group) => group.id));
        const appendUniqueBatchId = (ids: string[] | undefined, id: string) => {
            if (!ids || ids.length === 0) return [id];
            if (ids.includes(id)) return ids;
            return [...ids, id];
        };
        const legacyVariableCategoryIdx = (() => {
            const existingVariableCategory = app.categories?.find((cat) => cat.type === 'variable');
            if (typeof existingVariableCategory?.idx !== 'undefined') return existingVariableCategory.idx;
            if (!app.categories) app.categories = [];
            app.categories.push({
                idx: 0,
                name: 'Slot 1',
                type: 'variable'
            });
            return 0;
        })();
        const readLegacyRootString = (value: unknown): string => typeof value === 'string' ? value : '';
        const readLegacyColorString = (value: unknown): string => {
            if (typeof value === 'string') return value;
            if (value && typeof value === 'object') {
                const hexa = (value as { hexa?: unknown }).hexa;
                if (typeof hexa === 'string') return hexa;
            }
            return '';
        };
        const legacyGlobalBackgroundImage = (() => {
            const fromDefault = readLegacyRootString(tempApp.defaultBgImage).trim();
            if (fromDefault !== '') return fromDefault;
            const fromStyling = readLegacyRootString(tempApp.styling?.backgroundImage).trim();
            if (fromStyling !== '') return fromStyling;
            return readLegacyRootString(app.styling?.backgroundImage).trim();
        })();
        const legacyGlobalBackgroundColor = (() => {
            const fromStyling = readLegacyColorString(tempApp.styling?.backgroundColor).trim();
            if (fromStyling !== '') return fromStyling;
            const fromStack = Array.isArray(tempApp.bgColorStack) && tempApp.bgColorStack.length > 0
                ? readLegacyColorString(tempApp.bgColorStack[tempApp.bgColorStack.length - 1]?.data).trim()
                : '';
            if (fromStack !== '') return fromStack;
            const fromDefault = readLegacyColorString(tempApp.defaultBgColor).trim();
            if (fromDefault !== '') return fromDefault;
            const fromCurrent = readLegacyColorString(app.styling?.backgroundColor).trim();
            return fromCurrent !== '' ? fromCurrent : '#FFFFFFFF';
        })();
        const legacyGlobalBackgroundStartsAsImage = legacyGlobalBackgroundImage !== '';
        const legacyPointBarBackgroundColor = (() => {
            const fromStyling = readLegacyColorString(tempApp.styling?.barBackgroundColor).trim();
            if (fromStyling !== '') return fromStyling;
            const fromStack = Array.isArray(tempApp.barBgColorStack) && tempApp.barBgColorStack.length > 0
                ? readLegacyColorString(tempApp.barBgColorStack[tempApp.barBgColorStack.length - 1]?.data).trim()
                : '';
            if (fromStack !== '') return fromStack;
            const fromDefault = readLegacyColorString(tempApp.defaultBarBgColor).trim();
            if (fromDefault !== '') return fromDefault;
            const fromCurrent = readLegacyColorString(app.styling?.barBackgroundColor).trim();
            return fromCurrent !== '' ? fromCurrent : '#FFFFFFFF';
        })();
        const legacyPointBarTextColor = (() => {
            const fromStyling = readLegacyColorString(tempApp.styling?.barTextColor).trim();
            if (fromStyling !== '') return fromStyling;
            const fromStack = Array.isArray(tempApp.barTextColorStack) && tempApp.barTextColorStack.length > 0
                ? readLegacyColorString(tempApp.barTextColorStack[tempApp.barTextColorStack.length - 1]?.data).trim()
                : '';
            if (fromStack !== '') return fromStack;
            const fromDefault = readLegacyColorString(tempApp.defaultBarTextColor).trim();
            if (fromDefault !== '') return fromDefault;
            const fromCurrent = readLegacyColorString(app.styling?.barTextColor).trim();
            return fromCurrent !== '' ? fromCurrent : '#000000';
        })();
        const legacyPointBarIconColor = (() => {
            const fromStyling = readLegacyColorString(tempApp.styling?.barIconColor).trim();
            if (fromStyling !== '') return fromStyling;
            const fromStack = Array.isArray(tempApp.barIconColorStack) && tempApp.barIconColorStack.length > 0
                ? readLegacyColorString(tempApp.barIconColorStack[tempApp.barIconColorStack.length - 1]?.data).trim()
                : '';
            if (fromStack !== '') return fromStack;
            const fromDefault = readLegacyColorString(tempApp.defaultBarIconColor).trim();
            if (fromDefault !== '') return fromDefault;
            const fromCurrent = readLegacyColorString(app.styling?.barIconColor).trim();
            return fromCurrent !== '' ? fromCurrent : '#0000008A';
        })();
        const ensureWordTargetVariableId = (wordId: string) => {
            let variableId = wordToVariableId.get(wordId) ?? wordId;
            const existing = variableMap.get(variableId);

            if (!existing || existing.varType !== 'string') {
                variableId = checkDupId(variableId || generateVariableId(0, 4), variableMap);
                const fallbackVar: Variable = {
                    id: variableId,
                    varType: 'string',
                    stringValue: '',
                    migratedFromWord: true
                };
                app.variables.push(fallbackVar);
                variableMap.set(variableId, app.variables[app.variables.length - 1]);
            }

            wordToVariableId.set(wordId, variableId);
            return variableId;
        };
        if (!app.savedImages) app.savedImages = [];
        const savedImageIds = new Set<string>();
        const savedImageByData = new Map<string, string>();
        for (let i = 0; i < app.savedImages.length; i++) {
            const savedImage = app.savedImages[i];
            if (!savedImage) continue;
            if (typeof savedImage.id === 'string' && savedImage.id !== '') savedImageIds.add(savedImage.id);
            if (typeof savedImage.id === 'string' && savedImage.id !== '' && typeof savedImage.image === 'string' && savedImage.image !== '') {
                savedImageByData.set(savedImage.image, savedImage.id);
            }
        }
        const ensureLegacySavedImageId = (baseId: string, imageData: string) => {
            const normalizedImage = String(imageData ?? '');
            if (normalizedImage === '') return '';

            const existing = savedImageByData.get(normalizedImage);
            if (existing) return existing;

            const savedImageId = checkDupId(baseId, savedImageIds);
            savedImageIds.add(savedImageId);
            app.savedImages!.push({
                id: savedImageId,
                image: normalizedImage
            });
            savedImageByData.set(normalizedImage, savedImageId);
            return savedImageId;
        };
        const ensureLegacyStringVariable = (baseId: string, initialValue: string) => {
            const existingVariable = variableMap.get(baseId);
            if (existingVariable?.varType === 'string') {
                if (typeof existingVariable.stringValue === 'undefined') existingVariable.stringValue = initialValue;
                if (typeof existingVariable.category === 'undefined') existingVariable.category = legacyVariableCategoryIdx;
                return existingVariable.id;
            }

            const variableId = existingVariable ? checkDupId(baseId, variableMap) : baseId;
            const migratedVariable: Variable = {
                id: variableId,
                varType: 'string',
                stringValue: initialValue,
                category: legacyVariableCategoryIdx
            };
            app.variables.push(migratedVariable);
            variableMap.set(variableId, app.variables[app.variables.length - 1]);
            return variableId;
        };
        let legacyBackgroundImageVariableId: string | null = null;
        let legacyBackgroundColorVariableId: string | null = null;
        let legacyPointBarBackgroundColorVariableId: string | null = null;
        let legacyPointBarTextColorVariableId: string | null = null;
        let legacyPointBarIconColorVariableId: string | null = null;
        const legacyAllowedChoicesVariableByRowId = new Map<string, string>();
        const ensureLegacyBackgroundImageVariable = () => {
            if (legacyBackgroundImageVariableId) return legacyBackgroundImageVariableId;

            const initialSavedImageId = legacyGlobalBackgroundImage !== ''
                ? ensureLegacySavedImageId('legacy_global_background_initial', legacyGlobalBackgroundImage)
                : '';
            legacyBackgroundImageVariableId = ensureLegacyStringVariable('__legacy_background_image__', initialSavedImageId);

            app.styling.backgroundImageUseSavedImage = true;
            if (typeof app.styling.backgroundImageSavedImageId !== 'string') {
                app.styling.backgroundImageSavedImageId = initialSavedImageId;
            }
            if (!app.styling.varExpressions || typeof app.styling.varExpressions !== 'object') app.styling.varExpressions = {};
            app.styling.varExpressions.backgroundImageSavedImageId = `{/${legacyBackgroundImageVariableId}/}`;
            return legacyBackgroundImageVariableId;
        };
        const ensureLegacyBackgroundColorVariable = () => {
            if (legacyBackgroundColorVariableId) return legacyBackgroundColorVariableId;

            legacyBackgroundColorVariableId = ensureLegacyStringVariable('__legacy_background_color__', legacyGlobalBackgroundColor);
            if (!app.varExpressions || typeof app.varExpressions !== 'object') app.varExpressions = {};
            app.varExpressions.backgroundColor = `{/${legacyBackgroundColorVariableId}/}`;
            return legacyBackgroundColorVariableId;
        };
        const ensureLegacyPointBarBackgroundColorVariable = () => {
            if (legacyPointBarBackgroundColorVariableId) return legacyPointBarBackgroundColorVariableId;

            legacyPointBarBackgroundColorVariableId = ensureLegacyStringVariable('__legacy_point_bar_background_color__', legacyPointBarBackgroundColor);
            if (!app.varExpressions || typeof app.varExpressions !== 'object') app.varExpressions = {};
            app.varExpressions.barBackgroundColor = `{/${legacyPointBarBackgroundColorVariableId}/}`;
            return legacyPointBarBackgroundColorVariableId;
        };
        const ensureLegacyPointBarTextColorVariable = () => {
            if (legacyPointBarTextColorVariableId) return legacyPointBarTextColorVariableId;

            legacyPointBarTextColorVariableId = ensureLegacyStringVariable('__legacy_point_bar_text_color__', legacyPointBarTextColor);
            if (!app.varExpressions || typeof app.varExpressions !== 'object') app.varExpressions = {};
            app.varExpressions.barTextColor = `{/${legacyPointBarTextColorVariableId}/}`;
            return legacyPointBarTextColorVariableId;
        };
        const ensureLegacyPointBarIconColorVariable = () => {
            if (legacyPointBarIconColorVariableId) return legacyPointBarIconColorVariableId;

            legacyPointBarIconColorVariableId = ensureLegacyStringVariable('__legacy_point_bar_icon_color__', legacyPointBarIconColor);
            if (!app.varExpressions || typeof app.varExpressions !== 'object') app.varExpressions = {};
            app.varExpressions.barIconColor = `{/${legacyPointBarIconColorVariableId}/}`;
            return legacyPointBarIconColorVariableId;
        };
        const ensureLegacyIntVariable = (baseId: string, initialValue: number) => {
            const existingVariable = variableMap.get(baseId);
            if (existingVariable?.varType === 'int') {
                if (typeof existingVariable.numValue === 'undefined') existingVariable.numValue = initialValue;
                if (typeof existingVariable.category === 'undefined') existingVariable.category = legacyVariableCategoryIdx;
                return existingVariable.id;
            }

            const variableId = existingVariable ? checkDupId(baseId, variableMap) : baseId;
            const migratedVariable: Variable = {
                id: variableId,
                varType: 'int',
                numValue: initialValue,
                category: legacyVariableCategoryIdx
            };
            app.variables.push(migratedVariable);
            variableMap.set(variableId, app.variables[app.variables.length - 1]);
            return variableId;
        };
        const getLegacyAllowChoiceRowTargets = (rawValue: unknown): string[] => {
            const rawTargets = Array.isArray(rawValue)
                ? rawValue
                : typeof rawValue === 'string'
                    ? rawValue.split(',')
                    : [];
            const normalizedTargets = new Set<string>();

            for (let i = 0; i < rawTargets.length; i++) {
                const rawTarget = typeof rawTargets[i] === 'string' ? rawTargets[i].trim() : '';
                if (rawTarget !== '') normalizedTargets.add(rawTarget);
            }
            return [...normalizedTargets];
        };
        const ensureLegacyAllowedChoicesVariableForRow = (rowId: string) => {
            if (legacyAllowedChoicesVariableByRowId.has(rowId)) {
                return legacyAllowedChoicesVariableByRowId.get(rowId)!;
            }

            const targetRow = rowMap.get(rowId);
            if (typeof targetRow === 'undefined') return '';

            const initialAllowedChoices = Number.isFinite(Number(targetRow.allowedChoices))
                ? Number(targetRow.allowedChoices)
                : -1;
            targetRow.allowedChoices = initialAllowedChoices;
            if (!targetRow.varExpressions || typeof targetRow.varExpressions !== 'object') targetRow.varExpressions = {};

            const safeRowId = rowId
                .replace(/[^a-zA-Z0-9_-]/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_+|_+$/g, '') || 'row';
            const variableId = ensureLegacyIntVariable(`__legacy_allowed_choices_add_${safeRowId}__`, 0);
            targetRow.varExpressions.allowedChoices = `(${initialAllowedChoices}) + {/${variableId}/}`;

            legacyAllowedChoicesVariableByRowId.set(rowId, variableId);
            return variableId;
        };
        const migrateLegacyAllowChoiceFunction = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object') return;
            if (!entity.addToAllowChoice) return;

            const rowTargets = getLegacyAllowChoiceRowTargets(entity.idOfAllowChoice);
            const deltaRaw = Number(entity.numbAddToAllowChoice ?? 0);
            const delta = Number.isFinite(deltaRaw) ? deltaRaw : 0;
            const legacyMods: VariableModification[] = [];

            for (let i = 0; i < rowTargets.length; i++) {
                const variableId = ensureLegacyAllowedChoicesVariableForRow(rowTargets[i]);
                if (variableId === '') continue;
                legacyMods.push({
                    variableId,
                    operation: 'add',
                    value: delta
                });
            }

            if (legacyMods.length > 0) {
                if (!Array.isArray(entity.variableModifications)) entity.variableModifications = [];
                for (let i = 0; i < legacyMods.length; i++) {
                    entity.variableModifications.push(legacyMods[i]);
                }
            }

            delete entity.addToAllowChoice;
            delete entity.idOfAllowChoice;
            delete entity.numbAddToAllowChoice;
            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.addToAllowChoice;
                delete entity.varExpressions.idOfAllowChoice;
                delete entity.varExpressions.numbAddToAllowChoice;
            }
        };
        const createLegacyWordBatchGroup = (baseId: string, targetVariableId: string, value: string) => {
            ensureLegacyBatchCategory();
            const groupId = checkDupId(baseId, batchGroupIds);
            batchGroupIds.add(groupId);
            app.batchVariableModifications!.push({
                id: groupId,
                category: legacyBatchCategoryIdx,
                modifications: [
                    {
                        targetType: 'variable',
                        targetId: targetVariableId,
                        operation: 'set',
                        value
                    }
                ]
            });
            return groupId;
        };
        const toLegacyPointExpression = (input: unknown) => {
            if (typeof input !== 'string') return '';
            return input.replace(/\{([^{}]+)\}/g, (match, rawId) => {
                const pointId = String(rawId ?? '').trim();
                if (!pointId) return match;
                return pointTypeMap.has(pointId) ? `?/${pointId}/?` : match;
            });
        };
        const normalizeLegacyPointTargets = (value: unknown): string[] => {
            if (Array.isArray(value)) {
                return value
                    .map((item) => typeof item === 'string' ? item.trim() : '')
                    .filter((item) => item !== '');
            }
            if (typeof value === 'string' && value.trim() !== '') {
                return [value.trim()];
            }
            return [];
        };
        const migrateLegacyPointFunctionToBatch = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object') return;
            if (!app.batchVariableModifications) app.batchVariableModifications = [];

            const modifications: BatchVariableModification[] = [];
            const reversibleMods: BatchVariableModification[] = [];

            if (entity.multiplyPointtypeIsOn) {
                const targets = normalizeLegacyPointTargets(entity.pointTypeToMultiply);
                for (let i = 0; i < targets.length; i++) {
                    const targetId = targets[i];
                    if (entity.multiplyPointtypeIsId && typeof entity.multiplyWithThis === 'string' && entity.multiplyWithThis.trim() !== '') {
                        const mod: BatchVariableModification = {
                            targetType: 'point',
                            targetId,
                            operation: 'multiply',
                            value: 0,
                            varExpressions: {
                                value: `?/${entity.multiplyWithThis.trim()}/?`
                            }
                        };
                        modifications.push(mod);
                        reversibleMods.push(mod);
                    } else {
                        const mod: BatchVariableModification = {
                            targetType: 'point',
                            targetId,
                            operation: 'multiply',
                            value: entity.multiplyWithThis ?? 0
                        };
                        modifications.push(mod);
                        reversibleMods.push(mod);
                    }
                }
            }

            if (entity.dividePointtypeIsOn) {
                const targets = normalizeLegacyPointTargets(entity.pointTypeToDivide);
                for (let i = 0; i < targets.length; i++) {
                    const mod: BatchVariableModification = {
                        targetType: 'point',
                        targetId: targets[i],
                        operation: 'divide',
                        value: entity.divideWithThis ?? 1
                    };
                    modifications.push(mod);
                    reversibleMods.push(mod);
                }
            }

            if (entity.setPointtypeIsOn) {
                const targets = normalizeLegacyPointTargets(entity.pointTypeToSet);
                const setExpression = toLegacyPointExpression(String(entity.setWithThis ?? '0')) || String(entity.setWithThis ?? '0');
                for (let i = 0; i < targets.length; i++) {
                    modifications.push({
                        targetType: 'point',
                        targetId: targets[i],
                        operation: 'set',
                        value: 0,
                        varExpressions: {
                            value: setExpression
                        }
                    });
                }
            }

            if (modifications.length === 0) return;

            ensureLegacyBatchCategory();
            const baseId = typeof entity.id === 'string' && entity.id !== '' ? entity.id : 'legacy_choice';
            const groupId = checkDupId(`legacy_point_ops_${baseId}`, batchGroupIds);
            batchGroupIds.add(groupId);
            app.batchVariableModifications.push({
                id: groupId,
                category: legacyBatchCategoryIdx,
                modifications
            });
            entity.batchModificationIds = appendUniqueBatchId(entity.batchModificationIds, groupId);

            if (reversibleMods.length > 0) {
                const deselectMods: BatchVariableModification[] = [];
                for (let i = reversibleMods.length - 1; i >= 0; i--) {
                    const source = reversibleMods[i];
                    if (source.operation !== 'multiply' && source.operation !== 'divide') continue;

                    const inverse: BatchVariableModification = {
                        targetType: 'point',
                        targetId: source.targetId,
                        operation: source.operation === 'multiply' ? 'divide' : 'multiply'
                    };
                    if (source.varExpressions?.value) {
                        inverse.value = 0;
                        inverse.varExpressions = { value: source.varExpressions.value };
                    } else if (typeof source.value !== 'undefined') {
                        inverse.value = source.value;
                    }
                    deselectMods.push(inverse);
                }

                if (deselectMods.length > 0) {
                    const deselectGroupId = checkDupId(`legacy_point_ops_deselect_${baseId}`, batchGroupIds);
                    batchGroupIds.add(deselectGroupId);
                    app.batchVariableModifications.push({
                        id: deselectGroupId,
                        category: legacyBatchCategoryIdx,
                        modifications: deselectMods
                    });
                    entity.batchModificationIdsOnDeselect = appendUniqueBatchId(entity.batchModificationIdsOnDeselect, deselectGroupId);
                }
            }

            delete entity.multiplyPointtypeIsOn;
            delete entity.pointTypeToMultiply;
            delete entity.multiplyWithThis;
            delete entity.multiplyPointtypeIsId;
            delete entity.dividePointtypeIsOn;
            delete entity.pointTypeToDivide;
            delete entity.divideWithThis;
            delete entity.setPointtypeIsOn;
            delete entity.pointTypeToSet;
            delete entity.setWithThis;
            delete entity.multiplyPointtypeIsOnCheck;
            delete entity.dividePointtypeIsOnCheck;
            delete entity.setPointtypeIsOnCheck;
            delete entity.startingSumAtMultiply;
            delete entity.startingSumAtDivide;
            delete entity.startingSumAtSet;

            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.multiplyPointtypeIsOn;
                delete entity.varExpressions.pointTypeToMultiply;
                delete entity.varExpressions.multiplyWithThis;
                delete entity.varExpressions.multiplyPointtypeIsId;
                delete entity.varExpressions.dividePointtypeIsOn;
                delete entity.varExpressions.pointTypeToDivide;
                delete entity.varExpressions.divideWithThis;
                delete entity.varExpressions.setPointtypeIsOn;
                delete entity.varExpressions.pointTypeToSet;
                delete entity.varExpressions.setWithThis;
            }
        };
        const normalizeLegacyDeactivateList = (rawValue: unknown): string => {
            const parts = Array.isArray(rawValue)
                ? rawValue
                : typeof rawValue === 'string'
                    ? rawValue.split(',')
                    : [];

            const normalized: string[] = [];
            for (let i = 0; i < parts.length; i++) {
                const rawPart = typeof parts[i] === 'string' ? parts[i].trim() : '';
                if (rawPart === '') continue;

                const item = rawPart.split('/ON#');
                let id = item[0]?.trim() ?? '';
                if (id === '') continue;

                const choiceMatch = id.match(/^\[\s*\/(.+)\/\s*\]$/);
                if (choiceMatch) id = choiceMatch[1].trim();
                const groupMatch = id.match(/^\(\s*\/(.+)\/\s*\)$/);
                if (groupMatch) id = groupMatch[1].trim();
                if (id === '') continue;

                const parsedCount = Number.parseInt((item[1] ?? '').trim(), 10);
                if (Number.isFinite(parsedCount) && parsedCount !== 0) {
                    normalized.push(`${id}/ON#${parsedCount}`);
                } else {
                    normalized.push(id);
                }
            }

            return normalized.join(',');
        };
        const migrateLegacyDeactivateFunction = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object' || !entity.deactivateOtherChoice) return;

            const normalizedTargets = normalizeLegacyDeactivateList(entity.deactivateThisChoice);
            if (normalizedTargets === '') {
                delete entity.deactivateOtherChoice;
                delete entity.deactivateThisChoice;
            } else {
                entity.deactivateThisChoice = normalizedTargets;
            }

            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                if (!entity.deactivateOtherChoice) {
                    delete entity.varExpressions.deactivateOtherChoice;
                }
                if (typeof entity.deactivateThisChoice === 'undefined') {
                    delete entity.varExpressions.deactivateThisChoice;
                }
            }
        };
        const clearLegacyDiscountFunctionFields = (entity: any) => {
            delete entity.discountOther;
            delete entity.discountLowLimitIsOn;
            delete entity.discountLowLimit;
            delete entity.discountShow;
            delete entity.replaceScoreText;
            delete entity.hideScoreValue;
            delete entity.hideScoreIcon;
            delete entity.discountBeforeText;
            delete entity.discountAfterText;
            delete entity.isDisChoices;
            delete entity.discountRows;
            delete entity.discountChoices;
            delete entity.discountGroups;
            delete entity.discountPointTypes;
            delete entity.discountOperator;
            delete entity.discountValue;
            delete entity.stackableDiscount;
            delete entity.useDiscountCount;
            delete entity.discountCount;
            delete entity.numDiscountChoices;
            delete entity.appliedDisChoices;

            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.discountOther;
                delete entity.varExpressions.discountLowLimitIsOn;
                delete entity.varExpressions.discountLowLimit;
                delete entity.varExpressions.discountShow;
                delete entity.varExpressions.replaceScoreText;
                delete entity.varExpressions.hideScoreValue;
                delete entity.varExpressions.hideScoreIcon;
                delete entity.varExpressions.discountBeforeText;
                delete entity.varExpressions.discountAfterText;
                delete entity.varExpressions.isDisChoices;
                delete entity.varExpressions.discountRows;
                delete entity.varExpressions.discountChoices;
                delete entity.varExpressions.discountGroups;
                delete entity.varExpressions.discountPointTypes;
                delete entity.varExpressions.discountOperator;
                delete entity.varExpressions.discountValue;
                delete entity.varExpressions.stackableDiscount;
                delete entity.varExpressions.useDiscountCount;
                delete entity.varExpressions.discountCount;
                delete entity.varExpressions.numDiscountChoices;
                delete entity.varExpressions.appliedDisChoices;
            }
        };
        const clearLegacyChangeChoicesPerRowFunctionFields = (entity: any) => {
            delete entity.changeWidth;
            delete entity.changeWidthList;
            delete entity.changeToThisWidth;
            delete entity.defaultWidth;
            delete entity.widthStack;

            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.changeWidth;
                delete entity.varExpressions.changeWidthList;
                delete entity.varExpressions.changeToThisWidth;
                delete entity.varExpressions.defaultWidth;
                delete entity.varExpressions.widthStack;
            }
        };
        const disableLegacyUnmigratedFunctions = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object') return;
            if (entity.discountOther) {
                clearLegacyDiscountFunctionFields(entity);
            }
            if (entity.changeWidth) {
                clearLegacyChangeChoicesPerRowFunctionFields(entity);
            }
        };
        const migrateLegacyScoreExpressions = (scores: any[] | undefined) => {
            if (!isLegacyEditorImport || !Array.isArray(scores) || scores.length === 0) return;
            for (let i = 0; i < scores.length; i++) {
                const score = scores[i];
                if (!score || typeof score !== 'object' || !score.useExpression) continue;

                let legacyExpression = '';
                if (typeof score.expValue === 'string') {
                    legacyExpression = score.expValue;
                } else if (typeof score.value === 'string') {
                    legacyExpression = score.value;
                }
                if (legacyExpression.trim() === '') continue;

                score.expValue = toLegacyPointExpression(legacyExpression);
                score.useExpression = true;
                if (typeof score.setValue === 'undefined') score.setValue = false;
            }
        };
        const migrateLegacyWordChangeFunction = (entity: any) => {
            if (!entity || typeof entity.idOfTheTextfieldWord !== 'string' || entity.idOfTheTextfieldWord === '') return;
            const hasWordChangeData =
                entity.textfieldIsOn ||
                entity.customTextfieldIsOn ||
                typeof entity.wordChangeSelect !== 'undefined' ||
                typeof entity.wordChangeDeselect !== 'undefined';
            if (!hasWordChangeData) return;

            const targetVariableId = ensureWordTargetVariableId(entity.idOfTheTextfieldWord);
            const usesLegacyPlayerInput = !!entity.customTextfieldIsOn;

            // ICC Plus 2 "Allows the Player to Set Word" maps to Remix "Write Variable".
            if (usesLegacyPlayerInput) {
                entity.textfieldIsOn = true;
                entity.customTextfieldIsOn = true;
                entity.idOfTheTextfieldWord = targetVariableId;
                if (typeof entity.wordPromptText === 'undefined') entity.wordPromptText = '';
                if (typeof entity.wordChangeSelect === 'undefined') entity.wordChangeSelect = '';
                return;
            }

            const baseId = typeof entity.id === 'string' && entity.id !== '' ? entity.id : 'legacy_choice';
            const selectGroupId = createLegacyWordBatchGroup(`legacy_word_select_${baseId}`, targetVariableId, String(entity.wordChangeSelect ?? ''));
            const deselectGroupId = createLegacyWordBatchGroup(`legacy_word_deselect_${baseId}`, targetVariableId, String(entity.wordChangeDeselect ?? ''));

            entity.batchModificationIds = appendUniqueBatchId(entity.batchModificationIds, selectGroupId);
            entity.batchModificationIdsOnDeselect = appendUniqueBatchId(entity.batchModificationIdsOnDeselect, deselectGroupId);

            delete entity.textfieldIsOn;
            delete entity.customTextfieldIsOn;
            delete entity.idOfTheTextfieldWord;
            delete entity.wordPromptText;
            delete entity.wordChangeSelect;
            delete entity.wordChangeDeselect;
        };
        const appendLegacyVariableSet = (entity: any, variableId: string, value: string) => {
            if (!entity.variableModifications) entity.variableModifications = [];
            entity.variableModifications.push({
                variableId,
                operation: 'set',
                value
            } as VariableModification);
        };
        const clearLegacyBackgroundFunctionFields = (entity: any) => {
            delete entity.changeBackground;
            delete entity.changeBgImage;
            delete entity.changedBgColorCode;
            delete entity.bgImage;
            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.changeBackground;
                delete entity.varExpressions.changeBgImage;
                delete entity.varExpressions.changedBgColorCode;
                delete entity.varExpressions.bgImage;
            }
        };
        const migrateLegacyBackgroundChangeFunction = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object' || !entity.changeBackground) return;

            const usesImage = !!entity.changeBgImage;
            const baseId = typeof entity.id === 'string' && entity.id !== '' ? entity.id : 'legacy_background';

            if (usesImage) {
                const legacyImage = typeof entity.bgImage === 'string' ? entity.bgImage.trim() : '';
                if (legacyImage !== '') {
                    const sharedImageVariableId = ensureLegacyBackgroundImageVariable();
                    const savedImageId = ensureLegacySavedImageId(`legacy_background_image_${baseId}`, legacyImage);
                    appendLegacyVariableSet(entity, sharedImageVariableId, savedImageId);
                }
                clearLegacyBackgroundFunctionFields(entity);
                return;
            }

            // ICC Plus 2 could not apply color-change background functions when the global background was image-based.
            if (legacyGlobalBackgroundStartsAsImage) {
                clearLegacyBackgroundFunctionFields(entity);
                return;
            }

            const legacyColor = typeof entity.changedBgColorCode === 'string' ? entity.changedBgColorCode.trim() : '';
            if (legacyColor !== '') {
                const sharedColorVariableId = ensureLegacyBackgroundColorVariable();
                appendLegacyVariableSet(entity, sharedColorVariableId, legacyColor);
            }
            clearLegacyBackgroundFunctionFields(entity);
        };
        const clearLegacyPointBarChangeFunctionFields = (entity: any) => {
            delete entity.changePointBar;
            delete entity.changeBarBgColorIsOn;
            delete entity.changeBarTextColorIsOn;
            delete entity.changeBarIconColorIsOn;
            delete entity.changedBarBgColor;
            delete entity.changedBarTextColor;
            delete entity.changedBarIconColor;
            if (entity.varExpressions && typeof entity.varExpressions === 'object') {
                delete entity.varExpressions.changePointBar;
                delete entity.varExpressions.changeBarBgColorIsOn;
                delete entity.varExpressions.changeBarTextColorIsOn;
                delete entity.varExpressions.changeBarIconColorIsOn;
                delete entity.varExpressions.changedBarBgColor;
                delete entity.varExpressions.changedBarTextColor;
                delete entity.varExpressions.changedBarIconColor;
            }
        };
        const migrateLegacyPointBarChangeFunction = (entity: any) => {
            if (!isLegacyEditorImport || !entity || typeof entity !== 'object' || !entity.changePointBar) return;

            const usesBarBgColor = !!entity.changeBarBgColorIsOn;
            const usesBarTextColor = !!entity.changeBarTextColorIsOn;
            const usesBarIconColor = !!entity.changeBarIconColorIsOn;

            if (usesBarBgColor) {
                const legacyBarBgColor = readLegacyColorString(entity.changedBarBgColor).trim();
                if (legacyBarBgColor !== '') {
                    const sharedBarBgVariableId = ensureLegacyPointBarBackgroundColorVariable();
                    appendLegacyVariableSet(entity, sharedBarBgVariableId, legacyBarBgColor);
                }
            }
            if (usesBarTextColor) {
                const legacyBarTextColor = readLegacyColorString(entity.changedBarTextColor).trim();
                if (legacyBarTextColor !== '') {
                    const sharedBarTextVariableId = ensureLegacyPointBarTextColorVariable();
                    appendLegacyVariableSet(entity, sharedBarTextVariableId, legacyBarTextColor);
                }
            }
            if (usesBarIconColor) {
                const legacyBarIconColor = readLegacyColorString(entity.changedBarIconColor).trim();
                if (legacyBarIconColor !== '') {
                    const sharedBarIconVariableId = ensureLegacyPointBarIconColorVariable();
                    appendLegacyVariableSet(entity, sharedBarIconVariableId, legacyBarIconColor);
                }
            }

            clearLegacyPointBarChangeFunctionFields(entity);
        };
        for (const row of app.rows) {
            for (const choice of row.objects) {
                disableLegacyUnmigratedFunctions(choice);
                migrateLegacyAllowChoiceFunction(choice);
                migrateLegacyDeactivateFunction(choice);
                migrateLegacyWordChangeFunction(choice);
                migrateLegacyPointFunctionToBatch(choice);
                migrateLegacyBackgroundChangeFunction(choice);
                migrateLegacyPointBarChangeFunction(choice);
                migrateLegacyScoreExpressions(choice?.scores);
                for (const addon of choice.addons) {
                    if ((addon as SelectableAddon).isSelectable) {
                        disableLegacyUnmigratedFunctions(addon);
                        migrateLegacyAllowChoiceFunction(addon);
                        migrateLegacyDeactivateFunction(addon);
                        migrateLegacyWordChangeFunction(addon);
                        migrateLegacyPointFunctionToBatch(addon);
                        migrateLegacyBackgroundChangeFunction(addon);
                        migrateLegacyPointBarChangeFunction(addon);
                        migrateLegacyScoreExpressions((addon as SelectableAddon).scores);
                    }
                }
            }
        }
        for (const row of app.backpack) {
            for (const choice of row.objects) {
                disableLegacyUnmigratedFunctions(choice);
                migrateLegacyAllowChoiceFunction(choice);
                migrateLegacyDeactivateFunction(choice);
                migrateLegacyWordChangeFunction(choice);
                migrateLegacyPointFunctionToBatch(choice);
                migrateLegacyBackgroundChangeFunction(choice);
                migrateLegacyPointBarChangeFunction(choice);
                migrateLegacyScoreExpressions(choice?.scores);
                for (const addon of choice.addons) {
                    if ((addon as SelectableAddon).isSelectable) {
                        disableLegacyUnmigratedFunctions(addon);
                        migrateLegacyAllowChoiceFunction(addon);
                        migrateLegacyDeactivateFunction(addon);
                        migrateLegacyWordChangeFunction(addon);
                        migrateLegacyPointFunctionToBatch(addon);
                        migrateLegacyBackgroundChangeFunction(addon);
                        migrateLegacyPointBarChangeFunction(addon);
                        migrateLegacyScoreExpressions((addon as SelectableAddon).scores);
                    }
                }
            }
        }

        if (isLegacyEditorImport) {
            const parseLegacyPriority = (value: unknown): number => {
                if (typeof value === 'number' && Number.isFinite(value)) return value;
                if (typeof value === 'string' && value.trim() !== '') {
                    const parsed = Number(value);
                    if (Number.isFinite(parsed)) return parsed;
                }
                return 0;
            };
            const parseScoreCost = (value: unknown): number => {
                if (typeof value === 'number' && Number.isFinite(value)) return value;
                if (typeof value === 'string' && value.trim() !== '') {
                    const parsed = Number(value);
                    if (Number.isFinite(parsed)) return parsed;
                }
                return 0;
            };
            const buildLegacyScoreRequirementSignature = (score: any): string => {
                const requireds = Array.isArray(score?.requireds) ? score.requireds : [];
                const singleScript = typeof score?.requirementScript?.script === 'string' ? score.requirementScript.script : '';
                const multiScripts = Array.isArray(score?.requirementScripts)
                    ? score.requirementScripts.map((entry: any) => typeof entry?.script === 'string' ? entry.script : '')
                    : [];
                return JSON.stringify({ requireds, singleScript, multiScripts });
            };
            const migrateLegacyScorePriorities = (scores: any[] | undefined) => {
                if (!Array.isArray(scores) || scores.length === 0) return;

                type PriorityGroup = {
                    oldPriority: number;
                    scores: any[];
                    rankCost: number;
                    firstIndex: number;
                };

                const grouped = new Map<string, PriorityGroup>();
                for (let i = 0; i < scores.length; i++) {
                    const score = scores[i];
                    if (!score || typeof score !== 'object') continue;

                    const oldPriority = parseLegacyPriority(score.priority);
                    const requirementSignature = buildLegacyScoreRequirementSignature(score);
                    const key = `${oldPriority}\u0000${requirementSignature}`;
                    const cost = parseScoreCost(score.value);

                    const existing = grouped.get(key);
                    if (existing) {
                        existing.scores.push(score);
                        existing.rankCost = Math.min(existing.rankCost, cost);
                    } else {
                        grouped.set(key, {
                            oldPriority,
                            scores: [score],
                            rankCost: cost,
                            firstIndex: i
                        });
                    }
                }

                if (grouped.size === 0) return;

                const groups = Array.from(grouped.values());
                const implicitGroups = groups
                    .filter((group) => group.oldPriority <= 0)
                    .sort((a, b) => {
                        if (a.rankCost !== b.rankCost) return b.rankCost - a.rankCost;
                        return a.firstIndex - b.firstIndex;
                    });
                const explicitGroups = groups
                    .filter((group) => group.oldPriority > 0)
                    .sort((a, b) => {
                        if (a.oldPriority !== b.oldPriority) return a.oldPriority - b.oldPriority;
                        return a.firstIndex - b.firstIndex;
                    });

                const orderedGroups = [...implicitGroups, ...explicitGroups];
                for (let i = 0; i < orderedGroups.length; i++) {
                    const group = orderedGroups[i];
                    for (let j = 0; j < group.scores.length; j++) {
                        group.scores[j].priority = i;
                    }
                }
            };

            const allRowsForLegacyScorePriority = [...app.rows, ...app.backpack];
            for (let i = 0; i < allRowsForLegacyScorePriority.length; i++) {
                const row = allRowsForLegacyScorePriority[i];
                if (!row || !Array.isArray(row.objects)) continue;
                for (let j = 0; j < row.objects.length; j++) {
                    const choice = row.objects[j];
                    migrateLegacyScorePriorities(choice?.scores);
                    if (!choice || !Array.isArray(choice.addons)) continue;
                    for (let k = 0; k < choice.addons.length; k++) {
                        const addon = choice.addons[k] as SelectableAddon;
                        if (!addon?.isSelectable) continue;
                        migrateLegacyScorePriorities(addon.scores);
                    }
                }
            }

            // Migrate requirements to scripts.
            // Keep legacy "selection count" and "X-of-these" requirement types as legacy requireds.
            const legacyRequirementTypesToKeep = new Set(['or', 'selFromGroups', 'selFromRows', 'selFromWhole']);
            const legacyWordRequirementValueVars = new Map<string, string>();
            const normalizeCategoryIdx = (value: unknown): number | undefined => {
                if (typeof value === 'number' && Number.isFinite(value)) return value;
                if (typeof value === 'string' && value.trim() !== '') {
                    const parsed = Number(value);
                    if (Number.isFinite(parsed)) return parsed;
                }
                return undefined;
            };
            const fallbackVariableCategory = app.categories.find((cat) => cat.type === 'variable')?.idx;
            const ensureWordRequirementTextVariableId = (wordVariableId: string, rawValue: string) => {
                const normalizedValue = String(rawValue ?? '');
                const key = `${wordVariableId}\u0000${normalizedValue}`;
                const existingId = legacyWordRequirementValueVars.get(key);
                if (existingId) return existingId;

                const targetVariable = variableMap.get(wordVariableId);
                const safeWordId = wordVariableId
                    .replace(/[^a-zA-Z0-9_-]/g, '_')
                    .replace(/_+/g, '_')
                    .replace(/^_+|_+$/g, '') || 'word';
                const variableId = checkDupId(`${safeWordId}_req_text_${legacyWordRequirementValueVars.size + 1}`, variableMap);
                const textVariable: Variable = {
                    id: variableId,
                    varType: 'string',
                    stringValue: normalizedValue,
                    migratedFromWord: true,
                    category: normalizeCategoryIdx(targetVariable?.category) ?? fallbackVariableCategory
                };
                app.variables.push(textVariable);
                variableMap.set(variableId, app.variables[app.variables.length - 1]);
                legacyWordRequirementValueVars.set(key, variableId);
                return variableId;
            };
            const toPlainText = (value: string) => {
                const html = String(value ?? '');
                if (typeof document === 'undefined') {
                    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                }
                const div = document.createElement('div');
                div.innerHTML = html;
                return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
            };
            const mapPointOperatorLabel = (operator: string) => {
                switch (operator) {
                    case '1': return '>';
                    case '2': return '>=';
                    case '3': return '==';
                    case '4': return '<=';
                    case '5': return '<';
                    case '6': return '!=';
                    default: return '>=';
                }
            };
            const getLegacyRequirementBaseId = (rawReqId: unknown): string => {
                return String(rawReqId ?? '').split('/ON#')[0].trim();
            };
            const isLegacyRequirementVariableId = (rawReqId: unknown): boolean => {
                const baseId = getLegacyRequirementBaseId(rawReqId);
                if (baseId === '') return false;
                if (!variableMap.has(baseId)) return false;
                // Prefer choice semantics when an ID collision exists.
                if (choiceMap.has(baseId)) return false;
                return true;
            };
            const migrateLegacyIdRequirementToScript = (idReq: Requireds): string => {
                if (!isLegacyRequirementVariableId(idReq.reqId)) return '';
                const variableId = getLegacyRequirementBaseId(idReq.reqId);
                return idReq.required
                    ? `{/${variableId}/} == 1`
                    : `{/${variableId}/} == 0`;
            };
            const buildRequirementDisplayText = (req: Requireds, script: string) => {
                if (req.customTextIsOn) {
                    return String(req.customText ?? '');
                }
                const before = String(req.beforeText ?? '').trim();
                const after = String(req.afterText ?? '').trim();
                let body = '';
                switch (req.type) {
                    case 'id': {
                        const [choiceId, multipleTimes] = String(req.reqId ?? '').split('/ON#');
                        const cMap = choiceMap.get(choiceId);
                        const choiceTitle = cMap ? toPlainText(String(getExpressionProxy(cMap.choice).title ?? choiceId)) : choiceId;
                        const minTimes = Number(multipleTimes);
                        if (Number.isFinite(minTimes) && minTimes > 0) {
                            body = `${choiceTitle} >= ${minTimes}`;
                        } else {
                            body = req.required ? choiceTitle : `${choiceTitle} not selected`;
                        }
                        break;
                    }
                    case 'points': {
                        const point = pointTypeMap.get(req.reqId);
                        const pointName = point ? String(point.name ?? req.reqId) : String(req.reqId ?? '');
                        body = `${pointName} ${mapPointOperatorLabel(String(req.operator ?? '2'))} ${req.reqPoints ?? 0}`;
                        break;
                    }
                    case 'pointCompare': {
                        const pointA = pointTypeMap.get(req.reqId);
                        const pointB = pointTypeMap.get(req.reqId1);
                        const pointNameA = pointA ? String(pointA.name ?? req.reqId) : String(req.reqId ?? '');
                        const pointNameB = pointB ? String(pointB.name ?? req.reqId1) : String(req.reqId1 ?? '');
                        body = `${pointNameA} ${mapPointOperatorLabel(String(req.operator ?? '2'))} ${pointNameB}`;
                        break;
                    }
                    case 'gid': {
                        const globalReq = globalReqMap.get(req.reqId);
                        body = globalReq ? String(globalReq.name ?? req.reqId) : String(req.reqId ?? '');
                        break;
                    }
                    case 'word': {
                        const values = (req.orRequired ?? [])
                            .map((entry) => typeof entry.req === 'string' ? entry.req : '')
                            .filter((value, index, all) => value !== '' && all.indexOf(value) === index);
                        if (values.length === 0 && typeof req.reqPoints !== 'undefined') {
                            values.push(String(req.reqPoints));
                        }
                        body = values.join(' OR ');
                        break;
                    }
                    default:
                        body = script;
                        break;
                }
                const parts = [before, body, after].map((part) => part.trim()).filter((part) => part !== '');
                return parts.length > 0 ? parts.join(' ') : script;
            };
            const hasPreservedLegacyType = (req: Requireds): boolean => {
                if (legacyRequirementTypesToKeep.has(req.type)) return true;
                if (req.requireds?.some((subReq) => hasPreservedLegacyType(subReq))) return true;
                if (req.orRequireds?.some((subReq) => hasPreservedLegacyType(subReq))) return true;
                return false;
            };
            const appendScriptRequirement = (
                element: { requirementScript?: RequirementScript; requirementScripts?: RequirementScript[] },
                reqScript: RequirementScript
            ) => {
                const scripts: RequirementScript[] = [];
                if (element.requirementScript?.script?.trim()) scripts.push(element.requirementScript);
                if (element.requirementScripts?.length) {
                    for (const existingScript of element.requirementScripts) {
                        if (existingScript?.script?.trim()) scripts.push(existingScript);
                    }
                }
                scripts.push(reqScript);
                element.requirementScript = scripts[0];
                if (scripts.length > 1) {
                    element.requirementScripts = scripts.slice(1);
                } else {
                    delete element.requirementScripts;
                }
            };

            function migrateElementRequirements(element: { requireds?: Requireds[], requirementScript?: RequirementScript, requirementScripts?: RequirementScript[] }): RequirementScript[] {
                if (!element.requireds || element.requireds.length === 0) return [];
                const remainingLegacyRequireds: Requireds[] = [];
                const migratedScripts: RequirementScript[] = [];

                for (const req of element.requireds) {
                    if (hasPreservedLegacyType(req)) {
                        remainingLegacyRequireds.push(req);
                        continue;
                    }
                    const script = migrateRequiredsToScript([req], {
                        preserveLegacyTypes: legacyRequirementTypesToKeep,
                        idRequirementToScript: migrateLegacyIdRequirementToScript,
                        wordRequirementToScript: (wordReq: Requireds) => {
                            if (!wordReq.reqId) return '';
                            const wordVariableId = ensureWordTargetVariableId(wordReq.reqId);
                            const values = (wordReq.orRequired ?? [])
                                .map((entry) => typeof entry.req === 'string' ? entry.req : '')
                                .filter((value, index, all) => all.indexOf(value) === index);
                            if (values.length === 0) {
                                values.push(typeof wordReq.reqPoints === 'undefined' ? '' : String(wordReq.reqPoints));
                            }
                            const comparisons = values.map((value) => {
                                const valueVariableId = ensureWordRequirementTextVariableId(wordVariableId, value);
                                return `{/${wordVariableId}/} == {/${valueVariableId}/}`;
                            });
                            if (comparisons.length === 0) return '';
                            return comparisons.length === 1 ? comparisons[0] : `(${comparisons.join(' OR ')})`;
                        }
                    }).trim();
                    if (!script) {
                        remainingLegacyRequireds.push(req);
                        continue;
                    }

                    const migratedScript: RequirementScript = {
                        script,
                        showRequired: !!req.showRequired,
                        beforeText: String(req.beforeText ?? ''),
                        afterText: String(req.afterText ?? ''),
                        hideRequired: req.hideRequired,
                        hideRequired2: req.hideRequired2,
                    };
                    if (migratedScript.showRequired) {
                        migratedScript.customTextIsOn = true;
                        migratedScript.customText = buildRequirementDisplayText(req, script);
                    }
                    migratedScripts.push(migratedScript);
                }

                if (migratedScripts.length > 0) {
                    element.requireds = remainingLegacyRequireds;
                    for (const migratedScript of migratedScripts) {
                        appendScriptRequirement(element, migratedScript);
                    }
                }
                return migratedScripts;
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
                        const migratedScoreScripts = migrateElementRequirements(score);
                        if (score.showScore && migratedScoreScripts.length > 0) {
                            const scoreScriptClauses = migratedScoreScripts
                                .map((requirementScript) => requirementScript.script?.trim())
                                .filter((script): script is string => !!script)
                                .map((script) => `(${script})`);
                            if (scoreScriptClauses.length > 0) {
                                if (!score.varExpressions) score.varExpressions = {};
                                score.varExpressions.showScore = scoreScriptClauses.join(' AND ');
                            }
                        }
                    }
                }
            }
            if (app.globalRequirements) {
                for (const globalReq of app.globalRequirements) {
                    migrateElementRequirements(globalReq);
                }
            }
        }
        app.projectVersion = '3.0.0';
    }
    app.editor_id = 'iccremix';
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
        // Saved projects persist runtime values. Undo selection-driven variable effects first,
        // then replay selection once through loadActivated.
        unapplySerializedSelectionVariableEffects(app.activated);
        applySerializedVariableRuntimeBaselines(serializedVariableRuntimeBaselines);
        clearVariableModificationRuntimeState(false);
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

    return isLegacyEditorImport;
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
    const nextTheme: 'dark' | 'light' = t === 'dark' ? 'light' : 'dark';
    currentTheme.value = nextTheme;
    let themeDarkLink: HTMLLinkElement | null = document.head.querySelector('#theme-dark');
    let themeLightLink: HTMLLinkElement | null = document.head.querySelector('#theme-light');
    if (nextTheme === 'dark') {
        if (themeDarkLink) themeDarkLink.media = 'all';
        if (themeLightLink) themeLightLink.media = 'not all';
    } else {
        if (themeDarkLink) themeDarkLink.media = 'not all';
        if (themeLightLink) themeLightLink.media = 'all';
    }
    applyThemeVariables(nextTheme);
    // Apply editor theme overrides for the new theme
    try {
        const overrideKey = nextTheme === 'dark' ? 'editor-theme-overrides-dark' : 'editor-theme-overrides-light';
        const raw = localStorage.getItem(overrideKey);
        if (raw) {
            const overrides = JSON.parse(raw);
            for (const [key, value] of Object.entries(overrides)) {
                document.documentElement.style.setProperty(key, value as string);
            }
        }
    } catch { /* ignore */ }
    localStorage.setItem('theme', nextTheme);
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
export function toBackgroundFillCss(value?: string) {
    const resolved = String(hexToRgba(value) ?? '').trim();
    if (!resolved) return '';
    if (/gradient\s*\(/i.test(resolved)) {
        return `background-color: transparent; background-image: ${resolved};`;
    }
    return `background-color: ${resolved};`;
}
export function rgbToHex(rgb?: string | null): string | null {
    if (typeof rgb !== 'string') return null;
    const normalized = rgb.trim();
    if (!normalized) return null;
    if (/^#([0-9a-f]{3}){1,2}$/i.test(normalized)) {
        return normalized.toLowerCase();
    }
    const result = normalized.match(/\d+/g);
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
        menuVariables.menu = undefined;
        menuVariables.copy = () => {};
        menuVariables.paste = () => {};
        menuVariables.clear = () => {};
        menuVariables.export = () => {};
        menuVariables.anchor = null;
    }
}
const transientImageLoadingMarker = 'assets/image-search-loading.gif';
function isTransientImageLoadingValue(value: unknown) {
    if (typeof value !== 'string') return false;
    const normalized = value.trim().toLowerCase();
    if (!normalized) return false;
    return normalized.includes(`/${transientImageLoadingMarker}`) || normalized.startsWith(transientImageLoadingMarker);
}
export function stripTransientImageLoadingState<T>(value: T): T {
    const visited = new WeakSet<object>();
    const walk = (node: any) => {
        if (!node || typeof node !== 'object') return;
        if (visited.has(node)) return;
        visited.add(node);
        if (Array.isArray(node)) {
            for (let i = 0; i < node.length; i += 1) {
                const item = node[i];
                if (isTransientImageLoadingValue(item)) {
                    node[i] = '';
                    continue;
                }
                if (item && typeof item === 'object') {
                    walk(item);
                }
            }
            return;
        }
        const keys = Object.keys(node);
        for (let i = 0; i < keys.length; i += 1) {
            const key = keys[i];
            const item = node[key];
            if (isTransientImageLoadingValue(item)) {
                node[key] = '';
                continue;
            }
            if (item && typeof item === 'object') {
                walk(item);
            }
        }
    };
    walk(value as any);
    return value;
}

export function normalizePrivateStylingFlagsForSave(tempApp: any): void {
    stripTransientImageLoadingState(tempApp);

    const normalizeEntity = (entity: any, isRow: boolean) => {
        if (!entity || !entity.isPrivateStyling) return;
        entity.privateFilterIsOn = !!entity.privateFilterIsOn;
        entity.privateTextIsOn = !!entity.privateTextIsOn;
        entity.privateObjectImageIsOn = !!entity.privateObjectImageIsOn;
        entity.privateObjectIsOn = !!entity.privateObjectIsOn;
        entity.privateAddonImageIsOn = !!entity.privateAddonImageIsOn;
        entity.privateAddonIsOn = !!entity.privateAddonIsOn;
        entity.privateBackgroundIsOn = !!entity.privateBackgroundIsOn;
        entity.privateForegroundIsOn = !!entity.privateForegroundIsOn;
        entity.privateMultiChoiceIsOn = !!entity.privateMultiChoiceIsOn;
        if (isRow) {
            entity.privateRowImageIsOn = !!entity.privateRowImageIsOn;
            entity.privateRowIsOn = !!entity.privateRowIsOn;
        }
    };

    const normalizeChoiceTree = (choice: any) => {
        normalizeEntity(choice, false);
        if (!choice?.addons || !Array.isArray(choice.addons)) return;
        for (let i = 0; i < choice.addons.length; i++) {
            normalizeEntity(choice.addons[i], false);
        }
    };

    const normalizeRows = (rows: any[] | undefined) => {
        if (!rows || !Array.isArray(rows)) return;
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            normalizeEntity(row, true);
            if (!row?.objects || !Array.isArray(row.objects)) continue;
            for (let j = 0; j < row.objects.length; j++) {
                normalizeChoiceTree(row.objects[j]);
            }
        }
    };

    normalizeRows(tempApp?.rows);
    normalizeRows(tempApp?.backpack);
}
export function cloneWithoutTransientImageLoadingState<T>(value: T): T {
    return stripTransientImageLoadingState(JSON.parse(JSON.stringify(value)));
}
export function pasteObject(row: Row, num: number) {
    if (typeof app.tmpChoice === 'undefined' || app.tmpChoice.length === 0) {
        snackbarVariables.labelText = 'The clipboard is empty.';
        snackbarVariables.isOpen = true;
    } else {
        const id = generateObjectId(0, app.objectIdLength);
        const clone: Choice = cloneWithoutTransientImageLoadingState(app.tmpChoice[0]);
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

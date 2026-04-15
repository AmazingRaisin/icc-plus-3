{#if isPointtypeActivated()}
    <div class="row m-0">
        <div class="col-12 p-0 m-0 d-flex align-items-center justify-center">
            {#key scoreWholeText}
                {#snippet scoreContent()}
                    {#if scoreIcon}
                        {#if iconBeforeTextL}<img src={iconImage} class="me-1" style="width: {iconWidth}px; height: {iconHeight}px;" alt="">{/if}
                        {@html DOMPurify.sanitize(scoreBeforeText, sanitizeArg)}{#if iconBeforeTextR}<img src={iconImage} class="mx-1" style="width: {iconWidth}px; height: {iconHeight}px;" alt="">{/if}
                        {@html DOMPurify.sanitize(scoreValueText, sanitizeArg)}{#if iconAfterTextL}<img src={iconImage} class="mx-1" style="width: {iconWidth}px; height: {iconHeight}px;" alt="">{/if}
                        {@html DOMPurify.sanitize(scoreAfterText, sanitizeArg)}{#if iconAfterTextR}<img src={iconImage} class="ms-1" style="width: {iconWidth}px; height: {iconHeight}px;" alt="">{/if}
                    {:else}
                        {@html DOMPurify.sanitize(`${scoreBeforeText} ${scoreValueText} ${scoreAfterText}`, sanitizeArg)}
                    {/if}
                {/snippet}
                {#if scoreTextDualLayer}
                    <div class="icc-score-layered">
                        <p class="m-0 d-flex text-prewrap align-items-center icc-score-layered__outline" style={scoreTextOutline} aria-hidden="true">
                            {@render scoreContent()}
                        </p>
                        <p class="m-0 d-flex text-prewrap align-items-center icc-score-layered__fill" style={scoreText}>
                            {@render scoreContent()}
                        </p>
                    </div>
                {:else}
                    <p class="m-0 d-flex text-prewrap align-items-center" style={scoreText}>
                        {@render scoreContent()}
                    </p>
                {/if}
            {/key}
        </div>
    </div>
{/if}

<script lang="ts">
    import DOMPurify from 'dompurify';
    import { checkActivated, checkRequirements, getStyling, globalReqMap, pointTypeMap, sanitizeArg, variableMap, choiceMap, calcStackDiscount, evaluateExpression, getExpressionProxy, replaceText, buildTextAdvancedStyles, buildColorOrGradientTextCss, buildTextAdvancedOutlineStyles, shouldUseDualLayerText, winWidth, resolveDynamicTextScale } from '$lib/store/store.svelte';
    import type { Addon, Choice, Row, Score, PointType } from '$lib/store/types';

    let { score: scoreRaw, row: rowRaw, choice: choiceRaw, addon: addonRaw }: { score: Score; row?: Row; choice: Choice; addon?: Addon; } = $props();
    let score = $derived(getExpressionProxy(scoreRaw));
    let row = $derived(rowRaw ? getExpressionProxy(rowRaw) : rowRaw);
    let choice = $derived(getExpressionProxy(choiceRaw));
    let addon = $derived(addonRaw ? getExpressionProxy(addonRaw) : addonRaw);
    let data = $derived(addon ? addon : choice);
    let textStyle = $derived(getStyling('privateTextIsOn', row, choice));
    let filterStyle = $derived(getStyling('privateFilterIsOn', row, choice));
    let pointType = $derived.by(() => {
        const point = pointTypeMap.get(score.id);
        return point ? getExpressionProxy(point) : point;
    });
    let isEnabled = $derived(checkRequirements(data.requireds));
    let discountFlags = $derived.by(() => {
        let result = { isWithinCount: false, isSimple: false };
        if (!score.discountIsOn || !score.discountedFrom || score.discountedFrom.length === 0) return result;
        for (let i = 0; i < score.discountedFrom.length; i++) {
            const cMap = choiceMap.get(score.discountedFrom[i]);

            if (typeof cMap !== 'undefined') {
                const dChoice = cMap.choice;

                if (dChoice.useDiscountCount && typeof dChoice.discountCount !== 'undefined' && dChoice.appliedDisChoices) {
                    const count = dChoice.isSelectableMultiple && dChoice.isMultipleUseVariable ? dChoice.discountCount * dChoice.multipleUseVariable : dChoice.discountCount;
                    if (count > dChoice.appliedDisChoices.length) {
                        result.isWithinCount = true;
                        break;
                    }
                } else {
                    result.isSimple = true;
                    break;
                }
            }
        }
        return result;
    });
    let scoreAfterText = $derived.by(() => {
        let text = [];
        if (score.discountIsOn && score.discountShow && score.discountAfterText) {
            if (score.appliedDiscount) {
                if (!score.replaceText) text.push(`${score.afterText}`);
                text.push(`${score.discountAfterText}`);
            } else {
                if (discountFlags.isWithinCount) {
                    if (!score.replaceText) text.push(`${score.afterText}`);
                    text.push(`${score.discountAfterText}`);
                } else if (discountFlags.isSimple) {
                    if (!score.replaceText) text.push(`${score.afterText}`);
                    text.push(`${score.discountAfterText}`);
                } else {
                    if (typeof score.tmpDiscount !== 'undefined') {
                        let value = score.value;
                        let tmpText = '';
                        let replaceText = false;
                        for (let j = 0; j < score.tmpDiscount.length; j++) {
                            if (score.tmpDiscount[j].showDiscount && value > score.tmpDiscount[j].discountedValue) {
                                value = score.tmpDiscount[j].discountedValue;
                                tmpText = score.tmpDiscount[j].beforeText || '';
                                replaceText = score.tmpDiscount[j].replaceText || false;
                            }
                        }
                        if (!replaceText) text.push(`${score.afterText}`);
                        text.push(`${tmpText}`);
                    } else {
                        text.push(`${score.afterText}`);
                    }
                }
            }
        } else {
            text.push(`${score.afterText}`);
        }
        return replaceText(text.join(' '), data);
    });
    let scoreBeforeText = $derived.by(() => {
        let text = [];
        if (score.discountIsOn && score.discountShow && score.discountBeforeText) {
            if (score.appliedDiscount) {
                if (!score.replaceText) text.push(`${score.beforeText}`);
                text.push(`${score.discountBeforeText}`);
            } else {
                if (discountFlags.isWithinCount) {
                    if (!score.replaceText) text.push(`${score.beforeText}`);
                    text.push(`${score.discountBeforeText}`);
                } else if (discountFlags.isSimple) {
                    if (!score.replaceText) text.push(`${score.beforeText}`);
                    text.push(`${score.discountBeforeText}`);
                } else {
                    if (typeof score.tmpDiscount !== 'undefined') {
                        let value = score.value;
                        let tmpText = '';
                        let replaceText = false;
                        for (let j = 0; j < score.tmpDiscount.length; j++) {
                            if (score.tmpDiscount[j].showDiscount && value > score.tmpDiscount[j].discountedValue) {
                                value = score.tmpDiscount[j].discountedValue;
                                tmpText = score.tmpDiscount[j].beforeText || '';
                                replaceText = score.tmpDiscount[j].replaceText || false;
                            }
                        }
                        if (!replaceText) text.push(`${score.beforeText}`);
                        text.push(`${tmpText}`);
                    } else {
                        text.push(`${score.beforeText}`);
                    }
                }
            }
        } else {
            text.push(`${score.beforeText}`);
        }
        return replaceText(text.join(' '), data);
    });
    let scoreValueText = $derived.by(() => {
        let value = score.value;
        if (!score.hideValue) {
            if (score.isRandom && !score.setValue) {
                return scoreRandomValue;
            }
            if (!score.setValue && score.useExpression && score.expValue) {
                const evaluated = evaluateExpression(score.expValue, data);
                if (!isNaN(evaluated)) {
                    value = evaluated;
                }
            }
            if (score.discountShow) {
                if (score.appliedDiscount) {
                    if (score.replaceText && score.hideDisValue) {
                        return '';
                    }
                    if (typeof score.discountScore !== 'undefined') value = score.discountScore;
                } else {
                    if (discountFlags.isWithinCount || discountFlags.isSimple) {
                        if (score.replaceText && score.hideDisValue) return '';
                        if (score.useExpression && score.expValue) {
                            if (score.discountedFrom && score.discountedFrom.length > 0) {
                                for (let j = 0; j < score.discountedFrom.length; j++) {
                                    const cMap = choiceMap.get(score.discountedFrom[j]);

                                    if (typeof cMap !== 'undefined') {
                                        const dChoice = cMap.choice;

                                        value = calcStackDiscount(value, dChoice.discountOperator!, dChoice.discountValue!);

                                        if (dChoice.discountLowLimitIsOn && typeof dChoice.discountLowLimit !== 'undefined') {
                                            value = Math.max(value, dChoice.discountLowLimit);
                                        }
                                    }
                                }
                            }
                        } else if (typeof score.discountScore !== 'undefined') value = score.discountScore;
                    } else {
                        if (typeof score.tmpDiscount !== 'undefined') {
                            let hideValue = false;
                            for (let j = 0; j < score.tmpDiscount.length; j++) {
                                if (score.tmpDiscount[j].showDiscount && value > score.tmpDiscount[j].discountedValue) {
                                    value = score.tmpDiscount[j].discountedValue;
                                    hideValue = score.tmpDiscount[j].hideValue || false;
                                }
                            }
                            if (hideValue) return '';
                        }
                    }
                }
            }
            value = Math.abs(value);
            if (!pointType?.allowFloat) {
                value = Math.floor(value);
            } else {
                value = value % 1 === 0 ? value : parseFloat(value.toFixed(typeof pointType.decimalPlaces !== 'undefined' ? pointType.decimalPlaces : 2));
            }
            if (data.isSelectableMultiple && data.isMultipleUseVariable && score.multiplyByTimes && score.displayMulScore) {
                value = value * (data.multipleUseVariable + 1);
            }
            if (pointType?.plussOrMinusAdded) {
                let prefix = pointType.plussOrMinusInverted ? (checkNegative ? '-' : '+') : (checkNegative ? '+' : '-');
                return `${prefix}${value}`;
            }
            return `${value}`;
        }
        return '';
    });
    let scoreRandomValue = $derived.by(() => {
        let maxVal = 0;
        let minVal = 0;
        let isMaxNegative = false;
        let isMinNegative = false;
        if (score.useExpression) {
            if (score.expMaxValue) {
                const evaluated = evaluateExpression(score.expMaxValue, data);
                if (!isNaN(evaluated)) {
                    maxVal = evaluated;
                    isMaxNegative = maxVal < 0;
                }
            }
            if (score.expMinValue) {
                const evaluated = evaluateExpression(score.expMinValue, data);
                if (!isNaN(evaluated)) {
                    minVal = evaluated;
                    isMinNegative = minVal < 0;
                }
            }
        } else if (typeof score.maxValue !== 'undefined' && typeof score.minValue !== 'undefined') {
            isMaxNegative = score.maxValue < 0;
            isMinNegative = score.minValue < 0;
            maxVal = Math.abs(score.maxValue);
            minVal = Math.abs(score.minValue);
        }
        if (!pointType?.allowFloat) {
            maxVal = Math.floor(maxVal);
            minVal = Math.floor(minVal);
        } else {
            maxVal = maxVal % 1 === 0 ? maxVal : parseFloat(maxVal.toFixed(typeof pointType.decimalPlaces !== 'undefined' ? pointType.decimalPlaces : 2));
            minVal = minVal % 1 === 0 ? minVal : parseFloat(minVal.toFixed(typeof pointType.decimalPlaces !== 'undefined' ? pointType.decimalPlaces : 2));
        }
        if (pointType?.plussOrMinusAdded) {
            let maxPrefix = pointType.plussOrMinusInverted ? (isMaxNegative ? '-' : '+') : (isMaxNegative ? '+' : '-');
            let minPrefix = pointType.plussOrMinusInverted ? (isMinNegative ? '-' : '+') : (isMinNegative ? '+' : '-');
            return isMaxNegative ? `${maxPrefix}${maxVal} ~ ${minPrefix}${minVal}` : `${minPrefix}${minVal} ~ ${maxPrefix}${maxVal}`;
        }
        return isMaxNegative ? `${maxVal} ~ ${minVal}` : `${minVal} ~ ${maxVal}`;
    });
    let checkNegative = $derived.by(() => {
        if (score.discountShow) {
            return (typeof score.discountScore !== 'undefined' && (score.appliedDiscount || discountFlags.isWithinCount || discountFlags.isSimple) ? score.discountScore : score.value) < 0;
        }
        return score.value < 0;
    });
    let pointChoiceTextStyleSource = $derived.by(() => {
        if (!pointType?.pointColorsIsOn) return null;
        const pointColor = checkNegative ? pointType.negativeColor : pointType.positiveColor;
        return {
            pointChoiceTextAdvancedStylingIsOn: true,
            pointChoiceTextColor: pointColor ?? '#000000FF',
            pointChoiceTextOutlineIsOn: !!pointType.pointChoiceTextOutlineIsOn,
            pointChoiceTextOutlineWidth: pointType.pointChoiceTextOutlineWidth ?? 1,
            pointChoiceTextOutlineColor: pointType.pointChoiceTextOutlineColor ?? '#000000FF',
            pointChoiceTextShadowIsOn: !!pointType.pointChoiceTextShadowIsOn,
            pointChoiceTextShadowUseCssIsOn: !!pointType.pointChoiceTextShadowUseCssIsOn,
            pointChoiceTextShadowCss: pointType.pointChoiceTextShadowCss ?? '',
            pointChoiceTextShadowX: pointType.pointChoiceTextShadowX ?? 1,
            pointChoiceTextShadowY: pointType.pointChoiceTextShadowY ?? 1,
            pointChoiceTextShadowBlur: pointType.pointChoiceTextShadowBlur ?? 2,
            pointChoiceTextShadowColor: pointType.pointChoiceTextShadowColor ?? '#00000080'
        } as const;
    });
    let scoreTextDualLayer = $derived.by(() => {
        if (pointChoiceTextStyleSource) {
            return shouldUseDualLayerText(pointChoiceTextStyleSource, 'pointChoiceText');
        }
        return shouldUseDualLayerText(textStyle, 'scoreText');
    });
    let scoreTextScale = $derived(resolveDynamicTextScale(textStyle, 'scoreText', ($winWidth && $winWidth > 0) ? $winWidth : 1280));
    let pointChoiceTextScale = $derived(resolveDynamicTextScale(pointType as any, 'pointChoiceText', ($winWidth && $winWidth > 0) ? $winWidth : 1280));
    let scoreText = $derived.by(() => {
        let style: string[] = [];

        style.push(`font-family: '${textStyle.scoreText}'; font-size: calc(${textStyle.scoreTextSize}% * ${scoreTextScale}); text-align: ${textStyle.scoreTextAlign}; --icc-text-scale: ${scoreTextScale};`);
        if (pointChoiceTextStyleSource) {
            style.push(...buildTextAdvancedStyles(pointChoiceTextStyleSource, 'pointChoiceText', { forDualLayer: true }));
            style.push(buildColorOrGradientTextCss(pointChoiceTextStyleSource.pointChoiceTextColor));
            const size = Number(pointType?.pointChoiceTextSize);
            if (Number.isFinite(size) && size > 0) style.push(`font-size: calc(${size}% * ${pointChoiceTextScale}); --icc-text-scale: ${pointChoiceTextScale};`);
            return style.join(' ');
        }

        style.push(...buildTextAdvancedStyles(textStyle, 'scoreText', { forDualLayer: true }));
        if (!isEnabled) {
            if (filterStyle.reqScoreTextColorIsOn)  {
                style.push(buildColorOrGradientTextCss(filterStyle.reqFilterSTextColor));
            } else {
                style.push(buildColorOrGradientTextCss(textStyle.scoreTextColor));
            }
        } else if (data.isActive) {
            if (filterStyle.selScoreTextColorIsOn) {
                style.push(buildColorOrGradientTextCss(filterStyle.selFilterSTextColor));
            } else {
                style.push(buildColorOrGradientTextCss(textStyle.scoreTextColor));
            }
        } else {
            style.push(buildColorOrGradientTextCss(textStyle.scoreTextColor));
        }

        return style.join(' ');
    });
    let scoreTextOutline = $derived.by(() => {
        if (!scoreTextDualLayer) return '';
        let style: string[] = [];
        style.push(`font-family: '${textStyle.scoreText}'; font-size: calc(${textStyle.scoreTextSize}% * ${scoreTextScale}); text-align: ${textStyle.scoreTextAlign}; --icc-text-scale: ${scoreTextScale};`);
        if (pointChoiceTextStyleSource) {
            style.push(...buildTextAdvancedOutlineStyles(pointChoiceTextStyleSource, 'pointChoiceText'));
            const size = Number(pointType?.pointChoiceTextSize);
            if (Number.isFinite(size) && size > 0) style.push(`font-size: calc(${size}% * ${pointChoiceTextScale}); --icc-text-scale: ${pointChoiceTextScale};`);
            return style.join(' ');
        }
        style.push(...buildTextAdvancedOutlineStyles(textStyle, 'scoreText'));

        return style.join(' ');
    });
    let scoreIcon = $derived.by(() => {
        if (!pointType || !pointType.iconIsOn) return false;
        if (score.discountIsOn && score.discountShow) {
            if (score.appliedDiscount) {
                if (score.replaceText && score.hideDisIcon) return false;
            } else {
                if (discountFlags.isWithinCount) {
                    if (score.replaceText && score.hideDisIcon) return false;
                } else if (discountFlags.isSimple) {
                    if (score.hideDisIcon) return false;
                } else {
                    if (typeof score.tmpDiscount !== 'undefined') {
                        let value = score.value;
                        let hideIcon = false;
                        for (let j = 0; j < score.tmpDiscount.length; j++) {
                            if (score.tmpDiscount[j].showDiscount && value > score.tmpDiscount[j].discountedValue) {
                                value = score.tmpDiscount[j].discountedValue;
                                hideIcon = score.tmpDiscount[j].hideIcon || false;
                            }
                        }
                        if (hideIcon) return false;
                    }
                }
            }
        }
        return true;
    });
    let isNegIcon = $derived(pointType?.negativeIconIsOn && checkNegative);
    let imageSidePlacement = $derived.by(() => {
        if (!pointType) return false;
        if (isNegIcon) {
            return pointType.useSeperatePosition ? !!pointType.negativeImageSidePlacementInChoice : !!pointType.negativeImageSidePlacement;
        }
        return pointType.useSeperatePosition ? !!pointType.imageSidePlacementInChoice : !!pointType.imageSidePlacement;
    });
    let imageOnSide = $derived.by(() => {
        if (!pointType) return false;
        if (isNegIcon) {
            return pointType.useSeperatePosition ? !!pointType.negativeImageOnSideInChoice : !!pointType.negativeImageOnSide;
        }
        return pointType.useSeperatePosition ? !!pointType.imageOnSideInChoice : !!pointType.imageOnSide;
    });
    let iconImage = $derived((isNegIcon ? pointType?.negativeImage : pointType?.image) || '');
    let iconWidth = $derived((isNegIcon ? pointType?.negativeIconWidth : pointType?.iconWidth) || 0);
    let iconHeight = $derived((isNegIcon ? pointType?.negativeIconHeight : pointType?.iconHeight) || 0);
    let iconBeforeTextL = $derived(!imageSidePlacement && !imageOnSide);
    let iconBeforeTextR = $derived(!imageSidePlacement && imageOnSide);
    let iconAfterTextL = $derived(imageSidePlacement && !imageOnSide);
    let iconAfterTextR = $derived(imageSidePlacement && imageOnSide);
    let scoreWholeText = $derived(`${scoreBeforeText} ${scoreValueText} ${scoreAfterText}`);

    function isPointtypeActivated() {
        if (score.showScore) {
            if (typeof pointType !== 'undefined') {
                if (pointType.isNotShownObjects) {
                    if (typeof pointType.activatedId !== 'undefined' && pointType.activatedId !== '') {
                        let globalReq = globalReqMap.get(pointType.activatedId);
                        let variable = variableMap.get(pointType.activatedId);
                        if (typeof globalReq !== 'undefined') {
                            return checkRequirements(globalReq.requireds);
                        }
                        if (typeof variable !== 'undefined') {
                            return variable.isTrue;
                        }
                        return checkActivated(pointType.activatedId);
                    }
                    return false;
                }
            }
            return true;
        }
        return false;
    }
</script>

<style>
    .icc-score-layered {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .icc-score-layered__outline {
        position: absolute !important;
        inset: 0 !important;
        z-index: 1;
        pointer-events: none;
    }

    .icc-score-layered__outline :global(img) {
        visibility: hidden;
    }

    .icc-score-layered__fill {
        position: relative;
        z-index: 2;
    }
</style>

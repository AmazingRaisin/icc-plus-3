<script lang="ts">
    let {
        tag = 'div',
        className = '',
        html = '',
        style = '',
        dualLayer = false,
        fillStyle = '',
        outlineStyle = ''
    }: {
        tag?: string;
        className?: string;
        html?: string;
        style?: string;
        dualLayer?: boolean;
        fillStyle?: string;
        outlineStyle?: string;
    } = $props();

    function extractTextScale(styleValue: string): number {
        const source = String(styleValue || '');
        if (!source) return 1;
        const match = source.match(/--icc-text-scale\s*:\s*([+-]?(?:\d+\.?\d*|\.\d+))/i);
        if (!match) return 1;
        const parsed = Number(match[1]);
        if (!Number.isFinite(parsed) || parsed <= 0) return 1;
        return parsed;
    }

    function scaleInlineFontSizes(sourceHtml: string, scale: number): string {
        const input = String(sourceHtml || '');
        if (scale === 1 || input === '' || !/font-size\s*:/i.test(input)) return input;
        return input.replace(
            /font-size\s*:\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*(px|pt|em|rem|%)\b/gi,
            (_full, valueRaw: string, unitRaw: string) => {
                const value = Number(valueRaw);
                if (!Number.isFinite(value)) return _full;
                const scaled = value * scale;
                const safe = Math.max(0.01, Math.min(10000, scaled));
                const rounded = Math.round(safe * 1000) / 1000;
                return `font-size: ${rounded}${unitRaw}`;
            }
        );
    }

    let textScale = $derived.by(() => {
        if (!dualLayer) return extractTextScale(style || '');
        return extractTextScale(fillStyle || style || outlineStyle || '');
    });
    let htmlScaled = $derived.by(() => scaleInlineFontSizes(html, textScale));
</script>

<svelte:element
    this={tag}
    class={`${className}${dualLayer ? ` icc-layered-rich-text` : ''}`.trim()}
    style={dualLayer ? '' : style}
>
    {#if dualLayer}
        <span
            class="icc-layered-rich-text__outline"
            aria-hidden="true"
            style={outlineStyle || ''}
        >{@html htmlScaled}</span>
        <span
            class="icc-layered-rich-text__fill"
            style={fillStyle || ''}
        >{@html htmlScaled}</span>
    {:else}
        {@html htmlScaled}
    {/if}
</svelte:element>

<style>
    .icc-layered-rich-text {
        position: relative;
        display: block;
    }

    .icc-layered-rich-text__outline {
        position: absolute !important;
        inset: 0 !important;
        z-index: 1;
        pointer-events: none;
        display: block;
    }

    .icc-layered-rich-text__fill {
        position: relative !important;
        z-index: 2;
        display: block;
    }
</style>

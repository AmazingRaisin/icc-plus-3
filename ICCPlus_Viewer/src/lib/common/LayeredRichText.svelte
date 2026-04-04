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
        >{@html html}</span>
        <span
            class="icc-layered-rich-text__fill"
            style={fillStyle || ''}
        >{@html html}</span>
    {:else}
        {@html html}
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

<script lang="ts">
    import AppCategories from './AppCategories.svelte';

    let { open, onclose }: { open: boolean; onclose: () => void } = $props();
</script>

<AppCategories {open} {onclose} type="savedImage" />

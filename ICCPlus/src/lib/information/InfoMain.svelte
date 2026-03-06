<div class="docs-shell">
    <TopAppBar class="viewer-menu docs-topbar" variant="static">
        <AppBarRow>
            <AppBarSection class="py-0 justify-left docs-topbar-left">
                <IconButton onclick={() => currentComponent.value = 'appMain'} size="mini" aria-label="Back to main menu">
                    <i class="mdi mdi-chevron-left"></i>
                </IconButton>
                <div class="docs-title-block">
                    <div class="docs-title">{docsTitle}</div>
                    {#if selectedPage}
                        <div class="docs-subtitle">{selectedPage.title}</div>
                    {/if}
                </div>
            </AppBarSection>
            <AppBarSection class="py-0 justify-end docs-topbar-right">
                <button class="docs-theme-toggle" onclick={toggleTheme} title={themeToggleTitle} aria-label={themeToggleTitle} type="button">
                    <i class={`mdi ${themeToggleIcon}`}></i>
                    <span>{themeToggleLabel}</span>
                </button>
            </AppBarSection>
        </AppBarRow>
    </TopAppBar>

    <div class="docs-layout">
        <aside class="docs-sidebar docs-sidebar--toc">
            <div class="docs-sidebar__title">Table of Contents</div>
            {#if isLoadingConfig}
                <div class="docs-sidebar__empty">Loading documentation...</div>
            {:else if configError}
                <div class="docs-sidebar__empty docs-sidebar__empty--error">{configError}</div>
            {:else}
                {#each sections as section}
                    <section class="docs-section">
                        <h2 class="docs-section__title">{section.title}</h2>
                        <div class="docs-section__pages">
                            {#each section.pages as page}
                                <button
                                    class="docs-page-link"
                                    class:docs-page-link--active={selectedPageId === page.id}
                                    onclick={() => selectPage(page.id)}
                                >
                                    {page.title}
                                </button>
                            {/each}
                        </div>
                    </section>
                {/each}
            {/if}
        </aside>

        <main class="docs-main" bind:this={contentScrollEl} onscroll={handleContentScroll}>
            {#if isLoadingConfig || isLoadingPage}
                <div class="docs-state">Loading page...</div>
            {:else if configError}
                <div class="docs-state docs-state--error">{configError}</div>
            {:else if pageError}
                <div class="docs-state docs-state--error">{pageError}</div>
            {:else}
                <!-- svelte-ignore a11y_click_events_have_key_events -->
                <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
                <article class="docs-article" bind:this={articleEl} onclick={handleArticleClick}>
                    {@html pageHtml}
                </article>
            {/if}
        </main>

        <aside class="docs-sidebar docs-sidebar--chapters">
            <div class="docs-sidebar__title">On This Page</div>
            {#if headings.length === 0}
                <div class="docs-sidebar__empty">No chapters on this page.</div>
            {:else}
                <nav class="docs-chapters">
                    {#each headings as heading}
                        <button
                            class="docs-chapter-link"
                            class:docs-chapter-link--active={activeHeadingId === heading.id}
                            style={`padding-left: ${(heading.level - 1) * 10 + 12}px;`}
                            onclick={() => jumpToHeading(heading.id)}
                        >
                            {heading.text}
                        </button>
                    {/each}
                </nav>
            {/if}
        </aside>
    </div>
</div>

<script lang="ts">
    import IconButton from '@smui/icon-button';
    import TopAppBar, { Row as AppBarRow, Section as AppBarSection } from '@smui/top-app-bar';
    import DOMPurify from 'dompurify';
    import { onMount, tick } from 'svelte';

    import { currentComponent, currentTheme, toggleTheme } from '$lib/store/store.svelte';

    type DocsPage = {
        id: string;
        title: string;
        file: string;
    };

    type DocsSection = {
        title: string;
        pages: DocsPage[];
    };

    type DocsConfig = {
        title?: string;
        defaultPageId?: string;
        sections: DocsSection[];
    };

    type DocsHeading = {
        id: string;
        text: string;
        level: number;
    };

    let docsConfig = $state<DocsConfig | null>(null);
    let isLoadingConfig = $state(true);
    let isLoadingPage = $state(false);
    let configError = $state('');
    let pageError = $state('');
    let selectedPageId = $state('');
    let pageHtml = $state('');
    let headings = $state<DocsHeading[]>([]);
    let activeHeadingId = $state('');

    let contentScrollEl = $state<HTMLElement | null>(null);
    let articleEl = $state<HTMLElement | null>(null);

    let pageLoadToken = 0;

    const docsTitle = $derived(docsConfig?.title ?? 'Documentation');
    const sections = $derived(docsConfig?.sections ?? []);
    const allPages = $derived(sections.flatMap((section) => section.pages));
    const selectedPage = $derived(allPages.find((page) => page.id === selectedPageId) ?? null);
    const themeToggleLabel = $derived(currentTheme.value === 'dark' ? 'Light Mode' : 'Dark Mode');
    const themeToggleTitle = $derived(currentTheme.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    const themeToggleIcon = $derived(currentTheme.value === 'dark' ? 'mdi-weather-sunny' : 'mdi-weather-night');

    onMount(() => {
        void loadDocsConfig();
    });

    $effect(() => {
        const page = selectedPage;
        if (!page) return;
        void loadPage(page);
    });

    function selectPage(pageId: string) {
        if (selectedPageId === pageId) return;
        selectedPageId = pageId;
    }

    async function loadDocsConfig() {
        isLoadingConfig = true;
        configError = '';

        try {
            const response = await fetch('/docs/index.json');
            if (!response.ok) {
                throw new Error(`Unable to load docs config (${response.status})`);
            }

            const raw = await response.json();
            const normalized = normalizeDocsConfig(raw);

            if (!normalized) {
                throw new Error('Invalid docs config. Expected: { sections: [...] }.');
            }

            docsConfig = normalized;
            const normalizedPages = normalized.sections.flatMap((section) => section.pages);
            const defaultPage = normalized.defaultPageId && normalizedPages.some((page) => page.id === normalized.defaultPageId)
                ? normalized.defaultPageId
                : normalizedPages[0]?.id ?? '';
            selectedPageId = defaultPage;
        } catch (error) {
            console.error(error);
            configError = error instanceof Error ? error.message : 'Failed to load documentation.';
            docsConfig = null;
            selectedPageId = '';
        } finally {
            isLoadingConfig = false;
        }
    }

    async function loadPage(page: DocsPage) {
        const token = ++pageLoadToken;
        isLoadingPage = true;
        pageError = '';

        try {
            const pageUrl = buildPageUrl(page.file);
            const response = await fetch(pageUrl);
            if (!response.ok) {
                throw new Error(`Unable to load page "${page.file}" (${response.status})`);
            }

            const markdown = await response.text();
            const rendered = renderMarkdown(markdown, page.file);

            if (token !== pageLoadToken) return;

            pageHtml = rendered.html;
            headings = rendered.headings;
            activeHeadingId = headings[0]?.id ?? '';

            await tick();
            if (token !== pageLoadToken) return;

            if (contentScrollEl) {
                contentScrollEl.scrollTo({ top: 0, behavior: 'auto' });
            }
            updateActiveHeading();
        } catch (error) {
            console.error(error);
            if (token !== pageLoadToken) return;
            pageHtml = '';
            headings = [];
            activeHeadingId = '';
            pageError = error instanceof Error ? error.message : 'Failed to load page.';
        } finally {
            if (token === pageLoadToken) {
                isLoadingPage = false;
            }
        }
    }

    function normalizeDocsConfig(value: unknown): DocsConfig | null {
        if (!value || typeof value !== 'object') return null;
        const data = value as Record<string, unknown>;
        if (!Array.isArray(data.sections)) return null;

        const seenIds = new Set<string>();
        const sections: DocsSection[] = [];

        for (const rawSection of data.sections) {
            if (!rawSection || typeof rawSection !== 'object') continue;
            const section = rawSection as Record<string, unknown>;
            if (!Array.isArray(section.pages)) continue;

            const pages: DocsPage[] = [];
            for (const rawPage of section.pages) {
                if (!rawPage || typeof rawPage !== 'object') continue;
                const page = rawPage as Record<string, unknown>;
                const id = typeof page.id === 'string' ? page.id.trim() : '';
                const title = typeof page.title === 'string' ? page.title.trim() : '';
                const file = typeof page.file === 'string' ? page.file.trim() : '';
                if (!id || !title || !file || seenIds.has(id)) continue;
                seenIds.add(id);
                pages.push({ id, title, file });
            }

            if (pages.length > 0) {
                const title = typeof section.title === 'string' && section.title.trim() ? section.title.trim() : 'Documentation';
                sections.push({ title, pages });
            }
        }

        if (sections.length === 0) return null;

        return {
            title: typeof data.title === 'string' ? data.title : 'Documentation',
            defaultPageId: typeof data.defaultPageId === 'string' ? data.defaultPageId : undefined,
            sections
        };
    }

    function buildPageUrl(file: string): string {
        const resolved = new URL(file, 'https://icc.local/docs/pages/').pathname;
        if (!resolved.startsWith('/docs/pages/')) {
            throw new Error(`Page "${file}" must stay inside /docs/pages.`);
        }
        return resolved;
    }

    function resolveDocUrl(rawUrl: string, pageFile: string): string {
        const url = rawUrl.trim();
        if (!url) return '#';
        if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
        if (url.startsWith('#')) return url;
        if (url.startsWith('/')) return url;
        const base = `https://icc.local/docs/pages/${pageFile}`;
        return new URL(url, base).pathname;
    }

    function renderMarkdown(markdown: string, pageFile: string): { html: string; headings: DocsHeading[] } {
        const lines = markdown.replace(/\r\n/g, '\n').split('\n');
        const htmlParts: string[] = [];
        const pageHeadings: DocsHeading[] = [];
        const slugCounts = new Map<string, number>();

        let i = 0;
        while (i < lines.length) {
            const line = lines[i];
            const trimmed = line.trim();

            if (!trimmed) {
                i++;
                continue;
            }

            const codeFenceMatch = trimmed.match(/^```([\w-]*)\s*$/);
            if (codeFenceMatch) {
                const language = codeFenceMatch[1] || '';
                const codeLines: string[] = [];
                i++;
                while (i < lines.length && !lines[i].trim().startsWith('```')) {
                    codeLines.push(lines[i]);
                    i++;
                }
                if (i < lines.length) i++;
                const className = language ? ` class="language-${escapeAttribute(language)}"` : '';
                htmlParts.push(`<pre><code${className}>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
                continue;
            }

            const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
            if (headingMatch) {
                const level = headingMatch[1].length;
                const rawText = headingMatch[2].trim();
                const plainText = stripMarkdown(rawText) || `Section ${pageHeadings.length + 1}`;
                const id = buildHeadingId(plainText, slugCounts);
                const headingHtml = parseInline(rawText, pageFile);
                htmlParts.push(`<h${level} id="${id}">${headingHtml}</h${level}>`);
                if (level <= 4) {
                    pageHeadings.push({ id, text: plainText, level });
                }
                i++;
                continue;
            }

            if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
                htmlParts.push('<hr>');
                i++;
                continue;
            }

            if (/^\s*>\s?/.test(line)) {
                const quoteLines: string[] = [];
                while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
                    quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
                    i++;
                }
                const quoteHtml = quoteLines.map((quoteLine) => parseInline(quoteLine, pageFile)).join('<br>');
                htmlParts.push(`<blockquote>${quoteHtml}</blockquote>`);
                continue;
            }

            if (/^\s*[-*+]\s+/.test(line)) {
                const items: string[] = [];
                while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
                    items.push(lines[i].replace(/^\s*[-*+]\s+/, '').trim());
                    i++;
                }
                htmlParts.push(`<ul>${items.map((item) => `<li>${parseInline(item, pageFile)}</li>`).join('')}</ul>`);
                continue;
            }

            if (/^\s*\d+\.\s+/.test(line)) {
                const items: string[] = [];
                while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
                    items.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim());
                    i++;
                }
                htmlParts.push(`<ol>${items.map((item) => `<li>${parseInline(item, pageFile)}</li>`).join('')}</ol>`);
                continue;
            }

            const paragraphLines: string[] = [trimmed];
            i++;
            while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
                paragraphLines.push(lines[i].trim());
                i++;
            }
            htmlParts.push(`<p>${parseInline(paragraphLines.join(' '), pageFile)}</p>`);
        }

        const sanitizedHtml = DOMPurify.sanitize(htmlParts.join('\n'), {
            ADD_ATTR: ['target', 'rel', 'id', 'class', 'loading', 'title'],
            ALLOW_DATA_ATTR: false
        });

        return {
            html: sanitizedHtml,
            headings: pageHeadings
        };
    }

    function parseInline(text: string, pageFile: string): string {
        if (!text) return '';

        const codeTokens: string[] = [];
        let result = text.replace(/`([^`]+)`/g, (_match, code) => {
            const token = `@@CODE${codeTokens.length}@@`;
            codeTokens.push(`<code>${escapeHtml(code)}</code>`);
            return token;
        });

        result = escapeHtml(result);

        result = result.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_match, alt, url, title) => {
            const resolved = resolveDocUrl(url, pageFile);
            const titleAttr = title ? ` title="${escapeAttribute(title)}"` : '';
            return `<img src="${escapeAttribute(resolved)}" alt="${escapeAttribute(alt)}"${titleAttr} loading="lazy">`;
        });

        result = result.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_match, label, url, title) => {
            const resolved = resolveDocUrl(url, pageFile);
            const external = /^(https?:\/\/|mailto:|tel:)/i.test(resolved);
            const titleAttr = title ? ` title="${escapeAttribute(title)}"` : '';
            const externalAttr = external ? ' target="_blank" rel="noreferrer noopener"' : '';
            return `<a href="${escapeAttribute(resolved)}"${titleAttr}${externalAttr}>${label}</a>`;
        });

        result = result.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        result = result.replace(/__([^_]+)__/g, '<strong>$1</strong>');
        result = result.replace(/\*([^*]+)\*/g, '<em>$1</em>');
        result = result.replace(/_([^_]+)_/g, '<em>$1</em>');
        result = result.replace(/~~([^~]+)~~/g, '<del>$1</del>');

        for (let idx = 0; idx < codeTokens.length; idx++) {
            result = result.replace(`@@CODE${idx}@@`, codeTokens[idx]);
        }

        return result;
    }

    function isBlockStart(line: string): boolean {
        const trimmed = line.trim();
        if (!trimmed) return true;
        return /^#{1,6}\s+/.test(trimmed)
            || /^```/.test(trimmed)
            || /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)
            || /^\s*>\s?/.test(line)
            || /^\s*[-*+]\s+/.test(line)
            || /^\s*\d+\.\s+/.test(line);
    }

    function stripMarkdown(value: string): string {
        return value
            .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/[`*_~]/g, '')
            .trim();
    }

    function buildHeadingId(title: string, seen: Map<string, number>): string {
        const base = title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            || 'section';
        const currentCount = seen.get(base) ?? 0;
        seen.set(base, currentCount + 1);
        return currentCount === 0 ? base : `${base}-${currentCount + 1}`;
    }

    function escapeHtml(value: string): string {
        return value
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeAttribute(value: string): string {
        return escapeHtml(value);
    }

    function normalizePagePath(file: string): string {
        const resolved = new URL(file, 'https://icc.local/docs/pages/').pathname;
        if (!resolved.startsWith('/docs/pages/')) return file;
        return resolved.slice('/docs/pages/'.length);
    }

    function handleArticleClick(event: MouseEvent) {
        const target = event.target as HTMLElement | null;
        const anchor = target?.closest('a');
        if (!anchor) return;

        const href = anchor.getAttribute('href') ?? '';
        if (href.startsWith('#')) {
            event.preventDefault();
            const targetId = href.slice(1);
            if (targetId) jumpToHeading(targetId);
            return;
        }

        if (href.startsWith('/docs/pages/')) {
            const pagePath = normalizePagePath(href.slice('/docs/pages/'.length));
            const page = allPages.find((item) => normalizePagePath(item.file) === pagePath);
            if (page) {
                event.preventDefault();
                selectPage(page.id);
            }
        }
    }

    function jumpToHeading(headingId: string) {
        if (!contentScrollEl || !articleEl) return;

        const safeId = headingId.replace(/["\\]/g, '\\$&');
        const heading = articleEl.querySelector<HTMLElement>(`[id="${safeId}"]`);
        if (!heading) return;

        contentScrollEl.scrollTo({
            top: Math.max(0, heading.offsetTop - 20),
            behavior: 'smooth'
        });
        activeHeadingId = headingId;
    }

    function handleContentScroll() {
        updateActiveHeading();
    }

    function updateActiveHeading() {
        if (!contentScrollEl || !articleEl || headings.length === 0) {
            activeHeadingId = '';
            return;
        }

        const marker = contentScrollEl.scrollTop + 96;
        const headingElements = Array.from(articleEl.querySelectorAll<HTMLElement>('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]'));
        let current = headings[0]?.id ?? '';

        for (const heading of headingElements) {
            if (heading.offsetTop <= marker) {
                current = heading.id;
            } else {
                break;
            }
        }

        activeHeadingId = current;
    }
</script>

<style>
    .docs-shell {
        height: 100vh;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: var(--app-bg, #fff);
        color: var(--app-text, rgba(0, 0, 0, 0.87));
    }
    :global(.docs-topbar) {
        border-bottom: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
    }
    :global(.docs-topbar-left) {
        width: 100%;
        min-width: 0;
        gap: 8px;
    }
    :global(.docs-topbar-right) {
        flex: 0 0 auto;
        min-width: fit-content;
    }
    .docs-theme-toggle {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 34px;
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        border-radius: 999px;
        background: var(--app-card-bg, #fff);
        color: var(--app-text, rgba(0, 0, 0, 0.87));
        padding: 0 12px;
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
        white-space: nowrap;
    }
    .docs-theme-toggle:hover {
        background: var(--app-input-hover-bg, #ececec);
        border-color: color-mix(in srgb, var(--mdc-theme-primary, #6200ee) 32%, var(--app-border, rgba(0, 0, 0, 0.12)));
    }
    .docs-theme-toggle :global(.mdi) {
        font-size: 1.05rem;
    }
    .docs-title-block {
        display: flex;
        flex-direction: column;
        min-width: 0;
        overflow: hidden;
    }
    .docs-title {
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.2;
    }
    .docs-subtitle {
        font-size: 0.8rem;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
    }
    .docs-layout {
        display: grid;
        grid-template-columns: minmax(220px, 280px) minmax(0, 1fr) minmax(200px, 260px);
        grid-template-rows: minmax(0, 1fr);
        flex: 1 1 auto;
        min-height: 0;
        width: 100%;
    }
    .docs-sidebar {
        background: var(--app-card-bg, #fff);
        border-right: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        overflow-y: auto;
        min-height: 0;
    }
    .docs-sidebar--chapters {
        border-right: none;
        border-left: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
    }
    .docs-sidebar__title {
        position: sticky;
        top: 0;
        z-index: 1;
        font-size: 0.8rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
        padding: 14px 14px 10px;
        border-bottom: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        background: var(--app-card-bg, #fff);
    }
    .docs-sidebar__empty {
        font-size: 0.88rem;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
        padding: 14px;
        line-height: 1.5;
    }
    .docs-sidebar__empty--error {
        color: #d64545;
    }
    .docs-section {
        padding: 12px;
        border-bottom: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
    }
    .docs-section__title {
        margin: 0 0 8px;
        font-size: 0.86rem;
        font-weight: 700;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    .docs-section__pages {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }
    .docs-page-link,
    .docs-chapter-link {
        border: 1px solid transparent;
        border-radius: 8px;
        background: transparent;
        color: var(--app-text, rgba(0, 0, 0, 0.87));
        text-align: left;
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
    }
    .docs-page-link {
        font-size: 0.9rem;
        padding: 7px 10px;
        line-height: 1.35;
    }
    .docs-page-link:hover,
    .docs-chapter-link:hover {
        background: var(--app-input-hover-bg, #ececec);
        border-color: var(--app-border, rgba(0, 0, 0, 0.12));
    }
    .docs-page-link--active,
    .docs-chapter-link--active {
        background: color-mix(in srgb, var(--mdc-theme-primary, #6200ee) 18%, transparent);
        border-color: color-mix(in srgb, var(--mdc-theme-primary, #6200ee) 45%, transparent);
        color: var(--app-text, rgba(0, 0, 0, 0.87));
        font-weight: 600;
    }
    .docs-main {
        overflow-y: auto;
        min-height: 0;
        background:
            linear-gradient(180deg, color-mix(in srgb, var(--app-input-bg, #f5f5f5) 70%, transparent) 0%, transparent 35%),
            var(--app-bg, #fff);
    }
    .docs-state {
        margin: 26px;
        border-radius: 10px;
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        background: var(--app-card-bg, #fff);
        padding: 18px;
        font-size: 0.95rem;
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
    }
    .docs-state--error {
        color: #d64545;
        border-color: color-mix(in srgb, #d64545 60%, var(--app-border, rgba(0, 0, 0, 0.12)));
    }
    .docs-article {
        max-width: 920px;
        margin: 0 auto;
        padding: clamp(20px, 3vw, 34px) clamp(16px, 3.6vw, 44px) 72px;
        line-height: 1.68;
    }
    .docs-article :global(h1),
    .docs-article :global(h2),
    .docs-article :global(h3),
    .docs-article :global(h4),
    .docs-article :global(h5),
    .docs-article :global(h6) {
        color: var(--app-text, rgba(0, 0, 0, 0.87));
        line-height: 1.25;
        margin: 1.35em 0 0.55em;
        scroll-margin-top: 20px;
    }
    .docs-article :global(h1) {
        font-size: clamp(1.62rem, 2.2vw, 2rem);
        margin-top: 0.3em;
    }
    .docs-article :global(h2) {
        font-size: clamp(1.3rem, 1.7vw, 1.55rem);
    }
    .docs-article :global(h3) {
        font-size: clamp(1.15rem, 1.35vw, 1.3rem);
    }
    .docs-article :global(p),
    .docs-article :global(ul),
    .docs-article :global(ol),
    .docs-article :global(blockquote),
    .docs-article :global(pre) {
        margin: 0 0 1.05em;
    }
    .docs-article :global(ul),
    .docs-article :global(ol) {
        padding-left: 1.4em;
    }
    .docs-article :global(li) {
        margin: 0.24em 0;
    }
    .docs-article :global(a) {
        color: var(--mdc-theme-primary, #6200ee);
        text-decoration-thickness: 1px;
        text-underline-offset: 2px;
    }
    .docs-article :global(a:hover) {
        text-decoration-thickness: 2px;
    }
    .docs-article :global(img) {
        max-width: 100%;
        height: auto;
        display: block;
        border-radius: 10px;
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        box-shadow: 0 6px 18px color-mix(in srgb, var(--app-text, rgba(0, 0, 0, 0.87)) 12%, transparent);
        margin: 1.05em 0 1.35em;
        background: var(--app-card-bg, #fff);
    }
    .docs-article :global(code) {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        font-size: 0.9em;
        background: color-mix(in srgb, var(--app-input-bg, #f5f5f5) 78%, transparent);
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        border-radius: 6px;
        padding: 0.08em 0.4em;
    }
    .docs-article :global(pre) {
        border: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        border-radius: 10px;
        background: color-mix(in srgb, var(--app-input-bg, #f5f5f5) 72%, transparent);
        overflow-x: auto;
        padding: 12px 14px;
    }
    .docs-article :global(pre code) {
        background: transparent;
        border: none;
        padding: 0;
        font-size: 0.88rem;
    }
    .docs-article :global(blockquote) {
        border-left: 4px solid color-mix(in srgb, var(--mdc-theme-primary, #6200ee) 45%, transparent);
        padding: 10px 14px;
        border-radius: 0 8px 8px 0;
        background: color-mix(in srgb, var(--app-input-bg, #f5f5f5) 70%, transparent);
        color: var(--app-text-secondary, rgba(0, 0, 0, 0.6));
    }
    .docs-article :global(hr) {
        border: none;
        border-top: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
        margin: 1.6em 0;
    }
    .docs-chapters {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 8px 16px;
    }
    .docs-chapter-link {
        font-size: 0.84rem;
        line-height: 1.35;
        padding-top: 6px;
        padding-bottom: 6px;
    }

    @media (max-width: 1199px) {
        .docs-layout {
            grid-template-columns: minmax(220px, 280px) minmax(0, 1fr);
        }
        .docs-sidebar--chapters {
            display: none;
        }
    }
    @media (max-width: 819px) {
        .docs-layout {
            grid-template-columns: 1fr;
            grid-template-rows: auto minmax(0, 1fr);
        }
        .docs-sidebar {
            border-right: none;
            border-bottom: 1px solid var(--app-border, rgba(0, 0, 0, 0.12));
            max-height: 45vh;
        }
        .docs-article {
            padding-bottom: 42px;
        }
        .docs-theme-toggle span {
            display: none;
        }
        .docs-theme-toggle {
            width: 34px;
            padding: 0;
            justify-content: center;
        }
    }
</style>

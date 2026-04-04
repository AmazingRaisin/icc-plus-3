import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const playableDistDir = path.join(__dirname, 'dist-playable');
const outputPaths = [
    path.join(__dirname, '..', 'ICCPlus', 'public', 'viewer-template.zip'),
    path.join(__dirname, '..', 'ICCPlus', 'dist', 'viewer-template.zip'),
    path.join(__dirname, '..', 'ICCPlus', 'dist', 'desktop', 'viewer-template.zip')
];

const TEMPLATE_TOKENS = {
    title: '{{ICC_SITE_TITLE}}',
    faviconTag: '{{ICC_FAVICON_TAG}}',
    projectSize: '{{ICC_PROJECT_SIZE}}',
    projectDataScript: '{{ICC_PROJECT_DATA_SCRIPT}}'
};

function walkFiles(dirPath, onFile, relativePrefix = '') {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        const relPath = relativePrefix ? `${relativePrefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
            walkFiles(fullPath, onFile, relPath);
        } else {
            onFile(fullPath, relPath);
        }
    }
}

function collectRelativeFiles(dirPath) {
    const files = [];
    walkFiles(dirPath, (_fullPath, relPath) => {
        files.push(relPath.replace(/\\/g, '/'));
    });
    files.sort();
    return files;
}

function pickFirstExisting(candidates, files) {
    for (let i = 0; i < candidates.length; i++) {
        if (files.includes(candidates[i])) return candidates[i];
    }
    return null;
}

function resolveEntryFiles(files) {
    const jsEntry = pickFirstExisting(['app', 'app.js', 'js/app.js'], files)
        || files.find((file) => file.endsWith('.js') && !file.endsWith('/polyfills.js'))
        || null;

    const cssEntry = pickFirstExisting(
        ['assets/iccplus_viewer.css', 'assets/app.css', 'css/app.css', 'app.css'],
        files
    ) || files.find((file) => file.endsWith('.css') && !file.startsWith('css/'))
        || files.find((file) => file.endsWith('.css'))
        || null;

    const polyfillsEntry = pickFirstExisting(['js/polyfills.js', 'polyfills.js'], files);

    return { jsEntry, cssEntry, polyfillsEntry };
}

function buildIndexHtml({ jsEntry, cssEntry, polyfillsEntry, files }) {
    const styleLinks = [];
    const optionalCss = [
        ['css/loading.css', null],
        ['css/smui.css', 'media="(prefers-color-scheme: light)" id="theme-light"'],
        ['css/smui-dark.css', 'media="screen and (prefers-color-scheme: dark)" id="theme-dark"'],
        ['css/roboto.css', null],
        ['css/bootstrap.min.css', null],
        ['css/material-icons.css', null]
    ];

    for (let i = 0; i < optionalCss.length; i++) {
        const [pathName, extraAttr] = optionalCss[i];
        if (!files.includes(pathName)) continue;
        styleLinks.push(`<link rel="stylesheet" href="./${pathName}"${extraAttr ? ` ${extraAttr}` : ''}>`);
    }

    if (cssEntry) {
        styleLinks.push(`<link rel="stylesheet" href="./${cssEntry}">`);
    }

    const polyfillsScript = polyfillsEntry ? `<script src="./${polyfillsEntry}"></script>` : '';

    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1" />
    <title>${TEMPLATE_TOKENS.title}</title>
    ${TEMPLATE_TOKENS.faviconTag}
    ${styleLinks.join('\n    ')}
    <script>window.__ICCPLUS_PLAYABLE_SITE__ = true;</script>
    ${TEMPLATE_TOKENS.projectDataScript}
    ${polyfillsScript}
    <script src="./${jsEntry}" defer></script>
</head>
<body>
    <noscript><strong>We're sorry but the Interactive CYOA Creator doesn't work properly without JavaScript enabled. Please enable it to continue.</strong></noscript>
    <div style="display:none" id="projectSize">${TEMPLATE_TOKENS.projectSize}</div>
    <div id="loading-vignette"></div>
    <div id="indicator" class="ind1">
        <div class="loader-message">Loading</div>
        <div class="loader-progress-text"></div>
        <div class="loader-progress">
            <div class="loader-progress-bar"></div>
        </div>
    </div>
    <div id="lm"><div id="app"></div></div>
</body>
</html>`;
}

async function main() {
    if (!fs.existsSync(playableDistDir)) {
        console.error('dist-playable/ directory not found. Run the playable build first.');
        process.exit(1);
    }

    const files = collectRelativeFiles(playableDistDir);
    const { jsEntry, cssEntry, polyfillsEntry } = resolveEntryFiles(files);

    if (!jsEntry) {
        console.error('Failed to locate playable JS bundle in dist-playable/.');
        process.exit(1);
    }
    if (!cssEntry) {
        console.error('Failed to locate playable CSS bundle in dist-playable/.');
        process.exit(1);
    }

    const zip = new JSZip();

    walkFiles(playableDistDir, (fullPath, relPath) => {
        const normalized = relPath.replace(/\\/g, '/');
        if (normalized === 'index.html') return;
        zip.file(normalized, fs.readFileSync(fullPath));
    });

    zip.file('index.html', buildIndexHtml({ jsEntry, cssEntry, polyfillsEntry, files }));
    zip.file('template-metadata.json', JSON.stringify({
        generatedAt: new Date().toISOString(),
        entry: {
            js: jsEntry,
            css: cssEntry,
            polyfills: polyfillsEntry || ''
        },
        tokens: TEMPLATE_TOKENS
    }, null, 2));

    const buffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 9 }
    });

    for (const outputPath of outputPaths) {
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, buffer);
        console.log(`viewer-template.zip written to ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    }
}

main();

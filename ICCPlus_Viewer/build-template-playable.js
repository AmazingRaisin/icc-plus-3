import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const playableDistDir = path.join(__dirname, 'dist-playable');
const publicDir = path.join(__dirname, 'public');
const outputPaths = [
    path.join(__dirname, '..', 'ICCPlus', 'public', 'viewer-template.zip'),
    path.join(__dirname, '..', 'ICCPlus', 'dist', 'viewer-template.zip'),
    path.join(__dirname, '..', 'ICCPlus', 'dist', 'desktop', 'viewer-template.zip')
];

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

function findFilesRecursively(dirPath, predicate, result = []) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            findFilesRecursively(fullPath, predicate, result);
        } else if (predicate(entry.name, fullPath)) {
            result.push(fullPath);
        }
    }
    return result;
}

function buildIndexHtml() {
    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1" />
    <title>CYOA Plus 2</title>
    <link rel="stylesheet" href="./css/loading.css">
    <link id="theme-light" rel="stylesheet" href="./css/smui.css" media="(prefers-color-scheme: light)">
    <link id="theme-dark" rel="stylesheet" href="./css/smui-dark.css" media="screen and (prefers-color-scheme: dark)">
    <link rel="stylesheet" href="./css/roboto.css">
    <link rel="stylesheet" href="./css/bootstrap.min.css">
    <link rel="stylesheet" href="./css/material-icons.css">
    <link rel="stylesheet" href="./css/app.css">
    <script>window.__ICCPLUS_PLAYABLE_SITE__ = true;</script>
    <script src="./js/polyfills.js"></script>
    <script src="./js/app.js" defer></script>
</head>
<body>
    <noscript><strong>We're sorry but the Interactive CYOA Creator doesn't work properly without JavaScript enabled. Please enable it to continue.</strong></noscript>
    <!-- Insert your size of project.json file in byte -->
    <div style="display:none" id="projectSize">0</div>
    <!-- ind1: Display only loaded data(MB) / ind2: Display only loaded percentage(%) / ind3: Display loaded data and total data(MB) -->
    <div id="indicator" class="ind1"><div>Loading</div></div>
    <div id="lm"><div id="app"></div></div>
</body>
</html>`;
}

async function main() {
    if (!fs.existsSync(playableDistDir)) {
        console.error('dist-playable/ directory not found. Run the playable build first.');
        process.exit(1);
    }

    const jsCandidates = findFilesRecursively(
        playableDistDir,
        (name) => name === 'app' || name.endsWith('.js')
    ).sort();
    const cssCandidates = findFilesRecursively(
        playableDistDir,
        (name) => name.endsWith('.css')
    ).sort();
    const jsBundle = jsCandidates[0] || null;
    const cssBundle = cssCandidates[0] || null;
    if (!jsBundle || !cssBundle) {
        console.error('Failed to locate playable JS/CSS bundle output.');
        process.exit(1);
    }

    const zip = new JSZip();
    zip.file('index.html', buildIndexHtml());
    zip.file('js/app.js', fs.readFileSync(jsBundle));
    zip.file('css/app.css', fs.readFileSync(cssBundle));

    const cssFiles = [
        'loading.css',
        'smui.css',
        'smui-dark.css',
        'roboto.css',
        'bootstrap.min.css',
        'material-icons.css'
    ];
    for (const file of cssFiles) {
        const fullPath = path.join(publicDir, 'css', file);
        if (!fs.existsSync(fullPath)) {
            console.error(`Missing required CSS file: ${fullPath}`);
            process.exit(1);
        }
        zip.file(`css/${file}`, fs.readFileSync(fullPath));
    }

    const polyfillsPath = path.join(publicDir, 'js', 'polyfills.js');
    if (!fs.existsSync(polyfillsPath)) {
        console.error(`Missing required polyfills file: ${polyfillsPath}`);
        process.exit(1);
    }
    zip.file('js/polyfills.js', fs.readFileSync(polyfillsPath));

    const fontsDir = path.join(publicDir, 'fonts');
    if (fs.existsSync(fontsDir)) {
        walkFiles(fontsDir, (fullPath, relPath) => {
            zip.file(`fonts/${relPath}`, fs.readFileSync(fullPath));
        });
    }

    const assetsDir = path.join(playableDistDir, 'assets');
    if (fs.existsSync(assetsDir)) {
        walkFiles(assetsDir, (fullPath, relPath) => {
            zip.file(`assets/${relPath}`, fs.readFileSync(fullPath));
        });
    }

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

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const outputPath = path.join(__dirname, '..', 'ICCPlus', 'public', 'viewer-template.zip');

const EXCLUDE_DIRS = new Set(['.vite', 'local']);

function addDirToZip(zip, dirPath, zipPath) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        const entryZipPath = zipPath ? `${zipPath}/${entry.name}` : entry.name;

        if (entry.isDirectory()) {
            if (EXCLUDE_DIRS.has(entry.name)) continue;
            addDirToZip(zip, fullPath, entryZipPath);
        } else {
            zip.file(entryZipPath, fs.readFileSync(fullPath));
        }
    }
}

async function main() {
    if (!fs.existsSync(distDir)) {
        console.error('dist/ directory not found. Run vite build first.');
        process.exit(1);
    }

    const zip = new JSZip();
    addDirToZip(zip, distDir, '');

    const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 } });
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, buffer);
    console.log(`viewer-template.zip written to ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
}

main();

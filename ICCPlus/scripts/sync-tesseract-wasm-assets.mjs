import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.resolve(rootDir, 'node_modules', 'tesseract-wasm', 'dist');
const outDir = path.resolve(rootDir, 'public', 'ocr', 'tesseract');

const files = [
    'tesseract-worker.js',
    'tesseract-core.wasm',
    'tesseract-core-fallback.wasm'
];

async function ensureFile(fileName) {
    const source = path.join(srcDir, fileName);
    const target = path.join(outDir, fileName);
    await fs.copyFile(source, target);
}

async function main() {
    await fs.mkdir(outDir, { recursive: true });
    await Promise.all(files.map((fileName) => ensureFile(fileName)));
    console.log(`[sync-tesseract-wasm-assets] Synced ${files.length} file(s) to public/ocr/tesseract`);
}

main().catch((error) => {
    console.error('[sync-tesseract-wasm-assets] Failed:', error);
    process.exit(1);
});

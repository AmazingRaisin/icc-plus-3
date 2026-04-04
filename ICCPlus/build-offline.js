import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const offlineDir = path.join(__dirname, 'dist', 'offline');
const offlineIndexPath = path.join(offlineDir, 'index.html');
const offlineViewerTemplatePath = path.join(offlineDir, 'viewer-template.zip');
const offlineProxyListPath = path.join(offlineDir, 'proxy_list.txt');

if (!fs.existsSync(offlineIndexPath)) {
  console.error('Missing dist/offline/index.html. Run the offline build first.');
  process.exit(1);
}

let html = fs.readFileSync(offlineIndexPath, 'utf8');

// Vite still emits a module script tag for HTML entries even when output is IIFE.
// Force a classic script tag so file:// can load it without module/CORS restrictions.
html = html.replace(
  /<script\s+type="module"\s+crossorigin\s+src="([^"]*app\.offline\.js)"\s*><\/script>/i,
  '<script src="$1" defer></script>'
);
html = html.replace(
  /<script\s+type="module"\s+src="([^"]*app\.offline\.js)"\s*><\/script>/i,
  '<script src="$1" defer></script>'
);

html = html.replace(/^[ \t]*<link\s+rel="modulepreload"[^>]*>\s*\r?\n?/gim, '');
html = html.replace(/\scrossorigin(?=[\s>])/gi, '');
html = html.replace(/<script\s+src="([^"]*app\.offline\.js)"\s*><\/script>/i, '<script src="$1" defer></script>');

const inlineBootstrapLines = [];
if (fs.existsSync(offlineViewerTemplatePath)) {
  const offlineViewerTemplateBase64 = fs.readFileSync(offlineViewerTemplatePath).toString('base64');
  inlineBootstrapLines.push(`window.__ICC_OFFLINE_VIEWER_TEMPLATE_BASE64=${JSON.stringify(offlineViewerTemplateBase64)};`);
}
if (fs.existsSync(offlineProxyListPath)) {
  const offlineProxyListText = fs.readFileSync(offlineProxyListPath, 'utf8');
  inlineBootstrapLines.push(`window.__ICC_OFFLINE_PROXY_LIST_TEXT=${JSON.stringify(offlineProxyListText)};`);
}

html = html.replace(/^[ \t]*<script id="icc-offline-inline-assets">[\s\S]*?<\/script>\s*\r?\n?/gim, '');
if (inlineBootstrapLines.length > 0) {
  const inlineBootstrapTag = `<script id="icc-offline-inline-assets">${inlineBootstrapLines.join('')}</script>`;
  if (/<script\s+src="[^"]*app\.offline\.js"[^>]*><\/script>/i.test(html)) {
    html = html.replace(
      /(<script\s+src="[^"]*app\.offline\.js"[^>]*><\/script>)/i,
      `${inlineBootstrapTag}\n    $1`
    );
  } else {
    html = html.replace(/<\/head>/i, `    ${inlineBootstrapTag}\n  </head>`);
  }
}

fs.writeFileSync(offlineIndexPath, html, 'utf8');

console.log(`Offline index patched at: ${offlineIndexPath}`);

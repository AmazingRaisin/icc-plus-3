import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { fileURLToPath, URL } from 'node:url'
import { createHash } from 'node:crypto'

const ortWasmAssetPattern = /^ort-wasm-simd-threaded\.jsep(?:-[A-Za-z0-9_-]+)?\.wasm$/;

function dedupeOrtWasmAssetsPlugin() {
  return {
    name: 'dedupe-ort-wasm-assets',
    apply: 'build',
    generateBundle(_options: any, bundle: Record<string, any>) {
      const ortAssets = Object.entries(bundle).filter(([fileName, output]) =>
        output?.type === 'asset' && ortWasmAssetPattern.test(fileName)
      ) as Array<[string, any]>;
      if (ortAssets.length < 2) return;

      const groups = new Map<string, Array<[string, any]>>();
      for (const [fileName, asset] of ortAssets) {
        const source = asset?.source;
        let bytes: Uint8Array;
        if (typeof source === 'string') {
          bytes = Buffer.from(source);
        } else if (source instanceof Uint8Array) {
          bytes = source;
        } else if (source instanceof ArrayBuffer) {
          bytes = new Uint8Array(source);
        } else {
          continue;
        }
        const hash = createHash('sha1').update(bytes).digest('hex');
        const key = `${bytes.byteLength}:${hash}`;
        const group = groups.get(key) || [];
        group.push([fileName, asset]);
        groups.set(key, group);
      }

      for (const group of groups.values()) {
        if (group.length < 2) continue;

        const preferred = group.find(([name]) => name === 'ort-wasm-simd-threaded.jsep.wasm')?.[0] || group[0][0];
        for (const [duplicateName] of group) {
          if (duplicateName === preferred) continue;
          for (const output of Object.values(bundle)) {
            if (output?.type !== 'chunk' || typeof output.code !== 'string') continue;
            if (output.code.includes(duplicateName)) {
              output.code = output.code.split(duplicateName).join(preferred);
            }
          }
          delete bundle[duplicateName];
        }
      }
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte(), dedupeOrtWasmAssetsPlugin()],
  resolve: {
    alias: {
      $lib: fileURLToPath(new URL('./src/lib', import.meta.url))
    }
  },
  base: './',
  build: {
    assetsDir: 'assets',
    outDir: 'dist/desktop',
    cssCodeSplit: true,
    rollupOptions: {
      input: 'index.html',
      output: {
        entryFileNames: 'js/app.d3103a3b.js',
        chunkFileNames: 'js/chunk-vendors.ae283b72.js',
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names ? assetInfo.names[0] : undefined;
          if (name && name.endsWith('.css')) {
            if (name.includes('vendor') || name.includes('node_modules')) {
              return 'css/chunk-vendors.ebaa52b5[extname]';
            }
            return 'css/app.e7eb167a[extname]';
          }
          return 'assets/[name][extname]';
        },
      }
    },
    minify: 'terser',
    terserOptions: {
      mangle:{
        reserved: ['app'],
      }
    }
  }
})

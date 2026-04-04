import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [svelte()],
  define: {
    __ICC_PLAYABLE_BUILD__: true
  },
  resolve: {
    alias: [
      {
        find: '$lib/viewer/ViewerMain.svelte',
        replacement: fileURLToPath(new URL('./src/lib/viewer/ViewerMainPlayable.svelte', import.meta.url))
      },
      {
        find: '$lib',
        replacement: fileURLToPath(new URL('./src/lib', import.meta.url))
      }
    ]
  },
  base: './',
  build: {
    outDir: 'dist-playable',
    emptyOutDir: true,
    assetsDir: 'assets',
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL('./src/main.ts', import.meta.url)),
      name: 'ICCPlusPlayable',
      formats: ['iife'],
      fileName: () => 'app'
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        assetFileNames: 'assets/[name][extname]'
      }
    },
    minify: 'terser',
    terserOptions: {
      mangle: {
        reserved: ['app']
      }
    }
  }
});

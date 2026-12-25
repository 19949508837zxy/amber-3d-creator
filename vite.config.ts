import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Xiaobang static hosting runs pages in a sandboxed iframe with an opaque origin
 * and serves assets without Access-Control-Allow-Origin headers. ES module scripts
 * and `crossorigin` stylesheets are fetched in CORS mode and therefore fail there
 * (black screen). The production bundle is emitted as a classic IIFE instead, so
 * this post-build hook turns Vite's module tag into a plain deferred script and
 * removes `crossorigin` from the stylesheet link.
 */
function classicScriptTags(): Plugin {
  return {
    name: 'mina-classic-script-tags',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(
          /<script type="module" crossorigin src="([^"]+)"><\/script>/g,
          '<script defer src="$1"></script>',
        )
        .replace(
          /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
          '<link rel="stylesheet" href="$1">',
        )
        .replace(/<link rel="modulepreload"[^>]*>/g, '');
    },
  };
}

export default defineConfig({
  // Relative asset URLs so the static build also works under a hosted subpath
  // such as /site/<siteId>/.
  base: './',
  plugins: [react(), classicScriptTags()],
  build: {
    // Inline the small Kanit woff2 files as data URLs inside the CSS bundle; fonts
    // are fetched in CORS mode and must not depend on host CORS headers.
    assetsInlineLimit: 20000,
    // The embedded 29-sprite set lives in the single classic bundle by design.
    chunkSizeWarningLimit: 6000,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        // Content hash busts the browser cache even though the filename is a classic script.
        entryFileNames: 'assets/app-[hash].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
});

import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 520,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/game_[hash].js',
        chunkFileNames: 'assets/[name]_[hash].js',
        assetFileNames: 'assets/[name]_[hash][extname]',
        manualChunks(id) {
          if (id.includes('three.core')) return 'three_core';
          if (id.includes('node_modules/three')) return 'three_render';
        }
      }
    }
  }
});

import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-u3s1/
export default defineConfig({
  base: '/joye-u3s1/',
  server: {
    port: 5199,
    open: false
  },
  preview: {
    port: 4199
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});

import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

function copyStaticAssetsPlugin() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const rootDir = import.meta.dirname;
      const distDir = path.join(rootDir, 'dist');
      for (const file of ['style.css', 'script.js']) {
        const src = path.join(rootDir, file);
        const dest = path.join(distDir, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      }
      const assetsSrc = path.join(rootDir, 'assets');
      const assetsDest = path.join(distDir, 'assets');
      if (fs.existsSync(assetsSrc)) {
        fs.cpSync(assetsSrc, assetsDest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  publicDir: false,
  plugins: [copyStaticAssetsPlugin()],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});

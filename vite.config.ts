import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function copyDirSync(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, {recursive: true});
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-assets',
        closeBundle() {
          const outDir = path.resolve(__dirname, 'dist');
          for (const folder of ['css', 'js', 'data', 'assets']) {
            copyDirSync(path.resolve(__dirname, folder), path.join(outDir, folder));
          }
          for (const page of [
            'index.html',
            'about.html',
            'products.html',
            'product-details.html',
            'contact.html',
            'privacy.html',
            'terms.html',
            'README.md',
          ]) {
            const srcFile = path.resolve(__dirname, page);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.join(outDir, page));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          about: path.resolve(__dirname, 'about.html'),
          products: path.resolve(__dirname, 'products.html'),
          productDetails: path.resolve(__dirname, 'product-details.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          privacy: path.resolve(__dirname, 'privacy.html'),
          terms: path.resolve(__dirname, 'terms.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

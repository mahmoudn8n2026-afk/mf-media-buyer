import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

function injectPrecachePlugin() {
  return {
    name: 'mf-inject-sw-precache',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const files = [];
      function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = './' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel !== './sw.js') files.push(rel);
          }
        }
      }
      walk(distDir);
      if (!files.includes('./')) files.unshift('./');

      const version = `mf-media-buyer-v3-${Date.now()}`;
      let swContent = fs.readFileSync(swPath, 'utf8');
      swContent = swContent
        .replace("'__MF_CACHE_VERSION__'", JSON.stringify(version))
        .replace('__MF_PRECACHE_URLS__', JSON.stringify(files, null, 2));
      fs.writeFileSync(swPath, swContent, 'utf8');
      console.log(`[sw] Injected ${files.length} precache entries (${version})`);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    tailwindcss(),
    react(),
    injectPrecachePlugin(),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});

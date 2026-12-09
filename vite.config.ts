import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const APP_SLUGS = [
  'busify',
  'busify-app',
  'election-nepal',
  'election-nepal-app',
  'hydropower-nepal',
  'hydropower-nepal-app',
  'ministries-offices',
  'ministries-offices-app',
  'mp-nepal',
  'mp-nepal-app',
  'municipalities-nepal',
  'municipalities-nepal-app',
  'nepal-airspace',
  'nepal-airspace-app',
  'nepal-constitution-laws',
  'nepal-constitution-laws-app',
  'nepal-gov-details',
  'nepal-gov-details-app',
  'nepal-minister-council-tracker',
  'nepal-minister-council-tracker-app',
  'nepal-parliament',
  'nepal-parliament-app',
  'nepal-programs-hub',
  'nepal-programs-hub-app',
  'pm-balen',
  'pm-balen-app',
  'pm-tracking-nepal',
  'pm-tracking-nepal-app',
  'statistics-nepal',
  'statistics-nepal-app',
  'tourism-index-nepal',
  'tourism-index-nepal-app',
  'wards-nepal',
  'wards-nepal-app',
];

function ghPagesStaticRoutes(): Plugin {
  return {
    name: 'gh-pages-static-routes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const html = fs.readFileSync(indexFile, 'utf8');

      fs.writeFileSync(path.join(distDir, '404.html'), html);
      for (const slug of APP_SLUGS) {
        const routeDir = path.join(distDir, slug, 'privacy');
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html);
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), ghPagesStaticRoutes()],
});

// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Draft case studies are built (shareable by link) but kept out of the sitemap.
const projectsDir = new URL('./src/content/projects/', import.meta.url);
const draftSlugs = fs.readdirSync(projectsDir)
  .filter((f) => /\.mdx?$/.test(f) && /^draft:\s*true\s*$/m.test(fs.readFileSync(new URL(f, projectsDir), 'utf8')))
  .map((f) => f.replace(/\.mdx?$/, ''));

export default defineConfig({
  vite: {
    server: {
      allowedHosts: ['cormacmadden.com', 'www.cormacmadden.com']
    }
  },
  site: 'https://cormacmadden.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap({ filter: (page) => !draftSlugs.includes(new URL(page).pathname.replace(/^\/work\/|\/$/g, '')) })],
});

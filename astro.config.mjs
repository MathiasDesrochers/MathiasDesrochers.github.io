// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. When the custom domain is live, change it here
// (and put the domain alone in public/CNAME). The GitHub workflow can also pass SITE_URL.
const SITE = process.env.SITE_URL ?? 'https://mathiasdesrochers.github.io';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site (custom domain since 2026-12-18). To change it, change it here
// (and put the domain alone in public/CNAME). The GitHub workflow can also pass SITE_URL.
const SITE = process.env.SITE_URL ?? 'https://mathiasdesrochers.dev';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { format: 'directory' },
  // The old /cv/ page (a CV built from the site's data) forwards to his real CV, a PDF (2026-12-19).
  redirects: { '/cv': '/Mathias_Desrochers_CV.pdf' },
  devToolbar: { enabled: false },
});

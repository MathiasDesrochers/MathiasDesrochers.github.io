# Notes for coding agents

- This is a public repository: everything committed is public. Never add phone numbers, home
  addresses, birth dates, logins, or anything Mathias hasn't made public himself.
- Content lives in `src/data/*.yaml` and `src/content/projects/*.md`; the schemas in
  `src/content.config.ts` say which fields exist. Change content there, not in the pages.
- Before every push: `npm run check` must end with "site OK" (it builds, scans for private details
  and broken links). Look at the result in a browser (`npm run preview`) before publishing.
- Dev server: `astro dev --background`, managed with `astro dev stop | status | logs`.
- Astro docs: https://docs.astro.build (content collections:
  https://docs.astro.build/en/guides/content-collections/).

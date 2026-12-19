# mathias-website

Personal website of **Mathias Desrochers**: robotics, physical AI, and everything around it.
Static site built with [Astro](https://astro.build), published on GitHub Pages at every push to `main`.

## Run it

```sh
npm install        # once
npm run dev        # live preview at http://localhost:4321 (drafts included)
npm run check      # production build + checks (private details, broken links)
npm run preview    # serve the production build
```

## Where things are

Content is data. Pages read it; you rarely touch a page to add something.

| What | File |
|---|---|
| Name, bio, stats, laws, skills, links, the /now page | `src/data/profile.yaml` |
| First screen: welcome line, title lines, the debate square | `src/data/profile.yaml` → `hero_kicker`, `title_lines`, `debate` |
| Mission log (news) | `src/data/news.yaml` |
| Jobs, research, startup, leadership | `src/data/experience.yaml` |
| Degrees and schools | `src/data/education.yaml` |
| Honors and awards | `src/data/awards.yaml` |
| Papers and reports | `src/data/publications.yaml` |
| Off-duty cards (sport, sci-fi, games...) | `src/data/passions.yaml` |
| Fun facts (sidebar button) | `src/data/funfacts.yaml` |
| One project = one page | `src/content/projects/<id>.md` |
| Images | `public/images/` (then `/images/<file>` in the data) |
| Schemas (what fields exist) | `src/content.config.ts` |
| Colours, fonts, layout | `src/styles/global.css` (variables at the top) |
| Pages | `src/pages/` (`index`, `projects/`, `cv`, `now`, `debate`, `404`) |
| Hero animation, easter eggs | `src/scripts/` |

Text fields accept inline Markdown: `**bold**`, `*italic*`, `[label](url)`.

Title lines (first screen): `**words**` are white and bold, `**words**{colour}` are bold in a colour: `cyan`, `gold`, `orange`, `mcgill`, `canada`, `concordia`, `purple`, `kinova` (defined as `--k-*` in `src/styles/global.css`, parsed by `src/lib/tokens.ts`).

After changing `src/content.config.ts`, restart `npm run dev`: the dev server keeps the old data shape until restarted.

## Add things

```sh
npm run new -- project my-robot "My Robot"            # creates a draft project page
npm run new -- news my-robot-demo "**My Robot** walks." award
```

A project with `draft: true` only shows in `npm run dev`. Remove the line to publish it.
A project without `image` gets a generated planet.

## Publish

Push to `main`: the workflow in `.github/workflows/deploy.yml` builds and deploys.
One-time setup: repository Settings → Pages → Source: **GitHub Actions**.

Custom domain: put the bare domain in `public/CNAME`, set `SITE_URL` (or the default in
`astro.config.mjs`) and the sitemap line in `public/robots.txt` to it, then add the DNS records
GitHub gives in Settings → Pages.

## Easter eggs

Konami code. Type `matrix`. Type `hal`. Look at the console. Watch the footer.

Icons adapted from [Feather](https://feathericons.com) (MIT).

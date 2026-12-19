#!/usr/bin/env node
// Scaffold new content so every entry starts with the right fields.
//   npm run new -- project <id> "Title"
//   npm run new -- news <id> "Text with **bold** and [links](https://...)" [kind]
import { existsSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [kind, id, text, extra] = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);
const fail = (m) => { console.error(`✗ ${m}`); process.exit(1); };

if (!kind || !id) fail('usage: npm run new -- project <id> "Title"  |  npm run new -- news <id> "Text" [kind]');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) fail(`id "${id}" must be lower-case-with-dashes`);

if (kind === 'project') {
  const file = join(root, 'src/content/projects', `${id}.md`);
  if (existsSync(file)) fail(`${file} already exists`);
  const title = text ?? id;
  writeFileSync(file, `---
title: ${JSON.stringify(title)}
tagline: "One sentence: what it is and why it's cool."
date: ${today}
period: "${new Date().getFullYear()}"
category: side # research | industry | startup | competition | hackathon | club | course | side
role: ""
team: ""
# award: ""
tags: []
status: done # or ongoing
order: 100 # place among the small cards on the home page (lower = earlier)
# url: "https://..."   # the project's own website, paper site or video: the card opens it and NO page is built here.
#                      # No url = a page on this site (for projects with no home of their own: Robowars, the RC car...)
# url_label: ""        # optional, what the card says it opens
# image: /images/projects/${id}.jpg   (none = a generated planet; crop and compress it first, see Web Projects)
# image_alt: ""
links: []
#  - { label: Code, url: "https://github.com/...", icon: code }
# Only for a page here (no url):
# video: <YouTube id>  # embedded at the top of the page
# gallery: [{ src: /images/projects/${id}-2.jpg, alt: "", caption: "" }]
# versions: [{ year: 2025, name: "", text: "", image: "", links: [] }]
draft: true # remove this line to publish
---

The story (only shown when there is no url): the problem, what was built, what came out of it. Short paragraphs, then a few bullets.
`);
  console.log(`✓ created src/content/projects/${id}.md (draft: shows in "npm run dev" only)`);
} else if (kind === 'news') {
  if (!text) fail('news needs a text');
  const file = join(root, 'src/data/news.yaml');
  const yaml = readFileSync(file, 'utf8');
  if (new RegExp(`^${id}:`, 'm').test(yaml)) fail(`news id "${id}" already used`);
  const k = extra ?? 'project';
  appendFileSync(file, `${id}:\n  date: ${today}\n  kind: ${k}\n  text: ${JSON.stringify(text)}\n`);
  console.log(`✓ added news "${id}" (${today})`);
} else {
  fail(`unknown kind "${kind}" (project | news)`);
}

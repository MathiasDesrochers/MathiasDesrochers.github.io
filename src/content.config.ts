// Content schemas. Every page reads from these collections, and the build fails
// loudly if a file breaks its schema: that is the safety net for quick edits.
//
//   src/data/*.yaml            one file per kind of fact (keyed by a short id)
//   src/content/projects/*.md  one Markdown file per project (frontmatter + story)
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string(), icon: z.string().optional() });

// A clip or photo on a project page. `.mp4` = a short silent web video in public/videos/ (it plays
// muted in a loop while on screen, never under reduced motion); anything else is shown as an image.
const clip = z.object({
  src: z.string(),
  poster: z.string().optional(), // a still shown before the video loads (public/ path)
  caption: z.string().optional(), // inline Markdown
  alt: z.string().optional(),
  tall: z.boolean().default(false), // a vertical (phone) clip
  speed: z.string().optional(), // a badge on the clip when it isn't real time, e.g. "×1.5"
});

const profile = defineCollection({
  loader: file('src/data/profile.yaml'),
  schema: z.object({
    name: z.string(),
    short_name: z.string(),
    role: z.string(),
    headline: z.string(),
    status: z.string(),
    location: z.string(),
    coords: z.string(),
    email: z.string(),
    photo: z.string(),
    photo_alt: z.string(),
    hero_kicker: z.string(), // the small line above the name on the first screen
    title_lines: z.array(z.string()).min(1), // under the name, shown one at a time; **key words** highlighted
    debate: z.object({
      label: z.string(),
      question: z.string(),
      sides: z.array(z.object({ title: z.string(), subtitle: z.string(), text: z.string() })).length(2),
      button: z.string(),
    }),
    highlights: z.array(z.object({ value: z.string(), caption: z.string(), text: z.string() })).min(1),
    values: z.object({ label: z.string(), items: z.array(z.string()).min(1) }).optional(), // a small line above the projects
    interests: z.array(z.string()),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
    links: z.array(link),
    now: z.object({ updated: z.coerce.date(), items: z.array(z.string()) }),
  }),
});

const news = defineCollection({
  loader: file('src/data/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    text: z.string(), // inline Markdown: **bold**, *italic*, [label](url)
    kind: z.enum(['research', 'award', 'career', 'project', 'life']).default('project'),
  }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    org_url: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // missing = present
    location: z.string().optional(),
    kind: z.enum(['research', 'industry', 'startup', 'leadership', 'other']),
    summary: z.string(),
    bullets: z.array(z.string()).default([]),
    on_cv: z.boolean().default(true),
  }),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.object({
    degree: z.string(),
    school: z.string(),
    school_url: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    expected: z.boolean().default(false),
    detail: z.string().optional(),
    bullets: z.array(z.string()).default([]),
  }),
});

const awards = defineCollection({
  loader: file('src/data/awards.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    org: z.string(),
    detail: z.string().optional(),
    amount: z.string().optional(),
    first_place: z.boolean().default(false),
    project: z.string().optional(), // a project id, to link the award to its story
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    me: z.string(), // how my name appears in `authors`, to highlight it
    venue: z.string(),
    date: z.coerce.date(),
    status: z.string().optional(),
    note: z.string().optional(),
    links: z.array(link).default([]),
    bibtex: z.string().optional(),
  }),
});

const passions = defineCollection({
  loader: file('src/data/passions.yaml'),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    order: z.number(),
    blurb: z.string().optional(),
    items: z.array(z.object({ name: z.string(), note: z.string().optional() })),
  }),
});

const funfacts = defineCollection({
  loader: file('src/data/funfacts.yaml'),
  schema: z.object({ text: z.string() }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    date: z.coerce.date(), // sorts the list (newest first)
    period: z.coerce.string(), // shown as is, e.g. "Sep 2025 – Apr 2026"
    category: z.enum(['research', 'industry', 'startup', 'competition', 'hackathon', 'club', 'course', 'side']),
    role: z.string().optional(),
    team: z.string().optional(),
    award: z.string().optional(), // a gold badge on the cards; **key words** (the place, the prize) in bold
    award_icon: z.string().optional(), // its icon when it isn't a prize, e.g. "star" (Kinova's CEO demo); default the medal
    tags: z.array(z.string()).default([]),
    status: z.enum(['ongoing', 'done']).default('done'),
    featured: z.boolean().default(false),
    spotlight: z.boolean().default(false), // one of the big project cards at the top of the home page
    facts: z.array(z.string()).default([]), // short key facts with numbers, shown on the big card
    order: z.number().default(100), // the order of the cards on the home page: lower comes first
    // The project's own home (its website, paper site or video). The card opens it in a new tab and
    // no page is built here (his rule, 2026-12-18). No `url` = a page on this site (Robowars, RC car...).
    url: z.string().optional(),
    url_label: z.string().optional(), // what the card says it opens, e.g. "Paper & project site"; default from the url
    image: z.string().optional(), // a path in public/ or a full URL; none = a generated planet
    image_alt: z.string().optional(),
    image_pos: z.string().optional(), // CSS object-position for the card image, e.g. "50% 30%"
    image_ratio: z.string().optional(), // the picture's shape on the project's page, e.g. "4 / 3" (default 16 / 9)
    links: z.array(link).default([]), // more links, shown as small buttons on the card and the page
    video: z.string().optional(), // a YouTube video id, embedded on the project's page
    video_tall: z.boolean().default(false), // true for a vertical video (a YouTube Short)
    wip: z.boolean().default(false), // true = an "Under construction" band on its card (his ask, 2026-12-18)
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
    // Successive versions of a project (Robowars: one robot a year), shown on its page and as years on its card
    versions: z.array(z.object({
      year: z.coerce.string(),
      name: z.string().optional(),
      text: z.string(), // inline Markdown
      image: z.string().optional(),
      image_alt: z.string().optional(),
      links: z.array(link).default([]),
    })).default([]),
    // A callout at the top of the project's page, before the picture (inline Markdown). Kinova: the CEO demo.
    highlight: z.string().optional(),
    // The parts of a project, numbered on its page (Kinova: Gen3 Lite, the PoE board, VIMO). Each has its text,
    // an optional clip or photo beside it (`side`, for a tall clip) and clips under it, side by side (`clips`).
    parts: z.array(z.object({
      title: z.string(),
      note: z.string().optional(), // a small label after the title, e.g. "Confidential"
      text: z.string().optional(), // inline Markdown, one paragraph
      points: z.array(z.string()).default([]), // inline Markdown bullets
      side: clip.optional(),
      clips: z.array(clip).default([]),
      clips_caption: z.string().optional(), // one caption under all the clips
    })).default([]),
    draft: z.boolean().default(false), // true = built only in dev, never published
  }),
});

export const collections = { profile, news, experience, education, awards, publications, passions, funfacts, projects };

// Small helpers shared by the pages.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Oct 2026" (dates are read in UTC so YAML dates never shift a day). */
export function monthYear(d: Date): string {
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "Oct 2026 – now", "May – Aug 2026", "2022 – 2026" */
export function span(start: Date, end?: Date, expected = false): string {
  if (!end) return `${monthYear(start)} – now`;
  const tail = expected ? ' (expected)' : '';
  if (start.getUTCFullYear() === end.getUTCFullYear() && start.getUTCMonth() === end.getUTCMonth()) {
    return `${monthYear(end)}${tail}`;
  }
  if (start.getUTCFullYear() === end.getUTCFullYear()) {
    return `${MONTHS[start.getUTCMonth()]} – ${monthYear(end)}${tail}`;
  }
  return `${monthYear(start)} – ${monthYear(end)}${tail}`;
}

/** A stardate for the mission log: year.day-of-year, e.g. 2026.300 */
export function stardate(d: Date): string {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const day = Math.floor((d.getTime() - start) / 86400000);
  return `${d.getUTCFullYear()}.${String(day).padStart(3, '0')}`;
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function iso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Inline Markdown for short texts: **bold**, *italic*, `code`, [label](url). Escapes everything else. */
export function inline(s: string): string {
  return escapeHtml(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, url: string) => {
      const ext = /^https?:\/\//.test(url);
      return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    });
}

/** Where a project's card goes: its own site or video (`url`, new tab), else its page on this site. */
export function projectHref(p: { id: string; data: { url?: string } }): string {
  return p.data.url ?? `/projects/${p.id}/`;
}

/** What a link opens, read from its address: a short label and an icon name. */
export function linkKind(url: string): { label: string; icon: string } {
  if (/youtube\.com|youtu\.be/.test(url)) return { label: 'Video', icon: 'youtube' };
  if (/arxiv\.org/.test(url)) return { label: 'Paper', icon: 'file' };
  if (/devpost\.com/.test(url)) return { label: 'Devpost', icon: 'globe' };
  if (/linkedin\.com/.test(url)) return { label: 'LinkedIn', icon: 'linkedin' };
  if (/\/\/github\.com/.test(url)) return { label: 'Code', icon: 'code' };
  return { label: 'Website', icon: 'globe' };
}

/** The words at the bottom of a card that say where a click goes: `text` on the big cards, `short` on the small ones. */
export function goLabel(url?: string, label?: string): { text: string; short: string; icon: string } {
  if (!url) return { text: 'See the project', short: 'Project page', icon: 'arrow' };
  const k = linkKind(url);
  const text = label ?? ({ Video: 'Watch the video', Paper: 'Read the paper', Devpost: 'See it on Devpost', LinkedIn: 'See it on LinkedIn', Code: 'See the code' }[k.label] ?? 'Visit the website');
  return { text, short: label ?? k.label, icon: 'external' };
}

/** A stable 32-bit hash of a string (seeds the generated planets). */
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A small seeded random generator (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const CATEGORY_LABEL: Record<string, string> = {
  research: 'Research',
  industry: 'Industry',
  startup: 'Startup',
  competition: 'Competition',
  hackathon: 'Hackathon',
  club: 'Student club',
  course: 'Course & capstone',
  side: 'Side quest',
};

/** Is a URL external (opens in a new tab)? */
export const isExternal = (url: string) => /^https?:\/\//.test(url);

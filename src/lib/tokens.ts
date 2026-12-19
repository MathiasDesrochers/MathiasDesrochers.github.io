// Title lines on the first screen. Key words are marked in profile.yaml:
//   **words**          → white, bold
//   **words**{colour}  → bold, in that colour: cyan, green, pink, gold, orange, mcgill, mila, canada, concordia, purple, kinova
// Used both when the page is built and by the browser script that swaps the lines.

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEY = /\*\*(.+?)\*\*(?:\{([a-z0-9-]+)\})?/g;

/** HTML for one line: one span per word (for the word-by-word swap), key words marked and coloured. */
export function tokensHtml(line: string): string {
  let w = 0;
  let html = '';
  const words = (text: string, cls: string) => {
    for (const piece of text.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) html += ' ';
      else html += `<span class="w${cls}" style="--i:${w++}">${esc(piece)}</span>`;
    }
  };
  let last = 0;
  for (const m of line.matchAll(KEY)) {
    words(line.slice(last, m.index), '');
    words(m[1], ` key${m[2] ? ` c-${m[2]}` : ''}`);
    last = (m.index ?? 0) + m[0].length;
  }
  words(line.slice(last), '');
  return html;
}

/** The line without its markers, for screen readers and search engines. */
export const plainLine = (line: string) => line.replace(KEY, '$1');

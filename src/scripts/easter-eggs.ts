// Hidden things. Konami code: PLUS ULTRA. Type "matrix": digital rain.
// Type "hal": a word from HAL 9000. The console greets fellow engineers.
import { toast } from './ui';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

function plusUltra() {
  const root = document.documentElement;
  const on = root.dataset.mode !== 'plus-ultra';
  if (on) root.dataset.mode = 'plus-ultra';
  else delete root.dataset.mode;
  if (!on) { toast('Back to normal. Go beyond another day.'); return; }
  const burst = document.createElement('div');
  burst.className = 'plus-ultra-burst';
  burst.innerHTML = '<span>Plus Ultra!</span>';
  document.body.append(burst);
  document.body.classList.add('shake');
  setTimeout(() => document.body.classList.remove('shake'), 500);
  setTimeout(() => burst.remove(), 1900);
  toast('PLUS ULTRA mode. Konami again to calm down.');
}

function matrixRain() {
  if (document.querySelector('.matrix-overlay')) return;
  const c = document.createElement('canvas');
  c.className = 'matrix-overlay';
  c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const ctx = c.getContext('2d')!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
  c.style.width = '100%';
  c.style.height = '100%';
  const fs = 16 * dpr;
  const cols = Math.ceil(W / fs);
  const drops = Array.from({ length: cols }, () => Math.random() * -40);
  const glyphs = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789ΣΔΨΩ∴⊕◊MATHIAS';
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-2').trim() || '#2dd4bf';
  let alive = true;
  const t0 = performance.now();
  const stop = () => { alive = false; c.style.opacity = '0'; setTimeout(() => c.remove(), 1000); };
  c.addEventListener('click', stop);
  const frame = (t: number) => {
    if (!alive) return;
    ctx.fillStyle = 'rgba(2, 12, 16, 0.12)';
    ctx.fillRect(0, 0, W, H);
    ctx.font = `${fs}px "JetBrains Mono Variable", monospace`;
    for (let i = 0; i < cols; i++) {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      const y = drops[i] * fs;
      ctx.fillStyle = Math.random() < 0.06 ? '#e6fffb' : accent;
      ctx.fillText(ch, i * fs, y);
      if (y > H && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.55;
    }
    if (t - t0 > 7000) stop();
    else requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  toast('Wake up, Mathias… (click to exit)');
}

export function initEasterEggs() {
  let k = 0;
  let typedBuf = '';
  window.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    k = key === KONAMI[k] ? k + 1 : key === KONAMI[0] ? 1 : 0;
    if (k === KONAMI.length) { k = 0; plusUltra(); }
    if (e.key.length === 1) {
      typedBuf = (typedBuf + e.key.toLowerCase()).slice(-12);
      if (typedBuf.endsWith('matrix')) { typedBuf = ''; matrixRain(); }
      if (typedBuf.endsWith('hal')) { typedBuf = ''; toast("I'm sorry, Dave. I'm afraid I can't do that."); }
    }
  });

  const style = 'color:#2dd4bf;font:600 13px "JetBrains Mono Variable",monospace';
  console.log(
    '%c\n  ███╗   ███╗██████╗\n  ████╗ ████║██╔══██╗\n  ██╔████╔██║██║  ██║\n  ██║╚██╔╝██║██║  ██║\n  ██║ ╚═╝ ██║██████╔╝\n  ╚═╝     ╚═╝╚═════╝\n',
    style,
  );
  console.log('%cHey, fellow engineer. You found the console.\nTry the Konami code, or type "matrix" anywhere on the page.', 'color:#7ea4a8');
}

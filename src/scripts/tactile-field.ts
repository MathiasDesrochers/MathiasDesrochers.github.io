// The hero's "tactile field": a skin of dots that senses the cursor before it
// touches (proximity, like the fingertip sensors I build) and ripples on contact (click).
// When nobody is around, a phantom finger wanders across it.

type RGB = [number, number, number];

function parseColor(c: string, fallback: RGB): RGB {
  const s = c.trim();
  if (s.startsWith('#')) {
    let h = s.slice(1);
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    const n = parseInt(h, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = s.match(/\d+(\.\d+)?/g);
  return m && m.length >= 3 ? [Number(m[0]), Number(m[1]), Number(m[2])] : fallback;
}

export function startTactileField(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  hud: { prox?: HTMLElement | null; contacts?: HTMLElement | null; target?: HTMLElement | null } = {},
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LEVELS = 24;
  let palette: string[] = [];
  let ring = 'rgba(94,234,212,0.35)';
  let W = 0, H = 0, spacing = 26;
  let bx = new Float32Array(0), by = new Float32Array(0), ox = new Float32Array(0), oy = new Float32Array(0);
  let lv = new Float32Array(0);
  const P = { x: -1e4, y: -1e4, inside: false, last: -1e9 };
  const ripples: { x: number; y: number; t: number }[] = [];
  let contacts = 0, visible = true, raf = 0, lastHud = 0;

  function buildPalette() {
    const cs = getComputedStyle(host); // the cover's own colours, not the rest of the site's
    const a = parseColor(cs.getPropertyValue('--field-dot'), [94, 234, 212]);
    const b = parseColor(cs.getPropertyValue('--field-hot'), [167, 243, 208]);
    const light = document.documentElement.dataset.theme === 'light';
    palette = [];
    for (let i = 0; i < LEVELS; i++) {
      const t = i / (LEVELS - 1);
      const c = a.map((v, j) => Math.round(v + (b[j] - v) * t));
      const alpha = (light ? 0.22 : 0.17) + 0.83 * t;
      palette.push(`rgba(${c[0]},${c[1]},${c[2]},${alpha.toFixed(3)})`);
    }
    ring = `rgba(${b[0]},${b[1]},${b[2]},0.35)`;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    spacing = W < 700 ? 22 : 27;
    const rowStep = spacing * 0.866;
    const cols = Math.ceil(W / spacing) + 2;
    const rows = Math.ceil(H / rowStep) + 2;
    const n = cols * rows;
    bx = new Float32Array(n); by = new Float32Array(n);
    ox = new Float32Array(n); oy = new Float32Array(n); lv = new Float32Array(n);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        bx[k] = (i - 0.5) * spacing + (j % 2 ? spacing / 2 : 0);
        by[k] = (j - 0.5) * rowStep;
      }
    }
    if (reduce) draw(performance.now());
  }

  function draw(now: number) {
    ctx!.clearRect(0, 0, W, H);
    const idle = !P.inside || now - P.last > 4000;
    let px = P.x, py = P.y;
    let R = W < 700 ? 120 : 175;
    if (idle) {
      const t = now * 0.001;
      px = W * (0.5 + 0.38 * Math.sin(t * 0.31));
      py = H * (0.52 + 0.3 * Math.sin(t * 0.47 + 1.3));
      R *= 0.8;
      if (reduce) { px = -1e4; py = -1e4; }
    }
    const R2 = R * R;
    for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > 1700) ripples.splice(i, 1);
    const reach = Math.max(W, H) * 0.75;

    for (let k = 0; k < bx.length; k++) {
      const x = bx[k], y = by[k];
      const dx = x - px, dy = y - py;
      const d2 = dx * dx + dy * dy;
      let tx = 0, ty = 0, level = 0;
      if (d2 < R2) {
        const d = Math.sqrt(d2) || 1;
        const f = 1 - d / R;
        const f2 = f * f;
        tx = (dx / d) * f2 * 17;
        ty = (dy / d) * f2 * 17;
        level = f;
      }
      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        const age = (now - rp.t) / 1700;
        const rr = age * reach;
        const ddx = x - rp.x, ddy = y - rp.y;
        const dd = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
        const band = Math.abs(dd - rr);
        if (band < 38) {
          const s = (1 - band / 38) * (1 - age);
          if (s > level) level = s;
          tx += (ddx / dd) * s * 9;
          ty += (ddy / dd) * s * 9;
        }
      }
      ox[k] += (tx - ox[k]) * 0.2;
      oy[k] += (ty - oy[k]) * 0.2;
      lv[k] = level;
    }

    // One path per brightness level: a few fills per frame instead of thousands.
    for (let L = 0; L < LEVELS; L++) {
      const lo = L / LEVELS, hi = (L + 1) / LEVELS;
      ctx!.beginPath();
      let any = false;
      for (let k = 0; k < bx.length; k++) {
        const l = lv[k];
        if (l < lo || (l >= hi && L < LEVELS - 1)) continue;
        const x = bx[k] + ox[k], y = by[k] + oy[k];
        const rad = 1.05 + l * 2.2;
        ctx!.moveTo(x + rad, y);
        ctx!.arc(x, y, rad, 0, 6.2832);
        any = true;
      }
      if (any) {
        ctx!.fillStyle = palette[L];
        ctx!.fill();
      }
    }

    // The sensor's range around a real cursor.
    if (!idle) {
      ctx!.strokeStyle = ring;
      ctx!.lineWidth = 1;
      ctx!.setLineDash([3, 6]);
      ctx!.beginPath();
      ctx!.arc(px, py, R * 0.55, now * 0.0006, now * 0.0006 + 6.2832);
      ctx!.stroke();
      ctx!.setLineDash([]);
    }

    if (hud.prox && now - lastHud > 120) {
      lastHud = now;
      if (!idle && hud.target) {
        const r = hud.target.getBoundingClientRect();
        const h = host.getBoundingClientRect();
        const cx = r.left - h.left + r.width / 2, cy = r.top - h.top + r.height / 2;
        const mm = Math.hypot(px - cx, py - cy) * 0.2646;
        hud.prox.textContent = `${mm.toFixed(0).padStart(3, '0')} mm`;
      } else {
        hud.prox.textContent = 'scanning…';
      }
    }
  }

  function loop(now: number) {
    raf = 0;
    if (!visible) return;
    draw(now);
    raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(loop); };

  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    P.x = e.clientX - r.left;
    P.y = e.clientY - r.top;
    P.inside = true;
    P.last = performance.now();
    if (reduce) draw(P.last);
  });
  host.addEventListener('pointerleave', () => { P.inside = false; });
  host.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
    contacts++;
    if (hud.contacts) hud.contacts.textContent = String(contacts).padStart(3, '0');
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick();
  }).observe(canvas);
  new MutationObserver(() => { buildPalette(); if (reduce) draw(performance.now()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] });
  window.addEventListener('resize', () => { resize(); });

  buildPalette();
  resize();
  if (reduce) draw(performance.now());
  else kick();
}

// Small interactions shared by every page. Each one checks that its element exists.

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function toast(msg: string, ms = 2600) {
  let el = document.querySelector<HTMLElement>('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout(Number(el.dataset.t));
  el.dataset.t = String(window.setTimeout(() => el!.classList.remove('show'), ms));
}

function theme() {
  const btn = document.querySelector<HTMLButtonElement>('.theme-toggle');
  btn?.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    toast(next === 'light' ? 'You took the blue pill. Light mode.' : 'Back in the Matrix. Dark mode.');
  });
}

function nav() {
  const bar = document.querySelector<HTMLElement>('.topnav');
  if (bar && !bar.classList.contains('solid')) {
    // Over the cover the bar keeps the cover's blue-green colours (.on-cover); below it, the site's.
    const hero = document.querySelector<HTMLElement>('.hero');
    const onScroll = () => {
      bar.classList.toggle('scrolled', window.scrollY > 40);
      bar.classList.toggle('on-cover', !!hero && hero.getBoundingClientRect().bottom > bar.offsetHeight);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  const menu = document.querySelector<HTMLButtonElement>('.menu-btn');
  const links = document.querySelector<HTMLElement>('.topnav nav');
  menu?.addEventListener('click', () => {
    const open = links?.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(!!open));
  });
  links?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
}

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (!('IntersectionObserver' in window) || reduce()) {
    els.forEach((e) => e.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

function scrollSpy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.side-nav a[href^="#"]')];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]));
  const sections = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove('active'));
        map.get(e.target.id)?.classList.add('active');
      }
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach((s) => io.observe(s));
}

// The hero's title lines take turns: the whole sentence swaps in word by word (a blur-and-rise)
// and stays a few seconds. One segment per line underneath, filling like a story bar:
// when it's full the next line comes. Click a segment to jump to its line; hover to pause.
function rotator() {
  // All title lines are on screen, greyed. One at a time is lit ("on"): its colours come up
  // and a thin bar fills under it; when the bar is full, the next line lights up, in a loop.
  // Hovering the lines pauses the loop; hovering or tapping one lights it.
  const box = document.querySelector<HTMLElement>('.rotator');
  if (!box) return;
  const rows = [...box.querySelectorAll<HTMLElement>('.rot-line')];
  if (rows.length < 2) return;
  if (reduce()) { box.classList.add('still'); rows.forEach((r) => r.classList.add('on')); return; }
  const HOLD = 3400;
  box.style.setProperty('--hold', `${HOLD}ms`);
  let i = 0;
  const light = (k: number) => {
    rows[i].classList.remove('on');
    i = k;
    void rows[i].offsetWidth; // restart the bar
    rows[i].classList.add('on');
  };
  rows.forEach((r, k) => {
    r.addEventListener('animationend', (e) => {
      if (e.animationName === 'fill' && k === i) light((i + 1) % rows.length);
    });
    r.addEventListener('mouseenter', () => { if (k !== i) light(k); });
    r.addEventListener('click', () => { if (k !== i) light(k); });
  });
  box.addEventListener('mouseenter', () => box.classList.add('paused'));
  box.addEventListener('mouseleave', () => box.classList.remove('paused'));
  // Let the lines arrive first, then start the loop.
  window.setTimeout(() => light(0), 700);
}

function funFacts() {
  const box = document.querySelector<HTMLElement>('[data-facts]');
  if (!box) return;
  const facts: string[] = JSON.parse(box.dataset.facts || '[]');
  const p = box.querySelector<HTMLElement>('p');
  const btn = box.querySelector<HTMLButtonElement>('button');
  if (!p || !btn || facts.length < 2) return;
  let cur = Math.floor(Math.random() * facts.length);
  p.innerHTML = facts[cur];
  btn.addEventListener('click', () => {
    let n = cur;
    while (n === cur) n = Math.floor(Math.random() * facts.length);
    cur = n;
    p.style.opacity = '0';
    setTimeout(() => { p.innerHTML = facts[cur]; p.style.opacity = '1'; }, 180);
  });
}

function countUp() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  const run = (el: HTMLElement) => {
    const end = Number(el.dataset.count);
    const pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
    if (reduce()) { el.textContent = `${pre}${end}${suf}`; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = `${pre}${v}${suf}`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); }
  });
  els.forEach((e) => io.observe(e));
}

function copyEmail() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) => {
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy || '');
        toast('Email copied. Talk soon!');
      } catch {
        toast(b.dataset.copy || '');
      }
    });
  });
}

function filters() {
  const bar = document.querySelector<HTMLElement>('.filters');
  if (!bar) return;
  const cards = [...document.querySelectorAll<HTMLElement>('[data-cat]')];
  bar.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    bar.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.filter;
    cards.forEach((c) => { c.hidden = !(f === 'all' || c.dataset.cat === f); });
  });
}

// Project-page clips (Clip.astro): silent loops that play only while on screen, to spare
// the battery and the data plan. Under reduced motion they wait, with their controls.
function clips() {
  const vids = [...document.querySelectorAll<HTMLVideoElement>('video[data-clip]')];
  if (!vids.length || reduce() || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.35 });
  vids.forEach((v) => io.observe(v));
}

export function initUI() {
  document.documentElement.classList.remove('no-js');
  theme();
  nav();
  reveal();
  scrollSpy();
  rotator();
  funFacts();
  countUp();
  copyEmail();
  filters();
  clips();
}

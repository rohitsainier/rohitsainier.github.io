import { gsap, ScrollTrigger, reduceMotion, finePointer } from './core';

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const fmt = (v: number) => v.toLocaleString('en-US');

wall();
sound();
chart();
steps();
spotlight();
peek();
copy();
windowTilt();

/* ——— hero: the drifting wall of reels ——— */
function wall() {
  const hero = $('[data-hero]');
  const tilt = $('[data-wall]');
  if (!hero || !tilt) return;
  const box = tilt.parentElement!;
  // no point animating 36 covers nobody can see
  ScrollTrigger.create({
    trigger: hero, start: 'top bottom', end: 'bottom top',
    onToggle: (st) => box.classList.toggle('is-paused', !st.isActive),
  });
  if (reduceMotion) return;
  gsap.set(tilt, { rotate: 8 });
  gsap.to(tilt, { yPercent: -5, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  if (!finePointer) return;
  const x = gsap.quickTo(tilt, 'x', { duration: 1.4, ease: 'power3' });
  const rot = gsap.quickTo(tilt, 'rotate', { duration: 1.4, ease: 'power3' });
  hero.addEventListener('pointermove', (e) => {
    const nx = e.clientX / innerWidth - 0.5;
    x(nx * -28);
    rot(8 + nx * 1.4);
  }, { passive: true });
}

/* ——— the breakout reel's sound button ——— */
function sound() {
  const btn = $<HTMLButtonElement>('[data-sound]');
  const video = $<HTMLVideoElement>('[data-reel]');
  if (!btn || !video) return;
  if (reduceMotion) { btn.hidden = true; return; } // the video gets native controls instead (main.ts)
  const label = $('[data-sound-label]', btn)!;
  const set = (on: boolean) => {
    video.muted = !on;
    btn.setAttribute('aria-pressed', String(on));
    label.textContent = on ? 'Sound on' : 'Sound off';
    if (on) video.play().catch(() => {});
  };
  btn.addEventListener('click', () => set(video.muted));
  // never keep talking once it has scrolled out of view
  ScrollTrigger.create({ trigger: video, start: 'top bottom', end: 'bottom top', onLeave: () => set(false), onLeaveBack: () => set(false) });
}

/* ——— every reel: scrub, arrow keys, account filter ——— */
function chart() {
  const root = $('[data-chart]');
  const raw = $('#hm-data')?.textContent;
  if (!root || !raw) return;
  const { reels, best } = JSON.parse(raw) as {
    reels: { v: number; r: number; s: number; w: number; a: string; t: string; u: string; d: string }[];
    best: number;
  };
  const barsEl = $('[data-bars]', root)!;
  const bars = $$<HTMLButtonElement>('.hm-bar', barsEl);
  const out = (key: string) => $(`[data-r="${key}"]`, root)!;
  let current = Math.max(0, best);
  let acct = '';
  const visible = (i: number) => !acct || reels[i].a === acct;

  const select = (i: number, focus = false) => {
    if (i < 0 || i >= bars.length || !visible(i)) return;
    bars[current].classList.remove('is-on');
    bars[current].tabIndex = -1;
    current = i;
    const r = reels[i];
    bars[i].classList.add('is-on');
    bars[i].tabIndex = 0;
    if (focus) bars[i].focus({ preventScroll: true });
    out('when').textContent = r.d;
    out('acct').textContent = r.a;
    out('title').textContent = r.t || 'Untitled reel';
    out('views').textContent = fmt(r.v);
    out('reach').textContent = fmt(r.r);
    out('shares').textContent = fmt(r.s);
    out('watch').textContent = `${r.w}s`;
    (out('link') as HTMLAnchorElement).href = r.u;
  };

  // The bar under the pointer, or the nearest one still showing: thin bars stay easy to hit on a phone.
  const at = (clientX: number) => {
    const rect = barsEl.getBoundingClientRect();
    const i = Math.min(bars.length - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * bars.length)));
    if (visible(i)) return i;
    for (let d = 1; d < bars.length; d++) {
      if (i - d >= 0 && visible(i - d)) return i - d;
      if (i + d < bars.length && visible(i + d)) return i + d;
    }
    return i;
  };
  barsEl.addEventListener('pointermove', (e) => select(at(e.clientX)), { passive: true });
  barsEl.addEventListener('pointerdown', (e) => select(at(e.clientX)), { passive: true });
  barsEl.addEventListener('keydown', (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    let i = current + step;
    while (i >= 0 && i < bars.length && !visible(i)) i += step;
    select(i, true);
  });

  const filters = $$<HTMLButtonElement>('.hm-filter button', root);
  filters.forEach((btn) => btn.addEventListener('click', () => {
    acct = btn.dataset.acct || '';
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f === btn)));
    let top = -1;
    bars.forEach((bar, i) => {
      bar.classList.toggle('is-dim', !visible(i));
      if (visible(i) && (top < 0 || reels[i].v > reels[top].v)) top = i;
    });
    if (top >= 0) select(top);
  }));

  if (reduceMotion) { root.classList.add('is-in'); return; }
  ScrollTrigger.create({ trigger: barsEl, start: 'top 86%', once: true, onEnter: () => root.classList.add('is-in') });
}

/* ——— the breakout timeline lights up as it is read ——— */
function steps() {
  const list = $('[data-steps]');
  if (!list || reduceMotion) return;
  const items = $$('li', list);
  list.setAttribute('data-armed', '');
  const apply = (p: number) => {
    list.style.setProperty('--p', p.toFixed(3));
    items.forEach((li, i) => li.classList.toggle('is-on', p >= i / Math.max(1, items.length - 1) - 0.02));
  };
  apply(0);
  const update = (st: ScrollTrigger) => apply(st.progress);
  ScrollTrigger.create({ trigger: list, start: 'top 78%', end: 'bottom 60%', onUpdate: update, onRefresh: update });
}

/* ——— cards: a soft light that follows the pointer ——— */
function spotlight() {
  if (!finePointer) return;
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as Element).closest?.<HTMLElement>('[data-spot]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ——— shipped: a live preview beside the pointer ——— */
function peek() {
  const box = $('[data-peek]');
  const list = $('[data-index]');
  if (!box || !list || !finePointer || reduceMotion) return;
  const video = $<HTMLVideoElement>('video', box)!;
  gsap.set(box, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(box, 'x', { duration: 0.55, ease: 'power3' });
  const yTo = gsap.quickTo(box, 'y', { duration: 0.55, ease: 'power3' });
  let shown = '';
  const place = (e: PointerEvent, jump: boolean) => {
    const w = box.offsetWidth;
    const h = box.offsetHeight;
    const x = Math.min(innerWidth - w / 2 - 16, e.clientX + w / 2 + 34);
    const y = Math.min(innerHeight - h / 2 - 16, Math.max(h / 2 + 16, e.clientY));
    if (jump) gsap.set(box, { x, y });
    else { xTo(x); yTo(y); }
  };
  const hide = () => { shown = ''; box.classList.remove('is-on'); video.pause(); };
  list.addEventListener('pointermove', (e) => {
    const src = (e.target as Element).closest<HTMLElement>('[data-media]')?.dataset.media || '';
    if (!src) { if (shown) hide(); return; }
    const fresh = !shown;
    if (src !== shown) {
      shown = src;
      video.poster = `${src}.webp`;
      video.src = `${src}.mp4`;
      video.play().catch(() => {});
      box.classList.add('is-on');
    }
    place(e, fresh);
  }, { passive: true });
  list.addEventListener('pointerleave', hide);
  addEventListener('scroll', () => shown && hide(), { passive: true });
}

/* ——— copy the email address ——— */
function copy() {
  $$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = $('[data-copy-label]', btn)!;
    const idle = label.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy || '');
        label.textContent = 'Copied';
      } catch {
        label.textContent = btn.dataset.copy || ''; // no clipboard access: show it so it can be selected
      }
      setTimeout(() => { label.textContent = idle; }, 2200);
    });
  });
}

/* ——— Robot's window tips up into place ——— */
function windowTilt() {
  const win = $('[data-window]');
  if (!win || reduceMotion) return;
  gsap.fromTo(win,
    { rotateX: 14, scale: 0.93, opacity: 0.45, transformPerspective: 1400 },
    { rotateX: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: win, start: 'top 96%', end: 'top 40%', scrub: 0.6 } });
}

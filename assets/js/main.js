/* Progressive enhancement only: the page is complete without this file or GSAP. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* mobile menu */
  const nav = $('.nav');
  const burger = $('.burger');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* sliding underline */
  const menu = $('.menu');
  const line = $('.menu-line');
  const links = $$('a', menu);
  let current = null;
  const moveLine = link => {
    if (!link) { line.style.opacity = 0; return; }
    const m = menu.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    line.style.opacity = 1;
    line.style.transform = `translateX(${r.left - m.left + 14}px) scaleX(${(r.width - 28) / 100})`;
  };
  links.forEach(a => {
    a.addEventListener('pointerenter', () => moveLine(a));
    a.addEventListener('focus', () => moveLine(a));
  });
  menu.addEventListener('pointerleave', () => moveLine(current));
  menu.addEventListener('focusout', () => moveLine(current));

  /* aurora: one gradient layer per section, cross-faded by scroll position */
  const aurora = $('.aurora');
  const sections = $$('[data-mix]');
  aurora.textContent = '';
  const layers = sections.map(section => {
    const layer = document.createElement('div');
    layer.className = 'mix';
    section.dataset.mix.split(',').forEach((colour, i) => {
      layer.style.setProperty(`--c${i + 1}`, colour.trim());
      layer.appendChild(document.createElement('i'));
    });
    aurora.appendChild(layer);
    return layer;
  });

  const bar = $('.progress');
  let centres = [];
  let queued = false;
  const measure = () => {
    centres = sections.map(s => s.getBoundingClientRect().top + scrollY + s.offsetHeight / 2);
  };
  const paint = () => {
    queued = false;
    const max = root.scrollHeight - innerHeight;
    const done = max > 0 ? Math.min(1, scrollY / max) : 0;
    bar.style.transform = `scaleX(${done})`;

    const y = scrollY + innerHeight / 2;
    let i = 0;
    while (i < centres.length - 1 && y > centres[i + 1]) i++;
    const next = Math.min(i + 1, centres.length - 1);
    const span = centres[next] - centres[i];
    const t = span ? Math.max(0, Math.min(1, (y - centres[i]) / span)) : 0;
    layers.forEach((layer, n) => {
      const o = n === i ? (next === i ? 1 : 1 - t) : n === next ? t : 0;
      layer.style.opacity = o;
      layer.style.visibility = o > 0.001 ? 'visible' : 'hidden';
    });

    let active = null;
    links.forEach(a => {
      const target = $(a.getAttribute('href'));
      if (target && target.getBoundingClientRect().top < innerHeight * 0.45) active = a;
    });
    if (active !== current) {
      current = active;
      links.forEach(a => a === active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
      moveLine(active);
    }
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  const refresh = () => { measure(); schedule(); moveLine(current); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', refresh);
  addEventListener('load', refresh);
  document.fonts?.ready.then(refresh);
  new ResizeObserver(refresh).observe(document.body);
  measure();
  paint();

  /* GSAP: entrances and parallax */
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-hero]', { y: 34, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power3.out', clearProps: 'all' });

    /* only hide what is still below the screen, so nothing visible ever blinks out */
    const pending = $$('[data-reveal]').filter(el => el.getBoundingClientRect().top > innerHeight * 0.9);
    gsap.set(pending, { y: 44, opacity: 0 });
    const show = (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' });
    ScrollTrigger.batch(pending, { start: 'top 90%', once: true, onEnter: show });
    const onFocus = e => { const el = e.target.closest('[data-reveal]'); if (el) show(el); };
    document.addEventListener('focusin', onFocus);

    $$('[data-parallax]').forEach(el => {
      const d = Number(el.dataset.parallax);
      gsap.fromTo(el, { y: -d }, {
        y: d, ease: 'none',
        scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
    });

    return () => document.removeEventListener('focusin', onFocus);
  });
})();

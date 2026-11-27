(() => {
  const root = document.documentElement;
  const stage = document.getElementById('stage');
  const now = document.getElementById('now');
  const pick = document.getElementById('screen-pick');
  const NAV = __NAV__;
  const RING = 791.7;
  let lang = 'en';
  let current = '';
  let raf = 0;

  const isScreen = (id) => !!id && !!document.querySelector('.thumb[data-id="' + id + '"]');
  const source = (id) => document.querySelector('.thumb[data-l="' + lang + '"][data-id="' + id + '"] .scr');
  const titleOf = (id) => {
    for (const group of NAV[lang]) for (const s of group[1]) if (s[0] === id) return s[1];
    return '';
  };

  // Put one screen in the phone. A screen with no version in the current language falls back to the Safety home.
  function show(id) {
    let src = source(id);
    if (!src) { id = 'safety'; src = source(id); }
    cancelAnimationFrame(raf);
    raf = 0;
    delete stage.dataset.sos;
    const node = src.firstElementChild.cloneNode(true);
    node.querySelectorAll('[id]').forEach((el) => { el.id = 's-' + el.id; });
    stage.replaceChildren(node);
    current = id;
    document.querySelectorAll('.list a').forEach((a) => {
      if (a.dataset.id === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    pick.value = id;
    now.textContent = titleOf(id);
  }
  function go(id) {
    show(id);
    try { if (location.hash.slice(1) !== current) location.hash = current; } catch (e) { /* the phone still shows the screen */ }
  }

  function fillPick() {
    pick.replaceChildren(...NAV[lang].map((group) => {
      const og = document.createElement('optgroup');
      og.label = group[0];
      group[1].forEach((s) => {
        const o = document.createElement('option');
        o.value = s[0];
        o.textContent = s[1];
        og.append(o);
      });
      return og;
    }));
  }
  function setLang(l) {
    lang = l;
    root.dataset.lang = l;
    document.getElementById('lang-en').setAttribute('aria-pressed', String(l === 'en'));
    document.getElementById('lang-ar').setAttribute('aria-pressed', String(l === 'ar'));
    fillPick();
    go(current || 'safety');
  }
  document.getElementById('lang-en').addEventListener('click', () => setLang('en'));
  document.getElementById('lang-ar').addEventListener('click', () => setLang('ar'));

  // Colour version: three buttons in the bar. The choice is remembered in this browser when it allows it.
  const PALS = __PALS__;
  function setPal(pal, remember) {
    root.dataset.pal = pal;
    PALS.forEach((x) => document.getElementById('pal-' + x).setAttribute('aria-pressed', String(x === pal)));
    if (remember) { try { localStorage.setItem('sanad-palette', pal); } catch (e) { /* not remembered; the switch still works */ } }
  }
  PALS.forEach((x) => document.getElementById('pal-' + x).addEventListener('click', () => { setPal(x, true); fit(); }));

  // Theme: follows the viewer's until one of the two buttons is pressed.
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  const theme = () => root.dataset.app || root.dataset.theme || (dark.matches ? 'dark' : 'light');
  function paintTheme() {
    const t = theme();
    document.getElementById('theme-light').setAttribute('aria-pressed', String(t === 'light'));
    document.getElementById('theme-dark').setAttribute('aria-pressed', String(t === 'dark'));
  }
  document.getElementById('theme-light').addEventListener('click', () => { root.dataset.app = 'light'; paintTheme(); });
  document.getElementById('theme-dark').addEventListener('click', () => { root.dataset.app = 'dark'; paintTheme(); });
  dark.addEventListener('change', paintTheme);
  new MutationObserver(paintTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  // SOS: hold for two seconds to fill the ring; letting go early cancels.
  function sos(p, fired) {
    const ring = stage.querySelector('[data-ring]');
    if (!ring) return;
    ring.style.strokeDashoffset = (RING * (1 - (fired ? 1 : p))).toFixed(1) + 'px';
    const left = stage.querySelector('[data-left]');
    if (left) left.textContent = (2 * (1 - p)).toFixed(1);
    const vis = { idle: !fired && p === 0, holding: !fired && p > 0, fired: fired, notFired: !fired };
    stage.querySelectorAll('[data-show]').forEach((el) => { if (el.dataset.show in vis) el.hidden = !vis[el.dataset.show]; });
    if (fired) stage.dataset.sos = 'fired'; else delete stage.dataset.sos;
  }
  function hold() {
    if (stage.dataset.sos === 'fired' || raf) return;
    const t0 = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / 2000);
      if (p >= 1) { raf = 0; sos(1, true); return; }
      sos(p, false);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  function release() {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
    if (stage.dataset.sos !== 'fired') sos(0, false);
  }
  const holdButton = (e) => e.target.closest && e.target.closest('[data-act="sos-hold"]');
  stage.addEventListener('pointerdown', (e) => { if (holdButton(e)) hold(); });
  stage.addEventListener('pointerout', (e) => { const b = holdButton(e); if (b && !b.contains(e.relatedTarget)) release(); });
  stage.addEventListener('contextmenu', (e) => { if (holdButton(e)) e.preventDefault(); });
  stage.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && holdButton(e)) { e.preventDefault(); hold(); } });
  stage.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') release(); });
  ['pointerup', 'pointercancel'].forEach((ev) => window.addEventListener(ev, release));

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      const id = a.getAttribute('href').slice(1);
      if (!id) { e.preventDefault(); return; }
      if (isScreen(id)) {
        e.preventDefault();
        go(id);
        if (a.classList.contains('open')) {
          const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          document.getElementById('prototype').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        }
        return;
      }
    }
    const act = e.target.closest('#stage [data-act]');
    if (act && act.dataset.act === 'drive-toggle') stage.querySelectorAll('[data-show="on"],[data-show="off"]').forEach((el) => { el.hidden = !el.hidden; });
    if (act && act.dataset.act === 'sos-reset') sos(0, false);
    const sw = e.target.closest('#stage button[role="switch"]');
    if (sw) {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      sw.style.background = on ? 'var(--brand)' : 'var(--surf2)';
      sw.style.borderColor = on ? 'var(--brand)' : 'var(--fieldLine)';
      const knob = sw.firstElementChild;
      knob.style.insetInlineStart = on ? '22px' : '2px';
      knob.style.background = on ? '#FFFFFF' : 'var(--ink3)';
    }
  });
  pick.addEventListener('change', () => go(pick.value));
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (id !== current && isScreen(id)) show(id);
  });

  // The phone is drawn at 390 by 844 and scaled to the room there is.
  function fit() {
    const narrow = window.innerWidth <= 860;
    const byWidth = document.querySelector('.stage').clientWidth / 414;
    const byHeight = (window.innerHeight - document.querySelector('.bar').offsetHeight - 72) / 868;
    root.style.setProperty('--s', Math.min(1, byWidth, narrow ? 1 : Math.max(0.72, byHeight)).toFixed(3));
  }
  window.addEventListener('resize', fit);

  let saved = null;
  try { saved = localStorage.getItem('sanad-palette'); } catch (e) { /* start on the first version */ }
  setPal(PALS.includes(saved) ? saved : PALS[0], false);
  fit();
  paintTheme();
  const first = location.hash.slice(1);
  show(isScreen(first) ? first : 'safety');
})();

/* ============================================================================
   TOOLBAR  (design-system "Hero to Nav" — the default top-of-page experience)
   - <Header>   bare header: name + menu button on canvas, progressive blur once scrolled
   - <Dock>     glass circle (idle "stretch" animation) that grows into the Work / Play pill
   - <MenuSheet> overlay panel from the right: projects, About, Let's chat, Resume, LinkedIn, theme
   - <Hero>     full-height intro with the "Scroll for selected work" cue
   Motion tokens (--ease, --dur-1/2/3), glass, shadows and radii come from src/styles.css.
   ============================================================================ */
import React, { useEffect, useRef, useState } from 'react';
import { home, oneKey } from './content.js';
import { links } from './config.js';
import { Link, pathOf } from './lib.jsx';
import expediaMark from './assets/expedia-mark.png';

/* Lucide icons (ISC), 24px grid, stroke 1.5, inlined so the template has no icon dependency */
const PATHS = {
  'arrow-up': <><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></>,
  'arrow-down': <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>,
  'arrow-up-right': <><path d="M7 7h10v10" /><path d="M7 17 17 7" /></>,
  'arrow-right': <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></>,
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  'message-circle': <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  'file-text': <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>,
  'gallery-vertical-end': <><path d="M7 2h10" /><path d="M5 6h14" /><rect width="18" height="12" x="3" y="10" rx="2" /></>,
  shapes: <><path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" /><rect x="3" y="14" width="7" height="7" rx="1" /><circle cx="17.5" cy="17.5" r="3.5" /></>,
};
export const Icon = ({ name, ...rest }) => (
  <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{PATHS[name]}</svg>
);

export const CUES = ['arrow', 'track', 'dots', 'cord', 'peek', 'tease'];
const CUE = (() => { try { const q = new URLSearchParams(window.location.search).get('cue'); return CUES.includes(q) ? q : 'arrow'; } catch { return 'arrow'; } })();
const CueGlyph = () => {
  if (CUE === 'track') return <span className="cue-glyph cue-glyph--track"><i /></span>;
  if (CUE === 'dots') return <span className="cue-glyph cue-glyph--dots"><i /><i /><i /></span>;
  if (CUE === 'cord') return <span className="cue-glyph cue-glyph--bead" />;
  if (CUE === 'tease') return <span className="cue-glyph cue-glyph--breath" />;
  if (CUE === 'peek') return <span className="cue-glyph cue-glyph--dots"><i /><i /><i /></span>;
  return <Icon name="arrow-up" />;
};
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToEl = (el, offset = 72) => {
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? 'auto' : 'smooth' });
};

/* ---------- Header: bare name + menu button; progressive blur appears once scrolled ---------- */
export function Header({ isHome, navigate, menuOpen, onMenu, currentLabel, page }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const goHome = (e) => { e.preventDefault(); if (isHome) window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); else navigate('/'); };
  return (
    <>
      <header className={'tb-bar' + (solid ? ' is-solid' : '')}>
        <a href="/" className="tb-name" onClick={goHome} aria-label="Jeff Brucia, home">{home.name}</a>
        {!isHome && page && (
          <button type="button" className="tb-crumb" onClick={onMenu} aria-expanded={menuOpen} aria-controls="tbSheet">
            <span>One Key · {currentLabel}</span>
            <Icon name="chevron-down" />
          </button>
        )}
      </header>
      <button type="button" className="tb-icon tb-menu-btn" onClick={onMenu} aria-expanded={menuOpen} aria-controls="tbSheet" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
        <svg className="tb-sb" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><rect className="tb-sb__panel" x="13" y="7" width="5" height="10" rx="1.5" /></svg>
      </button>
    </>
  );
}

/* ---------- Menu: overlay sheet from the right over a blurred scrim ---------- */
export function MenuSheet({ open, onClose, navigate, dark, setDark, currentLabel, page }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  useEffect(() => { if (ref.current) ref.current.inert = !open; }, [open]);
  const go = (to) => (e) => { e.preventDefault(); onClose(); navigate(to); };
  const tab = open ? 0 : -1;
  return (
    <>
      <div className={'tb-scrim' + (open ? ' is-open' : '')} onClick={onClose} aria-hidden="true" />
      <aside id="tbSheet" ref={ref} className={'tb-sheet' + (open ? ' is-open' : '')} aria-label="Menu">
        <div className="tb-sheet__top"><span>Menu</span></div>
        <span className="tb-sheet__label">One Key</span>
        {oneKey.map((p, i) => (
          <a key={p.slug} href={pathOf(p)} onClick={go(pathOf(p))} className="tb-mi" tabIndex={tab} aria-current={p === page ? 'page' : undefined}>
            <span className="tb-mi__n">{i === 0 ? '—' : i}</span>{p.label}
          </a>
        ))}
        <div className="tb-rule" />
        <a href="/about" onClick={go('/about')} className="tb-mi" tabIndex={tab} aria-current={currentLabel === 'About' ? 'page' : undefined}><Icon name="user" />About</a>
        <a href={links.email} className="tb-mi" tabIndex={tab}><Icon name="message-circle" />Let’s chat</a>
        <div className="tb-rule" />
        <a href={links.resume} className="tb-mi" tabIndex={tab} target="_blank" rel="noreferrer"><Icon name="file-text" />Resume<span className="tb-mi__ext"><Icon name="arrow-up-right" /></span></a>
        <a href={links.linkedin} className="tb-mi" tabIndex={tab} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn<span className="tb-mi__ext"><Icon name="arrow-up-right" /></span></a>
        <div className="tb-theme" role="group" aria-label="Theme">
          <button type="button" className="tb-tbtn" aria-pressed={!dark} onClick={() => setDark(false)} tabIndex={tab}><Icon name="sun" />Light</button>
          <button type="button" className="tb-tbtn" aria-pressed={dark} onClick={() => setDark(true)} tabIndex={tab}><Icon name="moon" />Dark</button>
        </div>
      </aside>
    </>
  );
}

/* ---------- Dock: arrow button → Work / Play pill, driven by scroll ---------- */
const DOCK_RANGE = 220;   // px of scroll over which the dock grows
const DOCK_W0 = 48;
/* progressive blur behind the dock: 100% at the bottom edge easing to 0% upward (blur radius, center of each layer's band) */
const BLUR_LAYERS = [['20px', '0%'], ['12px', '16%'], ['7px', '32%'], ['3.5px', '48%'], ['1.5px', '64%'], ['.6px', '80%']];

export function Dock({ tab = 'work', onTab, intro = false }) {
  const dock = useRef(null), cue = useRef(null), pill = useRef(null), wrap = useRef(null);
  const tabRef = useRef(tab);
  const tween = useRef(null);       // eases the pill open/closed when a tab switch changes it (not scroll-driven)
  const shown = useRef(0);          // the grow value currently displayed
  const labels = true;              // Work / Play labels show at every breakpoint; the pill grows to fit
  const update = useRef(() => {});
  useEffect(() => {
    update.current = () => {
      const d = dock.current; if (!d) return;
      const y = window.scrollY;
      const t = tabRef.current === 'play' ? 1 : Math.min(1, y / DOCK_RANGE);
      let e = t * t * (3 - 2 * t);
      const tw = tween.current;
      if (tw) {
        const k = Math.min(1, (performance.now() - tw.t0) / 400), ke = 1 - Math.pow(1 - k, 3);
        e = tw.from + (e - tw.from) * ke;
        if (k < 1) requestAnimationFrame(() => update.current()); else tween.current = null;
      }
      shown.current = e;
      const w1 = (pill.current ? pill.current.offsetWidth : 90) + 2;   // grow to fit the tabs
      d.style.setProperty('--p', e.toFixed(3));
      if (wrap.current) wrap.current.style.setProperty('--p', e.toFixed(3));
      d.style.width = DOCK_W0 + (w1 - DOCK_W0) * e + 'px';
      d.classList.toggle('is-idle', e < 0.002);
      if (cue.current) { cue.current.inert = e > 0.5; }
      if (pill.current) { pill.current.inert = e <= 0.9; }
    };
  });
  useEffect(() => {
    const run = () => update.current();
    run();
    window.addEventListener('scroll', run, { passive: true });
    window.addEventListener('resize', run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    return () => { window.removeEventListener('scroll', run); window.removeEventListener('resize', run); };
  }, []);
  // a tab switch re-targets the pill: ease from where it is now
  useEffect(() => {
    if (tabRef.current === tab) return;
    tabRef.current = tab;
    tween.current = { from: shown.current, t0: performance.now() };
    update.current();
  }, [tab]);
  const pick = (id) => () => onTab && onTab(id);
  return (
    <div className={'tb-dock-wrap' + (intro ? ' tb-dock-wrap--intro' : '')} data-cue={CUE} ref={wrap}>
      <div className="tb-dock-blur" aria-hidden="true">
        {BLUR_LAYERS.map(([b, c]) => <i key={c} style={{ '--b': b, '--c': c }} />)}
      </div>
      <div className={'tb-dock is-idle' + (labels ? ' has-labels' : '')} ref={dock}>
        <span className="tb-dock__bg" />
        <div className="tb-dock__in">
          <button type="button" className="tb-cue-btn" ref={cue} onClick={() => scrollToEl(document.getElementById('work'))} aria-label="Scroll to selected work"><CueGlyph /></button>
          <nav className="tb-tabs" ref={pill} aria-label="Primary" role="tablist">
            <button type="button" role="tab" aria-selected={tab === 'work'} className={'tb-it' + (tab === 'work' ? ' is-on' : '')} onClick={pick('work')} aria-label="Work" title="Work"><Icon name="gallery-vertical-end" />{labels && <span>Work</span>}</button>
            <button type="button" role="tab" aria-selected={tab === 'play'} className={'tb-it' + (tab === 'play' ? ' is-on' : '')} onClick={pick('play')} aria-label="Play" title="Play"><Icon name="shapes" />{labels && <span>Play</span>}</button>
          </nav>
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero: full-height intro ---------- */
export function Hero({ copy = 'curious', intro = false }) {
  const c = home.heroCopy[copy] || home.heroCopy.curious;
  return (
    <section className={'tb-hero' + (intro ? ' tb-hero--intro' : '')} aria-label="Introduction">
      <h1 className="tb-hero__h">{c.heading}</h1>
      <p className="tb-hero__p">{c.sub}</p>
      <div className="tb-cue" data-cue={CUE}>
        {CUE === 'tease'
          ? <span className="tb-cue__label tb-cue__rot"><span>Scroll for selected work</span><span>3 case studies ahead</span></span>
          : <span className="tb-cue__label">{CUE === 'dots' ? 'Scroll to find out' : 'Scroll for selected work'}</span>}
        <span className="tb-cue__gap" />
        {CUE === 'peek' && <div className="tb-peek" aria-hidden="true"><b>01</b> One Key Rewards</div>}
      </div>
    </section>
  );
}

/* ---------- Role row: Expedia mark + title, sits between the intro and the One Key project ---------- */
export function Role() {
  return (
    <div className="tb-role"><img src={expediaMark} alt="" /><span>Expedia</span><i aria-hidden="true" /><span>{home.role}</span></div>
  );
}

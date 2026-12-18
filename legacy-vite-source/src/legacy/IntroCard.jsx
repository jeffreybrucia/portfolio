/* ============================================================================
   LEGACY INTRO  ("intro-card" variant)
   The original top-of-page intro: a full-height floating card that collapses
   into a pill nav as you scroll, plus the sticky Expedia bar with progressive blur.
   Kept intact so you can switch back. Set NAV_VARIANT = 'intro-card' in src/config.js,
   or press "L" in the browser to flip between variants.
   Styles: src/legacy/legacy-intro.css
   ============================================================================ */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { home, oneKey } from '../content.js';
import expediaMark from '../assets/expedia-mark.png';
import { Link, useBp, pathOf } from '../lib.jsx';
import './legacy-intro.css';

/* ---------- breakpoint tokens for the collapse geometry (mirror styles.css) ---------- */
const TOKENS = {
  lg: { introTop: 96, introSide: 120, introBottom: 96, hi: 24, chatH: 48, chatPadX: 24, peekH: 120, stickGap: 0 },
  md: { introTop: 48, introSide: 72, introBottom: 96, hi: 22, chatH: 48, chatPadX: 24, peekH: 120, stickGap: 0 },
  sm: { introTop: 32, introSide: 32, introBottom: 56, hi: 18, chatH: 40, chatPadX: 18, peekH: 96, stickGap: 0 },
};
export function useVh() {
  const [h, setH] = useState(window.innerHeight);
  useEffect(() => {
    const on = () => setH(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return h;
}
const Sun = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>);
const Moon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>);
const MenuIcon = ({ open }) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>);
const ChatIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" /></svg>);

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const Chevron = ({ open }) => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform .3s cubic-bezier(.2,.8,.2,1)', transform: open ? 'rotate(180deg)' : 'none' }} aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>);

export function FloatingCard({ isHome, dark, toggleTheme, navigate, onMenu, menuOpen, currentLabel, page }) {
  const bp = useBp();
  const vh = useVh();
  const t = TOKENS[bp];
  const cardM = bp === 'sm' ? 8 : 16;
  const navCardH = 60;
  const navPad = 8;
  const introH = vh - t.peekH;
  const cardFull = introH - 2 * cardM;
  const range = Math.max(1, cardFull - navCardH);
  // c is tied 1:1 to scroll. Because range = cardFull - navCardH, the card's bottom edge
  // moves at exactly scroll speed, so it travels with the page content (no lag, no slide-behind).
  // Only the fades and the corner radius get easing.
  const raf = useRef(0);
  const [c, setC] = useState(isHome ? 0 : 1);
  useEffect(() => {
    if (!isHome) { setC(1); return; }
    const on = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => setC(clamp01(window.scrollY / range)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf.current); };
  }, [isHome, range]);

  const smooth = (x) => x * x * (3 - 2 * x);
  const win = (a, b, x) => smooth(clamp01((x - a) / (b - a)));
  const e = clamp01(c); // linear: card edge must track the scrolling content
  const lerp = (a, b) => a + (b - a) * e;
  const cardLeft = lerp(cardM, t.introSide - 16);
  const cardRight = lerp(cardM, t.introSide - 8);
  const cardH = lerp(cardFull, navCardH);
  const radius = 24 + 56 * clamp01((navCardH + 48 - cardH) / 48);
  const rowTop = lerp(t.introTop - cardM - (navCardH - t.chatH) / 2, 0);
  const chatNowH = lerp(t.chatH, 44);
  const hiOp = 1 - win(0, 0.4, c);
  const nameOp = win(0.4, 0.8, c);
  const stmtOp = 1 - win(0, 0.5, c);
  // "Let's chat" on small screens only appears near the end of the collapse
  const sm = bp === 'sm';
  // project pages: the pill expands (height animates) to reveal the One Key project cards
  const sheetRef = useRef(null);
  const cardRef = useRef(null);
  const [sheetH, setSheetH] = useState(0);
  useLayoutEffect(() => {
    if (!sheetRef.current) return;
    const m = () => setSheetH(sheetRef.current.offsetHeight);
    m();
    window.addEventListener('resize', m);
    return () => window.removeEventListener('resize', m);
  }, [isHome, bp, page, dark]);
  useEffect(() => {
    if (!menuOpen) return;
    const down = (e) => { if (cardRef.current && !cardRef.current.contains(e.target)) onMenu(); };
    const key = (e) => { if (e.key === 'Escape') onMenu(); };
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
  }, [menuOpen, onMenu]);
  const topChat = sm ? win(0.7, 1, c) : 1;
  const stmtWidth = sm ? window.innerWidth - 2 * t.introSide : window.innerWidth * 0.6;

  const smHome = sm && isHome; // mobile home: collapsed pill = menu icon · name · chat icon
  const menuOp = isHome ? win(0.75, 1, c) : 1;
  const themeOp = isHome ? 1 - win(0.35, 0.65, c) : 1;
  const navOpen = menuOpen && (!isHome || c > 0.9);
  const [anim, setAnim] = useState(false);
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    setAnim(true);
    const id = setTimeout(() => setAnim(false), 520);
    return () => clearTimeout(id);
  }, [menuOpen]);
  useEffect(() => { if (isHome && c < 0.9 && menuOpen) onMenu(); }, [isHome, c, menuOpen, onMenu]);
  const style = {
    top: cardM, left: cardLeft, right: cardRight,
    height: (isHome ? cardH : navCardH) + (navOpen ? sheetH : 0),
    borderRadius: navOpen ? 32 : isHome ? radius : 80, '--hi': t.hi + 'px',
  };
  const iconBtn = { width: 44, height: 44, borderRadius: '50%', border: 0, display: 'grid', placeItems: 'center', padding: 0 };
  return (
    <header className={'card' + (!isHome || anim ? ' card--nav' : '')} style={style} ref={cardRef}>
      <div className={'card__row' + (isHome ? '' : ' card__row--nav')} style={{ top: rowTop, height: navCardH, paddingLeft: isHome ? (t.introSide - cardLeft) * (1 - e) + navPad * e : t.introSide - cardLeft + 4 * e, paddingRight: t.introSide - cardRight }}>
        {smHome ? (
          <>
            <div style={{ position: 'relative', width: 44, height: 44, flex: '0 0 auto' }}>
              <span className="card__hi" style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', opacity: hiOp, pointerEvents: 'none' }}>{home.hi}</span>
              <button onClick={onMenu} aria-expanded={menuOpen} aria-controls="oneKeySheet" aria-label="Menu" tabIndex={menuOp > 0.5 ? 0 : -1}
                style={{ ...iconBtn, background: 'var(--canvas)', position: 'absolute', inset: 0, opacity: menuOp, pointerEvents: menuOp > 0.5 ? 'auto' : 'none' }}>
                <MenuIcon open={menuOpen} />
              </button>
            </div>
            <button className="card__nm card__nm--center" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Jeff Brucia, back to top" style={{ opacity: nameOp, background: 'none', border: 0, padding: 0 }}>{home.name}</button>
            <div style={{ position: 'relative', width: 44, height: 44, flex: '0 0 auto' }}>
              <button className="btn-theme" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                style={{ ...iconBtn, position: 'absolute', inset: 0, opacity: themeOp, pointerEvents: themeOp > 0.5 ? 'auto' : 'none' }}>
                {dark ? <Moon /> : <Sun />}
              </button>
              <a href="mailto:hello@jeffbrucia.com" className="btn-chat" aria-label="Message me" tabIndex={menuOp > 0.5 ? 0 : -1}
                style={{ ...iconBtn, position: 'absolute', inset: 0, opacity: menuOp, pointerEvents: menuOp > 0.5 ? 'auto' : 'none' }}>
                <ChatIcon />
              </a>
            </div>
          </>
        ) : isHome ? (
          <>
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <span className="card__hi" style={{ opacity: hiOp, pointerEvents: 'none' }}>{home.hi}</span>
            </div>
            <button className="card__nm card__nm--center" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Jeff Brucia, back to top" style={{ flex: '0 0 auto', opacity: nameOp, background: 'none', border: 0, padding: 0 }}>{home.name}</button>
            <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', position: 'relative' }}>
              <div className="card__right" style={{ opacity: themeOp, pointerEvents: themeOp > 0.5 ? 'auto' : 'none' }}>
                <button className="btn-theme" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} tabIndex={themeOp > 0.5 ? 0 : -1} style={{ width: chatNowH, height: chatNowH }}>
                  {dark ? <Moon /> : <Sun />}
                </button>
                <a href="mailto:hello@jeffbrucia.com" className="btn-chat" tabIndex={themeOp > 0.5 ? 0 : -1} style={{ height: chatNowH, padding: `0 ${t.chatPadX}px`, marginLeft: 8 }}>Let's chat</a>
              </div>
              <button onClick={onMenu} aria-expanded={menuOpen} aria-controls="oneKeySheet" aria-label="Menu" tabIndex={menuOp > 0.5 ? 0 : -1}
                style={{ ...iconBtn, background: 'var(--canvas)', position: 'absolute', right: 0, top: '50%', marginTop: -22, opacity: menuOp, pointerEvents: menuOp > 0.5 ? 'auto' : 'none' }}>
                <MenuIcon open={menuOpen} />
              </button>
            </div>
          </>
        ) : (<>
        <button className="card__name" onClick={() => (isHome ? window.scrollTo({ top: 0, behavior: 'smooth' }) : navigate('/'))} aria-label="Jeff Brucia, home">
          <span className="card__hi" style={{ opacity: isHome ? hiOp : 0 }}>{home.hi}</span>
          <span className="card__nm" style={{ opacity: isHome ? nameOp : 1 }}>{home.name}</span>
        </button>
        {!isHome && currentLabel && (
          <button onClick={onMenu} aria-expanded={menuOpen} aria-controls="oneKeySheet" className="nav-trigger">
            <span className="nav-trigger__label">{sm || !page ? currentLabel : 'One Key · ' + currentLabel}</span>
            <Chevron open={menuOpen} />
          </button>
        )}
        <div className="card__right">
          <button className="btn-theme" onClick={toggleTheme} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} style={{ width: chatNowH, height: chatNowH }}>
            {dark ? <Moon /> : <Sun />}
          </button>
          {!(sm && !isHome) && <a href="mailto:hello@jeffbrucia.com" className="btn-chat" style={{
            height: chatNowH, padding: topChat ? `0 ${t.chatPadX}px` : 0, marginLeft: topChat ? 8 : 0,
            maxWidth: topChat ? 200 : 0, opacity: topChat }}>Let's chat</a>}
        </div>
        </>)}
      </div>
      {true && (
        <div id="oneKeySheet" ref={sheetRef} className="sheet" style={{ top: navCardH, opacity: navOpen ? 1 : 0, visibility: navOpen ? 'visible' : 'hidden' }}>
          {oneKey.map((p, i) => (
            <Link key={p.slug} to={pathOf(p)} navigate={navigate} className={'sheet__card' + (p === page ? ' is-current' : '')} aria-current={p === page ? 'page' : undefined} tabIndex={navOpen ? 0 : -1}>
              <div className="sheet__img" style={{ background: p.bg || 'linear-gradient(160deg,#B9B8B2,#8E8D86 55%,#5B5A55)' }}>{p === page ? <span className="sheet__here">You're here</span> : null}</div>
              <small>{i === 0 ? 'Overview' : 'Part ' + i}</small>
              <b>{p.label}</b>
            </Link>
          ))}
          <div className="sheet__foot">
            <Link to="/about" navigate={navigate} className="sheet__pill" tabIndex={navOpen ? 0 : -1} aria-current={currentLabel === 'About' ? 'page' : undefined}>About</Link>
            {isHome && (
              <>
                <button className="sheet__pill" onClick={toggleTheme} tabIndex={navOpen ? 0 : -1} aria-pressed={dark}>
                  {dark ? <Moon /> : <Sun />}<span>{dark ? 'Light mode' : 'Dark mode'}</span>
                </button>
                <a href="mailto:hello@jeffbrucia.com" className="btn-chat sheet__chat" tabIndex={navOpen ? 0 : -1}>Let's chat</a>
              </>
            )}
          </div>
        </div>
      )}
      {isHome && (
        <div className="card__statement" style={{ left: t.introSide - cardLeft, bottom: t.introBottom - cardM, width: stmtWidth, opacity: stmtOp, pointerEvents: stmtOp < 0.05 ? 'none' : 'auto' }}>
          <h1 className="serif">{home.heroCopy.simplify.heading}</h1>
          <p>{home.heroCopy.simplify.sub}</p>
          {sm && <a href="mailto:hello@jeffbrucia.com" className="btn-chat" style={{ height: 48, padding: '0 24px', alignSelf: 'flex-start' }}>Let's chat</a>}
        </div>
      )}
    </header>
  );
}

function ProgressiveBlur({ top, fade }) {
  // stacked backdrop-filter layers w/ gradient masks = progressive blur
  // strongest at the top of the page, easing out toward the bottom edge:
  // biggest radius fades out first, smallest radius lasts longest
  const layers = [
    { r: 16, hold: 30, end: 58 },
    { r: 8, hold: 22, end: 74 },
    { r: 4, hold: 14, end: 88 },
    { r: 2, hold: 6, end: 100 },
  ];
  return (
    <div className="peek__blur" aria-hidden="true" style={{ top: -top, bottom: -fade }}>
      {layers.map(({ r, hold, end }) => {
        const mask = `linear-gradient(to bottom, #000 0%, #000 ${hold}%, transparent ${end}%)`;
        return <div key={r} style={{ backdropFilter: `blur(${r}px)`, WebkitBackdropFilter: `blur(${r}px)`, maskImage: mask, WebkitMaskImage: mask }} />;
      })}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(var(--canvas-rgb),.9), rgba(var(--canvas-rgb),.7) 45%, rgba(var(--canvas-rgb),.3) 75%, rgba(var(--canvas-rgb),0))' }} />
    </div>
  );
}

/* spacer that reserves the card's full-height intro, then the sticky Expedia bar */
export function LegacySpacer() {
  const vh = useVh();
  const bp = useBp();
  return <div style={{ height: vh - TOKENS[bp].peekH }} />;
}

export function LegacyPeek() {
  const bp = useBp();
  const t = TOKENS[bp];
  const cardM = bp === 'sm' ? 8 : 16;
  const stickTop = cardM + 60 + 8 + 24 - t.peekH / 2;
  const fade = bp === 'sm' ? 40 : 56;
  // Expedia logo + role fade up and away once the "More work" block reaches the bar; they return on scroll back up
  const [peekHidden, setPeekHidden] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const more = document.querySelector('.more');
        if (!more) return;
        const barBottom = stickTop + t.peekH;
        setPeekHidden(more.getBoundingClientRect().top <= barBottom + 40);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [stickTop, t.peekH]);
  return (
    <div className="peek" style={{ top: stickTop, paddingInline: t.introSide }}>
      <ProgressiveBlur top={stickTop} fade={fade} />
      <div className={'peek__logo peek__item' + (peekHidden ? ' is-hidden' : '')} role="img" aria-label="Expedia" aria-hidden={peekHidden}><img src={expediaMark} alt="" /><span>Expedia</span></div>
      <div className={'peek__role peek__item' + (peekHidden ? ' is-hidden' : '')} aria-hidden={peekHidden}>{home.role}</div>
    </div>
  );
}

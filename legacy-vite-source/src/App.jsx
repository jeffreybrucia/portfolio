import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { home, oneKey, about } from './content.js';
import { NAV_VARIANT, NAV_VARIANTS, HERO_COPY, HERO_COPIES, links } from './config.js';
import { usePath, Link, useTheme } from './lib.jsx';
import LoaderStage from './LoaderStage.jsx';
import { Header, MenuSheet, Dock, Hero, Role, Icon } from './Toolbar.jsx';
import { FloatingCard, LegacySpacer, LegacyPeek } from './legacy/IntroCard.jsx';

/* ---------- Home ---------- */
const TAB_MS = 560;   // slide duration (matches --dur-3 plus a little slack)

/* Work content: the One Key umbrella + its three deep dives */
function WorkBody({ navigate, legacy }) {
  const b = home.band;
  const parts = oneKey.slice(1);
  return (
    <>
      {!legacy && <Role />}
      <div className="home-hero" data-reveal><LoaderStage /></div>
      <div className="home-text" data-reveal>
        <span className="eyebrow">{b.eyebrow}</span>
        <h2 className="serif">{b.title}</h2>
        <p>{b.thesis}</p>
      </div>
      <div className="stats" data-reveal>
        {b.stats.map((s) => (<div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>))}
      </div>
      <Link to="/one-key" navigate={navigate} className="btn primary home-cta" data-reveal>{b.cta.replace(/\s*→\s*$/, '')}<Icon name="arrow-right" /></Link>
      <div className="dd-head" data-reveal><span className="eyebrow">Dive deeper into the work I contributed to.</span></div>
      <div className="dd-grid" data-reveal>
        {parts.map((p) => (
          <Link key={p.slug} to={'/one-key/' + p.slug} navigate={navigate} className="dd-card" aria-label={`${p.label} (${p.role})`}>
            <div className="dd-card__img"><i style={{ background: p.img ? `url(${p.img}) center top/cover` : p.bg }} /></div>
            <div className="dd-card__top"><span className="dd-card__tag">{p.role}</span><span className="dd-card__icon" aria-hidden="true"><Icon name="arrow-up-right" /></span></div>
            <div className="dd-card__body">
              <span className="eyebrow">Product design</span>
              <h3 className="serif">{p.label}</h3>
              <p>{p.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function MoreBlock({ legacy }) {
  return (
    <div className="more" id="explorations" data-reveal>
      <span className="eyebrow">{legacy ? 'More work' : 'Play'}</span>
      <div className="more-grid">
        {home.more.map((m) => (<div className="more-item" key={m}><div className="ph">Image</div><p>{m}</p></div>))}
      </div>
    </div>
  );
}

/* Play tab: its own page, separate from Work */
function PlayPanel() {
  return (
    <section className="play" id="explorations" aria-label="Play">
      <span className="eyebrow">Explorations</span>
      <h2 className="serif">Play</h2>
      <p>[A short intro to your explorations and side projects.]</p>
      <div className="more-grid">
        {home.more.map((m) => (<div className="more-item" key={m}><div className="ph">Image</div><p>{m}</p></div>))}
      </div>
    </section>
  );
}

function WorkPanel({ navigate, heroCopy, intro }) {
  return (
    <>
      <Hero copy={heroCopy} intro={intro} />
      <section id="work" className="band">
        <div className="home-body"><WorkBody navigate={navigate} legacy={false} /></div>
      </section>
      <Footer />
    </>
  );
}

function Home({ navigate, variant, heroCopy, tab, trans, intro }) {
  if (variant === 'intro-card') {
    return (
      <main>
        <LegacySpacer />
        <section id="work" className="band">
          <LegacyPeek />
          <div className="home-body">
            <WorkBody navigate={navigate} legacy />
            <MoreBlock legacy />
          </div>
        </section>
        <Footer />
      </main>
    );
  }
  // Work / Play are real tabs. During a switch the outgoing page slides away while the incoming one slides in.
  const panel = (id) => (id === 'work' ? <WorkPanel navigate={navigate} heroCopy={heroCopy} intro={intro} /> : <><PlayPanel /><Footer /></>);
  if (!trans) return <main className="tabs" data-tab={tab}><div className="tab-panel" key={tab}>{panel(tab)}</div></main>;
  const dir = trans.to === 'play' ? 'r' : 'l';   // play comes in from the right, work from the left
  return (
    <main className="tabs is-sliding" data-tab={tab}>
      <div className={'tab-panel is-out out-' + dir} key={trans.from} inert>{panel(trans.from)}</div>
      <div className={'tab-panel is-in in-' + dir} key={trans.to} style={{ '--sy': trans.y + 'px' }}>{panel(trans.to)}</div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer" data-reveal>
      <h2 className="serif">Want to talk about this work?</h2>
      <a href={links.email} className="btn accent">Let’s chat</a>
    </footer>
  );
}

/* ---------- Structured case-study blocks ---------- */
function Eyebrow({ children }) { return children ? <span className="eyebrow">{children}</span> : null; }
function Block({ b }) {
  if (b.type === 'text') return (
    <section className="section" data-reveal>
      <h2 className="serif">{b.title}</h2>
      {b.paragraphs && b.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      {b.chips && <div className="chips">{b.chips.map((c, i) => <span key={c}>{i > 0 && <i aria-hidden="true">→</i>}{c}</span>)}</div>}
      {b.listTitle && <h3 className="list-title">{b.listTitle}</h3>}
      {b.list && <ul className="list">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
    </section>
  );
  if (b.type === 'timeline') return (
    <section className="section section--wide" data-reveal>
      <Eyebrow>{b.eyebrow}</Eyebrow>
      <h2 className="serif">{b.title}</h2>
      {b.intro && <p>{b.intro}</p>}
      <ol className="timeline">{b.items.map((it) => (
        <li key={it.title}><span className="eyebrow">{it.when}</span><b>{it.title}</b><p>{it.text}</p></li>
      ))}</ol>
    </section>
  );
  if (b.type === 'steps') return (
    <section className="section section--wide" data-reveal>
      <Eyebrow>{b.eyebrow}</Eyebrow>
      <h2 className="serif">{b.title}</h2>
      <ol className="steps">{b.items.map((it, i) => (
        <li key={it.title}>
          {it.img ? <img src={it.img} alt={it.alt} /> : it.schematic ? (
            <div className="schematic" role="img" aria-label={it.schematic.label}>
              <span className="eyebrow">Schematic</span>
              <div className="schematic__box"><b>{it.schematic.label}</b>
                <div>{it.schematic.rows[0]}<span>{it.schematic.rows[1]}</span></div>
                <div className="schematic__note"><b>{it.schematic.note}</b><span>{it.schematic.sub}</span></div>
              </div>
            </div>) : null}
          <span className="step-n">{i + 1}</span><b>{it.title}</b><p>{it.text}</p>
        </li>
      ))}</ol>
    </section>
  );
  if (b.type === 'versions') return (
    <section className="section section--wide" data-reveal>
      <Eyebrow>{b.eyebrow}</Eyebrow>
      <h2 className="serif">{b.title}</h2>
      <div className="versions">{b.items.map((it, i) => (
        <div className="version" key={it.title}>
          {it.img && <img src={it.img} alt={it.alt} />}
          <span className="step-n">{i + 1}</span><b>{it.title}</b><p>{it.text}</p>
          {it.proposed && <dl className="proposed"><dt className="eyebrow">Proposed</dt>{it.proposed.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
      ))}</div>
    </section>
  );
  if (b.type === 'loop') return (
    <section className="section section--wide" data-reveal>
      <Eyebrow>{b.eyebrow}</Eyebrow>
      <h2 className="serif">{b.title}</h2>
      <ol className="loop">{b.items.map((it, i) => (<li key={it.title}><span className="step-n">{i + 1}</span><b>{it.title}</b><p>{it.text}</p></li>))}</ol>
      {b.note && <p className="note">{b.note}</p>}
    </section>
  );
  if (b.type === 'outcome') return (
    <section className="section" data-reveal>
      <Eyebrow>{b.eyebrow}</Eyebrow>
      <h2 className="serif">{b.title}</h2>
      <div className="outcome"><b className="serif">{b.stat}</b><span>{b.statLabel}</span></div>
      <ul className="list">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>
    </section>
  );
  return null;
}

/* ---------- Case study pages ---------- */
function Project({ page, navigate }) {
  const others = oneKey.filter((p) => p.slug !== page.slug);
  const idx = oneKey.findIndex((p) => p.slug === page.slug);
  const hrefOf = (p) => (p.slug === 'one-key' ? '/one-key' : '/one-key/' + p.slug);
  return (
    <main>
      <div className="proj-head">
        {idx > 0 && <Link to="/one-key" navigate={navigate} className="back btn tertiary sm"><Icon name="arrow-right" style={{ transform: 'rotate(180deg)' }} />One Key overview</Link>}
        <span className="eyebrow" style={{ display: 'block' }}>{page.eyebrow}</span>
        <h1 className="serif">{page.title}</h1>
        <p className="lead">{page.lead}</p>
        {page.meta && <dl className="meta">{page.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>}
        {page.stats && <div className="stats stats--left">{page.stats.map((s) => <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}</div>}
      </div>
      <div className="proj-hero" data-reveal>
        {page.heroDiagram ? (
          <div className="hero-diagram">
            <div className="hero-diagram__row">{page.heroDiagram.steps.map((s, i) => (<React.Fragment key={s}>{i > 0 && <i aria-hidden="true">→</i>}<span>{s}</span></React.Fragment>))}</div>
            <p className="serif">{page.heroDiagram.caption}</p>
          </div>
        ) : page.slug === 'one-key' ? (<LoaderStage />) : (<div className="ph" style={page.img ? { backgroundImage: `url(${page.img})` } : undefined}>{page.heroLabel}</div>)}
      </div>
      <div className="sections">
        {page.blocks && page.blocks.map((b, i) => <Block b={b} key={i} />)}
        {(page.sections || []).map((s) => (
          <section className="section" key={s.title} data-reveal>
            <h2 className="serif">{s.title}</h2>
            <p>{s.text}</p>
            {s.imgLabel && <div className="ph" style={s.img ? { backgroundImage: `url(${s.img})` } : undefined}>{s.imgLabel}</div>}
            {s.link && (() => { const t = oneKey.find((p) => p.slug === s.link); return t ? <Link to={hrefOf(t)} navigate={navigate} className="more-link">More in {t.eyebrow.replace('One Key · ', '')} · {t.label} →</Link> : null; })()}
          </section>
        ))}
      </div>
      {page.sources && <p className="sources">{page.sources}</p>}
      <nav className="more-from" data-reveal aria-label="More from One Key">
        <span className="eyebrow">More from One Key</span>
        {others.map((p) => (
          <Link key={p.slug} to={hrefOf(p)} navigate={navigate}>
            <span className="serif">{p.title}</span><span aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>
      <Footer />
    </main>
  );
}

/* ---------- Layout grid overlay (toggle with "G" or ?grid) ---------- */
function GridOverlay() {
  const [on, setOn] = useState(() => /[?&]grid\b/.test(window.location.search));
  const [info, setInfo] = useState('');
  useEffect(() => {
    const key = (e) => { if ((e.key === 'g' || e.key === 'G') && !/INPUT|TEXTAREA/.test(e.target.tagName)) setOn((v) => !v); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (!on) return;
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setInfo(`${window.innerWidth}px · ${cs.getPropertyValue('--cols')} cols · margin ${cs.getPropertyValue('--margin')} · gutter ${cs.getPropertyValue('--gutter')}`);
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [on]);
  if (!on) return null;
  const cols = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--cols'), 10) || 12;
  return (
    <>
      <div className="grid-overlay" aria-hidden="true"><div className="grid-overlay__inner">{Array.from({ length: cols }, (_, i) => <i key={i} />)}</div></div>
      <div className="grid-overlay__label">{info}</div>
    </>
  );
}

function About({ navigate }) {
  return (
    <main>
      <div className="proj-head">
        <span className="eyebrow" style={{ display: 'block' }}>{about.eyebrow}</span>
        <h1 className="serif">{about.title}</h1>
        <p className="lead">{about.lead}</p>
      </div>
      <div className="sections">
        {about.sections.map((s) => (
          <section className="section" key={s.title} data-reveal><h2 className="serif">{s.title}</h2>{s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</section>
        ))}
      </div>
      <Footer />
    </main>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [path, navigate] = usePath();
  const [dark, toggleTheme, setDark] = useTheme();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);
  const toggleMenu = useCallback(() => setMenu((m) => !m), []);
  const closeMenu = useCallback(() => setMenu(false), []);

  // top-of-page variant: 'toolbar' (design system) or 'intro-card' (legacy). ?nav=… or press "L" to flip.
  const [heroCopy] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('copy');
    return HERO_COPIES.includes(q) ? q : HERO_COPY;
  });
  const [variant, setVariant] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('nav');
    return NAV_VARIANTS.includes(q) ? q : NAV_VARIANT;
  });
  useEffect(() => {
    const key = (e) => {
      if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
        setMenu(false);
        setVariant((v) => (v === 'toolbar' ? 'intro-card' : 'toolbar'));
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const clean = path.replace(/\/$/, '') || '/';
  const isHome = clean === '/';

  // the intro text fades up once, on first load (question at 0.4s, answer at 1.9s)
  const [intro, setIntro] = useState(true);
  useEffect(() => { const id = setTimeout(() => setIntro(false), 3400); return () => clearTimeout(id); }, []);

  // Work / Play tabs on the home page
  const [tab, setTab] = useState('work');
  const [trans, setTrans] = useState(null);          // { from, to, y } while a slide is running
  const resetScroll = useRef(false);
  const switchTab = useCallback((to) => {
    if (trans) return;
    if (to === tab) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTab(to); resetScroll.current = true; return;
    }
    setTrans({ from: tab, to, y: window.scrollY });
    setTab(to);
  }, [tab, trans]);
  useEffect(() => {
    if (!trans) return undefined;
    const id = setTimeout(() => { resetScroll.current = true; setTrans(null); }, TAB_MS);
    return () => clearTimeout(id);
  }, [trans]);
  // land at the top of the new tab, in the same frame the slide ends (no flash)
  useLayoutEffect(() => {
    if (resetScroll.current && !trans) { resetScroll.current = false; window.scrollTo(0, 0); }
  });
  useEffect(() => { if (!isHome) { setTab('work'); setTrans(null); } }, [isHome]);
  const page = useMemo(() => oneKey.find((p) => (p.slug === 'one-key' ? clean === '/one-key' : clean === '/one-key/' + p.slug)), [clean]);
  const currentLabel = page ? page.label : clean === '/about' ? 'About' : '';

  return (
    <div className={'page' + (isHome ? '' : ' page--project')} data-nav={variant}>
      {variant === 'intro-card' ? (
        <FloatingCard isHome={isHome} dark={dark} toggleTheme={toggleTheme} navigate={navigate}
          onMenu={toggleMenu} menuOpen={menu} currentLabel={currentLabel} page={page} />
      ) : (
        <>
          <Header isHome={isHome} navigate={navigate} menuOpen={menu} onMenu={toggleMenu} currentLabel={currentLabel} page={page} />
          {isHome && <Dock tab={tab} onTab={switchTab} intro={intro} />}
          <MenuSheet open={menu} onClose={closeMenu} navigate={navigate} dark={dark} setDark={setDark} currentLabel={currentLabel} page={page} />
        </>
      )}
      <GridOverlay />
      {isHome ? <Home navigate={navigate} variant={variant} heroCopy={heroCopy} tab={tab} trans={trans} intro={intro} /> : clean === '/about' ? <About navigate={navigate} /> : page ? <Project page={page} navigate={navigate} /> : <main className="proj-head"><h1 className="serif">Not found</h1><Link to="/" navigate={navigate} className="back">← Home</Link></main>}
    </div>
  );
}

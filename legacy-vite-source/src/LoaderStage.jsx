import React, { useEffect, useRef, useState } from 'react';
import OneKeyLoader from './OneKeyLoader.jsx';
import { LOADER_LOOP } from './config.js';

/* Reads the site theme so the mark ends black on light and white on dark. */
function useThemeMode() {
  const get = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [mode, setMode] = useState(get);
  useEffect(() => {
    setMode(get()); // the theme attribute may have been set after first render
    const mo = new MutationObserver(() => setMode(get()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return mode;
}

/**
 * Image slot that plays the One Key loader once, only after the slot's
 * center has scrolled into the upper ~65% of the screen, so it is clearly
 * in view when it starts. Until then it renders as the empty image frame.
 */
export default function LoaderStage({ className = '', style, label = 'One Key: Expedia, Hotels.com and Vrbo come together as one program' }) {
  const box = useRef(null);
  const sentinel = useRef(null);
  const [started, setStarted] = useState(false);
  const mode = useThemeMode();

  useEffect(() => {
    if (started || !sentinel.current) return undefined;
    if (typeof IntersectionObserver !== 'function') { setStarted(true); return undefined; }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setStarted(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -35% 0px', threshold: 0 });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [started]);

  return (
    <div ref={box} className={'loader-stage ' + className} style={style} role="img" aria-label={label}>
      <i ref={sentinel} className="loader-stage__mid" aria-hidden="true" />
      {started && <OneKeyLoader mode={mode} loop={LOADER_LOOP} />}
    </div>
  );
}

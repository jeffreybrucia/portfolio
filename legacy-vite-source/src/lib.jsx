import React, { useEffect, useLayoutEffect, useState } from 'react';

/* ---------- tiny router (History API; vercel.json rewrites to index.html) ---------- */
export function usePath() {
  const PREVIEW = typeof __PREVIEW__ !== 'undefined' && __PREVIEW__; // in-memory routing for sandboxed previews
  const [path, setPath] = useState(PREVIEW ? '/' : window.location.pathname);
  useEffect(() => {
    if (PREVIEW) return;
    const on = () => setPath(window.location.pathname);
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);
  const navigate = (to) => {
    if (!PREVIEW) { try { window.history.pushState({}, '', to); } catch (e) {} }
    setPath(to);
    window.scrollTo(0, 0);
  };
  return [path, navigate];
}
export const Link = ({ to, navigate, children, ...rest }) => (
  <a href={to} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); navigate(to); }} {...rest}>{children}</a>
);

export function useBp() {
  const get = () => (window.innerWidth >= 1200 ? 'lg' : window.innerWidth >= 768 ? 'md' : 'sm');
  const [bp, setBp] = useState(get);
  useEffect(() => {
    const on = () => setBp(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return bp;
}

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem('theme'); if (s) return s === 'dark'; } catch (e) {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  }, [dark]);
  return [dark, () => setDark((d) => !d), setDark];
}

export const pathOf = (p) => (p.slug === 'one-key' ? '/one-key' : '/one-key/' + p.slug);

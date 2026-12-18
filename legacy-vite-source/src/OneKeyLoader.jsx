import { useEffect, useRef } from 'react';
import { mountOneKeyLoader } from './oneKeyLoader.js';

/**
 * <OneKeyLoader mode="light" loop onComplete={...} />   (loop: hold, collapse into the center, repeat)
 * Fills its parent: give the parent a width and height (or put a className/style on this).
 * Change `replayKey` to play it again. mode: 'light' ends in a black mark, 'dark' in a white one.
 */
export default function OneKeyLoader({ mode = 'light', loop = false, replayKey = 0, onComplete, className, style }) {
  const ref = useRef(null);
  const api = useRef(null);
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    api.current = mountOneKeyLoader(ref.current, { mode, loop, onComplete: () => done.current && done.current() });
    return () => api.current.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replayKey]);

  useEffect(() => { if (api.current) api.current.setMode(mode); }, [mode]);

  return <div ref={ref} className={className} style={{ position: 'relative', width: '100%', height: '100%', ...style }} />;
}

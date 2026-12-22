import { useEffect, useReducer, useRef } from 'react';
import { finished, reduce } from './timeline.mjs';

// Plays once, the first time the element is mostly in view. A hidden tab panel has no layout, so it plays when first opened.
export default function usePlayback(count, interval = 1900) {
  const ref = useRef(null);
  const [state, dispatch] = useReducer(reduce, count, finished);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    dispatch({ type: 'arm' });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      dispatch({ type: 'play' });
    }, { rootMargin: '-25% 0px -25% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!state.playing) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'tick' }), interval);
    return () => clearTimeout(timer);
  }, [state, interval]);

  return { ref, state, dispatch };
}

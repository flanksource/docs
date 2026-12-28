import React, { useCallback, useEffect, useRef, useState } from 'react';

// Ported from clicky/docs/site/src/components/landing/DiagramFrame.tsx.
// facet renders a diagram at a fixed canvas width with its arrows baked in, so the
// page scales the whole iframe to the column rather than reflowing it.
function FacetFrame({ src, width, title, className = '' }) {
  const wrapperRef = useRef(null);
  const frameRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  const measure = useCallback(() => {
    const document = frameRef.current?.contentDocument;
    if (document?.readyState !== 'complete' || !document.body?.childElementCount) return;
    const root = document.getElementById('facet-root');
    if (!root) throw new Error(`diagram ${src} has no #facet-root; re-render it with facet html`);
    document.body.style.margin = '0';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg').forEach(svg => svg.pauseAnimations());
    const measured = Math.ceil(root.getBoundingClientRect().height);
    if (measured > 0) setHeight(measured);
  }, [src]);

  // The wide and narrow variants are both mounted and one is hidden with CSS. A hidden
  // iframe has no layout, so measure again whenever the wrapper becomes visible or resizes.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === 0) return;
      setScale(Math.min(1, entry.contentRect.width / width));
      measure();
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [width, measure]);

  return <div ref={wrapperRef} className={`w-full overflow-hidden rounded-2xl border border-solid border-ink-700 ${className}`} style={{ height: height * scale || undefined }}>
    <iframe ref={frameRef} src={src} title={title} sandbox="allow-same-origin" onLoad={measure} scrolling="no" loading="lazy"
      className="fs-flip block border-0" style={{ width, height: height || 600, transform: `scale(${scale})`, transformOrigin: '0 0' }} />
  </div>;
}

export default function DiagramFrame({ diagram }) {
  if (!diagram.wide || !diagram.title) throw new Error(`diagram needs wide and title, got ${JSON.stringify(diagram)}`);
  if (!diagram.narrow) return <FacetFrame {...diagram.wide} title={diagram.title} />;
  return <>
    <FacetFrame {...diagram.wide} title={diagram.title} className="hidden md:block" />
    <FacetFrame {...diagram.narrow} title={diagram.title} className="md:hidden" />
  </>;
}

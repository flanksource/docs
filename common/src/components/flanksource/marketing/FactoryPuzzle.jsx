import React, { useEffect, useRef, useState } from 'react';
import { useHistory } from '@docusaurus/router';
import SiteLink from '../SiteLink';
import { factoryLogo, factoryTools } from './factoryTools.mjs';
import { product } from './ui';

const TOOLS = factoryTools.map(tool => ({ ...tool, name: product(tool.id).name, logo: product(tool.id).logo, href: product(tool.id).href }));
const FACTORY = { id: 'factory', href: '#workflow', text: 'Mission Control brings them together, from specification to production.' };

// Starts the 3D scene over the still image. Without WebGL the image stays, and so do the links under it.
function useScene(canvas, { onActive, onSelect }) {
  const [ready, setReady] = useState(false);
  const scene = useRef(null);
  useEffect(() => {
    if (!document.createElement('canvas').getContext('webgl2')) return undefined;
    let stopped = false;
    let seen;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = async () => {
      const { createFactory } = await import('./factoryScene.mjs');
      if (stopped) return;
      const created = await createFactory({ canvas: canvas.current, tools: TOOLS, logo: factoryLogo, still, onActive, onSelect });
      if (stopped) return created.dispose();
      scene.current = created;
      setReady(true);
      seen = new IntersectionObserver(([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        seen.disconnect();
        if (!still) created.assemble();
      }, { threshold: 0.6 });
      seen.observe(canvas.current);
    };
    const idle = window.requestIdleCallback ?? (callback => setTimeout(callback, 200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const waiting = idle(start);
    return () => {
      stopped = true;
      cancel(waiting);
      seen?.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);
  return { ready, scene };
}

export default function FactoryPuzzle() {
  const history = useHistory();
  const canvas = useRef(null);
  const [active, setActive] = useState(null);
  const { ready, scene } = useScene(canvas, {
    onActive: setActive,
    onSelect: id => history.push((id === 'factory' ? FACTORY : TOOLS.find(tool => tool.id === id)).href),
  });
  useEffect(() => scene.current?.activate(active), [active, ready]);

  return <div className="flex w-full min-w-0 flex-col items-center gap-3">
    <div className="relative aspect-[7/6] w-full max-w-[680px]">
      <img src="/img/products/software-factory.webp" width={1400} height={1200} alt="A 3D puzzle: gavel, captain, UIR and telltale lock together as the foundation of the Mission Control Software Factory"
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`} />
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`} />
    </div>
    <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
      {TOOLS.map(({ id, name, href, color }) => <li key={id} className="m-0">
        <SiteLink href={href} onPointerEnter={() => setActive(id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(id)} onBlur={() => setActive(null)}
          className={`flex items-center gap-2 rounded-full border border-solid px-3.5 py-1.5 text-sm no-underline transition-colors ${active === id ? 'border-ink-400 bg-ink-800 text-ink-50' : 'border-ink-600 text-ink-300 hover:text-ink-50'}`}>
          <i className="h-2 w-2 rounded-full" style={{ background: color }} />{name}
        </SiteLink>
      </li>)}
    </ul>
    <p className="m-0 min-h-[48px] max-w-[520px] text-center text-[15px] leading-normal text-ink-400" aria-live="polite">
      {[...TOOLS, FACTORY].find(({ id }) => id === active)?.text ?? 'Four tools we build and use, locked together in one factory.'}
    </p>
  </div>;
}

import React, { useLayoutEffect, useRef, useState } from 'react';
import Xarrow, { type xarrowPropsType } from 'react-xarrows';

const STACK_BELOW = 640;

interface ResponsiveFrameProps {
  label: string;
  children: (stacked: boolean) => React.ReactNode;
}

// Tells a diagram to stack its boxes when it has less room than a phone in landscape. Wider screens keep its own layout, and scroll if it doesn't fit.
export default function ResponsiveFrame({ label, children }: ResponsiveFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState<boolean | null>(null);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setStacked(entry.contentRect.width < STACK_BELOW);
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`max-w-full ${stacked ? '' : 'overflow-x-auto'}`} role="region" aria-label={label} tabIndex={stacked ? undefined : 0}>
      {stacked !== null && <div key={String(stacked)} className={stacked ? undefined : 'min-w-min'}>{children(stacked)}</div>}
    </div>
  );
}

export function Stack({ children }: { children: React.ReactNode }) {
  return <div className="fs-stacked relative mx-auto flex w-full max-w-[420px] flex-col items-center gap-11 py-6">{children}</div>;
}

// Boxes that share one arrow when stacked, so arrows never cross a neighbouring box.
export function Group({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="flex w-full flex-wrap items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-3">
      {children}
    </div>
  );
}

export function DownArrow({ x = 0, ...props }: Omit<xarrowPropsType, 'startAnchor' | 'endAnchor'> & { x?: number }) {
  return <Xarrow path="straight" {...props} startAnchor={{ position: 'bottom', offset: { x } }} endAnchor={{ position: 'top', offset: { x } }} />;
}

// A column of boxes on wide screens, and a group when stacked.
export function Column({ id, stacked, children }: { id: string; stacked: boolean; children: React.ReactNode }) {
  return stacked ? <Group id={id}>{children}</Group> : <div id={id} className="flex flex-col justify-center gap-4">{children}</div>;
}

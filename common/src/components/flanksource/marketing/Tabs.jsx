import React, { useId, useRef, useState } from 'react';
import { Icon } from './icons';

const KEYS = {
  ArrowRight: (at, count) => (at + 1) % count,
  ArrowLeft: (at, count) => (at - 1 + count) % count,
  Home: () => 0,
  End: (at, count) => count - 1,
};

export default function Tabs({ label, items }) {
  const base = useId();
  const refs = useRef([]);
  const [selected, setSelected] = useState(0);
  const onKeyDown = event => {
    const move = KEYS[event.key];
    if (!move) return;
    event.preventDefault();
    const next = move(selected, items.length);
    setSelected(next);
    refs.current[next].focus();
  };
  return <div className="flex min-w-0 flex-col gap-5">
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
      {items.map((item, index) => {
        const active = index === selected;
        return <button key={item.id} type="button" role="tab" id={`${base}-${item.id}-tab`} aria-controls={`${base}-${item.id}`}
          ref={node => { refs.current[index] = node; }} aria-selected={active} tabIndex={active ? 0 : -1} onClick={() => setSelected(index)}
          className={`fs-focus flex cursor-pointer items-center gap-2.5 rounded-lg border border-solid px-4 py-2.5 font-inter text-[15px] font-medium transition-colors ${active ? 'border-agentic bg-ink-850 text-ink-100' : 'border-ink-700 bg-transparent text-ink-400 hover:border-ink-500 hover:text-ink-100'}`}>
          {item.icon && <Icon name={item.icon} size={18} />}{item.label}
        </button>;
      })}
    </div>
    {items.map((item, index) => <div key={item.id} role="tabpanel" id={`${base}-${item.id}`} aria-labelledby={`${base}-${item.id}-tab`} hidden={index !== selected}>{item.panel}</div>)}
  </div>;
}

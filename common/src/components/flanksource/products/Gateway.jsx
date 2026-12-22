import React from 'react';
import { Icon, IconTile } from '../marketing/icons';

function Endpoints({ items }) {
  return <ul className="m-0 grid list-none auto-rows-fr p-0">
    {items.map(([icon, name, note]) => <li key={name} className="m-0 flex items-stretch py-1.5">
      <span className="flex w-full min-w-0 items-center gap-2.5 rounded-[10px] border border-solid border-ink-600 bg-ink-900 px-3 py-2.5">
        <Icon name={icon} size={20} />
        <span className="flex min-w-0 flex-col">
          <b className="text-sm font-semibold text-ink-100">{name}</b>
          <span className="font-fira text-[11px] leading-snug text-ink-400">{note}</span>
        </span>
      </span>
    </li>)}
  </ul>;
}

// Rows have equal heights, so row i of n is centred at (i + 0.5) / n of the column.
function Wires({ count, outward = false }) {
  return <>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full sm:block" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const y = ((index + 0.5) / count) * 100;
        const path = outward ? `M0 50C55 50 45 ${y} 100 ${y}` : `M0 ${y}C55 ${y} 45 50 100 50`;
        return <g key={index} fill="none" strokeWidth="1.5">
          <path d={path} stroke="#2A3346" vectorEffect="non-scaling-stroke" />
          <path d={path} stroke="#F59E5B" vectorEffect="non-scaling-stroke" className="fs-flow" />
        </g>;
      })}
    </svg>
    <span className="block h-7 border-0 border-l-2 border-dashed border-agentic justify-self-center sm:hidden" aria-hidden="true" />
  </>;
}

function Core({ core }) {
  return <div className="flex flex-col justify-center gap-3 rounded-2xl border border-solid border-agentic bg-ink-925 p-4 shadow-[0_0_60px_-20px_#F59E5B]">
    <div className="flex items-center gap-3">
      <IconTile name="agent" size={38} />
      <span className="flex flex-col"><b className="text-lg font-semibold leading-tight text-ink-100">{core.name}</b><span className="text-xs text-ink-400">{core.note}</span></span>
    </div>
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {core.items.map(([icon, text]) => <li key={text} className="m-0 flex items-center gap-2 rounded-lg bg-ink-850 px-2.5 py-2 text-[13px] text-ink-100"><Icon name={icon} size={15} />{text}</li>)}
    </ul>
  </div>;
}

const Label = ({ children, className = '' }) => <p className={`m-0 font-fira text-xs text-ink-400 ${className}`}>{children}</p>;

export default function Gateway({ gateway }) {
  const { label, inputsLabel, inputs, core, outputsLabel, outputs } = gateway;
  return <figure aria-label={label} className="m-0 grid min-w-0 gap-y-1 sm:grid-cols-[minmax(0,1fr)_36px_minmax(0,1.15fr)_36px_minmax(0,1fr)]">
    <Label className="sm:col-start-1 sm:row-start-1">{inputsLabel}</Label>
    <Label className="order-4 sm:order-none sm:col-start-5 sm:row-start-1">{outputsLabel}</Label>
    <div className="grid order-1 sm:order-none sm:col-start-1 sm:row-start-2"><Endpoints items={inputs} /></div>
    <div className="grid order-2 sm:order-none sm:col-start-2 sm:row-start-2"><Wires count={inputs.length} /></div>
    <div className="grid order-3 sm:order-none sm:col-start-3 sm:row-start-2"><Core core={core} /></div>
    <div className="grid order-3 sm:order-none sm:col-start-4 sm:row-start-2"><Wires count={outputs.length} outward /></div>
    <div className="grid order-5 sm:order-none sm:col-start-5 sm:row-start-2"><Endpoints items={outputs} /></div>
  </figure>;
}

import React from 'react';
import { Icon, IconTile, shade, tint } from '../../marketing/icons';
import Controls from '../explainer/Controls';
import usePlayback from '../explainer/usePlayback';
import { TONES } from '../explainer/timeline.mjs';

function tag(column, block) {
  if (column.id === 'org') return 'one copy';
  if (column.id === 'web' && block.webState === 'shared') return 'shared';
  return 'added';
}

function Block({ column, block, step }) {
  const present = step >= block[column.id];
  const label = tag(column, block);
  const tone = label === 'added' ? TONES.private : TONES.storage;
  const color = shade(tone);
  return <li className={`m-0 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-opacity duration-500 ${label === 'shared' ? 'border-dashed' : 'border-solid'} ${present ? 'opacity-100' : 'opacity-[0.12]'} ${step === block[column.id] ? 'fs-pop' : ''}`}
    style={{ borderColor: color, backgroundColor: tint(tone, 8) }}>
    <Icon name={block.icon} size={20} />
    <span className="mr-auto flex min-w-0 flex-col">
      <span className="text-sm text-ink-100">{block.name}</span>
      <span className="text-xs text-ink-400">{block.kind}</span>
    </span>
    <span className="shrink-0 font-fira text-[11px]" style={{ color }}>{label}</span>
  </li>;
}

function Titles({ items, className }) {
  return <dl className={`m-0 grid gap-px overflow-hidden rounded-[14px] border border-solid border-ink-700 bg-ink-700 ${className}`}>
    {items.map(item => <div key={item.title} className="flex flex-col gap-1.5 bg-ink-950 p-5">
      <dt className="flex items-center gap-2.5 text-[15px] font-semibold text-ink-100"><IconTile name={item.icon} />{item.title}</dt>
      <dd className="m-0 text-sm leading-relaxed text-ink-400">{item.body}
        {item.logos && <span className="mt-3 flex gap-3">{item.logos.map(name => <Icon key={name} name={name} size={20} />)}</span>}
      </dd>
    </div>)}
  </dl>;
}

export default function OrgCache({ sharing }) {
  const { ref, state, dispatch } = usePlayback(sharing.steps.length, 2400);
  const step = sharing.steps[state.step];
  return <div className="flex flex-col gap-8">
    <figure ref={ref} aria-label="Two repositories sharing one organization cache" className="m-0 flex flex-col gap-6 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-4 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-h-[76px] max-w-2xl flex-col gap-1">
          <h3 className="m-0 text-xl font-semibold text-ink-100">{step.title}</h3>
          <p className="m-0 text-[15px] leading-relaxed text-ink-300">{step.detail}</p>
        </div>
        <Controls state={state} dispatch={dispatch} label="organization cache" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {sharing.columns.map(column => <section key={column.id} aria-label={column.name} className={`flex min-w-0 flex-col gap-3 rounded-xl border border-solid p-4 ${column.id === 'org' ? 'bg-ok-bg' : 'bg-ink-900'}`}
          style={{ borderColor: column.id === 'org' ? tint(TONES.storage, 50) : 'rgb(var(--ink-700))' }}>
          <div className="flex items-center gap-3">
            <Icon name={column.icon} size={24} />
            <span className="flex flex-col">
              <b className="text-base font-semibold text-ink-100">{column.name}</b>
              <span className="text-xs text-ink-400">{column.note}</span>
            </span>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {sharing.blocks.filter(block => block[column.id] !== undefined).map(block => <Block key={block.name} {...{ column, block, step: state.step }} />)}
          </ul>
        </section>)}
      </div>
      <ol className="fs-steps m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-3 lg:grid-cols-6">
        {sharing.steps.map((item, index) => <li key={item.title} className="m-0 flex">
          <button type="button" onClick={() => dispatch({ type: 'seek', step: index })} aria-current={index === state.step ? 'step' : undefined}
            className={`fs-focus w-full cursor-pointer self-start border-0 border-t-2 border-solid bg-transparent px-0 pb-1 pt-2 text-left font-inter text-[13px] leading-snug ${index <= state.step ? 'border-t-agentic text-ink-100' : 'border-t-ink-700 text-ink-400'}`}>
            <span className="font-fira text-xs text-agentic">{index + 1}</span> {item.title}
          </button>
        </li>)}
      </ol>
      <figcaption className="text-sm leading-relaxed text-ink-400">{sharing.caption}</figcaption>
    </figure>
    <Titles items={sharing.layers} className="sm:grid-cols-2 lg:grid-cols-3" />
    <Titles items={sharing.limits} className="md:grid-cols-3" />
  </div>;
}

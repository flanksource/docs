import React from 'react';
import { Terminal } from '../../marketing/Screens';
import Tabs from '../../marketing/Tabs';
import { IconTile, shade } from '../../marketing/icons';
import Controls from '../explainer/Controls';
import usePlayback from '../explainer/usePlayback';
import { TONES } from '../explainer/timeline.mjs';

const STATE = {
  reused: { label: '✓ Reused', color: TONES.storage },
  new: { label: '+ New', color: TONES.proxy },
  rerun: { label: '↻ Runs', color: TONES.client },
  missing: { label: '– None yet', color: '#9AA4B8' },
  ready: { label: '● Ready', color: TONES.storage },
};

function Case({ item }) {
  const { ref, state, dispatch } = usePlayback(item.nodes.length, 1300);
  return <figure ref={ref} aria-label={item.label} className="m-0 flex flex-col gap-6 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-4 md:p-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <figcaption className="max-w-3xl text-base leading-relaxed text-ink-300">{item.summary}</figcaption>
      <Controls state={state} dispatch={dispatch} label={item.label} />
    </div>
    <Terminal screen={item.screen} />
    <ol className="fs-steps m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-6">
      {item.nodes.map((node, index) => {
        const { label, color: tone } = STATE[node.state];
        const color = shade(tone);
        const reached = index <= state.step;
        return <li key={node.title} className="relative m-0 flex">
          {index > 0 && <i aria-hidden="true" className="absolute -left-3 top-1/2 hidden h-0.5 w-3 lg:block" style={{ backgroundColor: reached ? color : 'rgb(var(--ink-700))' }} />}
          <button type="button" onClick={() => dispatch({ type: 'seek', step: index })} aria-current={index === state.step ? 'step' : undefined}
            className={`fs-focus flex w-full cursor-pointer flex-col items-start gap-2 rounded-xl border bg-ink-900 p-4 !pb-4 text-left font-inter transition-colors duration-300 ${node.state === 'missing' ? 'border-dashed' : 'border-solid'} ${index === state.step && state.playing ? 'fs-pulse' : ''}`}
            style={{ borderColor: reached ? color : 'rgb(var(--ink-700))', color }}>
            <IconTile name={node.icon} />
            <b className="text-base font-semibold text-ink-100">{node.title}</b>
            <span className="text-sm leading-snug text-ink-400">{node.body}</span>
            <span className={`mt-auto pt-2 font-fira text-xs transition-opacity duration-300 ${reached ? '' : 'opacity-0'}`}>{label}</span>
          </button>
        </li>;
      })}
    </ol>
  </figure>;
}

export default function CommitJourney({ cases }) {
  return <Tabs label="What changed in the commit" items={cases.map(item => ({ id: item.id, label: item.label, icon: item.icon, panel: <Case item={item} /> }))} />;
}

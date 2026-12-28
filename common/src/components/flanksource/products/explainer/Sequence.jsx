import React from 'react';
import { Board, Browser, Terminal, Vscode, Workflow } from '../../marketing/Screens';
import { Icon, IconTile, shade } from '../../marketing/icons';
import Aside from './Asides';
import Controls from './Controls';
import usePlayback from './usePlayback';
import { TONES } from './timeline.mjs';

const SCREENS = { terminal: Terminal, vscode: Vscode, workflow: Workflow, board: Board, browser: Browser };

function Wire({ step, index, current, parties }) {
  const from = parties.findIndex(party => party.id === step.from);
  const to = parties.findIndex(party => party.id === step.to);
  const center = lane => ((lane + 0.5) / parties.length) * 100;
  const color = shade(TONES[parties[from].tone]);
  const active = index === current;
  const code = <span className="inline-flex items-center gap-1.5 rounded bg-ink-925 px-1.5 py-0.5 font-fira text-xs" style={{ color }}>{from === to && <Icon name={step.icon} size={13} />}{step.code}</span>;
  const row = `relative h-[62px] transition-opacity duration-300 ${index <= current ? 'opacity-100' : 'opacity-[0.18]'}`;

  if (from === to) {
    return <div className={row}>
      <div className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-solid bg-ink-925 px-1.5 py-1.5 ${active ? 'fs-pulse' : ''}`}
        style={{ left: `${center(from)}%`, borderColor: color }}>{code}</div>
    </div>;
  }
  const left = Math.min(from, to);
  const forward = to > from;
  return <div className={row}>
    <div className="absolute top-[40px] h-0.5" style={{ left: `${center(left)}%`, width: `${center(Math.max(from, to)) - center(left)}%`, color }}>
      <div className={`h-full bg-current ${active ? 'fs-draw' : ''}`} style={{ transformOrigin: forward ? 'left' : 'right' }} />
      <svg width="9" height="12" viewBox="0 0 9 12" className="absolute -top-[5px]" style={forward ? { right: 0 } : { left: 0, transform: 'scaleX(-1)' }}>
        <path d="M0 0 9 6 0 12Z" fill="currentColor" />
      </svg>
      {active && <span className={`fs-packet ${forward ? '' : 'fs-packet-back'}`}><Icon name={step.icon} size={14} color="#07090E" /></span>}
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">{code}</span>
    </div>
  </div>;
}

function Lanes({ sequence, current }) {
  const { parties, steps } = sequence;
  const active = [steps[current].from, steps[current].to];
  const columns = { gridTemplateColumns: `repeat(${parties.length}, minmax(0, 1fr))` };
  return <div className="hidden min-w-0 lg:block" aria-hidden="true">
    <div className="grid" style={columns}>
      {parties.map(party => <div key={party.id} className="px-1.5">
        <div className="flex h-full flex-col items-center gap-0.5 rounded-[10px] border border-solid bg-ink-900 px-2 py-3 text-center transition-colors duration-300"
          style={{ borderColor: active.includes(party.id) ? shade(TONES[party.tone]) : 'rgb(var(--ink-700))' }}>
          <Icon name={party.icon} size={22} className="mb-1" />
          <b className="text-sm font-semibold text-ink-100">{party.name}</b>
          <span className="text-xs text-ink-400">{party.note}</span>
        </div>
      </div>)}
    </div>
    <div className="relative">
      <div className="absolute inset-0 grid" style={columns}>
        {parties.map(party => <i key={party.id} className="mx-auto h-full w-px bg-ink-700" />)}
      </div>
      {steps.map((step, index) => <Wire key={step.title} {...{ step, index, current, parties }} />)}
    </div>
  </div>;
}

function StepList({ sequence, current, onSelect }) {
  const name = id => sequence.parties.find(party => party.id === id).name;
  return <ol className="fs-steps m-0 flex list-none flex-col gap-1 p-0">
    {sequence.steps.map((step, index) => {
      const active = index === current;
      return <li key={step.title} className="m-0">
        <button type="button" onClick={() => onSelect(index)} aria-current={active ? 'step' : undefined}
          className={`fs-focus flex w-full cursor-pointer gap-3 rounded-[10px] border border-solid px-3 py-2.5 !pb-2.5 text-left font-inter transition-colors ${active ? 'border-ink-600 bg-ink-850' : 'border-transparent bg-transparent hover:bg-ink-900'}`}>
          <span className={`transition-opacity duration-300 ${index <= current ? '' : 'opacity-40'}`}><IconTile name={step.icon} /></span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <b className="text-[15px] font-semibold text-ink-100"><span className="font-fira text-xs font-normal text-agentic">{index + 1}</span> {step.title}</b>
            <span className="text-sm leading-snug text-ink-400">{step.detail}</span>
            <span className="break-words font-fira text-xs text-ink-400 lg:hidden">
              {name(step.from)}{step.from !== step.to && ` → ${name(step.to)}`}: {step.code}
            </span>
          </span>
        </button>
      </li>;
    })}
  </ol>;
}

export default function Sequence({ sequence }) {
  const { ref, state, dispatch } = usePlayback(sequence.steps.length);
  const { screen, aside } = sequence;
  const Screen = SCREENS[screen.kind];
  return <figure ref={ref} aria-label={sequence.title} className="m-0 flex flex-col gap-6 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="m-0 text-xl font-semibold text-ink-100">{sequence.title}</h3>
        <Controls state={state} dispatch={dispatch} label={sequence.title} />
      </div>
      <div className={`grid items-start gap-4 ${aside ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]' : ''}`}>
        <Screen screen={screen} step={state.step} steps={state.count} playing={state.playing} />
        {aside && <Aside aside={aside} step={state.step} />}
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <StepList sequence={sequence} current={state.step} onSelect={step => dispatch({ type: 'seek', step })} />
        <Lanes sequence={sequence} current={state.step} />
      </div>
      <figcaption className="border-0 border-t border-solid border-ink-700 pt-4 text-[15px] leading-relaxed text-ink-300">{sequence.result}</figcaption>
    </figure>;
}

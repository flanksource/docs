import React from 'react';
import { Icon, IconTile } from '../../marketing/icons';
import Tabs from '../../marketing/Tabs';
import Controls from '../explainer/Controls';
import usePlayback from '../explainer/usePlayback';
import { EARLIER, ENTRIES, HOLDERS, ROOTS, WITNESSES, follow, tamper } from './ledger-content.mjs';
import { edges, validateLedgerStory } from './ledger.mjs';

const STORIES = { follow, tamper };
const [LINE, VIOLET, GREEN, RED, MUTED, YELLOW] = ['#2A3346', '#B6A3FF', '#4ADE80', '#FB7457', '#8A94A7', '#FACC15'];
const KINDS = { request: '#FB923C', offer: YELLOW, release: VIOLET, use: '#38BDF8', result: GREEN };
const SEAL = {
  waiting: { color: YELLOW, icon: 'clock', witness: 'Not signed yet', text: 'Doesn’t count yet' },
  signed: { color: GREEN, icon: 'check', witness: 'Signed this root', text: 'Both witnesses signed' },
  refused: { color: RED, icon: 'bug', witness: 'Refuses to sign', text: 'Not what they signed before' },
};
const HOLDER = {
  copy: { color: LINE, label: 'Has a copy', icon: 'files' }, match: { color: GREEN, label: 'Copy matches', icon: 'check' },
  gave: { color: VIOLET, label: 'Gave a share', icon: 'lock' }, refused: { color: RED, label: 'Gives nothing', icon: 'bug' },
};

// The tree stands beside the rows and is as high as they are. Its last column is the root, which runs down to the checkpoint.
const EDGES = edges(ENTRIES.length);
const ROOT_X = 92;
const column = level => 4 + (level * (ROOT_X - 4)) / Math.log2(ENTRIES.length);
const TREE = 'w-14 sm:w-24';

function Tree({ step, change }) {
  const row = 100 / ENTRIES.length;
  const broken = step.tampered === 'changed';
  const bad = edge => broken && edge.first <= change.index && change.index <= edge.last;
  const color = edge => (edge.first >= step.size ? '#1C2332' : bad(edge) ? RED : VIOLET);
  const trunk = broken ? RED : VIOLET;
  // The path to a changed entry is drawn last, over the others.
  const ordered = [...EDGES].sort((a, b) => Number(Boolean(bad(a))) - Number(Boolean(bad(b))));
  return <div aria-hidden="true" className={`relative shrink-0 self-stretch ${TREE}`}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <g fill="none" strokeWidth="1.5">
        <path d={`M${ROOT_X} 0V50`} stroke={VIOLET} vectorEffect="non-scaling-stroke" />
        <path d={`M${ROOT_X} 50V100`} stroke={trunk} vectorEffect="non-scaling-stroke" />
        {ordered.map(edge => {
          const [x, next] = [column(edge.level), column(edge.level + 1)];
          return <path key={`${edge.level}-${edge.first}`} d={`M${x} ${edge.from * row}H${(x + next) / 2}V${edge.to * row}H${next}`}
            stroke={color(edge)} strokeWidth={bad(edge) ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" className="transition-colors duration-500" />;
        })}
      </g>
    </svg>
    {ordered.map(edge => <i key={`${edge.level}-${edge.first}`} className="absolute h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500"
      style={{ left: `${column(edge.level)}%`, top: `${edge.from * row}%`, backgroundColor: color(edge) }} />)}
    <i className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-solid border-ink-925" style={{ left: `${ROOT_X}%`, top: '50%', backgroundColor: trunk }} />
  </div>;
}

function Entry({ entry, index, step, fresh }) {
  const shown = index < step.size;
  const tampered = step.tampered && entry.tampered;
  // Without its content, an entry is only its audience and digest.
  const { icon, kind, by, detail } = step.tampered === 'withheld' && tampered ? { icon: 'search', kind: 'hidden', by: 'for Acme', detail: 'Left out by the server' } : entry;
  const color = tampered ? RED : KINDS[entry.kind];
  return <li aria-hidden={!shown} className="!m-0 !py-[3px]"><div className={`flex h-[52px] min-w-0 items-center gap-2.5 rounded-lg border border-solid px-2.5 transition-colors duration-500 ${fresh ? 'fs-pop' : ''}`}
    style={{ borderColor: !shown ? '#1C2332' : tampered ? RED : LINE, borderStyle: shown ? 'solid' : 'dashed', backgroundColor: tampered ? `${RED}18` : shown ? '#0B0E15' : 'transparent' }}>
    <span className={`font-fira text-xs ${shown ? 'text-ink-400' : 'text-ink-600'}`}>{EARLIER + index}</span>
    {shown && <>
      <Icon name={icon} size={17} color={color} className="!hidden sm:!block" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 items-baseline gap-2 leading-tight"><b className="font-fira text-xs font-medium" style={{ color }}>{kind}</b><span className="truncate text-[13px] font-semibold text-ink-100">{by}</span></span>
        <span className={`truncate text-xs leading-tight ${tampered ? '' : 'text-ink-400'}`} style={tampered ? { color: RED } : undefined}>{detail}</span>
      </span>
      <span className="hidden font-fira text-xs sm:block" style={{ color: step.tampered === 'changed' && tampered ? RED : MUTED }}>{entry.digest}</span>
    </>}
  </div></li>;
}

function Checkpoint({ step, root }) {
  const seal = SEAL[step.seal];
  return <div className="rounded-xl border border-solid bg-ink-900 p-3.5 transition-colors duration-500" style={{ borderColor: seal.color }}>
    <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px] !font-semibold !tracking-normal text-ink-100">{EARLIER + step.size} entries, one root
      <span className="font-fira text-xs font-normal" style={{ color: step.tampered === 'changed' ? RED : VIOLET }}>{root}…</span>
      <span className="text-[13px] font-normal sm:ml-auto" style={{ color: seal.color }}>{seal.text}</span>
    </p>
    <ul className="!m-0 !mt-3 grid list-none grid-cols-2 gap-2 !p-0">
      {WITNESSES.map(witness => <li key={witness.id} className="!m-0 flex min-w-0 items-center gap-2.5 rounded-lg border border-solid px-2.5 py-2 transition-colors duration-500" style={{ borderColor: `${seal.color}66`, backgroundColor: `${seal.color}12` }}>
        <Icon name={seal.icon} size={16} color={seal.color} />
        <span className="flex min-w-0 flex-col"><b className="text-[13px] font-semibold leading-tight text-ink-100">{witness.name}</b><span className="text-xs leading-tight text-ink-400">{seal.witness}</span></span>
      </li>)}
    </ul>
  </div>;
}

function Holders({ states = {} }) {
  return <div className="flex flex-col gap-2">
    <p className="m-0 !text-[13px] !font-normal !tracking-normal text-ink-400">Each holder keeps a copy, and decides for itself</p>
    <ul className="!m-0 grid list-none grid-cols-2 gap-2 !p-0 md:grid-cols-4">
      {HOLDERS.map(({ id, name, icon }) => {
        const state = HOLDER[states[id] || 'copy'];
        const plain = !states[id];
        return <li key={id} className="!m-0 flex min-w-0 items-center gap-2 rounded-lg border border-solid px-2.5 py-2 transition-colors duration-500" style={{ borderColor: state.color, backgroundColor: plain ? '#0B0E15' : `${state.color}14` }}>
          <Icon name={icon} size={16} />
          <span className="flex min-w-0 flex-col"><b className="text-[13px] font-semibold leading-tight text-ink-100">{name}</b><span className="whitespace-nowrap text-xs leading-tight" style={{ color: plain ? MUTED : state.color }}>{state.label}</span></span>
        </li>;
      })}
    </ul>
  </div>;
}

function Steps({ steps, current, onSelect }) {
  return <ol className="fs-steps !m-0 grid list-none content-start gap-1 !p-0 sm:grid-cols-2 xl:grid-cols-1">
    {steps.map((step, index) => <li key={step.title} className="m-0">
      <button type="button" onClick={() => onSelect(index)} aria-current={index === current ? 'step' : undefined}
        className={`fs-focus flex h-full w-full cursor-pointer gap-3 rounded-[10px] border border-solid px-3 py-2.5 !pb-2.5 text-left font-inter transition-colors ${index === current ? 'border-ink-600 bg-ink-850' : 'border-transparent bg-transparent hover:bg-ink-900'}`}>
        <IconTile name={step.icon} />
        <span className="flex min-w-0 flex-col gap-0.5">
          <b className="text-[15px] font-semibold text-ink-100"><span className="font-fira text-xs font-normal text-agentic">{index + 1}</span> {step.title}</b>
          <span className="text-sm leading-snug text-ink-400">{step.detail}</span>
        </span>
      </button>
    </li>)}
  </ol>;
}

export default function LedgerBoard({ story: id, className = 'my-8' }) {
  const story = STORIES[id];
  if (!story) throw new Error(`Unknown story "${id}"`);
  validateLedgerStory({ entries: ENTRIES, holders: HOLDERS }, story);
  const { ref, state, dispatch } = usePlayback(story.steps.length, 3600);
  const step = story.steps[state.step];
  const before = story.steps[state.step - 1]?.size || 0;
  const changed = step.tampered === 'changed' && story.change;
  const entries = ENTRIES.map((entry, index) => (index === story.change?.index ? { ...entry, ...(changed || {}), tampered: true } : entry));
  return <figure ref={ref} aria-label={story.title} className={`m-0 flex flex-col gap-5 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-4 font-inter tracking-normal md:p-6 ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="m-0 text-xl !font-semibold !tracking-normal text-ink-100">{story.title}</p>
      <Controls state={state} dispatch={dispatch} label={story.title} />
    </div>
    <div className="flex flex-col-reverse gap-5 xl:grid xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] xl:gap-6">
      <Steps steps={story.steps} current={state.step} onSelect={next => dispatch({ type: 'seek', step: next })} />
      <div className="flex min-w-0 flex-col xl:sticky xl:top-24 xl:self-start">
        <div className="flex h-9 items-center">
          <span className="min-w-0 flex-1 truncate text-[13px] text-ink-400"><span className="font-fira text-xs">0–{EARLIER - 1}</span>&ensp;Earlier entries, such as the policy</span>
          <span aria-hidden="true" className={`relative h-full shrink-0 ${TREE}`}><i className="absolute bottom-0 top-1/2 w-[1.5px] -translate-x-1/2" style={{ left: `${ROOT_X}%`, backgroundColor: VIOLET }} /><i className="absolute top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${ROOT_X}%`, backgroundColor: VIOLET }} /></span>
        </div>
        <div className="flex">
          <ol className="fs-steps !m-0 flex min-w-0 flex-1 list-none flex-col !p-0">
            {entries.map((entry, index) => <Entry key={EARLIER + index} entry={entry} index={index} step={step} fresh={state.playing && index >= before && index < step.size} />)}
          </ol>
          <Tree step={step} change={story.change} />
        </div>
        <span aria-hidden="true" className={`relative h-4 self-end ${TREE}`}><i className="absolute inset-y-0 w-[1.5px] -translate-x-1/2" style={{ left: `${ROOT_X}%`, backgroundColor: changed ? RED : VIOLET }} /></span>
        <div className="flex flex-col gap-4">
          <Checkpoint step={step} root={changed ? changed.root : ROOTS[step.size - 1]} />
          <Holders states={step.holders} />
        </div>
      </div>
    </div>
    <figcaption className="border-0 border-t border-solid border-ink-700 pt-4 text-[15px] leading-relaxed text-ink-300">{story.result}</figcaption>
  </figure>;
}

export function LedgerTabs() {
  return <Tabs label="What the ledger is for" items={Object.values(STORIES).map(({ id, label, icon }) => ({ id: `ledger-${id}`, label, icon, panel: <LedgerBoard story={id} className="" /> }))} />;
}

import React from 'react';
import { GoCheckCircleFill, GoCircle, GoDotFill } from 'react-icons/go';
import { Code } from '../../marketing/Screens';
import { Icon, shade, tint } from '../../marketing/icons';
import { jobStatus, visibleLines } from '../../marketing/shell.mjs';
import { TONES } from './timeline.mjs';

const CELL = { empty: 'rgb(var(--ink-700))', shared: shade(TONES.storage), changed: shade(TONES.private) };

function Legend({ items }) {
  return <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-400">
    {items.map(([color, label]) => <span key={label} className="flex items-center gap-1.5"><i aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: color }} />{label}</span>)}
  </p>;
}

function Panel({ icon, title, children }) {
  return <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-solid border-ink-600 bg-ink-900 p-4">
    <p className="m-0 flex items-center gap-2 text-sm font-semibold text-ink-100"><Icon name={icon} />{title}</p>
    {children}
  </div>;
}

function Volumes({ aside, step }) {
  const cell = (volume, index) => {
    if (step < aside.fillAt) return 'empty';
    return step >= aside.changeAt && volume.changed.includes(index) ? 'changed' : 'shared';
  };
  return <Panel icon="database" title={aside.title}>
    <div className="grid gap-4 sm:grid-cols-2">
      {aside.volumes.map(volume => <div key={volume.name} className="flex min-w-0 flex-col gap-2">
        <span className="flex items-baseline justify-between gap-2"><b className="font-fira text-[13px] font-medium text-ink-100">{volume.name}</b><span className="text-xs text-ink-400">{volume.size}</span></span>
        <div aria-hidden="true" className="grid grid-cols-10 gap-1">
          {Array.from({ length: 50 }, (_, index) => <i key={index} className="aspect-square rounded-[3px] transition-colors duration-500"
            style={{ backgroundColor: CELL[cell(volume, index)], transitionDelay: `${index * 10}ms` }} />)}
        </div>
      </div>)}
    </div>
    <p className="m-0 font-fira text-xs text-link">{aside.status[step]}</p>
    <Legend items={[[CELL.shared, 'Shared with the template'], [CELL.changed, 'Changed in this workspace']]} />
  </Panel>;
}

function Layers({ aside, step }) {
  return <Panel icon="layers" title={aside.title}>
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {aside.layers.map(layer => {
        const done = step >= layer.at;
        const tone = layer.have ? TONES.storage : TONES.proxy;
        const color = shade(tone);
        return <li key={layer.name} className={`m-0 flex items-center gap-2.5 rounded-lg border border-solid px-3 py-2 text-sm transition-opacity duration-500 ${step >= aside.listAt ? '' : 'opacity-20'}`}
          style={{ borderColor: done ? color : 'rgb(var(--ink-600))', backgroundColor: done ? tint(tone, 8) : 'transparent' }}>
          <Icon name={layer.icon} /><span className="text-ink-100">{layer.name}</span>
          <span className={`ml-auto font-fira text-xs ${done ? '' : 'invisible'}`} style={{ color }}>{layer.have ? 'on disk' : 'pulled'}</span>
        </li>;
      })}
    </ul>
  </Panel>;
}

const STATUS = { waiting: [GoCircle, '#9198A1'], running: [GoDotFill, '#D29922'], done: [GoCheckCircleFill, '#3FB950'] };

function Status({ value, size }) {
  const [Glyph, color] = STATUS[value];
  return <Glyph size={size} color={color} className="shrink-0" role="img" aria-label={value} />;
}

function Job({ aside, step }) {
  const { steps, log = [] } = aside;
  const finished = steps.every(item => jobStatus(item, step) === 'done');
  return <div className="fs-screen min-w-0 overflow-hidden rounded-xl border border-solid border-[#30363D] bg-[#0D1117]">
    <p className="m-0 flex items-center gap-2.5 border-0 border-b border-solid border-[#30363D] px-4 py-2.5 text-sm font-semibold text-[#E6EDF3]"><Status value={finished ? 'done' : 'running'} size={16} />{aside.title}</p>
    <ul className="m-0 flex list-none flex-col gap-1 p-3">
      {steps.map(item => <li key={item.name} className="m-0 flex items-center gap-2 py-1 text-[13px] text-[#E6EDF3]"><Status value={jobStatus(item, step)} size={14} />{item.name}</li>)}
    </ul>
    {log.length > 0 && <pre tabIndex={0} aria-label="Example job log" className="fs-focus m-0 overflow-x-auto whitespace-pre rounded-none border-0 border-t border-solid border-[#30363D] bg-[#010409] px-4 py-3 font-fira text-xs leading-5 text-[#9198A1]"
      style={{ minHeight: `calc(${log.length} * 1.25rem + 1.5rem)` }}>
      {visibleLines(log, step).map((line, index) => <div key={line.out}><span className="select-none text-[#6E7681]">{index + 1}  </span>{line.out}</div>)}
    </pre>}
  </div>;
}

function Source({ aside }) {
  return <div className="fs-screen [--fs-lift:1.13] min-w-0 overflow-hidden rounded-xl border border-solid border-ink-600 bg-[#1E1E1E]">
    <p className="m-0 flex items-center gap-2 border-0 border-b border-solid border-[#454545] bg-[#252526] px-4 py-2.5 font-fira text-xs text-[#CCCCCC]"><Icon name={aside.icon} size={14} />{aside.title}</p>
    <Code code={aside.code.join('\n')} language={aside.language} changed={aside.changed} className="py-3" />
  </div>;
}

function Tree({ aside, step }) {
  return <Panel icon="tree" title={aside.title}>
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {aside.nodes.map((node, index) => <li key={index} className={`m-0 flex min-w-0 items-center gap-2 text-sm transition-opacity duration-500 ${step >= (node.at || 0) ? '' : 'opacity-20'}`} style={{ paddingLeft: node.depth * 18 }}>
        <Icon name={node.icon} size={15} /><span className="text-ink-100">{node.title}</span>
        {node.value && <span className="ml-auto text-right font-fira text-xs text-ink-400">{node.value}</span>}
      </li>)}
    </ul>
    {aside.caption && <p className="m-0 text-xs leading-relaxed text-ink-400">{aside.caption}</p>}
  </Panel>;
}

function Images({ aside, step }) {
  return <Panel icon={aside.icon} title={aside.title}>
    <div className="flex flex-wrap items-start gap-3">
      {aside.images.map(image => <img key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height}
        className={`h-auto rounded-md border border-solid border-ink-600 transition-opacity duration-700 ${step >= image.at ? '' : 'opacity-10'}`} style={{ width: image.show }} />)}
    </div>
    {aside.caption && <p className="m-0 text-xs leading-relaxed text-ink-400">{aside.caption}</p>}
  </Panel>;
}

const ASIDES = { volumes: Volumes, layers: Layers, job: Job, code: Source, tree: Tree, images: Images };

export default function Aside({ aside, step }) {
  const View = ASIDES[aside.kind];
  if (!View) throw new Error(`Unknown aside "${aside.kind}", expected one of ${Object.keys(ASIDES).join(', ')}`);
  return <View aside={aside} step={step} />;
}

export function UsageBars({ usage }) {
  const largest = Math.max(...usage.rows.map(row => row.gb));
  return <figure className="m-0 flex flex-col gap-5 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-4 md:p-6">
    <h3 className="m-0 flex items-center gap-2.5 text-xl font-semibold text-ink-100"><Icon name="graph" size={20} />{usage.title}</h3>
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {usage.rows.map(row => <li key={row.name} className="m-0 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 md:grid-cols-[230px_minmax(0,1fr)_64px]">
        <span className="flex min-w-0 items-center gap-2 font-fira text-[13px] text-ink-100"><Icon name={row.icon} color={row.color} /><span className="truncate">{row.name}</span></span>
        <span className="text-right font-fira text-[13px] text-ink-300 md:order-3">{row.gb}G</span>
        <span aria-hidden="true" className="col-span-2 h-3 overflow-hidden rounded-r bg-ink-850 md:col-span-1"><i className="block h-full rounded-r" style={{ width: `${(row.gb / largest) * 100}%`, backgroundColor: shade(row.color) }} /></span>
      </li>)}
    </ul>
    <figcaption className="text-sm leading-relaxed text-ink-400">{usage.caption}</figcaption>
  </figure>;
}

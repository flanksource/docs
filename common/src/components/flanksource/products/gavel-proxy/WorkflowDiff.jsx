import React from 'react';
import { Yaml } from '../../marketing/Screens';
import { Icon, IconTile } from '../../marketing/icons';
import usePlayback from '../explainer/usePlayback';
import JobRun from './JobRun';

const CHANGE = {
  remove: { sign: '−', name: 'Removed: ', className: 'fs-removed bg-[#1A0F0E] text-[#FFB4A3]' },
  add: { sign: '+', name: 'Added: ', className: 'bg-[#0C1A15] text-[#A7F3D0]' },
};

function Panel({ file, workflow, settled }) {
  const changed = workflow.lines.filter(([, change]) => change).length;
  const verb = workflow.lines.some(([, change]) => change === 'remove') ? 'to delete' : 'new or changed';
  return <section aria-label={`${workflow.label}: ${workflow.title}`} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-solid border-ink-700 bg-ink-925">
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-0 border-b border-solid border-ink-700 px-5 py-4">
      <h3 className="m-0 text-lg font-semibold text-ink-100"><span className="font-normal text-ink-400">{workflow.label}:</span> {workflow.title}</h3>
      <span className="font-fira text-xs text-ink-400">{changed} lines {verb}</span>
    </div>
    <p className="m-0 flex items-center gap-2 border-0 border-b border-solid border-ink-700 bg-ink-900 px-5 py-2 font-fira text-xs text-ink-300"><Icon name="actions" size={14} />{file}</p>
    <pre tabIndex={0} aria-label={`${workflow.label}: ${file}`} className={`fs-focus m-0 overflow-x-auto rounded-none bg-transparent py-4 font-fira text-[12.5px] leading-[1.65] ${settled ? 'fs-settled' : ''}`}>
      <code className="block w-max min-w-full border-0 bg-transparent p-0">
        {workflow.lines.map(([text, change], index) => {
          const style = CHANGE[change];
          return <span key={index} className={`block px-5 ${style ? style.className : 'text-ink-300'}`}>
            <span aria-hidden="true" className="inline-block w-5 select-none">{style?.sign}</span>
            {style && <span className="sr-only">{style.name}</span>}
            {text.match(/^ */)[0]}<Yaml text={text.trimStart()} />
          </span>;
        })}
      </code>
    </pre>
  </section>;
}

export default function WorkflowDiff({ workflow }) {
  const { ref, state } = usePlayback(2, 700);
  return <div className="flex flex-col gap-8">
    <div ref={ref} className="grid items-start gap-5 lg:grid-cols-2">
      {[workflow.before, workflow.after].map(side => <div key={side.label} className="flex min-w-0 flex-col gap-4">
        <Panel file={workflow.file} workflow={side} settled={state.step === 1} />
        <JobRun job={side.job} settled={state.step === 1} />
      </div>)}
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {workflow.gains.map(gain => <div key={gain.title} className="flex flex-col gap-1.5">
        <h3 className="m-0 flex items-center gap-2.5 text-base font-semibold text-ink-100"><IconTile name={gain.icon} />{gain.title}</h3>
        <p className="m-0 text-[15px] leading-relaxed text-ink-400">{gain.body}</p>
      </div>)}
    </div>
    <p className="m-0 max-w-4xl text-sm leading-relaxed text-ink-400"><b className="font-semibold text-ink-300">What you need. </b>{workflow.needs}</p>
  </div>;
}

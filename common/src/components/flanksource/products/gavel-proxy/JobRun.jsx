import React from 'react';
import { GoCheckCircleFill, GoChevronRight } from 'react-icons/go';

// Looks like a job page on GitHub. It leaves out durations because no run has been timed.
export default function JobRun({ job, settled }) {
  return <div className="fs-screen overflow-hidden rounded-xl border border-solid border-[#30363D] bg-[#0D1117]">
    <div className="flex items-center gap-2.5 border-0 border-b border-solid border-[#30363D] px-4 py-3">
      <GoCheckCircleFill size={16} color="#3FB950" aria-hidden="true" />
      <b className="text-sm font-semibold text-[#E6EDF3]">test</b>
      <span className="ml-auto text-xs text-[#9198A1]">{job.length} steps</span>
    </div>
    <ol className={`fs-steps m-0 block list-none p-2 ${settled ? 'fs-settled' : ''}`}>
      {job.map(([name, change]) => <li key={name} className="m-0">
        <span className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] ${change === 'remove' ? 'fs-removed text-[#FFB4A3]' : change === 'add' ? 'text-[#A7F3D0]' : 'text-[#E6EDF3]'}`}>
          <GoChevronRight size={14} color="#9198A1" className="shrink-0" aria-hidden="true" />
          <GoCheckCircleFill size={14} color="#9198A1" className="shrink-0" aria-hidden="true" />
          <span className="fs-line min-w-0 truncate">{name}</span>
          {change && <span className="ml-auto shrink-0 font-fira text-xs">{change === 'remove' ? 'gone' : 'new'}</span>}
        </span>
      </li>)}
    </ol>
  </div>;
}

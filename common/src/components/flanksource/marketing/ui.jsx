import SiteLink from '../SiteLink';
import React from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import content from './content.json';

export const ACCENTS = {
  ide: { text: 'text-ide', topBorder: 'border-t-ide', hover: 'hover:text-ide-soft' },
  agentic: { text: 'text-agentic', topBorder: 'border-t-agentic', hover: 'hover:text-white' },
  idp: { text: 'text-idp', topBorder: 'border-t-idp', hover: 'hover:text-white' },
  neutral: { text: 'text-ink-500', topBorder: 'border-t-ink-600', hover: 'hover:text-white' },
};

export function accent(name) {
  const value = ACCENTS[name];
  if (!value) throw new Error(`Unknown accent "${name}", expected one of ${Object.keys(ACCENTS).join(', ')}`);
  return value;
}

export function product(id) {
  const value = content.products[id];
  if (!value) throw new Error(`Unknown product "${id}" in marketing/content.json`);
  return value;
}

export function isExternal(href) {
  return /^https?:\/\//.test(href);
}

export function Eyebrow({ tone = 'ide', className = '', children }) {
  return <p className={`m-0 font-fira text-[13px] ${accent(tone).text} ${className}`}>{children}</p>;
}

export function Section({ id, grid = false, className = '', innerClassName = '', children }) {
  const brokenLinks = useBrokenLinks();
  if (id) brokenLinks.collectAnchor(id);
  return <section id={id} className={`border-0 border-b border-solid border-ink-line ${grid ? 'fs-grid' : ''} ${className}`}>
    <div className={`mx-auto max-w-[1240px] px-6 py-20 md:py-28 ${innerClassName}`}>{children}</div>
  </section>;
}

export function Heading({ as: Tag = 'h2', className = '', children }) {
  return <Tag className={`m-0 text-[32px] font-semibold leading-[1.1] tracking-[-0.035em] text-ink-100 md:text-[46px] ${className}`}>{children}</Tag>;
}

const BUTTONS = {
  primary: 'bg-ink-100 text-ink-950 font-semibold hover:bg-white hover:text-ink-950',
  secondary: 'border border-solid border-ink-600 bg-ink-900 text-ink-100 hover:border-ink-500 hover:text-white',
};

export function ButtonLink({ href, variant = 'primary', size = 'lg', onClick, children }) {
  const sizing = size === 'sm' ? 'px-4 py-2.5 text-sm rounded-lg' : 'px-[22px] py-3.5 text-base rounded-[10px]';
  return <SiteLink href={href} onClick={onClick} className={`inline-flex items-center no-underline transition-colors ${sizing} ${BUTTONS[variant]}`}
    {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</SiteLink>;
}

export function Logo({ src, size = 28, alt = '' }) {
  return <img src={src} alt={alt} width={size} height={size} className="block shrink-0" style={{ width: size, height: size }} />;
}

export function Command({ children }) {
  return <div className="overflow-x-auto whitespace-nowrap rounded-lg border border-solid border-ink-700 bg-ink-950 px-3 py-2.5 font-fira text-[13px] text-ink-300">
    <span className="text-ink-500" aria-hidden="true">$ </span>{children}
  </div>;
}

function TraceRow({ label, detail, failed = false }) {
  return <div className={`flex items-center justify-between gap-3 rounded-md px-2.5 py-2 ${failed ? 'border border-solid border-[#4A2A26] bg-[#1A0F0E] text-[#FFB4A3]' : 'text-ink-300'}`}>
    <span>{label}</span><span className={`font-fira text-xs ${failed ? '' : 'text-ink-500'}`}>{detail}</span>
  </div>;
}

function PanelLabel({ children }) {
  return <p className="m-0 mb-1 font-fira text-[11px] uppercase tracking-[0.08em] text-ink-500">{children}</p>;
}

export function OipaMock({ rounded = 'rounded-t-2xl border-b-0' }) {
  return <figure aria-label="Mission Control for OIPA: a value trace, a failing domain test and an agent's verified change"
    className={`m-0 w-full overflow-hidden border border-solid border-ide-line bg-ink-925 text-left ${rounded}`}>
    <div className="flex items-center gap-2 border-0 border-b border-solid border-ink-700 px-4 py-3" aria-hidden="true">
      <i className="h-2.5 w-2.5 rounded-full bg-ink-600" /><i className="h-2.5 w-2.5 rounded-full bg-ink-600" /><i className="h-2.5 w-2.5 rounded-full bg-ink-600" />
      <span className="ml-4 truncate font-fira text-xs text-ink-500">mission-control / oipa / uat / policy 4471-A / activity: Premium Recalc</span>
    </div>
    <div className="flex flex-wrap text-sm">
      <div className="flex min-w-0 flex-[1_1_230px] flex-col gap-1.5 border-0 border-solid border-ink-700 p-[18px] md:border-r">
        <PanelLabel>Trace · where did this value come from?</PanelLabel>
        <TraceRow label="Policy input" detail="salary · date" />
        <TraceRow label="Effective rule" detail="plan override" />
        <TraceRow label="MathVariable" detail="Premium ✗" failed />
        <TraceRow label="CopyBook" detail="RateTable" />
        <TraceRow label="SQL" detail="AsPolicy · 38 ms" />
      </div>
      <div className="flex min-w-0 flex-[2_1_420px] flex-col gap-3 border-0 border-solid border-ink-700 px-[22px] py-[18px] md:border-r">
        <PanelLabel>Domain test · premium-recalc.test.yaml</PanelLabel>
        <div className="rounded-lg border border-solid border-ink-700 bg-ink-950 px-4 py-3.5 font-fira text-[13px] leading-[1.75] text-ink-300">
          <div><span className="text-ide">given</span> policy with salary 42,000 effective 2027-01-01</div>
          <div><span className="text-ide">when</span> activity Premium Recalc runs</div>
          <div><span className="text-ide">then</span> MathVariable Premium = <span className="text-ink-100">[EXPECTED]</span></div>
          <div className="mt-1.5 text-[#FB7457]">✗ got [ACTUAL] · rule override at plan level</div>
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2.5 p-[18px]">
        <PanelLabel>Agent · scoped to UAT</PanelLabel>
        <p className="m-0 rounded-lg border border-solid border-ink-700 px-3 py-2.5 leading-normal text-ink-300">Found the plan override that replaces the rate lookup. Proposed change in a Git sandbox.</p>
        <p className="m-0 rounded-lg border border-solid border-[#1F3D33] bg-[#0C1A15] px-3 py-2.5 text-[#A7F3D0]">✓ Domain test passes<br />✓ AI review: 0 findings</p>
      </div>
    </div>
  </figure>;
}

export function FlowNode({ title, text, label, focus = false, dashed = false, className = '' }) {
  const tone = focus ? 'border-ide bg-ide-deep' : 'border-ide-line bg-[#0B0F1E]';
  return <div className={`flex min-w-0 flex-col gap-1 rounded-[10px] border border-solid px-4 py-3.5 ${dashed ? 'border-dashed' : ''} ${tone} ${className}`}>
    {label && <span className="font-fira text-[11px] text-ide">{label}</span>}
    <b className="font-semibold text-ink-100">{title}</b>
    <span className={`text-xs ${focus ? 'text-ink-300' : 'text-ink-400'}`}>{text}</span>
  </div>;
}

export function Flow({ nodes }) {
  return <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:gap-0">
    {nodes.map(node => <React.Fragment key={node.title}>
      <FlowNode className="lg:flex-1" {...node} />
      {node.edge && <span className="self-center whitespace-nowrap px-1.5 font-fira text-[11px] text-ide">
        {node.edge} <span className="hidden lg:inline">→</span><span className="lg:hidden">↓</span>
      </span>}
    </React.Fragment>)}
  </div>;
}

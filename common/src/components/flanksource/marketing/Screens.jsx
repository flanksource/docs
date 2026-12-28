import React from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { VscAccount, VscChevronDown, VscClose, VscDebugAlt, VscError, VscExtensions, VscFiles, VscGear, VscRemote, VscSearch, VscSourceControl, VscSplitHorizontal, VscTerminal, VscTrash, VscWarning } from 'react-icons/vsc';
import { Icon } from './icons';
import { shellTokens, tallest, visibleLines, yamlTokens } from './shell.mjs';

const WORD = { env: 'text-[#F0ABFC]', program: 'font-medium text-[#86EFAC]', flag: 'text-[#7DD3FC]', string: 'text-[#FCD34D]', plain: 'text-ink-100' };
const INK = {
  plain: 'text-ink-300', bright: 'text-ink-100', dim: 'text-ink-400', green: 'text-[#4ADE80]', red: 'text-[#FB7457]', yellow: 'text-[#FCD34D]',
  blue: 'text-[#60A5FA]', cyan: 'text-[#22D3EE]', violet: 'text-[#C4B5FD]', orange: 'text-[#FB923C]',
};

function ink(name) {
  if (!INK[name]) throw new Error(`Unknown terminal colour "${name}", expected one of ${Object.keys(INK).join(', ')}`);
  return INK[name];
}

function Prompt({ line, folder, branch }) {
  if (line.guest) return <span className="text-[#C4B5FD]">{line.guest} </span>;
  return <><span className="text-[#22D3EE]">{folder}</span>{branch && <span className="text-ink-400"> git:(<span className="text-[#FB7185]">{branch}</span>)</span>}<span className="text-[#4ADE80]"> ❯ </span></>;
}

function Line({ line, screen, animate, last }) {
  const caret = last && <i aria-hidden="true" className="fs-caret" />;
  if (line.cmd !== undefined) {
    return <div className="min-h-6"><Prompt line={line} folder={screen.folder} branch={screen.branch} />
      <span className={animate ? 'fs-type' : ''}>{shellTokens(line.cmd).map(([kind, text], index) => <span key={index} className={WORD[kind]}>{text}</span>)}</span>{caret}
    </div>;
  }
  const parts = typeof line.out === 'string' ? [['plain', line.out]] : line.out;
  return <div className={`min-h-6 ${animate ? 'fs-appear' : ''}`}>{parts.map(([color, text], index) => <span key={index} className={ink(color)}>{text}</span>)}{caret}</div>;
}

export function TerminalLines({ screen, step, steps, playing = false, className = '' }) {
  const lines = visibleLines(screen.lines, step);
  return <pre tabIndex={0} aria-label={`${screen.title}, example output`} className={`fs-focus m-0 overflow-x-auto whitespace-pre rounded-none bg-transparent font-fira text-[13px] leading-6 ${className}`}
    style={{ minHeight: `calc(${tallest(screen.lines, steps)} * 1.5rem + 2rem)` }}>
    {lines.map((line, index) => <Line key={screen.lines.indexOf(line)} line={line} screen={screen} last={index === lines.length - 1} animate={playing && (line.at || 0) === step} />)}
  </pre>;
}

function Lights() {
  return <span className="fs-keep flex gap-2" aria-hidden="true">
    {['#FF5F57', '#FEBC2E', '#28C840'].map(color => <i key={color} className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />)}
  </span>;
}

export function Terminal({ screen, step = 0, steps = 1, playing }) {
  return <div className="fs-screen min-w-0 overflow-hidden rounded-xl border border-solid border-ink-600 bg-[#0B0E14] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]">
    <div className="flex items-center gap-3 border-0 border-b border-solid border-ink-700 bg-[#161B26] px-4 py-2.5">
      <Lights />
      <span className="flex min-w-0 items-center gap-2 truncate font-fira text-xs text-ink-300"><Icon name={screen.icon} size={14} />{screen.title}</span>
    </div>
    <TerminalLines {...{ screen, step, steps, playing }} className="p-4" />
  </div>;
}

const YAML = { key: 'text-[#7DD3FC]', value: 'text-ink-100', string: 'text-[#FCD34D]', expression: 'text-[#D8B4FE]', mark: 'text-ink-400' };

export function Yaml({ text }) {
  return <span className="fs-line">{yamlTokens(text).map(([kind, part], index) => <span key={index} className={YAML[kind]}>{part}</span>)}</span>;
}

// Marks the workflow lines that are running at this step.
export function Workflow({ screen, step }) {
  return <div className="fs-screen min-w-0 overflow-hidden rounded-xl border border-solid border-ink-600 bg-[#0B0E14]">
    <p className="m-0 flex items-center gap-2 border-0 border-b border-solid border-ink-700 bg-[#161B26] px-4 py-2.5 font-fira text-xs text-ink-300"><Icon name="actions" size={14} />{screen.title}</p>
    <pre tabIndex={0} aria-label={`${screen.title}, example workflow`} className="fs-focus m-0 overflow-x-auto rounded-none bg-transparent py-4 font-fira text-[13px] leading-6">
      <code className="block w-max min-w-full border-0 bg-transparent p-0">
        {screen.yaml.map(([text, from, to = from], index) => <span key={index} className={`block border-0 border-l-[3px] border-solid pl-3 pr-4 transition-colors duration-300 ${step >= from && step <= to ? 'border-l-agentic bg-[#1D1712]' : 'border-l-transparent'}`}><Yaml text={text} /></span>)}
      </code>
    </pre>
  </div>;
}

const ROW = {
  info: { icon: null, label: '', color: '#2A3346' }, ok: { icon: 'check', label: 'Passed: ', color: '#4ADE80' }, bad: { icon: 'bug', label: 'Problem: ', color: '#FB7457' },
  run: { icon: 'sync', label: 'Running: ', color: '#38BDF8' },
};

// The number a story follows from screen to screen.
export function Chip({ children }) {
  return <span className="fs-keep inline-block whitespace-nowrap rounded-md bg-[#2652D9] px-2 py-0.5 font-fira text-sm font-medium text-white">{children}</span>;
}

// A list of findings that fills in as the steps play. Later rows keep their space, so the page does not move.
export function Board({ screen, step, playing }) {
  return <div className="fs-screen min-w-0 overflow-hidden rounded-xl border border-solid border-ide-line bg-[#0B0E14] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]">
    <div className="flex items-center gap-3 border-0 border-b border-solid border-ink-700 bg-[#161B26] px-4 py-2.5">
      <Lights /><span className="flex min-w-0 items-center gap-2 truncate font-fira text-xs text-ink-300"><Icon name={screen.icon} size={14} />{screen.title}</span>
    </div>
    <ul className="m-0 flex list-none flex-col gap-2 p-4">
      {screen.rows.map(row => {
        const at = row.at || 0;
        const state = ROW[row.state === 'run' && step > at ? 'info' : row.state];
        if (!state) throw new Error(`Unknown row state "${row.state}", expected one of ${Object.keys(ROW).join(', ')}`);
        return <li key={row.title} className={`m-0 flex items-center gap-3 rounded-lg border border-solid px-3 py-2.5 ${step >= at ? '' : 'invisible'} ${playing && step === at ? 'fs-pop' : ''}`} style={{ borderColor: `${state.color}80`, backgroundColor: `${state.color}12` }}>
          <Icon name={row.icon} size={18} />
          <span className="flex min-w-0 flex-col"><span className="text-sm font-medium text-ink-100">{state.label && <span className="sr-only">{state.label}</span>}{row.title}</span><span className="text-[13px] text-ink-400">{row.detail}</span></span>
          <span className="ml-auto flex shrink-0 items-center gap-2.5">{row.value && <Chip>{row.value}</Chip>}{state.icon && state.icon !== row.icon && <Icon name={state.icon} color={state.color} />}</span>
        </li>;
      })}
    </ul>
  </div>;
}

// A page under review in Chrome: someone comments on it, and the missing button appears once it is fixed.
export function Browser({ screen, step }) {
  const commented = step >= screen.commentAt;
  const fixed = step >= screen.fixedAt;
  return <div className="fs-screen [--fs-lift:1.13] min-w-0 overflow-hidden rounded-xl border border-solid border-[#454746] bg-[#1F1F1F] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]">
    <div className="flex items-center gap-4 px-4 pt-2.5"><Lights /><span className="flex items-center gap-2 rounded-t-lg bg-[#3C3C3C] px-4 py-2 text-xs text-[#E3E3E3]"><Icon name="chrome" size={13} />{screen.tab}</span></div>
    <div className="bg-[#3C3C3C] px-4 py-2"><p className="m-0 truncate rounded-full bg-[#282828] px-4 py-1.5 text-xs text-[#C7C7C7]">{screen.url}</p></div>
    <div className="fs-keep flex flex-col gap-4 bg-[#F8FAFC] p-5 text-slate-900 md:p-7">
      <b className="text-lg">{screen.heading}</b>
      {screen.fields.map(([label, value]) => <div key={label} className="flex max-w-md flex-col gap-1 text-sm"><span className="text-slate-600">{label}</span><span className="rounded-md border border-solid border-slate-300 bg-white px-3 py-2">{value}</span></div>)}
      <div className="flex flex-wrap items-start gap-4">
        <span className={`rounded-md border-2 px-5 py-2 text-sm font-semibold transition-colors duration-500 ${fixed ? 'border-solid border-blue-700 bg-blue-700 text-white' : 'border-dashed border-orange-500 bg-orange-50 text-orange-800'}`}>{fixed ? screen.button : screen.missing}</span>
        <span className={`flex max-w-xs flex-col gap-1 rounded-lg border border-solid border-slate-300 bg-white p-3 text-sm shadow-lg transition-opacity duration-500 ${commented ? '' : 'opacity-0'}`}>
          <span className="flex items-center gap-2 font-semibold"><Icon name="comment" size={14} color="#C2410C" />{screen.author}</span><span>{screen.comment}</span>
          <span className="text-xs font-semibold text-slate-600">{screen.status[step]}</span>
        </span>
      </div>
    </div>
  </div>;
}

// Prism names some tokens after Tailwind classes, such as "table", so only its colours are used.
export function Code({ code, language, changed = [], focus, className = '' }) {
  const focused = line => focus && line >= focus[0] && line <= focus[1];
  return <Highlight code={code} language={language} theme={themes.vsDark}>
    {({ tokens, getTokenProps }) => <pre tabIndex={0} aria-label="Example source" className={`fs-focus m-0 overflow-x-auto rounded-none bg-transparent font-fira text-[13px] leading-[1.6] ${className}`}>
      <div className="w-max min-w-full">{tokens.map((line, index) => <div key={index} className={`flex transition-colors duration-300 ${focused(index + 1) ? 'bg-[#2EA3F2]/20' : ''}`}>
        <span aria-hidden="true" className={`w-11 shrink-0 select-none border-0 border-r-[3px] border-solid pr-3 text-right ${changed.includes(index + 1) ? 'border-r-[#2EA3F2] text-[#CCCCCC]' : 'border-r-transparent text-[#858585]'}`}>{index + 1}</span>
        <span className="whitespace-pre pl-3 pr-4">{language === 'yaml' ? <Yaml text={line.map(token => token.content).join('')} /> : line.map((token, at) => {
          const { style, children } = getTokenProps({ token });
          return <span key={at} style={style}>{children}</span>;
        })}</span>
      </div>)}</div>
    </pre>}
  </Highlight>;
}

const ACTIVITY = [VscFiles, VscSearch, VscSourceControl, VscDebugAlt, VscExtensions];

function ActivityBar({ changes }) {
  return <div aria-hidden="true" className="hidden w-12 shrink-0 flex-col items-center gap-5 bg-[#333333] py-3 text-[#9D9D9D] md:flex">
    {ACTIVITY.map((Glyph, index) => <span key={index} className={`relative flex w-full justify-center ${index === 0 ? 'text-white' : ''}`}>
      {index === 0 && <i className="absolute -bottom-1 -top-1 left-0 w-0.5 bg-white" />}
      <Glyph size={22} />
      {index === 2 && changes > 0 && <b className="absolute -bottom-1.5 right-1.5 rounded-full bg-[#007ACC] px-1 text-[9px] leading-[14px] text-white">{changes}</b>}
    </span>)}
    <span className="mt-auto flex flex-col gap-4"><VscAccount size={22} /><VscGear size={22} /></span>
  </div>;
}

function Explorer({ screen }) {
  return <div className="hidden w-52 shrink-0 bg-[#252526] py-2 text-[13px] text-[#CCCCCC] lg:block">
    <p className="m-0 px-4 pb-2 text-[11px] tracking-wide text-[#BBBBBB]">EXPLORER</p>
    <p className="m-0 flex items-center gap-1 px-1.5 pb-1 text-[11px] font-bold"><VscChevronDown aria-hidden="true" />{screen.project}</p>
    {screen.files.map(file => <div key={file.name} className={`flex items-center gap-1.5 py-[3px] pr-3 ${file.open ? 'bg-[#37373D]' : ''}`} style={{ paddingLeft: 14 + file.depth * 12 }}>
      <Icon name={file.icon} size={14} />
      <span className={`truncate ${file.changed ? 'text-[#E2C08D]' : ''}`}>{file.name}</span>
      {file.changed && <span className="ml-auto text-[#E2C08D]">M</span>}
    </div>)}
  </div>;
}

export function Vscode({ screen, step, steps, playing }) {
  return <div className="fs-screen [--fs-lift:1.13] flex min-w-0 flex-col overflow-hidden rounded-xl border border-solid border-[#454545] bg-[#1E1E1E] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)]">
    <div className="flex items-center gap-3 bg-[#3C3C3C] px-4 py-2.5">
      <Lights />
      <span className="mx-auto flex min-w-0 items-center gap-2 truncate text-xs text-[#CCCCCC]"><Icon name="vscode" size={14} />{screen.title}</span>
    </div>
    <div className="flex min-w-0">
      <ActivityBar changes={screen.files.filter(file => file.changed).length} />
      <Explorer screen={screen} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex bg-[#252526] text-[13px]">
          <span className={`flex items-center gap-2 border-0 border-t border-solid border-t-[#007ACC] bg-[#1E1E1E] px-3 py-2 ${screen.changed.length ? 'text-[#E2C08D]' : 'text-white'}`}><Icon name={screen.fileIcon} size={15} />{screen.file}{screen.changed.length > 0 && <span>M</span>}<VscClose aria-hidden="true" className="text-[#CCCCCC]" /></span>
        </div>
        <p className="m-0 truncate px-4 py-1 text-xs text-[#A9A9A9]">{screen.path}</p>
        <Code code={screen.code.join('\n')} language={screen.language} changed={screen.changed} focus={screen.focus?.[step]} className="pb-3" />
        <div className="border-0 border-t border-solid border-[#454545]">
          <div className="flex items-center gap-5 px-4 pt-2 text-[11px] tracking-wide text-[#A9A9A9]">
            <span className="hidden sm:inline">PROBLEMS</span><span className="hidden sm:inline">OUTPUT</span>
            <span className="border-0 border-b border-solid border-[#E7E7E7] pb-1 text-[#E7E7E7]">TERMINAL</span>
            <span aria-hidden="true" className="ml-auto flex items-center gap-3"><VscTerminal size={14} />zsh<VscSplitHorizontal size={14} /><VscTrash size={14} /></span>
          </div>
          <TerminalLines {...{ screen, step, steps, playing }} className="px-4 py-3" />
        </div>
      </div>
    </div>
    <div className="fs-keep flex items-center gap-4 bg-[#007ACC] pr-3 text-xs text-white">
      <span aria-hidden="true" className="flex bg-[#16825D] px-2.5 py-1.5"><VscRemote size={13} /></span>
      <span className="flex items-center gap-1"><VscSourceControl size={13} aria-hidden="true" />{screen.branch}{screen.changed.length > 0 && '*'}</span>
      <span aria-hidden="true" className="flex items-center gap-1"><VscError size={13} />0<VscWarning size={13} className="ml-1" />0</span>
      <span className="ml-auto hidden sm:inline">Tab Size: 4</span><span className="hidden sm:inline">UTF-8</span><span>{screen.mode}</span>
    </div>
  </div>;
}

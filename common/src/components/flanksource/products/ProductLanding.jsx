import React from 'react';
import SiteShell from '../marketing/SiteShell';
import DiagramFrame from '../marketing/DiagramFrame';
import { Terminal as Screen } from '../marketing/Screens';
import { Icon, IconTile } from '../marketing/icons';
import { ButtonLink, Command, Eyebrow, Heading, Section, accent } from '../marketing/ui';
import Gateway from './Gateway';
import { softwareData } from '../structuredData.mjs';
import content from './content.json';

const AREA = {
  gavel: { tone: 'agentic', label: 'Agentic delivery' },
  'gavel-proxy': { tone: 'agentic', label: 'Agentic delivery' },
  'gavel-cache': { tone: 'agentic', label: 'Agentic delivery' },
  captain: { tone: 'agentic', label: 'Agentic delivery' },
  uir: { tone: 'ide', label: 'Software Factory' },
  facet: { tone: 'ide', label: 'Software Factory' },
  'sqlglot-go': { tone: 'ide', label: 'Software Factory' },
  telltale: { tone: 'ide', label: 'Software Factory' },
  clicky: { tone: 'ide', label: 'Software Factory' },
  gomplate: { tone: 'neutral', label: 'Developer tools' },
  deps: { tone: 'neutral', label: 'Developer tools' },
};

const KIND_STYLE = {
  test: 'text-[#86EFAC] border-[#1F3D33]',
  lint: 'text-agentic border-[#4A3426]',
  fixture: 'text-ide-soft border-ide-line',
};

const LINE_STYLE = { note: 'text-ink-500', cmd: 'text-ink-100', out: 'text-[#86EFAC]' };

function area(id) {
  const value = AREA[id];
  if (!value) throw new Error(`No product area for "${id}"; add it to AREA in ProductLanding.jsx`);
  return value;
}

function Terminal({ terminal }) {
  return <figure className="m-0 w-full min-w-0 overflow-hidden rounded-[14px] border border-solid border-ink-700 bg-ink-925" aria-label={`${terminal.title} example`}>
    <div className="flex items-center gap-2 border-0 border-b border-solid border-ink-700 px-4 py-3" aria-hidden="true">
      <i className="h-2.5 w-2.5 rounded-full bg-ink-600" /><i className="h-2.5 w-2.5 rounded-full bg-ink-600" /><i className="h-2.5 w-2.5 rounded-full bg-ink-600" />
      <span className="ml-3 font-fira text-xs text-ink-500">{terminal.title}</span>
    </div>
    <pre className="m-0 overflow-x-auto whitespace-pre-wrap break-words bg-transparent p-5 font-fira text-[13px] leading-6">
      {terminal.lines.map((line, index) => <div key={index} className={LINE_STYLE[line.kind]}>
        {line.kind === 'cmd' && <span className="text-ide">$ </span>}{line.text}
      </div>)}
    </pre>
  </figure>;
}

function SubNav({ product, tone, label, nav }) {
  return <div className="border-0 border-b border-solid border-ink-line bg-ink-925">
    <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 text-sm">
      <span className="font-semibold text-ink-100"><span className={`font-normal ${accent(tone).text}`}>{label} /</span> {product.name}</span>
      {[
        product.diagram && ['How it works', 'how-it-works'],
        ...nav,
        product.steps && [product.stepsEyebrow, 'workflow'],
        product.gateway && [product.commandLine.eyebrow, 'command-line'],
        ['Features', 'features'],
        product.setup && ['Install', 'install'],
      ].filter(Boolean).map(([text, id]) => <a key={id} href={`#${id}`} className="text-ink-300 no-underline hover:text-white">{text}</a>)}
      {product.repo && <a href={product.repo} target="_blank" rel="noopener noreferrer" className="ml-auto font-fira text-xs text-ink-400 no-underline hover:text-white">{product.repo.replace('https://', '')}</a>}
    </div>
  </div>;
}

function Hero({ product, tone }) {
  return <Section grid innerClassName="flex flex-wrap items-center gap-14 !py-20 md:!py-24">
    <div className="flex flex-[1_1_420px] flex-col gap-[22px]">
      <Eyebrow tone={tone} className="tracking-[0.06em]">{product.eyebrow}</Eyebrow>
      <h1 className="m-0 text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink-100 md:text-[58px]">{product.headline}</h1>
      <p className="m-0 text-lg leading-[1.55] text-ink-400">{product.intro}</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={product.cta.href}>{product.cta.label}</ButtonLink>
        {product.secondary && <ButtonLink href={product.secondary.href} variant="secondary">{product.secondary.text}</ButtonLink>}
      </div>
    </div>
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3">
      {product.gateway ? <Gateway gateway={product.gateway} /> : <Example product={product} />}
    </div>
  </Section>;
}

function Example({ product }) {
  return <>
    {product.screen ? <Screen screen={product.screen} /> : <Terminal terminal={product.terminal} />}
    <Command>{product.install}</Command>
  </>;
}

function CommandLine({ product, tone }) {
  const { eyebrow, heading, intro } = product.commandLine;
  return <Section id="command-line" innerClassName="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <div className="flex flex-col gap-3.5">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Heading>{heading}</Heading>
      <p className="m-0 text-[17px] leading-relaxed text-ink-400">{intro}</p>
    </div>
    <div className="flex min-w-0 flex-col gap-3"><Example product={product} /></div>
  </Section>;
}

function Chips({ product }) {
  return <section aria-label={product.chipsLabel} className="border-0 border-b border-solid border-ink-line py-10">
    <p className="m-0 mb-5 px-6 text-center font-fira text-xs uppercase tracking-[0.08em] text-ink-500">{product.chipsLabel}</p>
    <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2.5 px-6">
      {product.chips.map(([name, kind, icon]) => <span key={name} className="flex items-center gap-2 rounded-lg border border-solid border-ink-700 bg-ink-900 px-3 py-2">
        {icon && <Icon name={icon} size={18} />}
        <span className="font-fira text-sm text-ink-100">{name}</span>
        <span className={`rounded border border-solid px-1.5 py-0.5 font-fira text-[11px] uppercase ${KIND_STYLE[kind] || 'border-ink-600 text-ink-400'}`}>{kind}</span>
      </span>)}
    </div>
  </section>;
}

function HowItWorks({ diagram, tone }) {
  return <Section id="how-it-works" innerClassName="flex flex-col gap-10">
    <div className="flex max-w-3xl flex-col gap-3.5">
      <Eyebrow tone={tone}>{diagram.eyebrow}</Eyebrow>
      <Heading>{diagram.heading}<br /><span className="text-ink-500">{diagram.muted}</span></Heading>
      <p className="m-0 text-[17px] leading-relaxed text-ink-400">{diagram.intro}</p>
    </div>
    <DiagramFrame diagram={diagram} />
  </Section>;
}

function Stat({ stat, tone }) {
  return <section aria-label={stat.label} className="border-0 border-b border-solid border-ink-line">
    <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-12 gap-y-4 px-6 py-12">
      <p className={`m-0 text-[56px] font-semibold leading-none tracking-[-0.04em] ${accent(tone).text}`}>{stat.value}</p>
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-2">
        <p className="m-0 text-lg font-semibold text-ink-100">{stat.label}</p>
        <p className="m-0 text-sm leading-relaxed text-ink-400">{stat.detail}</p>
      </div>
    </div>
  </section>;
}

function Steps({ product, tone }) {
  return <Section id="workflow" innerClassName="flex flex-col gap-10">
    <div className="flex max-w-3xl flex-col gap-3.5">
      <Eyebrow tone={tone}>{product.stepsEyebrow}</Eyebrow>
      <Heading>{product.stepsHeading}</Heading>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {product.steps.map((step, index) => <div key={step.title} className={`flex min-w-0 flex-col gap-2.5 rounded-[14px] border border-t-2 border-solid border-ink-700 bg-ink-900 p-6 ${accent(tone).topBorder}`}>
        <span className={`font-fira text-xs ${accent(tone).text}`}>{String(index + 1).padStart(2, '0')}</span>
        {step.icon && <IconTile name={step.icon} size={40} />}
        <h3 className="m-0 text-lg font-semibold text-ink-100">{step.title}</h3>
        <p className="m-0 text-[15px] leading-relaxed text-ink-400">{step.body}</p>
        <pre className="m-0 mt-auto overflow-x-auto whitespace-pre-wrap rounded-lg border border-solid border-ink-700 bg-ink-950 p-3.5 font-fira text-[13px] text-ink-300">{step.example}</pre>
      </div>)}
    </div>
  </Section>;
}

function Features({ product, tone }) {
  return <Section id="features" grid innerClassName="flex flex-col gap-10">
    <div className="flex max-w-3xl flex-col gap-3.5">
      <Eyebrow tone={tone}>{product.featuresEyebrow}</Eyebrow>
      <Heading>{product.featuresHeading}</Heading>
    </div>
    <div className="grid gap-px overflow-hidden rounded-[14px] border border-solid border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-3">
      {product.features.map(feature => <article key={feature.title} className="flex flex-col gap-2 bg-ink-950 p-6">
        {feature.icon && <IconTile name={feature.icon} size={40} />}
        <h3 className="m-0 text-base font-semibold text-ink-100">{feature.title}</h3>
        <p className="m-0 text-sm leading-relaxed text-ink-400">{feature.body}</p>
      </article>)}
    </div>
    {product.usedBy && <p className="m-0 text-sm text-ink-400">Used by {product.usedBy.join(', ')}.</p>}
  </Section>;
}

function Setup({ setup, tone }) {
  return <Section id="install" innerClassName="grid items-center gap-10 !py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <div className="flex flex-col items-start gap-3.5">
      <Eyebrow tone={tone}>Install</Eyebrow>
      <p className="m-0 text-[17px] leading-relaxed text-ink-400">{setup.needs}</p>
      <ButtonLink href={setup.link.href} variant="secondary" size="sm">{setup.link.label}</ButtonLink>
    </div>
    <pre className="m-0 min-w-0 overflow-x-auto whitespace-pre-wrap break-words rounded-[14px] border border-solid border-ink-700 bg-ink-925 p-5 font-fira text-[13px] leading-6 text-ink-100">
      {setup.commands.map(command => <div key={command} className={command.startsWith('#') ? 'text-ink-400' : ''}>{command}</div>)}
    </pre>
  </Section>;
}

function Closing({ product }) {
  return <Section innerClassName="flex flex-col items-center gap-6 text-center">
    <Heading className="max-w-[860px]">{product.closing.title}</Heading>
    <p className="m-0 max-w-2xl text-lg leading-relaxed text-ink-400">{product.closing.text}</p>
    <div className="flex flex-wrap justify-center gap-3">
      <ButtonLink href={product.cta.href}>{product.cta.label}</ButtonLink>
      {product.secondary && <ButtonLink href={product.secondary.href} variant="secondary">{product.secondary.text}</ButtonLink>}
    </div>
    {product.license && <p className="m-0 pt-6 text-sm text-ink-500">{product.license}</p>}
  </Section>;
}

const REQUIRED = ['slug', 'name', 'title', 'description', 'eyebrow', 'headline', 'intro', 'cta', 'install', 'chipsLabel', 'chips',
  'featuresEyebrow', 'featuresHeading', 'features', 'closing'];

export function ProductLanding({ id, explainer = null, nav = [] }) {
  const product = content[id];
  if (!product) throw new Error(`Unknown product: ${id}`);
  const missing = REQUIRED.filter(key => product[key] === undefined);
  if (missing.length) throw new Error(`products/content.json "${id}" is missing ${missing.join(', ')}`);
  if (!product.terminal === !product.screen) throw new Error(`products/content.json "${id}" needs either terminal or screen`);
  if (!product.gateway !== !product.commandLine) throw new Error(`products/content.json "${id}" needs both gateway and commandLine, or neither`);
  const { tone, label } = area(id);
  return <>
    <SubNav product={product} tone={tone} label={label} nav={nav} />
    <Hero product={product} tone={tone} />
    {product.stat && <Stat stat={product.stat} tone={tone} />}
    <Chips product={product} />
    {product.diagram && <HowItWorks diagram={product.diagram} tone={tone} />}
    {explainer}
    {product.steps && <Steps product={product} tone={tone} />}
    {product.gateway && <CommandLine product={product} tone={tone} />}
    <Features product={product} tone={tone} />
    {product.setup && <Setup setup={product.setup} tone={tone} />}
    <Closing product={product} />
  </>;
}

export default function ProductPage({ id, explainer, nav }) {
  const product = content[id];
  if (!product) throw new Error(`Unknown product: ${id}`);
  const url = `https://flanksource.com/${product.slug}`;
  return <SiteShell title={product.title} description={product.description} canonical={url} structuredData={softwareData({ ...product, url })}>
    <ProductLanding id={id} explainer={explainer} nav={nav} />
  </SiteShell>;
}

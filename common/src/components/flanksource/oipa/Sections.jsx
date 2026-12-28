import SiteLink from '../SiteLink';
import React from 'react';
import catalog from '../marketing/content.json';
import DiagramFrame from '../marketing/DiagramFrame';
import { IconTile } from '../marketing/icons';
import { Eyebrow, Heading, Logo, Section, product } from '../marketing/ui';
import content from './content.json';

const PAGES = [['Overview', '/oipa'], ['For developers', '/oipa/for-developers'], ['For executives', '/oipa/for-executives']];
const FOUNDATION_ICONS = { abac: 'lock', tools: 'gear', uir: 'tree', tracing: 'search', review: 'eye', testing: 'checklist', distributed: 'server', git: 'git' };
const PROBLEMS = {
  'wrong-premium': ['search', '/oipa/for-developers#how-it-works', 'Trace a wrong premium'],
  'uat-data': ['checklist', '/oipa/for-developers#how-it-works', 'See a repeatable policy test'],
  promotion: ['compare', '/oipa/for-executives', 'See what to check before a release'],
  'late-cycle': ['clock', '/oipa/for-developers#late-cycle', 'See how to test a faster Cycle'],
};

export function OipaNav({ current }) {
  return <nav aria-label="OIPA pages" className="border-0 border-b border-solid border-ink-line bg-ink-925">
    <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 text-sm">
      <span className="flex items-center gap-2 font-semibold text-ink-100"><Logo src={product('mc-oipa').logo} size={20} />Mission Control for OIPA</span>
      {PAGES.map(([label, href]) => <SiteLink key={href} href={href} aria-current={href === current ? 'page' : undefined}
        className={`fs-focus no-underline hover:text-ink-50 ${href === current ? 'text-ide underline underline-offset-8' : 'text-ink-300'}`}>{label}</SiteLink>)}
    </div>
  </nav>;
}

export function OipaHero({ eyebrow, title, actions, visual, children }) {
  return <Section grid innerClassName="flex flex-wrap items-center gap-14 !py-20 md:!py-24">
    <div className="flex flex-[1_1_420px] flex-col gap-[22px]">
      <Eyebrow className="tracking-[0.06em]">{eyebrow}</Eyebrow>
      <h1 className="m-0 text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink-100 md:text-[56px]">{title}</h1>
      {children}
      <div className="flex flex-wrap gap-3">{actions}</div>
    </div>
    <div className="min-w-0 flex-[1_1_440px]">{visual}</div>
  </Section>;
}

export function Intro({ eyebrow, title, children }) {
  return <div className="flex max-w-[860px] flex-col gap-3.5">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <Heading className="md:!text-[40px]">{title}</Heading>
    {children && <p className="m-0 text-[17px] leading-relaxed text-ink-400">{children}</p>}
  </div>;
}

export function OipaDiagram({ name, note }) {
  const diagram = catalog.ide.diagrams[name];
  if (!diagram) throw new Error(`Unknown OIPA diagram "${name}", expected one of ${Object.keys(catalog.ide.diagrams).join(', ')}`);
  return <figure className="m-0 flex flex-col gap-4">
    <DiagramFrame diagram={diagram} />
    <figcaption className="text-sm leading-relaxed text-ink-400"><span className="sr-only">{diagram.title} </span>{note}</figcaption>
  </figure>;
}

function persona(id) {
  const label = catalog.ide.personas[id];
  if (!label) throw new Error(`Unknown OIPA persona "${id}"; add it to marketing/content.json ide.personas`);
  return label;
}

export function Problems() {
  return <Section id="problems" innerClassName="flex flex-col gap-10">
    <Intro eyebrow="Start with the OIPA work" title="Which problem is holding up your team?" />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {content.problems.map(problem => {
        const [icon, href, action] = PROBLEMS[problem.id];
        return <article key={problem.id} className="flex flex-col gap-2.5 rounded-[14px] border border-solid border-ink-700 bg-ink-900 p-6">
          <IconTile name={icon} size={40} />
          <span className="font-fira text-[11px] uppercase text-ink-400">{persona(problem.persona)}</span>
          <h3 className="m-0 text-[19px] font-semibold text-ink-100">{problem.title}</h3>
          <p className="m-0 text-sm leading-normal text-ink-400">{problem.text}</p>
          <p className="m-0 text-sm leading-normal text-ink-300">{problem.outcome}</p>
          <SiteLink href={href} className="fs-focus mt-auto pt-2 text-sm font-medium text-ide-soft hover:text-ink-50">{action} →</SiteLink>
        </article>;
      })}
    </div>
  </Section>;
}

export function Foundations() {
  return <Section id="foundations" grid innerClassName="flex flex-col gap-10">
    <Intro eyebrow="Eight foundations" title="Built for agents to understand, act and verify.">{content.solution.kernel}</Intro>
    <div className="grid gap-px overflow-hidden rounded-[14px] border border-solid border-ink-700 bg-ink-700 sm:grid-cols-2">
      {content.foundations.map(foundation => <article key={foundation.id} id={`foundation-${foundation.id}`} className="flex min-w-0 flex-col gap-2.5 bg-ink-950 p-6">
        <span className="flex items-center justify-between"><IconTile name={FOUNDATION_ICONS[foundation.id]} size={40} /><span className="font-fira text-xs text-ide">{foundation.number}</span></span>
        <h3 className="m-0 text-base font-semibold text-ink-100">{foundation.title}</h3>
        <p className="m-0 text-[15px] leading-relaxed text-ink-400">{foundation.description}</p>
        <p className="m-0 border-0 border-l-2 border-solid border-ide-line pl-4 text-sm leading-relaxed text-ide-soft">{foundation.example}</p>
      </article>)}
    </div>
    <details className="rounded-xl border border-solid border-ink-700 bg-ink-900 p-5">
      <summary className="cursor-pointer font-semibold text-ink-100">What does the tool count cover?</summary>
      <p className="m-0 mt-3 leading-relaxed text-ink-400">The inspected local build contains {content.inventory.total} catalogued operations, with {content.inventory.eligible} eligible operations across {content.inventory.families} families after chat exclusions. {content.inventory.scope}</p>
      <p className="m-0 mt-3 text-sm leading-relaxed text-ink-400">Inventory: {content.inventory.date} · build {content.inventory.build}. Confirm actual tool exposure and permissions in your deployed environment.</p>
    </details>
  </Section>;
}

export function FAQ({ title = 'A few useful answers.', questions }) {
  return <Section id="questions" innerClassName="flex flex-col gap-8">
    <Intro title={title} />
    <div className="flex max-w-4xl flex-col">
      {questions.map(faq => <details key={faq.question} className="border-0 border-b border-solid border-ink-700 py-5">
        <summary className="cursor-pointer text-lg font-semibold text-ink-100">{faq.question}</summary>
        <p className="m-0 mt-3 leading-relaxed text-ink-400">{faq.answer}</p>
      </details>)}
    </div>
  </Section>;
}

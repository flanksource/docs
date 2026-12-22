import React from 'react';
import { Icon, IconTile } from '../marketing/icons';
import { ButtonLink, Section, product } from '../marketing/ui';
import { signoff } from '../products/explainer/content/oipa.mjs';
import Sequence from '../products/explainer/Sequence';
import content from './content.json';
import { faqs, hero, limits, measures, people, questions, summary, trial } from './executiveCopy.mjs';
import { OipaCTA, Resources, trackOipa, useOipaContact } from './Links';
import { FAQ, Intro, OipaDiagram, OipaHero, OipaNav } from './Sections';

const STATE = { '': 'text-ink-100', ok: 'text-[#86EFAC]', wait: 'text-[#FCD34D]' };

function ReleaseSummary() {
  return <figure className="m-0 rounded-2xl border border-solid border-ide-line bg-ink-925 p-6">
    <figcaption className="pb-2 font-fira text-xs text-ink-400">{summary.title}</figcaption>
    <dl className="m-0 flex flex-col">
      {summary.rows.map(([icon, label, value, state, details]) => <div key={label} className="flex items-start gap-4 border-0 border-b border-solid border-ink-700 py-4 last:border-b-0 last:pb-0">
        <IconTile name={icon} size={36} />
        <span className="flex min-w-0 flex-col gap-0.5"><dt className="text-[13px] text-ink-400">{label}</dt><dd className={`m-0 text-[15px] font-medium ${STATE[state]}`}>{value}
          {details && <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0 text-sm font-normal text-ink-300">{details.map(detail => <li key={detail} className="m-0 flex items-start gap-2"><Icon name="check" size={14} className="mt-[3px] shrink-0" />{detail}</li>)}</ul>}
        </dd></span>
      </div>)}
    </dl>
    <p className="m-0 border-0 border-t border-solid border-ink-700 pt-4 text-[13px] leading-relaxed text-ink-400">{summary.note}</p>
  </figure>;
}

function Cards({ items, numbered = false }) {
  return <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
    {items.map((item, index) => <li key={item.title} className="m-0 flex flex-col gap-2.5 rounded-[14px] border border-solid border-ink-700 bg-ink-900 p-6">
      <span className="flex items-center justify-between"><IconTile name={item.icon} size={40} />{numbered && <span className="font-fira text-xs text-ide">{index + 1}</span>}</span>
      <h3 className="m-0 text-[19px] font-semibold text-ink-100">{item.title}</h3>
      <p className="m-0 text-[15px] leading-relaxed text-ink-400">{item.text}</p>
    </li>)}
  </ul>;
}

function Scorecard() {
  return <div tabIndex={0} role="region" aria-label="Trial scorecard" className="fs-focus relative overflow-x-auto rounded-[14px] border border-solid border-ink-700">
    <table className="m-0 table w-full min-w-[640px] border-collapse text-left text-[15px]">
      <caption className="sr-only">A blank scorecard to fill in with your own times</caption>
      <thead><tr className="border-0 bg-ink-900">{['What to time', 'Today', 'In the trial', 'Difference'].map(label => <th key={label} scope="col" className="border-0 px-5 py-3.5 font-semibold text-ink-100">{label}</th>)}</tr></thead>
      <tbody>{measures.map(([label, detail]) => <tr key={label} className="border-0 border-t border-solid border-ink-700 bg-ink-950">
        <th scope="row" className="border-0 px-5 py-4 font-medium text-ink-100">{label}<span className="block text-sm font-normal text-ink-400">{detail}</span></th>
        {['today', 'trial', 'difference'].map(column => <td key={column} className="w-36 border-0 px-5 py-4"><span className="sr-only">To fill in</span><span aria-hidden="true" className="block h-7 rounded border border-dashed border-ink-600" /></td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function OipaExecutives() {
  const href = useOipaContact('executives');
  return <>
    <OipaNav current="/oipa/for-executives" />
    <OipaHero eyebrow={`${product('mc-oipa').name} · for executives`} title={hero.title} visual={<ReleaseSummary />}
      actions={<><ButtonLink href={href} onClick={() => trackOipa('oipa_demo_click', 'executives', 'demo')}>{content.cta.label}</ButtonLink><ButtonLink href="#trial" variant="secondary">How to try it</ButtonLink></>}>
      <p className="m-0 text-lg leading-[1.55] text-ink-400">{hero.text}</p>
    </OipaHero>
    <Section id="before-a-release" innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Before you approve" title="Four questions every release should answer." />
      <Cards items={questions} />
    </Section>
    <Section id="example" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="One change, start to sign-off" title="From a refused premium to a clear decision.">Follow one small change from the first report to the person who approves it.</Intro>
      <Sequence sequence={signoff} />
    </Section>
    <Section id="who-decides" innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Who decides" title="People make the decisions.">The checks do the repetitive work. Your team agrees the result, approves the change and approves the release.</Intro>
      <OipaDiagram name="whoDecides" />
    </Section>
    <Section id="ai" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Using AI" title="Give agents work, with limits.">Agents are optional. When you use one, it stops when your tests pass or when it reaches the limit you set.</Intro>
      <div className="grid gap-4 md:grid-cols-2">
        {limits.map(column => <article key={column.title} className="flex flex-col gap-4 rounded-[14px] border border-solid border-ink-700 bg-ink-900 p-6">
          <h3 className="m-0 flex items-center gap-3 text-[19px] font-semibold text-ink-100"><IconTile name={column.icon} size={40} />{column.title}</h3>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">{column.items.map(item => <li key={item} className="m-0 flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-300"><Icon name={column.icon} size={16} className="mt-1 shrink-0" />{item}</li>)}</ul>
        </article>)}
      </div>
    </Section>
    <Section id="measure" innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Judge it on your own work" title="Four things worth timing.">Fill in the first column before a trial and the second during it. Check that the results are right as well as quick.</Intro>
      <Scorecard />
    </Section>
    <Section id="trial" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="How to try it" title="Start with one real case." />
      <Cards items={trial} numbered />
      <div className="flex flex-col gap-3"><h3 className="m-0 text-[19px] font-semibold text-ink-100">Who should be involved</h3>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">{people.map(person => <li key={person} className="m-0 flex items-center gap-2.5 text-[15px] text-ink-300"><Icon name="person" size={16} />{person}</li>)}</ul>
      </div>
    </Section>
    <FAQ title="Questions leaders ask." questions={faqs} />
    <Resources page="executives" ids={['platform-brochure']} title="Share it with your team." />
    <OipaCTA page="executives" />
  </>;
}

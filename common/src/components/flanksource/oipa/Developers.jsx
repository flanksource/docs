import React from 'react';
import { Chip } from '../marketing/Screens';
import { Icon } from '../marketing/icons';
import { ButtonLink, Section, product } from '../marketing/ui';
import story, { cycle } from '../products/explainer/content/oipa.mjs';
import Explainer from '../products/explainer/Explainer';
import Sequence from '../products/explainer/Sequence';
import content from './content.json';
import { OipaCTA, Resources, trackOipa, useOipaContact } from './Links';
import { BASE, money, premiumCase } from './premiumCase.mjs';
import { FAQ, Foundations, Intro, OipaDiagram, OipaHero, OipaNav } from './Sections';

const GUIDES = ['technical-brochure', 'uir-tracing', 'testing-review', 'distributed-git', 'governed-tools', 'development-cycle'];

function RejectedForm() {
  const { credit, apply, net, errors } = premiumCase('before');
  const fields = [['Base premium', money(BASE)], ['Premium credit', money(credit)], ['Apply premium override', apply]];
  return <figure className="m-0 flex flex-col gap-4 rounded-2xl border border-solid border-ide-line bg-ink-925 p-6" aria-label="Example: a rejected Group Life premium">
    <p className="m-0 flex items-center gap-2 font-fira text-xs text-ink-400"><Icon name="files" size={14} />Group Life / PreviewGroupPremium</p>
    <dl className="m-0 grid gap-3 sm:grid-cols-2">
      {fields.map(([label, value]) => <div key={label} className="flex flex-col gap-1 rounded-lg border border-solid border-ink-700 bg-ink-950 px-4 py-3">
        <dt className="text-[13px] text-ink-400">{label}</dt><dd className="m-0 font-fira text-xl text-ink-100">{value}</dd>
      </div>)}
      <div className="flex flex-col gap-1.5 rounded-lg border border-solid border-[#4A2A26] bg-[#1A0F0E] px-4 py-3"><dt className="text-[13px] text-[#FFB4A3]">Net premium</dt><dd className="m-0"><Chip>{money(net)}</Chip></dd></div>
    </dl>
    <p className="m-0 flex items-center gap-2.5 rounded-lg border border-solid border-[#FB7457] bg-[#1A0F0E] px-4 py-3.5 font-medium text-[#FFB4A3]"><Icon name="bug" size={18} />{errors[0]}</p>
  </figure>;
}

export default function OipaDevelopers() {
  const href = useOipaContact('developers');
  return <>
    <OipaNav current="/oipa/for-developers" />
    <OipaHero eyebrow={`${product('mc-oipa').name} · for developers`} title="Why is a $12.42 credit bigger than a $1,425 premium?" visual={<RejectedForm />}
      actions={<><ButtonLink href="#how-it-works">See how to find out</ButtonLink><ButtonLink href={href} variant="secondary" onClick={() => trackOipa('oipa_demo_click', 'developers', 'demo')}>{content.cta.label}</ButtonLink></>}>
      <p className="m-0 text-lg leading-[1.55] text-ink-400">It isn’t, but OIPA rejected the premium anyway. Reproduce the error, trace the number to the line that set it, and prove your fix.</p>
      <p className="m-0 text-sm text-ink-400">This is a demo. We added the fault to a test rule on purpose, and the data is made up. The trace and results are real.</p>
    </OipaHero>
    <Explainer content={story} tone="ide" />
    <Section id="lineage" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Value lineage" title="Every step between the form and the error.">Backtrace shows which values the calculation used, and which it skipped. That’s how you can tell a wrong input from a wrong rule.</Intro>
      <OipaDiagram name="lineage" note="The path taken by this one case. Other cases can take the override." />
    </Section>
    <Section id="late-cycle" innerClassName="flex flex-col gap-10">
      <Intro eyebrow="When Cycle is late" title="Make it faster. Keep the same results.">Find the slow query, change one thing, and compare it with the original before and after.</Intro>
      <Sequence sequence={cycle} />
    </Section>
    <Section id="cycle" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Let an agent do the next one" title="Agree the result. Let agents iterate until it’s proven.">The agent makes the change, and your tests decide whether it’s right. Failed checks go back as findings for the next attempt.</Intro>
      <OipaDiagram name="cycle" note="An accepted change still goes through your release process." />
    </Section>
    <Section id="git" innerClassName="flex flex-col gap-10">
      <Intro eyebrow="Where agents work" title="Git connects the supervisor and the sandbox.">Each agent works in its own copy. Git carries the task out, and brings the change and its evidence back.</Intro>
      <OipaDiagram name="git" note="Replacing code in a running server is optional, and belongs in an isolated lab." />
    </Section>
    <Foundations />
    <Resources page="developers" ids={GUIDES} />
    <FAQ questions={content.faqs} />
    <OipaCTA page="developers" />
  </>;
}

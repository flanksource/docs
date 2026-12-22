import React from 'react';
import { IconTile } from '../marketing/icons';
import { ButtonLink, Eyebrow, Section, product } from '../marketing/ui';
import { OipaCTA, Resources } from './Links';
import { Intro, OipaDiagram, OipaHero, OipaNav, Problems } from './Sections';

const PROOF = [
  ['search', 'Understand the value', 'Follow a premium through fields, math, rules, and SQL.'],
  ['checklist', 'Test the journey', 'Repeat scheme setup, Activities, and business checks.'],
  ['shield', 'Prove the change', 'Keep the failing case. Verify every repair attempt.'],
];

function ProofPanel() {
  return <div className="w-full rounded-2xl border border-solid border-ide-line bg-ink-925 p-7">
    <Eyebrow>ONE OIPA CASE. A VERIFIED RESULT.</Eyebrow>
    {PROOF.map(([icon, title, text]) => <div key={title} className="flex gap-4 border-0 border-b border-solid border-ink-700 py-5 last:border-b-0 last:pb-0">
      <IconTile name={icon} size={40} />
      <div className="flex flex-col gap-1"><h2 className="m-0 text-lg font-semibold text-ink-100">{title}</h2><p className="m-0 text-[15px] leading-relaxed text-ink-400">{text}</p></div>
    </div>)}
  </div>;
}

export default function OipaLanding() {
  const oipa = product('mc-oipa');
  return <>
    <OipaNav current="/oipa" />
    <OipaHero eyebrow={oipa.title} title={oipa.headline} visual={<ProofPanel />}
      actions={<><ButtonLink href="/oipa/for-developers">For developers</ButtonLink><ButtonLink href="/oipa/for-executives" variant="secondary">For executives</ButtonLink></>}>
      <p className="m-0 text-lg leading-[1.55] text-ink-300">{oipa.summary}</p>
      <p className="m-0 text-lg leading-[1.55] text-ink-400">{oipa.example}</p>
      <p className="m-0 text-sm text-ink-400">The premium example on these pages is a demo: we added the fault to a test rule on purpose.</p>
    </OipaHero>
    <Problems />
    <Section id="kernel" grid innerClassName="flex flex-col gap-10">
      <Intro eyebrow="How it connects" title="A shared kernel for people and agents.">People and agents use the same permissions to inspect rules, run policy tests and review execution traces.</Intro>
      <OipaDiagram name="kernel" note="ABAC, or attribute-based access control, applies on the governed service path. Using the command line tool directly on your own machine is outside it." />
    </Section>
    <Resources page="landing" />
    <OipaCTA page="landing" />
  </>;
}

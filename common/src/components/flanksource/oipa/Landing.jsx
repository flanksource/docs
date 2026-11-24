import React from 'react';
import { Hero } from '../Hero';
import content from './content.json';
import OipaDiagram from './Diagram';
import { OipaCTA, Resources, trackOipa, useOipaContact } from './Links';
import { FAQ, Foundations, Problems, RalphLoops } from './Sections';

function ProofPanel() {
  return <div className="w-full max-w-lg rounded-2xl border border-blue-200 bg-white p-7 shadow-lg">
    <p className="text-xs font-bold tracking-widest text-blue-700 mb-5">ONE OIPA CASE. A VERIFIED RESULT.</p>
    {[
      ['01', 'Understand the value', 'Follow a premium through fields, math, rules, and SQL.'],
      ['02', 'Test the journey', 'Repeat scheme setup, Activities, and business checks.'],
      ['03', 'Prove the change', 'Keep the failing case. Verify every repair attempt.'],
    ].map(([number, title, text]) => <div key={number} className="flex gap-4 border-t border-slate-100 py-5">
      <span className="text-sm font-bold text-blue-700 pt-1">{number}</span>
      <div><h2 className="text-xl font-bold text-slate-900 mb-2">{title}</h2><p className="text-base text-slate-700 leading-7 mb-0">{text}</p></div>
    </div>)}
    <p className="text-sm text-slate-600 border-t border-slate-100 pt-5 mb-0">ABAC · typed tools · UIR · runtime evidence</p>
  </div>;
}

export default function OipaLanding() {
  const href = useOipaContact('landing');
  return <div className="bg-white text-slate-900">
    <header className="border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <a href="/solutions/oipa" aria-label="Mission Control for OIPA solution"><img src="/img/mission-control-logo.svg" alt="Mission Control" className="h-8 max-w-full" /></a>
        <a href="/solutions/oipa" className="text-sm font-semibold text-blue-700 underline underline-offset-4">Explore the OIPA solution</a>
      </div>
    </header>
    <main id="oipa-main">
      <div className="bg-blue-50 pt-8">
        <p className="max-w-7xl mx-auto px-6 text-sm font-bold tracking-widest text-blue-700 mb-0">{content.landing.eyebrow}</p>
        <Hero title={content.landing.headline} description={content.landing.intro} ctaText={content.cta.label} ctaLink={href}
          onCtaClick={() => trackOipa('oipa_demo_click', 'landing', 'demo')} visual={<ProofPanel />} className="bg-blue-50" />
      </div>
      <Problems />
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <OipaDiagram name="cycle" />
        <p className="mt-5 text-slate-600 leading-7">An agreed business result is the starting point. A verifier, rather than the agent's completion message, decides whether the attempt passed.</p>
      </section>
      <RalphLoops compact />
      <Foundations compact />
      <Resources page="landing" compact />
      <FAQ compact />
      <OipaCTA page="landing" />
    </main>
  </div>;
}

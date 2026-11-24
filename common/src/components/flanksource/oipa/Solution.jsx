import React from 'react';
import Navigation from '../Navigation';
import { Hero } from '../Hero';
import content from './content.json';
import OipaDiagram from './Diagram';
import { OipaCTA, Resources, trackOipa, useOipaContact } from './Links';
import { FAQ, Foundations, Problems, RalphLoops } from './Sections';

export default function OipaSolution() {
  const href = useOipaContact('solution');
  return <div className="bg-white text-slate-900">
    <Navigation />
    <main id="oipa-main">
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <p className="text-sm font-bold tracking-widest text-blue-700 mb-2">{content.solution.eyebrow}</p>
        <p className="text-lg font-semibold text-slate-700">Mission Control for OIPA</p>
      </section>
      <Hero title={content.solution.headline} description={content.solution.intro} subtitle={content.solution.contrast}
        ctaText={content.cta.label} ctaLink={href} onCtaClick={() => trackOipa('oipa_demo_click', 'solution', 'demo')}
        visual={<div className="w-full max-w-lg rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <p className="text-sm font-bold text-blue-700 tracking-widest mb-5">THE DEVELOPMENT KERNEL</p>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Understand.<br />Authorize.<br />Run. Verify.</h2>
          <p className="text-lg leading-8 text-slate-700 mb-0">{content.solution.kernel}</p>
        </div>} />
      <section className="max-w-7xl mx-auto px-6 pb-16"><OipaDiagram name="kernel" /></section>
      <Foundations />
      <section className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-sm font-bold tracking-widest text-blue-700 uppercase">One development cycle</p>
        <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-7">From an OIPA question to a checked change.</h2>
        <OipaDiagram name="cycle" title={false} />
      </section>
      <Problems />
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-7">Follow a value through the work.</h2>
        <OipaDiagram name="lineage" />
        <p className="max-w-4xl mt-6 text-lg text-slate-700 leading-8">Ask what writes a table or column, including assignments inside stored procedures. Follow callers back to CopyBooks, Functions and plan overrides. Use captured SQL/JVM evidence to check the path for the policy run you are investigating.</p>
      </section>
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 mb-7">Distribute work. Keep the controls.</h2>
          <OipaDiagram name="git" />
          <div className="grid gap-8 md:grid-cols-2 mt-8">
            <div><h3 className="text-xl font-bold text-slate-900">Source changes in sandboxes</h3><p className="text-slate-700 leading-7">Git exchanges task snapshots, controls, candidate changes and verdicts. Sidecar and supervisor checks return concrete findings. Evidence links keep the result connected to tests and larger traces; secrets stay out of Git.</p></div>
            <div><h3 className="text-xl font-bold text-slate-900">Scoped runtime experiments</h3><p className="text-slate-700 leading-7">Try an eligible JVM method replacement in an isolated lab. Check compilation, permissions, the patch lease, proof that the candidate ran, and restoration. The patch affects that JVM's requests; it is not confined to one test.</p></div>
          </div>
        </div>
      </section>
      <RalphLoops />
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-5">{content.operating.title}</h2>
        <p className="text-lg text-slate-700 leading-8 max-w-4xl">{content.operating.text}</p>
        <ul className="text-slate-700 leading-8 pl-5">{content.operating.checks.map(check => <li key={check}>{check}</li>)}</ul>
        <p className="text-sm text-slate-600">Check the deployed version's ABAC coverage, tool policy, source index, capture support and evidence retention. AI review complements deterministic checks. A verified candidate still follows your release process.</p>
      </section>
      <Resources page="solution" />
      <FAQ />
      <OipaCTA page="solution" />
    </main>
  </div>;
}

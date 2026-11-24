import React from 'react';
import content from './content.json';

export function Problems() {
  return <section className="max-w-7xl mx-auto px-6 py-16" id="problems">
    <p className="text-sm font-bold tracking-widest text-blue-700 uppercase">Start with the OIPA work</p>
    <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-10">Which problem is holding up your team?</h2>
    <div className="grid gap-8 md:grid-cols-2">
      {content.problems.map(problem => <article key={problem.id} className="border-t-2 border-blue-600 pt-5">
        <h3 className="text-xl font-bold text-slate-900">{problem.title}</h3>
        <p className="text-slate-700 leading-7">{problem.text}</p>
        <p className="text-slate-900 font-semibold leading-7 mb-0">{problem.outcome}</p>
      </article>)}
    </div>
  </section>;
}

export function Foundations({ compact = false }) {
  return <section className="bg-slate-50 border-y border-slate-200 py-16" id="foundations">
    <div className="max-w-7xl mx-auto px-6">
      <p className="text-sm font-bold tracking-widest text-blue-700 uppercase">The kernel beneath the work</p>
      <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-5">Built for agents to understand, act, and verify.</h2>
      <p className="text-lg leading-8 text-slate-700 max-w-3xl mb-10">{content.solution.kernel}</p>
      <div className={`grid gap-7 ${compact ? 'md:grid-cols-4' : 'md:grid-cols-2'}`}>
        {content.foundations.map(foundation => <article key={foundation.id} id={`foundation-${foundation.id}`} className="min-w-0">
          <p className="text-sm font-bold text-blue-700 mb-2">{foundation.number}</p>
          <h3 className="text-lg font-bold text-slate-900">{compact ? foundation.short : foundation.title}</h3>
          <p className="text-slate-700 leading-7">{foundation.description}</p>
          {!compact && <p className="text-sm leading-7 text-slate-600 border-l-2 border-blue-200 pl-4">{foundation.example}</p>}
        </article>)}
      </div>
      {!compact && <details className="mt-10 border-t border-slate-300 pt-5">
        <summary className="cursor-pointer font-semibold text-slate-900 py-2">What does the tool count cover?</summary>
        <p className="text-slate-700 leading-7 mt-3">The inspected local build contains {content.inventory.total} catalogued operations, with {content.inventory.eligible} eligible operations across {content.inventory.families} families after chat exclusions. {content.inventory.scope}</p>
        <p className="text-sm text-slate-600">Inventory: {content.inventory.date} · build {content.inventory.build}. Confirm actual tool exposure and permissions in your deployed environment.</p>
      </details>}
    </div>
  </section>;
}

export function RalphLoops({ compact = false }) {
  return <section className="max-w-7xl mx-auto px-6 py-16" id="ralph">
    <p className="text-sm font-bold tracking-widest text-blue-700 uppercase">RALPH: repeat until verified</p>
    <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-5">Write the test. Fix the cause. Check the result.</h2>
    <p className="max-w-3xl text-lg text-slate-700 leading-8 mb-10">An agent makes an allowed edit. Independent checks return a pass or findings for the next attempt. Stop on a verified result or a configured iteration, time, or spend limit.</p>
    <div className="grid gap-8 lg:grid-cols-3">
      {content.loops.map(loop => <article key={loop.id} className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="text-xl font-bold text-slate-900">{loop.title}</h3>
        <p className="text-slate-700 leading-7">{loop.goal}</p>
        {!compact && <ol className="pl-5 text-slate-700 leading-7 space-y-3">{loop.steps.map(step => <li key={step}>{step}</li>)}</ol>}
        <p className="font-semibold text-slate-900 leading-7">{loop.done}</p>
        <p className="text-sm leading-6 text-slate-600 mb-0">{loop.boundary}</p>
      </article>)}
    </div>
  </section>;
}

export function FAQ({ compact = false }) {
  const questions = compact ? content.faqs.filter((_, index) => [0, 3, 4, 5].includes(index)) : content.faqs;
  return <section className="max-w-4xl mx-auto px-6 py-16" id="questions">
    <h2 className="text-3xl font-bold text-slate-900 mb-8">A few useful answers.</h2>
    {questions.map(faq => <details key={faq.question} className="border-b border-slate-200 py-4">
      <summary className="text-lg font-semibold text-slate-900 cursor-pointer py-2">{faq.question}</summary>
      <p className="text-slate-700 leading-7 mt-3">{faq.answer}</p>
    </details>)}
  </section>;
}

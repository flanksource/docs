import React from 'react';
import Tabs from '../../marketing/Tabs';
import { Eyebrow, Heading, Section } from '../../marketing/ui';
import Sequence from './Sequence';
import { validateSequence } from './timeline.mjs';

export const EXPLAINER_NAV = [['How it works', 'how-it-works']];

export function Topic({ id, copy, grid, tone = 'agentic', children }) {
  return <Section id={id} grid={grid} innerClassName="flex flex-col gap-10">
    <div className="flex max-w-3xl flex-col gap-3.5">
      <Eyebrow tone={tone}>{copy.eyebrow}</Eyebrow>
      <Heading>{copy.heading}<br /><span className="text-ink-400">{copy.muted}</span></Heading>
      <p className="m-0 text-[17px] leading-relaxed text-ink-400">{copy.intro}</p>
    </div>
    {children}
  </Section>;
}

// Without JavaScript the tabs can't switch, so every panel is shown.
export function NoScriptPanels() {
  return <noscript><style>{'[role=tabpanel][hidden]{display:block!important;margin-top:24px}'}</style></noscript>;
}

export function SequenceTabs({ label, sequences }) {
  sequences.forEach(validateSequence);
  return <Tabs label={label} items={sequences.map(sequence => ({ id: sequence.id, label: sequence.label, icon: sequence.icon, panel: <Sequence sequence={sequence} /> }))} />;
}

export default function Explainer({ content, tone }) {
  return <>
    <NoScriptPanels />
    <Topic id="how-it-works" copy={content} tone={tone}><SequenceTabs label={content.heading} sequences={content.sequences} /></Topic>
  </>;
}

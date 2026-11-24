// @live
import React from 'react';
import Arrow from '@flanksource/facet/diagram/Arrow';
import Diagram from '@flanksource/facet/diagram/Diagram';
import { COLORS } from '@flanksource/facet/diagram/colors';
import { Node } from './Node';
import type { DiagramData, DiagramMedium } from './types';

export function KernelDiagram({ diagram, medium }: { diagram: DiagramData; medium: DiagramMedium }) {
  return <Diagram className="relative">
    {id => {
      const node = (key: string, output = false) => {
        const value = diagram.nodes.find(item => item.id === key);
        if (!value) throw new Error(`Missing kernel node ${key}`);
        return <Node node={value} id={id(key)} medium={medium} output={output} />;
      };
      return <>
        <div className={`w-1/2 ${medium === 'print' ? 'mb-5' : 'mb-10'}`}>{node('people')}</div>
        <div className={`rounded-xl border border-dashed ${medium === 'print' ? 'p-3' : 'p-6'}`} style={{ borderColor: COLORS.muted }}>
          <p className={`text-right font-bold uppercase tracking-wider mt-0 ${medium === 'print' ? 'text-[7.5pt] mb-2' : 'text-[9pt] mb-4'}`} style={{ color: COLORS.accent }}>Governed service path</p>
          <div className={`grid grid-cols-2 ${medium === 'print' ? 'gap-8 mb-6' : 'gap-16 mb-12'}`}>
            {node('access')}{node('tools')}
          </div>
          <div className={`grid grid-cols-3 ${medium === 'print' ? 'gap-5' : 'gap-10'}`}>
            {node('context')}{node('work')}{node('checks', true)}
          </div>
        </div>
        <div className={`w-2/3 mx-auto ${medium === 'print' ? 'mt-6' : 'mt-12'}`}>{node('estate')}</div>
        <p className={`text-center rounded-lg m-0 ${medium === 'print' ? 'text-[8pt] leading-[12pt] p-2 mt-3' : 'text-[10.5pt] leading-6 p-3 mt-6'}`} style={{ backgroundColor: COLORS.background, color: COLORS.accent }}>{diagram.operating}</p>
        <Arrow from={id('people')} to={id('access')} startAnchor="bottom" endAnchor="top" path="straight" strokeWidth={1.5} headSize={3} dashness={false} />
        <Arrow from={id('access')} to={id('tools')} startAnchor="right" endAnchor="left" path="straight" strokeWidth={1.5} headSize={3} dashness={false} />
        <Arrow from={id('tools')} to={id('work')} startAnchor="bottom" endAnchor="top" path="grid" strokeWidth={1.5} headSize={3} dashness={false} />
        <Arrow from={id('context')} to={id('work')} startAnchor="right" endAnchor="left" path="straight" strokeWidth={1.5} headSize={3} dashness />
        <Arrow from={id('work')} to={id('checks')} startAnchor="right" endAnchor="left" path="straight" strokeWidth={1.5} headSize={3} dashness={false} />
        <Arrow from={id('work')} to={id('estate')} startAnchor="bottom" endAnchor="top" path="straight" strokeWidth={1.5} headSize={3} dashness={false} />
      </>;
    }}
  </Diagram>;
}

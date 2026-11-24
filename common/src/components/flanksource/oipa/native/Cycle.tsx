// @live
import React from 'react';
import Arrow from '@flanksource/facet/diagram/Arrow';
import Diagram from '@flanksource/facet/diagram/Diagram';
import { COLORS } from '@flanksource/facet/diagram/colors';
import { Node } from './Node';
import type { DiagramData, DiagramMedium } from './types';

export function CycleDiagram({ diagram, medium }: { diagram: DiagramData; medium: DiagramMedium }) {
  return <Diagram className={`relative ${medium === 'print' ? 'pr-12' : 'pr-16'}`}>
    {id => {
      const node = (key: string) => {
        const value = diagram.nodes.find(item => item.id === key);
        if (!value) throw new Error(`Missing cycle node ${key}`);
        return <Node node={value} id={id(key)} medium={medium} output={key === 'accept'} />;
      };
      return <>
        <div className={`grid grid-cols-3 ${medium === 'print' ? 'gap-x-6 gap-y-9' : 'gap-x-12 gap-y-16'}`}>
          {node('agree')}{node('authorize')}{node('change')}
          <div className="col-span-2 w-3/4 self-center">{node('accept')}</div>{node('verify')}
          <p className={`col-span-2 self-center m-0 ${medium === 'print' ? 'text-[8pt] leading-[12pt]' : 'text-[11.25pt] leading-6'}`} style={{ color: COLORS.muted }}>{diagram.operating}</p>
          {node('stop')}
        </div>
        {diagram.edges.map(edge => <Arrow key={`${edge.from}-${edge.to}`} from={id(edge.from)} to={id(edge.to)}
          startAnchor={edge.kind === 'return' ? 'right' : edge.from === 'change' || edge.to === 'stop' ? 'bottom' : edge.from === 'verify' ? 'left' : 'right'}
          endAnchor={edge.kind === 'return' ? 'right' : edge.from === 'change' || edge.to === 'stop' ? 'top' : edge.from === 'verify' ? 'right' : 'left'}
          path={edge.kind === 'return' ? 'smooth' : 'straight'} curveness={0.45} dashness={edge.kind === 'return'} headSize={3} strokeWidth={1.5}
          color={edge.kind === 'alternate' ? COLORS.muted : COLORS.primary}
          labelPosition={edge.kind === 'return' ? 'bottom' : 'center'}
          labels={edge.from === 'verify' ? { middle: <span className={`bg-white px-1 ${medium === 'print' ? 'text-[7pt]' : 'text-[9pt]'}`} style={{ color: COLORS.accent }}>{edge.kind === 'return' ? 'retry' : edge.to === 'accept' ? 'checks pass' : 'limit'}</span> } : undefined} />)}
      </>;
    }}
  </Diagram>;
}

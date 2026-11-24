// @live
import React from 'react';
import Arrow from '@flanksource/facet/diagram/Arrow';
import Diagram from '@flanksource/facet/diagram/Diagram';
import { COLORS } from '@flanksource/facet/diagram/colors';
import { Node } from './Node';
import type { DiagramData, DiagramMedium } from './types';

export function LineageDiagram({ diagram, medium }: { diagram: DiagramData; medium: DiagramMedium }) {
  return <Diagram className="relative">
    {id => <>
      <div className={`grid grid-cols-3 ${medium === 'print' ? 'gap-x-7 gap-y-10 py-2' : 'gap-x-16 gap-y-20 py-4'}`}>
        {diagram.nodes.map(node => <Node key={node.id} node={node} id={id(node.id)} medium={medium} output={node.id === 'field'} />)}
      </div>
      {diagram.edges.map(edge => <Arrow key={`${edge.from}-${edge.to}`} from={id(edge.from)} to={id(edge.to)}
        startAnchor={edge.from === 'math' || edge.to === 'procedure' ? 'bottom' : edge.from === 'procedure' ? 'left' : 'right'}
        endAnchor={edge.from === 'math' || edge.to === 'procedure' ? 'top' : edge.from === 'procedure' ? 'right' : 'left'}
        path="straight" dashness headSize={3} strokeWidth={1.5}
        labels={{ middle: <span className={`bg-white px-1 ${medium === 'print' ? 'text-[7pt]' : 'text-[9pt]'}`} style={{ color: COLORS.accent }}>{edge.label}</span> }} />)}
      <p className={`m-0 ${medium === 'print' ? 'text-[8pt] leading-[12pt] mt-3' : 'text-[10.5pt] leading-6 mt-6'}`} style={{ color: COLORS.muted }}>{diagram.operating}</p>
    </>}
  </Diagram>;
}

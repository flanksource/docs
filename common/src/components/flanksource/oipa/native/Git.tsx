// @live
import React from 'react';
import FlowDiagram from '@flanksource/facet/diagram/FlowDiagram';
import { COLORS } from '@flanksource/facet/diagram/colors';
import type { DiagramData, DiagramMedium } from './types';

const lanes = [
  { key: 'supervisor', label: 'Supervisor', color: COLORS.primary, kind: 'person' as const },
  { key: 'git', label: 'Git channel', color: COLORS.accent, kind: 'system' as const },
  { key: 'sandbox', label: 'Sandbox', color: COLORS.muted, kind: 'system' as const },
  { key: 'verifier', label: 'Verifier', color: COLORS.outputBorder, kind: 'system' as const },
];

export function GitDiagram({ diagram, medium }: { diagram: DiagramData; medium: DiagramMedium }) {
  const steps = diagram.nodes.map((node, index) => {
    if (!node.lane || !node.column) throw new Error(`Git step ${node.id} needs a lane and column`);
    return { key: node.id, lane: node.lane, column: node.column, number: index + 1,
      action: <span className={medium === 'print' ? 'text-[8pt]' : 'text-[12pt]'}>{node.title}</span>,
      detail: <span className={medium === 'print' ? 'text-[7.5pt]' : 'text-[10.5pt]'}>{node.body}</span> };
  });
  return <div>
    <FlowDiagram lanes={lanes.map(lane => ({ ...lane, label: <span className={medium === 'print' ? 'text-[8pt]' : 'text-[11.25pt]'}>{lane.label}</span> }))}
      steps={steps} columns={6} laneWidthMm={medium === 'print' ? 32 : 38}
      stepOffsetMm={medium === 'print' ? 18 : 35} rowHeightMm={medium === 'print' ? 30 : 32}
      showLaneDetails={false} showLegend={false}
      edges={diagram.edges.map(edge => ({ from: edge.from, to: edge.to, variant: edge.kind === 'return' ? 'return' : 'primary', label: edge.label }))} />
    <p className={`m-0 ${medium === 'print' ? 'text-[8pt] leading-[12pt] mt-3' : 'text-[10.5pt] leading-6 mt-5'}`} style={{ color: COLORS.muted }}>{diagram.operating}</p>
  </div>;
}

import React from 'react';
import BoxNode from '@flanksource/facet/diagram/BoxNode';
import { COLORS } from '@flanksource/facet/diagram/colors';
import type { DiagramMedium, DiagramNodeData } from './types';

export function Node({ node, id, medium, output = false }: { node: DiagramNodeData; id: string; medium: DiagramMedium; output?: boolean }) {
  return <BoxNode id={id} minWidth="0" compact shadow="shadow-none"
    headerColor={output ? COLORS.outputBorder : COLORS.primary}
    borderColor={output ? COLORS.outputBorder : COLORS.primary} bodyColor={COLORS.background}
    title={<span className={`block font-bold ${medium === 'print' ? 'text-[9pt] leading-[12pt]' : 'text-[13.5pt] leading-6'}`}>{node.title}</span>}>
    <p className={`m-0 ${medium === 'print' ? 'text-[8pt] leading-[11pt]' : 'text-[11.25pt] leading-[15.75pt]'}`} style={{ color: COLORS.muted }}>{node.body}</p>
  </BoxNode>;
}

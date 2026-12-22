// @live
import React from 'react';
import { validateDiagram } from './model.mjs';
import { KernelDiagram } from './Kernel';
import { CycleDiagram } from './Cycle';
import { LineageDiagram } from './Lineage';
import { GitDiagram } from './Git';
import type { DiagramData, DiagramMedium } from './types';

const layouts = { kernel: KernelDiagram, cycle: CycleDiagram, lineage: LineageDiagram, git: GitDiagram };

export function DiagramFrame({ diagram, medium = 'print' }: { diagram: DiagramData; medium?: DiagramMedium }) {
  validateDiagram(diagram);
  const Layout = layouts[diagram.id as keyof typeof layouts];
  if (!Layout) throw new Error(`Unknown diagram layout: ${diagram.id}`);
  return <figure className={`m-0 max-w-full rounded-xl border border-slate-200 bg-white ${medium === 'print' ? 'w-[150mm] p-3' : 'w-[270mm] p-6'}`}>
    <Layout diagram={diagram} medium={medium} />
    <figcaption className={`text-slate-600 mb-0 ${medium === 'print' ? 'text-[8pt] leading-[11pt] mt-3' : 'text-[11.25pt] leading-6 mt-5'}`}>{diagram.caption}</figcaption>
  </figure>;
}

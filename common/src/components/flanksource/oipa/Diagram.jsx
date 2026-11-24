import React, { useEffect, useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { DiagramFrame } from './native/Frame';
import { validateDiagram } from './native/model.mjs';
import content from './content.json';

function DiagramOutline({ diagram }) {
  const names = new Map(diagram.nodes.map(node => [node.id, node.title]));
  return <div className="rounded-xl border border-slate-200 bg-white p-5">
    <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
      {diagram.nodes.map(node => <li key={node.id} className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="font-bold text-slate-900 mt-0 mb-2">{node.title}</p><p className="text-sm text-slate-700 mb-0">{node.body}</p>
      </li>)}
    </ul>
    <ul className="text-sm leading-6 text-slate-600 mt-5 pl-5">
      {diagram.edges.map(edge => <li key={`${edge.from}-${edge.to}`}>{names.get(edge.from)} → {names.get(edge.to)}{edge.label && <span>: {edge.label}</span>}</li>)}
    </ul>
    <p className="text-sm leading-6 text-blue-700 mt-5 mb-0">{diagram.operating}</p>
    <p className="text-sm leading-6 text-slate-600 mt-4 mb-0">{diagram.caption}</p>
  </div>;
}

function LiveDiagram({ diagram }) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1100px)');
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return wide ? <DiagramFrame diagram={diagram} medium="screen" /> : <DiagramOutline diagram={diagram} />;
}

export default function OipaDiagram({ name, title = true }) {
  const diagram = content.diagrams.find(item => item.id === name);
  if (!diagram) throw new Error(`Unknown OIPA diagram: ${name}`);
  validateDiagram(diagram);
  return <figure className="m-0" aria-label={diagram.title}>
    {title && <h3 className="text-xl font-bold text-slate-900 mb-3">{diagram.title}</h3>}
    <BrowserOnly fallback={<DiagramOutline diagram={diagram} />}>{() => <LiveDiagram diagram={diagram} />}</BrowserOnly>
    <figcaption className="text-sm leading-6 text-slate-600 mt-5">{diagram.feedback}</figcaption>
  </figure>;
}

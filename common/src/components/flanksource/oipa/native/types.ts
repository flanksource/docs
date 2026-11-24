export interface DiagramNodeData {
  id: string;
  title: string;
  body: string;
  lane?: string;
  column?: number;
}

export interface DiagramData {
  id: string;
  title: string;
  caption: string;
  feedback: string;
  operating: string;
  nodes: DiagramNodeData[];
  edges: { from: string; to: string; kind: string; label: string }[];
}

export type DiagramMedium = 'print' | 'screen';

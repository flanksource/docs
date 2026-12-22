export function validateDiagram(diagram) {
  if (!diagram.id || !Array.isArray(diagram.nodes) || !diagram.nodes.length || !Array.isArray(diagram.edges)) {
    throw new Error('A diagram requires an identity, nodes and explicit edges');
  }
  const ids = new Set();
  for (const node of diagram.nodes) {
    if (!node.id || ids.has(node.id)) throw new Error(`Duplicate or missing node identity in ${diagram.id}: ${node.id}`);
    ids.add(node.id);
  }
  for (const edge of diagram.edges) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) throw new Error(`Unknown endpoint in ${diagram.id}: ${edge.from} → ${edge.to}`);
    if (!['primary', 'alternate', 'return', 'reference'].includes(edge.kind)) throw new Error(`Unknown relationship in ${diagram.id}: ${edge.kind}`);
  }
}

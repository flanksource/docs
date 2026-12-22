const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const blockedFamilies = new Set(['serve', 'install', 'plugin', 'config', 'mock', 'settings', 'memory', 'help', 'completion']);

export function contactHref({ page, search = '', guide }) {
  if (!['landing', 'developers', 'executives', 'home'].includes(page)) throw new Error(`Unknown OIPA page: ${page}`);
  const source = new URLSearchParams(search);
  const result = new URLSearchParams({ topic: 'oipa', page });
  if (guide) result.set('guide', guide);
  for (const key of attributionKeys) {
    const value = source.get(key);
    if (value) result.set(key, value);
  }
  return `/contact?${result.toString()}`;
}

export function eligibleOperations(spec) {
  if (!spec.paths || typeof spec.paths !== 'object') throw new Error('OpenAPI paths are required');
  const names = new Set();
  const families = new Set();
  let total = 0;
  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      if (!['get', 'post', 'put', 'patch', 'delete', 'head', 'options'].includes(method)) continue;
      if (!operation.operationId) throw new Error(`Missing operation identity: ${method} ${path}`);
      total++;
      const family = path.replace(/^\/api\/v1\//, '').split('/')[0];
      if (blockedFamilies.has(family)) continue;
      if (names.has(operation.operationId)) throw new Error(`Duplicate operation: ${operation.operationId}`);
      names.add(operation.operationId);
      families.add(family);
    }
  }
  return { total, eligible: names.size, families: families.size, names: [...names].sort() };
}

const PLAIN = /^[A-Za-z0-9_][\w./:@-]*$/;

const indent = (text, spaces) => text.split('\n').map(line => (line ? ' '.repeat(spaces) + line : line)).join('\n');

// Helm expands "a.b.c" in --set, but not in a values file.
function nest(values) {
  const root = {};
  for (const [path, value] of Object.entries(values)) {
    const keys = path.split('.');
    const last = keys.pop();
    let section = root;
    keys.forEach((key, depth) => {
      section[key] ??= {};
      if (typeof section[key] !== 'object') throw new Error(`"${path}" sets a section, but "${keys.slice(0, depth + 1).join('.')}" already has a value`);
      section = section[key];
    });
    section[last] = value;
  }
  return root;
}

function toYaml(section) {
  return Object.entries(section).map(([key, value]) => {
    if (value !== null && typeof value === 'object') return `${key}:\n${indent(toYaml(value), 2)}`;
    return `${key}: ${PLAIN.test(String(value)) ? value : JSON.stringify(String(value))}`;
  }).join('\n');
}

export function helmCommand({ repo, repoName, chart, namespace, createNamespace = true, createRepo = true, wait = true, values = {}, valueFile = null, args = [] }) {
  const install = [
    `helm install ${chart} ${repoName}/${chart}`,
    `-n ${namespace}${createNamespace ? ' --create-namespace' : ''}`,
    ...Object.entries(values).map(([key, value]) => (value === '' || PLAIN.test(String(value)) ? `--set ${key}=${value}` : `--set '${key}=${value}'`)),
    ...(valueFile ? ['-f values.yaml'] : []),
    ...args,
    ...(wait ? ['--wait'] : []),
  ].join(' \\\n  ');
  return `${valueFile ? `cat > values.yaml << EOF\n${valueFile.trim()}\nEOF\n\n` : ''}${createRepo ? `helm repo add ${repoName} ${repo}\nhelm repo update\n` : ''}${install}\n`;
}

export function helmRelease({ repo, repoName, chart, namespace, createNamespace = true, createRepo = true, values = {}, valueFile = null }) {
  const documents = [];
  if (createNamespace) documents.push(`apiVersion: v1
kind: Namespace
metadata:
  name: ${namespace}
`);
  if (createRepo) documents.push(`apiVersion: source.toolkit.fluxcd.io/v1
kind: HelmRepository
metadata:
  name: ${repoName}
  namespace: ${namespace}
spec:
  interval: 5m0s
  url: ${repo}
`);
  const settings = [Object.keys(values).length && toYaml(nest(values)), valueFile?.trim()].filter(Boolean).join('\n');
  documents.push(`apiVersion: helm.toolkit.fluxcd.io/v2
kind: HelmRelease
metadata:
  name: ${chart}
  namespace: ${namespace}
spec:
  chart:
    spec:
      chart: ${chart}
      sourceRef:
        kind: HelmRepository
        name: ${repoName}
        namespace: ${namespace}
  interval: 5m
${settings ? `  values:\n${indent(settings, 4)}\n` : ''}`);
  return documents.join('---\n');
}

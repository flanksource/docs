import { expect, it } from 'vitest';
import { helmCommand, helmRelease } from './helmInstall.mjs';

const options = { repo: 'https://example.com/charts', repoName: 'acme', chart: 'agent', namespace: 'ops' };

it('nests dotted keys in the Flux values and quotes what YAML would misread', () => {
  const values = { 'upstream.agentName': 'YOUR_LOCAL_NAME', 'upstream.password': '', 'global.ui.host': 'DOMAIN', 'global.ui.tls': true, name: '<your name>' };
  expect(helmRelease({ ...options, values, createNamespace: false, createRepo: false })).toBe(`apiVersion: helm.toolkit.fluxcd.io/v2
kind: HelmRelease
metadata:
  name: agent
  namespace: ops
spec:
  chart:
    spec:
      chart: agent
      sourceRef:
        kind: HelmRepository
        name: acme
        namespace: ops
  interval: 5m
  values:
    upstream:
      agentName: YOUR_LOCAL_NAME
      password: ""
    global:
      ui:
        host: DOMAIN
        tls: true
    name: "<your name>"
`);
});

it('adds a values file to the Flux values at the right depth', () => {
  const valueFile = '\nserviceAccount:\n  annotations:\n    role: reader\n';
  expect(helmRelease({ ...options, values: { a: 1 }, valueFile, createNamespace: false, createRepo: false })).toContain(`  values:
    a: 1
    serviceAccount:
      annotations:
        role: reader
`);
});

it('leaves values out of the Flux release when there are none', () => {
  expect(helmRelease({ ...options, createNamespace: false, createRepo: false })).not.toContain('values');
});

it('rejects a key that is both a value and a section', () => {
  expect(() => helmRelease({ ...options, values: { a: 1, 'a.b': 2 } })).toThrow('"a.b" sets a section, but "a" already has a value');
});

it('writes the values file, passes it with -f and quotes values the shell would misread', () => {
  expect(helmCommand({ ...options, values: { 'upstream.password': '', name: '<your name>' }, valueFile: '\na:\n  b: 1\n', args: ['--devel', '--timeout 5m'] })).toBe(`cat > values.yaml << EOF
a:
  b: 1
EOF

helm repo add acme https://example.com/charts
helm repo update
helm install agent acme/agent \\
  -n ops --create-namespace \\
  --set upstream.password= \\
  --set 'name=<your name>' \\
  -f values.yaml \\
  --devel \\
  --timeout 5m \\
  --wait
`);
});

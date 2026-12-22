import { expect, it } from 'vitest';
import { checkYaml, crdSchemas, schemaValidator, yamlBlocks } from './check-examples.mjs';

const validate = schemaValidator(crdSchemas([{
  kind: 'CustomResourceDefinition',
  spec: {
    names: { kind: 'Canary' },
    versions: [{ storage: true, schema: { openAPIV3Schema: { type: 'object', properties: {
      apiVersion: { type: 'string' }, kind: { type: 'string' }, metadata: { type: 'object' },
      spec: { type: 'object', properties: { url: { type: 'string' }, on: { type: 'string', enum: ['pass', 'fail'] }, port: { 'x-kubernetes-int-or-string': true }, raw: { type: 'object', 'x-kubernetes-preserve-unknown-fields': true } } },
    } } } }],
  },
}]));
const canary = spec => `apiVersion: canaries.flanksource.com/v1\nkind: Canary\nspec:\n${spec}`;

it('finds YAML blocks inside lists and removes their margin', () => {
  expect(yamlBlocks('1. Step\n   ```yaml title="a.yaml"\n   a:\n     b: 1\n   ```\n```json\n{}\n```\n```yaml file=<rootDir>/modules/x.yaml\n```\n')).toEqual([
    { line: 2, file: undefined, body: 'a:\n  b: 1' },
    { line: 9, file: '<rootDir>/modules/x.yaml', body: '' },
  ]);
});

it('checks each resource in a block', () => {
  expect(checkYaml(`${canary('  url: https://example.com')}\n---\n${canary('  link: x\n  on: maybe')}`, validate)).toEqual({
    checked: 2,
    problems: ['Canary.spec must NOT have additional properties: link', 'Canary.spec.on must be equal to one of the allowed values: pass, fail'],
  });
});

it('accepts what the definition leaves open', () => {
  expect(checkYaml(canary('  port: "80"\n  raw:\n    anything: true'), validate).problems).toEqual([]);
});

it('reports unknown kinds and broken YAML in a resource', () => {
  expect(checkYaml('apiVersion: canaries.flanksource.com/v1\nkind: Canaries', validate).problems).toEqual(['Canaries is not a kind the products define']);
  expect(checkYaml(canary('  url: "open\n'), validate).problems[0]).toMatch(/^invalid YAML: /);
});

it('ignores other YAML', () => {
  expect(checkYaml('apiVersion: v1\nkind: Secret\nstringData: {}', validate)).toEqual({ checked: 0, problems: [] });
  expect(checkYaml('http:\n  - url: https://example.com', validate)).toEqual({ checked: 0, problems: [] });
});

// Checks every Flanksource custom resource shown in the docs against the custom resource definitions the products install.
// Usage: node scripts/check-examples.mjs [--json] [--modules folder] [text in the page's path]
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import Ajv from 'ajv';
import { parseAllDocuments } from 'yaml';

const ROOT = resolve(fileURLToPath(import.meta.url), '../../..');
const DOCS = [{ site: 'mission-control', folders: ['docs', 'blog'] }, { site: 'canary-checker', folders: ['docs'] }];
const CRDS = ['canary-checker/config/deploy', 'config-db/chart/crds', 'mission-control/config/crds'];

export function yamlBlocks(text) {
  const lines = text.split('\n');
  const blocks = [];
  for (let index = 0; index < lines.length; index += 1) {
    const open = lines[index].match(/^(\s*)(`{3,})ya?ml\b(.*)$/);
    if (!open) continue;
    const [, margin, fence, meta] = open;
    const body = [];
    const line = index + 1;
    for (index += 1; index < lines.length && !lines[index].trim().startsWith(fence); index += 1) {
      body.push(lines[index].startsWith(margin) ? lines[index].slice(margin.length) : lines[index].trimStart());
    }
    blocks.push({ line, file: meta.match(/file=(\S+)/)?.[1], body: body.join('\n') });
  }
  return blocks;
}

// An imported file can end in a line range such as #L5-L9. A part of a resource can't be checked on its own.
export function source(block, siteRoot, folder) {
  if (!block.file) return block.body;
  const [file, range] = block.file.replace('<rootDir>', siteRoot).split('#');
  const path = resolve(folder, file);
  if (!existsSync(path)) throw new Error(`the example file ${block.file} doesn't exist`);
  return range ? null : readFileSync(path, 'utf8');
}

export function checkYaml(text, validate) {
  const problems = [];
  let checked = 0;
  for (const document of parseAllDocuments(text, { uniqueKeys: true })) {
    const value = document.errors.length ? null : document.toJS();
    const isResource = /^\s*kind:/m.test(text) && /flanksource\.com\//.test(value?.apiVersion ?? text);
    if (document.errors.length) {
      if (isResource) problems.push(`invalid YAML: ${document.errors[0].message.split('\n')[0]}`);
      continue;
    }
    if (!isResource || !value?.kind) continue;
    checked += 1;
    problems.push(...validate(value));
  }
  return { checked, problems };
}

// A cluster silently drops fields a definition doesn't list, so here they count as mistakes.
export function strict(schema) {
  if (Array.isArray(schema)) return schema.map(strict);
  if (typeof schema !== 'object' || schema === null) return schema;
  const { properties, items, additionalProperties, 'x-kubernetes-int-or-string': intOrString, 'x-kubernetes-preserve-unknown-fields': open, ...rest } = schema;
  return {
    ...rest,
    ...(intOrString && { type: ['integer', 'string'] }),
    ...(properties && { properties: Object.fromEntries(Object.entries(properties).map(([name, value]) => [name, strict(value)])) }),
    ...(items && { items: strict(items) }),
    ...(additionalProperties !== undefined ? { additionalProperties: strict(additionalProperties) } : properties && !open && { additionalProperties: false }),
  };
}

export function crdSchemas(documents) {
  return Object.fromEntries(documents.filter(document => document?.kind === 'CustomResourceDefinition').map(({ spec }) => {
    const { properties, ...schema } = spec.versions.find(({ storage }) => storage).schema.openAPIV3Schema;
    return [spec.names.kind, strict({ ...schema, properties: { ...properties, metadata: { type: 'object' } } })];
  }));
}

export function schemaValidator(schemas) {
  const ajv = new Ajv({ allErrors: true, strict: false, validateFormats: false });
  const compiled = {};
  return resource => {
    const { kind } = resource;
    if (!schemas[kind]) return [`${kind} is not a kind the products define`];
    compiled[kind] ??= ajv.compile(schemas[kind]);
    if (compiled[kind](resource)) return [];
    return [...new Set(compiled[kind].errors.map(({ instancePath, message, params }) =>
      `${kind}${instancePath.replaceAll('/', '.')} ${message}${params.additionalProperty ? `: ${params.additionalProperty}` : ''}${params.allowedValues ? `: ${params.allowedValues.join(', ')}` : ''}`))];
  };
}

function definitions(modules) {
  return CRDS.flatMap(folder => readdirSync(join(modules, folder)).filter(name => /\.ya?ml$/.test(name))
    .flatMap(name => parseAllDocuments(readFileSync(join(modules, folder, name), 'utf8')).map(document => document.toJS())));
}

// Some folders link to the other site's docs or into the modules, so each file counts once, under its real path.
function markdown(folder) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && /\.mdx?$/.test(entry.name)).map(entry => realpathSync(join(entry.parentPath, entry.name)))
    .filter(path => !path.startsWith(join(ROOT, 'modules')) && !path.endsWith('_template.mdx')).sort();
}

function main() {
  const { values, positionals } = parseArgs({ options: { json: { type: 'boolean' }, modules: { type: 'string', default: join(ROOT, 'modules') } }, allowPositionals: true });
  const validate = schemaValidator(crdSchemas(definitions(values.modules)));
  const findings = [];
  const visited = new Set();
  let checked = 0;
  for (const { site, folders } of DOCS) {
    for (const path of folders.flatMap(folder => markdown(join(ROOT, site, folder)))) {
      if (visited.has(path) || !path.includes(positionals[0] ?? '')) continue;
      visited.add(path);
      for (const block of yamlBlocks(readFileSync(path, 'utf8'))) {
        const where = { page: `${relative(ROOT, path)}:${block.line}`, ...(block.file && { file: block.file }) };
        try {
          const text = source(block, join(ROOT, site), dirname(path));
          if (text === null) continue;
          const result = checkYaml(text, validate);
          checked += result.checked;
          if (result.problems.length) findings.push({ ...where, problems: result.problems });
        } catch (error) {
          findings.push({ ...where, problems: [error.message] });
        }
      }
    }
  }
  if (values.json) console.log(JSON.stringify(findings, null, 2));
  else for (const { page, file, problems } of findings) console.log(`${page}${file ? ` (${file})` : ''}\n${problems.map(problem => `  ${problem}`).join('\n')}`);
  console.error(`${checked} resources checked, ${findings.length} examples with problems`);
  process.exitCode = findings.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

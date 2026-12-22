import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Canary Checker's scripting and secrets docs are also linked into the reference section, which is the address search engines should use.
export function mainAddress(path) {
  return path
    .replace(/^\/docs\/guide\/canary-checker\/scripting(?=\/|$)/, '/docs/reference/scripting')
    .replace(/^\/docs\/guide\/canary-checker\/concepts\/secret-management$/, '/docs/reference/env-var')
    .replace(/^\/docs\/guide\/canary-checker\/types$/, '/docs/reference/types')
    .replace(/^\/docs\/guide\/canary-checker\/concepts\/image-variants$/, '/docs/reference/image-variants');
}

// The sitemap must list the same addresses as each page's canonical link, where only docs section indexes end in a slash.
export async function createSitemapItems({ defaultCreateSitemapItems, ...params }) {
  const items = await defaultCreateSitemapItems(params);
  return items
    .map(item => { const url = new URL(item.url); return { ...item, url: url.pathname === '/' || url.pathname.startsWith('/docs/') ? url.href : url.href.replace(/\/$/, '') }; })
    .filter(({ url }) => { const { pathname } = new URL(url); return mainAddress(pathname) === pathname; });
}

export function addNoindex(html, name) {
  if (!html.includes('<head>')) throw new Error(`${name} has no <head> to add noindex to`);
  return html.replace('<head>', '<head><meta name="robots" content="noindex">');
}

// Diagrams are shown in frames. Without this, search engines can list each one as a page of its own.
export function hideDiagramsFromSearch(outDir) {
  const root = join(outDir, 'diagrams');
  const files = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'));
  if (!files.length) throw new Error(`Expected diagrams in ${root}, found none`);
  for (const file of files) writeFileSync(join(root, file), addNoindex(readFileSync(join(root, file), 'utf8'), file));
}

// Some readers still ask for /docs/llms.txt.
export function copyLlmsTxt(outDir) {
  copyFileSync(join(outDir, 'llms.txt'), join(outDir, 'docs', 'llms.txt'));
}

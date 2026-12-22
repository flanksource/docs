// facet embeds every alphabet of every font weight in each diagram, about 2 MB a file.
// Run after rendering: node scripts/trim-diagram-fonts.mjs static/diagrams/oipa/*.html
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const FACE = /(?:\/\*[^*]*\*\/\s*)?@font-face\s*\{[^}]*\}\s*/g;

function usesRange(face, characters) {
  const ranges = face.match(/unicode-range:\s*([^;}]+)/)?.[1];
  if (!ranges) return true;
  return ranges.split(',').some(range => {
    const [first, last = first] = range.trim().replace(/^U\+/i, '').split('-').map(hex => parseInt(hex, 16));
    return characters.some(character => character >= first && character <= last);
  });
}

export function trimFonts(html) {
  const text = html.replace(FACE, '').replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
  const characters = [...new Set([...text].map(character => character.codePointAt(0)))].filter(character => character > 0x20);
  const groups = new Map();
  for (const [face] of html.matchAll(FACE)) {
    if (!usesRange(face, characters)) continue;
    const key = face.replace(/font-weight:\s*\d+/, '');
    groups.set(key, [...(groups.get(key) || []), Number(face.match(/font-weight:\s*(\d+)/)?.[1])]);
  }
  const written = new Set();
  return html.replace(FACE, face => {
    const key = face.replace(/font-weight:\s*\d+/, '');
    const weights = groups.get(key);
    if (!weights || written.has(key)) return '';
    written.add(key);
    // The same file under several weights is a variable font, so one rule can cover the whole range.
    return weights.length === 1 ? face : face.replace(/font-weight:\s*\d+/, `font-weight: ${Math.min(...weights)} ${Math.max(...weights)}`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const path of process.argv.slice(2)) {
    const html = readFileSync(path, 'utf8');
    const trimmed = trimFonts(html);
    writeFileSync(path, trimmed);
    console.log(`${path}: ${html.length >> 10}K -> ${trimmed.length >> 10}K`);
  }
}

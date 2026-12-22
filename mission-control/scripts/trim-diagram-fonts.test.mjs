import { expect, it } from 'vitest';
import { trimFonts } from './trim-diagram-fonts.mjs';

const face = (weight, data, range) => `@font-face { font-family: 'Fira'; font-weight: ${weight}; src: url("data:${data}"); unicode-range: ${range}; }\n`;

it('drops unused alphabets and merges the weights of one variable font', () => {
  const html = `<style>${face(400, 'latin', 'U+0000-00FF')}${face(400, 'greek', 'U+0370-03FF')}${face(700, 'latin', 'U+0000-00FF')}</style><p>Hello</p>`;
  expect(trimFonts(html)).toBe(`<style>${face('400 700', 'latin', 'U+0000-00FF')}</style><p>Hello</p>`);
});

it('keeps an alphabet the text uses and weights that are different files', () => {
  const html = `<style>${face(400, 'regular', 'U+0000-00FF')}${face(700, 'bold', 'U+0000-00FF')}${face(400, 'maths', 'U+2212')}</style><p>−12.42 &#x2212;</p>`;
  expect(trimFonts(html)).toBe(html);
});

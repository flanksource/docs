import { expect, test } from 'vitest';
import { isSitePage } from './links.mjs';

test('only pages of this site open without a reload', () => {
  const links = ['/', '/oipa', '/#workflow', '/contact?topic=sap', '/blog/canary-checker-v1.2',
    '#faq', '/resources/oipa/guide.pdf', '/resources/oipa/guide.pdf?utm_source=ad', '//example.com/x',
    'https://example.com', 'mailto:hi@example.com', 'tel:+15550100'];
  expect(links.filter(isSitePage)).toEqual(links.slice(0, 5));
});

import { describe, expect, it } from 'vitest';
import { addNoindex, createSitemapItems, mainAddress } from './search-files.mjs';

describe('sitemap', () => {
  it('matches the canonical links and lists a shared doc once', async () => {
    const urls = ['/', '/pricing/', '/docs/', '/docs/how-it-works', '/docs/guide/canary-checker/scripting/', '/docs/guide/canary-checker/scripting/cel', '/docs/reference/scripting/cel'];
    const items = await createSitemapItems({ defaultCreateSitemapItems: async () => urls.map(path => ({ url: `https://flanksource.com${path}` })) });
    expect(items.map(({ url }) => url)).toEqual(['', 'pricing', 'docs/', 'docs/how-it-works', 'docs/reference/scripting/cel'].map(path => `https://flanksource.com/${path}`));
  });

  it('only redirects the docs that exist twice', () => {
    expect(['/docs/guide/canary-checker/scripting', '/docs/guide/canary-checker/scripting-tips', '/docs/guide/canary-checker/types'].map(mainAddress))
      .toEqual(['/docs/reference/scripting', '/docs/guide/canary-checker/scripting-tips', '/docs/reference/types']);
  });
});

describe('addNoindex', () => {
  it('adds the tag, and rejects a file it can not change', () => {
    expect(addNoindex('<html><head><title>a</title></head></html>', 'a.html')).toBe('<html><head><meta name="robots" content="noindex"><title>a</title></head></html>');
    expect(() => addNoindex('<p>', 'b.html')).toThrow('b.html has no <head>');
  });
});

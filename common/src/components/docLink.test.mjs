import { describe, expect, it } from 'vitest';
import { resolveDocLink } from './docLink.mjs';

describe('resolveDocLink', () => {
  it('resolves relative links from a page', () => {
    expect(['../concepts/metrics', './sql', 'sql#rows', '../types?a=1#b'].map(href => resolveDocLink(href, '/docs/reference/http')))
      .toEqual(['/docs/concepts/metrics', '/docs/reference/sql', '/docs/reference/sql#rows', '/docs/types?a=1#b']);
  });

  it('resolves relative links from a section index, whose route ends in a slash', () => {
    expect(resolveDocLink('aws', '/docs/reference/connections/')).toBe('/docs/reference/connections/aws');
  });

  it('leaves full paths, anchors and other sites alone', () => {
    const links = ['/docs/types', '#fields', 'https://cel.dev/', 'mailto:a@example.com', undefined];
    expect(links.map(href => resolveDocLink(href, '/docs/reference/http'))).toEqual(links);
  });
});

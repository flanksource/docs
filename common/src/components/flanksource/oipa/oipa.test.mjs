import { describe, expect, it } from 'vitest';
import catalog from '../marketing/content.json';
import { cycle, signoff } from '../products/explainer/content/oipa.mjs';
import { validateSequence } from '../products/explainer/timeline.mjs';
import { contactHref } from './campaign.mjs';
import * as executives from './executiveCopy.mjs';
import { CASES, money, premiumCase } from './premiumCase.mjs';

describe('premium case', () => {
  it.each(CASES)('$id: selected premium minus credit is the net premium', ({ selected, credit, net }) => {
    expect(selected - credit).toBeCloseTo(net, 10);
  });

  it('rejects a negative net premium and accepts the rest', () => {
    expect(CASES.map(({ net, errors }) => errors.length > 0 === net < 0)).toEqual(CASES.map(() => true));
  });

  it('formats money with a minus sign and rejects unknown cases', () => {
    expect([money(-12.42), money(1412.58), money(0)]).toEqual(['−12.42', '1,412.58', '0.00']);
    expect(() => premiumCase('nope')).toThrow('Unknown premium case "nope"');
  });
});

it.each([['cycle', cycle], ['signoff', signoff]])('accepts the %s sequence', (_, sequence) => {
  expect(() => validateSequence(sequence)).not.toThrow();
});

describe('contactHref', () => {
  it.each(['landing', 'developers', 'executives', 'home'])('names the %s page and keeps campaign tags', page => {
    expect(contactHref({ page, search: '?utm_source=linkedin&other=1' })).toBe(`/contact?topic=oipa&page=${page}&utm_source=linkedin`);
  });

  it('names the requested guide', () => {
    expect(contactHref({ page: 'home', guide: 'platform-brochure' })).toBe('/contact?topic=oipa&page=home&guide=platform-brochure');
  });

  it('rejects a retired page', () => {
    expect(() => contactHref({ page: 'ide' })).toThrow('Unknown OIPA page: ide');
  });
});

describe('executive page', () => {
  it('shows the recorded amounts and one line for each policy test', () => {
    const { rows } = executives.summary;
    expect(rows[1][2]).toBe('Was refused at −$12.42. Now accepted at $1,412.58.');
    expect(rows[3][4]).toHaveLength(CASES.length);
    expect(rows[3][4].slice(1, 4)).toEqual(['No override: accepted at $1,412.58', '$1,400.00 override: accepted at $1,387.58', '$1,500.00 credit: refused, as it should be']);
  });

  const copy = JSON.stringify([executives, signoff, catalog.ide.diagrams.whoDecides.title]);

  it.each([
    ['technical terms', /\b(XML|MathVariable|SQL|JVM|UIR|ABAC|RALPH|CopyBook|worktree|Backtrace)\b/i],
    ['percentages', /\d\s?%/],
    ['savings claims', /\b(sav(e|es|ing|ings)|payback|ROI|return on investment)\b/i],
  ])('has no %s', (_, pattern) => {
    expect(copy.match(pattern)).toBeNull();
  });
});

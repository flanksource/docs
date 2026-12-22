import { expect, it } from 'vitest';
import { canonicalUrl } from './canonicalUrl.mjs';

const guide = 'https://flanksource.com/docs/guide/canary-checker';

it('points copied pages to canarychecker.io and keeps their slash', () => {
  expect([`${guide}/reference/http`, `${guide}/scripting/`].map(canonicalUrl))
    .toEqual(['https://canarychecker.io/reference/http', 'https://canarychecker.io/scripting/']);
});

it('keeps pages that canarychecker.io does not have', () => {
  const own = [guide, `${guide}/`, `${guide}/examples/jmeter`, 'https://flanksource.com/docs/reference/types', 'https://canarychecker.io/reference/http'];
  expect(own.map(canonicalUrl)).toEqual(own);
});

import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { EARLIER, ENTRIES, HOLDERS, ROOTS, WITNESSES, follow, tamper } from './ledger-content.mjs';
import { edges, validateLedgerStory } from './ledger.mjs';

const sha = (...parts) => createHash('sha256').update(Buffer.concat(parts.map(part => Buffer.from(part)))).digest();

// The same construction as Telltale's log: a salted digest for each entry, and an RFC 6962 tree over audience and digest.
const digest = (index, text) => sha('telltale vault entry v1\n', Buffer.alloc(32, index), text).toString('hex');
const leaf = value => sha([0], JSON.stringify({ audience: ['acme'], digest: value }));
function root(leaves) {
  if (leaves.length === 1) return leaves[0];
  let left = 1;
  while (left * 2 < leaves.length) left *= 2;
  return sha([1], root(leaves.slice(0, left)), root(leaves.slice(left)));
}
const text = ({ kind, by, detail }) => `${kind} ${by} ${detail}`;
const digests = entries => [...Array.from({ length: EARLIER }, (_, index) => digest(index, `entry ${index}`)), ...entries.map((entry, index) => digest(EARLIER + index, text(entry)))];
const short = value => value.slice(0, 8);
const rootOf = values => short(root(values.map(leaf)).toString('base64'));

describe('the hashes on show', () => {
  it('are the digests of the entries', () => {
    expect(ENTRIES.map(entry => entry.digest)).toEqual(digests(ENTRIES).slice(EARLIER).map(short));
  });

  it('are the roots of the tree after each entry', () => {
    const all = digests(ENTRIES);
    expect(ROOTS).toEqual(ENTRIES.map((_, index) => rootOf(all.slice(0, EARLIER + index + 1))));
  });

  it('change with one changed entry', () => {
    const { index, root: changedRoot, ...change } = tamper.change;
    const all = digests(ENTRIES.map((entry, at) => (at === index ? { ...entry, ...change } : entry)));
    expect({ digest: change.digest, root: changedRoot }).toEqual({ digest: short(all[EARLIER + index]), root: rootOf(all) });
    expect(changedRoot).not.toBe(ROOTS.at(-1));
  });
});

describe('edges', () => {
  it('joins eight entries in pairs up to one root', () => {
    expect(edges(8).map(({ level, from, to }) => [level, from, to])).toEqual([
      [0, 0.5, 1], [0, 1.5, 1], [0, 2.5, 3], [0, 3.5, 3], [0, 4.5, 5], [0, 5.5, 5], [0, 6.5, 7], [0, 7.5, 7],
      [1, 1, 2], [1, 3, 2], [1, 5, 6], [1, 7, 6], [2, 2, 4], [2, 6, 4],
    ]);
  });

  it('knows which entries are below each edge', () => {
    expect(edges(8).filter(edge => edge.first <= 2 && edge.last >= 2).map(edge => edge.level)).toEqual([0, 1, 2]);
  });

  it('rejects a number of entries that does not pair up', () => {
    expect(() => edges(6)).toThrow('power of two, got 6');
  });
});

describe('validateLedgerStory', () => {
  const step = { icon: 'key', title: 'T', detail: 'D', size: 1, seal: 'signed' };
  it.each([
    ['a missing detail', { ...step, detail: '' }, 'needs icon, title and detail'],
    ['more entries than there are', { ...step, size: 9 }, 'shows 9 of 8 entries'],
    ['an unknown seal', { ...step, seal: 'maybe' }, 'unknown seal "maybe"'],
    ['an unknown holder', { ...step, holders: { nobody: 'match' } }, 'unknown holder "nobody"'],
    ['an unknown holder state', { ...step, holders: { alice: 'odd' } }, 'unknown state "odd"'],
    ['a changed entry without a change', { ...step, tampered: 'changed' }, 'changes no entry'],
  ])('rejects %s', (_, bad, message) => {
    expect(() => validateLedgerStory({ entries: ENTRIES, holders: HOLDERS }, { id: 'x', steps: [bad] })).toThrow(message);
  });

  it('accepts what is published', () => {
    expect(() => [follow, tamper].forEach(story => validateLedgerStory({ entries: ENTRIES, holders: HOLDERS }, story))).not.toThrow();
  });
});

it('adds entries and never removes them while a request is followed', () => {
  const sizes = follow.steps.map(step => step.size);
  expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
  expect(sizes.at(-1)).toBe(ENTRIES.length);
});

it('lets nobody give a share before the witnesses signed', () => {
  expect([...follow.steps, ...tamper.steps].filter(step => step.seal !== 'signed' && Object.values(step.holders || {}).includes('gave'))).toEqual([]);
});

it('records that a share was given by as many holders as gave one', () => {
  const gave = follow.steps.find(step => Object.values(step.holders || {}).includes('gave'));
  expect(ENTRIES.slice(0, gave.size).filter(entry => entry.kind === 'release')).toHaveLength(Object.keys(gave.holders).length);
});

it('has two witnesses, so that the example can need both', () => {
  expect(WITNESSES).toHaveLength(2);
});

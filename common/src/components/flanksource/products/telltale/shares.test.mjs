import { describe, expect, it } from 'vitest';
import { GROUPS, attack, recover, split } from './shares-content.mjs';
import { tally, validateStory } from './shares.mjs';

describe('tally', () => {
  const groups = [{ id: 'a', need: 2, members: [{ id: 'a1' }, { id: 'a2' }] }, { id: 'b', need: 1, members: [{ id: 'b1' }] }];

  it('opens only when every group has enough', () => {
    expect(tally(groups, { a1: 'given', a2: 'given' }, 'given')).toEqual({ counts: { a: 2, b: 0 }, opens: false });
    expect(tally(groups, { a1: 'given', a2: 'given', b1: 'given' }, 'given')).toEqual({ counts: { a: 2, b: 1 }, opens: true });
  });

  it('counts only the wanted state', () => {
    expect(tally(groups, { a1: 'stolen', a2: 'lost', b1: 'stolen' }, 'stolen')).toEqual({ counts: { a: 1, b: 1 }, opens: false });
  });
});

describe('validateStory', () => {
  const step = { icon: 'key', title: 'T', detail: 'D' };
  it.each([
    ['an unknown member', { id: 'x', steps: [{ ...step, states: { nobody: 'given' } }] }, 'unknown member "nobody"'],
    ['an unknown state', { id: 'x', steps: [{ ...step, states: { 'aws-prod': 'odd' } }] }, 'unknown state "odd"'],
    ['a missing detail', { id: 'x', steps: [{ ...step, detail: '' }] }, 'needs icon, title and detail'],
  ])('rejects %s', (_, story, message) => {
    expect(() => validateStory(GROUPS, story)).toThrow(message);
  });
});

it('publishes valid stories', () => {
  expect(() => [split, attack, recover].forEach(story => validateStory(GROUPS, story))).not.toThrow();
});

it('never shows an attacker with enough shares', () => {
  const opened = attack.steps.filter(step => tally(GROUPS, step.states, 'stolen').opens).map(step => step.title);
  expect(opened).toEqual([]);
});

it('shows enough shares when people recover the secret', () => {
  expect(recover.steps.some(step => step.counting === 'given' && tally(GROUPS, step.states, 'given').opens)).toBe(true);
});

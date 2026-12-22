import { describe, expect, it } from 'vitest';
import content from '../gavel-proxy/content.json';
import captain from './content/captain.mjs';
import facet from './content/facet.mjs';
import gavel from './content/gavel.mjs';
import oipa from './content/oipa.mjs';
import sqlglot from './content/sqlglot-go.mjs';
import uir from './content/uir.mjs';
import { finished, reduce, validateContent, validateSequence } from './timeline.mjs';

const run = (state, ...types) => types.reduce((current, type) => reduce(current, { type }), state);

describe('reduce', () => {
  it('starts finished so the server renders every step', () => {
    expect(finished(3)).toEqual({ count: 3, step: 2, playing: false });
  });

  it('arms at the first step, then plays once and stops on the last', () => {
    const armed = run(finished(3), 'arm');
    expect(armed).toEqual({ count: 3, step: 0, playing: false });
    const played = run(armed, 'play', 'tick');
    expect(played).toEqual({ count: 3, step: 1, playing: true });
    expect(run(played, 'tick')).toEqual({ count: 3, step: 2, playing: false });
  });

  it('resumes from a paused step and restarts from the end', () => {
    const paused = run(finished(3), 'arm', 'play', 'tick', 'pause');
    expect(paused).toEqual({ count: 3, step: 1, playing: false });
    expect(run(paused, 'play')).toEqual({ count: 3, step: 1, playing: true });
    expect(run(finished(3), 'play')).toEqual({ count: 3, step: 0, playing: true });
  });

  it('pauses on a selected step and rejects one out of range', () => {
    expect(reduce({ count: 3, step: 0, playing: true }, { type: 'seek', step: 2 })).toEqual({ count: 3, step: 2, playing: false });
    expect(() => reduce(finished(3), { type: 'seek', step: 3 })).toThrow('step 3 is outside 0..2');
  });

  it('ignores a tick that arrives after a pause', () => {
    const paused = { count: 3, step: 0, playing: false };
    expect(run(paused, 'tick')).toEqual(paused);
  });

  it('rejects unknown actions and empty timelines', () => {
    expect(() => run(finished(3), 'rewind')).toThrow('Unknown playback action "rewind"');
    expect(() => finished(0)).toThrow('at least one step');
  });
});

describe('validateSequence', () => {
  const step = { from: 'a', to: 'b', title: 'Push', detail: 'Sends the commit.', code: 'git push' };
  const sequence = { id: 'x', parties: [{ id: 'a', name: 'A', tone: 'client' }, { id: 'b', name: 'B', tone: 'proxy' }], steps: [step], screen: { lines: [{ cmd: 'git push' }] } };

  it.each([
    ['an unknown party', { ...sequence, steps: [{ ...step, to: 'c' }] }, 'unknown party "c"'],
    ['no steps', { ...sequence, steps: [] }, 'needs steps'],
    ['a missing detail', { ...sequence, steps: [{ ...step, detail: '' }] }, 'needs title, detail and code'],
    ['an unknown tone', { ...sequence, parties: [{ id: 'a', name: 'A', tone: 'pink' }, sequence.parties[1]] }, 'unknown tone "pink"'],
    ['a screen line past the last step', { ...sequence, screen: { lines: [{ at: 1, out: 'late' }] } }, 'outside 0..1'],
    ['a screen with nothing to show', { ...sequence, screen: {} }, 'has nothing to show'],
    ['a status count that differs from the steps', { ...sequence, aside: { status: [] } }, '0 status lines for 1 steps'],
    ['a focus count that differs from the steps', { ...sequence, screen: { ...sequence.screen, code: ['a'], focus: [] } }, '0 focus ranges for 1 steps'],
    ['a focus range past the end of the code', { ...sequence, screen: { ...sequence.screen, code: ['a'], focus: [[1, 2]] } }, 'focus 1-2 is outside lines 1..1'],
    ['a duplicate party', { ...sequence, parties: [sequence.parties[0], sequence.parties[0]] }, 'duplicate party "a"'],
  ])('rejects %s', (_, value, message) => {
    expect(() => validateSequence(value)).toThrow(message);
  });
});

it('accepts the published content', () => {
  expect(() => validateContent(content)).not.toThrow();
});

it.each(Object.entries({ captain, facet, gavel, oipa, sqlglot, uir }))('accepts the published %s sequences', (_, { sequences }) => {
  expect(new Set(sequences.map(sequence => sequence.id)).size).toBe(sequences.length);
  expect(() => sequences.forEach(validateSequence)).not.toThrow();
});

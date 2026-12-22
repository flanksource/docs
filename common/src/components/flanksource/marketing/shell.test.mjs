import { describe, expect, it } from 'vitest';
import content from '../products/gavel-proxy/content.json';
import { jobStatus, shellTokens, tallest, validateLines, visibleLines, yamlTokens } from './shell.mjs';

const words = command => shellTokens(command).filter(([, text]) => text.trim());

describe('shellTokens', () => {
  it('separates the program, flags and arguments', () => {
    expect(words('gavel test --lint --remote=builder')).toEqual([
      ['program', 'gavel'], ['plain', 'test'], ['flag', '--lint'], ['flag', '--remote=builder'],
    ]);
  });

  it('finds the program after an environment assignment with a quoted value', () => {
    expect(words('GOCACHEPROG="gavel-proxy track" go test ./...')).toEqual([
      ['env', 'GOCACHEPROG='], ['string', '"gavel-proxy track"'], ['program', 'go'], ['plain', 'test'], ['plain', './...'],
    ]);
  });

  it('keeps every character', () => {
    const command = "ssh -t  -p 2222 'a b' host";
    expect(shellTokens(command).map(([, text]) => text).join('')).toBe(command);
  });
});

describe('yamlTokens', () => {
  it('separates keys, values and expressions', () => {
    expect(yamlTokens('key: go-${{ runner.os }}').filter(([kind]) => kind !== 'mark')).toEqual([['key', 'key'], ['value', 'go-'], ['expression', '${{ runner.os }}']]);
  });

  it('keeps every character of every published workflow line', () => {
    for (const [line] of [...content.workflow.before.lines, ...content.workflow.after.lines]) {
      expect(yamlTokens(line).map(([, text]) => text).join('')).toBe(line);
    }
  });
});

describe('screen lines', () => {
  const lines = [{ cmd: 'go test' }, { at: 1, until: 2, out: 'running' }, { at: 2, out: 'ok' }];

  it('replaces a spinner with its result', () => {
    expect([0, 1, 2].map(step => visibleLines(lines, step).length)).toEqual([1, 2, 2]);
    expect(visibleLines(lines, 2)[1].out).toBe('ok');
    expect(tallest(lines, 3)).toBe(2);
  });

  it('moves a job step from waiting to running to done', () => {
    expect([0, 1, 2, 3].map(step => jobStatus({ start: 1, end: 3 }, step))).toEqual(['waiting', 'running', 'running', 'done']);
  });

  it('rejects lines that can never show or have no single content', () => {
    expect(() => validateLines('x', lines, 3)).not.toThrow();
    expect(() => validateLines('x', [{ at: 3, out: 'late' }], 3)).toThrow('outside 0..3');
    expect(() => validateLines('x', [{ at: 1 }], 3)).toThrow('needs either cmd or out');
  });
});

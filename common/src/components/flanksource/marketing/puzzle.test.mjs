import { expect, it } from 'vitest';
import { ASSEMBLY_SECONDS, COUNT, HEIGHT, puzzle, ROOF, separation, WALL, WIDTH } from './puzzle.mjs';

const area = outline => outline.reduce((total, [x, y], index) => {
  const [nextX, nextY] = outline[(index + 1) % outline.length];
  return total + (x * nextY - nextX * y) / 2;
}, 0);
const key = ([x, y]) => `${x.toFixed(6)},${y.toFixed(6)}`;

it('fits the pieces together with no gap or overlap', () => {
  const { foundations, factory } = puzzle();
  const factoryPoints = new Set(factory.map(key));
  foundations.forEach((outline, index) => {
    const knob = outline.filter(([, y]) => y < 0);
    expect(knob.length).toBeGreaterThan(5);
    expect(knob.every(point => factoryPoints.has(key(point)))).toBe(true);
    if (!index) return;
    const shared = new Set(foundations[index - 1].map(key));
    expect(outline.filter(point => shared.has(key(point))).length).toBeGreaterThan(10);
  });
  const knobs = foundations.reduce((total, outline) => total + area(outline), 0) - COUNT * WIDTH * HEIGHT;
  expect(knobs).toBeGreaterThan(0);
  expect(area(factory) + knobs).toBeCloseTo(COUNT * WIDTH * (WALL + ROOF / 2), 3);
});

it('parts the pieces, then leaves them locked', () => {
  expect([0, 1, ASSEMBLY_SECONDS, 60].map(separation)).toEqual([0, 1, 0, 0]);
  const path = Array.from({ length: 241 }, (_, index) => separation((index * ASSEMBLY_SECONDS) / 240));
  expect(path.every(value => value >= 0 && value <= 1)).toBe(true);
  expect(Math.max(...path.slice(1).map((value, index) => Math.abs(value - path[index])))).toBeLessThan(0.08);
});

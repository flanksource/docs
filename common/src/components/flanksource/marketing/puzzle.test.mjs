import { expect, it } from 'vitest';
import { camera, DEPTH, HEIGHT, puzzle, sides, WIDTH } from './puzzle.mjs';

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
  const knobs = foundations.reduce((total, outline) => total + area(outline), 0) - 4 * WIDTH * HEIGHT;
  expect(knobs).toBeGreaterThan(0);
  expect(area(factory) + knobs).toBeCloseTo(4 * WIDTH * 130 + 4 * (WIDTH * 46) / 2 + 36 * 34 + (36 * (70 + 106)) / 2 * (46 / WIDTH), 3);
});

it('shows only the sides that face the camera', () => {
  const outline = [[0, 0], [10, 0], [10, 10], [0, 10]];
  const seen = view => sides({ outline, view: camera({ centre: 5, ...view }) }).length;
  expect([seen({ yaw: 0, pitch: 0 }), seen({ yaw: 0, pitch: 0.3 }), seen({ yaw: -0.4, pitch: 0.3 })]).toEqual([0, 1, 2]);
});

it('places labels where it projects the front of a piece', () => {
  const view = camera({ yaw: -0.5, pitch: 0.3, centre: 300 });
  const offset = [4, 5, 6];
  const [a, b, c, d, e, f] = view.matrix(offset);
  const [x, y] = [120, 40];
  const [projectedX, projectedY] = view.project([x + offset[0], y + offset[1], offset[2]]);
  expect([a * x + c * y + e, b * x + d * y + f]).toEqual([expect.closeTo(projectedX, 6), expect.closeTo(projectedY, 6)]);
  expect(view.depth([0, 0, 0])).toBeGreaterThan(view.depth([0, 0, -DEPTH]));
});

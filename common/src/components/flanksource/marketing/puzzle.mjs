// Outlines of the puzzle pieces on the home page, seen from the front (x right, y down, 100 units to a metre in the scene).
export const COUNT = 4;
export const WIDTH = 150;
export const HEIGHT = 140;
export const WALL = 158;
export const ROOF = 60;
const KNOB = { radius: 18, neck: 10, steps: 28 };

// The points of an edge from start to end, with a round knob on its left-hand side (side 1) or right-hand side (side -1).
function knobEdge([x1, y1], [x2, y2], side = 1) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const along = [(x2 - x1) / length, (y2 - y1) / length];
  const out = [along[1] * side, -along[0] * side];
  const { radius, neck, steps } = KNOB;
  const rise = Math.sqrt(radius ** 2 - neck ** 2);
  const start = Math.atan2(-rise, -neck);
  const sweep = Math.atan2(-rise, neck) - start - 2 * Math.PI;
  const at = (distance, height) => [x1 + along[0] * distance + out[0] * height, y1 + along[1] * distance + out[1] * height];
  const knob = Array.from({ length: steps + 1 }, (_, step) => start + (sweep * step) / steps)
    .map(angle => at(length / 2 + radius * Math.cos(angle), rise + radius * Math.sin(angle)));
  return [[x1, y1], ...knob, [x2, y2]];
}

const topEdge = index => knobEdge([index * WIDTH, 0], [(index + 1) * WIDTH, 0]);
const sideEdge = index => knobEdge([index * WIDTH, 0], [index * WIDTH, HEIGHT], index % 2 ? 1 : -1);

function foundation(index) {
  const left = index * WIDTH;
  return [
    ...topEdge(index),
    ...(index === COUNT - 1 ? [[left + WIDTH, HEIGHT]] : sideEdge(index + 1).slice(1)),
    ...(index === 0 ? [[left, HEIGHT]] : sideEdge(index).reverse().slice(0, -1)),
  ];
}

// One wide piece with a saw-tooth factory roof. Its sockets are the knobs of the row below.
function factory() {
  const roof = [[0, -WALL]];
  for (let index = 1; index <= COUNT; index += 1) {
    roof.push([index * WIDTH, -WALL - ROOF]);
    if (index < COUNT) roof.push([index * WIDTH, -WALL]);
  }
  const sockets = Array.from({ length: COUNT }, (_, index) => topEdge(COUNT - 1 - index).reverse().slice(0, -1)).flat();
  return [...roof, ...sockets, [0, 0]];
}

export function puzzle() {
  return { foundations: Array.from({ length: COUNT }, (_, index) => foundation(index)), factory: factory() };
}

// How far apart the pieces are, from 0 to 1: they part, hold, then snap together with a small bounce.
export const ASSEMBLY_SECONDS = 2.4;
export function separation(seconds) {
  if (seconds <= 0 || seconds >= ASSEMBLY_SECONDS) return 0;
  if (seconds < 0.7) return 1 - (1 - seconds / 0.7) ** 3;
  if (seconds < 1.15) return 1;
  const closing = (seconds - 1.15) / 0.5;
  if (closing < 1) return 1 - closing ** 3;
  const settling = (seconds - 1.65) / (ASSEMBLY_SECONDS - 1.65);
  return 0.09 * Math.sin(settling * Math.PI) * (1 - settling);
}

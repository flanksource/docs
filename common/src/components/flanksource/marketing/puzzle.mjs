// Geometry for the 3D puzzle on the home page. Pieces are flat outlines (x right, y down) pushed back by DEPTH.
export const WIDTH = 150;
export const HEIGHT = 140;
export const DEPTH = 96;
const WALL = 130;
const ROOF = 46;
const KNOB = { radius: 17, neck: 10, steps: 12 };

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

function foundation(index, count) {
  const left = index * WIDTH;
  return [
    ...topEdge(index),
    ...(index === count - 1 ? [[left + WIDTH, HEIGHT]] : sideEdge(index + 1).slice(1)),
    ...(index === 0 ? [[left, HEIGHT]] : sideEdge(index).reverse()).slice(0, index === 0 ? 1 : -1),
  ];
}

// One wide piece with a factory roof. Its sockets are the knobs of the row below.
function factory(count) {
  const roof = [];
  for (let index = 0; index < count; index += 1) {
    const left = index * WIDTH;
    roof.push([left, -WALL - ROOF]);
    if (index === count - 1) {
      const slope = x => -WALL - ROOF + (ROOF * (x - left)) / WIDTH;
      roof.push([left + 70, slope(left + 70)], [left + 70, -WALL - ROOF - 34], [left + 106, -WALL - ROOF - 34], [left + 106, slope(left + 106)]);
    }
    roof.push([left + WIDTH, -WALL]);
  }
  const sockets = Array.from({ length: count }, (_, index) => topEdge(count - 1 - index).reverse().slice(0, -1)).flat();
  return [...roof, ...sockets, [0, 0]];
}

export function puzzle(count = 4) {
  return { foundations: Array.from({ length: count }, (_, index) => foundation(index, count)), factory: factory(count), width: count * WIDTH };
}

// Orthographic camera. A negative yaw shows the right-hand sides, a positive pitch shows the tops.
export function camera({ yaw, pitch, centre }) {
  const [sin, cos, tilt, flat] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
  return {
    // Places anything drawn in the front plane, so labels turn with their piece.
    matrix: ([x, y, z] = [0, 0, 0]) => [cos, -sin * tilt, 0, flat, (x - centre) * cos + z * sin, y * flat - (x - centre) * sin * tilt + z * cos * tilt],
    project: ([x, y, z]) => [(x - centre) * cos + z * sin, y * flat + (z * cos - (x - centre) * sin) * tilt],
    depth: ([x, y, z]) => -y * tilt + (z * cos - (x - centre) * sin) * flat,
    faces: ([x, y]) => -x * sin * flat - y * tilt > 1e-9,
  };
}

// The visible sides of a piece, as four projected corners with a brightness from 0 to 1.
export function sides({ outline, offset = [0, 0, 0], depth = DEPTH, view }) {
  return outline.flatMap((from, index) => {
    const to = outline[(index + 1) % outline.length];
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (length < 1e-9) return [];
    const normal = [(to[1] - from[1]) / length, (from[0] - to[0]) / length];
    if (!view.faces(normal)) return [];
    const corners = [[from, 0], [to, 0], [to, -depth], [from, -depth]].map(([[x, y], z]) => [x + offset[0], y + offset[1], z + offset[2]]);
    return [{
      points: corners.map(view.project),
      light: 0.3 + 0.4 * Math.max(0, -normal[1]) + 0.12 * Math.max(0, normal[0]),
      depth: corners.reduce((total, corner) => total + view.depth(corner), 0) / 4,
    }];
  });
}

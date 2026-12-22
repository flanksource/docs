// The WebGL scene behind FactoryPuzzle.jsx. It is loaded on demand, because it brings in three.js.
import {
  BoxGeometry, CanvasTexture, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  MeshStandardMaterial, NeutralToneMapping, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, PointLight, Raycaster, RepeatWrapping, Scene, Shape, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { ASSEMBLY_SECONDS, COUNT, HEIGHT, puzzle, ROOF, separation, WALL, WIDTH } from './puzzle.mjs';

export const REST = { yaw: 0.52, pitch: 0.34 };
const UNIT = 0.01;
const DEPTH = 2.1;
const BEVEL = 0.035;
const SPAN = COUNT * WIDTH * UNIT;
const EAVES = (HEIGHT + WALL) * UNIT;
const POP = 0.5;

function extrude(outline) {
  const shape = new Shape(outline.map(([x, y]) => new Vector2(x * UNIT - SPAN / 2, (HEIGHT - y) * UNIT)));
  const geometry = new ExtrudeGeometry(shape, { depth: DEPTH - 2 * BEVEL, bevelThickness: BEVEL, bevelSize: BEVEL, bevelOffset: -BEVEL, bevelSegments: 4, curveSegments: 1 });
  geometry.translate(0, 0, BEVEL - DEPTH / 2);
  return toCreasedNormals(geometry, 0.6);
}

function painted(width, height, draw) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  draw(canvas.getContext('2d'));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// Logos are drawn in white, because some of their colours disappear against their own piece.
async function whiteLogo(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, 512, 512);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, 512, 512);
  return canvas;
}

function decal({ width, height, texture }) {
  const mesh = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false, depthWrite: false }));
  mesh.position.z = DEPTH / 2 + 0.004;
  return mesh;
}

function toolLabel({ name, role, image }) {
  return painted(900, 840, context => {
    context.textAlign = 'center';
    context.drawImage(image, 322, 78, 256, 256);
    context.fillStyle = '#FFFFFF';
    context.font = '700 156px Inter, sans-serif';
    context.fillText(name, 450, 655);
    context.fillStyle = 'rgba(255, 255, 255, 0.82)';
    context.font = '500 76px Inter, sans-serif';
    context.fillText(role, 450, 768);
  });
}

function factoryLabel(image) {
  return painted(2000, 480, context => {
    context.drawImage(image, 20, 60, 340, 340);
    context.fillStyle = '#FFFFFF';
    context.font = '700 196px Inter, sans-serif';
    context.fillText('Mission Control', 430, 220);
    context.fillStyle = '#B7C3FF';
    context.font = '600 148px Inter, sans-serif';
    context.fillText('Software Factory', 430, 400);
  });
}

// Vertical ribs, like the metal sheets on a factory wall.
function cladding() {
  const texture = painted(64, 8, context => {
    const rib = context.createLinearGradient(0, 0, 64, 0);
    [[0, '#000'], [0.18, '#FFF'], [0.55, '#FFF'], [0.73, '#000'], [1, '#000']].forEach(stop => rib.addColorStop(...stop));
    context.fillStyle = rib;
    context.fillRect(0, 0, 64, 8);
  });
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(8, 1);
  return texture;
}

// Lit panes behind dark bars, for the skylights and windows.
function panes(columns, rows, [top, bottom]) {
  return painted(columns * 96, rows * 96, context => {
    const { width, height } = context.canvas;
    const light = context.createLinearGradient(0, 0, 0, height);
    light.addColorStop(0, top);
    light.addColorStop(1, bottom);
    context.fillStyle = light;
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#0B1024';
    for (let column = 0; column <= columns; column += 1) context.fillRect(column * 96 - 5, 0, 10, height);
    for (let row = 0; row <= rows; row += 1) context.fillRect(0, row * 96 - 5, width, 10);
  });
}

function glowing(width, height, texture, strength = 1.5) {
  return new Mesh(new PlaneGeometry(width, height), new MeshStandardMaterial({ color: '#000000', emissive: '#FFFFFF', emissiveMap: texture, emissiveIntensity: strength, roughness: 0.2 }));
}

function furnish(group) {
  const [cool, warm] = [['#DCE6FF', '#7C93FF'], ['#FFE7BF', '#F59E5B']];
  const steel = new MeshPhysicalMaterial({ color: '#8E9CC4', roughness: 0.3, metalness: 0.75 });
  const panel = new MeshPhysicalMaterial({ color: '#0C1436', roughness: 0.12, metalness: 0.35, clearcoat: 1 });
  const tooth = WIDTH * UNIT;
  const rise = ROOF * UNIT;
  const slope = Math.atan2(rise, tooth);
  const skylight = panes(9, 3, cool);
  for (let index = 0; index < COUNT; index += 1) {
    const left = index * tooth - SPAN / 2;
    const glass = glowing(DEPTH - 0.32, rise - 0.16, skylight);
    glass.rotation.y = Math.PI / 2;
    glass.position.set(left + tooth + 0.006, EAVES + rise / 2, 0);
    group.add(glass);
    for (const side of [-1, 1]) {
      const solar = new Mesh(new RoundedBoxGeometry(tooth * 0.72, 0.045, DEPTH * 0.4, 3, 0.015), panel);
      solar.position.set(left + tooth / 2, EAVES + rise / 2 + 0.03, side * DEPTH * 0.23);
      solar.rotation.z = slope;
      solar.castShadow = true;
      group.add(solar);
    }
  }
  const front = glowing(0.96, 0.62, panes(4, 2, warm), 1.25);
  front.position.set(SPAN / 2 - 0.84, EAVES - 0.62, DEPTH / 2 + 0.006);
  const gable = glowing(DEPTH - 0.7, 0.5, panes(6, 2, warm), 1.25);
  gable.rotation.y = Math.PI / 2;
  gable.position.set(SPAN / 2 + 0.006, EAVES - 0.42, 0);
  group.add(front, gable);
  [[0.35, 1.12, 0.19], [0.88, 0.82, 0.15]].forEach(([inset, height, radius]) => {
    const chimney = new Mesh(new CylinderGeometry(radius * 0.86, radius, height, 48), steel);
    chimney.position.set(-SPAN / 2 + inset + 0.15, EAVES + height / 2 + 0.05, -DEPTH / 2 + 0.42);
    chimney.castShadow = true;
    const ring = new Mesh(new CylinderGeometry(radius * 0.92, radius * 0.92, 0.07, 48), new MeshBasicMaterial({ color: '#7C93FF' }));
    ring.position.y = height / 2 - 0.16;
    chimney.add(ring);
    group.add(chimney);
  });
}

function lighting(scene, renderer) {
  const generator = new PMREMGenerator(renderer);
  scene.environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;
  generator.dispose();
  const key = new DirectionalLight('#FFF1DE', 2.9);
  key.position.set(-3.4, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 22 });
  const rim = new DirectionalLight('#8FA2FF', 1.5);
  rim.position.set(7, 3, -2);
  scene.add(key, rim, new HemisphereLight('#AEBBFF', '#10131F', 0.5));
}

// What the pieces hide when they are locked: a core with a line of light from each tool up into the factory.
function core() {
  const texture = painted(1600, 512, context => {
    const { width, height } = context.canvas;
    context.fillStyle = '#0B1130';
    context.fillRect(0, 0, width, height);
    for (let line = 0; line < 48; line += 1) {
      const x = ((line + 0.5) * width) / 48;
      const bright = line % 3 === 1;
      const light = context.createLinearGradient(0, 0, 0, height);
      light.addColorStop(0, bright ? '#E4EAFF' : '#5468D8');
      light.addColorStop(1, bright ? '#7C93FF' : '#26317A');
      context.fillStyle = light;
      context.fillRect(x - (bright ? 5 : 2.5), 0, bright ? 10 : 5, height);
    }
  });
  const slab = new Mesh(new BoxGeometry(SPAN - 0.5, (HEIGHT + WALL) * UNIT - 0.5, DEPTH - 0.7), new MeshBasicMaterial({ map: texture, toneMapped: false }));
  slab.position.y = ((HEIGHT + WALL) * UNIT) / 2 - 0.05;
  return slab;
}

function platform() {
  const group = new Group();
  const plate = new Mesh(new RoundedBoxGeometry(SPAN + 0.8, 0.2, DEPTH + 0.9, 6, 0.1), new MeshPhysicalMaterial({ color: '#26304E', roughness: 0.5, metalness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3 }));
  plate.position.y = -0.13;
  plate.receiveShadow = true;
  const edge = new Mesh(new RoundedBoxGeometry(SPAN + 0.815, 0.04, DEPTH + 0.915, 4, 0.02), new MeshBasicMaterial({ color: '#7C93FF' }));
  edge.position.y = -0.14;
  group.add(plate, edge);
  return group;
}

export async function createFactory({ canvas, tools, logo, still = false, onActive, onSelect }) {
  const [factoryImage, ...toolImages] = await Promise.all([logo, ...tools.map(tool => tool.logo)].map(whiteLogo)
    .concat(['700 156px Inter', '500 76px Inter', '600 148px Inter'].map(font => document.fonts.load(font)))).then(loaded => loaded.slice(0, tools.length + 1));
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(25, 1, 1, 60);
  lighting(scene, renderer);
  const glow = core();
  const inner = new PointLight('#9DB0FF', 0, 6, 1.4);
  inner.position.set(0, HEIGHT * UNIT, DEPTH / 2 + 0.25);
  scene.add(platform(), glow, inner);

  const shape = puzzle();
  const gloss = { roughness: 0.34, metalness: 0.08, clearcoat: 0.75, clearcoatRoughness: 0.22 };
  const pieces = [
    ...tools.map((tool, index) => ({ id: tool.id, color: tool.color, outline: shape.foundations[index], apart: [(index - (COUNT - 1) / 2) * 0.26, 0, 0.12] })),
    { id: 'factory', color: '#323E80', outline: shape.factory, apart: [0, 0.5, 0] },
  ].map((piece, index) => {
    const group = new Group();
    const material = new MeshPhysicalMaterial({ ...gloss, color: piece.color, emissive: piece.color, emissiveIntensity: 0, ...(piece.id === 'factory' && { bumpMap: cladding(), bumpScale: 5, roughness: 0.42, metalness: 0.35, clearcoat: 0.3 }) });
    const body = Object.assign(new Mesh(extrude(piece.outline), material), { castShadow: true, receiveShadow: true });
    group.add(body);
    if (piece.id === 'factory') {
      const label = decal({ width: 4, height: 0.96, texture: factoryLabel(factoryImage) });
      label.position.set(-SPAN / 2 + 2.3, EAVES - 0.62, label.position.z);
      group.add(label);
      furnish(group);
    } else {
      const label = decal({ width: WIDTH * UNIT * 0.9, height: WIDTH * UNIT * 0.84, texture: toolLabel({ ...tools[index], image: toolImages[index] }) });
      label.position.set((index + 0.5) * WIDTH * UNIT - SPAN / 2, (HEIGHT * UNIT) / 2 - 0.02, label.position.z);
      group.add(label);
    }
    scene.add(group);
    return { ...piece, group, material, lift: 0 };
  });

  const target = { ...REST };
  const current = { ...REST };
  let active = null;
  let frame = 0;
  let began = null;
  let previous = 0;

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  }

  function render(now) {
    const step = Math.min(0.05, (now - previous) / 1000 || 0.016);
    previous = now;
    if (began === null && target.assemble) began = now;
    const seconds = began === null ? 0 : (now - began) / 1000;
    const apart = separation(seconds);
    const ease = 1 - Math.exp(-step * 9);
    let moving = began !== null && seconds < ASSEMBLY_SECONDS;
    for (const axis of ['yaw', 'pitch']) {
      current[axis] += (target[axis] - current[axis]) * ease;
      moving ||= Math.abs(target[axis] - current[axis]) > 0.0008;
    }
    for (const piece of pieces) {
      const wanted = piece.id === active ? 1 : 0;
      piece.lift += (wanted - piece.lift) * ease;
      moving ||= Math.abs(wanted - piece.lift) > 0.002;
      piece.group.position.set(piece.apart[0] * apart, piece.apart[1] * apart + (piece.id === 'factory' ? piece.lift * 0.3 : 0), piece.apart[2] * apart + (piece.id === 'factory' ? 0 : piece.lift * POP));
      piece.material.emissiveIntensity = piece.lift * 0.22;
    }
    inner.intensity = 9 * apart;
    const distance = 15.4;
    camera.position.set(Math.sin(current.yaw) * Math.cos(current.pitch) * distance, 1.82 + Math.sin(current.pitch) * distance, Math.cos(current.yaw) * Math.cos(current.pitch) * distance);
    camera.lookAt(0.05, 1.82, 0);
    renderer.render(scene, camera);
    frame = moving ? requestAnimationFrame(render) : 0;
  }
  const wake = () => {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(render);
  };

  function pieceAt({ clientX, clientY }) {
    const box = canvas.getBoundingClientRect();
    const ray = new Raycaster();
    ray.setFromCamera(new Vector2(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2), camera);
    const [hit] = ray.intersectObjects(pieces.map(({ group }) => group), true);
    return hit ? pieces.find(({ group }) => { let found = false; group.traverse(child => { found ||= child === hit.object; }); return found; }).id : null;
  }
  const follow = event => {
    if (still || event.pointerType === 'touch') return;
    const box = canvas.getBoundingClientRect();
    target.yaw = REST.yaw + ((event.clientX - box.left) / box.width - 0.5) * 0.55;
    target.pitch = REST.pitch + ((event.clientY - box.top) / box.height - 0.5) * 0.26;
    const over = pieceAt(event);
    canvas.style.cursor = over ? 'pointer' : '';
    if (over !== active) onActive(over);
    wake();
  };
  const leave = () => {
    Object.assign(target, REST);
    onActive(null);
    wake();
  };
  const select = event => {
    const over = pieceAt(event);
    if (over) onSelect(over);
  };
  canvas.addEventListener('pointermove', follow);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('click', select);
  const observer = new ResizeObserver(() => { resize(); wake(); });
  observer.observe(canvas);
  resize();
  renderer.render(scene, camera);
  wake();

  return {
    assemble() { target.assemble = true; wake(); },
    activate(id) { active = id; wake(); },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointermove', follow);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('click', select);
      scene.traverse(({ geometry, material }) => {
        geometry?.dispose();
        for (const value of Object.values(material ?? {})) if (value?.isTexture) value.dispose();
        material?.dispose();
      });
      scene.environment.dispose();
      renderer.dispose();
    },
  };
}

import React, { useEffect, useRef, useState } from 'react';
import SiteLink from '../SiteLink';
import { camera, HEIGHT, puzzle, sides, WIDTH } from './puzzle.mjs';
import { product } from './ui';

const SHAPE = puzzle();
const REST = { yaw: -0.46, pitch: 0.3 };
const POP = 34;
const INK = [7, 9, 14];
const TOOLS = [
  { id: 'gavel', role: 'tests and checks', color: '#F59E5B', text: 'gavel runs the tests, linters and checks that decide whether a change is good.' },
  { id: 'captain', role: 'agent runs', color: '#A78BFA', text: 'captain runs AI agents, limits what they can do and keeps a record of every session.' },
  { id: 'uir', role: 'code model', color: '#38BDF8', text: 'UIR gives people and agents one model of your code and database schemas.' },
  { id: 'telltale', role: 'runtime traces', color: '#FB7457', text: 'telltale records the processes, requests and queries behind a run.' },
];
const FACTORY = { id: 'factory', href: '#workflow', color: '#7C93FF', text: 'Mission Control brings them together, from specification to production.' };
const PIECES = [
  ...TOOLS.map((tool, index) => ({ ...tool, href: product(tool.id).href, name: product(tool.id).name, outline: SHAPE.foundations[index], apart: [(index - 1.5) * 24, 34, 0] })),
  { ...FACTORY, name: 'Mission Control Software Factory', outline: SHAPE.factory, apart: [0, -44, 0] },
];

const path = points => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

function shade(color, light) {
  const channels = [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16));
  return `rgb(${channels.map((value, index) => Math.round(INK[index] + (value - INK[index]) * light)).join(' ')})`;
}

// Pulls the pieces apart, holds, then snaps them together. Returns how far apart they are, from 0 to 1.
function separation(seconds) {
  if (seconds < 0.7) return 1 - (1 - seconds / 0.7) ** 3;
  if (seconds < 1.1) return 1;
  const closing = Math.min(1, (seconds - 1.1) / 0.8);
  return 1 - closing ** 3;
}

function useMotion(container) {
  const [state, setState] = useState({ ...REST, apart: 0 });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const target = { ...REST };
    const current = { ...REST };
    const began = performance.now();
    let frame = 0;
    const draw = now => {
      const seconds = (now - began) / 1000;
      for (const axis of ['yaw', 'pitch']) current[axis] += (target[axis] - current[axis]) * 0.12;
      const settled = Math.abs(target.yaw - current.yaw) + Math.abs(target.pitch - current.pitch) < 0.001;
      setState({ ...current, apart: separation(seconds) });
      frame = seconds < 1.9 || !settled ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const follow = ({ clientX, clientY, pointerType }) => {
      if (pointerType === 'touch') return;
      const box = container.current.getBoundingClientRect();
      const [x, y] = [(clientX - box.left) / box.width - 0.5, (clientY - box.top) / box.height - 0.5].map(value => Math.max(-1, Math.min(1, value)));
      Object.assign(target, { yaw: REST.yaw - x * 0.5, pitch: REST.pitch + y * 0.24 });
      wake();
    };
    const leave = () => { Object.assign(target, REST); wake(); };
    const area = container.current;
    area.addEventListener('pointermove', follow);
    area.addEventListener('pointerleave', leave);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', follow);
      area.removeEventListener('pointerleave', leave);
    };
  }, [container]);
  return state;
}

function Label({ piece, index }) {
  const text = { textAnchor: 'middle', fontFamily: 'Inter, sans-serif' };
  if (piece.id === 'factory') return <g>
    <image href={product('mission-control').logo} x={112} y={-107} width={62} height={62} />
    <text x={196} y={-82} fontSize={34} fontWeight={700} fill="#E6EAF2" letterSpacing="-0.8" fontFamily="Inter, sans-serif">Mission Control</text>
    <text x={196} y={-48} fontSize={26} fontWeight={600} fill="#B7C3FF" letterSpacing="-0.4" fontFamily="Inter, sans-serif">Software Factory</text>
  </g>;
  const middle = index * WIDTH + WIDTH / 2;
  return <g>
    <image href={product(piece.id).logo} x={middle - 19} y={14} width={38} height={38} />
    <text x={middle} y={HEIGHT - 28} fontSize={25} fontWeight={700} fill="#FFFFFF" letterSpacing="-0.5" {...text}>{piece.name}</text>
    <text x={middle} y={HEIGHT - 9} fontSize={13} fill="#C3CAD8" className="max-sm:hidden" {...text}>{piece.role}</text>
  </g>;
}

export default function FactoryPuzzle() {
  const container = useRef(null);
  const { yaw, pitch, apart } = useMotion(container);
  const [active, setActive] = useState(null);
  const view = camera({ yaw, pitch, centre: SHAPE.width / 2 });
  const placed = PIECES.map((piece, index) => ({ piece, index, offset: piece.apart.map(value => value * apart) }));

  // Every front is in the same plane, nearest to the camera, so all sides go behind all fronts.
  const walls = placed.flatMap(({ piece, offset }) => sides({ outline: piece.outline, offset, view }).map(side => ({ ...side, color: piece.color }))).sort((a, b) => a.depth - b.depth);
  // The active piece comes forward, so it's drawn last with only the part of its sides in front of its neighbours.
  const ordered = [...placed].sort((a, b) => (a.piece.id === active) - (b.piece.id === active));

  return <div ref={container} className="flex w-full min-w-0 flex-col gap-2">
    <svg viewBox="-350 -282 700 480" className="block h-auto w-full overflow-visible" role="group" aria-label="gavel, captain, UIR and telltale lock together as the foundation of the Mission Control Software Factory">
      <g strokeLinejoin="round" aria-hidden="true">
        {walls.map((side, index) => {
          const fill = shade(side.color, side.light);
          return <path key={index} d={path(side.points)} fill={fill} stroke={fill} strokeWidth={0.7} />;
        })}
      </g>
      {ordered.map(({ piece, index, offset }) => {
        const isActive = piece.id === active;
        const forward = isActive ? [offset[0], offset[1], POP] : offset;
        return <SiteLink key={piece.id} href={piece.href} aria-label={`${piece.name}: ${piece.text}`} className="no-underline outline-none"
          onPointerEnter={() => setActive(piece.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(piece.id)} onBlur={() => setActive(null)}>
          {isActive && sides({ outline: piece.outline, offset: forward, depth: POP, view }).map((side, position) => {
            const fill = shade(piece.color, side.light);
            return <path key={position} d={path(side.points)} fill={fill} stroke={fill} strokeWidth={0.7} />;
          })}
          <g transform={`matrix(${view.matrix(forward).map(value => value.toFixed(4)).join(' ')})`}>
            <path d={path(piece.outline)} fill={shade(piece.color, isActive ? 0.4 : 0.24)} stroke={piece.color} strokeWidth={isActive ? 3 : 1.6} strokeLinejoin="round" />
            <Label piece={piece} index={index} />
          </g>
        </SiteLink>;
      })}
    </svg>
    <p className="m-0 min-h-[48px] text-center text-[15px] leading-normal text-ink-400" aria-hidden="true">
      {PIECES.find(({ id }) => id === active)?.text ?? 'Four tools we build and use, locked together in one factory.'}
    </p>
  </div>;
}

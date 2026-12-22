import { validateLines } from '../../marketing/shell.mjs';

export const TONES = { client: '#FB923C', proxy: '#38BDF8', storage: '#4ADE80', private: '#B6A3FF' };
export const STATES = ['new', 'reused', 'rerun', 'missing', 'ready'];

// A timeline is finished until the browser arms it, so server-rendered and reduced-motion pages show every step.
export function finished(count) {
  if (!(count > 0)) throw new Error(`A timeline needs at least one step, got ${count}`);
  return { count, step: count - 1, playing: false };
}

export function reduce(state, action) {
  const last = state.count - 1;
  switch (action.type) {
    case 'arm': return { ...state, step: 0, playing: false };
    case 'play': return { ...state, step: state.step === last ? 0 : state.step, playing: last > 0 };
    case 'pause': return { ...state, playing: false };
    case 'seek':
      if (!Number.isInteger(action.step) || action.step < 0 || action.step > last) throw new Error(`step ${action.step} is outside 0..${last}`);
      return { ...state, step: action.step, playing: false };
    case 'tick': {
      if (!state.playing) return state;
      const step = Math.min(state.step + 1, last);
      return { ...state, step, playing: step < last };
    }
    default: throw new Error(`Unknown playback action "${action.type}"`);
  }
}

function checkTone(owner, { id, tone }) {
  if (!TONES[tone]) throw new Error(`${owner}: ${id} has unknown tone "${tone}"`);
}

export function validateSequence({ id, parties, steps, screen, aside }) {
  const known = new Set();
  for (const party of parties) {
    if (known.has(party.id)) throw new Error(`${id}: duplicate party "${party.id}"`);
    known.add(party.id);
    checkTone(id, party);
  }
  if (!steps.length) throw new Error(`${id}: needs steps`);
  steps.forEach((step, index) => {
    for (const end of [step.from, step.to]) {
      if (!known.has(end)) throw new Error(`${id}: step ${index + 1} names unknown party "${end}"`);
    }
    if (!step.title || !step.detail || !step.code) throw new Error(`${id}: step ${index + 1} needs title, detail and code`);
  });
  if (!screen.lines && !screen.yaml && !screen.rows && !screen.url) throw new Error(`${id}: screen has nothing to show`);
  if (screen.lines) validateLines(id, screen.lines, steps.length);
  if (screen.focus && screen.focus.length !== steps.length) throw new Error(`${id}: has ${screen.focus.length} focus ranges for ${steps.length} steps`);
  for (const [first, last] of screen.focus || []) {
    if (!(first >= 1 && first <= last && last <= screen.code.length)) throw new Error(`${id}: focus ${first}-${last} is outside lines 1..${screen.code.length}`);
  }
  for (const { title, at = 0 } of [...(screen.rows || []), ...(aside?.nodes || [])]) {
    if (!(at >= 0 && at < steps.length)) throw new Error(`${id}: "${title}" appears at ${at}, outside 0..${steps.length - 1}`);
  }
  if (screen.status && screen.status.length !== steps.length) throw new Error(`${id}: has ${screen.status.length} status lines for ${steps.length} steps`);
  if (aside?.log) validateLines(id, aside.log, steps.length);
  if (aside?.status && aside.status.length !== steps.length) throw new Error(`${id}: has ${aside.status.length} status lines for ${steps.length} steps`);
}

function validateSharing({ columns, blocks, steps }) {
  columns.forEach(column => checkTone('sharing', column));
  for (const block of blocks) {
    for (const column of columns) {
      const at = block[column.id];
      if (at !== undefined && !steps[at]) throw new Error(`sharing: ${block.name} enters ${column.id} at unknown step ${at}`);
    }
  }
}

export function validateContent({ open, journey, sharing, workflow, local }) {
  [...open.sequences, local.sequence].forEach(validateSequence);
  for (const { id, nodes, screen } of journey.cases) {
    validateLines(id, screen.lines, 1);
    for (const node of nodes) {
      if (!STATES.includes(node.state)) throw new Error(`journey ${id}: ${node.title} has unknown state "${node.state}"`);
    }
  }
  validateSharing(sharing);
  for (const { label, lines } of [workflow.before, workflow.after]) {
    for (const [text, change] of lines) {
      if (!text || ![undefined, 'add', 'remove'].includes(change)) throw new Error(`workflow ${label}: bad line ${JSON.stringify([text, change])}`);
    }
  }
}

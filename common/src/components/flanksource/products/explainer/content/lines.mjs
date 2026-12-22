// Short forms for terminal content: a command, a line of output, and a step in a sequence.
export const cmd = (at, text, more) => ({ at, cmd: text, ...more });
export const out = (at, ...parts) => ({ at, out: parts.map(part => (typeof part === 'string' ? ['plain', part] : part)) });
export const spin = (at, until, text) => ({ at, until, out: [['blue', '⟳ '], ['plain', text]] });
export const step = (from, to, icon, title, detail, code) => ({ from, to, icon, title, detail, code });
export const party = (id, name, note, icon, tone) => ({ id, name, note, icon, tone });

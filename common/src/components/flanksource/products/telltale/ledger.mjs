export const SEALS = ['waiting', 'signed', 'refused'];
export const HOLDER_STATES = ['copy', 'match', 'gave', 'refused'];
export const TAMPERED = ['changed', 'withheld'];

// The lines of a Merkle tree over count entries. Heights are in rows, so entry 0 is at 0.5.
export function edges(count) {
  if (!(count > 1) || Math.log2(count) % 1) throw new Error(`A full tree needs a power of two, got ${count}`);
  const lines = [];
  for (let level = 0, width = 1; width < count; level += 1, width *= 2) {
    for (let first = 0; first < count; first += width) {
      const parent = Math.floor(first / (width * 2)) * width * 2;
      lines.push({ level, from: first + width / 2, to: parent + width, first, last: first + width - 1 });
    }
  }
  return lines;
}

export function validateLedgerStory({ entries, holders }, { id, steps, change }) {
  const known = new Set(holders.map(holder => holder.id));
  steps.forEach((step, index) => {
    const where = `${id}: step ${index + 1}`;
    if (!step.icon || !step.title || !step.detail) throw new Error(`${where} needs icon, title and detail`);
    if (!(step.size >= 1 && step.size <= entries.length)) throw new Error(`${where} shows ${step.size} of ${entries.length} entries`);
    if (!SEALS.includes(step.seal)) throw new Error(`${where} has unknown seal "${step.seal}"`);
    if (step.tampered && !TAMPERED.includes(step.tampered)) throw new Error(`${where} has unknown tampering "${step.tampered}"`);
    if (step.tampered && !entries[change?.index]) throw new Error(`${where} changes no entry`);
    for (const [holder, state] of Object.entries(step.holders || {})) {
      if (!known.has(holder)) throw new Error(`${where} names unknown holder "${holder}"`);
      if (!HOLDER_STATES.includes(state)) throw new Error(`${where} has unknown state "${state}"`);
    }
  });
}

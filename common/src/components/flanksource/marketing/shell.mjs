const WORDS = /(\s+|"[^"]*"|'[^']*'|[^\s"']+)/g;

// Splits a command the way a highlighting shell colours it: environment, program, flags, strings and arguments.
export function shellTokens(command) {
  let program = false;
  const tokens = [];
  for (const [text] of command.matchAll(WORDS)) {
    if (/^\s/.test(text)) tokens.push(['plain', text]);
    else if (/^["']/.test(text)) tokens.push(['string', text]);
    else if (!program && /^[A-Z_]+=/.test(text)) tokens.push(['env', text]);
    else if (!program) {
      program = true;
      tokens.push(['program', text]);
    } else if (/^--?\w|^--$/.test(text)) tokens.push(['flag', text]);
    else tokens.push(['plain', text]);
  }
  return tokens;
}

const YAML = /(\$\{\{.*?\}\}|"[^"]*"|'[^']*'|[\w-]+(?=:(?:\s|$))|[-{}[\],|:]+(?=\s|$)|\s+|[^\s"'$]+|\$)/g;

// Splits one workflow line into keys, values, quoted strings and ${{ expressions }}.
export function yamlTokens(line) {
  return Array.from(line.matchAll(YAML), ({ 0: text, index }) => {
    if (text.startsWith('${{')) return ['expression', text];
    if (/^["']/.test(text)) return ['string', text];
    if (/^(\s+|[-{}[\],|:]+)$/.test(text)) return ['mark', text];
    return [/^[\w-]+$/.test(text) && /^:(\s|$)/.test(line.slice(index + text.length)) ? 'key' : 'value', text];
  });
}

// A line shows from step `at` until step `until`, so a spinner can be replaced by its result.
export function visibleLines(lines, step) {
  return lines.filter(({ at = 0, until = Infinity }) => step >= at && step < until);
}

export function jobStatus({ start, end }, step) {
  if (step < start) return 'waiting';
  return step < end ? 'running' : 'done';
}

export function tallest(lines, steps) {
  return Math.max(...Array.from({ length: steps }, (_, step) => visibleLines(lines, step).length));
}

export function validateLines(owner, lines, steps) {
  lines.forEach((line, index) => {
    const { at = 0, until = steps } = line;
    if ((line.cmd === undefined) === (line.out === undefined)) throw new Error(`${owner}: screen line ${index + 1} needs either cmd or out`);
    if (!(at >= 0 && at < until && until <= steps)) throw new Error(`${owner}: screen line ${index + 1} shows from ${at} until ${until}, outside 0..${steps}`);
  });
}

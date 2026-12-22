import { cmd, out, party, spin, step } from './lines.mjs';

const ADD = ['green', '➕ '];
const terminal = lines => ({ kind: 'terminal', icon: 'terminal', title: 'app: zsh', folder: 'app', branch: 'main', lines });

const diff = {
  id: 'diff', label: 'Review a commit', icon: 'commit', title: 'What changed, by symbol',
  result: 'A new signature can stop callers from compiling. A new body keeps them compiling but can change what they get back. Formatting needs no review. Filter with --change-type to start with the riskiest changes.',
  parties: [party('git', 'Git', 'two commits', 'git', 'client'), party('uir', 'UIR', 'builds the model', 'tree', 'proxy'), party('you', 'Reviewer', 'person or agent', 'person', 'private')],
  steps: [
    step('git', 'uir', 'commit', 'Pick two commits', 'uir history show compares a commit with its parent.', 'HEAD~1..HEAD'),
    step('uir', 'uir', 'database', 'Index what’s missing', 'Each commit becomes a snapshot of functions, types and fields.', 'typed snapshots'),
    step('uir', 'uir', 'compare', 'Match the symbols', 'A function that moved to another file is still the same function.', 'by identity'),
    step('uir', 'uir', 'layers', 'Sort the changes', 'Signature, body, structure and formatting are separate kinds of change.', 'signature | body | format'),
    step('uir', 'you', 'checklist', 'Read the summary', 'Each symbol shows what happened and how many lines it took.', '+17 -8'),
  ],
  screen: terminal([
    cmd(0, 'uir history show HEAD'),
    spin(1, 2, 'acme.example/app: Analyzing types'),
    out(2, ['bright', 'acme.example/app/internal/auth  '], ['green', '+17 '], ['red', '-8']),
    out(2, '╰── internal/auth/login.go (modified)'),
    out(3, '    ├── ➖ Login  ', ['red', 'removed'], ['dim', '  func Login(user string) Session']),
    out(3, '    ├── ', ADD, 'Login  ', ['green', 'added'], ['dim', '  func Login(user string, ttl time.Duration) Session']),
    out(3, '    ├── 💻 Redirect  ', ['cyan', 'body'], ['green', '  +1 '], ['red', '-1']),
    out(3, '    ├── ✏️ Session  ', ['yellow', 'signature'], ['green', '  +2 '], ['red', '-1']),
    out(4, '    ├── ', ADD, 'Session.Expired  ', ['green', 'added'], ['dim', '  func (s Session) Expired(now time.Time) bool']),
    out(4, '    ├── 🎨 Session.User  ', ['dim', 'format']),
    out(4, '    ╰── 💻 normalize  ', ['cyan', 'body'], ['green', '  +1 '], ['red', '-1']),
  ]),
  aside: {
    kind: 'tree', title: 'Where to look first', caption: 'Login has new parameters, so its callers need a look. User only moved over a few spaces.',
    nodes: [
      { depth: 0, icon: 'bug', title: 'Can break callers', at: 3 }, { depth: 1, icon: 'diff', title: 'Login', value: 'signature', at: 3 }, { depth: 1, icon: 'diff', title: 'Session', value: 'signature', at: 3 },
      { depth: 0, icon: 'search', title: 'Behaves differently', at: 3 }, { depth: 1, icon: 'diff', title: 'Redirect', value: 'body', at: 3 }, { depth: 1, icon: 'diff', title: 'normalize', value: 'body', at: 4 },
      { depth: 0, icon: 'check', title: 'Nothing to review', at: 4 }, { depth: 1, icon: 'diff', title: 'Session.User', value: 'format', at: 4 },
    ],
  },
};

const query = {
  id: 'query', label: 'Find callers', icon: 'search', title: 'Ask who calls a function',
  result: 'Text search finds a word. This finds the call, because the index knows which function each name refers to. Calls it can’t resolve, such as some through interfaces or function values, may be missing.',
  parties: [party('code', 'Go module', 'your checkout', 'go', 'client'), party('index', 'UIR index', 'SQLite or PostgreSQL', 'database', 'storage'), party('you', 'You', 'or your agent', 'person', 'private')],
  steps: [
    step('code', 'index', 'database', 'Index the module', 'UIR records symbols and the references between them.', 'uir add .'),
    step('you', 'index', 'search', 'Ask in SQL', 'Functions such as callers() follow references for you.', 'callers(func:normalize)'),
    step('index', 'you', 'check', 'Get the call sites', 'The answer has the caller, file and line.', 'login.go:24'),
    step('you', 'index', 'tree', 'Follow the calls', 'uir graph draws what a function calls, or who calls it.', 'uir graph'),
    step('index', 'you', 'graph', 'See the whole path', 'Standard library calls are left out unless you ask for them.', 'Login → normalize'),
  ],
  screen: terminal([
    cmd(0, 'uir add .'),
    out(0, ['green', '✓ '], 'acme.example/app'),
    cmd(1, 'uir query "SELECT symbol.name AS caller, path, line FROM callers(func:normalize)"'),
    out(2, '1 matches'),
    out(2, '╰── caller=', ['green', '"Login"'], ' · path=', ['green', '"internal/auth/login.go"'], ' · line=', ['cyan', '24']),
    cmd(3, 'uir graph acme.example/app/internal/auth.Login'),
    out(4, ['violet', 'ƒ '], ['bright', 'Login'], ['dim', ' acme.example/app/internal/auth internal/auth/login.go:23']),
    out(4, '├── callees'),
    out(4, '│   ╰── ', ['violet', 'ƒ '], ['bright', 'normalize'], ['dim', ' internal/auth/login.go:24']),
    out(4, ['dim', '╰── excluded: strings 2, time 2']),
  ]),
};

const patch = {
  id: 'patch', label: 'Check a patch', icon: 'diff', title: 'Check your edits before you commit',
  result: 'This works on any Git patch with no database or index. It reads the code’s syntax only, so it marks results as syntax rather than fully typed.',
  parties: [party('edits', 'Your edits', 'not committed', 'vscode', 'client'), party('git', 'git diff', 'a plain patch', 'git', 'storage'), party('uir', 'uir diff', 'reads the patch', 'tree', 'proxy')],
  steps: [
    step('edits', 'git', 'diff', 'Make a patch', 'Any git diff will do, staged or not.', 'git diff'),
    step('git', 'uir', 'push', 'Pipe it in', 'UIR reads both versions of each file from Git.', 'stdin'),
    step('uir', 'uir', 'tree', 'Compare structure', 'It parses both sides and matches functions and types.', 'syntax'),
    step('uir', 'edits', 'checklist', 'See what you changed', 'Check that a refactor only moved code, before you commit it.', 'by symbol'),
  ],
  screen: terminal([
    cmd(0, 'git diff | uir diff --stat --visibility all'),
    spin(1, 2, 'Comparing revisions'),
    out(2, ['green', '✓ '], 'Comparing revisions'),
    out(3, ['bright', 'acme.example/app/internal/auth  '], ['green', '+17 '], ['red', '-8']),
    out(3, '╰── internal/auth/login.go (modified) ', ['dim', '[syntax]']),
    out(3, '    ├── 💻 Redirect  ', ['cyan', 'body'], ['green', '  +1 '], ['red', '-1']),
    out(3, '    ├── ✏️ Session  ', ['yellow', 'signature'], ['green', '  +2 '], ['red', '-1']),
    out(3, '    ╰── 💻 normalize  ', ['cyan', 'body'], ['green', '  +1 '], ['red', '-1']),
  ]),
};

export default {
  eyebrow: 'How it works', heading: 'Git compares lines.', muted: 'UIR compares code.',
  intro: 'UIR turns source into a model of functions, types and the links between them. That lets it say what a change means and who it affects.',
  sequences: [diff, query, patch],
};

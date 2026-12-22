import { cmd, out, party, spin, step } from './lines.mjs';

const FAILURE = 'login_test.go:7: Redirect(//evil.example) = "//evil.example", want /';

const rerun = {
  id: 'rerun', label: 'Test and rerun', icon: 'test', title: 'Fix one failure, rerun one test',
  result: 'gavel saves each run, so --failed knows what to repeat. --changed narrows a run to your edits, and --baseline hides failures you already had.',
  parties: [party('repo', 'Your repository', 'code and tests', 'folder', 'client'), party('gavel', 'gavel', 'one command', 'terminal', 'proxy'), party('runner', 'Test engine', 'go test, Vitest, Jest…', 'go', 'storage')],
  steps: [
    step('repo', 'gavel', 'search', 'Find the tests', 'gavel detects each framework from the files you already have.', 'go.mod, *_test.go'),
    step('gavel', 'runner', 'play', 'Run the native engine', 'Your own test tools run the tests, so existing tests and flags keep working.', 'go test -json ./...'),
    step('runner', 'gavel', 'bug', 'Collect the results', 'Every suite reports into the same summary, with the failing line.', '2 passed, 1 failed'),
    step('repo', 'repo', 'diff', 'Fix the code', 'You or your agent makes the change.', 'login.go'),
    step('gavel', 'runner', 'check', 'Rerun only what failed', 'gavel passes the engine just the failing test.', '-run=^TestRedirect$'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'app: zsh', folder: 'app', branch: 'fix-login',
    lines: [
      cmd(0, 'gavel test'),
      spin(1, 2, 'go test -json -v -timeout=4m30s -p=3 ./...'),
      out(2, ['red', '✗ '], 'gotest 1 packages'),
      out(2, ['red', 'Test failures (1)']),
      out(2, ['red', '✗ '], ['bright', 'TestRedirect']),
      out(2, ['yellow', FAILURE]),
      out(2, ['blue', 'Test summary:'], ['green', '  passed: 2'], ['red', '  failed: 1'], '  total: 3'),
      cmd(4, 'gavel test --failed'),
      out(4, ['green', '✓ '], 'gotest 1 packages  ', ['green', '1 passed'], ' 1 total'),
      out(4, ['blue', 'Test summary:'], ['green', '  passed: 1'], '  total: 1'),
    ],
  },
};

const browser = {
  id: 'browser', label: 'Browser feedback', icon: 'chrome', title: 'Point at a problem, get it fixed',
  result: 'The agent gets the page, the element and your comment, so nobody has to describe where the button was. It can reply on the thread and resolve it. You can review resolved threads and reopen them.',
  parties: [party('chrome', 'Chrome', 'gavel extension', 'chrome', 'client'), party('gavel', 'gavel', 'comment thread', 'comment', 'proxy'), party('agent', 'Coding agent', 'Claude or Codex', 'agent', 'private')],
  steps: [
    step('chrome', 'chrome', 'search', 'Pick an element', 'Click the part of the page that’s wrong.', 'button#save'),
    step('chrome', 'gavel', 'comment', 'Leave a comment', 'The thread keeps the page address and how to find the element again.', 'comment + element'),
    step('gavel', 'agent', 'push', 'Send it to a session', 'Deliver it to an agent that’s already running, or start a new one.', 'gavel comments deliver'),
    step('agent', 'agent', 'diff', 'Make the change', 'The agent edits the code and checks its work.', 'settings.tsx'),
    step('agent', 'gavel', 'check', 'Reply and resolve', 'The thread records what changed and how it was checked.', 'gavel comments resolve'),
  ],
  screen: {
    kind: 'browser', tab: 'Settings', url: 'http://localhost:3000/settings', heading: 'Notification settings', fields: [['Email', 'ada@example.com'], ['Send a summary', 'Every Monday']],
    button: 'Save', missing: 'Save button missing', commentAt: 1, fixedAt: 3, author: 'Ada', comment: 'The Save button disappears on small screens.',
    status: ['', 'Open', 'Sent to agent', 'In progress', 'Resolved'],
  },
  aside: {
    kind: 'code', title: 'what the agent receives', icon: 'agent', language: 'markdown', changed: [],
    code: ['## http://localhost:3000/settings', '', 'Page title: Settings', 'Element: `button#save`', '', '**Ada** (user):', '', 'The Save button disappears', 'on small screens.'],
  },
};

const fixtures = {
  id: 'fixtures', label: 'Checks as files', icon: 'checklist', title: 'Write down what “done” means',
  result: 'A fixture is a file you can review and commit. Attach the same checks to a TODO and gavel todo check reruns them outside the coding session.',
  parties: [party('file', 'Fixture', 'Markdown or YAML', 'markdown', 'client'), party('gavel', 'gavel', 'runs each check', 'terminal', 'proxy'), party('command', 'Command', 'any program', 'play', 'storage')],
  steps: [
    step('file', 'file', 'markdown', 'Describe the checks', 'One table row for each check: a name, a command and a condition.', '2 rows'),
    step('file', 'gavel', 'files', 'Load the fixture', 'Point gavel at the file, or let gavel test --fixtures find it.', 'gavel fixtures'),
    step('gavel', 'command', 'play', 'Run each command', 'Commands can call your tests, a service or a script.', 'go test …'),
    step('command', 'gavel', 'checklist', 'Test the condition', 'A CEL expression reads the exit code and output.', 'exitCode == 0'),
    step('gavel', 'file', 'check', 'Report every row', 'Each check passes or fails on its own.', '2/2 passed'),
  ],
  screen: {
    kind: 'vscode', title: 'redirect.fixture.md - app - Visual Studio Code', project: 'APP', folder: 'app', branch: 'fix-login', file: 'redirect.fixture.md', fileIcon: 'markdown', language: 'markdown', mode: 'Markdown', path: 'redirect.fixture.md',
    files: [{ name: 'internal', icon: 'folder', depth: 0 }, { name: 'web', icon: 'folder', depth: 0 }, { name: '.gavel.yaml', icon: 'gear', depth: 0 }, { name: 'go.mod', icon: 'go', depth: 0 }, { name: 'redirect.fixture.md', icon: 'markdown', depth: 0, open: true }],
    code: ['# Sign-in redirect', '', '| Name | CLI | CEL |', '| --- | --- | --- |', '| external links are refused | go test ./internal/auth -run TestRedirect | exitCode == 0 |', '| usernames are lower case | go test ./internal/auth -run TestNormalize | exitCode == 0 |'],
    changed: [],
    lines: [
      cmd(1, 'gavel fixtures -v redirect.fixture.md'),
      spin(2, 4, 'external links are refused'),
      out(4, 'file redirect.fixture.md (2)'),
      out(4, '╰── Sign-in redirect ', ['green', '(2/2 passed)']),
      out(4, '    ├── ', ['green', '✓ PASS '], 'external links are refused'),
      out(4, '    ╰── ', ['green', '✓ PASS '], 'usernames are lower case'),
    ],
  },
};

const actions = {
  id: 'actions', label: 'GitHub Actions', icon: 'actions', title: 'One step, one comment on the pull request',
  result: 'The action keeps one pull request comment up to date instead of adding a new one for every push. If gavel stops early, it still uploads the exit code and the end of the log.',
  parties: [party('runner', 'GitHub runner', 'your workflow', 'actions', 'client'), party('gavel', 'gavel action', 'tests and linters', 'test', 'proxy'), party('pr', 'Pull request', 'where people look', 'github', 'private')],
  steps: [
    step('runner', 'gavel', 'play', 'Start the action', 'Check out the code, then hand over to gavel.', 'flanksource/gavel'),
    step('gavel', 'gavel', 'test', 'Run tests and linters', 'The same command you use on your machine.', 'test --lint'),
    step('gavel', 'runner', 'files', 'Upload the reports', 'JSON for tools and HTML for people.', 'gavel-results'),
    step('gavel', 'pr', 'comment', 'Update the summary', 'Counts and failures go in one comment.', 'PR comment'),
    step('gavel', 'runner', 'check', 'Pass or fail the job', 'The step fails if a check does.', 'exit code'),
  ],
  screen: {
    kind: 'workflow', title: '.github/workflows/test.yml',
    yaml: [
      ['name: test'], ['on: [push, pull_request]'], ['jobs:'], ['  test:'], ['    runs-on: ubuntu-latest'],
      ['    permissions:', 3], ['      contents: read'], ['      pull-requests: write', 3], ['    steps:'], ['      - uses: actions/checkout@v4', 0], ['        with: { fetch-depth: 0 }', 0],
      ['      - uses: flanksource/gavel@main', 1, 4], ['        with: { args: test --lint }', 1, 4],
    ],
  },
  aside: {
    kind: 'job', title: 'test',
    steps: [{ name: 'Set up job', start: 0, end: 0 }, { name: 'Run actions/checkout@v4', start: 0, end: 1 }, { name: 'Run flanksource/gavel@main', start: 1, end: 4 }, { name: 'Complete job', start: 4, end: 4 }],
    log: [{ at: 1, out: 'Running tests across packages' }, { at: 1, out: 'Running linters' }, { at: 2, out: 'Test summary:  passed: 42  total: 42' }, { at: 2, out: 'Lint summary: 0 violations' }],
  },
};

export default {
  eyebrow: 'How it works', heading: 'Run every check.', muted: 'Then act on what you find.',
  intro: 'gavel runs the test suites and linters already in your repository and puts the results in one report, in your terminal, a browser or a pull request.',
  sequences: [rerun, browser, fixtures, actions],
};

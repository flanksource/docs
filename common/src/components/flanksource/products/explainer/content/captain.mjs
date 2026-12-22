import { cmd, out, party, step } from './lines.mjs';

// Linted with `captain lint promptfile`. The checkout and worktree modes are both required: without them the agent works in your own checkout.
const agent = {
  id: 'agent', label: 'Package an agent', icon: 'agent', title: 'One file holds the whole agent',
  result: 'Commit the file and anyone on the team can run the same agent on the next issue: same setup, tools, limits and checks. Changing what it may do is a code review.',
  parties: [party('file', 'fix-issue.prompt', 'the packaged agent', 'file', 'client'), party('captain', 'captain', 'sets up and supervises', 'gear', 'proxy'), party('agent', 'Agent', 'does the work', 'agent', 'private')],
  steps: [
    step('file', 'captain', 'file', 'Describe the task', 'Plain instructions, with variables for the parts that change.', 'issue=142'),
    step('captain', 'captain', 'git', 'Set up the workspace', 'Each run gets its own Git worktree, away from your checkout.', 'worktree: new'),
    step('captain', 'agent', 'agent', 'Choose the model', 'Name the model, and whether it runs as an agent, a CLI or an API call.', 'agent:sonnet'),
    step('captain', 'agent', 'gear', 'Give it tools', 'Any script can be a tool, with typed input and a safety hint.', 'get_issue'),
    step('captain', 'agent', 'lock', 'Set the permissions', 'It can edit files and run Go tests, but a direct git push is refused.', 'git push: deny'),
    step('agent', 'captain', 'checklist', 'Verify every turn', 'Your checks run after each turn and decide whether it’s done or needs another, up to three.', 'go vet, go test'),
  ],
  screen: {
    kind: 'vscode', title: 'fix-issue.prompt - app - Visual Studio Code', project: 'APP', folder: 'app', branch: 'main', file: 'fix-issue.prompt', fileIcon: 'agent', language: 'yaml', mode: 'Prompt', path: 'fix-issue.prompt', changed: [],
    files: [{ name: 'internal', icon: 'folder', depth: 0 }, { name: 'scripts', icon: 'folder', depth: 0 }, { name: 'get-issue', icon: 'terminal', depth: 1 }, { name: 'go.mod', icon: 'go', depth: 0 }, { name: 'fix-issue.prompt', icon: 'agent', depth: 0, open: true }],
    code: [
      '---', 'name: Fix a reported bug', 'model: agent:sonnet',
      'setup:', '  checkout:', '    mode: local', '    worktree: {mode: new, prefix: fix-}',
      'tools:', '  get_issue:', '    description: Read one issue', '    input: {id: string}', '    exec: ./scripts/get-issue', '    readonly: true',
      'permissions:', '  mode: acceptEdits', '  tools:', '    "Bash(go test:*)": allow', '    "Bash(git push:*)": deny',
      'workflow:', '  verify:', '    commands: [go vet ./..., go test ./...]', '    maxIterations: 3',
      '---', '{{role "user"}}', 'Fix issue {{issue}}. Add a test that fails without the fix.',
    ],
    focus: [[24, 25], [4, 7], [3, 3], [8, 13], [14, 18], [19, 22]],
    lines: [
      cmd(0, 'captain prompt run fix-issue.prompt -V issue=142'),
      out(5, ['dim', '# same agent, next issue']), cmd(5, 'captain prompt run fix-issue.prompt -V issue=157'),
    ],
  },
};

const verify = {
  id: 'verify', label: 'Verify every turn', icon: 'checklist', title: 'Every turn ends with a verdict',
  result: 'You decide what each verdict leads to. A failure starts another turn until maxIterations is reached; then the run stops without the commit or push. To run the same checks yourself, use captain verify.',
  parties: [party('agent', 'Agent', 'works in turns', 'agent', 'private'), party('captain', 'captain', 'acts on the verdict', 'gear', 'proxy'), party('checks', 'Your checks', 'commands or a judge', 'checklist', 'storage')],
  steps: [
    step('agent', 'captain', 'diff', 'A turn ends', 'The agent says it’s done. captain doesn’t take its word for it.', 'turn 1'),
    step('captain', 'checks', 'play', 'Verify it', 'Checks run after every turn: commands, a Gavel fixture or a second model as judge.', 'go vet, go test'),
    step('checks', 'captain', 'bug', 'Get the verdict', 'One check failed, so the verdict carries the reason.', 'failed: TestRedirect'),
    step('captain', 'agent', 'sync', 'Failed: start a new turn', 'The same session continues, with the failing output as its next instruction.', 'turn 2'),
    step('checks', 'captain', 'check', 'Verify again', 'The new turn gets its own verdict.', 'passed'),
    step('captain', 'captain', 'push', 'Passed: do what’s next', 'Commit, push, call a tool or start another prompt.', 'when: onVerify'),
  ],
  screen: {
    kind: 'vscode', title: 'fix-login.prompt - app - Visual Studio Code', project: 'APP', folder: 'app', branch: 'fix-login', file: 'fix-login.prompt', fileIcon: 'agent', language: 'yaml', mode: 'Prompt', path: 'fix-login.prompt', changed: [],
    files: [{ name: 'internal', icon: 'folder', depth: 0 }, { name: 'scripts', icon: 'folder', depth: 0 }, { name: 'go.mod', icon: 'go', depth: 0 }, { name: 'fix-login.prompt', icon: 'agent', depth: 0, open: true }],
    code: [
      '---', 'model: agent:sonnet', 'permissions:', '  mode: acceptEdits',
      'workflow:', '  verify:', '    commands: [go vet ./..., go test ./...]', '    maxIterations: 3',
      '  commits:', '    - {on: agent, when: onVerify}',
      '  after:', '    - when: onVerify', '      commands: [git push origin HEAD]', '    - when: always', '      commands: [./scripts/report-result]',
      '---', 'Fix the sign-in redirect.',
    ],
    focus: [[17, 17], [6, 7], [6, 7], [8, 8], [6, 7], [9, 15]],
    lines: [cmd(0, 'captain prompt run fix-login.prompt')],
  },
  aside: {
    kind: 'tree', title: 'What the verdict decides',
    nodes: [
      { icon: 'agent', title: 'Turn 1', value: 'ended', depth: 0 }, { icon: 'bug', title: 'Verdict', value: 'failed', depth: 1, at: 2 }, { icon: 'sync', title: 'New turn', value: 'same session', depth: 1, at: 3 },
      { icon: 'agent', title: 'Turn 2', value: 'ended', depth: 0, at: 4 }, { icon: 'check', title: 'Verdict', value: 'passed', depth: 1, at: 4 }, { icon: 'commit', title: 'Commit, push', value: 'onVerify', depth: 1, at: 5 },
      { icon: 'clock', title: 'If turn 3 fails', value: 'stop, no commit', depth: 0, at: 5 }, { icon: 'terminal', title: 'Report the result', value: 'always', depth: 0, at: 5 },
    ],
  },
};

const compare = {
  id: 'compare', label: 'Compare models', icon: 'compare', title: 'Same prompt, two models, side by side',
  result: 'Every run is recorded, so you can read the answers side by side. captain cost covers Claude sessions. Some of its costs are estimates based on list prices, and captain says which.',
  parties: [party('prompt', 'review.prompt', 'one task', 'file', 'client'), party('captain', 'captain', 'starts both runs', 'gear', 'proxy'), party('models', 'Models', 'run in parallel', 'agent', 'private')],
  steps: [
    step('prompt', 'captain', 'compare', 'Name the models', 'Repeat -M for each one you want to try.', '-M … -M …'),
    step('captain', 'models', 'play', 'Run them together', 'Each model gets the same request and limits.', '2 runs'),
    step('models', 'captain', 'history', 'Record both', 'captain keeps the conversation, tool calls and result.', 'sessions'),
    step('captain', 'prompt', 'cost', 'Compare the answers', 'Read both runs, and see what the Claude run cost.', 'captain history'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'app: zsh', folder: 'app', branch: 'main',
    lines: [
      cmd(0, 'captain prompt run review.prompt -M agent:sonnet -M agent:gpt-6.2-sol'),
      cmd(2, 'captain history --summary'), cmd(3, 'captain cost --group-by model'), cmd(3, 'captain serve --open'), out(3, ['dim', '# or look through every run in your browser']),
    ],
  },
  aside: { kind: 'job', title: 'review.prompt', steps: [{ name: 'agent:sonnet', start: 1, end: 2 }, { name: 'agent:gpt-6.2-sol', start: 1, end: 3 }] },
};

const sessions = {
  id: 'sessions', label: 'Pick up a session', icon: 'history', title: 'Find a session, then carry on',
  result: 'It doesn’t matter whether a session began in Claude Code, in Codex or in captain. You find it in the same place, and Claude and Codex sessions can be resumed from there.',
  parties: [party('history', 'Session history', 'every project', 'history', 'client'), party('captain', 'captain', 'finds and resumes', 'gear', 'proxy'), party('agent', 'Agent', 'Claude or Codex', 'agent', 'private')],
  steps: [
    step('history', 'captain', 'search', 'Find the session', 'Search by branch, folder, model or ID, across all your projects.', 'sessions list'),
    step('history', 'captain', 'eye', 'See what happened', 'Read the conversation and every tool call.', 'sessions get'),
    step('captain', 'agent', 'sync', 'Resume it', 'The same agent carries on with the conversation it already had.', '--resume'),
    step('captain', 'agent', 'comment', 'Or chat with it', 'Start a run in your browser, then queue your next message while the agent works.', '--ui'),
    step('agent', 'history', 'history', 'Keep it all', 'Resumed turns and chats go into the same history.', 'recorded'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'app: zsh', folder: 'app', branch: 'fix-login',
    lines: [
      cmd(0, 'captain sessions list --all --q fix-login'), cmd(1, 'captain sessions get SESSION_ID'),
      cmd(2, 'captain prompt run review.prompt --resume SESSION_ID'), out(3, ['dim', '# or start one you can chat with in the browser']), cmd(3, 'captain prompt run review.prompt --ui'),
      cmd(4, 'captain history --summary'),
    ],
  },
  aside: {
    kind: 'tree', title: 'Example: sessions on fix-login',
    nodes: [
      { icon: 'claude', title: 'Claude Code', value: 'terminal', depth: 0 }, { icon: 'codex', title: 'Codex', value: 'terminal', depth: 0 }, { icon: 'agent', title: 'review.prompt', value: 'captain run', depth: 0 },
      { icon: 'sync', title: 'Resumed', value: 'same session', depth: 1, at: 2 }, { icon: 'comment', title: 'Chat', value: 'browser', depth: 0, at: 3 },
    ],
  },
};

export default {
  eyebrow: 'How it works', heading: 'A .prompt file is a packaged agent.', muted: 'captain runs it, checks it and keeps the record.',
  intro: 'It holds the task, the workspace setup, the model, the tools, the permissions and the checks that decide when the work is done. You review, version and share it like any other code.',
  sequences: [agent, verify, sessions, compare],
};

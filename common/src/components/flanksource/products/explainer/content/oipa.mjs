import { BASE, EXCESS, money, premiumCase } from '../../../oipa/premiumCase.mjs';
import { cmd, out, party, step } from './lines.mjs';

const row = (at, icon, title, detail, state = 'info', value) => ({ at, icon, title, detail, state, value });
const before = premiumCase('before');
const fixed = premiumCase('base');
const override = premiumCase('override');
const excess = premiumCase('excess');
const missing = premiumCase('missing');

const reproduce = {
  id: 'reproduce', label: 'Reproduce it', icon: 'play', title: 'Get the same rejection, on demand',
  result: 'The credit was subtracted from nothing. So the question isn’t why the credit is too big. It’s where the premium went.',
  parties: [party('you', 'You', 'configurator or developer', 'person', 'client'), party('mc', 'Mission Control', 'runs the screen’s checks', 'gear', 'proxy'), party('rule', 'Transaction rule', 'PreviewGroupPremium', 'file', 'storage')],
  steps: [
    step('you', 'mc', 'files', 'Open the activity', 'The form opens with the inputs that were rejected.', 'saved inputs'),
    step('mc', 'rule', 'play', 'Validate', 'Run the checks the screen runs when someone submits it. Nothing is submitted.', 'Validate'),
    step('rule', 'mc', 'bug', 'See the same error', 'You can repeat the problem as often as you need.', 'rejected'),
    step('mc', 'you', 'search', 'Look at the math', 'The net premium is the credit with a minus sign in front.', money(before.net)),
  ],
  screen: {
    kind: 'board', icon: 'play', title: 'Form Preview / PreviewGroupPremium',
    rows: [
      row(0, 'cost', 'BasePremium', 'Form input', 'info', money(BASE)), row(0, 'cost', 'PremiumCredit', 'Form input', 'info', money(before.credit)), row(0, 'gear', 'ApplyPremiumOverride', 'Form input', 'info', before.apply),
      row(2, 'bug', EXCESS, 'Validation error', 'bad'), row(3, 'search', 'NetPremiumMV', 'Screen Math', 'bad', money(before.net)),
    ],
  },
};

const trace = {
  id: 'trace', label: 'Trace it', icon: 'search', title: 'Follow the number back to its source',
  result: 'The message blamed the credit, but the credit was right. The base premium was never read at all.',
  parties: [party('you', 'You', 'follow the value', 'person', 'client'), party('trace', 'Backtrace', 'replays the calculation', 'history', 'proxy'), party('rule', 'Transaction rule', 'where values are set', 'file', 'storage')],
  steps: [
    step('you', 'trace', 'search', 'Open Backtrace', 'Start from the wrong number.', 'NetPremiumMV'),
    step('trace', 'trace', 'check', 'Check the credit', 'It came from the form, and it’s correct.', `PremiumCredit = ${money(before.credit)}`),
    step('trace', 'rule', 'bug', 'Check the selected premium', 'Its first line sets it to a literal zero.', 'SelectedPremiumMV = 0'),
    step('rule', 'trace', 'check', 'Check the override', 'It was skipped, correctly, because nobody asked for one.', "ApplyPremiumOverride = 'Y'"),
    step('trace', 'you', 'file', 'Open the line', 'Now you know exactly what to change.', 'XMLData.xml'),
  ],
  screen: {
    kind: 'board', icon: 'history', title: 'Backtrace / NetPremiumMV',
    rows: [
      row(0, 'search', 'NetPremiumMV', 'SelectedPremiumMV − ToDecimal(PremiumCredit)', 'info', money(before.net)), row(1, 'cost', 'PremiumCredit', 'From the form', 'ok', money(before.credit)),
      row(2, 'bug', 'SelectedPremiumMV', 'Starts at a literal zero', 'bad', '0'), row(3, 'gear', "If ApplyPremiumOverride = 'Y'", 'Skipped: the form says N', 'ok'), row(4, 'cost', 'BasePremium', 'Never read', 'bad', money(BASE)),
    ],
  },
};

const XML = 'XMLData.xml';
const fix = {
  id: 'fix', label: 'Fix one line', icon: 'diff', title: 'Start from the base premium',
  result: 'The override still replaces the base premium when someone asks for it, and the check for an excessive credit hasn’t changed.',
  parties: [party('you', 'You', 'or an agent with permission', 'person', 'client'), party('rule', 'Transaction rule', 'one line changes', 'file', 'storage'), party('mc', 'Mission Control', 'runs the same inputs', 'gear', 'proxy')],
  steps: [
    step('you', 'rule', 'diff', 'Change the line', 'Replace the zero with the base premium.', 'ToDecimal(BasePremium)'),
    step('you', 'you', 'git', 'Review the difference', 'One line out, one line in.', 'git diff'),
    step('rule', 'mc', 'play', 'Run the same inputs', 'Nothing else about the case has changed.', 'Validate'),
    step('mc', 'you', 'check', 'Get the right answer', 'No errors, and the premium adds up.', money(fixed.net)),
  ],
  screen: {
    kind: 'vscode', title: `${XML} - rules - Visual Studio Code`, project: 'RULES', folder: 'rules', branch: 'fix-premium', file: XML, fileIcon: 'file', language: 'markup', mode: 'XML', path: `PreviewGroupPremium › ${XML}`, changed: [4],
    files: [{ name: 'PreviewGroupPremium', icon: 'folder', depth: 0 }, { name: XML, icon: 'file', depth: 1, open: true, changed: true }, { name: 'tests', icon: 'folder', depth: 0 }, { name: 'preview-group-premium.fixture.md', icon: 'markdown', depth: 1 }],
    code: [
      '<Math ID="PremiumPreview" GLOBAL="Yes">', '  <MathVariables>', '    <MathVariable VARIABLENAME="SelectedPremiumMV"', '      TYPE="EXPRESSION" DATATYPE="DECIMAL">ToDecimal(BasePremium)</MathVariable>', `    <MathIF IF="ApplyPremiumOverride = 'Y'">`,
      '      <MathVariable VARIABLENAME="SelectedPremiumMV"', '        TYPE="EXPRESSION" DATATYPE="DECIMAL">ToDecimal(PremiumOverride)</MathVariable>', '    </MathIF>',
    ],
    lines: [cmd(1, `git diff -U0 ${XML}`), out(1, ['red', '-  TYPE="VALUE" DATATYPE="DECIMAL">0</MathVariable>']), out(1, ['green', '+  TYPE="EXPRESSION" DATATYPE="DECIMAL">ToDecimal(BasePremium)</MathVariable>'])],
  },
  aside: {
    kind: 'tree', title: 'Same inputs, new result', caption: `The check only rejects a net premium below zero, so ${money(fixed.net)} passes.`,
    nodes: [
      { depth: 0, icon: 'cost', title: 'BasePremium', value: money(BASE), at: 2 }, { depth: 0, icon: 'cost', title: 'PremiumCredit', value: money(fixed.credit), at: 2 },
      { depth: 0, icon: 'check', title: 'SelectedPremiumMV', value: money(fixed.selected), at: 3 }, { depth: 0, icon: 'check', title: 'NetPremiumMV', value: money(fixed.net), at: 3 },
    ],
  },
};

const prove = {
  id: 'prove', label: 'Prove it', icon: 'checklist', title: 'Five checks, including two that must fail',
  result: 'The first check rebuilds the original fault, so you know the test catches it. The checks live beside the rule, ready for the next change.',
  parties: [party('test', 'Test file', 'kept with the rules', 'markdown', 'client'), party('gavel', 'gavel', 'runs each case', 'test', 'proxy'), party('rule', 'Transaction rule', 'old and corrected', 'file', 'storage')],
  steps: [
    step('gavel', 'rule', 'bug', 'Bring back the fault', 'Put the zero back and expect the rejection.', 'original rule'),
    step('gavel', 'rule', 'check', 'Test the fix', 'Use the inputs that were rejected.', `expect ${money(fixed.net)}`),
    step('gavel', 'rule', 'check', 'Test the override', 'Someone asks for a premium of 1,400.', `expect ${money(override.net)}`),
    step('gavel', 'rule', 'shield', 'Test the real rejections', 'Bad inputs must still be refused.', 'expect errors'),
    step('gavel', 'test', 'checklist', 'Report the result', 'Every case is checked on its own.', '5 passed'),
  ],
  screen: {
    kind: 'board', icon: 'checklist', title: 'preview-group-premium.fixture.md',
    rows: [
      row(0, 'bug', before.name, `Rejected as expected: ${EXCESS}`, 'ok', money(before.net)), row(1, 'check', fixed.name, 'Accepted', 'ok', money(fixed.net)), row(2, 'check', override.name, 'Accepted', 'ok', money(override.net)),
      row(3, 'shield', excess.name, `Credit of ${money(excess.credit)}. ${excess.errors[0]}`, 'ok', money(excess.net)), row(3, 'shield', missing.name, missing.errors.join(' '), 'ok', money(missing.net)),
    ],
  },
};

export const cycle = {
  id: 'cycle', label: 'Speed up Cycle', icon: 'clock', title: 'Test a faster query without risking the result',
  result: 'Faster only counts if the premiums still match. Use the same workload each time, and repeat measurements that vary. This belongs in a lab environment, never in production. The run shown is an example.',
  parties: [party('engineer', 'Platform engineer', 'Cycle is late', 'person', 'client'), party('mc', 'Mission Control', 'traces and compares', 'graph', 'proxy'), party('lab', 'Lab environment', 'OIPA and Cycle', 'server', 'storage')],
  steps: [
    step('engineer', 'mc', 'clock', 'Find the slow step', 'Follow an Activity through SQL, Java calls and logs.', 'Cycle trace'),
    step('mc', 'lab', 'play', 'Measure a baseline', 'Run a fixed workload on the original code.', 'baseline'),
    step('mc', 'lab', 'diff', 'Try one change', 'Swap in the new query for this lab server only.', 'candidate'),
    step('mc', 'lab', 'history', 'Put it back', 'Restore the original and measure again, to rule out chance.', 'baseline again'),
    step('mc', 'engineer', 'check', 'Compare the results', 'Check time, errors and database reads, then the premiums.', 'faster + same result'),
  ],
  screen: {
    kind: 'board', icon: 'graph', title: 'cycle / lab / activity query',
    rows: [
      row(0, 'database', 'Slow step: one Activity query', 'Found in the Cycle trace', 'bad'), row(1, 'play', 'Baseline', 'Original query, fixed workload'), row(2, 'diff', 'Candidate', 'New query, same workload', 'run'),
      row(3, 'history', 'Baseline again', 'Original restored and confirmed'), row(4, 'check', 'Business results match', 'Now compare the timings', 'ok'),
    ],
  },
};

export const signoff = {
  id: 'signoff', label: 'Sign-off', icon: 'person', title: 'A valid premium was rejected',
  result: 'The approver sees the change and its tests together, so nobody has to call a meeting to rebuild the facts. This example uses test data and wasn’t released.',
  parties: [party('analyst', 'Business analyst', 'knows the right amount', 'person', 'client'), party('team', 'OIPA team', 'finds and fixes the cause', 'org', 'proxy'), party('approver', 'Release approver', 'makes the decision', 'shield', 'storage')],
  steps: [
    step('analyst', 'team', 'comment', 'Report the problem', `OIPA refused a premium of ${money(BASE)} and blamed a small credit.`, 'premium refused'),
    step('analyst', 'team', 'person', 'Agree the right amount', 'Write it down before anyone changes a rule.', money(fixed.net)),
    step('team', 'team', 'search', 'Find the real cause', 'The credit was fine. The calculation never used the base premium.', 'one line'),
    step('team', 'team', 'checklist', 'Fix it and test it', 'Test the correct cases, and the ones that must still be refused.', '5 of 5 passed'),
    step('team', 'approver', 'check', 'Ask for approval', 'Send the change with its test results.', 'ready to review'),
  ],
  screen: {
    kind: 'board', icon: 'files', title: 'Premium refused in error',
    rows: [
      row(0, 'bug', 'A valid premium was refused', 'The message pointed to the wrong cause', 'bad'), row(1, 'person', 'Right amount agreed', 'By the business analyst', 'info', money(fixed.net)), row(2, 'search', 'Cause found', 'The calculation started from zero', 'info'),
      row(3, 'checklist', 'Five cases tested', 'Two of them must be refused, and still are', 'ok'), row(4, 'shield', 'Ready for a decision', 'Waiting for the release approver'),
    ],
  },
};

export default {
  eyebrow: 'One premium, start to finish', heading: 'The message blamed the credit.', muted: 'The premium started at zero.',
  intro: 'Follow one rejected Group Life premium from the error to a tested fix. The values come from a real test run with synthetic data. The rule was changed in a temporary preview and wasn’t released.',
  sequences: [reproduce, trace, fix, prove],
};

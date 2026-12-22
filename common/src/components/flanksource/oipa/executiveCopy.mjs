// Copy for /oipa/for-executives. Plain language only: oipa.test.mjs rejects technical terms, percentages and savings claims.
import { BASE, CASES, money, premiumCase } from './premiumCase.mjs';

const dollars = value => `${value < 0 ? '−' : ''}$${money(Math.abs(value))}`;
const [before, base, override, excess] = ['before', 'base', 'override', 'excess'].map(premiumCase);

export const hero = {
  title: 'Know what’s ready to release in OIPA.',
  text: 'See what changed, which plans it affects and which policy tests passed, before you approve it.',
};

export const summary = {
  title: 'Example release summary',
  note: 'From a demo. We added the fault to a test rule on purpose, and the policy data is made up.',
  rows: [
    ['diff', 'What changed', `One line of the premium calculation. It now starts from the ${dollars(BASE)} base premium, not from zero.`, ''],
    ['compare', 'Effect on the reported policy', `Was refused at ${dollars(before.net)}. Now accepted at ${dollars(base.net)}.`, ''],
    ['org', 'Where it applies', 'Group life: the premium preview for a customer’s bill', ''],
    ['checklist', 'Policy tests', `${CASES.length} of ${CASES.length} passed`, 'ok', [
      'The original refusal was reproduced first',
      `No override: accepted at ${dollars(base.net)}`,
      `${dollars(override.override)} override: accepted at ${dollars(override.net)}`,
      `${dollars(excess.credit)} credit: refused, as it should be`,
      'Override with no amount: refused, as it should be',
    ]],
    ['person', 'Your decision', 'Approve this change for release, or send it back', 'wait'],
  ],
};

export const questions = [
  { icon: 'diff', title: 'What changed?', text: 'Compare the planned change with what’s already in the target environment, so nothing extra goes out with it.' },
  { icon: 'org', title: 'Who does it affect?', text: 'See the products and plans that use a shared rule, so you know what needs testing.' },
  { icon: 'checklist', title: 'What did we test?', text: 'Open the policy tests that ran on this version, with the expected and actual amounts.' },
  { icon: 'person', title: 'Who approves it?', text: 'Your own people do, through the review and release process you already have.' },
];

export const limits = [
  {
    icon: 'check', title: 'What an agent may do',
    items: ['Look into a problem, using the access you give it', 'Work on its own copy, away from everyone else', 'Suggest a change and run your tests on it', 'Try again when a test fails'],
  },
  {
    icon: 'shield', title: 'What stays with you',
    items: ['Agreeing the right result before work starts', 'Deciding which actions and environments are allowed', 'Setting the limit on attempts, time or cost', 'Approving the change, and releasing it to production'],
  },
];

export const measures = [
  ['Finding the cause of a wrong amount', 'From the first report to an agreed cause'],
  ['Preparing test data', 'From asking for a policy in the right state to having one'],
  ['Reviewing a release', 'From “is this ready?” to a clear answer'],
  ['Waiting for a specialist', 'Time a problem sits with nobody able to continue'],
];

export const trial = [
  { icon: 'search', title: 'Choose a recent problem', text: 'A wrong premium, a delayed acceptance test or a release that was hard to approve.' },
  { icon: 'clock', title: 'Record today’s effort', text: 'Write down who was involved, how long it took and where it waited.' },
  { icon: 'play', title: 'Work through it again', text: 'Use a test environment, with test or masked data and an agreed result.' },
  { icon: 'compare', title: 'Compare and decide', text: 'Look at the effort, the result and what it takes to run. Then decide.' },
];

export const people = ['Someone who can agree the right result', 'The person who approves releases', 'Whoever looks after the test environment', 'Your security team, for access and data questions'];

export const faqs = [
  { question: 'Does this replace our current OIPA tools?', answer: 'It’s designed to work beside them. Use a trial to compare one real problem with how your team handles it today, and see where it adds something useful.' },
  { question: 'Can it change production on its own?', answer: 'Not through Mission Control. An agent’s change has to pass your tests, and an accepted change still goes through your review and release process. These controls don’t cover someone who already has direct access to your servers or database, so keep that access limited.' },
  { question: 'What is recorded?', answer: 'Test results stay with the version they checked. For a record of who did what, agree which actions you need to keep, then check the coverage, storage and retention in your own installation during the trial.' },
  { question: 'Who runs it after the trial?', answer: 'Name an owner before you start. Include the setup and upkeep in your comparison, so the decision covers the whole cost.' },
  { question: 'What results have other insurers had?', answer: 'We don’t have OIPA results to publish yet. That’s why we suggest measuring one of your own cases first.' },
];

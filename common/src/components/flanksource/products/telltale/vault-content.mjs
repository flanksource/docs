import { cmd, out, party, step } from '../explainer/content/lines.mjs';

// Check a changed policy with `telltale vault policy validate`. The published one leaves out the measurements and GitHub settings.
const deploy = {
  id: 'deploy', label: 'Approve a deployment', icon: 'actions', title: 'A deploy job gets a token, and never the key',
  result: 'Break into the CI runner and you find a token for one repository, which lasts an hour. The GitHub App key was never there. It existed for a moment, in the memory of one vault, and there is no command that would show it.',
  parties: [party('job', 'Deploy job', 'asks', 'actions', 'client'), party('ledger', 'Ledger', 'signed, append-only', 'history', 'storage'), party('holders', 'Share holders', 'people and vaults', 'org', 'private'), party('vault', 'Cloud vault', 'does the work', 'shield', 'proxy')],
  steps: [
    step('job', 'ledger', 'comment', 'Ask for one operation', 'The request says exactly what will be done, and why. It’s signed and recorded first.', 'github-token'),
    step('vault', 'ledger', 'key', 'Offer a one-time key', 'The vault proves what it’s running, and makes a key for this request only.', 'attested offer'),
    step('ledger', 'holders', 'eye', 'Check the evidence', 'Each holder reads the ledger and decides for itself. No server can say yes on its behalf.', 'request + proof'),
    step('holders', 'vault', 'lock', 'Send the shares', 'Alice and Carol approve on their devices. Two cloud vaults agree by policy. Only this vault can read what they send.', '4 sealed shares'),
    step('vault', 'vault', 'sync', 'Use the secret once', 'It rebuilds the key in memory, asks GitHub for a token, then clears the key.', 'issue token'),
    step('vault', 'job', 'check', 'Return the result', 'The token is sealed to the job, and the ledger records that it was made.', 'token, 1 hour'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'a deployment that two people approve', folder: '~',
    lines: [
      out(0, ['dim', '# the deploy job']),
      cmd(0, 'telltale vault request github-app-key github-token --input repository=deploy --reason "deploy v1.4.0"'),
      out(0, 'request 4f1c…e2 waits for approval'),
      out(2, ['dim', '# Alice']),
      cmd(2, 'telltale vault show 4f1c…e2'),
      cmd(3, 'telltale vault approve 4f1c…e2'),
      out(3, ['dim', '# Carol']),
      cmd(3, 'telltale vault approve 4f1c…e2'),
      out(5, ['dim', '# back in the deploy job']),
      out(5, ['green', '{"token":"ghs_…","expires_at":"2026-12-28T11:00:00Z"}']),
    ],
  },
};

const tamper = {
  id: 'tamper', label: 'Catch a hijacked account', icon: 'bug', title: 'An attacker with admin rights loosens a vault’s key policy',
  result: 'The attacker owns the account, but not the observer or the other holders. Changing the policy back doesn’t clear the failure: administrators have to enrol the vault again.',
  parties: [party('observer', 'Observer', 'in another account', 'eye', 'client'), party('vault', 'Cloud vault', 'has to prove itself', 'shield', 'proxy'), party('aws', 'AWS', 'KMS, STS, S3, logs', 'aws', 'storage'), party('holders', 'Share holders', 'read the ledger', 'org', 'private')],
  steps: [
    step('observer', 'vault', 'comment', 'Send a challenge', 'A new random value, so an old answer can’t be used again.', 'prove it'),
    step('vault', 'observer', 'person', 'Answer with proof', 'A document that shows which code runs, a token that AWS signed, and short-lived read-only access.', 'document + tokens'),
    step('observer', 'aws', 'search', 'Ask AWS directly', 'The observer takes account and key names from the policy, never from the vault.', 'read settings'),
    step('observer', 'holders', 'history', 'Sign what it saw', 'The failed check goes in the ledger, with the reason.', 'key-policy failed'),
    step('holders', 'holders', 'lock', 'Give nothing', 'Every holder refuses to send a share to this vault.', 'refused'),
  ],
  screen: {
    kind: 'board', icon: 'checklist', title: 'what the observer saw at aws-prod',
    rows: [
      { icon: 'person', title: 'identity', detail: 'The account, role and machine are the ones in the policy', state: 'ok', at: 2 },
      { icon: 'package', title: 'measurements', detail: 'It runs release v1.0.0', state: 'ok', at: 2 },
      { icon: 'key', title: 'key-policy', detail: 'A statement allows key agreement without the measurements of an accepted release', state: 'bad', at: 3 },
      { icon: 'lock', title: 'Shares for aws-prod', detail: 'Not released', state: 'bad', at: 4 },
    ],
  },
};

export default {
  attack: {
    eyebrow: 'Threats', heading: 'Assume something gets hacked.', muted: 'Then count what they have.',
    intro: 'A cloud account, a server, a laptop or a phone: sooner or later one of them is lost. None of them has enough to open the secret.',
  },
  how: {
    eyebrow: 'How it works', heading: 'Enough of you agree.', muted: 'Then it’s used once.',
    intro: 'Phones and cloud vaults each keep a share of a secret. They give it up for one signed request, to one vault that has proved what it is.',
    sequences: [deploy, tamper],
  },
  ledger: {
    eyebrow: 'Ledger', heading: 'Every step is signed.', muted: 'And nobody can edit it quietly.',
    intro: 'The ledger is a list that only grows. One hash covers all of it, and the vaults that you pick as witnesses sign that hash each time it changes.',
    note: 'Sharing a secret with a partner? Each organization keeps its own ledger, and only the other’s vaults count as its witnesses. Entries that aren’t for you show only who they’re for and a digest. To change who shares the secret, every organization that shares it today has to sign, and so does every one on the new list.',
  },
  recovery: {
    eyebrow: 'Recovery', heading: 'Losing phones isn’t losing the secret.', muted: 'Your lawyer has a spare.',
    intro: 'Give one share to somebody outside your company who keeps things safe for a living, such as a lawyer or an accountant. They have nothing to do from day to day.',
    note: 'The vault treats the spare like any other person’s share: it counts as one approval, and never more.',
  },
  checks: {
    eyebrow: 'Evidence', heading: 'A vault has to prove itself.', muted: 'Again and again.',
    intro: 'Observers, run from a different account, ask AWS about each cloud vault and sign what they find. The policy says which checks must pass, how many observers must agree and how old their word may be.',
    columns: ['Check', 'What the observer looks for'],
    items: [
      { icon: 'person', title: 'Identity', where: 'AWS’s own signed token and the machine’s document name the same account, role and instance' },
      { icon: 'package', title: 'Measurements', where: 'The machine runs a release that the policy lists' },
      { icon: 'key', title: 'Key policy', where: 'KMS lets only that release use the vault’s key' },
      { icon: 'lock', title: 'Locked logs', where: 'The log bucket is in compliance mode, so nobody can shorten how long logs are kept' },
      { icon: 'history', title: 'Log integrity', where: 'Logging is on in every region, and its chain of signed digests has no gap' },
      { icon: 'bug', title: 'Canaries', where: 'Nobody touched a bait secret, and a deliberate test touch did show up' },
    ],
    note: 'If AWS answers “access denied”, the check fails. Once a canary is touched, the vault stays blocked until your administrators sign that it’s cleared.',
  },
  policy: {
    eyebrow: 'Policy', heading: 'Who, what and how much proof.', muted: 'In one file you can review.',
    intro: 'This policy protects a GitHub App key. It’s shortened here: a full one also lists the accepted releases and the GitHub settings.',
    source: {
      title: 'release-key.yaml', icon: 'shield', language: 'yaml', changed: [],
      code: [
        'kind: VaultPolicy', 'metadata: {name: release-key}', 'spec:', '  organizations: [acme]', '  secrets: [github-app-key]',
        '  groups:', '    - {name: people, need: 2, members: [alice-iphone, bob-iphone, carol-iphone, lawyer-iphone]}', '    - {name: clouds, need: 2, members: [aws-prod, aws-security, aws-backup]}', '  acceptSingleProvider: true',
        '  trust:', '    - name: hardened-cloud', '      checks: [identity, measurements, key-policy, worm, log-integrity, canaries]', '      observers: {need: 2, independent: 0}', '      maxAge: 10m',
        '  operations:', '    - name: github-token', '      kind: issue', '      policy: |', '        @id("deploy-repo-only")', '        permit (principal, action, resource)', '        when { context has repository && context.repository == "deploy" };',
        '    - {name: reshare, kind: reshare, settle: 20m}',
      ],
    },
    notes: [
      { icon: 'org', lines: 'Lines 6–8', title: 'Two people and two clouds', body: 'The lawyer’s phone is enrolled in your organization, as a spare in the people’s group.' },
      { icon: 'aws', lines: 'Line 9', title: 'A limit, said out loud', body: 'All three vaults are on AWS, in separate accounts. A policy can’t hide that: it has to accept it.' },
      { icon: 'eye', lines: 'Lines 10–14', title: 'How much proof', body: 'Two observers must agree, within the last ten minutes. Run them away from the accounts they check.' },
      { icon: 'actions', lines: 'Lines 15–21', title: 'What it’s for', body: 'A short-lived token, for one repository. Give a signing key its own policy.' },
      { icon: 'clock', lines: 'Line 22', title: 'Slow down the risky part', body: 'Handing out new shares waits at least 20 minutes, so others can see it coming.' },
    ],
  },
};

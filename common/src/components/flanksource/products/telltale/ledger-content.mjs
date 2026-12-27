// The entries of one request, in the order in which Telltale records them. The people and vaults are those of shares-content.mjs.
// Digests and roots are real: ledger.test.mjs computes them from the entries, over EARLIER entries that are not shown.
export const EARLIER = 40;

export const ENTRIES = [
  { kind: 'request', icon: 'comment', by: 'Deploy job', detail: 'One GitHub token, for deploy', digest: '8f5928c1' },
  { kind: 'offer', icon: 'key', by: 'Production', detail: 'A one-time key, and proof', digest: '23aedacc' },
  { kind: 'release', icon: 'lock', by: 'Alice', detail: 'The hash of a sealed share', digest: '921ea8cd' },
  { kind: 'release', icon: 'lock', by: 'Carol', detail: 'The hash of a sealed share', digest: 'd334b4a0' },
  { kind: 'release', icon: 'lock', by: 'Security', detail: 'The hash of a sealed share', digest: '485e2ba4' },
  { kind: 'release', icon: 'lock', by: 'Production', detail: 'The hash of a sealed share', digest: '78542a3e' },
  { kind: 'use', icon: 'sync', by: 'Production', detail: 'About to use the secret, once', digest: 'e0c3a45f' },
  { kind: 'result', icon: 'check', by: 'Production', detail: 'A token only the job can open', digest: 'fb1ea9db' },
];

export const ROOTS = ['IFU+mS0b', 'PaIx+DHp', '1JXeQ8FR', 'd3o6t5ap', 'SoogWWSg', 'NaCNCZDa', 'ZJJ6dYUY', 'PhFWEi9B'];

export const WITNESSES = [{ id: 'aws-security', name: 'Security vault' }, { id: 'aws-backup', name: 'Backup vault' }];

export const HOLDERS = [
  { id: 'alice', name: 'Alice', icon: 'person' }, { id: 'carol', name: 'Carol', icon: 'person' },
  { id: 'aws-security', name: 'Security', icon: 'aws' }, { id: 'aws-prod', name: 'Production', icon: 'aws' },
];

const all = state => Object.fromEntries(HOLDERS.map(holder => [holder.id, state]));

export const follow = {
  id: 'follow', label: 'Follow a request', icon: 'history', title: 'One request, entry by entry',
  steps: [
    { icon: 'comment', size: 1, seal: 'waiting', title: 'A deploy job asks', detail: 'It signs a statement of exactly what it wants. That’s entry 40, and it doesn’t count yet.' },
    { icon: 'eye', size: 1, seal: 'signed', title: 'Witnesses sign the whole log', detail: 'One hash, the root, covers every entry so far. The policy names two vaults for this. Each signs only if everything it signed before is still there.' },
    { icon: 'key', size: 2, seal: 'signed', title: 'A vault makes an offer', detail: 'It records a one-time key, with proof of the code that it runs. The root changes, and the witnesses sign again.' },
    { icon: 'files', size: 2, seal: 'signed', holders: all('match'), title: 'Each holder checks its own copy', detail: 'Phones and vaults keep every entry. They work out the root themselves, then read the evidence and decide.' },
    { icon: 'lock', size: 6, seal: 'signed', holders: all('gave'), title: 'Two people and two vaults agree', detail: 'The share goes to the vault, sealed. The ledger gets only its hash, so there is nothing in it to steal.' },
    { icon: 'sync', size: 7, seal: 'signed', holders: all('gave'), title: 'The vault says so first', detail: 'It records the use before it opens the secret. A request that has a use can’t be used again.' },
    { icon: 'check', size: 8, seal: 'signed', holders: all('gave'), title: 'The result is on record', detail: 'The token is sealed to the job. Everybody else can see that it was made, for whom and why.' },
  ],
  result: 'Eight entries tell the whole story: who asked, who agreed, which vault did it, and when. Neither the GitHub App key nor a share is in any of them.',
};

export const tamper = {
  id: 'tamper', label: 'Try to change the past', icon: 'bug', title: 'An attacker takes over the ledger server',
  change: { index: 0, detail: 'One GitHub token, for docs', digest: '2b7da08e', root: 'fgsG7GOG' },
  steps: [
    { icon: 'server', size: 8, seal: 'signed', holders: all('match'), title: 'They own the server', detail: 'They have its disk and its signing key. Now they want nobody to know what entry 40 asked for.' },
    { icon: 'bug', size: 8, seal: 'waiting', tampered: 'changed', title: 'They rewrite entry 40', detail: 'Its digest changes. So does each hash between it and the root. No other entry has to move.' },
    { icon: 'eye', size: 8, seal: 'refused', tampered: 'changed', title: 'The witnesses refuse', detail: 'Each of them signed another root for 48 entries, and remembers it. They run in other accounts, with their own keys.' },
    { icon: 'files', size: 8, seal: 'refused', tampered: 'changed', holders: all('refused'), title: 'So do the holders', detail: 'Without the witnesses, the new root counts for nothing. And their own copies still have the old entry.' },
    { icon: 'search', size: 8, seal: 'signed', tampered: 'withheld', holders: all('match'), title: 'They hide it instead', detail: 'The hashes still fit, but every holder has the entry already. A new phone sees that it’s for Acme, and refuses a ledger that keeps it back.' },
  ],
  result: 'The attacker can stop the ledger, and then nobody gives a share. They can’t change it without being seen, as long as one of the two witnesses is out of their reach. You pick the witnesses in the policy, and more than half of them have to sign. Here it’s both.',
};

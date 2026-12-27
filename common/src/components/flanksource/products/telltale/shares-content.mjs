// The groups are those of the policy in vault-content.mjs and in the blog post.
export const GROUPS = [
  { id: 'people', name: 'People', icon: 'person', need: 2, members: [
    { id: 'alice', name: 'Alice', note: 'phone', icon: 'person' }, { id: 'bob', name: 'Bob', note: 'phone', icon: 'person' },
    { id: 'carol', name: 'Carol', note: 'phone', icon: 'person' }, { id: 'lawyer', name: 'Your lawyer', note: 'spare', icon: 'shield' },
  ] },
  { id: 'clouds', name: 'Cloud vaults', icon: 'server', need: 2, members: [
    { id: 'aws-prod', name: 'Production', note: 'AWS account', icon: 'aws' }, { id: 'aws-security', name: 'Security', note: 'AWS account', icon: 'aws' },
    { id: 'aws-backup', name: 'Backup', note: 'AWS account', icon: 'aws' },
  ] },
];

const all = (state, ...ids) => Object.fromEntries(ids.map(id => [id, state]));
const CLOUDS = ['aws-prod', 'aws-security', 'aws-backup'];

export const split = {
  id: 'split', title: 'How a secret is split',
  steps: [
    { icon: 'lock', stage: 'secret', title: 'Lock it', detail: 'The secret is encrypted with a random key of its own. That key is what gets split.' },
    { icon: 'layers', stage: 'groups', flow: 'down', title: 'Split it between two groups', detail: 'One part for people and one for cloud vaults. Both parts are needed.' },
    { icon: 'org', flow: 'down', title: 'Split each part again', detail: 'Any two people can rebuild their part. Any two cloud vaults can rebuild theirs.', states: all('new', 'alice', 'bob', 'carol', 'lawyer', ...CLOUDS) },
    { icon: 'key', title: 'Tie each share to hardware', detail: 'A share opens only with a key that can’t leave its phone, or its AWS account’s KMS. The whole key is thrown away.' },
  ],
  result: 'No place has the secret’s key any more. There are seven shares in seven places, and it takes two from each side.',
};

export const attack = {
  id: 'attack', title: 'What an attacker gets',
  steps: [
    { icon: 'aws', counting: 'stolen', title: 'Your production account', detail: 'An administrator’s session is stolen. At worst that’s one share, and it needs two of each kind.', states: all('stolen', 'aws-prod') },
    { icon: 'server', counting: 'stolen', title: 'A server or CI runner', detail: 'It has no share and no secret to steal. It can ask for an operation, and two people see the request.' },
    { icon: 'terminal', counting: 'stolen', title: 'A developer’s laptop', detail: 'The same: nothing to copy from disk, a shell history or an environment variable.' },
    { icon: 'person', counting: 'stolen', title: 'A phone', detail: 'One share, behind a face or a finger. An administrator suspends the phone.', states: all('stolen', 'alice') },
    { icon: 'aws', counting: 'stolen', title: 'Every cloud account at once', detail: 'All three cloud shares, and still nothing. The people’s part is missing.', states: all('stolen', ...CLOUDS) },
    { icon: 'bug', counting: 'stolen', title: 'Every cloud account and a phone', detail: 'One person short. It takes a second person’s phone as well.', states: all('stolen', 'alice', ...CLOUDS) },
  ],
  result: 'No single break-in opens the secret. An attacker needs two people’s phones and two cloud accounts, and each step is a chance to notice.',
};

export const recover = {
  id: 'recover', title: 'How you get back in',
  steps: [
    { icon: 'bug', title: 'Two phones are gone', detail: 'Alice and Bob lose theirs in the same week. Carol is one person, and it takes two.', states: all('lost', 'alice', 'bob') },
    { icon: 'file', title: 'Name the new phones', detail: 'Administrators suspend the old phones, enrol the new ones and sign a new policy.', states: all('lost', 'alice', 'bob') },
    { icon: 'comment', title: 'Call your lawyer', detail: 'Their phone has the spare share. The request to reshare is on record for at least 20 minutes before anybody can act on it.', states: all('lost', 'alice', 'bob') },
    { icon: 'check', counting: 'given', flow: 'up', open: true, title: 'They approve with Carol', detail: 'Two people and two cloud vaults are enough. One vault rebuilds the key and splits it again.', states: { ...all('lost', 'alice', 'bob'), ...all('given', 'carol', 'lawyer', 'aws-prod', 'aws-security') } },
    { icon: 'layers', flow: 'down', title: 'Everybody gets a new share', detail: 'New shares don’t fit together with old ones, so what’s on the lost phones no longer counts.', states: all('new', 'alice', 'bob', 'carol', 'lawyer', ...CLOUDS) },
  ],
  result: 'Your lawyer or accountant doesn’t run anything and can’t open anything alone. They keep one share for the day you need it.',
};

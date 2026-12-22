export const EMAIL = 'hi@flanksource.com';

export const TOPICS = {
  general: 'General enquiry',
  'mission-control': 'Mission Control',
  oipa: 'Mission Control for OIPA',
  sap: 'SAP',
  platform: 'Another platform',
  'gavel-cloud': 'Gavel Cloud',
  'gavel-proxy': 'gavel-proxy',
  'gavel-cache': 'gavel-cache',
};

// Links such as /contact?topic=sap choose the topic. An unknown one is a general enquiry. Every guide is about OIPA.
export function topicFrom(search) {
  const query = new URLSearchParams(search);
  const topic = query.get('topic') ?? (query.has('guide') ? 'oipa' : 'general');
  return Object.hasOwn(TOPICS, topic) ? topic : 'general';
}

// Links such as /contact?topic=oipa&guide=uir-tracing ask for a document, which we send by email.
export function guideRequest(search, guides) {
  const guide = guides.find(({ id }) => id === new URLSearchParams(search).get('guide'));
  return guide ? `Please send me the guide "${guide.title}".` : '';
}

export async function sendEnquiry({ endpoint, enquiry, fetch = globalThis.fetch }) {
  const response = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(enquiry) })
    .catch(cause => { throw new Error('The contact service didn\'t answer.', { cause }); });
  if (response.ok) return;
  const { error } = await response.json().catch(() => ({}));
  throw new Error(`${(error ?? `The contact service answered ${response.status}`).replace(/\.$/, '')}.`);
}

export function mailto({ name, topic, message }) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(`${TOPICS[topic]}${name ? ` from ${name}` : ''}`)}&body=${encodeURIComponent(message)}`;
}

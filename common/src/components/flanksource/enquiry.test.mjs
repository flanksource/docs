import { readFileSync } from 'node:fs';
import { expect, it, vi } from 'vitest';
import { guideRequest, mailto, sendEnquiry, topicFrom, TOPICS } from './enquiry.mjs';

const enquiry = { name: 'Ada', message: 'Hello & welcome' };

it('reads the topic from the address and treats an unknown one as general', () => {
  expect(['?topic=sap', '?topic=constructor', '?topic=other', '', '?guide=uir-tracing'].map(topicFrom)).toEqual(['sap', 'general', 'general', 'general', 'oipa']);
});

it('knows every topic the site links to', () => {
  const files = ['products/content.json', 'marketing/content.json', 'marketing/SiteFooter.jsx', 'oipa/campaign.mjs'];
  const linked = files.flatMap(file => [...readFileSync(new URL(file, import.meta.url), 'utf8').matchAll(/contact\?topic=([\w-]+)/g)].map(([, topic]) => topic));
  expect(linked).toContain('sap');
  expect(linked.filter(topic => !TOPICS[topic])).toEqual([]);
});

it('names the requested guide and ignores unknown ones', () => {
  const guides = [{ id: 'uir-tracing', title: 'UIR and tracing' }];
  expect(['?topic=oipa&guide=uir-tracing', '?guide=other', ''].map(search => guideRequest(search, guides))).toEqual(['Please send me the guide "UIR and tracing".', '', '']);
});

it('succeeds only on an OK reply', async () => {
  const fetch = vi.fn(async () => Response.json({ sent: true }));
  await expect(sendEnquiry({ endpoint: 'https://example.com/contact', enquiry, fetch })).resolves.toBeUndefined();
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual(enquiry);
});

it.each([
  [Response.json({ error: 'Email is not a valid address' }, { status: 400 }), /^Email is not a valid address\.$/],
  [Response.json({ error: 'The spam check failed. Try again.' }, { status: 400 }), /^The spam check failed\. Try again\.$/],
  [new Response('<html>', { status: 502 }), /^The contact service answered 502\.$/],
  [Promise.reject(new TypeError('Failed to fetch')), /^The contact service didn't answer\.$/],
])('reports why a message was not sent', async (response, message) => {
  await expect(sendEnquiry({ endpoint: 'https://example.com/contact', enquiry, fetch: async () => response })).rejects.toThrow(message);
});

it('keeps the message when falling back to email', () => {
  expect(mailto({ ...enquiry, topic: 'sap' })).toBe('mailto:hi@flanksource.com?subject=SAP%20from%20Ada&body=Hello%20%26%20welcome');
});

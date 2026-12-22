import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import worker, { type Env } from './index';

const enquiry = { name: 'Ada Reader', email: 'ada@example.com', phone: '', topic: 'SAP', page: 'https://flanksource.com/contact?topic=sap', message: 'Hello\nthere', turnstileToken: 'token' };
const send = vi.fn();
const limit = vi.fn();
const env = { EMAIL: { send }, RATE_LIMITER: { limit }, ALLOWED_ORIGINS: 'https://flanksource.com,http://localhost:3005', EMAIL_FROM: 'website@app.example.com', EMAIL_TO: 'hi@example.com', TURNSTILE_SECRET: 'secret' } as unknown as Env;

function post(body: unknown, { origin = 'https://flanksource.com', method = 'POST', path = '/contact' } = {}) {
  return worker.fetch(new Request(`https://forms.example.com${path}`, { method, headers: { origin, 'cf-connecting-ip': '192.0.2.1' }, ...(method === 'POST' ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}) }), env);
}

beforeEach(() => {
  send.mockReset().mockResolvedValue({ messageId: 'id' });
  limit.mockReset().mockResolvedValue({ success: true });
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ success: true })));
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => vi.unstubAllGlobals());

it('emails the enquiry with replies going to the visitor', async () => {
  const response = await post(enquiry);
  expect([response.status, response.headers.get('access-control-allow-origin'), await response.json()]).toEqual([200, 'https://flanksource.com', { sent: true }]);
  expect(send.mock.calls).toEqual([[{
    to: 'hi@example.com',
    from: { email: 'website@app.example.com', name: 'Flanksource website' },
    replyTo: 'ada@example.com',
    subject: 'Website enquiry from Ada Reader about SAP',
    text: 'Name: Ada Reader\nEmail: ada@example.com\nTopic: SAP\nPage: https://flanksource.com/contact?topic=sap\n\nHello\nthere\n',
  }]]);
});

it.each([
  ['a missing message', { ...enquiry, message: ' ' }, 'Message is required'],
  ['a bad address', { ...enquiry, email: 'ada' }, 'Email is not a valid address'],
  ['two addresses', { ...enquiry, email: 'ada@example.com,bob@example.com' }, 'Email is not a valid address'],
  ['a second header in the name', { ...enquiry, name: 'Ada\r\nBcc: all@example.com' }, 'Name must be a single line'],
  ['a name that is not text', { ...enquiry, name: 7 }, 'Name must be text'],
  ['a message over the limit', { ...enquiry, message: 'a'.repeat(5001) }, 'Message is too long'],
  ['no spam check', { ...enquiry, turnstileToken: '' }, 'Complete the spam check'],
  ['broken JSON', '{', 'Request body must be valid JSON'],
])('rejects %s', async (_, body, error) => {
  const response = await post(body);
  expect([response.status, await response.json(), send.mock.calls.length]).toEqual([400, { error }, 0]);
});

it('rejects a failed spam check', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ success: false })));
  expect([(await post(enquiry)).status, send.mock.calls.length]).toEqual([400, 0]);
});

it('stops a client over the rate limit before doing any work', async () => {
  limit.mockResolvedValue({ success: false });
  expect([(await post(enquiry)).status, limit.mock.calls, vi.mocked(fetch).mock.calls.length, send.mock.calls.length]).toEqual([429, [[{ key: '192.0.2.1' }]], 0, 0]);
});

it.each([
  ['the email service fails', () => send.mockRejectedValue(new Error('rejected'))],
  ['the spam check is down', () => vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 500 })))],
])('reports a failure and logs nothing the visitor typed when %s', async (_, breakIt) => {
  breakIt();
  expect((await post(enquiry)).status).toBe(502);
  expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toMatch(/ada|hello/i);
});

it('rejects a body that is too large', async () => {
  expect((await post({ ...enquiry, message: 'a'.repeat(20_000) })).status).toBe(413);
});

it('answers only the listed origins, the contact path and POST', async () => {
  const statuses = await Promise.all([post(enquiry, { origin: 'https://example.com' }), post(enquiry, { path: '/other' }), post(null, { method: 'GET' }), post(null, { method: 'OPTIONS' })]);
  expect([statuses.map(({ status }) => status), send.mock.calls.length]).toEqual([[403, 404, 405, 204], 0]);
});

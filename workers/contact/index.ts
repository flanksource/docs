export interface Env {
  EMAIL: SendEmail;
  RATE_LIMITER: RateLimit;
  ALLOWED_ORIGINS: string;
  EMAIL_FROM: string;
  EMAIL_TO: string;
  TURNSTILE_SECRET: string;
}

const MAX_BODY = 16_384;
const FIELDS = {
  name: { label: 'Name', max: 120, required: true },
  email: { label: 'Email', max: 254, required: true },
  phone: { label: 'Phone', max: 40, required: false },
  topic: { label: 'Topic', max: 60, required: false },
  page: { label: 'Page', max: 2000, required: false },
  message: { label: 'Message', max: 5000, required: true },
} as const;

type Enquiry = Record<keyof typeof FIELDS, string>;

class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin') ?? '';
    if (!env.ALLOWED_ORIGINS.split(',').includes(origin)) return reply(403, { error: 'Origin is not allowed' });
    const cors = { 'access-control-allow-origin': origin, vary: 'Origin' };
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
    }
    try {
      if (new URL(request.url).pathname !== '/contact') throw new HttpError(404, 'Not found');
      if (request.method !== 'POST') throw new HttpError(405, 'Method is not allowed');
      const client = request.headers.get('cf-connecting-ip') ?? 'unknown';
      if (!(await env.RATE_LIMITER.limit({ key: client })).success) throw new HttpError(429, 'Too many messages. Try again in a minute.');
      const body = await readBody(request);
      const enquiry = readEnquiry(body);
      await verifyTurnstile(env, body.turnstileToken, client);
      await sendEnquiry(env, enquiry);
      return reply(200, { sent: true }, cors);
    } catch (cause) {
      if (cause instanceof HttpError) return reply(cause.status, { error: cause.message }, cors);
      // The enquiry stays out of the logs: nothing a visitor types is stored.
      console.error('contact enquiry failed', cause instanceof Error ? cause.message : String(cause));
      return reply(502, { error: 'The message could not be sent' }, cors);
    }
  },
};

function reply(status: number, value: unknown, headers: HeadersInit = {}) {
  return Response.json(value, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers } });
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) throw new HttpError(413, 'The message is too long');
  const text = await request.text();
  if (text.length > MAX_BODY) throw new HttpError(413, 'The message is too long');
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Request body must be valid JSON');
  }
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new HttpError(400, 'Request body must be an object');
  return value as Record<string, unknown>;
}

function readEnquiry(body: Record<string, unknown>): Enquiry {
  const enquiry = Object.fromEntries(Object.entries(FIELDS).map(([field, { label, max, required }]) => {
    const value = body[field] ?? '';
    if (typeof value !== 'string') throw new HttpError(400, `${label} must be text`);
    const text = value.trim();
    if (required && !text) throw new HttpError(400, `${label} is required`);
    if (text.length > max) throw new HttpError(400, `${label} is too long`);
    // Everything except the message ends up on one line of the email or in its headers.
    if (field !== 'message' && /[\u0000-\u001f\u007f]/.test(text)) throw new HttpError(400, `${label} must be a single line`);
    return [field, text];
  })) as Enquiry;
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email)) throw new HttpError(400, 'Email is not a valid address');
  return enquiry;
}

async function verifyTurnstile(env: Env, token: unknown, client: string) {
  if (typeof token !== 'string' || !token || token.length > 2048) throw new HttpError(400, 'Complete the spam check');
  const body = new FormData();
  body.set('secret', env.TURNSTILE_SECRET);
  body.set('response', token);
  body.set('remoteip', client);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!response.ok) throw new Error(`Turnstile answered ${response.status}`);
  const result = await response.json<{ success?: boolean }>();
  if (result.success !== true) throw new HttpError(400, 'The spam check failed. Try again.');
}

async function sendEnquiry(env: Env, enquiry: Enquiry) {
  const details = Object.entries(FIELDS)
    .filter(([field]) => field !== 'message' && enquiry[field as keyof Enquiry])
    .map(([field, { label }]) => `${label}: ${enquiry[field as keyof Enquiry]}`);
  await env.EMAIL.send({
    to: env.EMAIL_TO,
    from: { email: env.EMAIL_FROM, name: 'Flanksource website' },
    replyTo: enquiry.email,
    subject: `Website enquiry from ${enquiry.name}${enquiry.topic ? ` about ${enquiry.topic}` : ''}`,
    text: `${details.join('\n')}\n\n${enquiry.message}\n`,
  });
}

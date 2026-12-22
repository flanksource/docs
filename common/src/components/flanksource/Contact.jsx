import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useIsBrowser from '@docusaurus/useIsBrowser';
import SiteLink from './SiteLink';
import { Heading } from './marketing/ui';
import { EMAIL, guideRequest, mailto, sendEnquiry, topicFrom, TOPICS } from './enquiry.mjs';
import oipa from './oipa/content.json';

const PHONES = [
  { country: 'United States', number: '+1 559 206 3928' },
  { country: 'South Africa', number: '+27 87 250 0990' },
  { country: 'Israel', number: '+972 50 709 3971' },
  { country: 'United Kingdom', number: '+44 330 058 0206' },
];
const EMPTY = { name: '', email: '', phone: '', message: '' };
const INPUT = 'box-border w-full rounded-lg border border-solid border-ink-600 bg-ink-950 px-3.5 py-3 font-inter text-base text-ink-100 placeholder:text-ink-400 focus:border-ide focus:outline-none focus:ring-2 focus:ring-ide/40 disabled:opacity-60';
const TURNSTILE = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function Field({ id, label, optional, children }) {
  return <div className="flex min-w-0 flex-col gap-2">
    <label htmlFor={id} className="text-sm font-medium text-ink-100">{label}{optional && <span className="text-ink-400"> (optional)</span>}</label>
    {children}
  </div>;
}

function SpamCheck({ siteKey, onToken, onError }) {
  const container = useRef(null);
  useEffect(() => {
    let widget;
    let stopped = false;
    const render = () => {
      if (stopped || widget) return;
      widget = window.turnstile.render(container.current, { sitekey: siteKey, theme: 'dark', size: 'flexible', callback: onToken, 'expired-callback': () => onToken(''), 'error-callback': onError });
    };
    let script = document.querySelector(`script[src="${TURNSTILE}"]`);
    if (window.turnstile) render();
    else {
      if (!script) {
        script = Object.assign(document.createElement('script'), { src: TURNSTILE, async: true });
        document.head.append(script);
      }
      script.addEventListener('load', render);
      script.addEventListener('error', onError);
    }
    return () => {
      stopped = true;
      script?.removeEventListener('load', render);
      script?.removeEventListener('error', onError);
      if (widget) window.turnstile.remove(widget);
    };
  }, [siteKey]);
  return <div ref={container} className="min-h-[65px]" />;
}

function ContactForm({ endpoint, siteKey }) {
  const { search } = useLocation();
  const [enquiry, setEnquiry] = useState({ ...EMPTY, topic: 'general' });
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ status: 'editing' });
  useEffect(() => setEnquiry(current => ({ ...current, topic: topicFrom(search), message: guideRequest(search, oipa.downloads) || current.message })), [search]);
  const change = ({ target }) => setEnquiry(current => ({ ...current, [target.name]: target.value }));
  const sending = state.status === 'sending';

  const submit = async event => {
    event.preventDefault();
    setState({ status: 'sending' });
    try {
      await sendEnquiry({ endpoint, enquiry: { ...enquiry, topic: TOPICS[enquiry.topic], page: window.location.href, turnstileToken: token } });
      setEnquiry(current => ({ ...EMPTY, topic: current.topic }));
      setState({ status: 'sent' });
    } catch (error) {
      setState({ status: 'failed', reason: error.message });
    }
    // Each spam check token works once, so another message needs a new check.
    setToken('');
    setAttempt(current => current + 1);
  };

  const field = (name, props) => <input id={`contact-${name}`} name={name} value={enquiry[name]} onChange={change} disabled={sending} className={INPUT} {...props} />;
  return <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-solid border-ink-700 bg-ink-900 p-6 md:grid-cols-2 md:p-8">
    <Field id="contact-name" label="Name">{field('name', { type: 'text', autoComplete: 'name', maxLength: 120, required: true })}</Field>
    <Field id="contact-email" label="Work email">{field('email', { type: 'email', autoComplete: 'email', maxLength: 254, required: true })}</Field>
    <Field id="contact-phone" label="Phone" optional>{field('phone', { type: 'tel', autoComplete: 'tel', maxLength: 40 })}</Field>
    <Field id="contact-topic" label="Topic">
      <select id="contact-topic" name="topic" value={enquiry.topic} onChange={change} disabled={sending} className={INPUT}>
        {Object.entries(TOPICS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
    </Field>
    <div className="md:col-span-2"><Field id="contact-message" label="Message">
      <textarea id="contact-message" name="message" rows={6} value={enquiry.message} onChange={change} disabled={sending} maxLength={5000} required className={`${INPUT} resize-y`} />
    </Field></div>
    <div className="flex flex-col gap-4 md:col-span-2">
      <SpamCheck key={attempt} siteKey={siteKey} onToken={setToken} onError={() => setState({ status: 'failed', reason: 'The spam check could not load.' })} />
      <button type="submit" disabled={sending || !token} className="w-full cursor-pointer rounded-[10px] border-0 bg-ink-100 px-6 py-3.5 font-inter text-base font-semibold text-ink-950 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60">
        {sending ? 'Sending…' : 'Send message'}
      </button>
      <div aria-live="polite">
        {state.status === 'sent' && <p className="m-0 rounded-lg border border-solid border-[#1F3D33] bg-[#0C1A15] p-4 text-[#A7F3D0]">Thanks. Your message is on its way, and we'll reply by email.</p>}
        {state.status === 'failed' && <p className="m-0 rounded-lg border border-solid border-[#4A2A26] bg-[#1A0F0E] p-4 text-[#FFB4A3]">
          Your message wasn't sent. {state.reason} You can try again, or <a href={mailto(enquiry)} className="text-white underline">send it from your email app</a>.
        </p>}
      </div>
      <p className="m-0 text-sm text-ink-400">We use these details only to answer you. See the <SiteLink href="/privacy" className="text-ink-300 underline hover:text-white">privacy policy</SiteLink>.</p>
    </div>
  </form>;
}

export default function Contact() {
  const { endpoint, turnstileSiteKey } = useDocusaurusContext().siteConfig.customFields.contact;
  const { search } = useLocation();
  const isBrowser = useIsBrowser();
  const request = isBrowser ? guideRequest(search, oipa.downloads) : '';
  const link = 'text-ink-100 no-underline hover:text-white hover:underline';
  return <section className="mx-auto grid max-w-[1240px] gap-12 px-6 py-16 md:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
    <div className="flex flex-col gap-8">
      <Heading as="h1">{request ? 'Request a guide' : 'Get in touch'}</Heading>
      <p className="m-0 text-lg leading-relaxed text-ink-300">{request ? "Tell us who you are, and we'll send the PDF by email." : 'Ask about a product, a demo or pricing. You can also email us or call.'}</p>
      <dl className={`m-0 gap-x-6 gap-y-3 sm:grid-cols-[max-content_1fr] ${request ? 'hidden lg:grid' : 'grid'}`}>
        <dt className="text-ink-400">Email</dt><dd className="m-0"><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></dd>
        <dt className="text-ink-400">Slack</dt><dd className="m-0"><SiteLink href="https://flanksource.slack.com" className={link}>flanksource.slack.com</SiteLink></dd>
        {PHONES.map(({ country, number }) => <React.Fragment key={country}>
          <dt className="text-ink-400">{country}</dt><dd className="m-0"><a href={`tel:${number.replaceAll(' ', '')}`} className={link}>{number}</a></dd>
        </React.Fragment>)}
      </dl>
      <p className="m-0 text-ink-300">Looking for a job? <SiteLink href="/careers" className="text-ink-100 underline hover:text-white">See our open roles</SiteLink>.</p>
    </div>
    {/* Without its Turnstile key the form can't send, so the page offers email alone. */}
    {turnstileSiteKey
      ? <ContactForm endpoint={endpoint} siteKey={turnstileSiteKey} />
      : <p className="m-0 self-start rounded-2xl border border-solid border-ink-700 bg-ink-900 p-8 text-lg text-ink-300">Email <a href={request ? mailto({ topic: topicFrom(search), message: request }) : `mailto:${EMAIL}`} className="text-ink-100 underline">{EMAIL}</a> and we'll reply there.</p>}
  </section>;
}

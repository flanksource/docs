import React, { useEffect, useState } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { loadTagManager, OPEN_EVENT, readChoice, saveChoice, withdraw } from './cookieChoice.mjs';

const BUTTON = 'flex-1 cursor-pointer rounded-lg border border-solid border-[#8A94A7] bg-transparent px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10';

export function CookieSettings({ className }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    className={`cursor-pointer border-0 bg-transparent p-0 [font:inherit] ${className}`}>Cookie settings</button>;
}

export default function Consent() {
  const { tagManager } = useDocusaurusContext().siteConfig.customFields;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice(window);
    if (choice === 'granted') loadTagManager(window, tagManager);
    if (!choice) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, [tagManager]);

  const choose = choice => {
    saveChoice(window, choice);
    setOpen(false);
    if (choice === 'granted') loadTagManager(window, tagManager);
    else withdraw(window);
  };

  if (!open) return null;
  return <section aria-label="Cookie choice" className="fixed inset-x-4 bottom-4 z-[1000] box-border rounded-xl border border-solid border-[#3A4254] bg-[#0F131C] p-5 text-white shadow-2xl sm:left-auto sm:w-[400px]">
    <p className="m-0 text-sm leading-relaxed">
      We'd like to use analytics, advertising and chat tools from Google, Reddit and Chatlio. They set cookies and see which pages you visit. They stay off unless you accept. <a href="https://flanksource.com/privacy" className="text-white underline">Privacy policy</a>
    </p>
    <div className="mt-4 flex gap-3">
      <button type="button" onClick={() => choose('denied')} className={BUTTON}>Decline</button>
      <button type="button" onClick={() => choose('granted')} className={BUTTON}>Accept</button>
    </div>
  </section>;
}

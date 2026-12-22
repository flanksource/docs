import { expect, it, vi } from 'vitest';
import { loadTagManager, readChoice, saveChoice, withdraw } from './cookieChoice.mjs';

function browser({ stored = {} } = {}) {
  const added = [];
  const cookies = [];
  return {
    added, cookies,
    localStorage: { getItem: key => stored[key] ?? null, setItem: (key, value) => { stored[key] = value; } },
    location: { hostname: 'www.example.com', reload: vi.fn() },
    document: {
      set cookie(value) { cookies.push(value); },
      createElement: () => ({}),
      getElementById: id => added.find(element => element.id === id) ?? null,
      head: { append: element => added.push(element) },
    },
  };
}

it('remembers a choice and ignores anything else in storage', () => {
  const window = browser();
  expect(readChoice(window)).toBeNull();
  saveChoice(window, 'denied');
  expect(readChoice(window)).toBe('denied');
  expect(readChoice(browser({ stored: { 'fs-analytics-consent': 'yes' } }))).toBeNull();
});

it('treats blocked storage as no choice', () => {
  const window = { get localStorage() { throw new Error('blocked'); } };
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  expect(readChoice(window)).toBeNull();
  expect(() => saveChoice(window, 'granted')).not.toThrow();
});

it('loads Tag Manager once', () => {
  const window = browser();
  loadTagManager(window, 'GTM-TEST');
  loadTagManager(window, 'GTM-TEST');
  expect(window.added.map(({ src }) => src)).toEqual(['https://www.googletagmanager.com/gtm.js?id=GTM-TEST']);
  expect(window.dataLayer).toHaveLength(1);
});

it('clears the tracking cookies and reloads when consent is withdrawn', () => {
  const window = browser();
  withdraw(window);
  expect(window.location.reload).not.toHaveBeenCalled();
  loadTagManager(window, 'GTM-TEST');
  withdraw(window);
  expect(window.cookies).toEqual(['_rdt_uuid=; path=/; max-age=0', '_rdt_uuid=; path=/; max-age=0; domain=.example.com']);
  expect(window.location.reload).toHaveBeenCalledOnce();
});

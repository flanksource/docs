const KEY = 'fs-analytics-consent';
const SCRIPT = 'fs-tag-manager';
// Tag Manager loads the Reddit pixel, which sets this cookie.
const TRACKING_COOKIES = ['_rdt_uuid'];

export const OPEN_EVENT = 'fs-consent-open';

// Storage can be blocked by the browser. The visitor is then asked again on the next visit.
export function readChoice(window) {
  try {
    const choice = window.localStorage.getItem(KEY);
    return ['granted', 'denied'].includes(choice) ? choice : null;
  } catch {
    return null;
  }
}

export function saveChoice(window, choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    console.warn('The cookie choice could not be saved, so this site will ask again.');
  }
}

export function loadTagManager(window, containerId) {
  const { document } = window;
  if (document.getElementById(SCRIPT)) return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  document.head.append(Object.assign(document.createElement('script'), { id: SCRIPT, async: true, src: `https://www.googletagmanager.com/gtm.js?id=${containerId}` }));
}

// Scripts that already run can't be unloaded, so withdrawing consent clears their cookies and reloads the page.
export function withdraw(window) {
  const { document, location } = window;
  if (!document.getElementById(SCRIPT)) return;
  const domain = location.hostname.split('.').slice(-2).join('.');
  for (const name of TRACKING_COOKIES) {
    for (const scope of ['', `; domain=.${domain}`]) document.cookie = `${name}=; path=/; max-age=0${scope}`;
  }
  location.reload();
}

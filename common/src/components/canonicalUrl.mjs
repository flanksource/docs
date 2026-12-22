const COPIES = 'https://flanksource.com/docs/guide/canary-checker/';

// canarychecker.io returns 404 for these until it deploys again. Remove them from this list once they're live there.
const ONLY_HERE = ['examples/jmeter', 'examples/restic', 'reference/dynatrace', 'reference/opensearch'];

// flanksource.com shows a copy of Canary Checker's docs. Search engines should treat canarychecker.io as the original.
export function canonicalUrl(url) {
  if (!url.startsWith(COPIES)) return url;
  const page = url.slice(COPIES.length);
  return !page || ONLY_HERE.includes(page) ? url : `https://canarychecker.io/${page}`;
}

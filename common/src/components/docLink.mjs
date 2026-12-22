// Turns a relative link into a full path, based on the page's own route. The host serves /page and /page/, and a browser would resolve ../other differently on each.
export function resolveDocLink(href, route) {
  if (!href || /^([a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return href;
  const { pathname, search, hash } = new URL(href, `https://docs.invalid${route}`);
  return pathname + search + hash;
}

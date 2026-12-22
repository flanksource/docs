// A page of this site, which can open without reloading. PDFs, #sections, mailto:, tel: and other sites can't.
export function isSitePage(href) {
  return /^\/(?!\/)/.test(href) && !/\.pdf(?:[?#]|$)/.test(href);
}

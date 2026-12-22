import { useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';

// Many pages share a short title, such as HTTP. Adding the section they belong to tells them apart in search results and tabs.
export default function useSectionTitle(title, permalink) {
  const sections = (useSidebarBreadcrumbs() ?? []).filter(({ href, label }) => href !== permalink && label !== title);
  if (!sections.length) return permalink.startsWith('/docs/reference/') ? `${title} · Reference` : title;
  // Several guides have a section with one of these names, so it needs its guide too.
  const [guide, section] = sections.slice(-2).map(({ label }) => label);
  return `${title} · ${section && ['Concepts', 'Examples'].includes(section) ? `${guide} ${section}` : sections.at(-1).label}`;
}

import { useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';

// Many pages share a short title, such as HTTP. Adding the section they belong to tells them apart in search results and tabs.
export default function useSectionTitle(title, permalink) {
  const sections = (useSidebarBreadcrumbs() ?? []).filter(({ href, label }) => href !== permalink && label !== title);
  return sections.length ? `${title} · ${sections.at(-1).label}` : title;
}

import React from 'react';
import SiteShell from './SiteShell';

export default function LegalPage({ title, description, canonical, children }) {
  return <SiteShell title={title} description={description} canonical={canonical}>
    <div className="mx-auto max-w-[808px] px-6 py-16 md:py-24"><article className="prose dark:prose-invert prose-headings:text-ink-100 prose-p:text-ink-300 prose-a:text-link prose-li:text-ink-300 prose-strong:text-ink-100">
      {children}
    </article></div>
  </SiteShell>;
}

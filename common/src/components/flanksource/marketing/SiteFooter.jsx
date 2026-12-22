import SiteLink from '../SiteLink';
import React from 'react';
import { CookieSettings } from '../../Consent';
import { isExternal, product } from './ui';

const COLUMNS = [
  { title: 'Software Factory', links: [{ label: 'How it works', href: '/#workflow' }, { label: 'Mission Control for OIPA', href: '/oipa' }, { label: 'OIPA for developers', href: '/oipa/for-developers' }, { label: 'OIPA for executives', href: '/oipa/for-executives' }, { label: 'SAP · planned', href: '/contact?topic=sap' }] },
  { title: 'Agentic delivery', products: ['gavel', 'gavel-proxy', 'gavel-cache', 'captain'] },
  { title: 'Mission Control IDP', links: [{ label: 'Overview', href: '/mission-control' }, { label: 'Canary Checker', href: '/canary-checker' }, { label: 'Docs', href: '/docs' }, { label: 'Pricing', href: '/pricing' }] },
  { title: 'Built with', products: ['clicky', 'uir', 'facet', 'sqlglot-go', 'telltale'] },
  { title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Careers', href: '/careers' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }] },
];

function columnLinks(column) {
  if (column.links) return column.links;
  return column.products.map(id => ({ label: product(id).name, href: product(id).href }));
}

export default function SiteFooter() {
  return <footer className="bg-ink-950">
    <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-10 px-6 pb-12 pt-16 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,minmax(0,1fr))]">
      <div className="col-span-2 md:col-span-3 lg:col-span-1">
        <img src="/img/products/flanksource-horizontal-reversed.svg" alt="Flanksource" className="block h-6 w-auto" />
      </div>
      {COLUMNS.map(column => <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2.5 text-sm">
        <p className="m-0 font-semibold text-ink-100">{column.title}</p>
        {columnLinks(column).map(link => <SiteLink key={link.label} href={link.href} className="text-ink-300 no-underline hover:text-white"
          {...(isExternal(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{link.label}</SiteLink>)}
      </nav>)}
    </div>
    <div className="mx-auto flex max-w-[1240px] flex-wrap gap-6 border-0 border-t border-solid border-ink-line px-6 pb-10 pt-5 text-[13px] text-[#8A94A7]">
      <span>© {new Date().getFullYear()} Flanksource Inc.</span>
      <SiteLink href="/privacy" className="text-[#8A94A7] no-underline hover:text-white">Privacy</SiteLink>
      <SiteLink href="/terms" className="text-[#8A94A7] no-underline hover:text-white">Terms</SiteLink>
      <CookieSettings className="text-[#8A94A7] hover:text-white" />
      <SiteLink href="https://www.linkedin.com/company/flanksource/" target="_blank" rel="noopener noreferrer" className="text-[#8A94A7] no-underline hover:text-white">LinkedIn</SiteLink>
      <p className="m-0 basis-full">Oracle is a registered trademark of Oracle and/or its affiliates. Mission Control for OIPA is a Flanksource product, not an Oracle product.</p>
    </div>
  </footer>;
}

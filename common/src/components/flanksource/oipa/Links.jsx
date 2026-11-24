import React from 'react';
import { useLocation } from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { contactHref } from './campaign.mjs';
import content from './content.json';
import CTA from '../CTA';

export function trackOipa(event, page, asset) {
  if (typeof window === 'undefined') return;
  if (window.dataLayer === undefined) window.dataLayer = [];
  if (!Array.isArray(window.dataLayer)) throw new Error('Expected GTM dataLayer to be an array');
  const query = new URLSearchParams(window.location.search);
  const attribution = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    if (query.has(key)) attribution[key] = query.get(key);
  }
  window.dataLayer.push({ event, campaign_id: content.id, oipa_page: page, asset_id: asset, ...attribution });
}

export function useOipaContact(page) {
  const { search } = useLocation();
  const isBrowser = useIsBrowser();
  return contactHref({ page, search: isBrowser ? search : '' });
}

export function OipaCTA({ page }) {
  const href = useOipaContact(page);
  return <CTA title="Bring one OIPA problem." subtitle="Leave with a clear next step."
    description="A wrong premium, a failed Activity, or a late Cycle. Walk through the tools, evidence, and checks for your case."
    primaryButton={{ text: content.cta.label, href, onClick: () => trackOipa('oipa_demo_click', page, 'demo') }}
    secondaryButton={null} />;
}

export function Resources({ page, compact = false }) {
  const documents = compact ? content.downloads.filter(document => document.type === 'Brochure') : content.downloads;
  return <section id="resources" className="max-w-7xl mx-auto px-6 py-16">
    <p className="text-sm font-bold tracking-widest text-blue-700 uppercase">Take the details with you</p>
    <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-6">Read the OIPA guides.</h2>
    <ul className="grid gap-4 md:grid-cols-2 list-none p-0">
      {documents.map(document => <li key={document.id} className="border-b border-slate-200 py-4">
        <a href={`/resources/oipa/${document.id}.pdf`} download onClick={() => trackOipa('oipa_asset_download', page, document.id)}
          className="text-blue-700 font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          {document.title}
        </a>
        <p className="text-sm text-slate-600 mt-2 mb-0">PDF · {document.pages} pages · {document.type === 'Document ad' ? 'Guide' : document.type} · No form needed</p>
      </li>)}
    </ul>
  </section>;
}

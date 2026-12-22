import React from 'react';
import { useLocation } from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { contactHref } from './campaign.mjs';
import content from './content.json';
import { Icon } from '../marketing/icons';
import SiteLink from '../SiteLink';
import { ButtonLink, Eyebrow, Heading, Section } from '../marketing/ui';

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

export function useOipaContact(page, guide) {
  const { search } = useLocation();
  const isBrowser = useIsBrowser();
  return contactHref({ page, guide, search: isBrowser ? search : '' });
}

function GuideRequest({ document, page }) {
  return <SiteLink href={useOipaContact(page, document.id)} onClick={() => trackOipa('oipa_asset_request', page, document.id)}
    className="fs-focus flex items-center gap-4 rounded-xl border border-solid border-ink-700 bg-ink-900 p-5 no-underline transition-colors hover:border-ide-line">
    <Icon name="pdf" size={24} />
    <span className="flex flex-col gap-1"><span className="font-semibold text-ink-100">{document.title}</span>
      <span className="text-sm text-ink-400">{document.type === 'Document ad' ? 'Guide' : document.type} · {document.pages} pages · Request the PDF</span></span>
  </SiteLink>;
}

export function OipaCTA({ page }) {
  const href = useOipaContact(page);
  return <Section grid className="!border-b-0" innerClassName="flex flex-col items-center gap-6 text-center">
    <Heading className="max-w-[860px] md:!text-[52px]">Bring one OIPA problem.<br /><span className="text-ink-400">Leave with a clear next step.</span></Heading>
    <p className="m-0 max-w-2xl text-lg leading-relaxed text-ink-400">A wrong premium, a failed Activity, or a late Cycle. Walk through the tools, evidence, and checks for your case.</p>
    <ButtonLink href={href} onClick={() => trackOipa('oipa_demo_click', page, 'demo')}>{content.cta.label}</ButtonLink>
  </Section>;
}

export function Resources({ page, ids = content.downloads.map(document => document.id), title = 'Request the OIPA guides.' }) {
  const documents = ids.map(id => content.downloads.find(document => document.id === id));
  if (documents.includes(undefined)) throw new Error(`Unknown OIPA download in ${ids.join(', ')}`);
  return <Section id="guides" innerClassName="flex flex-col gap-8">
    <div className="flex flex-col gap-3.5"><Eyebrow>Take the details with you</Eyebrow><Heading className="md:!text-[40px]">{title}</Heading></div>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {documents.map(document => <GuideRequest key={document.id} document={document} page={page} />)}
    </div>
  </Section>;
}

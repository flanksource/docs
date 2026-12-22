import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useSectionTitle from '@site/src/components/useSectionTitle';
import { canonicalUrl } from '@site/src/components/canonicalUrl.mjs';

export default function DocItemMetadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const url = useDocusaurusContext().siteConfig.url + metadata.permalink;
  const main = canonicalUrl(url);
  return (
    <>
    {main !== url && <Head><link rel="canonical" href={main} /><meta property="og:url" content={main} /></Head>}
    <PageMetadata
      title={useSectionTitle(metadata.title, metadata.permalink)}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
    </>
  );
}

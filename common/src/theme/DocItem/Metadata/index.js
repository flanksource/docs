import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useSectionTitle from '@site/src/components/useSectionTitle';

export default function DocItemMetadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const {url, customFields: {mainAddresses = {}}} = useDocusaurusContext().siteConfig;
  const main = mainAddresses[metadata.permalink];
  return (
    <>
    {main && <Head><link rel="canonical" href={url + main} /><meta property="og:url" content={url + main} /></Head>}
    <PageMetadata
      title={useSectionTitle(metadata.title, metadata.permalink)}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
    </>
  );
}

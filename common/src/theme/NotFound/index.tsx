import React from 'react';
import {translate} from '@docusaurus/Translate';
import {PageMetadata} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import NotFoundContent from '@theme/NotFound/Content';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import {ButtonLink, Eyebrow, Heading, Section} from '@site/src/components/flanksource/marketing/ui';

const title = translate({id: 'theme.NotFound.title', message: 'Page Not Found'});

export default function NotFound() {
  const {oss} = useDocusaurusContext().siteConfig.customFields;
  if (oss) {
    return <>
      <PageMetadata title={title} />
      <Layout><NotFoundContent /></Layout>
    </>;
  }
  return <SiteShell title={title} description="This page doesn't exist." canonical="https://flanksource.com/404.html">
    <Section grid>
      <Eyebrow>404</Eyebrow>
      <Heading as="h1" className="mt-4">We can't find this page</Heading>
      <p className="mb-8 mt-5 text-lg text-ink-400">It may have moved. Try the documentation, or tell us what you're looking for.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/docs">Read the docs</ButtonLink>
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
      </div>
    </Section>
  </SiteShell>;
}

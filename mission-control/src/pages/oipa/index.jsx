import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Landing from '@site/../common/src/components/flanksource/oipa/Landing';
import content from '@site/../common/src/components/flanksource/oipa/content.json';

export default function OipaLandingPage() {
  return <Layout noHeader title={content.landing.title} description={content.landing.description}>
    <Head><link rel="canonical" href="https://flanksource.com/oipa" /></Head>
    <Landing />
  </Layout>;
}

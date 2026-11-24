import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Solution from '@site/../common/src/components/flanksource/oipa/Solution';
import content from '@site/../common/src/components/flanksource/oipa/content.json';

export default function OipaSolutionPage() {
  return <Layout noHeader title={content.solution.title} description={content.solution.description}>
    <Head><link rel="canonical" href="https://flanksource.com/solutions/oipa" /></Head>
    <Solution />
  </Layout>;
}

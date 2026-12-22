import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import { HtmlClassNameProvider } from '@docusaurus/theme-common';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

export default function SiteShell({ title, description, canonical, current, structuredData, children }) {
  if (!canonical) throw new Error(`SiteShell needs a canonical URL for "${title}"`);
  return <HtmlClassNameProvider className="fs-dark-page"><Layout noHeader noFooter title={title} description={description}>
    <Head>
      <link rel="canonical" href={canonical} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap" />
      <meta name="theme-color" content="#07090E" />
      {structuredData && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}
    </Head>
    <div className="fs-dark flex min-h-screen flex-col bg-ink-950 font-inter text-ink-100 antialiased">
      <SiteNav current={current} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  </Layout></HtmlClassNameProvider>;
}

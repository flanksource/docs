import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import { HtmlClassNameProvider, useColorMode } from '@docusaurus/theme-common';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

// Colours the browser's own bars. It sits inside Layout, which provides the colour mode.
function ThemeColor() {
  const { colorMode } = useColorMode();
  return <Head><meta name="theme-color" content={colorMode === 'dark' ? '#07090E' : '#FFFFFF'} /></Head>;
}

export default function SiteShell({ title, description, canonical, current, structuredData, children }) {
  if (!canonical) throw new Error(`SiteShell needs a canonical URL for "${title}"`);
  return <HtmlClassNameProvider className="fs-page-root"><Layout noHeader noFooter title={title} description={description}>
    <Head>
      <link rel="canonical" href={canonical} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap" />
      {structuredData && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}
    </Head>
    <ThemeColor />
    <div className="fs-page flex min-h-screen flex-col bg-ink-950 font-inter text-ink-100 antialiased">
      <SiteNav current={current} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  </Layout></HtmlClassNameProvider>;
}

import React from 'react';
import About from '@site/src/components/flanksource/About';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';

export default function AboutPage() {
  return <SiteShell title="About" description="Flanksource is a remote-first team that builds Mission Control and tools for platform engineers. Read how we started, how we work and who we are." canonical="https://flanksource.com/about">
    <About />
  </SiteShell>;
}

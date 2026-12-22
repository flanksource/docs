import React from 'react';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import Contact from '@site/src/components/flanksource/Contact';

export default function ContactPage() {
  return <SiteShell title="Contact" description="Contact Flanksource about Mission Control, OIPA, agentic delivery tools, demos and pricing." canonical="https://flanksource.com/contact">
    <Contact />
  </SiteShell>;
}

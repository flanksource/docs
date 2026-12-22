import React from 'react';
import Pricing from '@site/src/components/flanksource/Pricing';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';

export default function PricingPage() {
  return <SiteShell title="Pricing" description="Compare the Starter, Standard and Enterprise plans for Flanksource Mission Control: users, checks, resources, hosting and support." canonical="https://flanksource.com/pricing">
    <Pricing />
  </SiteShell>;
}

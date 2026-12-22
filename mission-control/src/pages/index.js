import React from 'react';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';
import { companyData } from '@site/../common/src/components/flanksource/structuredData.mjs';
import SiteHome from '@site/../common/src/components/flanksource/marketing/Home';

export default function HomePage() {
  return <SiteShell title="Flanksource Software Factory" structuredData={companyData()}
    description="Flanksource Software Factory helps teams and AI agents build, test, release and operate enterprise software. Explore the fully integrated OIPA implementation."
    canonical="https://flanksource.com/">
    <SiteHome />
  </SiteShell>;
}

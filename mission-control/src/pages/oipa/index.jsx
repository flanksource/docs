import React from 'react';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';
import { softwareData } from '@site/../common/src/components/flanksource/structuredData.mjs';
import Landing from '@site/../common/src/components/flanksource/oipa/Landing';
import catalog from '@site/../common/src/components/flanksource/marketing/content.json';

const oipa = catalog.products['mc-oipa'];

export default function OipaLandingPage() {
  return <SiteShell structuredData={softwareData({ name: 'Mission Control for OIPA', url: 'https://flanksource.com/oipa', description: oipa.summary })} title={oipa.title} description={oipa.summary} canonical="https://flanksource.com/oipa" current="/oipa">
    <Landing />
  </SiteShell>;
}

import React from 'react';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';
import Executives from '@site/../common/src/components/flanksource/oipa/Executives.jsx';

export default function OipaExecutivesPage() {
  return <SiteShell title="Mission Control for OIPA, for executives" current="/oipa" canonical="https://flanksource.com/oipa/for-executives"
    description="Know what is ready to release in OIPA: what changed, which plans it affects, which policy tests passed and who approves it.">
    <Executives />
  </SiteShell>;
}

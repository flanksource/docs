import React from 'react';
import MissionControlPage from '@site/../common/src/components/flanksource/MissionControlPage';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';

export default function MissionControl() {
  return <SiteShell title="Mission Control IDP for Day 2 Operations"
    description="Use the Flanksource internal developer portal to connect Kubernetes and cloud resources, investigate failures and run recovery playbooks."
    canonical="https://flanksource.com/mission-control" current="/mission-control">
    <MissionControlPage />
  </SiteShell>;
}

import React from 'react';
import MissionControlPage from '@site/../common/src/components/flanksource/MissionControlPage';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';
import { softwareData } from '@site/../common/src/components/flanksource/structuredData.mjs';

export default function MissionControl() {
  return <SiteShell structuredData={softwareData({ name: 'Mission Control', url: 'https://flanksource.com/mission-control', description: "Use the Flanksource internal developer portal to connect Kubernetes and cloud resources, investigate failures and run recovery playbooks." })} title="Mission Control IDP for Day 2 Operations"
    description="Use the Flanksource internal developer portal to connect Kubernetes and cloud resources, investigate failures and run recovery playbooks."
    canonical="https://flanksource.com/mission-control" current="/mission-control">
    <MissionControlPage />
  </SiteShell>;
}

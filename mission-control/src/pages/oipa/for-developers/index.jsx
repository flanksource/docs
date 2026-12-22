import React from 'react';
import SiteShell from '@site/../common/src/components/flanksource/marketing/SiteShell';
import Developers from '@site/../common/src/components/flanksource/oipa/Developers';

export default function OipaDevelopersPage() {
  return <SiteShell title="Mission Control for OIPA, for developers" current="/oipa" canonical="https://flanksource.com/oipa/for-developers"
    description="Reproduce a rejected OIPA premium, trace the value to the line that set it, change one line and prove the fix with five checks.">
    <Developers />
  </SiteShell>;
}

import React from 'react';
import CanaryChecker from '@site/src/components/flanksource/CanaryChecker';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import { softwareData } from '@site/../common/src/components/flanksource/structuredData.mjs';

export default function CanaryCheckerPage() {
  return <SiteShell structuredData={softwareData({ name: 'Canary Checker', url: 'https://flanksource.com/canary-checker', description: "Canary Checker is an open source, Kubernetes-native health check platform with more than 25 check types, Prometheus metrics and Grafana dashboards." })} title="Canary Checker" description="Canary Checker is an open source, Kubernetes-native health check platform with more than 25 check types, Prometheus metrics and Grafana dashboards." canonical="https://flanksource.com/canary-checker">
    <CanaryChecker />
  </SiteShell>;
}

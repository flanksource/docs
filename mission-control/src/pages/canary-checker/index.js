import React from 'react';
import CanaryChecker from '@site/src/components/flanksource/CanaryChecker';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';

export default function CanaryCheckerPage() {
  return <SiteShell title="Canary Checker" description="Canary Checker is an open source, Kubernetes-native health check platform with more than 25 check types, Prometheus metrics and Grafana dashboards." canonical="https://flanksource.com/canary-checker">
    <CanaryChecker />
  </SiteShell>;
}

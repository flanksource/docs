import React from 'react';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import { ButtonLink, Heading, Section } from '@site/src/components/flanksource/marketing/ui';

const FORM = 'https://airtable.com/app5T1ql2R5m2BbmR/pagxjlHMmn7ogkBr4/form';

export default function SREApplicationPage() {
  React.useEffect(() => { window.location.href = FORM; }, []);

  return <SiteShell title="Apply: Kubernetes Site Reliability Engineer" description="Apply for the Kubernetes Site Reliability Engineer position at Flanksource." canonical="https://flanksource.com/careers/kubernetes-site-reliability-engineer/apply">
    <Section>
      <Heading as="h1">Opening the application form</Heading>
      <p className="mb-8 mt-4 text-lg text-ink-400">If the form doesn't open, use this link.</p>
      <ButtonLink href={FORM}>Open the application form</ButtonLink>
    </Section>
  </SiteShell>;
}

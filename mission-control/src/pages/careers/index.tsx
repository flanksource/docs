import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import SiteLink from '@site/src/components/flanksource/SiteLink';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import { Eyebrow, Heading, Section } from '@site/src/components/flanksource/marketing/ui';

export default function CareersPage() {
  return <SiteShell title="Careers" description="Open positions at Flanksource, a remote-first team that builds Mission Control and tools for agentic delivery." canonical="https://flanksource.com/careers">
    <Section grid>
      <Eyebrow>Careers</Eyebrow>
      <Heading as="h1" className="mt-4 md:!text-[60px]">Join our team</Heading>
      <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-ink-400">We're a remote-first team that builds Mission Control and the tools behind it.</p>
    </Section>
    <Section>
      <h2 className="m-0 text-2xl font-semibold">Current openings</h2>
      <SiteLink href="/careers/kubernetes-site-reliability-engineer" className="mt-6 flex items-center justify-between gap-6 rounded-xl border border-solid border-ink-700 bg-ink-900 p-6 no-underline transition-colors hover:border-ide md:p-8">
        <span>
          <b className="block text-xl font-semibold text-ink-100">Kubernetes Site Reliability Engineer</b>
          <span className="mt-1 block text-ink-400">Remote</span>
        </span>
        <FaArrowRight aria-hidden="true" className="shrink-0 text-ide" />
      </SiteLink>
    </Section>
  </SiteShell>;
}

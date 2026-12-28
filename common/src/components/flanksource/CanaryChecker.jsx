import React from 'react';
import { Integrations } from '../Integrations';
import { IconTile } from './marketing/icons';
import { ButtonLink, Command, Eyebrow, Heading, Section } from './marketing/ui';
import SiteLink from './SiteLink';

const DOCS = '/docs/guide/canary-checker';

const KINDS = [
  { icon: 'play', title: 'Active checks', text: 'Send synthetic traffic, run queries against your data sources, or run full integration test suites.' },
  { icon: 'eye', title: 'Passive checks', text: 'Bring together alerts from your monitoring stack, and create alerts from sources such as SQL, NoSQL and CI/CD pipelines.' },
  { icon: 'kubernetes', title: 'Kubernetes native', text: 'Checks are custom resources with standard status conditions, so Flux, Argo CD and Helm can wait for them.' },
];

const FEATURES = [
  { title: 'Health checks as code', text: 'Define checks as Kubernetes resources, keep them in Git and deploy them with the rest of your application.', image: 'canary.png', size: [1100, 590], alt: 'A Canary resource with two HTTP checks', href: DOCS },
  { title: 'Export metrics from any check', text: 'Turn check results into Prometheus metrics, instead of running a separate exporter for each source.', image: 'metrics-exporter.png', size: [850, 460], alt: 'A check that exports a custom metric', href: `${DOCS}/concepts/metrics` },
  { title: 'Grafana dashboards', text: 'Start with the standard dashboards, or build your own from the exported metrics.', image: 'grafana-dashboard.png', size: [2160, 1238], alt: 'A Grafana dashboard with check uptime and latency', href: `${DOCS}/concepts/metrics#grafana` },
  { title: 'Evaluate and format results', text: 'Decide what healthy means, and how results are shown, with CEL, JavaScript or Go templates.', image: 'display-format.png', size: [1100, 556], alt: 'A check with a display template', href: `${DOCS}/concepts/expressions/display-formatting` },
  { title: 'Run your own scripts', text: "When the built-in checks aren't enough, run a script with Bash or PowerShell.", image: 'exec-check.png', size: [1100, 456], alt: 'A check that runs a shell script', href: `${DOCS}/reference/exec` },
  { title: 'Use Kubernetes secrets', text: 'Checks read credentials from Kubernetes secrets and config maps, so they stay out of your configuration.', image: 'auth-check.png', size: [1100, 688], alt: 'A check that reads its password from a secret', href: `${DOCS}/concepts/secret-management` },
];

function Feature({ title, text, image, size, alt, href }) {
  return <li className="flex flex-col overflow-hidden rounded-2xl border border-solid border-ink-700 bg-ink-900">
    {[[image, 'hidden dark:block'], [image.replace('.png', '-light.png'), 'block dark:hidden']].map(([file, shown]) =>
      <img key={file} src={`/img/${file}`} alt={alt} width={size[0]} height={size[1]} loading="lazy" className={`h-[240px] w-full object-contain ${shown}`} />)}
    <div className="p-6">
      <h3 className="m-0 text-lg font-semibold"><SiteLink href={href} className="no-underline hover:text-ink-50 hover:underline">{title}</SiteLink></h3>
      <p className="mt-2 leading-relaxed text-ink-400">{text}</p>
    </div>
  </li>;
}

export default function CanaryChecker() {
  return <>
    <Section grid innerClassName="grid items-center gap-12 lg:grid-cols-2">
      <div className="min-w-0">
        <Eyebrow tone="idp">Canary Checker · open source, Apache 2.0</Eyebrow>
        <Heading as="h1" className="mt-4 md:!text-[56px]">A Kubernetes-native health check platform</Heading>
        <p className="mt-6 text-lg leading-relaxed text-ink-400">Run synthetic checks against your services and infrastructure, and bring the alerts you already have into one place.</p>
        <div className="mt-8 space-y-2">
          <Command>helm repo add flanksource https://flanksource.github.io/charts</Command>
          <Command>helm install canary-checker flanksource/canary-checker -n canary-checker --create-namespace</Command>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={DOCS}>Get started</ButtonLink>
          <ButtonLink href="https://github.com/flanksource/canary-checker" variant="secondary">View on GitHub</ButtonLink>
        </div>
      </div>
      <img src="/img/canary-ui.png" alt="The Canary Checker dashboard, with the health, uptime and latency of each check" width="1280" height="982" className="block h-auto w-full rounded-2xl border border-solid border-ink-700" />
    </Section>
    <Section>
      <Heading>One view of health across your stack</Heading>
      <ul className="m-0 mt-12 grid list-none gap-4 p-0 md:grid-cols-3">
        {KINDS.map(({ icon, title, text }) => <li key={title} className="rounded-xl border border-solid border-ink-700 bg-ink-900 p-6">
          <IconTile name={icon} size={40} />
          <h3 className="m-0 mt-5 text-lg font-semibold">{title}</h3>
          <p className="mt-2 leading-relaxed text-ink-400">{text}</p>
        </li>)}
      </ul>
    </Section>
    <Section innerClassName="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <Heading>More than 25 check types included</Heading>
        <p className="mt-5 text-lg leading-relaxed text-ink-400">Canary Checker is a single binary. Most checks are built in and need nothing else installed.</p>
      </div>
      <div className="rounded-2xl border border-solid border-ink-700 bg-ink-900 p-8 dark:border-transparent dark:bg-ink-100"><Integrations /></div>
    </Section>
    <Section>
      <Heading>Write a check, then use its result anywhere</Heading>
      <ul className="m-0 mt-12 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">{FEATURES.map(feature => <Feature key={feature.title} {...feature} />)}</ul>
    </Section>
    <Section>
      <Heading>Part of Mission Control</Heading>
      <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-ink-400">Mission Control includes Canary Checker, and adds a resource catalog with change tracking, playbooks that run when a check fails, and notifications. Support for Canary Checker is available as part of Mission Control.</p>
      <div className="mt-8"><ButtonLink href="/mission-control">Explore Mission Control</ButtonLink></div>
    </Section>
  </>;
}

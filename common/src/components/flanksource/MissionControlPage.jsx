import SiteLink from './SiteLink';
import React, { useState } from 'react';
import { Argo, Aws, Azure, Cloudwatch, Datadog, Flux, Github, Helm, K8S, Prometheus, Servicenow, Terraform } from '@flanksource/icons/mi';
import ArchitectureDiagram from '../ArchitectureDiagram';
import CatalogDiagram from '../CatalogDiagram';
import HowItWorksDiagram from '../HowItWorksDiagram';
import TerminalOutput from '../TerminalOutput';
import content from './marketing/content.json';
import { ButtonLink, Eyebrow, Heading, Logo, Section, product } from './marketing/ui';

const integrations = [
  ['Kubernetes', K8S], ['AWS', Aws], ['Azure', Azure], ['Prometheus', Prometheus],
  ['Datadog', Datadog], ['ServiceNow', Servicenow], ['CloudWatch', Cloudwatch], ['Flux', Flux],
  ['Argo CD', Argo], ['GitHub', Github], ['Terraform', Terraform], ['Helm', Helm],
];

const capabilities = [
  {
    name: 'Resource catalog', href: '/docs/guide/config-db',
    title: 'What depends on this service?',
    text: 'Discover Kubernetes workloads, cloud databases and Helm releases. Follow their relationships to see which services a change could affect.',
  },
  {
    name: 'Health checks', href: '/docs/guide/canary-checker',
    title: 'When did it start failing?',
    text: 'Compare synthetic checks and monitoring alerts with deployments, configuration changes and audit logs on the same timeline.',
  },
  {
    name: 'Playbooks', href: '/docs/guide/playbooks',
    title: 'How do we recover?',
    text: 'Let developers restart pods, scale workloads or roll back a release within their permissions. Record the change in Git and check that service recovers.',
  },
];

function Incident() {
  return <figure className="m-0 min-w-0 overflow-hidden rounded-2xl border border-solid border-ink-700 bg-ink-925">
    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-0 border-b border-solid border-ink-700 px-5 py-4 font-fira text-xs text-ink-400">
      <span>production / payments</span><span>Example incident</span>
    </figcaption>
    <div className="flex flex-col gap-5 p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5 text-xl font-semibold"><K8S className="h-7 w-7" />payments-api</span>
        <span className="rounded-full border border-solid border-idp px-3 py-1 font-fira text-xs text-idp">Healthy</span>
      </div>
      <ol className="m-0 list-none p-0">
        {[
          ['09:40', 'Deployment', 'Flux applied revision a1b2c3.'],
          ['09:42', 'Health check failed', 'Two of three pods entered CrashLoopBackOff.'],
          ['09:47', 'Rollback approved', 'The recovery playbook restored the previous revision.'],
          ['09:49', 'Service recovered', 'All three pods passed the readiness check.'],
        ].map(([time, event, detail]) => <li key={time} className="m-0 flex gap-4 border-0 border-t border-solid border-ink-700 py-3 last:pb-0">
          <span className="pt-0.5 font-fira text-xs text-ink-400">{time}</span>
          <div className="min-w-0 text-sm leading-relaxed">
            <b className="font-semibold text-ink-100">{event}</b>
            <p className="m-0 break-words text-ink-400">{detail}</p>
          </div>
        </li>)}
      </ol>
    </div>
  </figure>;
}

function Hero() {
  const mc = product('mission-control');
  return <Section grid innerClassName="grid items-center gap-12 lg:grid-cols-2">
    <div className="flex flex-col items-start gap-6">
      <Eyebrow tone="idp" className="flex items-center gap-2"><Logo src={mc.logo} size={22} />{mc.name} IDP</Eyebrow>
      <h1 className="m-0 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink-100 md:text-[60px]">
        The Internal Developer Portal for <span className="text-idp">Day 2 operations.</span>
      </h1>
      <p className="m-0 text-lg leading-relaxed text-ink-400">
        Mission Control connects the software you ship to the infrastructure it runs on. See what changed before an alert, trace the impact across services and run a recovery playbook.
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/docs">Get started</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Book a demo</ButtonLink>
      </div>
    </div>
    <Incident />
  </Section>;
}

function Operations() {
  return <Section innerClassName="flex flex-col gap-10">
    <div className="flex flex-col gap-3">
      <Eyebrow tone="idp">Flanksource Software Factory / Operations</Eyebrow>
      <Heading>From a failed check to a verified recovery.</Heading>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {capabilities.map(item => <SiteLink key={item.name} href={item.href}
        className="flex flex-col gap-3 rounded-2xl border border-t-2 border-solid border-ink-700 border-t-idp bg-ink-900 p-6 no-underline hover:border-idp">
        <Eyebrow tone="idp">{item.name} →</Eyebrow>
        <h3 className="m-0 text-xl font-semibold text-ink-100">{item.title}</h3>
        <p className="m-0 text-[15px] leading-relaxed text-ink-400">{item.text}</p>
      </SiteLink>)}
    </div>
    <div className="flex flex-wrap items-center gap-x-14 gap-y-6">
      <div className="flex flex-auto flex-col gap-2">
        <Eyebrow tone="neutral">Used by teams at</Eyebrow>
        <div className="flex flex-wrap gap-x-6 text-xl font-semibold text-ink-300">
          {['Ada', 'BCB', 'Discovery', 'Elerian'].map(name => <span key={name}>{name}</span>)}
        </div>
      </div>
      {content.idpStats.map(stat => <div key={stat.value}>
        <b className="text-3xl font-semibold text-idp">{stat.value}</b>
        <p className="m-0 text-sm text-ink-400">{stat.label}</p>
      </div>)}
    </div>
  </Section>;
}

function Demo() {
  return <Section grid innerClassName="grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
    <div className="flex flex-col gap-4">
      <Eyebrow tone="idp">Product demo</Eyebrow>
      <Heading>See Mission Control in action.</Heading>
      <p className="m-0 text-lg leading-relaxed text-ink-400">Explore the catalog and see how health checks, configuration history and alerts fit together.</p>
    </div>
    <iframe src="https://www.youtube-nocookie.com/embed/TK5sqwfUyps" title="Flanksource Mission Control Demo"
      loading="lazy" className="aspect-video w-full rounded-2xl border border-solid border-ink-700 bg-ink-900"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen />
  </Section>;
}

function Integrations() {
  return <Section innerClassName="flex flex-col gap-9">
    <div className="flex flex-col gap-3">
      <Eyebrow tone="idp">Integrations</Eyebrow>
      <Heading>Connect the tools your team uses.</Heading>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {integrations.map(([name, Icon]) => <div key={name} className="flex flex-col items-center gap-3 rounded-xl border border-solid border-ink-700 bg-ink-900 p-4 text-sm text-ink-300">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-100"><Icon className="h-8 w-8" /></span>{name}
      </div>)}
    </div>
    <SiteLink className="self-start text-idp no-underline hover:text-white" href="/docs/integrations">View all integrations →</SiteLink>
  </Section>;
}

function AgentContext() {
  return <Section grid innerClassName="grid items-center gap-10 lg:grid-cols-2">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow tone="idp">Model Context Protocol</Eyebrow>
      <Heading>Give agents the context behind an alert.</Heading>
      <p className="m-0 text-lg leading-relaxed text-ink-400">Connect your AI assistant to the Mission Control MCP server. People sign in with OAuth, and an agent can use only the resources and actions their role allows.</p>
      <ButtonLink href="/docs/guide/mcp" variant="secondary">Set up MCP</ButtonLink>
    </div>
    <div className="flex flex-col gap-4 rounded-2xl border border-solid border-ink-700 bg-ink-925 p-6">
      <Eyebrow tone="neutral">Example investigation</Eyebrow>
      <p className="m-0 text-lg font-semibold">Why did the payments service fail?</p>
      <div className="rounded-lg bg-ink-850 p-4 font-fira text-sm leading-relaxed text-ink-300">
        <span className="text-idp">search_catalog</span> · payments-api<br />
        2 pods reported CrashLoopBackOff at 09:42.
      </div>
      <p className="m-0 text-base leading-relaxed text-ink-300">The failures started two minutes after Flux applied revision a1b2c3. Compare that revision with the previous deployment and check the pod logs.</p>
    </div>
  </Section>;
}

const diagrams = {
  Architecture: ArchitectureDiagram,
  Catalog: CatalogDiagram,
  GitOps: HowItWorksDiagram,
};

function Architecture() {
  const [view, setView] = useState('Architecture');
  const Diagram = diagrams[view];
  return <Section innerClassName="grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
    <div className="flex flex-col gap-5">
      <Eyebrow tone="idp">How it works</Eyebrow>
      <Heading>Run Mission Control on Kubernetes.</Heading>
      <p className="m-0 text-lg leading-relaxed text-ink-400">Scrapers discover resources and track changes. Health checks show the impact on users. Playbooks can trigger a GitOps workflow when a check fails.</p>
      <div role="group" aria-label="Choose a diagram" className="flex flex-wrap gap-2">
        {Object.keys(diagrams).map(name => <button type="button" key={name} aria-pressed={view === name}
          onClick={() => setView(name)}
          className={`cursor-pointer rounded-lg border border-solid px-3 py-2 font-inter text-sm ${view === name ? 'border-idp bg-ink-850 text-idp' : 'border-ink-600 bg-ink-900 text-ink-300 hover:text-white'}`}>
          {name}
        </button>)}
      </div>
    </div>
    <div key={view} className="min-w-0 overflow-x-auto rounded-2xl border border-solid border-ink-700 bg-ink-925" role="region" aria-label={view + ' diagram'} tabIndex={0}>
      <p className="sticky left-0 m-0 px-5 pt-4 text-xs text-ink-400 sm:hidden">Scroll horizontally to explore the diagram.</p>
      <Diagram className="mx-auto w-max min-w-full px-6" />
    </div>
  </Section>;
}

function Install() {
  return <Section grid innerClassName="flex flex-col items-center gap-6 text-center">
    <Eyebrow tone="idp">Get started</Eyebrow>
    <Heading>Install Mission Control with Helm.</Heading>
    <p className="m-0 max-w-3xl text-lg text-ink-400">The Helm chart is free to use outside production. For production, choose a <SiteLink href="/pricing" className="text-idp underline">paid plan</SiteLink>: our cloud with an agent in your cluster, or fully self-hosted.</p>
    <div className="w-full max-w-[720px] overflow-x-auto rounded-xl border border-solid border-ink-700 text-left [&_.mb-6]:mb-0 [&_.tailwind-reset]:!whitespace-pre-wrap [&_.tailwind-reset]:break-words">
      <TerminalOutput command={[
        'helm repo add flanksource https://flanksource.github.io/charts && \\',
        'helm repo update && \\',
        'helm install mission-control flanksource/mission-control \\',
        '  --namespace mission-control --create-namespace',
      ]} />
    </div>
    <div className="flex flex-wrap justify-center gap-3">
      <ButtonLink href="/docs/installation">Installation guide</ButtonLink>
      <ButtonLink href="/contact" variant="secondary">Book a demo</ButtonLink>
    </div>
  </Section>;
}

export default function MissionControlPage() {
  return <>
    <Hero />
    <Operations />
    <Demo />
    <Integrations />
    <AgentContext />
    <Architecture />
    <Install />
  </>;
}

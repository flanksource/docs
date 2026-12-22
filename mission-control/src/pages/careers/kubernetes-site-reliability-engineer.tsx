import React from 'react';
import { K8S, Argo, Flux, Go, Prometheus, Grafana, Terraform, Aws, Azure, Gcp, Github, Jaeger, Clickhouse, Helm, Karpenter, Postgres, Crossplane, Vcluster, Powershell, Gitlab } from '@flanksource/icons/mi';
import SiteShell from '@site/src/components/flanksource/marketing/SiteShell';
import { ButtonLink, Eyebrow, Heading, Section } from '@site/src/components/flanksource/marketing/ui';

const APPLY = '/careers/kubernetes-site-reliability-engineer/apply';

const LISTS = [
  {
    id: 'responsibilities', title: 'Responsibilities', items: [
      'Design and maintain Kubernetes clusters across multiple environments (development, staging, production)',
      'Build automation for cluster deployment, configuration, and management',
      'Monitor and troubleshoot clusters to ensure high availability and optimal performance',
      'Implement security best practices for Kubernetes and underlying infrastructure',
      'Participate in incident response and work to reduce Mean Time To Recovery (MTTR)',
      'Enhance the reliability and scalability of our Kubernetes infrastructure',
      'Manage CI/CD pipelines and DevOps tooling',
      'Collaborate with development teams on deployment strategies and best practices',
    ],
  },
  {
    id: 'requirements', title: 'Requirements', items: [
      ['Deep Kubernetes expertise', 'CKA certification preferred'],
      ['GitOps tools', 'Strong experience with Flux or ArgoCD'],
      ['Infrastructure as Code', 'Experience with 2+ IaC tools (Terraform, Pulumi, etc.)'],
      ['Monitoring and observability', 'Proficiency with Prometheus, Grafana, and related tools'],
      ['Cloud platforms', 'Hands-on experience with AWS, Azure, or GCP'],
      ['CI/CD', 'Knowledge of GitHub Actions, GitLab CI, or Azure DevOps'],
      ['Networking and security', 'Understanding of network fundamentals and security best practices'],
      ['Problem-solving', 'Strong analytical and troubleshooting abilities'],
      ['Communication', 'Fluent English for remote asynchronous work'],
      ['Self-motivated', 'Ability to work independently with an agile approach'],
    ],
  },
  {
    id: 'nice-to-haves', title: 'Nice-to-haves', items: [
      'Go programming knowledge or willingness to learn',
      'Active open-source contributions',
      'Experience developing Kubernetes operators or controllers',
    ],
  },
  {
    id: 'benefits', title: 'Benefits', items: [
      '100% remote work with flexible hours',
      'Work with cutting-edge cloud-native technologies',
      'Contribute to open-source projects',
      'Collaborative, distributed team environment',
      'Opportunity to shape the future of Kubernetes tooling',
    ],
  },
];

const STACK = [
  [K8S, 'Kubernetes'], [Argo, 'ArgoCD'], [Flux, 'Flux'], [Helm, 'Helm'], [Crossplane, 'Crossplane'], [Karpenter, 'Karpenter'], [Vcluster, 'vCluster'], [Go, 'Go'], [Powershell, 'PowerShell'], [Prometheus, 'Prometheus'],
  [Grafana, 'Grafana'], [Jaeger, 'Jaeger'], [Terraform, 'Terraform'], [Postgres, 'PostgreSQL'], [Clickhouse, 'ClickHouse'], [Aws, 'AWS'], [Azure, 'Azure'], [Gcp, 'GCP'], [Github, 'GitHub'], [Gitlab, 'GitLab'],
] as const;

export default function SREJobPage() {
  return <SiteShell title="Kubernetes Site Reliability Engineer" description="Join Flanksource as a remote Kubernetes Site Reliability Engineer and run client clusters with Mission Control and GitOps." canonical="https://flanksource.com/careers/kubernetes-site-reliability-engineer">
    <Section grid>
      <Eyebrow>Careers · Remote</Eyebrow>
      <Heading as="h1" className="mt-4 max-w-[900px] md:!text-[56px]">Kubernetes Site Reliability Engineer</Heading>
      <div className="mt-6 max-w-[760px] space-y-4 text-lg leading-relaxed text-ink-300">
        <p>Are you an SRE who loves solving complex infrastructure problems but hates the repetitive toil? We're looking for a Kubernetes SRE to manage and optimize diverse Kubernetes environments for our clients, but not the old way.</p>
        <p>You'll use Mission Control, our own platform, to see configuration, changes and health across client clusters. Instead of manual firefighting, you'll build GitOps-driven playbooks, and teach developers to use the Mission Control MCP server, which gives AI agents real-time data, to troubleshoot and fix issues faster.</p>
      </div>
      <div className="mt-8"><ButtonLink href={APPLY}>Apply</ButtonLink></div>
    </Section>
    <Section innerClassName="max-w-[1000px] space-y-14">
      {LISTS.map(({ id, title, items }) => <section key={id} aria-labelledby={id}>
        <h2 id={id} className="m-0 text-2xl font-semibold">{title}</h2>
        <ul className="m-0 mt-5 list-disc space-y-2.5 pl-5 leading-relaxed text-ink-300">
          {items.map(item => typeof item === 'string'
            ? <li key={item}>{item}</li>
            : <li key={item[0]}><strong className="font-semibold text-ink-100">{item[0]}:</strong> {item[1]}</li>)}
        </ul>
      </section>)}
      <section aria-labelledby="tech-stack">
        <h2 id="tech-stack" className="m-0 text-2xl font-semibold">Our tech stack</h2>
        <ul className="m-0 mt-5 grid list-none grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-3 p-0">
          {STACK.map(([Icon, name]) => <li key={name} className="flex flex-col items-center gap-2 rounded-lg border border-solid border-ink-700 bg-ink-100 p-3 text-center text-xs font-medium text-ink-800">
            <Icon className="h-8 w-8" />{name}
          </li>)}
        </ul>
      </section>
      <ButtonLink href={APPLY}>Apply</ButtonLink>
    </Section>
  </SiteShell>;
}

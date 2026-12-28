import React, { useState } from 'react';
import { FaBell, FaChartLine, FaCheck, FaChevronDown, FaDatabase, FaLock, FaMinus, FaQuestionCircle, FaRocket, FaServer } from 'react-icons/fa';
import { ButtonLink, Eyebrow, Heading, Section } from './marketing/ui';

const SIGN_UP = 'https://accounts.flanksource.com/sign-up';

const PLANS = [
  {
    name: 'Starter',
    price: { monthly: 249, annual: 2490 },
    description: 'Perfect for small teams getting started with monitoring',
    features: {
      users: '10',
      passiveChecks: '500/hour',
      activeChecks: '5,000 minutes/month',
      resources: '500',
      dataRetention: '7 days',
      support: 'Email',
      onboarding: '30 Minute Walkthrough'
    },
    cta: 'Get Started',
    ctaLink: SIGN_UP
  },
  {
    name: 'Standard',
    price: { monthly: 799, annual: 7990 },
    description: 'Ideal for growing teams with advanced monitoring needs',
    features: {
      users: '40',
      passiveChecks: '1,500/hour',
      activeChecks: '15,000 minutes/month',
      resources: '1,500',
      dataRetention: '30 days',
      support: 'Email',
      onboarding: '2 Hours Guided Setup'
    },
    cta: 'Get Started',
    ctaLink: SIGN_UP,
    popular: true
  },
  {
    name: 'Enterprise',
    price: { monthly: 'Custom', annual: 'Custom' },
    description: 'Tailored solutions for large organizations',
    features: {
      users: 'Unlimited',
      passiveChecks: 'Unlimited',
      activeChecks: 'Unlimited',
      resources: '15,000+',
      dataRetention: '1 year',
      support: '24x7 Email or Slack',
      onboarding: 'Done for you'
    },
    cta: 'Contact Us',
    ctaLink: '/contact'
  }
];

const CATEGORIES = [
  {
    name: 'Passive Checks',
    icon: FaChartLine,
    description: 'Passive checks perform observations only and are not computationally expensive. They monitor external services, databases, and infrastructure without executing complex operations.',
    features: [
      { name: 'HTTP(s), DNS, ICMP, TCP', starter: true, standard: true, enterprise: true, description: 'Monitor web services, domain resolution, network connectivity, and TCP port availability' },
      { name: 'Prometheus', starter: true, standard: true, enterprise: true, description: 'Query Prometheus metrics and monitor your existing Prometheus-based monitoring infrastructure' },
      { name: 'SQL / Mongo / Redis / Elasticsearch', starter: true, standard: true, enterprise: true, description: 'Monitor database health, query performance, and data integrity across various database systems' },
      { name: 'Kubernetes', starter: true, standard: true, enterprise: true, description: 'Monitor Kubernetes cluster health, pod status, resource usage, and API server availability' },
      { name: 'Azure DevOps', starter: true, standard: true, enterprise: true, description: 'Monitor repository health, CI/CD pipeline status, and development workflow metrics' }
    ]
  },
  {
    name: 'Alert Consolidation',
    icon: FaBell,
    description: 'Consolidate alerts from multiple monitoring systems into a single dashboard. Reduce alert fatigue and improve incident response times.',
    features: [
      { name: 'AWS CloudWatch Alarms', starter: true, standard: true, enterprise: true, description: 'Aggregate and manage CloudWatch alarms from across your AWS infrastructure' },
      { name: 'Prometheus Alerts', starter: true, standard: true, enterprise: true, description: 'Consolidate alerts from Prometheus AlertManager instances into a unified view' },
      { name: 'Dynatrace Problems', starter: true, standard: true, enterprise: true, description: 'Import and correlate problems detected by Dynatrace APM platform' }
    ]
  },
  {
    name: 'Active Checks',
    icon: FaRocket,
    description: 'Active checks actually perform work like running integration tests, file operations, or complex validations. They are computationally expensive and billed per execution time.',
    features: [
      { name: 'File / S3 / GCS / SFTP / SMB / CIFS', starter: true, standard: true, enterprise: true, description: 'Verify file presence, integrity, and accessibility across various storage systems and protocols' },
      { name: 'Exec', starter: true, standard: true, enterprise: true, description: 'Execute custom scripts and commands to perform complex health checks and validations' },
      { name: 'JUnit', starter: true, standard: true, enterprise: true, description: 'Run JUnit test suites as health checks to validate application functionality' }
    ]
  },
  {
    name: 'Resource Catalog',
    icon: FaDatabase,
    description: 'Automatically discover and catalog all your infrastructure resources across cloud providers, Kubernetes clusters, and CI/CD systems for complete visibility.',
    features: [
      { name: 'AWS', starter: true, standard: true, enterprise: true, description: 'Discover and catalog AWS resources including EC2, RDS, Lambda, S3, and more' },
      { name: 'Azure', starter: true, standard: true, enterprise: true, description: 'Automatically inventory Azure resources and services across your subscriptions' },
      { name: 'GCP', starter: true, standard: true, enterprise: true, description: 'Discover and catalog Google Cloud resources such as GKE, Cloud SQL and storage buckets' },
      { name: 'Kubernetes', starter: true, standard: true, enterprise: true, description: 'Catalog Kubernetes resources including pods, services, deployments, and custom resources' },
      { name: 'Custom (SQL / HTTP)', starter: true, standard: true, enterprise: true, description: 'Create custom resource catalogs using SQL queries or HTTP API endpoints' },
      { name: 'CI/CD (Azure DevOps / Github)', starter: true, standard: true, enterprise: true, description: 'Track CI/CD pipelines, repositories, and deployment artifacts' },
      { name: 'Cost & Usage Reporting', starter: true, standard: true, enterprise: true, description: 'Monitor cloud costs and resource usage patterns across your infrastructure' }
    ]
  },
  {
    name: 'Recommendations / Insights',
    icon: FaQuestionCircle,
    description: 'Get automated recommendations and insights from various security and monitoring tools to improve your infrastructure security and performance.',
    features: [
      { name: 'Trivy', starter: true, standard: true, enterprise: true, description: 'Security vulnerability scanning for containers, filesystems, and git repositories' },
      { name: 'AWS Trusted Advisor', starter: true, standard: true, enterprise: true, description: 'AWS recommendations for cost optimization, security, performance, and fault tolerance' },
      { name: 'AWS Config Rules', starter: true, standard: true, enterprise: true, description: 'Compliance and configuration recommendations based on AWS Config rule evaluations' },
      { name: 'Azure Monitor', starter: true, standard: true, enterprise: true, description: 'Performance and health insights from Azure Monitor and Azure Advisor' }
    ]
  },
  {
    name: 'Notifications',
    icon: FaBell,
    description: 'Send notifications to your preferred channels and integrate with incident management systems for seamless workflow integration.',
    features: [
      { name: 'Email', starter: true, standard: true, enterprise: true, description: 'Send notifications via email with customizable templates and recipients' },
      { name: 'Webhooks', starter: true, standard: true, enterprise: true, description: 'HTTP webhooks for integrating with custom systems and workflows' },
      { name: 'Slack, Teams, etc', starter: true, standard: true, enterprise: true, description: 'Real-time notifications to Slack channels, Microsoft Teams, and other chat platforms' },
      { name: 'PagerDuty / OpsGenie', starter: true, standard: true, enterprise: true, description: 'Integration with incident management platforms for alert escalation and on-call management' },
      { name: 'Jira', starter: true, standard: true, enterprise: true, description: 'Automatically create and update Jira tickets based on monitoring events' },
      { name: 'ServiceNow', starter: true, standard: true, enterprise: true, description: 'Integration with ServiceNow for ITSM workflows and incident management' }
    ]
  },
  {
    name: 'Hosting',
    icon: FaServer,
    description: 'Choose how you want to deploy Mission Control - in our cloud, your own infrastructure, or bring your own cloud for maximum control.',
    features: [
      { name: 'Cloud, with an agent in your cluster (hybrid)', starter: true, standard: true, enterprise: true, description: 'Flanksource hosts Mission Control. An agent in your cluster runs checks and keeps cloud credentials inside your network' },
      { name: 'Self-Hosted', starter: false, standard: true, enterprise: true, description: 'Deploy Mission Control in your own infrastructure with full control and customization' },
      { name: 'Bring Your Own Cloud', starter: false, standard: true, enterprise: true, description: 'Deploy in your cloud account with Flanksource managing the platform for you' }
    ]
  },
  {
    name: 'Security',
    icon: FaLock,
    description: 'Enterprise-grade security features including SSO integration and custom authentication providers for secure access control.',
    features: [
      { name: 'Social Login (Gmail / Microsoft / Github)', starter: true, standard: true, enterprise: true, description: 'Single sign-on using popular social identity providers' },
      { name: 'Custom OIDC / SAML', starter: false, standard: true, enterprise: true, description: 'Enterprise SSO integration with custom OIDC and SAML identity providers' }
    ]
  }
];

const QUESTIONS = [
  {
    category: 'Billing',
    questions: [
      {
        question: 'What is a Mission Control Unit (MCU)?',
        answer: 'MCUs are utilized to accurately gauge and bill for usage of the Mission Control Platform. Each unit incorporates the following additional entitlements: • 10 Users • 500 resources • 500 passive checks per hour • 5000 hosted active check minutes per month • 1 self-hosted runner'
      },
      {
        question: 'What other payment methods do you have?',
        answer: 'We offer payment via Credit Card or Invoice (For annual subscriptions). You may also pay via AWS Marketplace.'
      },
      {
        question: 'Do you offer Startup discounts?',
        answer: 'Yes, If you are less than 2 years old and have raised < $1m, you might qualify for our startup package which is 3 months free of standard edition, followed by a 30% discount. Contact us at startups@flanksource.com to see if you qualify.'
      }
    ]
  },
  {
    category: 'Active / Passive Checks',
    questions: [
      {
        question: 'What is the difference between an active and passive check?',
        answer: 'Passive checks perform observations only and are not computationally expensive. Active checks actually do work (like running an integration test) and are computationally expensive.'
      },
      {
        question: 'How are passive checks billed?',
        answer: 'Passive checks are billed per execution, on the standard edition with 3 MCUs you can run 1500 passive checks per hour, this could be broken down into: 125 checks running every 5 minutes OR 375 checks running every 15 minutes OR 12 checks running every 30 seconds.'
      },
      {
        question: 'How are active checks billed?',
        answer: 'Because active checks are computationally expensive they are billed per second, on the standard edition with 3 MCUs you can run 15,000 minutes of active checks, this could be broken down into: 20 checks taking 1 minute, running every hour OR 20 checks taking 15 seconds, running every 15 minutes OR 80 checks taking 15 seconds, running every hour.'
      }
    ]
  }
];

const LIMITS = [
  ['users', 'Users'],
  ['passiveChecks', 'Passive checks'],
  ['activeChecks', 'Active checks'],
  ['resources', 'Resources'],
  ['dataRetention', 'Data retention'],
  ['support', 'Support'],
  ['onboarding', 'Onboarding'],
];

const PERIODS = { monthly: 'Monthly', annual: 'Annual' };

function PeriodSwitch({ period, onChange }) {
  return <fieldset className="m-0 inline-flex rounded-xl border border-solid border-ink-700 bg-ink-900 p-1">
    <legend className="sr-only">Billing period</legend>
    {Object.entries(PERIODS).map(([value, label]) => <button key={value} type="button" aria-pressed={period === value} onClick={() => onChange(value)}
      className={`cursor-pointer rounded-lg border-0 px-4 py-2.5 font-inter text-sm font-medium ${period === value ? 'bg-ink-100 text-ink-950' : 'bg-transparent text-ink-300 hover:text-ink-50'}`}>
      {label}{value === 'annual' && ' · 2 months free'}
    </button>)}
  </fieldset>;
}

function Plan({ plan, period }) {
  const price = plan.price[period];
  return <li className={`flex flex-col rounded-2xl border border-solid p-7 ${plan.popular ? 'border-ide bg-ide-bg' : 'border-ink-700 bg-ink-900'}`}>
    <div className="flex items-center justify-between gap-3">
      <h2 className="m-0 text-xl font-semibold">{plan.name}</h2>
      {plan.popular && <span className="rounded-full border border-solid border-ide-line px-3 py-1 text-xs text-ide-soft">Most popular</span>}
    </div>
    <p className="mt-2 min-h-[48px] text-ink-400">{plan.description}</p>
    <p className="mt-6 text-[44px] font-semibold leading-none tracking-[-0.03em]">
      {typeof price === 'number' ? `$${price.toLocaleString('en-US')}` : price}
      {typeof price === 'number' && <span className="ml-2 text-base font-normal tracking-normal text-ink-400">per {period === 'monthly' ? 'month' : 'year'}</span>}
    </p>
    <div className="mt-7"><ButtonLink href={plan.ctaLink} variant={plan.popular ? 'primary' : 'secondary'}>{plan.cta}</ButtonLink></div>
    <dl className="m-0 mt-8 space-y-3 border-0 border-t border-solid border-ink-700 pt-6 text-[15px]">
      {LIMITS.map(([key, label]) => <div key={key} className="flex justify-between gap-4">
        <dt className="text-ink-400">{label}</dt><dd className="m-0 text-right font-medium">{plan.features[key]}</dd>
      </div>)}
    </dl>
  </li>;
}

function Included({ value }) {
  return <td className="border-0 px-2 py-4 text-center align-top">
    {value ? <FaCheck aria-hidden="true" className="inline h-4 w-4 text-ok-strong" /> : <FaMinus aria-hidden="true" className="inline h-3 w-3 text-ink-500" />}
    <span className="sr-only">{value ? 'Included' : 'Not included'}</span>
  </td>;
}

function Comparison() {
  return <div className="mt-12 overflow-x-auto rounded-2xl border border-solid border-ink-700">
    <table className="m-0 table w-full border-collapse text-left text-[15px]">
      <thead><tr className="border-0 bg-ink-900">
        <th scope="col" className="border-0 px-5 py-4 text-sm font-medium text-ink-400">Feature</th>
        {PLANS.map(({ name }) => <th key={name} scope="col" className="w-[72px] border-0 px-2 py-4 text-center text-xs font-medium text-ink-300 sm:w-[130px] sm:text-sm">{name}</th>)}
      </tr></thead>
      {CATEGORIES.map(({ name, icon: Icon, description, features }) => <tbody key={name}>
        <tr className="border-0 border-t border-solid border-ink-700 bg-ink-850">
          <th scope="rowgroup" colSpan={4} className="border-0 px-5 py-4 font-normal">
            <span className="flex items-center gap-2.5 text-base font-semibold text-ink-100"><Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-ide" />{name}</span>
            <span className="mt-1 block text-sm leading-normal text-ink-400">{description}</span>
          </th>
        </tr>
        {features.map(feature => <tr key={feature.name} className="border-0 border-t border-solid border-ink-line bg-ink-950">
          <th scope="row" className="border-0 px-5 py-4 font-normal">
            <span className="block font-medium text-ink-100">{feature.name}</span>
            <span className="mt-0.5 block text-sm leading-normal text-ink-400">{feature.description}</span>
          </th>
          <Included value={feature.starter} /><Included value={feature.standard} /><Included value={feature.enterprise} />
        </tr>)}
      </tbody>)}
    </table>
  </div>;
}

export default function Pricing() {
  const [period, setPeriod] = useState('monthly');
  return <>
    <Section grid>
      <Eyebrow tone="idp">Mission Control</Eyebrow>
      <Heading as="h1" className="mt-4 max-w-[860px] md:!text-[60px]">Simple, transparent pricing that grows with you</Heading>
      <div className="mt-10"><PeriodSwitch period={period} onChange={setPeriod} /></div>
      <ul id="pricing" className="m-0 mt-8 grid list-none gap-5 p-0 lg:grid-cols-3">{PLANS.map(plan => <Plan key={plan.name} plan={plan} period={period} />)}</ul>
    </Section>
    <Section>
      <Heading>Compare the plans</Heading>
      <Comparison />
    </Section>
    <Section innerClassName="max-w-[900px]">
      <Heading>Questions and answers</Heading>
      {QUESTIONS.map(({ category, questions }) => <section key={category} className="mt-12">
        <h3 className="m-0 text-xl font-semibold">{category}</h3>
        {questions.map(({ question, answer }) => <details key={question} className="group mt-3 rounded-xl border border-solid border-ink-700 bg-ink-900">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">{question}<FaChevronDown aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-400 group-open:rotate-180" /></summary>
          <p className="px-5 pb-5 leading-relaxed text-ink-300">{answer}</p>
        </details>)}
      </section>)}
      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href={SIGN_UP}>Start a free trial</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact sales</ButtonLink>
      </div>
    </Section>
  </>;
}

import SiteLink from '../SiteLink';
import React from 'react';
import content from './content.json';
import FactoryPuzzle from './FactoryPuzzle';
import { trackOipa, useOipaContact } from '../oipa/Links';
import { ButtonLink, Command, Eyebrow, Heading, Logo, OipaMock, Section, isExternal, product } from './ui';

function Hero() {
  return <section className="fs-grid border-0 border-b border-solid border-ink-line">
    <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex min-w-0 flex-col items-center gap-6 text-center lg:items-start lg:text-left">
      <h1 className="m-0 text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-100 md:text-[64px]">
        Flanksource<br /><span className="text-ide">Software Factory</span>
      </h1>
      <p className="m-0 max-w-[760px] text-lg leading-[1.55] text-ink-400 md:text-[19px]">
        Build, test and operate enterprise software with AI agents. Your team sets the acceptance criteria, controls what agents can change and reviews the test results before release.
      </p>
      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
        <ButtonLink href="#workflow">See how it works</ButtonLink>
        <ButtonLink href="/oipa" variant="secondary">Explore the OIPA implementation</ButtonLink>
      </div>
      </div>
      <FactoryPuzzle />
    </div>
  </section>;
}

function Cycle() {
  return <Section id="workflow" className="scroll-mt-20" innerClassName="flex flex-col gap-12">
    <div className="flex max-w-[820px] flex-col gap-3.5">
      <Eyebrow>How the Software Factory works</Eyebrow>
      <Heading>Follow a change from specification to production.</Heading>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {content.cycle.map((step, index) => <div key={step.step} className="flex flex-col gap-2 rounded-xl border border-solid border-ide-line bg-[#0B0F1E] p-[22px]">
        <span className="font-fira text-xs text-ide">{String(index + 1).padStart(2, '0')} · {step.step}</span>
        <b className="text-[17px] font-semibold text-ink-100">{step.title}</b>
        <span className="text-sm leading-normal text-ink-400">{step.text}</span>
      </div>)}
    </div>
  </Section>;
}

function Editions() {
  return <Section grid innerClassName="flex flex-col gap-10">
    <div className="flex max-w-[760px] flex-col gap-3.5">
      <Eyebrow>Software Factory in practice</Eyebrow>
      <Heading>Mission Control for OIPA</Heading>
      <p className="m-0 text-lg leading-relaxed text-ink-400">{product('mc-oipa').summary} Trace a wrong premium to the line that set it, reproduce it in a test and rerun the same case after the fix.</p>
    </div>
    <OipaMock rounded="rounded-2xl" />
    <div className="grid gap-4 md:grid-cols-3">
      {content.editions.map(edition => {
        const available = edition.status === 'Available';
        return <SiteLink key={edition.name} href={edition.href}
          className={`flex flex-col gap-3 rounded-[14px] p-7 no-underline transition-colors ${available ? 'border border-t-2 border-solid border-ide-line border-t-ide bg-ide-bg hover:border-ide' : 'border border-dashed border-ink-600 hover:border-ink-500'}`}>
          <span className="flex items-center gap-2.5">
            {edition.logo && <Logo src={edition.logo} size={30} />}
            <b className="text-[19px] font-semibold text-ink-100">{edition.name}</b>
            <span className={`ml-auto rounded-full px-2 py-0.5 font-fira text-[11px] ${available ? 'bg-[#1A2350] text-ide-soft' : 'border border-solid border-ink-600 text-ink-400'}`}>{edition.status}</span>
          </span>
          <span className={`text-[15px] leading-normal ${available ? 'text-ink-300' : 'text-ink-400'}`}>{edition.text}</span>
          <span className={`text-sm ${available ? 'text-ide' : 'text-link'}`}>{edition.link} →</span>
        </SiteLink>;
      })}
    </div>
  </Section>;
}

function AgenticDelivery() {
  return <Section id="agentic-delivery" innerClassName="flex flex-col gap-11">
    <div className="flex max-w-[760px] flex-col gap-3.5">
      <Eyebrow tone="agentic">Agentic software delivery</Eyebrow>
      <Heading>Run agents and check their work.</Heading>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {['gavel', 'gavel-proxy', 'captain'].map(id => {
        const item = product(id);
        return <SiteLink key={id} href={item.href} {...(isExternal(item.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex flex-col gap-3 rounded-[14px] border border-t-2 border-solid border-ink-700 border-t-agentic bg-ink-900 p-6 no-underline transition-colors hover:border-ink-600 hover:border-t-agentic">
          <span className="flex items-center gap-2.5">
            <Logo src={item.logo} /><b className="text-lg font-semibold text-ink-100">{item.name}</b>
            <span className="ml-auto font-fira text-[11px] text-agentic">{item.tag}</span>
          </span>
          <span className="text-[15px] leading-normal text-ink-400">{item.summary}</span>
          <span className="mt-auto"><Command>{item.command}</Command></span>
        </SiteLink>;
      })}
    </div>
  </Section>;
}

function IdpBand() {
  const mc = product('mission-control');
  return <Section innerClassName="flex flex-wrap items-center gap-10 !py-20">
    <div className="flex flex-[1_1_420px] flex-col gap-3.5">
      <p className="m-0 flex items-center gap-2.5 font-fira text-[13px] text-idp"><Logo src={mc.logo} size={20} />Mission Control IDP</p>
      <h2 className="m-0 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink-100 md:text-[34px]">{mc.summary}</h2>
      <p className="m-0 text-base leading-relaxed text-ink-400">One catalog of every Kubernetes and cloud resource, failures linked to the changes behind them, playbooks to fix them.</p>
      <SiteLink href={mc.href} className="text-[15px] text-idp no-underline hover:text-white">Explore Mission Control →</SiteLink>
    </div>
    <div className="flex flex-[1_1_420px] flex-wrap gap-4">
      {content.idpStats.map(stat => <div key={stat.value} className="flex-[1_1_180px] rounded-xl border border-solid border-ink-700 bg-ink-900 p-6">
        <p className="m-0 text-[40px] font-semibold tracking-[-0.03em] text-ink-100">{stat.value}</p>
        <p className="m-0 text-sm text-ink-400">{stat.label}</p>
      </div>)}
    </div>
  </Section>;
}

function Closing({ demoHref }) {
  const brochureHref = useOipaContact('home', 'platform-brochure');
  return <Section grid innerClassName="flex flex-col items-center gap-7 text-center">
    <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-ink-400">
      <span className="font-fira text-xs text-ink-500">BUILT WITH OUR OWN TOOLS</span>
      {['clicky', 'uir', 'facet', 'sqlglot-go', 'telltale'].map(id => {
        const item = product(id);
        return <SiteLink key={id} href={item.href} className="flex items-center gap-1.5 text-ink-400 no-underline hover:text-white"
          {...(isExternal(item.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><Logo src={item.logo} size={20} />{item.name}</SiteLink>;
      })}
    </div>
    <Heading className="max-w-[900px] md:!text-[56px]">Bring the Software Factory to your platform.</Heading>
    <div className="flex flex-wrap justify-center gap-3">
      <ButtonLink href="/contact">Discuss your platform</ButtonLink>
      <ButtonLink href={demoHref} variant="secondary" onClick={() => trackOipa('oipa_demo_click', 'home', 'demo')}>Request an OIPA demo</ButtonLink>
      <ButtonLink href={brochureHref} variant="secondary" onClick={() => trackOipa('oipa_asset_request', 'home', 'platform-brochure')}>Request the OIPA brochure</ButtonLink>
    </div>
  </Section>;
}

export default function SiteHome() {
  const demoHref = useOipaContact('home');
  return <>
    <Hero />
    <Cycle />
    <Editions />
    <AgenticDelivery />
    <IdpBand />
    <Closing demoHref={demoHref} />
  </>;
}

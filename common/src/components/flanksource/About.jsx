import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { IconTile } from './marketing/icons';
import { ButtonLink, Eyebrow, Heading, Section } from './marketing/ui';

const TEAM = [
  { name: 'Moshe Immerman', role: 'Founder & CEO', location: 'Tel Aviv', linkedin: 'https://www.linkedin.com/in/moshe-immerman/', image: 'moshe-immerman.jpg' },
  { name: 'Aditya Thebe', role: 'Backend Engineer', location: 'Nepal', image: 'aditya-thebe.png' },
  { name: 'Brendan Galloway', role: 'Senior Site Reliability Engineer', location: 'South Africa', image: 'brendan-galloway.jpg' },
  { name: 'Frumie Immerman', role: 'People & Ops', location: 'Tel Aviv', image: 'frumie-immerman.jpg' },
  { name: 'Junaid Ebrahim', role: 'Senior Site Reliability Engineer', location: 'South Africa', image: 'junaid-ebrahim.jpg' },
  { name: 'Yash Mehrotra', role: 'Senior Backend Engineer', linkedin: 'https://www.linkedin.com/in/yashmehrotra/', image: 'yash-mehrotra.png' },
];

const PRINCIPLES = [
  { icon: 'git', title: 'Trunk-based, GitOps first', text: 'One branch, one truth. We commit to main, gate merges with end-to-end tests and deploy declaratively. No long-lived branches and no surprises.' },
  { icon: 'clock', title: 'Fast feedback, clear ownership', text: 'Every service has an owner, every alert has context and every deployment is traceable. We optimize for iteration speed.' },
  { icon: 'shield', title: 'Simple and operable', text: "Complexity is debt. We choose boring technology, write code that's easy to debug at 3am and build systems that explain themselves." },
];

const CULTURE = [
  { icon: 'org', title: 'Remote first', text: 'Our team spans Tel Aviv, South Africa, India and Nepal. We work asynchronously, write decisions down and trust each other to manage time zones.' },
  { icon: 'person', title: 'Own the problem', text: 'We hire engineers who can take a problem from discovery to production. You debug it, you ship it, you own it.' },
  { icon: 'github', title: 'Build in public', text: 'Canary Checker, Karina and our core libraries are open source.' },
];

function Cards({ items }) {
  return <ul className="m-0 mt-12 grid list-none gap-4 p-0 md:grid-cols-3">
    {items.map(({ icon, title, text }) => <li key={title} className="rounded-xl border border-solid border-ink-700 bg-ink-900 p-6">
      <IconTile name={icon} size={40} />
      <h3 className="m-0 mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed text-ink-400">{text}</p>
    </li>)}
  </ul>;
}

function Person({ name, role, location, linkedin, image }) {
  return <li className="flex items-center gap-4 rounded-xl border border-solid border-ink-700 bg-ink-900 p-5">
    <img src={`/img/flanksource/team/${image}`} alt="" width="64" height="64" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
    <div className="min-w-0 flex-1">
      <h3 className="m-0 text-base font-semibold">{name}</h3>
      <p className="text-sm text-ink-300">{role}</p>
      {location && <p className="text-sm text-ink-400">{location}</p>}
    </div>
    {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`} className="p-2 text-ink-400 hover:text-ink-50"><FaLinkedin size={20} aria-hidden="true" /></a>}
  </li>;
}

export default function About() {
  return <>
    <Section grid>
      <Eyebrow>About Flanksource</Eyebrow>
      <Heading as="h1" className="mt-4 max-w-[900px] md:!text-[60px]">Turning operational noise into engineering signals</Heading>
      <p className="mt-6 max-w-[680px] text-lg leading-relaxed text-ink-400">Flanksource is on a mission to reduce the cognitive overload of modern infrastructure. We build the tools platform engineers wish they had on day 2.</p>
    </Section>
    <Section innerClassName="grid items-center gap-12 md:grid-cols-2">
      <div className="space-y-4 text-lg leading-relaxed text-ink-300">
        <Heading className="mb-6">Born in the terminal</Heading>
        <p>Flanksource didn't start in a boardroom. It started in <span className="font-fira text-ink-100">kubectl</span>.</p>
        <p>Founded in 2020 in Tel Aviv, we began as a consulting firm for Kubernetes operations. We were the people called in when enterprise complexity got out of control.</p>
        <p>We saw the same pattern at every client: teams had plenty of data but little context. They had dashboards for metrics, tools for logs and Git for configuration, but no single place that tied them together.</p>
        <p>We built internal tools to bring it all together. Over time, those tools became Mission Control.</p>
      </div>
      <img src="/img/born-in-terminal.webp" alt="" width="1024" height="1024" loading="lazy" className="block h-auto w-full rounded-2xl border border-solid border-ink-700" />
    </Section>
    <Section>
      <Heading>How we build</Heading>
      <p className="mt-4 text-lg text-ink-400">Engineering principles that let us ship fast without breaking things.</p>
      <Cards items={PRINCIPLES} />
    </Section>
    <Section>
      <Heading>Built for builders</Heading>
      <p className="mt-4 max-w-[680px] text-lg text-ink-400">We operate like a well-designed distributed system: autonomous nodes, clear interfaces and shared state.</p>
      <Cards items={CULTURE} />
    </Section>
    <Section>
      <Heading>The team</Heading>
      <p className="mt-4 text-lg text-ink-400">Based in Tel Aviv, with engineers in South Africa, India and Nepal.</p>
      <ul className="m-0 mt-12 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">{TEAM.map(person => <Person key={person.name} {...person} />)}</ul>
      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href="/mission-control">Explore Mission Control</ButtonLink>
        <ButtonLink href="/careers" variant="secondary">View open positions</ButtonLink>
      </div>
    </Section>
  </>;
}

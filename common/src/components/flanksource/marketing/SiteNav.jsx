import SiteLink from '../SiteLink';
import React, { useEffect, useRef, useState } from 'react';
import ColorModeToggle from '@theme/Navbar/ColorModeToggle';
import { FaBars, FaChevronDown, FaGithub, FaTimes } from 'react-icons/fa';
import content from './content.json';
import { ButtonLink, FlanksourceLogo, Logo, isExternal, product } from './ui';

const AGENTIC = ['gavel', 'gavel-proxy', 'gavel-cache', 'captain'];
const BUILT_WITH = ['clicky', 'uir', 'facet', 'sqlglot-go', 'telltale'];

function external(href) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function AreaLabel({ className, children }) {
  return <p className={`m-0 mb-1 font-fira text-[11px] uppercase tracking-[0.08em] ${className}`}>{children}</p>;
}

function MenuItem({ id, bordered = false }) {
  const item = product(id);
  return <SiteLink href={item.href} {...external(item.href)}
    className={`flex items-start gap-3.5 rounded-[10px] px-3.5 py-3 no-underline transition-colors hover:bg-ink-850 ${bordered ? 'border border-solid border-ink-700' : ''}`}>
    <Logo src={item.logo} />
    <span className="flex flex-col gap-0.5">
      <b className="text-[15px] font-semibold text-ink-100">{item.name}</b>
      <span className="text-[13px] leading-snug text-ink-400">{item.menuSummary || item.summary}</span>
    </span>
  </SiteLink>;
}

function SmallEdition({ name, status, href }) {
  return <SiteLink href={href} className="flex flex-1 items-center justify-between rounded-[10px] border border-dashed border-ink-600 px-3.5 py-3 text-sm no-underline hover:border-ink-500">
    <span className="font-semibold text-ink-100">{name}</span><span className="font-fira text-[11px] lowercase text-ink-400">{status}</span>
  </SiteLink>;
}

export function ProductsPanel() {
  const oipa = product('mc-oipa');
  const [, sap, next] = content.editions;
  return <div className="grid overflow-hidden rounded-2xl border border-solid border-ink-600 bg-ink-925 lg:grid-cols-[1.3fr_1fr_1fr]">
    <div className="flex flex-col gap-3.5 border-0 border-b border-solid border-ink-700 bg-ide-bg p-7 lg:border-b-0 lg:border-r">
      <AreaLabel className="text-ide">01 · Software Factory implementations</AreaLabel>
      <SiteLink href={oipa.href} className="flex flex-col gap-2.5 rounded-xl border border-solid border-ide-line bg-ide-bg p-5 no-underline hover:border-ide">
        <span className="flex items-center gap-2.5"><Logo src={oipa.logo} size={32} /><b className="text-lg font-semibold text-ink-100">{oipa.name}</b></span>
        <span className="text-sm leading-normal text-ink-300">{oipa.summary}</span>
        <span className="flex flex-wrap gap-1.5 text-xs text-ide-soft">
          {oipa.tags.map(tag => <span key={tag} className="rounded-full border border-solid border-ide-line px-2 py-0.5">{tag}</span>)}
        </span>
      </SiteLink>
      <div className="flex gap-2.5"><SmallEdition {...sap} /><SmallEdition {...next} /></div>
    </div>
    <div className="flex flex-col gap-1 p-7">
      <AreaLabel className="text-agentic">02 · Agentic delivery</AreaLabel>
      {AGENTIC.map(id => <MenuItem key={id} id={id} />)}
    </div>
    <div className="flex flex-col gap-1 border-0 border-t border-solid border-ink-700 p-7 lg:border-l lg:border-t-0">
      <AreaLabel className="text-idp">03 · Mission Control IDP</AreaLabel>
      <MenuItem id="mission-control" bordered />
      <AreaLabel className="mt-4 text-ink-500">Built with</AreaLabel>
      <div className="grid grid-cols-2 gap-1.5 text-sm">
        {BUILT_WITH.map(id => {
          const item = product(id);
          return <SiteLink key={id} href={item.href} {...external(item.href)} className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-ink-300 no-underline hover:bg-ink-850 hover:text-ink-50">
            <Logo src={item.logo} size={18} />{item.name}
          </SiteLink>;
        })}
      </div>
    </div>
  </div>;
}

function useDismiss(open, setOpen, ref) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    const onClick = event => { if (ref.current && !ref.current.contains(event.target)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open, setOpen, ref]);
}

export default function SiteNav({ current }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);
  useDismiss(menuOpen || mobileOpen, open => { setMenuOpen(open); setMobileOpen(open); }, ref);
  const linkClass = href => `no-underline transition-colors hover:text-ink-50 ${current === href ? 'text-ink-50' : 'text-ink-300'}`;

  return <header ref={ref} onMouseLeave={() => setMenuOpen(false)}
    onClick={event => { if (event.target.closest('a')) { setMenuOpen(false); setMobileOpen(false); } }} className="sticky top-0 z-50 border-0 border-b border-solid border-ink-line bg-ink-950/95 backdrop-blur">
    <nav aria-label="Main" className="relative mx-auto flex max-w-[1240px] items-center gap-8 px-6 py-4">
      <SiteLink href="/" aria-label="Flanksource home" className="shrink-0">
        <FlanksourceLogo className="h-[26px]" />
      </SiteLink>
      <div className="hidden items-center gap-[26px] text-[15px] lg:flex">
        <button type="button" aria-expanded={menuOpen} aria-controls="products-menu"
          onClick={() => setMenuOpen(true)} onMouseEnter={() => setMenuOpen(true)}
          className={`flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-inter text-[15px] ${menuOpen ? 'text-ink-50' : 'text-ink-300 hover:text-ink-50'}`}>
          Products <FaChevronDown aria-hidden="true" className={`h-3 w-3 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>
        {content.nav.links.map(link => <SiteLink key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</SiteLink>)}
        {menuOpen && <div id="products-menu" className="absolute left-6 right-6 top-full pt-3">
          <ProductsPanel />
        </div>}
      </div>
      <div className="ml-auto hidden items-center gap-3 lg:flex">
        <SiteLink href={content.nav.github} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg border border-solid border-ink-600 px-3 py-2 font-fira text-[13px] text-ink-300 no-underline hover:text-ink-50">
          <FaGithub aria-hidden="true" /> GitHub
        </SiteLink>
        <ButtonLink href={content.nav.demo.href} size="sm">{content.nav.demo.label}</ButtonLink>
      </div>
      <ColorModeToggle className="ml-auto lg:-ml-5" />
      <button type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="mobile-menu"
        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        className="-ml-5 cursor-pointer border-0 bg-transparent p-2 text-ink-100 lg:hidden">
        {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
      </button>
    </nav>
    {mobileOpen && <div id="mobile-menu" className="max-h-[calc(100vh-64px)] overflow-y-auto border-0 border-t border-solid border-ink-line px-6 pb-6 pt-4 lg:hidden">
      <ProductsPanel />
      <div className="mt-5 flex flex-col gap-3 text-base">
        {content.nav.links.map(link => <SiteLink key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</SiteLink>)}
        <SiteLink href={content.nav.github} target="_blank" rel="noopener noreferrer" className="text-ink-300 no-underline hover:text-ink-50">GitHub</SiteLink>
      </div>
      <div className="mt-5"><ButtonLink href={content.nav.demo.href} size="sm">{content.nav.demo.label}</ButtonLink></div>
    </div>}
  </header>;
}

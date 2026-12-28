import SiteLink from '../../SiteLink';
import React from 'react';
import content from './content.json';
import { UsageBars } from '../explainer/Asides';
import { NoScriptPanels, SequenceTabs, Topic } from '../explainer/Explainer';
import Sequence from '../explainer/Sequence';
import { validateContent } from '../explainer/timeline.mjs';
import CommitJourney from './CommitJourney';
import OrgCache from './OrgCache';
import WorkflowDiff from './WorkflowDiff';

validateContent(content);

export const BUILDER_NAV = [['Open a commit', 'open'], ['How it starts', 'journey'], ['Shared cache', 'cache'], ['GitHub Actions', 'github-actions']];
export const LOCAL_NAV = [['How it works', 'how-it-works']];

export function BuilderExplainer() {
  const { open, journey, sharing, workflow } = content;
  return <>
    <NoScriptPanels />
    <Topic id="open" copy={open}>
      <SequenceTabs label="Ways to open a commit" sequences={open.sequences} />
    </Topic>
    <Topic id="journey" copy={journey} grid><CommitJourney cases={journey.cases} /></Topic>
    <Topic id="cache" copy={sharing}>
      <OrgCache sharing={sharing} />
      <p className="m-0 text-[15px] text-ink-400">Looking for the Go cache on your own machine? <SiteLink href="/gavel-cache" className="text-agentic underline hover:text-ink-50">See gavel-cache</SiteLink>.</p>
    </Topic>
    <Topic id="github-actions" copy={workflow} grid><WorkflowDiff workflow={workflow} /></Topic>
  </>;
}

export function LocalCacheExplainer() {
  return <Topic id="how-it-works" copy={content.local}><Sequence sequence={content.local.sequence} /><UsageBars usage={content.local.usage} /></Topic>;
}

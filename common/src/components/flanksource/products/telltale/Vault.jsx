import React from 'react';
import SiteLink from '../../SiteLink';
import { IconTile } from '../../marketing/icons';
import { NoScriptPanels, SequenceTabs, Topic } from '../explainer/Explainer';
import { Note, Policy } from './Access';
import { LedgerTabs } from './LedgerBoard';
import ShareBoard from './ShareBoard';
import content from './vault-content.mjs';

export const VAULT_NAV = [['Threats', 'threats'], ['How it works', 'how-it-works'], ['Ledger', 'ledger'], ['Recovery', 'recovery'], ['Evidence', 'evidence'], ['Policy', 'policy']];

function Checks({ checks }) {
  return <>
    <table className="m-0 table w-full border-separate border-spacing-0 overflow-hidden rounded-[14px] border border-solid border-ink-700 bg-ink-900 text-left text-[15px]">
      <thead className="sr-only"><tr>{checks.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>
        {checks.items.map((check, index) => <tr key={check.title} className={`grid gap-2 border-0 bg-transparent px-5 py-4 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:items-center ${index ? 'border-t border-solid border-ink-700' : ''}`}>
          <th scope="row" className="flex items-center gap-3 border-0 bg-transparent p-0 font-semibold text-ink-100"><IconTile name={check.icon} size={38} />{check.title}</th>
          <td className="border-0 bg-transparent p-0 text-ink-300">{check.where}</td>
        </tr>)}
      </tbody>
    </table>
    <Note>{checks.note}</Note>
  </>;
}

export function VaultExplainer() {
  const { attack, how, ledger, recovery, checks, policy } = content;
  return <>
    <NoScriptPanels />
    <Topic id="threats" copy={attack} grid><ShareBoard story="attack" /></Topic>
    <Topic id="how-it-works" copy={how}><SequenceTabs label="Ways a vault is used and checked" sequences={how.sequences} /></Topic>
    <Topic id="ledger" copy={ledger} grid><LedgerTabs /><Note>{ledger.note}</Note></Topic>
    <Topic id="recovery" copy={recovery} grid><ShareBoard story="recover" /><Note>{recovery.note}</Note></Topic>
    <Topic id="evidence" copy={checks}><Checks checks={checks} /></Topic>
    <Topic id="policy" copy={policy} grid><Policy policy={policy} /></Topic>
    <p className="m-0 border-0 border-b border-solid border-ink-line px-6 py-8 text-center text-[15px] text-ink-400">Need to give people or agents access to a system? <SiteLink href="/telltale-access" className="text-ide underline hover:text-white">See Telltale Access</SiteLink>.</p>
  </>;
}

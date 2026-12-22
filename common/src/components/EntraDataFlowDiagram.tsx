import React, { useId } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import Xarrow from 'react-xarrows';
import ResponsiveFrame, { DownArrow, Stack } from './diagrams/ResponsiveFrame';
import {
  AzureAd,
  AzureLogAnalytics,
  AzureServiceBus,
  Http,
  MissionControlWhite,
} from '@flanksource/icons/mi';
import BoxNode from './diagrams/BoxNode';
import { COLORS, primaryArrowProps, secondaryArrowProps, NodePill } from './diagrams/diagramUtils';

function NodeSection({ title, items, id }: { title: string; items: string[]; id?: string }) {
  return (
    <div id={id} className="flex flex-col gap-1">
      <div className="text-[9px] font-bold uppercase tracking-wide" style={{ color: COLORS.muted }}>
        {title}
      </div>
      {items.map((item) => (
        <NodePill key={item}>{item}</NodePill>
      ))}
    </div>
  );
}


function IconNode({ id, icon: Icon, label }: {
  id: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
}) {
  return (
    <div id={id} className="flex flex-col items-center gap-1 px-2 py-1">
      <Icon className="w-7 h-7" style={{ color: COLORS.accent }} />
      <span className="text-[10px] font-bold" style={{ color: COLORS.muted }}>{label}</span>
    </div>
  );
}

const auditRows = [
  { name: 'J. Smith', role: 'Admin', lastAccess: '2h ago', reviewed: '30d ago' },
  { name: 'A. Chen', role: 'User', lastAccess: '1d ago', reviewed: '7d ago' },
  { name: 'svc-deploy', role: 'User', lastAccess: '5m ago', reviewed: 'Never' },
];

function AuditTable() {
  const cellStyle: React.CSSProperties = {
    color: COLORS.muted, fontSize: 'var(--fs-diagram-text, 9px)', padding: '2px 6px', whiteSpace: 'nowrap',
  };
  const headerStyle: React.CSSProperties = {
    ...cellStyle, fontWeight: 700, borderBottom: `1px solid ${COLORS.outputBorder}`,
  };
  return (
    <table className="w-full" style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {['User', 'Role', 'Last Access', 'Reviewed'].map((h) => (
            <th key={h} style={headerStyle}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {auditRows.map((r) => (
          <tr key={r.name}>
            <td style={cellStyle}>{r.name}</td>
            <td style={cellStyle}>{r.role}</td>
            <td style={cellStyle}>{r.lastAccess}</td>
            <td style={cellStyle}>{r.reviewed}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface EntraDataFlowDiagramProps {
  className?: string;
}

function EntraDataFlowDiagramInner({ className, stacked }: EntraDataFlowDiagramProps & { stacked: boolean }) {
  const prefix = useId();
  const id = (name: string) => `${prefix}-${name}`;

  const entra = (
    <div id={id('entra')} className="self-center">
      <BoxNode
        title={
          <span className="flex items-center justify-center gap-2">
            <AzureAd className="w-5 h-5" />
            Entra ID
          </span>
        }
        headerColor={COLORS.primary}
        bodyColor={COLORS.background}
        borderColor={COLORS.primary}
        minWidth="180px"
      >
        <div className="flex flex-col gap-3">
          <NodeSection title="Identity" items={[
            'Users & Groups', 'App Registrations', 'Enterprise Apps', 'Role Assignments',
          ]} />
          <NodeSection id={id('signin')} title="Sign-in Logs" items={[
            'Interactive', 'Non-interactive',
          ]} />
        </div>
      </BoxNode>
    </div>
  );
  const services = (
    <div id={id('services')} className="flex gap-3">
      <IconNode id={id('loganalytics')} icon={AzureLogAnalytics} label="Log Analytics" />
      <IconNode id={id('eventhub')} icon={AzureServiceBus} label="Event Hub" />
    </div>
  );
  const missionControl = (
    <div id={id('mc')} className="self-center">
      <BoxNode
        title={
          <span className="flex items-center justify-center gap-2">
            <MissionControlWhite className="w-5 h-5" />
            Mission Control
          </span>
        }
        headerColor={COLORS.primary}
        bodyColor={COLORS.background}
        borderColor={COLORS.primary}
        minWidth="240px"
      >
        <div className="flex flex-col gap-3">
          <NodeSection title="Catalog" items={[
            'Users & Groups', 'Roles & Policies', 'Access Records', 'Sign-in Logs',
          ]} />
          <div className="w-full h-px" style={{ backgroundColor: COLORS.primary, opacity: 0.2 }} />
          <NodeSection title="Scrapers" items={[
            'HTTP Scraper', 'Logs Scraper', 'PubSub Scraper',
          ]} />
        </div>
      </BoxNode>
    </div>
  );
  const report = (
    <div id={id('report')} className="self-center">
      <BoxNode
        title="Audit Report"
        headerColor={COLORS.outputBorder}
        bodyColor={COLORS.background}
        borderColor={COLORS.outputBorder}
        compact
        minWidth="220px"
      >
        <AuditTable />
      </BoxNode>
    </div>
  );

  if (stacked) return (
    <Stack>
      {entra}
      <div className="self-end">{services}</div>
      {missionControl}
      {report}
      <Xarrow start={id('entra')} end={id('mc')} {...primaryArrowProps} path="straight" startAnchor={{ position: 'bottom', offset: { x: -50 } }} endAnchor={{ position: 'top', offset: { x: -50 } }} />
      <Xarrow start={id('entra')} end={id('services')} {...secondaryArrowProps} startAnchor={{ position: 'bottom', offset: { x: 50 } }} endAnchor="top" />
      <Xarrow start={id('services')} end={id('mc')} {...secondaryArrowProps} startAnchor="bottom" endAnchor={{ position: 'top', offset: { x: 50 } }} />
      <DownArrow start={id('mc')} end={id('report')} {...primaryArrowProps} />
    </Stack>
  );

  return (
    <div className={`${className || ''} relative py-8`} style={{ minWidth: '950px' }}>
      <div className="flex items-start justify-center gap-6">

        {/* Col 1: Entra ID */}
        {entra}

        {/* Col 2: Middle — icons sit below the sign-in arrow line */}
        <div className="flex flex-col items-center self-end mb-2" style={{ minWidth: '180px' }}>
          {services}
        </div>

        {/* Col 3: Mission Control */}
        {missionControl}

        {/* Spacer between MC and Audit Report for longer arrow */}
        <div style={{ minWidth: '60px' }} />

        {/* Col 4: Audit Report */}
        {report}
      </div>

      {/* --- Arrows --- */}

      {/* Entra → MC (primary, box border to box border) */}
      <Xarrow start={id('entra')} end={id('mc')}
        {...primaryArrowProps}
        startAnchor="right" endAnchor="left"
      />

      {/* Sign-in Logs → MC (gray line, aligned between Interactive/Non-interactive) */}
      <Xarrow start={id('entra')} end={id('mc')}
        {...secondaryArrowProps}
        startAnchor={{ position: 'right', offset: { y: 110 } }}
        endAnchor={{ position: 'left', offset: { y: 110 } }}
        path="straight"
      />

      {/* MC → Audit Report */}
      <Xarrow start={id('mc')} end={id('report')}
        {...primaryArrowProps}
        startAnchor="right" endAnchor="left"
      />
    </div>
  );
}

export default function EntraDataFlowDiagram(props: EntraDataFlowDiagramProps) {
  return (
    <BrowserOnly fallback={<div className="w-full" />}>
      {() => <ResponsiveFrame label="How Entra ID data reaches Mission Control">{stacked => <EntraDataFlowDiagramInner {...props} stacked={stacked} />}</ResponsiveFrame>}
    </BrowserOnly>
  );
}

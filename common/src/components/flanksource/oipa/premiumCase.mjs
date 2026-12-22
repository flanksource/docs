// Recorded results for the PreviewGroupPremium test in the oipa-alamere repository
// (tests/demo/preview-group-premium.fixture.md), copied from gtm/videos/mission-control-oipa/assets/evidence.json.
// Synthetic data, evaluated as a temporary preview. The stored transaction was not changed.
export const EXCESS = 'Premium credit exceeds the selected premium.';
export const BASE = 1425;

export const CASES = [
  { id: 'before', name: 'Original rejection reproduced', apply: 'N', override: 0, credit: 12.42, selected: 0, net: -12.42, errors: [EXCESS] },
  { id: 'base', name: 'Base premium is selected without an override', apply: 'N', override: 0, credit: 12.42, selected: 1425, net: 1412.58, errors: [] },
  { id: 'override', name: 'Explicit premium override still applies', apply: 'Y', override: 1400, credit: 12.42, selected: 1400, net: 1387.58, errors: [] },
  { id: 'excess', name: 'Excess credit is still rejected', apply: 'N', override: 0, credit: 1500, selected: 1425, net: -75, errors: [EXCESS] },
  { id: 'missing', name: 'Enabled override requires a positive amount', apply: 'Y', override: 0, credit: 12.42, selected: 0, net: -12.42, errors: ['Enter a positive premium override.', EXCESS] },
];

export function premiumCase(id) {
  const value = CASES.find(item => item.id === id);
  if (!value) throw new Error(`Unknown premium case "${id}", expected one of ${CASES.map(item => item.id).join(', ')}`);
  return value;
}

export function money(value) {
  return `${value < 0 ? '−' : ''}${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

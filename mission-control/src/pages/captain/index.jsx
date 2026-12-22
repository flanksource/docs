import React from 'react';
import ProductPage from '@site/../common/src/components/flanksource/products/ProductLanding';
import Explainer, { EXPLAINER_NAV } from '@site/../common/src/components/flanksource/products/explainer/Explainer';
import content from '@site/../common/src/components/flanksource/products/explainer/content/captain.mjs';

export default function CaptainPage() {
  return <ProductPage id="captain" explainer={<Explainer content={content} tone="agentic" />} nav={EXPLAINER_NAV} />;
}

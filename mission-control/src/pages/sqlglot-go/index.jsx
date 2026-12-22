import React from 'react';
import ProductPage from '@site/../common/src/components/flanksource/products/ProductLanding';
import Explainer, { EXPLAINER_NAV } from '@site/../common/src/components/flanksource/products/explainer/Explainer';
import content from '@site/../common/src/components/flanksource/products/explainer/content/sqlglot-go.mjs';

export default function SqlglotGoPage() {
  return <ProductPage id="sqlglot-go" explainer={<Explainer content={content} tone="ide" />} nav={EXPLAINER_NAV} />;
}

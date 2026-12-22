import React from 'react';
import ProductPage from '@site/../common/src/components/flanksource/products/ProductLanding';
import { BUILDER_NAV, BuilderExplainer } from '@site/../common/src/components/flanksource/products/gavel-proxy/Explainer';

export default function GavelProxyPage() {
  return <ProductPage id="gavel-proxy" explainer={<BuilderExplainer />} nav={BUILDER_NAV} />;
}

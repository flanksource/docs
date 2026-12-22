import React from 'react';
import ProductPage from '@site/../common/src/components/flanksource/products/ProductLanding';
import { LOCAL_NAV, LocalCacheExplainer } from '@site/../common/src/components/flanksource/products/gavel-proxy/Explainer';

export default function GavelCachePage() {
  return <ProductPage id="gavel-cache" explainer={<LocalCacheExplainer />} nav={LOCAL_NAV} />;
}

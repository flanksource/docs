import React from 'react';
import Consent from '@site/src/components/Consent';

// Root stays mounted between pages, so the cookie choice doesn't reappear on each one.
export default function Root({ children }) {
  return <>{children}<Consent /></>;
}

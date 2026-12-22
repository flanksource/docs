import React from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useActiveDocContext } from '@docusaurus/plugin-content-docs/client';
import { resolveDocLink } from '@site/src/components/docLink.mjs';

export default function MDXA({ href, ...props }) {
  const { pathname } = useLocation();
  const { activeDoc } = useActiveDocContext();
  return <Link {...props} href={resolveDocLink(href, activeDoc?.path ?? pathname)} />;
}

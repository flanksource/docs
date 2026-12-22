import React from 'react';
import Link from '@docusaurus/Link';
import { isSitePage } from './links.mjs';

export default function SiteLink({ href, ...props }) {
  return isSitePage(href) ? <Link to={href} {...props} /> : <a href={href} {...props} />;
}

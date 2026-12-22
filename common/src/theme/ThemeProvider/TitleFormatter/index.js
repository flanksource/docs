import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { TitleFormatterProvider } from '@docusaurus/theme-common/internal';

// Docs belong to the product, and other pages to the company. A title that already names its owner needs no suffix.
export default function ThemeProviderTitleFormatter({ children }) {
  const { customFields: { companyName } } = useDocusaurusContext().siteConfig;
  const format = ({ title, siteTitle, plugin, defaultFormatter, ...rest }) => {
    const owner = companyName && plugin?.name !== 'docusaurus-plugin-content-docs' ? companyName : siteTitle;
    return title?.includes(owner) ? title.trim() : defaultFormatter({ title, siteTitle: owner, plugin, ...rest });
  };
  return <TitleFormatterProvider formatter={format}>{children}</TitleFormatterProvider>;
}

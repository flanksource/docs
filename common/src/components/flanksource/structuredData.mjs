const HOME = 'https://flanksource.com/';
const COMPANY = { '@type': 'Organization', '@id': `${HOME}#organization`, name: 'Flanksource', url: HOME };

export function companyData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...COMPANY, logo: `${HOME}img/flanksource.png`, sameAs: ['https://github.com/flanksource', 'https://www.linkedin.com/company/flanksource/'] },
      { '@type': 'WebSite', '@id': `${HOME}#website`, name: 'Flanksource', url: HOME, publisher: { '@id': COMPANY['@id'] } },
    ],
  };
}

export function softwareData({ name, description, url, repo }) {
  if (!name || !description || !url) throw new Error(`Software needs a name, description and url, got ${JSON.stringify({ name, description, url })}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name, description, url,
    applicationCategory: 'DeveloperApplication',
    ...(repo && { sameAs: repo }),
    publisher: COMPANY,
  };
}

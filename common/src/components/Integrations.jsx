
import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// Canary Checker's docs are the whole of its own site, and one section of the Flanksource site.
export function useCanaryDocs() {
  const { oss } = useDocusaurusContext().siteConfig.customFields;
  return oss ? { base: '', start: '/getting-started' } : { base: '/docs/guide/canary-checker', start: '/docs/guide/canary-checker' };
}

const integrations = [
  { icon: "prometheus" },
  // { icon: "datadog" },
  // { icon: "dynatrace" },
  { icon: "aws-cloudwatch" },
  { icon: "k8s", url: "kubernetes" },
  // { icon: "argo" },
  // { icon: "flux" },

  { icon: "http" },

  { icon: "ssl", url: "http" },
  { icon: "icmp" },
  { icon: "dns" },
  { icon: "ldap" },

  { icon: "sftp", url: "/examples/sftp" },
  { icon: "smb", url: "/examples/smb" },
  { icon: "s3", url: "folder#s3" },
  { icon: "gcs", url: "folder#gcs" },

  { icon: "redis" },
  { icon: "mysql", url: "sql" },
  { icon: "postgres", url: "sql#postgres" },
  { icon: "mssql", url: "sql#mssql" },
  { icon: "mongo" },
  { icon: "elasticsearch" },
  { icon: "opensearch", url: "elasticsearch" },

  { icon: "jmeter", url: "/examples/jmeter" },
  { icon: "k6", url: "/examples/k6" },
  { icon: "postman", url: "/examples/newman" },
  { icon: "playwright", url: "/examples/playwright" },

  { icon: "aws-config" },
  { icon: "bash", url: "exec" },
  { icon: "powershell", url: "exec" },

  { icon: "azure-devops" },
];


export function Integrations() {
  const docs = useCanaryDocs();
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-6 items-center gap-y-3  lg:mx-0 lg:max-w-none lg:pl-8">
      {integrations.map((integration) => {
        const page = integration.url || integration.icon;
        return <a key={integration.icon} href={docs.base + (page.startsWith("/") ? page : `/reference/${page}`)} target='_blank' title={integration.icon}>
          <img
            className="max-h-12 w-full object-contain object-left"
            src={`/img/icons/${integration.icon}.svg`}
            alt={integration.icon}
            width={32}
            height={32}
          />
        </a>
      })}
    </div>
  )
}

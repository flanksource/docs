import React from 'react';
import CodeBlock from '@theme/CodeBlock'
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Link from '@docusaurus/Link';
import OpenAPISchema from './OpenAPI';
import { helmCommand, helmRelease } from './helmInstall.mjs';

const VALUES_PAGES = ['mission-control', 'mission-control-agent'];

export default function Helm({
  repo = "https://flanksource.github.io/charts",
  repoName = "flanksource",
  chart = "mission-control",
  namespace = "mission-control",
  mode = "tabs",
  createNamespace = true,
  createRepo = true,
  wait = true,
  values = {},
  valueFile = null,
  args = [],
  schema,
}) {
  const install = { repo, repoName, chart, namespace, createNamespace, createRepo, wait, values, valueFile, args };
  const cli = <CodeBlock language="bash">{helmCommand(install)}</CodeBlock>;
  const flux = <CodeBlock language="yaml">{helmRelease(install)}</CodeBlock>;

  return <>
    {mode === 'tabs' && <Tabs>
      <TabItem value="helm" label="Helm">{cli}</TabItem>
      <TabItem value="flux" label="Flux" default>{flux}</TabItem>
    </Tabs>}
    {mode === "helm" && cli}
    {mode === "flux" && flux}
    {schema && <OpenAPISchema schema={schema} />}
    {!schema && VALUES_PAGES.includes(chart) && <>See <Link to={`/docs/reference/helm/${chart}`}>values.yaml</Link></>}
  </>
}

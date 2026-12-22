---
title: Config Queries
sidebar_custom_props:
  icon: config
---

Config queries fetch configuration items from the Flanksource catalog.

## Query Properties

| Property        | Type    | Description                                             |
| --------------- | ------- | ------------------------------------------------------- |
| `types`         | array   | Config types to query (e.g., `["Kubernetes::Pod"]`)     |
| `search`        | string  | Free text search (supports `@order=` for sorting)       |
| `statuses`      | array   | Filter by status                                        |
| `health`        | string  | Filter by health status                                 |
| `tagSelector`   | string  | Filter by tags (e.g., `environment=prod,team=platform`) |
| `labelSelector` | string  | Filter by Kubernetes-style labels                       |
| `agent`         | string  | Filter by agent ID (use `all` for all agents)           |
| `limit`         | integer | Maximum results to return                               |

## Example

```yaml title="cronjobs.yaml" file=<rootDir>/modules/mission-control/fixtures/views/cronjobs.yaml {32-37}

```

## Auto-Mapped Columns

Config queries provide these columns:

- `id`, `name`, `type` - Core identifiers. The namespace is in `tags.namespace`
- `status`, `health` - Current state
- `created_at`, `updated_at` - Timestamps
- `config` - Raw configuration (JSON)
- `properties`, `tags`, `labels` - Metadata
- `parent_id` - ID of the parent config item

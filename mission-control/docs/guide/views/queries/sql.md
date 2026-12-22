---
title: SQL Queries
description: Query PostgreSQL, MySQL and SQL Server databases and use the results in a view.
sidebar_custom_props:
  icon: mdi:database
---

Use `sql` to run queries against external databases (PostgreSQL, MySQL, or SQL Server) and feed the results into a view. SQL queries share the same templating and mapping capabilities as other data sources.

## Configuration

| Field        | Description                                                                     |
| ------------ | ------------------------------------------------------------------------------- |
| `connection` | Name or URL of a stored SQL connection (recommended)                            |
| `type`       | Connection type when not using `connection` (`postgres`, `mysql`, `sql_server`) |
| `url`        | Database DSN/URL (supports env var references)                                  |
| `username`   | Not used. Put the username in `url`                                             |
| `password`   | Not used. Put the password in `url`                                             |
| `query`      | SQL statement to execute                                                        |

Mission Control hydrates the connection details before executing the query, so secrets can stay in stored connections or environment variables.

## Example

```yaml title="failing-health-checks.yaml" file=<rootDir>/modules/mission-control/fixtures/views/failing-health-checks.yaml {33-59}

```

## Tips

- Prefer `connection` to reuse managed credentials instead of embedding URLs and passwords.
- Declare query `columns` and `mapping` to control types when the upstream query could return empty results.
- Use templating to parameterize queries (`$(var.cluster)`) just like other view data sources.
- Keep SQL focused on selection/aggregation; use `merge` to combine SQL results with other data sources.

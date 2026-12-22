---
title: Scrape Result
description: Fields of a scrape result that you can use when you transform scraped data.
sidebar_position: 7
---

| Field           | Description                                                              | Scheme                                                                                   |
| --------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `id`            | Designated id (or the external id) of this config item                   | `string`                                                                                 |
| `config_class`  | Class of the config item                                                 | `string`                                                                                 |
| `config_type`   | Type of the config item                                                  | `string`                                                                                 |
| `status`        | Status extracted from the config itself                                  | `string`                                                                                 |
| `name`          | Name of the config item                                                  | `string`                                                                                 |
| `namespace`     | Namespace of the config item                                             | `string`                                                                                 |
| `description`   | Description of the config item                                           | `string`                                                                                 |
| `aliases`       | Aliases associated with the config item                                  | `[]string`                                                                               |
| `source`        | Source of the config item                                                | `string`                                                                                 |
| `config`        | Configuration details                                                    | `interface{}`                                                                            |
| `format`        | Format of the config item                                                | `string`                                                                                 |
| `icon`          | Icon associated with the config item                                     | [`Icon`](/docs/reference/types#icon)                                                     |
| `tags`          | Tags associated with the config item                                     | `JSONStringMap`                                                                          |
| `analysis`      | Analysis result of the config item                                       | `*AnalysisResult`                                                                        |
| `action`        | Action related to the config item                                        | `string`                                                                                 |
| `properties`    | Properties associated with the config item                               | `types.Properties`                                                                       |
| `config_access` | Config access records (who has access). Also accepts `access` as a key   | `[]`[ExternalConfigAccess](/docs/reference/config-db/config_access#config-access)        |
| `access_logs`   | Access log entries (who actually accessed). Also accepts `logs` as a key | `[]`[ExternalConfigAccessLog](/docs/reference/config-db/config_access#config-access-log) |

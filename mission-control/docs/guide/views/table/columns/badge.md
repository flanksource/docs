---
title: Badge
sidebar_custom_props:
  icon: mdi:label
---

The `badge` property displays the values of a column as colored badges. Use it for categories, labels, and statuses. `badge` isn't a column type: add it to a column of another type, such as `string` or `status`.

Set `badge.color.auto` to let Mission Control choose a color for each value, or map values to colors with `badge.color.map`. See [Badge configuration](/docs/guide/views#badge-configuration).

<ColumnDef />

## Example

```yaml title="cronjobs.yaml" file=<rootDir>/modules/mission-control/fixtures/views/cronjobs.yaml {20-24}

```

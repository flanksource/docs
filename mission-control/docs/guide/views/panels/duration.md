---
title: Duration
description: Reference for the duration view panel, which shows nanosecond values as readable durations such as 2h 30m.
sidebar_custom_props:
  icon: mdi:timer-outline
---

The `duration` panel displays time duration values in a human-readable format (e.g., "2h 30m"). It has no additional configuration properties.

## Expected Columns

| Column  | Type   | Description                                         |
| ------- | ------ | --------------------------------------------------- |
| `value` | number | Duration in **nanoseconds** (required)              |
| `label` | string | Optional per-row label (defaults to the panel name) |

## Example

```yaml title="pipelines.yaml" file=<rootDir>/modules/mission-control/fixtures/views/pipelines.yaml

```

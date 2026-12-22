---
title: Reusing Action Output
sidebar_position: 20
description: Example playbook that reads the result of one action to decide whether the next one runs, using an AWS Managed Services request.
---

## Introduction

This example demonstrates how to reuse the output of one action in a playbook to conditionally execute another action. This is useful for creating dynamic workflows based on the results of previous actions.

## Example Explanation

The playbook grants temporary access through AWS Managed Services (AMS):

1. **Create RFC** sends an HTTP request that creates a request for change (RFC).
2. **Submit RFC** runs only if the previous action returned the status code `200`. It reads the RFC ID from the response of the first action with `getAction`.
3. **Get RFC Status** runs only if the submission returned the status code `200`.

```yaml title="ams-admin-access-grant.yaml" file=<rootDir>/modules/mission-control/fixtures/playbooks/ams-admin-access-grant.yaml

```

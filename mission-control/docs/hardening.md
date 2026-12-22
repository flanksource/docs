---
title: Hardening
description: Restrict the permissions of the Canary Checker service account with Helm values.
sidebar_position: 100
slug: security/hardening
---

## Service Account RBAC

Canary Checker, by default, uses a highly permissive service account.
You can configure the permissions on that service account via the Helm values. In the Mission Control chart, Canary Checker's values go under `canary-checker`.

```yaml title="values.yaml"
canary-checker:
  serviceAccount:
    rbac:
      # Whether to create cluster-wide or namespaced roles
      clusterRole: false

      # for secret management with valueFrom
      tokenRequest: true
      secrets: true
      configmaps: true

      # for use with kubernetes resource lookups
      readAll: true

      # for junit canaries
      podsCreateAndDelete: true
      exec: true

      ingressCreateAndDelete: false

      # for kubernetes resource checks
      namespaceCreateAndDelete: true
```

The first thing to decide on is whether to grant cluster role access or namespace access
to the service account.

If certain checks do not need to be performed, the corresponding permissions required for them can be disabled.
Example: the `readAll` permission is essential to run the Kubernetes lookup check.

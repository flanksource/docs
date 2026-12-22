---
title: JIT Access via GitOps
description: Example playbook that grants temporary cluster access by opening a pull request with a role binding.
---

```yaml title="gitops-k8s-cluster-role-binding.yaml" file=<rootDir>/modules/mission-control/fixtures/playbooks/gitops-role-binding.yaml

```

## Screenshots

### 1. Triggering playbook manually from a Cluster component

![Playbook option on the component page](/img/playbook-eg-gitops-playbook-on-cluster-component.png)
_Fig: Playbook option on the component page_

![Playbook trigger popup on the component](/img/playbook-eg-self-service-cluster-role-gitops-playbook.png)

_Fig: Playbook trigger popup on the component_

### 2. Created PullRequest on Github

![Created PullRequest on Github](/img/playbooks-eg-gitops-pr-cluster-role-binding.png)
_Fig: Created PullRequest on Github_

### 3. Playbook action logs

![Playbook action logs](/img/playbook-eg-gitops-cluster-role-binding-action-logs.png)
_Fig: Playbook action logs_

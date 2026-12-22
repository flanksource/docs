---
title: Image Variants
sidebar_position: 150
sidebar_custom_props:
  icon: settings
---

Canary checker comes with 3 image variants. The `minimal` image is the default.

## [Slim](https://github.com/flanksource/canary-checker/blob/master/build/slim/Dockerfile)

- [`deps`](https://github.com/flanksource/deps)
- git
- jq
- yq
- python3

## [Minimal](https://github.com/flanksource/canary-checker/blob/master/build/minimal/Dockerfile)

- [`deps`](https://github.com/flanksource/deps)
- git
- kubectl
- [helm](https://helm.sh/)
- [flux](https://fluxcd.io/)
- [bun](https://bun.sh/)
- [`uv`](https://docs.astral.sh/uv/)
- [stern](https://github.com/stern/stern)
- [fblog](https://github.com/brocode/fblog)
- jq
- yq
- [sops](https://github.com/getsops/sops)
- PowerShell 7
  - powershell-yaml
- python3
- [azure-cli](https://learn.microsoft.com/en-us/cli/azure/)
- [gcloud-cli](https://cloud.google.com/sdk/gcloud)
  - kubectl-oidc
  - gke-gcloud-auth-plugin
- [aws-cli](https://aws.amazon.com/cli/)

## [Full](https://github.com/flanksource/canary-checker/blob/master/build/full/Dockerfile)

Everything in the minimal image plus:

- OpenJDK 21
- [k6](https://k6.io/)
- [Benthos](https://www.benthos.dev/)
- `pip`, `pipx`, and `pipenv`

You can choose which variant to use in the Helm chart with `image.type`:

```bash
helm install canary-checker flanksource/canary-checker --set image.type=full
```

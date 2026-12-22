---
title: Runners
description: Choose whether playbook actions run on the main instance or on an agent.
sidebar_custom_props:
  icon: arcticons:bluelineconsole
---

Playbook runners offer the flexibility to designate where actions are executed. By default, actions run on the main instance, but you can also provide a list of agents. The first agent in the list that exists runs the action. Use `local` for the main instance.
This enables a playbook action to access environment specific information such as kubernetes secrets, connection details, environment variables, without having to share those to the main instance.

Runners can be set at the playbook or action level.

## Runs On

```yaml title="delete-namespace.yaml" file=<rootDir>/modules/mission-control/fixtures/playbooks/runner.yaml

```

### Running playbooks on the agent that created a config item

```yaml
apiVersion: mission-control.flanksource.com/v1
kind: Playbook
metadata:
  name: delete-namespace
spec:
  configs:
    - types:
        - Kubernetes::Pod
  runsOn:
    - '{{- if .agent.name }}{{.agent.id}}{{ else }}local{{ end }}'
  actions:
    - name: Delete the pod
      exec:
        script: kubectl delete pod {{.config.name}} -n {{.config.tags.namespace}}
```

## Templates On

Actions are templated by the host before it's sent to the runner for execution. This setup permits the runner to execute actions that are templated with resources exclusively available on the host, such as config items or components, checks, ... etc.

However, this configuration also inhibits the runner from templating actions with its own resources. To enable templating on the agent, you can set `templatesOn: agent`.

```yaml title='heartbeat.yaml'
apiVersion: mission-control.flanksource.com/v1
kind: Playbook
metadata:
  name: heartbeat
spec:
  description: Call a heartbeat endpoint
  actions:
    - name: send heartbeat from the agent
      runsOn:
        - 'aws'
      templatesOn: 'agent'
      exec:
        # environment variables from cluster the agent is running on
        env:
          - name: HEARTBEAT_TOKEN
            valueFrom:
              secretKeyRef:
                name: canary-checker-heartbeat
                key: token
        script: |
          curl -H "Authorization: $HEARTBEAT_TOKEN"  https://httpbin.flanksource.com/bearer
```

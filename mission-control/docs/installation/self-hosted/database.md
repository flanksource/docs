---
title: Database
description: Alternative methods for connecting to the db used for persistence
sidebar_custom_props:
  icon: postgres
---

Mission Control stores all state in a Postgres Database, by default a Postgres StatefulSet is created.

## Configuring the default Statefulset

```yaml title="values.yaml"
db:
  create: true
  conf: # override postgres.conf settings
  secretKeyRef: # auto-generated if it doesn't exist
    name: incident-commander-postgres
    key: DB_URL
  storageClass: # optional storage class for PVC volume
  storage: 20Gi
  shmVolume: 256Mi # size of shm memory file to be mounted
  resources: # resources to assign to the postgres database pod
    requests:
      memory: 4Gi
```

The database password can then be retrieved using

```shell
kubectl get secret incident-commander-postgres -o json | jq -r '.data.POSTGRES_PASSWORD' | base64 -d
```

:::info Connecting

If you ever need to connect to the database, you can do so by forwarding the port:

```shell
kubectl port-forward svc/postgres 5432:5432
psql -h localhost -p 5432 -U postgres mission_control
```

:::

## Using an External Database

Use a dedicated, empty database owned by the Mission Control login. Before installing or upgrading Mission Control, configure it as your database administrator:

```sql
ALTER ROLE "mission-control" CREATEROLE;
CREATE DATABASE mission_control OWNER "mission-control";
```

Replace the role and database names with your values. The `CREATEROLE` attribute lets migrations create the `postgrest_api` and `postgrest_anon` roles. On PostgreSQL 16 and later, duty grants the Mission Control login `SET TRUE, INHERIT FALSE` membership in those roles. This lets PostgREST assume them without automatically exposing their privileges to the login. No manual role grants or `createrole_self_grant` setting are required.

Database ownership provides the privileges needed to install trusted extensions and create schema objects, so no additional grants are required with the default `public` schema configuration.

If the database already contains Mission Control objects, ensure that the Mission Control role owns them before running migrations.

Create the secret before you install the chart. Mission Control reads `DB_URL`, and Kratos, which handles login, reads the other keys. If they are missing, the chart generates a password and points Kratos at an in-cluster database that doesn't exist.

```bash
kubectl create secret generic incident-commander-postgres \
  --namespace mission-control \
  --from-literal=DB_URL='postgres://USER:PASSWORD@HOST:5432/mission_control?sslmode=require' \
  --from-literal=POSTGRES_HOST=HOST \
  --from-literal=POSTGRES_PORT=5432 \
  --from-literal=POSTGRES_USER=USER \
  --from-literal=POSTGRES_PASSWORD=PASSWORD \
  --from-literal=DATABASE=mission_control \
  --from-literal=SSLMODE=require
```

URL-encode any special characters in the password when you use it in `DB_URL`.

```yaml title="values.yaml"
db:
  create: false
  secretKeyRef:
    name: incident-commander-postgres
    key: DB_URL
```

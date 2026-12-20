# APIHub Architecture

## Overview

APIHub is planned as a modular monolith in an npm-workspaces monorepo. The
frontend, gateway API, sample upstream API, and shared packages are separate
workspace boundaries, but are developed and versioned together. The initial
deployment can run as one application stack; the modules should remain
independently understandable and have explicit interfaces.

## Workspace layout

```text
apps/
  web/          Next.js and TypeScript developer-facing frontend
  server/       Express.js and TypeScript API gateway and management backend
  demo-api/     Sample upstream API for local integration and demonstration
packages/
  database/     Shared Prisma schema and MySQL database client
  shared/       Shared TypeScript types and validation schemas
docs/           Technical documentation
```

The database package owns the Prisma schema and exports the configured client
for backend modules. The shared package holds contracts and validators used
across workspace boundaries; it should not depend on application code.

## Dependency direction

- `apps/web` may use public contracts from `packages/shared`.
- `apps/server` may use `packages/shared` and `packages/database`.
- `apps/demo-api` remains an independent upstream service and does not depend
  on APIHub internals.
- Shared packages must not import from `apps/*`.

## Runtime shape

The web application calls the server through its HTTP API. The server owns
gateway and developer-management responsibilities and connects to MySQL via
the shared database package. The demo API acts as an upstream target for
development and integration tests.

This phase creates directory placeholders and workspace configuration only.
It does not define database tables, authentication, gateway features, Redis,
or Docker configuration.

## Current starting point

The repository already contains a Next.js starter at the root. This initial
scaffold preserves it and reserves `apps/web` for the planned application
location; moving the existing frontend into that workspace is a follow-up
implementation step.

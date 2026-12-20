# APIHub

APIHub is a planned production-oriented API Gateway and Developer Management
SaaS platform. This repository is the initial scaffold for developing its
frontend, gateway and management backend, sample upstream API, and shared
packages in one monorepo.

## Planned architecture

- **Monorepo:** npm workspaces
- **Frontend:** Next.js, TypeScript, and Tailwind CSS (`apps/web`)
- **Backend:** Node.js, Express.js, and TypeScript (`apps/server`)
- **Sample upstream:** Node.js API used for local integration (`apps/demo-api`)
- **Database:** MySQL with Prisma, shared through `packages/database`
- **Shared contracts:** TypeScript types and validators in `packages/shared`
- **Technical documentation:** `docs/`

See [docs/architecture.md](docs/architecture.md) for workspace boundaries and
dependency direction.

## Repository status

The workspace directories are scaffolded, but application packages and
business features have not been implemented. The repository already contained
a Next.js starter at the root before this scaffold; it is preserved there for
now, and `apps/web` is reserved for its planned workspace location.

No authentication, database tables, Redis, or Docker configuration is included
in this phase.

## Getting started

Install dependencies from the repository root:

```sh
npm install
```

The existing root scripts currently run the preserved Next.js starter:

```sh
npm run dev
npm run lint
npm run build
```

The app and package workspaces can be added incrementally under `apps/` and
`packages/`; npm will discover workspace packages that provide their own
`package.json`.

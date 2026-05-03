# SaaS Monorepo Template

A generic TypeScript SaaS starter for building product experiments and early production apps without re-solving repo structure every time.

## What is included

- pnpm workspace + Turborepo
- Next.js web app
- TypeScript worker service
- Shared packages: `config`, `db`, `ui`, `ai`
- Postgres, Redis, and Caddy Docker Compose shape
- Product-docs template pack under `docs/product/`
- CI, formatting, typecheck, test, and build scripts
- Commit hooks and conventional commit linting

## First commands

```bash
pnpm install
pnpm dev
```

## Recommended customization

1. Rename package scope from `@template/*` to your project scope.
2. Replace placeholder product docs in `docs/product/`.
3. Fill `.env` from `.env.example`.
4. Add real database schema/migrations and deployment secrets.
5. Keep the first implementation slice small and end-to-end.

## Quality gates

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Public-template boundary

This repository intentionally contains no product-specific business logic, customer data, private endpoints, secrets, or proprietary product docs.

# Repository Guidance

- Keep this template generic. Do not commit customer data, secrets, private endpoints, or product-specific strategy.
- Prefer small end-to-end slices over broad scaffolding.
- Product docs in `docs/product/` should be replaced early for each new product.
- Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build` before claiming the template is healthy.

# Package Structure

## Current

- Root workspace
- `packages/ui` publishable library package

## Future Expansion

- `packages/adapters-medusa` (optional commerce bindings)
- `packages/adapters-strapi` (content/admin bindings)
- `packages/icons` (optional icon pack)
- `apps/storybook-docs` (if docs app grows beyond package-local Storybook)

## Publishing Pattern

1. Keep `@adminforge/ui` backend-agnostic.
2. Ship optional adapters as separate packages.
3. Version adapters independently if integration cadence differs.

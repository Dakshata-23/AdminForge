# Architecture

## Design Principles

1. API-first: Components expose typed, predictable interfaces before visual details.
2. Composition over configuration bloat: Prefer slot/render-prop composition for complex flows.
3. Domain-oriented modules: Group by business capability (RBAC, workflow, table) instead of only primitives.
4. Controlled + uncontrolled support: Enterprise apps often need local state and server state orchestration.
5. A11y baseline: Keyboard navigation, semantic roles, and state announcements are defaults.

## Package Architecture

`@adminforge/ui` is a publishable package using Vite library mode:

- `src/components`: Business-oriented UI components
- `src/hooks`: Reusable state and data hooks
- `src/layouts`: Shell components for admin pages
- `src/providers`: Global providers (theme, configuration)
- `src/themes`: Tokens and color-mode strategy
- `src/utils`: Shared utilities (`cn`, date formatting, state helpers)
- `src/types`: Shared public types

## Public API Surface

- Export from `src/index.ts` only.
- Keep deep imports optional and non-guaranteed.
- Treat prop interface changes as semver-significant.

## Extensibility

- Data table and form systems are adapter-friendly for Medusa/Strapi.
- Permission matrix supports dynamic permission payloads from backend.
- Layout primitives support multi-tenant navigation trees and feature flags.

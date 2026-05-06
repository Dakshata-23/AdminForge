# AdminForge UI

AdminForge UI is a React + TypeScript component library built for enterprise admin dashboards, ecommerce back offices, RBAC systems, workflow tools, and internal products.

## Features

- Enterprise-first components (DataTable, RBAC Matrix, Workflow Timeline, Activity Feed)
- Composable layout system for admin shells and detail workflows
- Schema-driven form patterns with React Hook Form
- Dark/light theming with token-based styling
- Strong TypeScript APIs for scalable teams
- Storybook-first developer experience

## Installation

```bash
npm install
```

Or with pnpm:

```bash
pnpm install
```

## Quick Usage

```bash
npm run storybook
```

```tsx
import { ThemeProvider, DataTable, WorkflowTimeline } from "@adminforge/ui";
```

## Screenshots

- Suggested first captures:
  - DataTable (basic + loading + empty)
  - RBAC Permission Matrix (editable + readonly)
  - Workflow Timeline (vertical + horizontal)

## Roadmap

- Expand DataTable with advanced filter builders and virtualization hooks
- Add richer workflow blocks (decision nodes, SLA states, escalations)
- Add integration adapters for Medusa and Strapi admin workflows
- Improve testing coverage (a11y, interaction, visual regression)
- Publish stable `@adminforge/ui` package and versioned docs

## Documentation

Detailed architecture and implementation guides are in [`/docs`](docs):

- [`docs/architecture.md`](docs/architecture.md)
- [`docs/component-strategy.md`](docs/component-strategy.md)
- [`docs/naming-conventions.md`](docs/naming-conventions.md)
- [`docs/theming-strategy.md`](docs/theming-strategy.md)
- [`docs/package-structure.md`](docs/package-structure.md)
- [`docs/reusable-patterns.md`](docs/reusable-patterns.md)
- [`docs/documentation-structure.md`](docs/documentation-structure.md)
- [`docs/scalability-best-practices.md`](docs/scalability-best-practices.md)
- [`docs/mvp-roadmap.md`](docs/mvp-roadmap.md)

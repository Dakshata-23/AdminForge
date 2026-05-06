# Scalability Best Practices

## Code and API

1. Keep components headless where possible and style via tokens/classes.
2. Favor generic types for business data (`TData`, `TPermission`).
3. Avoid backend-specific assumptions in core components.

## Performance

1. Support virtualization integration for large table datasets.
2. Use memoization boundaries in dense list/table components.
3. Keep internal state minimal and optionally controlled.

## Accessibility

1. Keyboard-operable controls for matrix, table, and drawers.
2. `aria-live` for async status updates.
3. Correct heading levels and landmark regions in layouts.

## Release Management

1. Treat design tokens and prop interfaces as public contracts.
2. Add Storybook examples before shipping new component APIs.
3. Use semver for API and style token breaking changes.

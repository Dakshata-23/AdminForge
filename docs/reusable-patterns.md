# Reusable Patterns

## 1) Controlled/Uncontrolled Components

- Accept controlled state props and callbacks.
- Fall back to internal state when callbacks are not passed.

## 2) Server-Friendly State Contracts

- Expose `sorting`, `pagination`, `filters` as plain typed objects.
- Keep network orchestration in app layer.

## 3) Slot-Based Layout Composition

- Use `sidebar`, `topbar`, `rightPanel`, `meta` slots for app-specific rendering.

## 4) Status-Driven UI

- Normalize operation states into typed unions (`loading`, `error`, `success`).
- Render loading/empty/error patterns consistently across domains.

## 5) Schema-Driven Forms

- Define fields as config objects.
- Keep validators and backend mapping close to schema definitions.

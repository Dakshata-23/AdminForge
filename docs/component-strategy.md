# Component Strategy

## Layering

1. Foundation (layout, status, wrappers)
2. Domain Components (table, RBAC, workflow, feed)
3. Product Components (ecommerce/admin cards, detail panels)

## API Design Pattern

1. `value + onChange` for controlled mode
2. local state fallback for uncontrolled mode
3. typed configuration objects for dynamic rendering
4. slot-like props (`sidebar`, `topbar`, `meta`) for composability

## Data Flow

1. UI components are presentation-first and backend-agnostic.
2. Fetching/state orchestration lives in app layer hooks.
3. Server-side table/filter/sort is represented through explicit props and callbacks.

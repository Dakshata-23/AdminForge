# Theming Strategy

## Approach

1. CSS variable tokens (`--af-*`) as source of truth.
2. Tailwind maps to token-driven semantic colors.
3. Light/dark is switched via `data-theme` on document root.

## Why It Scales

1. Tenant-specific themes can override variables without rewriting components.
2. Token naming stays semantic (`primary`, `danger`, `muted`) instead of brand-specific.
3. Storybook can preview theme variants by toggling `data-theme`.

## Best Practices

1. Keep hard-coded colors out of component files.
2. Add new tokens in `themes/styles.css` and `tailwind.config.ts`.
3. Treat token changes as visible breaking changes in design-sensitive products.

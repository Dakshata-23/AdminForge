# Naming Conventions

## Files

1. Components: `PascalCase.tsx`
2. Hooks: `useXxx.ts`
3. Utilities: `camelCase.ts`
4. Types: `kebab-or-domain.ts`

## Exports

1. Named exports only for components/hooks/utils.
2. `index.ts` barrel per folder.
3. Root `src/index.ts` is the official public API.

## Props

1. `{ComponentName}Props` for component props
2. Shared enums as string unions
3. Generic names: `TData`, `TValues`

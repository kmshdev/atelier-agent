# Component development

New component work should generally target V2. V1 and V2 generations coexist, so check the component directory and public exports before changing an implementation. V1 deprecation warnings are mapped in `packages/blend/lib/hooks/useResponsiveTokens.ts`.

## V2 component structure

Mirror the existing V2 convention:

```text
ComponentV2/
  ComponentV2.tsx
  componentV2.types.ts
  componentV2.tokens.types.ts
  componentV2.light.tokens.ts
  componentV2.dark.tokens.ts
  componentV2.tokens.ts
  utils.ts
  index.ts
```

Keep `*.tokens.types.ts` separate from `*.tokens.ts`: the type-only leaf module prevents import cycles.

## Implementation conventions

- Compose `Block`, `PrimitiveButton`, and `Text` where appropriate. New V2 components should not import `styled-components` directly; styling belongs in `Primitives/*`.
- Pass resolved token values to primitives rather than introducing a separate styled-components theme provider.
- Use enums for component enum props, following nearby V2 components.
- For compound components, use `Object.assign` and explicitly type each static as `typeof` its flat export; see `Skeleton/SkeletonCompound.tsx`.
- When changing shared date/time code under `components/shared/datetime/`, test `DateRangePicker`, `SingleDatePicker`, and `TimePicker`.

See [tokens and theming](tokens.md) for registering component token slots and handling theme variants.

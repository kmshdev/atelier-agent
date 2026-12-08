# Tokens and theming

The token system has three layers:

1. **Foundation tokens** in `packages/blend/lib/tokens/theme.token.ts`.
2. **Component tokens**, returned by component factories as responsive `{ sm, lg }` values.
3. **Consumption** through `useResponsiveTokens`, which resolves the active slot and breakpoint.

V2 token factories dispatch to light and dark token modules. Older V1 factories may be light-only; check the component rather than assuming. Component token overrides are deep-merged over active theme defaults. Components also work without a `ThemeProvider`, using defaults created in `ThemeContext.tsx`.

## Adding a component token slot

Keep these files in sync:

- `packages/blend/lib/context/ThemeContext.tsx`: token type and default.
- `packages/blend/lib/context/initComponentTokens.ts`: fallback.
- `packages/blend/lib/context/useComponentToken.ts`: return type and switch case.

If Token Studio must resolve the slot for a brand, also export its factory from `packages/blend/lib/node.ts` and register it in `packages/token-engine/src/resolve-all-tokens.ts`.

`useBreakPoints` maps widths from 320px through 1023px to `sm`; other widths map to `lg`.

# Repository architecture

Blend is a pnpm + Turborepo monorepo. Product work is concentrated in `packages/blend/lib`; apps are consumers, documentation, or tooling. The main workspaces include:

- `packages/blend`: public React design system.
- `packages/token-engine`: private token engine bundled into Blend and re-exported as `/tokens`.
- `packages/cli`: Token Studio CLI.
- `packages/mcp`: Blend UI MCP server and manifest generation.
- `packages/blend-native`: sibling React Native package.
- `apps/ascent`: documentation site; `apps/storybook`: component playground.

## Blend library layout

- `packages/blend/lib/components`: V1 and V2 components, primitives, shared code, and animations.
- `packages/blend/lib/tokens`: foundation tokens.
- `packages/blend/lib/context`: theme and component-token providers/resolution.
- Tests live outside `lib/`, in `packages/blend/__tests__/`, mirroring the component tree.
- `packages/blend/rfcs/` contains authoritative standards, including testing (0002), accessibility (0003), token naming (0005), and refactoring (0007).

## Build entry points and safeguards

The four Vite library entries map to package exports:

| Export            | Source                       | Built output            |
| ----------------- | ---------------------------- | ----------------------- |
| `.`               | `lib/main.ts`                | `dist/main.js`          |
| `./node`          | `lib/node.ts`                | `dist/node.js`          |
| `./tokens`        | `lib/token-engine.ts`        | `dist/token-engine.js`  |
| `./tokens/server` | `lib/token-engine-server.ts` | `dist/tokens-server.js` |

- Keep the `./tokens` source entry named `token-engine`; changing it can create a `dist/tokens.d.ts` collision and break consumer types.
- `lib/node.ts` is React-free and CSS-free. Build the Blend package after changing it so consumers resolve updated `dist/` output.
- Do not import `lib/main.ts` from inside `lib/`.
- `pnpm build:blend` runs lint, the Vite build, and the distribution checks.
- `scripts/check-circular.mjs` rejects import cycles beyond its explicit allowlist. Prefer leaf type modules and concrete imports over barrels to avoid cycles.
- `scripts/check-i18n.mjs` checks user-visible component strings and locale-aware formatting during build. See RFC 0008 for message catalogs; `pnpm --filter @juspay/blend-design-system i18n:audit <dir>` lists candidates, with directory arguments relative to `packages/blend`.
- `scripts/check-dist.mjs` checks emitted package types, output collisions, and compound component statics.

For React Native changes, consult `apps/native-site/README.md` for device/simulator verification. `react-native-web` does not faithfully model native clipping, line height, overflow, or `flexShrink`.

# WikiTales

WikiTales is a design interface for creating and publishing documentation. It combines reusable UI components, themes, authoring tools, and an interactive documentation site.

## Repository

This pnpm + Turborepo monorepo contains:

- `apps/ascent` — the Next.js documentation, blog, changelog, and search experience.
- `apps/storybook` — interactive component examples and visual development.
- `apps/blend-studio` — token authoring interface and API.
- `packages/blend` — the existing React component and token library.
- `packages/token-engine` — token resolution and brand configuration.
- `packages/cli` — token initialization and synchronization commands.
- `packages/mcp` — component documentation and generation tools.

## Development

- Package manager: `pnpm@10.21.0`
- Install dependencies: `pnpm install`
- Start workspace development servers: `pnpm dev`
- Start the documentation site: `pnpm ascent:dev`
- Start Storybook: `pnpm --filter storybook dev`
- Build the component library: `pnpm build:blend`
- Run the component test suite: `pnpm test:blend:run`
- Check formatting and lint: `pnpm format:check` and `pnpm lint`

See [AGENTS.md](AGENTS.md) for task-specific repository guidance and [CONTRIBUTING.md](CONTRIBUTING.md) for contribution steps.

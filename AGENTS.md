# AGENTS.md

WikiTales is a documentation design interface built from this pnpm + Turborepo monorepo's existing React design-system implementation.

## Essential commands

- Package manager: `pnpm@10.21.0`.
- Build the UI library and run its build gates: `pnpm build:blend`.
- Check library import cycles: `pnpm check:circular`.
- Run the UI library test suite once: `pnpm test:blend:run`.
- Check formatting and lint: `pnpm format:check` and `pnpm lint`.

Read only the topic guide relevant to your task:

- [Repository architecture and build gates](docs/agent-guides/architecture.md)
- [Component development](docs/agent-guides/components.md)
- [Tokens and theming](docs/agent-guides/tokens.md)
- [Testing](docs/agent-guides/testing.md)
- [Release workflow](docs/agent-guides/releases.md)
- [Guidance audit: conflicts and removal candidates](docs/agent-guides/audit.md)
- [Storybook story authoring](apps/storybook/AGENTS.md)

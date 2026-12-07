# Guidance audit

## Conflicts and clarification

No direct contradictions were found in the repository's root `CLAUDE.md` guidance. Some statements are qualified exceptions rather than conflicts: V2 is the default target while V1 has maintained exceptions, and the `./tokens` package export intentionally uses a source filename that differs from its export name.

There was no root `AGENTS.md` to refactor; this guide structure was derived from the root `CLAUDE.md` and the existing Storybook `AGENTS.md`. No clarification is currently needed.

## Removal candidates

- **Remove tool/skill routing from repository guidance.** It listed workflows and skills unrelated to repository development and not guaranteed to be available in every agent environment.
- **Do not keep exhaustive component inventories in root guidance.** They are costly to maintain and are easy to discover from the codebase.
- **Avoid repeating generic advice** such as “write high-quality code” or instructions already enforced by lint, formatting, build checks, or hooks.
- **Keep release procedures and native-device caveats out of the always-loaded root file.** They are retained in task-specific guides and linked operational documentation.

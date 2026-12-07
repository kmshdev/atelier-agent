# Release workflow

The documented branch flow is `feature branch → dev → staging → main`. CI runs for pushes and pull requests to `dev` and `main`, not `staging`.

Releases are manual:

1. From `staging`, confirm `create-beta-release` and `publish-npm` to publish the beta dist-tag.
2. From `main`, confirm `promote-to-stable` and `publish-npm` to publish the latest dist-tag.

`publish-npm.yml` uses npm Trusted Publishing (OIDC). Its filename is registered with npm; renaming it can break publishing. See `docs/RELEASE_WORKFLOW.md` for the operational details.

Commit messages use conventional types (`build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`); the commit hook enforces lowercase types and an 82-character header limit.

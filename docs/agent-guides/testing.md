# Testing

Tests live in `packages/blend/__tests__/`, outside the library source, and mirror component directories.

## Commands

- Full Blend suite once: `pnpm test:blend:run`.
- Coverage suite used by CI: `pnpm test:blend:coverage`.
- Accessibility suites: `pnpm test:a11y`.
- Single test file: `cd packages/blend && pnpm vitest run __tests__/components/Button/Button.test.tsx`.

## Test conventions

- Import `render` from `__tests__/test-utils`, not directly from `@testing-library/react`. It supplies the theme wrapper and configured `user`.
- Put jest-axe tests in `<Component>.accessibility.test.tsx`; include “accessibility” or “Accessibility” in the test/describe name because the command selects by name.
- Vitest setup mocks browser observers, `matchMedia`, `window.scrollTo`, and `CSS.supports`.
- Performance tests are a separate project and run sequentially after unit tests. Use environment-aware thresholds from `test-utils/performance.ts`.
- CodeEditorV2 tests should reuse `__tests__/mocks/monaco-editor-react.tsx`; they test wrapper behavior, not Monaco internals.

See `packages/blend/__tests__/TESTING_GUIDE.md` and RFC 0002 for the complete testing standards.

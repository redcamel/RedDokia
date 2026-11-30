# Contributing to RedDokia

Thank you for your interest in contributing to **RedDokia**!

## Development Setup

```bash
git clone https://github.com/redcamel/RedDokia.git
cd RedDokia
npm install
```

## Useful Commands

- **Run dev server (landing & playground)**: `npm run dev`
- **Type check**: `npx tsc --noEmit`
- **Run unit tests (Vitest)**: `npx vitest run`
- **Run E2E tests (Playwright)**: `npx playwright test`
- **Full production build (Core + Pages + Docs)**: `npm run build`

## Engineering Guidelines

- **Zero Runtime Dependencies**: Do not add runtime dependencies to `package.json#dependencies`.
- **Zero-Unmount Invariant**: Preserve the single flattened view host architecture so view DOM nodes and GPU/editor contexts are never unmounted across splits, drawers, floating windows, or OS pop-outs.
- **Hot-Path Performance**: Avoid unnecessary per-frame object/array/closure allocations in layout, drag, and sash resize hot paths.
- **Scoped CSS**: Keep all styles scoped under `.rd-*` tokens with no external CSS framework dependencies.

## Submitting a Pull Request

1. Fork the repository and create a feature/fix branch from `main`.
2. Add or update unit tests under `tests/unit/` for behavioral changes.
3. Verify `npx tsc --noEmit`, `npx vitest run`, and `npm run build` all pass locally.
4. Open a Pull Request describing the change and referencing any related issue.

## Questions & Ideas

For general questions, usage tips, or showcase ideas, please use [GitHub Discussions](https://github.com/redcamel/RedDokia/discussions).

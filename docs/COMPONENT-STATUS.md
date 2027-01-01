# BAAB UI Component Status

This document distinguishes source implementation from verified behavior and release readiness. A component is not release-ready merely because source code exists.

## Current verified baseline

| Area | Current status | Remaining verification |
|---|---|---|
| Foundation: Provider, Theme, Tokens, Localization | Implemented; BAAB-owned theme contract and public API boundary CI passed | Cross-component behavior, browser and accessibility verification |
| Forms P0: Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Source implementations exist; public props are BAAB-owned and CI-checked | Full behavioral coverage and browser/accessibility verification |
| Display/layout P0: Card, Display, Layout, List, Loading, Progress, Banner, Snackbar | Source implementations exist; public props are BAAB-owned and CI-checked | Responsive behavior and accessibility audit |
| Navigation/data P1: Table, Pagination, DataGrid, TreeView, Autocomplete, Menu, Tabs, Stepper, Accordion | Source implementations exist; public API boundary and clean consumer checks passed | Interaction and workflow verification |
| Files/chat P1: FileUpload, FileList, ChatMessage | Source implementations exist | Public API, upload/chat workflows and browser verification |
| Date/time P1: DatePicker, TimePicker, DateRangePicker | MUI X is isolated in private adapters; BAAB-owned props are CI-checked | Jalali/Gregorian behavior and serialization audit |
| CMS authoring P2: Rich Text Editor, Charts, Kanban, Scheduler | Not implemented | Required for planned 1.0 scope |
| CMS builder P2: Block canvas/registry, navigator, inspector, responsive preview, undo/redo | Not implemented | Required UI primitives for planned 1.0 scope |
| CMS media P1: Media picker, asset browser, image/video preview, crop/focal point | Not implemented | Confirm final scope against CMS workflows |

## Playground and deployment

- The single-page Playground is published: https://baabiran.github.io/baab-ui/
- Persian name-field digit handling was fixed and merged.
- Checkbox/Switch fixes from earlier merged work must be retained; do not reintroduce regressions.
- The latest green-brand commit `040a0d181f34c7c22ef7f7e48f4e46e9ca920f2a` passed CI and GitHub Pages deployment.
- Online publication/build success does not constitute owner browser acceptance or full accessibility verification.

## MUI boundary — PR #8 implementation status

The following changes are implemented on the PR branch:

- `packages/core/src/adapters/mui/index.ts` now exports an explicit allowlist rather than the full `@mui/material` surface.
- MUI Material and MUI X are now private runtime dependencies of BAAB UI; consumers no longer declare them as peer dependencies.
- Public component props are being converted to BAAB-owned contracts in PR #8; CI declaration checks now enforce that MUI types do not leak.
- Date picker, data grid and tree view imports have been moved into private adapter files in PR #8.
- Playground examples no longer use MUI-specific props such as `sx`; they use the BAAB-owned API and standard HTML attributes.
- PR #8 adds automated source/declaration/peer-dependency checks and a clean consumer install + TypeScript fixture; CI passed on commit `cead2f485a9632e029c9f5b4749bf0b48cd2684c`.

**PR #8 implementation:** MUI/MUI X are private runtime implementation dependencies; only allowlisted files under `src/adapters/mui/` import them. Public declarations are scanned and the clean consumer fixture passes without direct MUI declarations. Consumers must not import MUI or encounter MUI-specific public types/props/events.

**Automated validation:** CI passed on latest PR head `136581513e81c6d3b09b2014f258ee10f54953d7`, including 58 unit tests and the clean consumer install/typecheck. Chromium browser checks also passed for page load, text entry, checkbox interaction, locale switching, RTL/LTR state, AppBar positioning and Dialog open/close.

**Version policy:** Complete removal of MUI from dependencies/source/build/runtime is a version 2.0 objective, not a 1.0 release blocker.

## Required release gates

1. No `@mui/*` types or imports in public TypeScript declarations.
2. No MUI-specific props, events or types in BAAB public API or Playground.
3. Only explicitly allowlisted private adapter files may import MUI/MUI X.
4. A clean consumer fixture uses BAAB UI without declaring/importing MUI directly.
5. MUI boundary checks run in CI and fail on violations.
6. Each in-scope component has relevant docs, Playground example and automated tests.
7. Browser E2E and accessibility checks pass for reference workflows.
8. Package installation/build works outside the monorepo.

## Status semantics

- **Implemented:** source code exists.
- **Unverified:** behavior, browser workflow or accessibility is not fully verified.
- **Not implemented:** no source implementation exists.
- **Release-ready:** all applicable API, tests, docs, browser, accessibility and owner-review gates are complete.

PR #8 has passed automated CI and its initial Chromium browser checks. Owner review, manual browser acceptance and broader accessibility verification remain pending. No component group is declared fully release-ready.

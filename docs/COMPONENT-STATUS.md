# BAAB UI Component Status

This document distinguishes source implementation from verified behavior and release readiness. A component is not release-ready merely because source code exists.

## Current verified baseline

| Area | Current status | Remaining verification |
|---|---|---|
| Foundation: Provider, Theme, Tokens, Localization | Implemented | Full API and cross-component behavior audit |
| Forms P0: Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Source implementations exist | BAAB-owned public API audit, behavioral coverage and browser/accessibility verification |
| Display/layout P0: Card, Display, Layout, List, Loading, Progress, Banner, Snackbar | Source implementations exist | API, responsive and accessibility audit |
| Navigation/data P1: Table, Pagination, DataGrid, TreeView, Autocomplete, Menu, Tabs, Stepper, Accordion | Source implementations exist | MUI leakage, interaction and workflow verification |
| Files/chat P1: FileUpload, FileList, ChatMessage | Source implementations exist | Public API, upload/chat workflows and browser verification |
| Date/time P1: DatePicker, TimePicker, DateRangePicker | Source implementations exist | MUI X isolation, Jalali/Gregorian behavior and serialization audit |
| CMS authoring P2: Rich Text Editor, Charts, Kanban, Scheduler | Not implemented | Required for planned 1.0 scope |
| CMS builder P2: Block canvas/registry, navigator, inspector, responsive preview, undo/redo | Not implemented | Required UI primitives for planned 1.0 scope |
| CMS media P1: Media picker, asset browser, image/video preview, crop/focal point | Not implemented | Confirm final scope against CMS workflows |

## Playground and deployment

- The single-page Playground is published: https://baabiran.github.io/baab-ui/
- Persian name-field digit handling was fixed and merged.
- Checkbox/Switch fixes from earlier merged work must be retained; do not reintroduce regressions.
- The latest green-brand commit `040a0d181f34c7c22ef7f7e48f4e46e9ca920f2a` passed CI and GitHub Pages deployment.
- Online publication/build success does not constitute owner browser acceptance or full accessibility verification.

## MUI boundary — current known gaps

The current audit baseline identified the following issues; re-check each against current master before changing code:

- `packages/core/src/adapters/mui/index.ts` re-exports the complete `@mui/material` surface.
- MUI Material and MUI X packages were exposed as peer dependencies in the audited package configuration.
- Some public component types derive from MUI types.
- Date picker, data grid and tree view have direct MUI X imports outside a single private adapter boundary.
- Playground examples previously used MUI-specific props such as `sx`.
- Explicit automated MUI boundary tests and a clean consumer fixture were not present in the audited baseline.

**Version policy:** MUI/MUI X may remain private runtime implementation dependencies for version 1.0. Consumers must not install MUI, import MUI, or encounter MUI-specific public types/props/events. Complete removal of MUI from dependencies/source/build/runtime is a version 2.0 objective, not a 1.0 release blocker.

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

No component group is declared fully release-ready in this status baseline.

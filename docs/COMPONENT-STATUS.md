# BAAB UI Component Status

This document distinguishes source implementation from verified behavior and release readiness. A component is not release-ready merely because source code exists.

## Current verified baseline

| Area | Current status | Remaining verification |
|---|---|---|
| Foundation: Provider, Theme, Tokens, Localization | Implemented; BAAB-owned theme contract and public API boundary CI passed | Cross-component behavior, browser and accessibility verification |
| Forms P0: Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Source implementations exist; public props are BAAB-owned and CI-checked | Full behavioral coverage and browser/accessibility verification |
| Display/layout P0: Card, Display, Layout, List, Loading, Progress, Banner, Snackbar | Source implementations exist; public props are BAAB-owned and CI-checked | Responsive behavior and accessibility audit |
| Navigation/data P1: Table, Pagination, DataGrid, TreeView, Autocomplete, Menu, Tabs, Stepper, Accordion | Source implementations exist; public API boundary and clean consumer checks passed | Interaction and workflow verification |
| Files/chat P1: FileUpload, FileList, ChatMessage | Source implementations exist; BAABUI-003-B adds AssetBrowser, MediaPicker and MediaPreview | Upload integration, selection workflows, browser and accessibility verification |
| Date/time P1: DatePicker, TimePicker, DateRangePicker | MUI X is isolated in private adapters; BAAB-owned props are CI-checked | Jalali/Gregorian behavior and serialization audit |
| CMS authoring P2: Rich Text Editor, Charts, Kanban, Scheduler | Rich Text Editor foundation implemented in BAABUI-003-C; Charts, Kanban and Scheduler not implemented | Editor browser/accessibility verification and advanced authoring workflows remain; other specialist components are pending |
| CMS builder P2: Block canvas/registry, navigator, inspector, responsive preview, undo/redo | Not implemented | Required UI primitives for planned 1.0 scope |
| CMS media P1: Media picker, asset browser, image/video/audio preview | Initial source and Playground demo implemented in BAABUI-003-B; tests/build and browser acceptance pending | Add asset metadata/detail states and evaluate crop/focal point only when CMS workflow requires it | Partial / unverified |

## Playground and deployment

- The single-page Playground is published: https://baabiran.github.io/baab-ui/
- Persian name-field digit handling was fixed and merged.
- Checkbox/Switch fixes from earlier merged work must be retained; do not reintroduce regressions.
- The latest green-brand commit `040a0d181f34c7c22ef7f7e48f4e46e9ca920f2a` passed CI and GitHub Pages deployment.
- Online publication/build success does not constitute owner browser acceptance or full accessibility verification.

## MUI boundary — merged baseline

BAABUI-002 is merged in master at commit `493110482632f00b1969b41ceb33224a0f6aa99f`.

- MUI Material and MUI X imports are isolated behind private adapter files.
- Consumer-facing public contracts are BAAB-owned; MUI is not a peer dependency.
- CI enforces the public API boundary and checks a clean consumer installation.
- MUI runtime removal remains a BAAB UI 2.0 objective, not a 1.0 release blocker.

## Inventory status — BAABUI-003

The current source inventory below is a source-level baseline, not a claim of behavioral or release readiness.

| Capability group | Current source baseline | Gap / next action | Status |
|---|---|---|---|
| Foundation, theme, locale, tokens | Provider, theme, tokens and localization exist | Cross-component locale, theme and responsive audit | Implemented / unverified |
| Forms | Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Audit PasswordField, multi-select, CheckboxGroup, SearchField, Slider, validation summary and consistent readOnly/required states | Partial |
| Layout and display | Card, Display, Layout, List, Loading, Progress, Banner, Snackbar | Audit Container/Stack/Grid/Divider/Spacer, Avatar/Badge/Chip/Status, Skeleton, EmptyState, responsive layout | Partial |
| Navigation and overlays | Tabs, Menu, Stepper, Accordion, Dialog and Tooltip usage | Audit AppLayout, Header, Sidebar/Drawer, Breadcrumbs, Popover, ConfirmDialog, Alert/Toast and keyboard/focus behavior | Partial |
| Data management | Table, Pagination, Autocomplete, TreeView, DataGrid | Audit column actions, sorting/filtering, selection, empty/error states, export and responsive behavior | Implemented / unverified |
| Files and media | FileUpload, FileList | Asset browser/media picker, preview, crop/focal point, upload progress and failure/retry states | Partial |
| AI and conversation | ChatMessage | Conversation list, ChatInput/PromptInput, streaming/typing, source/citation item, retry/copy and empty/error states | Partial |
| Date/time | DatePicker, TimePicker, DateRangePicker | Verify Jalali/Gregorian parsing, display, serialization, week start and timezone contract | Implemented / unverified |
| Identity UI patterns | Existing form primitives | Login/Register/Forgot/Reset/OTP composition patterns; identity logic stays outside UI | Not inventoried |
| Rich Text Editor | `BaabRichTextEditor`, controlled HTML contract, toolbar, extension callbacks, media insertion hook and HTML allowlist sanitizer | Browser behavior, paste edge cases, keyboard/accessibility and cross-browser verification; server-side sanitization remains consumer responsibility | Implemented / unverified |
| Charts | None identified in source baseline | Accessible data contract, supported chart types, responsive/RTL labels, optional engine | Not implemented |
| Kanban | None identified in source baseline | Board/column/card, ordering, keyboard move actions and drag/drop | Not implemented |
| Scheduler | None identified in source baseline | Month/week/day/agenda, timezone, recurring event contract, Jalali/Gregorian | Not implemented |
| Page Builder primitives | None identified in source baseline | Block registry/canvas, navigator, inspector, preview, reorder and undo/redo | Not implemented |

Status meanings:
- **Implemented / unverified:** source exists; behavioral, browser or accessibility verification remains.
- **Partial:** some primitives exist, but required workflows/capabilities are missing or not yet confirmed.
- **Not implemented:** no implementation identified in the audited baseline.
- **Release-ready:** only after API, tests, docs, Playground, browser and accessibility gates pass.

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


## BAABUI-003-C — Rich Text Editor foundation

- Public component: `BaabRichTextEditor`, exported from the core entry point.
- Supports controlled/uncontrolled HTML, formatting, headings, lists, links, basic table insertion, undo/redo, optional media insertion and consumer-defined toolbar extensions.
- Locale-aware Persian/English labels and RTL/LTR direction are wired to `BAABProvider`.
- Pasted and inserted HTML passes through a strict allowlist sanitizer. This is defense-in-depth for the editing surface, not a replacement for server-side validation and sanitization.
- No additional runtime dependency was added. The BAAB-owned API leaves room to replace the browser editing engine later.
- Playground demo and unit tests are included. CI and browser verification are pending.

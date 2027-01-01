# BAAB UI Component Status

Status is intentionally conservative. "Implemented" means source code exists; it does not mean MUI-independent, browser-verified, accessible or release-ready.

| Group | Components | Source status | 1.0 status |
|---|---|---|---|
| Foundation | Provider, Theme, Tokens, Localization | Implemented | Audit and tests pending |
| Forms P0 | Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Implemented | MUI API leakage and full behavior audit pending |
| Display/layout P0 | Card, Display, Layout, List, Loading, Progress, Banner, Snackbar | Implemented | API, responsive and accessibility audit pending |
| Navigation/data P1 | Table, Pagination, DataGrid, TreeView, Autocomplete, Menu, Tabs, Stepper, Accordion | Implemented | MUI type/prop leakage; workflow verification pending |
| Files/chat P1 | FileUpload, FileList, ChatMessage | Implemented | API and browser workflow audit pending |
| Date/time P1 | DatePicker, TimePicker, DateRangePicker | Implemented | Direct MUI X imports/types; locale and serialization audit pending |
| CMS authoring P2 | Rich Text Editor, Charts, Kanban, Scheduler | Not implemented | Required for 1.0 |
| CMS builder P2 | Block canvas/registry, block navigator, inspector, responsive preview, undo/redo | Not implemented | Required UI primitives for 1.0 |
| CMS media P1 | Media picker, asset browser, image/video preview, crop/focal point | Not implemented | Scope to validate against CMS workflow |

## Confirmed MUI boundary findings (current source)
- `packages/core/src/adapters/mui/index.ts` re-exports the complete `@mui/material` surface.
- `packages/core/package.json` currently exposes MUI Material and MUI X packages as peer dependencies.
- Public component types derive from MUI types, including Button (`ComponentProps<typeof MuiButton>`), DatePicker/TimePicker and DataGrid props.
- Date picker, data grid and tree view directly import MUI X packages rather than going through one private adapter.
- Playground currently uses MUI-specific props such as `sx`; this means the demo itself is not yet a BAAB-only consumer.
- Existing CI runs typecheck, Vitest, build, entry-point smoke imports and Playground build, but no explicit MUI boundary test or browser E2E workflow is configured.
- Inspected CI workflow has no Playground deployment step; online preview hosting/URL remains to be configured or verified.

## Required release gates
1. No `@mui/*` imports/types in public `.d.ts` declarations.
2. No MUI-specific props/events/types in BAAB public API or Playground.
3. Only explicitly allowlisted private adapter files may import MUI/MUI X.
4. A clean consumer fixture must use BAAB UI without declaring/importing MUI directly.
5. MUI boundary checks run in CI and fail on violations.
6. All component rows have docs, Playground examples and relevant automated tests.
7. Browser E2E and accessibility checks pass for the reference workflows.

## Status semantics
- **Implemented:** source code exists.
- **MUI-coupled:** public types/props or consumer dependencies expose MUI.
- **Unverified:** browser/accessibility/product workflow not fully checked.
- **Not implemented:** no source implementation exists.
- **Release-ready:** all applicable gates, tests, docs and owner review are complete.

No component is marked Release-ready at this audit baseline.


## Confirmed version architecture decision
- **1.0:** MUI/MUI X may remain as private internal runtime dependencies behind the allowlisted adapter. Consumers must not install MUI or see MUI-specific public types, props, events or imports. Internal dependencies are managed by BAAB UI, not exposed as consumer peer dependencies.
- **2.0:** complete removal of MUI/MUI X from dependencies, source, build and runtime is a planned architectural milestone after 1.0. Public API compatibility should be preserved wherever practical.
- The 1.0 MUI boundary tests enforce consumer independence and adapter isolation; they must not incorrectly fail merely because the private adapter still uses MUI.

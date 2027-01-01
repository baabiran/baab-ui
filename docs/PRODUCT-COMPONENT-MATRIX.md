# BAAB UI 1.0 — Product Component Matrix & Audit

> Status: audited planning baseline; implementation and release readiness are not implied.
> Source of truth: `BAAB_IRAN_MASTER_PLAN.md` §3.4–3.5 and the current repositories listed below.

## 1. Goal

BAAB UI 1.0 is the reusable React + TypeScript design system and component library for future BAAB products, with a complete, documented and tested component set. The library must remain product-agnostic: CMS page/content rules, ERP business rules, pharmacy workflows and permission policies belong to their products, not to the UI core.

The 1.0 scope includes the general-purpose components required by the current product plans and the specialist CMS authoring components explicitly requested by the product owner: Rich Text Editor, Charts, Kanban and Scheduler.

## 2. Product evidence and adoption boundary

| Product | Repository / current state | UI needs informing this inventory | Adoption decision |
|---|---|---|---|
| BAAB IRAN Website | `baabiran/baabiran-website`; Vue 3 + Quasar; public site, contact form and demo customer panel | marketing surfaces, cards, navigation, forms, validation, feedback, responsive layout, customer dashboard patterns | BAAB UI is React-only. Do not rewrite the existing Vue/Quasar website solely to adopt it. Future React products/templates may reuse the primitives. |
| BAAB ONE | `baabiran/baab-one`; Vue 3 + Quasar; auth/RBAC, dashboard, document management, AI chat, users, settings, audit | app shell, navigation, forms, tables/data grids, filtering/search, pagination, file upload/list/preview, dialogs, notifications, tabs, chat, tree/navigation, status and progress | Use as a requirements source; no forced Vue migration. Future React modules can consume BAAB UI. |
| Pharmacy Platform | `baabiran/pharmacy-platform`; Vue 3 + Quasar; jobs, pharmacy listings, search/filter, auth, shifts (currently partly placeholder) | job/pharmacy cards, search and multi-filter forms, listing/table patterns, pagination, profile/avatar, date/time and shift calendar/scheduler, status chips, responsive layouts | Use as a requirements source; no forced Vue migration. |
| BAAB CMS + Page Builder | Future independent React product; not implemented yet | admin shell, page/block editing, rich text, media library, structured blocks, preview, version history, publish workflow, SEO fields, charts, Kanban and Scheduler | Primary consumer for advanced authoring and content-management components. |
| Future BAAB templates / standalone React apps | Planned commercial templates | dashboards, CRM/ERP/admin patterns, responsive navigation, data visualization and common workflows | Must consume public BAAB APIs without importing MUI. Templates remain separate from Core. |

## 3. Component catalogue for 1.0

Priority: **P0** = foundation / required by multiple products; **P1** = required product workflow; **P2** = specialist CMS or advanced workflow. Every item must have a documented API, states, Playground example and automated tests before it is marked complete.

### 3.1 Foundations, layout and visual language — P0
- Provider / locale / direction / theme / design tokens
- Typography, icon contract, link, Button, IconButton
- Container, Box, Stack, Grid, Divider, Spacer
- Surface / Paper / Card, responsive app shell and page layout
- Avatar, Badge, Chip, Status, Tooltip
- Loading indicator, Skeleton, Progress, Empty State

### 3.2 Forms and input — P0
- Form, FormField, Label, HelperText, ErrorMessage, validation summary
- TextField, Textarea, NumberField, PasswordField
- Select, multi-select, Autocomplete / async autocomplete, SearchField
- Checkbox, CheckboxGroup, RadioGroup, Switch, Slider
- DatePicker, TimePicker, DateRangePicker
- FileUpload / Dropzone, FileList / attachment item
- Shared validation, required/disabled/readOnly/loading/error states, controlled and uncontrolled modes

### 3.3 Data display and management — P0/P1
- Table, DataGrid, column definitions, row actions and selection
- Sorting, filtering, pagination, empty/loading/error states
- TreeView, List, ListItem, Menu / ContextMenu
- Statistic / KPI, key-value display, status and metadata display
- Export affordances and column visibility where justified by product workflows

### 3.4 Navigation and application workflows — P0/P1
- AppLayout, Header, Sidebar / Drawer, responsive navigation
- Tabs, Breadcrumbs, Stepper, Accordion
- Dialog, ConfirmDialog, Popover, Tooltip
- Alert / Banner, Snackbar / Toast
- Progress / loading states, command/search entry point if product evidence requires it

### 3.5 Files, media and content — P1
- FileUpload, FileList, attachment preview
- Media picker / asset browser, image and video preview
- Image crop / focal point control if required by CMS authoring
- Content metadata fields and reusable SEO form primitives
- Page outline / block navigator and block inspector for CMS

### 3.6 AI and conversation — P1
- ChatMessage, Conversation / MessageList
- ChatInput / PromptInput, streaming / typing indicator
- Source / citation item and copy action
- Error, retry and empty states
- Keep provider, model, RAG, permissions and business logic outside the UI package

### 3.7 CMS authoring and specialist components — P2, included in 1.0
- **Rich Text Editor:** editable document surface, toolbar, headings, lists, links, tables, inline formatting, undo/redo, paste sanitization, keyboard support, RTL/LTR, Persian text, image/media insertion and controlled value contract. Define extension/plugin API; do not execute untrusted HTML.
- **Charts:** shared chart container and accessible data contract; line, area, bar, stacked bar, pie/donut and optionally scatter; legends, tooltip, empty/loading/error, responsive sizing, RTL labels, Persian digits, export only if justified. Heavy chart engine must be an optional entry point/dependency.
- **Kanban:** board, column, card, drag/drop, keyboard-accessible move actions, ordering, swimlanes/filters as needed, loading/empty states. Product-specific task/status rules stay outside Core.
- **Scheduler / Calendar:** month/week/day/agenda views, event rendering, create/edit interaction hooks, drag/resize, time zones, locale/week start, Jalali/Gregorian strategy, recurring-event contract and optional resource lanes. Keep domain rules and persistence outside Core.
- **Page Builder primitives:** block registry contract, block canvas, insert/move/reorder, selection, inspector panel, responsive preview, undo/redo and safe rendering boundaries. These are UI primitives, not a full CMS runtime or page schema engine.

### 3.8 Cross-cutting quality for every component
- Persian-first defaults: fa, RTL, Persian digits, Jalali calendar; English: en, LTR, Latin digits, Gregorian calendar.
- Accessible names, semantic HTML, keyboard operation, focus management and ARIA only where appropriate.
- Responsive behavior and no layout overflow at supported viewport sizes.
- Controlled/uncontrolled contracts, stable callbacks, clear value serialization.
- All visible states demonstrated in Playground and covered by relevant tests.

### 3.9 Shared identity and authentication UI patterns
- Shared visual patterns required by BAAB products: Login, Register, Forgot Password, Reset Password and OTP Verification.
- These are UI patterns/components only. Authentication policy, password hashing, OTP delivery, session lifecycle, rate limits and authorization remain in the product Identity & Access module/service.
- The consumer supplies enabled login modes (`password`, `sms_otp`, `both`) and independent registration phone-verification settings; BAAB UI does not hardcode these policies.

## 4. Existing component inventory (repository audit)

The current source tree contains these component implementations or entry points:

- Foundation/forms: Provider, Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form.
- Display/layout: Card, Display, Layout, List, Loading, Progress, Banner, Snackbar, Tabs, Menu.
- Data/navigation: Table, Pagination, Autocomplete, TreeView, DataGrid, Stepper, Accordion.
- Files/conversation: FileUpload, FileList, ChatMessage.
- Date/time: DatePicker, TimePicker, DateRangePicker.

The inventory is broader than the first Phase 2 inventory, but does **not** yet cover the CMS specialist components: Rich Text Editor, Charts, Kanban, Scheduler, media library/asset picker, block editor canvas, version history/diff and page outline/inspector.

## 5. Implementation sequence and component boundaries

The inventory is delivered in reviewable stages. This is an implementation order, not a claim that all items are already implemented.

| Stage | Scope | Main deliverables | Dependencies / guardrails |
|---|---|---|---|
| 003-A | Inventory and scope | Traceability matrix, status classification, API outlines, test/demo plan | No runtime dependency changes; owner review required |
| 003-B | Media/files | Asset browser, media picker, preview, upload/list states | File bytes, storage, authorization and persistence remain consumer-owned |
| 003-C | Rich Text Editor | Editor surface, toolbar, formatting, controlled value, extension contract | Sanitization and safe rendering; engine/license review; optional entry point |
| 003-D | Charts | Chart container and BAAB data/series contract | Accessible summaries; optional engine/dependency |
| 003-E | Kanban | Board, columns, cards, reorder and keyboard move | Task/status policy and persistence remain product-owned |
| 003-F | Scheduler | Calendar views, event renderers and interaction callbacks | Timezone, locale and Jalali/Gregorian contracts; no scheduling business rules |
| 003-G | Page Builder primitives | Registry, canvas, navigator, inspector, viewport, undo/redo | No CMS schema, renderer runtime, publishing or persistence engine in Core |

#### BAABUI-003-B media delivery contract\n- `BaabMediaAsset` is consumer-supplied metadata; the library does not own storage, upload transport, authorization, deletion or persistence.\n- `BaabAssetBrowser` provides search, kind filters, selection and optional preview callbacks.\n- `BaabMediaPicker` is a controlled dialog with single/multiple selection and confirmation callbacks.\n- `BaabMediaPreview` renders image, video, audio and a safe document fallback; it does not execute or embed arbitrary document content.\n- Crop/focal-point editing is deferred until a confirmed CMS workflow justifies its API and dependency cost.\n\n### Cross-cutting implementation rules
- Audit existing primitives before adding a second component with overlapping responsibility.
- Public APIs must be BAAB-owned and must not expose MUI types or props.
- Heavy engines must be imported through optional entry points so the core entry point stays lean.
- Dependency decisions require license, maintenance, security, bundle-size, accessibility and RTL review.
- Every implementation stage includes Persian/English Playground demos, unit/integration tests and honest status updates.
- Do not introduce commercial Pro/Premium packages without valid license and explicit approval.

## 6. MUI boundary audit — baseline findings

The product owner has confirmed the version strategy: **1.0 keeps MUI/MUI X as a private internal implementation engine; 2.0 targets complete removal of MUI runtime and development dependencies.** For 1.0, the public API and consumer experience must be fully BAAB-owned: consumers must not install, import, type against or configure MUI. MUI is permitted only behind a narrow, replaceable private adapter. This is an explicit staged decision, not an accidental limitation.

Observed from the current repository:
1. `packages/core/src/adapters/mui/index.ts` re-exports all of `@mui/material`; this is an internal adapter boundary, but it is very broad.
2. `packages/core/package.json` currently declares MUI Material and MUI X packages as peer dependencies. A consumer must therefore know/install MUI packages; this violates the desired consumer experience.
3. Components derive public props from MUI types (for example `ComponentProps<typeof MuiButton>`, `DatePickerProps`, `TimePickerProps`, `DataGridProps`). These leak MUI-specific API into BAAB declarations.
4. Date picker, data grid and tree view source files import MUI X directly instead of routing all implementation access through a private adapter boundary.
5. Playground uses MUI-specific props such as `sx` and MUI input prop shapes; these are evidence of public API leakage.
6. CI currently runs typecheck, Vitest, build, Node entry-point smoke checks and Playground build, but no dedicated MUI boundary/type-contract test or browser E2E suite is configured.
7. The current CI workflow builds Playground but no deployment step is visible in the inspected workflow. A stable online preview deployment must be configured/verified separately.

### Required MUI boundary tests (release blockers)
- Public declaration scan: generated `dist/**/*.d.ts` must not expose `@mui/*`, MUI namespaces, MUI component prop types or MUI-specific callback signatures.
- Public source scan: only allowlisted private adapter files may import `@mui/*`; MUI X direct imports from components are forbidden.
- Consumer fixture: a clean React + TypeScript app imports and uses BAAB components without importing MUI or referring to MUI types/props.
- Package contract: consumer-facing peer dependencies must not require `@mui/*`; runtime dependencies required by the private adapter must be managed by BAAB UI itself.
- Playground scan: no direct MUI imports, `sx`, `InputProps`, `slotProps` or other MUI-only contracts in demo code.
- Adapter allowlist test: only explicitly listed internal adapter modules may reference MUI.
- Fail CI on any boundary violation; do not suppress failures with broad exclusions.

## 6. 1.0 completion gate

BAAB UI 1.0 is not complete until:
- All P0/P1 items and the four requested CMS specialist components (Rich Text Editor, Charts, Kanban, Scheduler) are implemented to their approved scope.
- CMS Page Builder primitives are implemented to the level needed by the CMS consumer, while CMS runtime, backend, schemas and product workflows remain outside Core.
- All current components pass MUI boundary tests and their public API is BAAB-owned.
- Persian/English, RTL/LTR, digits and calendar contracts are verified.
- Every component has Playground demos, documentation and automated tests.
- Browser E2E/accessibility checks pass for reference workflows.
- A clean external consumer fixture installs and builds successfully.
- CI, package/release workflow, licensing and dependency notices are complete.
- A stable online Playground preview is available for owner review.

## 7. Explicitly outside Core 1.0
- CMS backend, content database, tenant isolation, permissions and publishing business rules.
- Product-specific CRM/ERP/HR/pharmacy workflows and persistence.
- Marketplace, third-party extension marketplace and large commercial template catalogue.
- Full rewrite of existing Vue/Quasar products.
- Zero-MUI runtime implementation is explicitly deferred to BAAB UI 2.0; 1.0 requires a MUI-free public API/consumer experience and a private replaceable adapter.


## BAABUI-003-C — Rich Text Editor contract

- Component: `BaabRichTextEditor`; public import: `@baab/ui-core`.
- Value format: sanitized HTML string; supports controlled `value/onChange` and uncontrolled `defaultValue`.
- Editing surface: inline formatting, headings, ordered/unordered lists, blockquote, links, basic table insertion, undo/redo.
- Extension contract: consumer-provided toolbar actions receive BAAB editor methods (`focus`, `getHTML`, `getText`, `insertHTML`, `insertImage`).
- Media contract: consumer supplies the media picker and selected asset URL; the editor does not upload or store assets.
- Security: strict element/attribute/URL allowlist on paste and programmatic insertion; the product backend must sanitize again before storing or rendering untrusted content.
- Locale: Persian-first RTL and English LTR derive from `BAABProvider`.
- Dependency decision: no new runtime package in this foundation; preserve a BAAB-owned API so the editing engine can be replaced without changing consumer contracts.
- Verification: unit tests and Playground demo are included; browser and accessibility acceptance remain outstanding.

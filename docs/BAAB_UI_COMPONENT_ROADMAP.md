# BAAB UI Component Roadmap

> Status: Proposed roadmap — pending review  
> Scope: Prioritize BAAB UI based on the actual needs of BAAB IRAN products, not on the goal of recreating a general-purpose component library.

## 1. Purpose and product scope

BAAB UI is the shared, Persian-first React design system for future React-based BAAB applications. Its public API, design tokens, localization behavior, and architecture must remain BAAB-owned. MUI is currently an implementation adapter only; application code must not depend directly on MUI APIs.

The current product references are:

- **BAAB IRAN Website:** public pages, contact and inquiry forms, product/service presentation, and future customer-facing areas.
- **BAAB ONE:** enterprise document management and administration, users and units, RBAC, settings, AI configuration, and document workflows.
- **Pharmacy Platform:** job discovery, province/city/category search, job listings, authentication, job posting, and shift-related workflows.

The existing Vue/Quasar applications are reference products and remain read-only for this roadmap. BAAB UI does not imply an immediate rewrite of those applications.

## 2. Priority definitions

- **P0 — Foundation:** required to build reliable forms and basic product screens. Stabilize and verify these before expanding the library.
- **P1 — Product workflows:** required for the first useful admin, listing, and dashboard experiences.
- **P2 — Specialized workflows:** needed for advanced document, calendar, and enterprise interactions.
- **Later / evaluate:** useful only when a concrete product requirement justifies the cost.

A component is not complete merely because it compiles or has a shallow render test. It must meet its acceptance criteria, have behavioral tests, and pass browser verification in the Playground.

## 3. P0 — Foundation and essential controls

| Component / capability | Product need | Acceptance criteria |
|---|---|---|
| Theme, design tokens, typography | All products | BAAB-owned tokens and typography API; Vazirmatn; no consumer imports of MUI |
| BAABProvider and localization | All products | Persian default: fa, RTL, Persian digits, Jalali calendar; English: en, LTR, Latin digits, Gregorian calendar |
| Button | All products | Variants, disabled/loading states, keyboard interaction, accessible name |
| TextField | Website, ONE, Pharmacy | Controlled and uncontrolled modes; text, email, password; labels, helper/error text; locale-aware digits; paste and cursor behavior |
| NumberField | ONE, Pharmacy | Numeric parsing and display; Persian/Latin digit handling; predictable callback value |
| Textarea | Website, ONE | Controlled/uncontrolled behavior, multiline input, labels and validation states |
| Select | All products | Controlled/uncontrolled behavior, keyboard selection, stable value types, RTL/LTR menu and label behavior |
| Checkbox | ONE, Website, Pharmacy | Controlled/uncontrolled behavior; click on box and label; disabled state; boolean callback |
| RadioGroup | ONE, Pharmacy | Controlled/uncontrolled selection, keyboard navigation, accessible labels |
| Switch | ONE | Controlled/uncontrolled behavior; boolean callback; disabled state |
| FormField and Form primitives | All products | Consistent label, description, required, error and validation integration; no duplicated field semantics |

### P0 cross-cutting acceptance gate

- Persian and English locale behavior is verified at component level and in the running Playground.
- RTL/LTR direction, label placement, input alignment, and popover/menu placement are checked in a browser.
- Digit behavior is verified by actually typing and pasting values, not only by testing formatter functions.
- Controlled and uncontrolled behavior is tested for every applicable input.
- Callback payloads and value types are documented and consistent.
- Keyboard operation, focus visibility, disabled/read-only states, and accessible labeling are tested.
- No custom CSS, inline-style workarounds, sx leakage, or DOM hacks are introduced to patch component behavior.
- Build and typecheck pass, and the relevant browser scenarios are manually verified before marking a component as verified.

## 4. P1 — First product workflows

| Component | Product need | Acceptance criteria |
|---|---|---|
| Card | Website modules/services; Pharmacy job cards; ONE summaries | Composable content and consistent spacing; responsive usage |
| Table | ONE users, roles, documents and audit data | Headers, rows, empty/loading states, selection where needed, responsive overflow |
| Dialog | ONE create/edit/delete and confirmations | Accessible focus management, keyboard close/confirm behavior, predictable controlled state |
| Tabs | ONE settings and workspace sections | Controlled/uncontrolled selection, keyboard navigation |
| Alert / Snackbar | All products | Success, warning, error and info states; accessible announcement |
| Menu / Navigation | Website and ONE | Keyboard operation, active state, RTL/LTR behavior, responsive navigation |
| SearchField | ONE users/documents; Pharmacy job search | Controlled input, clear action, submit behavior, optional debounce owned by consumer |
| Pagination | ONE tables; Pharmacy listings | Stable page/page-size callbacks and boundary states |
| Badge / Chip | Roles, status, categories and filters | Semantic variants and optional dismiss/select behavior |
| Avatar | ONE accounts and user lists | Initials/fallback and accessible alternative text |
| Progress / Loading | File operations and async screens | Determinate/indeterminate states and accessible status |

## 5. P2 — Specialized product capabilities

| Component | Product need | Notes |
|---|---|---|
| Jalali/Gregorian DatePicker | Pharmacy shifts; ONE records and filters | Locale-aware calendar and value contract must be designed before implementation |
| TimePicker | Pharmacy shift scheduling | Coordinate with DatePicker and timezone/value policy |
| DateRangePicker | ONE reports and filtering | Build after DatePicker is stable |
| FileUpload | ONE document workflows | File validation, progress, errors and accessible drop/select interaction |
| FileList / FileItem | ONE document management | File metadata, actions and loading/empty states |
| Drawer | ONE navigation and mobile layouts | Responsive and keyboard accessible |
| Autocomplete | Pharmacy cities; ONE user/entity lookup | Async loading, empty/error states, keyboard selection |
| TreeView | ONE folder hierarchy | Expand/collapse, selection and keyboard behavior |
| Stepper | Multi-step forms and workflows | Only when a real workflow requires it |
| Tooltip | All products | Keyboard/focus support; must not be the only source of essential information |
| Accordion | Long settings and content sections | Accessible expand/collapse |
| DataGrid advanced features | ONE administration | Defer until basic Table proves insufficient; sorting/filtering/selection must be requirement-driven |

## 6. Later / evaluate against real demand

Do not build these preemptively. Revisit only when a product requirement and a clear use case exist:

- Rich text editor
- Charts and advanced data visualization
- Kanban / drag-and-drop boards
- Calendar scheduler
- Command palette
- Complex nested menus
- Advanced tree data grid
- Template builder and page builder

## 7. Recommended implementation sequence

1. **Audit and stabilize the current P0 implementation.** Do not add new components while basic Playground controls are failing.
2. **Close P0 behavioral gaps.** Add real interaction tests for controlled/uncontrolled fields, digit conversion, checkbox/switch interaction, select value changes, and locale switching.
3. **Run browser acceptance scenarios.** Use the Playground as a verification harness; a passing build is not browser verification.
4. **Freeze the P0 public API.** Document callback contracts, value types, locale defaults, and supported states.
5. **Implement P1 by workflow.** Prefer complete slices (e.g. user-management table + search + pagination + dialog) over disconnected components.
6. **Validate three reference workflows:** website contact/inquiry form; BAAB ONE user/role administration; Pharmacy job search/filter form.
7. **Implement P2 only after a concrete product workflow requires it.**

## 8. Definition of Done

A component may be marked **Verified** only when all applicable items are complete:

- Public API and controlled/uncontrolled contract documented.
- TypeScript and production build pass.
- Unit and behavioral tests cover normal, edge, disabled, and error states.
- RTL and LTR behavior verified where relevant.
- Persian and Latin digit behavior verified where relevant, including typing and paste.
- Keyboard and accessibility behavior checked.
- Browser verification recorded in the component status or a linked issue.
- No unresolved critical defects.

Suggested component status values for future tracking: **Not started**, **In progress**, **Implemented — unverified**, **Verified**, **Deferred**.

## 9. Scope guardrails

- Do not aim to reproduce all of MUI or create a general-purpose framework.
- Do not add a component without a product use case or a clear shared design-system need.
- Keep MUI usage behind the BAAB adapter boundary.
- Avoid custom CSS/inline-style/sx/DOM workarounds for component defects; fix the component API, theme, or adapter architecture.
- Keep the existing Vue/Quasar reference applications unchanged unless a separate migration decision is explicitly approved.
- Keep product development moving: BAAB UI should enable the products, not become a reason to indefinitely pause them.

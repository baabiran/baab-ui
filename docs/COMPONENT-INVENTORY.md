# BAAB UI Component Inventory — Product-wide 1.0 Scope

This inventory supersedes the original Phase 2-only list. Product evidence and audit notes are maintained in `PRODUCT-COMPONENT-MATRIX.md`.

## P0 — Foundation and shared components
- [x] Provider, locale/direction, tokens, theme (implementation exists; audit/verification pending)
- [x] Button, TextField, NumberField, Textarea, Select
- [x] Checkbox, RadioGroup, Switch, FormField, Form
- [x] Card, Layout, List, Loading, Progress, Banner, Snackbar
- [ ] Typography, IconButton, Link, Container, Grid, Stack, Divider, Surface
- [ ] PasswordField, CheckboxGroup, validation summary, shared field states
- [ ] ConfirmDialog, Popover, Breadcrumbs, responsive app shell

## P1 — Product workflows
- [x] Table, Pagination, DataGrid, TreeView, Autocomplete, Menu, Tabs, Stepper, Accordion
- [x] FileUpload, FileList, ChatMessage
- [ ] Sorting/filtering contracts, row actions, column visibility/export where required
- [ ] Media picker/asset browser, image/video preview, attachment preview
- [ ] Conversation/MessageList, PromptInput, streaming indicator, citation/source item
- [ ] Empty/Error states, Skeleton, Status, Statistic/KPI
- [ ] CMS page outline, block navigator, inspector and preview viewport primitives

## P2 — CMS specialist components (required for 1.0)
- [ ] Rich Text Editor (toolbar, formatting, links, lists, tables, undo/redo, sanitized paste, media insertion, RTL/LTR)
- [ ] Charts (line, area, bar, stacked bar, pie/donut; accessible data contract; optional dependency/entry point)
- [ ] Kanban (board, columns, cards, drag/drop, keyboard alternatives, filters/swimlanes as needed)
- [ ] Scheduler (month/week/day/agenda, events, drag/resize, time zones, recurring events contract, Jalali/Gregorian)
- [ ] Page Builder primitives (block registry/canvas, insert/reorder, selection, inspector, responsive preview, undo/redo)

## Existing implementation status
The components marked [x] above exist in source; this does not mean they are MUI-independent, browser-verified, fully documented, accessible or release-ready. See `COMPONENT-STATUS.md` and the MUI boundary audit in `PRODUCT-COMPONENT-MATRIX.md`.

## Adoption notes
- BAAB ONE, Website and Pharmacy Platform are currently Vue/Quasar. Their workflows inform React component requirements; they are not to be rewritten just to consume BAAB UI.
- CMS is a planned React consumer and drives the specialist authoring scope.
- Business rules, persistence, authorization policy, CMS schema/runtime and product-specific workflows do not belong in BAAB UI Core.


## Version architecture decision
- **1.0:** MUI may remain behind a private adapter. Public API, declarations, Playground and consumer setup must be MUI-independent; consumers must not install or import MUI.
- **2.0:** remove MUI/MUI X completely from runtime and development dependencies, source and build outputs. This migration follows the 1.0 release and must not block it.

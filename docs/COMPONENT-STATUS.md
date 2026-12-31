# Component status

Status values follow `BAAB_UI_COMPONENT_ROADMAP.md`. "Implemented, unverified" means typecheck, build and
unit tests pass, but the full browser and accessibility checklist has not been completed.

| Priority | Components | Status |
|---|---|---|
| P0 | Provider, Button, TextField, NumberField, Textarea, Select, Checkbox, RadioGroup, Switch, FormField, Form | Implemented, unverified |
| P1 | Card, Table, Dialog, Tabs, Banner, Snackbar, Menu, List/Layout, SearchField, Pagination, Badge, Chip, Avatar, Progress, Loading | Implemented, unverified |
| P2 | DatePicker, TimePicker, DateRangePicker, FileUpload, FileList, Autocomplete, TreeView, Stepper, Accordion, Tooltip, Drawer (in Layout), DataGrid, ChatMessage | Implemented, unverified |

## Known gaps against the roadmap

- Several components still expose MUI prop types, so the public API is not yet fully BAAB-owned.
- The P0 public API is not frozen or documented per component.
- The three reference workflows have not been validated in the products.
- "Later / evaluate" items (rich text editor, charts, kanban, scheduler and others) are not built.

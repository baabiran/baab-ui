# BAAB UI

Phase 1 foundation. React + TypeScript + MUI Community.

## Packages

- packages/core: publishable core library
- apps/playground: dev playground

## Usage

```bash
npm install @mui/material@^6 @emotion/react @emotion/styled react react-dom
```

```tsx
import "@baab/ui-core/fonts.css"; // Vazirmatn, served locally
import { BAABProvider, BaabCard } from "@baab/ui-core";

<BAABProvider locale="fa">
  <BaabCard title="سلام">...</BaabCard>
</BAABProvider>;
```

### Date picker and data grid

These are separate entry points with optional dependencies (bundler required):

```bash
npm install @mui/x-date-pickers@^7 date-fns@^4 date-fns-jalali@^4 @mui/x-data-grid@^7
```

```tsx
import { BaabDatePicker } from "@baab/ui-core/date-picker";
import { BaabDataGrid } from "@baab/ui-core/data-grid";
```

`BaabTimePicker` and `BaabDateRangePicker` come from `@baab/ui-core/date-picker`.
`BaabTreeView` comes from `@baab/ui-core/tree-view` and needs `@mui/x-tree-view@^7`.

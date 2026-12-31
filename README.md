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

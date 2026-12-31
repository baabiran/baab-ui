import { Box, Tab, Tabs } from "../adapters/mui/index.js";
import { useId, useState, type ReactNode } from "react";

export interface BaabTabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface BaabTabsProps {
  items: BaabTabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  "aria-label"?: string;
}

export function BaabTabs({ items, value, defaultValue, onChange, ...rest }: BaabTabsProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? own;
  const active = items.findIndex((item) => item.value === current);
  return (
    <>
      <Tabs
        value={active < 0 ? false : current}
        onChange={(_, next: string) => { setOwn(next); onChange?.(next); }}
        aria-label={rest["aria-label"]}
        variant="scrollable"
      >
        {items.map((item, i) => (
          <Tab key={item.value} value={item.value} label={item.label} disabled={item.disabled} id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel`} />
        ))}
      </Tabs>
      {active >= 0 && (
        <Box role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} sx={{ py: 2 }}>
          {items[active].content}
        </Box>
      )}
    </>
  );
}

import { Button, Menu, MenuItem } from "../adapters/mui/index.js";
import { useState, type ReactNode } from "react";

export interface BaabMenuItem {
  key: string;
  label: ReactNode;
  disabled?: boolean;
  onClick: () => void;
}

export function BaabMenu({ label, items }: { label: ReactNode; items: BaabMenuItem[] }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <>
      <Button aria-haspopup="menu" aria-expanded={Boolean(anchor)} onClick={(e) => setAnchor(e.currentTarget)}>{label}</Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {items.map((item) => (
          <MenuItem key={item.key} disabled={item.disabled} onClick={() => { setAnchor(null); item.onClick(); }}>
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

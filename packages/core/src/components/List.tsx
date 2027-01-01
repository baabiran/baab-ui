import { List as MuiList, ListItem, ListItemButton, ListItemIcon, ListItemText } from "../adapters/mui/index.js";
import type { ReactNode, CSSProperties } from "react";

export interface BaabListItem {
  key: string | number; primary: ReactNode; secondary?: ReactNode; icon?: ReactNode;
  selected?: boolean; disabled?: boolean; onClick?: () => void;
}
export interface BaabListProps {
  items: BaabListItem[]; dense?: boolean; disablePadding?: boolean; subheader?: ReactNode;
  className?: string; style?: CSSProperties; "aria-label"?: string;
}
export function BaabList({ items, ...rest }: BaabListProps) {
  return <MuiList {...rest}>{items.map(({ key, primary, secondary, icon, selected, disabled, onClick }) => {
    const content = <>{icon && <ListItemIcon>{icon}</ListItemIcon>}<ListItemText primary={primary} secondary={secondary} sx={{ textAlign: "start" }} /></>;
    return onClick ? <ListItem key={key} disablePadding><ListItemButton selected={selected} disabled={disabled} onClick={onClick}>{content}</ListItemButton></ListItem>
      : <ListItem key={key}>{content}</ListItem>;
  })}</MuiList>;
}

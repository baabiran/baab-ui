import { RichTreeView } from "@mui/x-tree-view";

export interface BaabTreeItem {
  id: string;
  label: string;
  children?: BaabTreeItem[];
}

export interface BaabTreeViewProps {
  items: BaabTreeItem[];
  selected?: string | null;
  onSelect?: (id: string | null) => void;
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
  "aria-label"?: string;
}

export function BaabTreeView(props: BaabTreeViewProps) {
  const { items, selected, onSelect, expanded, defaultExpanded, onExpandedChange } = props;
  return (
    <RichTreeView
      aria-label={props["aria-label"]}
      items={items}
      selectedItems={selected}
      onSelectedItemsChange={(_, id) => onSelect?.(id)}
      expandedItems={expanded}
      defaultExpandedItems={defaultExpanded}
      onExpandedItemsChange={(_, ids) => onExpandedChange?.(ids)}
    />
  );
}

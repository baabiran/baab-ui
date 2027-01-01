import { Pagination, PaginationItem } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabPaginationProps {
  count: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  disabled?: boolean;
  hideNextButton?: boolean;
  hidePrevButton?: boolean;
  showFirstButton?: boolean;
  showLastButton?: boolean;
  siblingCount?: number;
  boundaryCount?: number;
  size?: "small" | "medium" | "large";
  shape?: "circular" | "rounded";
  variant?: "text" | "outlined";
  color?: "primary" | "secondary" | "standard";
}
/** Pages are numbered from 1. */
export function BaabPagination({ onChange, ...rest }: BaabPaginationProps) {
  const { settings } = useBaab();
  return <Pagination color="primary" {...rest} onChange={(_, page) => onChange?.(page)}
    renderItem={(item) => <PaginationItem {...item} page={item.page == null ? item.page : formatDigits(item.page, settings.digits) as unknown as number} />} />;
}

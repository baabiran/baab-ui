import { Pagination, PaginationItem, type PaginationProps } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export type BaabPaginationProps = Omit<PaginationProps, "onChange" | "renderItem"> & {
  onChange?: (page: number) => void;
};

/** Pages are numbered from 1. */
export function BaabPagination({ onChange, ...rest }: BaabPaginationProps) {
  const { settings } = useBaab();
  return (
    <Pagination
      color="primary"
      {...rest}
      onChange={(_, page) => onChange?.(page)}
      renderItem={(item) => (
        <PaginationItem {...item} page={item.page == null ? item.page : formatDigits(item.page, settings.digits) as unknown as number} />
      )}
    />
  );
}

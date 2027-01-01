import { DataGrid } from "@mui/x-data-grid";
// @ts-ignore -- no type declarations for this CommonJS locale entry.
import { faIR } from "@mui/x-data-grid/node/locales/index.js";
import { useMemo, type ReactNode } from "react";
import { useBaab } from "./core/provider/index.js";
import { formatDigits } from "./core/localization/index.js";

export interface BaabDataGridColumn<Row extends Record<string, unknown> = Record<string, unknown>> {
  field: keyof Row & string;
  headerName?: string;
  flex?: number;
  width?: number;
  type?: "string" | "number" | "date" | "boolean";
  valueFormatter?: (value: unknown, row: Row) => ReactNode;
}

export interface BaabDataGridProps<Row extends Record<string, unknown> = Record<string, unknown>> {
  rows: Row[];
  columns: BaabDataGridColumn<Row>[];
  autoHeight?: boolean;
  loading?: boolean;
  pageSizeOptions?: number[];
  checkboxSelection?: boolean;
  getRowId?: (row: Row) => string | number;
}

export function BaabDataGrid<Row extends Record<string, unknown> = Record<string, unknown>>(props: BaabDataGridProps<Row>) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const digits = (v: string | number) => formatDigits(v, settings.digits);
  const columns = useMemo(
    () => props.columns.map((column) => column.type === "number" && !column.valueFormatter
      ? { ...column, valueFormatter: (value: unknown) => value == null ? "" : formatDigits(String(value), settings.digits) }
      : column),
    [props.columns, settings.digits],
  );
  const base = faIR.components.MuiDataGrid.defaultProps.localeText;
  const localeText = fa ? {
    ...base,
    paginationRowsPerPage: "تعداد در صفحه:",
    MuiTablePagination: {
      labelRowsPerPage: "تعداد در صفحه:",
      labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) => `${digits(from)}–${digits(to)} از ${digits(count)}`,
    },
    footerRowSelected: (count: number) => `${digits(count)} ردیف انتخاب شده`,
  } : undefined;
  const pageSizeOptions = (props.pageSizeOptions ?? [25, 50, 100]).map((value) => ({ value, label: digits(value) }));
  return <DataGrid autoHeight={props.autoHeight ?? true} rows={props.rows} columns={columns as any}
    loading={props.loading} checkboxSelection={props.checkboxSelection} getRowId={props.getRowId}
    pageSizeOptions={pageSizeOptions} localeText={localeText as any} />;
}

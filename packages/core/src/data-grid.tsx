import { DataGrid, type DataGridProps, type GridColDef, type GridValidRowModel } from "@mui/x-data-grid";
// The ESM locale files of MUI X cannot be loaded by Node, so use the CommonJS build.
// @ts-ignore -- no type declarations for this path
import { faIR } from "@mui/x-data-grid/node/locales/index.js";
import { useMemo } from "react";
import { useBaab } from "./core/provider/index.js";
import { formatDigits } from "./core/localization/index.js";

export type BaabDataGridProps<Row extends GridValidRowModel = any> = DataGridProps<Row>;

/** MUI Community data grid: sorting, filtering, pagination and column menu. */
export function BaabDataGrid<Row extends GridValidRowModel = any>(props: BaabDataGridProps<Row>) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const digits = (v: string | number) => formatDigits(v, settings.digits);

  const columns = useMemo<readonly GridColDef<Row>[]>(
    () =>
      props.columns.map((column) =>
        column.type === "number" && !column.valueFormatter
          ? ({
              ...column,
              valueFormatter: (value: unknown) => (value == null ? "" : formatDigits(String(value), settings.digits)),
            } as GridColDef<Row>)
          : column,
      ),
    [props.columns, settings.digits],
  );

  const base = faIR.components.MuiDataGrid.defaultProps.localeText;
  const localeText = fa
    ? {
        ...base,
        paginationRowsPerPage: "تعداد در صفحه:",
        MuiTablePagination: {
          labelRowsPerPage: "تعداد در صفحه:",
          labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
            `${digits(from)}–${digits(to)} از ${digits(count)}`,
        },
        footerRowSelected: (count: number) => `${digits(count)} ردیف انتخاب شده`,
      }
    : undefined;

  const pageSizeOptions = [25, 50, 100].map((value) => ({ value, label: digits(value) }));

  return <DataGrid<Row> autoHeight pageSizeOptions={pageSizeOptions} {...props} columns={columns} localeText={{ ...localeText, ...props.localeText }} />;
}

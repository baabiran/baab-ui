import { useState, type ReactNode } from "react";
import {
  Checkbox, LinearProgress, Table as MuiTable, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow,
} from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabColumn<Row> {
  key: keyof Row & string;
  label: ReactNode;
  render?: (row: Row) => ReactNode;
}

export interface BaabTableProps<Row> {
  columns: BaabColumn<Row>[];
  rows: Row[];
  getRowKey: (row: Row) => string | number;
  /** Rows per page. Omit to show every row without pagination. */
  pageSize?: number;
  emptyText?: ReactNode;
  loading?: boolean;
  /** Provide both to show selection checkboxes. */
  selectedKeys?: (string | number)[];
  onSelectionChange?: (keys: (string | number)[]) => void;
  "aria-label"?: string;
}

export function BaabTable<Row>(props: BaabTableProps<Row>) {
  const { columns, rows, getRowKey, pageSize, emptyText, loading, selectedKeys, onSelectionChange } = props;
  const selectable = Boolean(selectedKeys && onSelectionChange);
  const { settings } = useBaab();
  const [requestedPage, setPage] = useState(0);
  const digits = (v: string | number) => formatDigits(v, settings.digits);

  // Stay in range when the rows shrink.
  const lastPage = pageSize ? Math.max(0, Math.ceil(rows.length / pageSize) - 1) : 0;
  const page = Math.min(requestedPage, lastPage);
  const visible = pageSize ? rows.slice(page * pageSize, (page + 1) * pageSize) : rows;

  const cell = (row: Row, column: BaabColumn<Row>): ReactNode => {
    if (column.render) return column.render(row);
    const value = row[column.key];
    // Only numbers are converted, so codes and e-mail addresses in strings stay intact.
    return typeof value === "number" ? digits(value) : (value as ReactNode);
  };

  return (
    <>
      {loading && <LinearProgress aria-label={settings.locale === "fa" ? "در حال بارگذاری" : "Loading"} />}
      <TableContainer aria-busy={loading || undefined}>
        <MuiTable aria-label={props["aria-label"]}>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox">
                  <Checkbox
                    inputProps={{ "aria-label": settings.locale === "fa" ? "انتخاب همه" : "Select all" }}
                    checked={visible.length > 0 && visible.every((r) => selectedKeys!.includes(getRowKey(r)))}
                    indeterminate={visible.some((r) => selectedKeys!.includes(getRowKey(r))) && !visible.every((r) => selectedKeys!.includes(getRowKey(r)))}
                    onChange={(_, checked) => {
                      const keys = visible.map(getRowKey);
                      const others = selectedKeys!.filter((k) => !keys.includes(k));
                      onSelectionChange!(checked ? [...others, ...keys] : others);
                    }}
                  />
                </TableCell>
              )}
              {columns.map((c) => <TableCell key={c.key} sx={{ textAlign: "start" }}>{c.label}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + (selectable ? 1 : 0)} align="center">
                  {loading ? null : emptyText ?? (settings.locale === "fa" ? "داده‌ای وجود ندارد" : "No data")}
                </TableCell>
              </TableRow>
            ) : visible.map((row) => (
              <TableRow key={getRowKey(row)} selected={selectable && selectedKeys!.includes(getRowKey(row))}>
                {selectable && (
                  <TableCell padding="checkbox">
                    <Checkbox
                      inputProps={{ "aria-label": `${settings.locale === "fa" ? "انتخاب ردیف" : "Select row"} ${getRowKey(row)}` }}
                      checked={selectedKeys!.includes(getRowKey(row))}
                      onChange={(_, checked) => {
                        const key = getRowKey(row);
                        onSelectionChange!(checked ? [...selectedKeys!, key] : selectedKeys!.filter((k) => k !== key));
                      }}
                    />
                  </TableCell>
                )}
                {columns.map((c) => <TableCell key={c.key} sx={{ textAlign: "start" }}>{cell(row, c)}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </MuiTable>
      </TableContainer>
      {pageSize && (
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          rowsPerPage={pageSize}
          rowsPerPageOptions={[]}
          onPageChange={(_, next) => setPage(next)}
          labelDisplayedRows={({ from, to, count }) =>
            settings.locale === "fa"
              ? `${digits(from)}–${digits(to)} از ${digits(count)}`
              : `${from}–${to} of ${count}`
          }
        />
      )}
    </>
  );
}

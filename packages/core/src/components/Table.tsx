import { useState, type ReactNode } from "react";
import {
  Table as MuiTable, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow,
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
  "aria-label"?: string;
}

export function BaabTable<Row>(props: BaabTableProps<Row>) {
  const { columns, rows, getRowKey, pageSize, emptyText } = props;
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
      <TableContainer>
        <MuiTable aria-label={props["aria-label"]}>
          <TableHead>
            <TableRow>
              {columns.map((c) => <TableCell key={c.key} sx={{ textAlign: "start" }}>{c.label}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  {emptyText ?? (settings.locale === "fa" ? "داده‌ای وجود ندارد" : "No data")}
                </TableCell>
              </TableRow>
            ) : visible.map((row) => (
              <TableRow key={getRowKey(row)}>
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

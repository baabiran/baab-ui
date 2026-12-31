import { Alert, Snackbar } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export interface BaabSnackbarProps {
  open: boolean;
  message: ReactNode;
  severity?: "success" | "info" | "warning" | "error";
  onClose: () => void;
  autoHideDuration?: number;
}

export function BaabSnackbar({ open, message, severity = "info", onClose, autoHideDuration = 5000 }: BaabSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={(_, reason) => { if (reason !== "clickaway") onClose(); }}
    >
      <Alert severity={severity} variant="filled" onClose={onClose}>{message}</Alert>
    </Snackbar>
  );
}

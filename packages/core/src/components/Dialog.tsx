import { Dialog as MuiDialog, DialogTitle, DialogContent, DialogActions } from "../adapters/mui/index.js";
import { useId, type ReactNode } from "react";

export interface BaabDialogProps {
  open: boolean;
  onClose?: (event: object, reason: "backdropClick" | "escapeKeyDown") => void;
  title?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  fullScreen?: boolean;
  disableEscapeKeyDown?: boolean;
}

export function BaabDialog({ title, actions, children, open, onClose, fullScreen, disableEscapeKeyDown }: BaabDialogProps) {
  const titleId = useId();
  return (
    <MuiDialog fullWidth maxWidth="sm" open={open} onClose={onClose} fullScreen={fullScreen}
      disableEscapeKeyDown={disableEscapeKeyDown} aria-labelledby={title ? titleId : undefined}>
      {title && <DialogTitle id={titleId}>{title}</DialogTitle>}
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </MuiDialog>
  );
}

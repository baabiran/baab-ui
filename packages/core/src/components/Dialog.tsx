import { Dialog as MuiDialog, DialogTitle, DialogContent, DialogActions, type DialogProps } from "../adapters/mui/index.js";
import { useId, type ReactNode } from "react";

export type BaabDialogProps = Omit<DialogProps, "title"> & {
  title?: ReactNode;
  actions?: ReactNode;
};

export function BaabDialog({ title, actions, children, ...rest }: BaabDialogProps) {
  const titleId = useId();
  return (
    <MuiDialog fullWidth maxWidth="sm" aria-labelledby={title ? titleId : undefined} {...rest}>
      {title && <DialogTitle id={titleId}>{title}</DialogTitle>}
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </MuiDialog>
  );
}

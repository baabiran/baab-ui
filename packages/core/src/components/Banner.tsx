import { Alert, AlertTitle, type AlertProps } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export type BaabBannerProps = Omit<AlertProps, "title"> & { title?: ReactNode };

export function BaabBanner({ title, children, severity = "info", ...rest }: BaabBannerProps) {
  return (
    <Alert severity={severity} {...rest}>
      {title && <AlertTitle>{title}</AlertTitle>}
      {children}
    </Alert>
  );
}

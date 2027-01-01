import { Alert, AlertTitle } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export interface BaabBannerProps {
  title?: ReactNode;
  children?: ReactNode;
  severity?: "success" | "info" | "warning" | "error";
  variant?: "standard" | "filled" | "outlined";
  onClose?: () => void;
}
export function BaabBanner({ title, children, severity = "info", ...rest }: BaabBannerProps) {
  return <Alert severity={severity} {...rest}>{title && <AlertTitle>{title}</AlertTitle>}{children}</Alert>;
}

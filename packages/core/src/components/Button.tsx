import { Button as MuiButton, CircularProgress } from "../adapters/mui/index.js";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface BaabButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  variant?: "text" | "outlined" | "contained";
  color?: "inherit" | "primary" | "secondary" | "success" | "error" | "info" | "warning";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export function BaabButton({
  loading = false, disabled, startIcon, endIcon, variant = "outlined", color = "primary", size = "medium",
  fullWidth, children, ...rest
}: BaabButtonProps) {
  return (
    <MuiButton
      variant={variant}
      color={color}
      size={size}
      fullWidth={fullWidth}
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      startIcon={loading ? <CircularProgress size={16} color="inherit" aria-hidden /> : startIcon}
      endIcon={endIcon}
    >
      {children}
    </MuiButton>
  );
}

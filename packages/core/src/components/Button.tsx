import { Button as MuiButton, CircularProgress } from "../adapters/mui/index.js";
import type { ComponentProps } from "react";

export type BaabButtonProps = ComponentProps<typeof MuiButton> & {
  /** Shows a spinner and blocks repeated clicks. */
  loading?: boolean;
};

export function BaabButton({ loading = false, disabled, startIcon, ...rest }: BaabButtonProps) {
  return (
    <MuiButton
      variant="outlined"
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      startIcon={loading ? <CircularProgress size={16} color="inherit" aria-hidden /> : startIcon}
    />
  );
}

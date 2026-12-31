import { Button as MuiButton } from "../adapters/mui/index.js";
import type { ComponentProps } from "react";

export type BaabButtonProps = ComponentProps<typeof MuiButton>;

export function BaabButton(props: BaabButtonProps) {
  return <MuiButton variant="outlined" {...props} />;
}

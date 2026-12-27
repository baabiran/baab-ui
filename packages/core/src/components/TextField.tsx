import { TextField as MuiTextField } from "../adapters/mui";
import type { ComponentProps } from "react";

export type BaabTextFieldProps = ComponentProps<typeof MuiTextField>;

export function BaabTextField(props: BaabTextFieldProps) {
  return <MuiTextField variant="outlined" {...props} />;
}

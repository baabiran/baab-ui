import { TextField as MuiTextField } from "../adapters/mui/index.js";
import { formatDigits } from "../core/localization/index.js";
import type { ComponentProps } from "react";

export type BaabTextFieldProps = ComponentProps<typeof MuiTextField> & {
  /** Digit style used to display a controlled value. "none" leaves it untouched. */
  digits?: "fa" | "en" | "none";
};

export function BaabTextField(props: BaabTextFieldProps) {
  const { digits = "none", value, ...rest } = props;
  const displayValue =
    digits !== "none" && (typeof value === "string" || typeof value === "number")
      ? formatDigits(value, digits)
      : value;
  return <MuiTextField variant="outlined" value={displayValue} {...rest} />;
}

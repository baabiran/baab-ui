import { TextField as MuiTextField } from "../adapters/mui";
import { useContext } from "react";
import { BaabContext } from "../core/provider";
import { formatDigits } from "../core/localization";
import type { ComponentProps } from "react";

export interface BaabTextFieldProps extends ComponentProps<typeof MuiTextField> {
  digits?: "fa" | "en" | "none";
}

export function BaabTextField(props: BaabTextFieldProps) {
  const ctx = useContext(BaabContext as any) as any;
  const settings = ctx?.settings ?? { locale: "fa", direction: "rtl", digits: "fa", calendar: "jalali" };
  const { digits = "none", value, onChange, ...rest } = props;
  const displayValue =
    digits !== "none" && typeof value === "string"
      ? formatDigits(value, digits === "fa" ? "fa" : settings.locale === "fa" ? "fa" : "en")
      : value;
  return <MuiTextField variant="outlined" value={value === undefined ? undefined : displayValue} onChange={onChange} {...rest} />;
}

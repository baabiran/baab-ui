import { TextField as MuiTextField } from "../adapters/mui";
import { useContext, useRef } from "react";
import { BaabContext } from "../core/provider";
import { formatDigits } from "../core/localization";
import type { ComponentProps } from "react";

export interface BaabTextFieldProps extends ComponentProps<typeof MuiTextField> {
  digits?: "fa" | "en" | "none";
}

export function BaabTextField(props: BaabTextFieldProps) {
  const ctx = useContext(BaabContext as any) as any;
  const settings = ctx?.settings ?? { locale: "fa", direction: "rtl", digits: "fa", calendar: "jalali" };
  const { digits, value, onChange, ...rest } = props;
  const resolvedDigits = digits ?? (settings.locale === "fa" ? "fa" : "en");
  const inputRef = useRef<HTMLInputElement>(null);

  const displayValue =
    resolvedDigits !== "none" && typeof value === "string"
      ? formatDigits(value, resolvedDigits === "fa" ? "fa" : "en")
      : value;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    if (resolvedDigits !== "none") {
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const converted = formatDigits(target.value, resolvedDigits === "fa" ? "fa" : "en");
      if (converted !== target.value) {
        target.value = converted;
        if (start !== null) target.setSelectionRange(start, end);
      }
      e.target.value = converted;
    }
    onChange?.(e as any);
  };

  return (
    <MuiTextField
      variant="outlined"
      value={value === undefined ? undefined : displayValue}
      onChange={handleChange as any}
      inputRef={inputRef}
      {...rest}
    />
  );
}

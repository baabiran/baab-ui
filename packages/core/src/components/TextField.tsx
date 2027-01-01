import { TextField as MuiTextField } from "../adapters/mui/index.js";
import { useContext, type ChangeEvent, type ChangeEventHandler, type InputHTMLAttributes, type ReactNode } from "react";
import { BaabContext } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabTextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "value" | "defaultValue" | "onChange"> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: boolean;
  fullWidth?: boolean;
  multiline?: boolean;
  rows?: number;
  size?: "small" | "medium";
  value?: string | number | readonly string[];
  defaultValue?: string | number | readonly string[];
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  digits?: "fa" | "en" | "none";
}

const untouchedTypes = ["email", "password", "url", "number", "date", "time", "datetime-local"];

export function BaabTextField(props: BaabTextFieldProps) {
  const settings = useContext(BaabContext)?.settings;
  const { digits, value, defaultValue, onChange, type, ...rest } = props;
  const resolved = digits ?? (untouchedTypes.includes(type ?? "text") ? "none" : settings?.digits ?? "fa");
  const convert = (v: unknown) =>
    resolved !== "none" && (typeof v === "string" || typeof v === "number") ? formatDigits(v, resolved) : v;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const input = event.target;
    if (resolved !== "none") {
      const next = formatDigits(input.value, resolved);
      if (next !== input.value) {
        const { selectionStart, selectionEnd } = input;
        input.value = next;
        if (selectionStart !== null && "setSelectionRange" in input) input.setSelectionRange(selectionStart, selectionEnd);
      }
    }
    onChange?.(event);
  };

  return (
    <MuiTextField
      variant="outlined"
      type={type}
      value={convert(value)}
      defaultValue={convert(defaultValue)}
      onChange={handleChange}
      {...rest}
    />
  );
}

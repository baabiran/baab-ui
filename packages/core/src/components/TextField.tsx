import { TextField as MuiTextField } from "../adapters/mui/index.js";
import { useContext, type ChangeEvent, type ComponentProps } from "react";
import { BaabContext } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export type BaabTextFieldProps = ComponentProps<typeof MuiTextField> & {
  /**
   * Digit style for typed and displayed text. Defaults to the locale, except for
   * e-mail, password, URL and native date/number types, which are left untouched.
   */
  digits?: "fa" | "en" | "none";
};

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
        // Digits map one to one, so the caret position stays valid.
        const { selectionStart, selectionEnd } = input;
        input.value = next;
        if (selectionStart !== null) input.setSelectionRange(selectionStart, selectionEnd);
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

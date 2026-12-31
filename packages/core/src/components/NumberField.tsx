import { useState, useEffect } from "react";
import { TextField as MuiTextField } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { formatDigits, toEnglishDigits } from "../core/localization/index.js";

export interface BaabNumberFieldProps {
  label?: string;
  value?: number | string;
  defaultValue?: number | string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  onChange?: (value: string) => void;
  helperText?: string;
  error?: boolean;
  fullWidth?: boolean;
}

export function BaabNumberField(props: BaabNumberFieldProps) {
  const { settings } = useBaab();
  const [raw, setRaw] = useState(String(props.value ?? props.defaultValue ?? ""));

  useEffect(() => {
    if (props.value !== undefined) setRaw(String(props.value));
  }, [props.value]);

  const display = formatDigits(raw, settings.digits);

  return (
    <MuiTextField
      variant="outlined"
      label={props.label}
      value={display}
      inputProps={{ inputMode: "decimal" }}
      onChange={(e) => {
        // Accept Persian/Arabic digits and separators; ignore anything that is not a number.
        const v = toEnglishDigits(e.target.value).replace(/[,٬]/g, "").replace("٫", ".");
        if (!/^-?\d*\.?\d*$/.test(v)) return;
        setRaw(v);
        props.onChange?.(v);
      }}
      id={props.id}
      name={props.name}
      disabled={props.disabled}
      required={props.required}
      helperText={props.helperText}
      error={props.error}
      fullWidth={props.fullWidth}
    />
  );
}

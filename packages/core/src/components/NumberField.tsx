import { useState, useEffect, useRef } from "react";
import { TextField as MuiTextField } from "../adapters/mui";
import { useBaab } from "../core/provider";
import { formatDigits } from "../core/localization";

export interface BaabNumberFieldProps {
  label?: string;
  value?: number | string;
  onChange?: (value: string) => void;
  helperText?: string;
  error?: boolean;
  fullWidth?: boolean;
}

export function BaabNumberField(props: BaabNumberFieldProps) {
  const { settings } = useBaab();
  const [raw, setRaw] = useState(String(props.value ?? ""));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setRaw(String(props.value ?? ""));
  }, [props.value]);

  const display = settings.digits === "fa" ? formatDigits(raw, "fa") : raw;

  return (
    <MuiTextField
      variant="outlined"
      label={props.label}
      value={display}
      inputRef={inputRef}
      onChange={(e) => {
        const v = e.target.value.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
        setRaw(v);
        props.onChange?.(v);
      }}
      helperText={props.helperText}
      error={props.error}
      fullWidth={props.fullWidth}
    />
  );
}

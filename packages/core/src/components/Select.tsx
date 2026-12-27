import { Select as MuiSelect, MenuItem, FormControl, InputLabel, FormHelperText } from "../adapters/mui";
import type { ComponentProps } from "react";

export interface BaabSelectOption {
  label: string;
  value: string | number;
}

export interface BaabSelectProps {
  label?: string;
  options: BaabSelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  helperText?: string;
  error?: boolean;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  placeholder?: string;
}

export function BaabSelect(props: BaabSelectProps) {
  const { label, options, value, onChange, helperText, error, required, disabled, fullWidth, placeholder } = props;
  return (
    <FormControl fullWidth={fullWidth} error={error} required={required} disabled={disabled}>
      {label && <InputLabel>{label}</InputLabel>}
      <MuiSelect
        variant="outlined"
        fullWidth={fullWidth}
        value={value ?? ""}
        label={label}
        onChange={(e) => onChange?.(e.target.value as string | number)}
        displayEmpty
      >
        {placeholder && <MenuItem value="">{placeholder}</MenuItem>}
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

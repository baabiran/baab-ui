import { Select as MuiSelect, MenuItem, FormControl, InputLabel, FormHelperText } from "../adapters/mui/index.js";
import { useId, useState } from "react";

export interface BaabSelectOption {
  label: string;
  value: string | number;
}

export interface BaabSelectProps {
  label?: string;
  name?: string;
  options: BaabSelectOption[];
  value?: string | number;
  /** Initial selection when `value` is not provided. */
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  helperText?: string;
  error?: boolean;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  placeholder?: string;
}

export function BaabSelect(props: BaabSelectProps) {
  const { label, options, value, onChange, helperText, error, required, disabled, fullWidth, placeholder, name } = props;
  const id = useId();
  // Keep our own selection when the parent does not control `value`.
  const [ownValue, setOwnValue] = useState<string | number>(props.defaultValue ?? "");
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const hasPlaceholder = Boolean(placeholder);
  return (
    <FormControl fullWidth={fullWidth} error={error} required={required} disabled={disabled}>
      {label && <InputLabel id={labelId} shrink={hasPlaceholder || undefined}>{label}</InputLabel>}
      <MuiSelect
        variant="outlined"
        name={name}
        fullWidth={fullWidth}
        value={value ?? ownValue}
        labelId={label ? labelId : undefined}
        label={label}
        notched={hasPlaceholder && label ? true : undefined}
        aria-describedby={helperText ? helperId : undefined}
        onChange={(e) => {
          const next = e.target.value as string | number;
          setOwnValue(next);
          onChange?.(next);
        }}
        displayEmpty={hasPlaceholder}
      >
        {placeholder && <MenuItem value="">{placeholder}</MenuItem>}
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  );
}

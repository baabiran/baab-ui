import { Select as MuiSelect, MenuItem, FormControl, InputLabel, FormHelperText } from "../adapters/mui/index.js";
import { useId } from "react";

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
  const id = useId();
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const hasPlaceholder = Boolean(placeholder);
  return (
    <FormControl fullWidth={fullWidth} error={error} required={required} disabled={disabled}>
      {label && <InputLabel id={labelId} shrink={hasPlaceholder || undefined}>{label}</InputLabel>}
      <MuiSelect
        variant="outlined"
        fullWidth={fullWidth}
        value={value ?? ""}
        labelId={label ? labelId : undefined}
        label={label}
        notched={hasPlaceholder && label ? true : undefined}
        aria-describedby={helperText ? helperId : undefined}
        onChange={(e) => onChange?.(e.target.value as string | number)}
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

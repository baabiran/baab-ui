import { Checkbox as MuiCheckbox, FormControlLabel, FormHelperText } from "../adapters/mui";
import type { ComponentProps } from "react";

export interface BaabCheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  error?: boolean;
}

export function BaabCheckbox(props: BaabCheckboxProps) {
  const { label, checked, onChange, disabled, required, helperText, error } = props;
  return (
    <>
      <FormControlLabel
        control={<MuiCheckbox checked={checked} onChange={(e) => onChange?.(e.target.checked)} disabled={disabled} required={required} />}
        label={label}
      />
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </>
  );
}

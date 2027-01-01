import { Checkbox as MuiCheckbox, FormControlLabel, FormHelperText } from "../adapters/mui/index.js";
import type { ComponentProps } from "react";

export interface BaabCheckboxProps {
  label?: string;
  name?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  error?: boolean;
}

export function BaabCheckbox(props: BaabCheckboxProps) {
  const { label, checked, onChange, disabled, required, helperText, error, name } = props;
  const controlProps = checked === undefined
    ? { defaultChecked: false, onChange: (_event: unknown, nextChecked: boolean) => onChange?.(nextChecked) }
    : { checked, onChange: (e: any) => onChange?.(e.target.checked) };
  return (
    <>
      <FormControlLabel
        control={<MuiCheckbox name={name} {...controlProps} disabled={disabled} required={required} />}
        label={label}
      />
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </>
  );
}

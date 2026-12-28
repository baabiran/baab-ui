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
  const controlProps = checked === undefined
    ? { defaultChecked: false, onChange: (_e: any, newChecked: boolean) => onChange?.(newChecked) }
    : { checked, onChange: (_e: any, newChecked: boolean) => onChange?.(newChecked) };
  return (
    <>
      <FormControlLabel
        control={<MuiCheckbox {...controlProps} disabled={disabled} required={required} />}
        label={label}
      />
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </>
  );
}

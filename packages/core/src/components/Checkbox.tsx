import { Checkbox as MuiCheckbox, FormControlLabel, FormHelperText } from "../adapters/mui/index.js";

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
    : { checked, onChange: (_event: unknown, nextChecked: boolean) => onChange?.(nextChecked) };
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

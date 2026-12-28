import { Switch as MuiSwitch, FormControlLabel, FormHelperText } from "../adapters/mui";

export interface BaabSwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  helperText?: string;
}

export function BaabSwitch(props: BaabSwitchProps) {
  const { label, checked, onChange, disabled, helperText } = props;
  return (
    <>
      <FormControlLabel
        control={<MuiSwitch checked={checked} onChange={(_e, newChecked) => onChange?.(newChecked)} disabled={disabled} />}
        label={label}
      />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </>
  );
}

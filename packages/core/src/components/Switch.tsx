import { Switch as MuiSwitch, FormControlLabel, FormHelperText } from "../adapters/mui/index.js";

export interface BaabSwitchProps {
  label?: string;
  name?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  helperText?: string;
}

export function BaabSwitch(props: BaabSwitchProps) {
  const { label, checked, onChange, disabled, helperText, name } = props;
  return (
    <>
      <FormControlLabel
        control={<MuiSwitch name={name} checked={checked} onChange={(_event, nextChecked) => onChange?.(nextChecked)} disabled={disabled} />}
        label={label}
      />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </>
  );
}

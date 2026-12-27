import { RadioGroup as MuiRadioGroup, FormControlLabel, Radio, FormHelperText } from "../adapters/mui";

export interface BaabRadioOption { label: string; value: string | number; disabled?: boolean; }

export interface BaabRadioGroupProps {
  options: BaabRadioOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  row?: boolean;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  error?: boolean;
}

export function BaabRadioGroup(props: BaabRadioGroupProps) {
  const { options, value, onChange, row, disabled, required, helperText, error } = props;
  return (
    <>
      <MuiRadioGroup row={row} value={value ?? ""} onChange={(e) => onChange?.(e.target.value)}>
        {options.map((o) => (
          <FormControlLabel key={o.value} value={o.value} control={<Radio />} label={o.label} disabled={disabled || o.disabled} />
        ))}
      </MuiRadioGroup>
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </>
  );
}

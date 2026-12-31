import { RadioGroup as MuiRadioGroup, FormControlLabel, Radio, FormHelperText } from "../adapters/mui/index.js";

export interface BaabRadioOption { label: string; value: string | number; disabled?: boolean; }

export interface BaabRadioGroupProps {
  options: BaabRadioOption[];
  value?: string | number;
  /** Initial selection when `value` is not provided. */
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
  row?: boolean;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  error?: boolean;
}

export function BaabRadioGroup(props: BaabRadioGroupProps) {
  const { options, value, defaultValue, onChange, row, disabled, required, helperText, error, name } = props;
  return (
    <>
      <MuiRadioGroup name={name} row={row} value={value} defaultValue={defaultValue} onChange={(e) => {
        // The DOM only yields strings, so return the option's original value.
        const selected = options.find((o) => String(o.value) === e.target.value);
        if (selected) onChange?.(selected.value);
      }}>
        {options.map((o) => (
          <FormControlLabel key={o.value} value={o.value} control={<Radio />} label={o.label} disabled={disabled || o.disabled} />
        ))}
      </MuiRadioGroup>
      {helperText && <FormHelperText error={error}>{helperText}</FormHelperText>}
    </>
  );
}

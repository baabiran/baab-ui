import { FormControl, FormLabel, FormHelperText } from "../adapters/mui/index.js";
import type { ReactNode } from "react";

export interface BaabFormFieldProps {
  label?: string;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  children: ReactNode;
}

export function BaabFormField(props: BaabFormFieldProps) {
  const { label, required, helperText, error, children } = props;
  return (
    <FormControl error={error} required={required}>
      {label && <FormLabel>{label}{required ? " *" : ""}</FormLabel>}
      {children}
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

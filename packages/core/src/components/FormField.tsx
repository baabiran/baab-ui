import { FormControl, FormLabel, FormHelperText } from "../adapters/mui/index.js";
import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

export interface BaabFormFieldProps {
  label?: string;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

/** Adds a label and description to a single input that has none of its own. */
export function BaabFormField(props: BaabFormFieldProps) {
  const { label, required, helperText, error, fullWidth, children } = props;
  const generated = useId();
  const child = isValidElement(children) ? (children as ReactElement<{ id?: string }>) : null;
  const id = child?.props.id ?? generated;
  const helperId = `${id}-helper`;
  return (
    <FormControl error={error} required={required} fullWidth={fullWidth}>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      {child ? cloneElement(child, { id, "aria-describedby": helperText ? helperId : undefined } as { id: string }) : children}
      {helperText && <FormHelperText id={helperId}>{helperText}</FormHelperText>}
    </FormControl>
  );
}

import { Stack } from "../adapters/mui/index.js";
import type { FormEvent, FormHTMLAttributes } from "react";
import { toEnglishDigits } from "../core/localization/index.js";

export interface BaabFormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Receives the named fields, with Persian digits converted to ASCII. */
  onSubmit?: (values: Record<string, string>) => void;
  spacing?: number;
}

export function BaabForm({ onSubmit, spacing = 2, ...rest }: BaabFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value !== "string") return;
      const field = event.currentTarget.elements.namedItem(key);
      values[key] = field instanceof HTMLInputElement && field.type === "password" ? value : toEnglishDigits(value);
    });
    onSubmit?.(values);
  };
  return <Stack component="form" spacing={spacing} onSubmit={handleSubmit} {...rest} />;
}

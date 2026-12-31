import { Stack, type StackProps } from "../adapters/mui/index.js";
import type { FormEvent } from "react";
import { toEnglishDigits } from "../core/localization/index.js";

export type BaabFormProps = Omit<StackProps<"form">, "onSubmit" | "component"> & {
  /** Receives the named fields, with Persian digits converted to ASCII. */
  onSubmit?: (values: Record<string, string>) => void;
};

export function BaabForm({ onSubmit, ...rest }: BaabFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value !== "string") return;
      // Passwords must reach the server exactly as typed.
      const field = event.currentTarget.elements.namedItem(key);
      values[key] = field instanceof HTMLInputElement && field.type === "password" ? value : toEnglishDigits(value);
    });
    onSubmit?.(values);
  };
  return <Stack component="form" spacing={2} onSubmit={handleSubmit} {...rest} />;
}

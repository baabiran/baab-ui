import { IconButton, InputAdornment } from "../adapters/mui/index.js";
import { useState } from "react";
import { useBaab } from "../core/provider/index.js";
import { BaabTextField } from "./TextField.js";

export interface BaabSearchFieldProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called on Enter, and with "" when the field is cleared. */
  onSearch?: (value: string) => void;
  fullWidth?: boolean;
}

export function BaabSearchField({ label, value, defaultValue = "", onChange, onSearch, fullWidth }: BaabSearchFieldProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const update = (next: string) => { setOwn(next); onChange?.(next); };
  return (
    <BaabTextField
      label={label ?? (fa ? "جستجو" : "Search")}
      value={current}
      fullWidth={fullWidth}
      inputProps={{ role: "searchbox", enterKeyHint: "search" }}
      onChange={(e) => update(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") { e.preventDefault(); onSearch?.(current); }
      }}
      InputProps={{
        endAdornment: current ? (
          <InputAdornment position="end">
            <IconButton size="small" aria-label={fa ? "پاک کردن" : "Clear"} onClick={() => { update(""); onSearch?.(""); }}>
              ✕
            </IconButton>
          </InputAdornment>
        ) : undefined,
      }}
    />
  );
}

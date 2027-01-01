import { IconButton, InputAdornment, TextField as MuiTextField } from "../adapters/mui/index.js";
import { useState } from "react";
import { useBaab } from "../core/provider/index.js";
import { formatDigits } from "../core/localization/index.js";

export interface BaabSearchFieldProps {
  label?: string; value?: string; defaultValue?: string; onChange?: (value: string) => void;
  onSearch?: (value: string) => void; fullWidth?: boolean;
}
export function BaabSearchField({ label, value, defaultValue = "", onChange, onSearch, fullWidth }: BaabSearchFieldProps) {
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const display = formatDigits(current, settings.digits);
  const update = (next: string) => { setOwn(next); onChange?.(next); };
  return <MuiTextField variant="outlined" label={label ?? (fa ? "جستجو" : "Search")} value={display} fullWidth={fullWidth}
    inputProps={{ role: "searchbox", enterKeyHint: "search" }} onChange={(e) => update(formatDigits(e.target.value, settings.digits))}
    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onSearch?.(current); } }}
    InputProps={{ endAdornment: current ? <InputAdornment position="end">
      <IconButton size="small" aria-label={fa ? "پاک کردن" : "Clear"} onClick={() => { update(""); onSearch?.(""); }}>✕</IconButton>
    </InputAdornment> : undefined }} />;
}

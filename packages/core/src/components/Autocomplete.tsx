import { useState } from "react";
import { Autocomplete, CircularProgress } from "../adapters/mui/index.js";
import { useBaab } from "../core/provider/index.js";
import { normalizeSearchText } from "../core/localization/index.js";
import { BaabTextField } from "./TextField.js";

export interface BaabAutocompleteOption {
  label: string;
  value: string | number;
}

export interface BaabAutocompleteProps {
  label?: string;
  name?: string;
  options: BaabAutocompleteOption[];
  value?: string | number | null;
  defaultValue?: string | number;
  onChange?: (value: string | number | null) => void;
  /** Use for server-side search. */
  onSearch?: (query: string) => void;
  loading?: boolean;
  disabled?: boolean;
  helperText?: string;
  error?: boolean;
  fullWidth?: boolean;
}

export function BaabAutocomplete(props: BaabAutocompleteProps) {
  const { options, value, defaultValue, onChange, onSearch, loading } = props;
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const find = (v: string | number | null | undefined) => options.find((o) => o.value === v) ?? null;
  const [own, setOwn] = useState<string | number | null>(defaultValue ?? null);
  return (
    <Autocomplete
      options={options}
      {...(value !== undefined ? { value: find(value) } : { defaultValue: find(defaultValue) })}
      onChange={(_, option) => { setOwn(option?.value ?? null); onChange?.(option?.value ?? null); }}
      onInputChange={(_, query, reason) => { if (reason === "input") onSearch?.(query); }}
      isOptionEqualToValue={(a, b) => a.value === b.value}
      filterOptions={(all, { inputValue }) =>
        onSearch ? all : all.filter((o) => normalizeSearchText(o.label).includes(normalizeSearchText(inputValue)))
      }
      loading={loading}
      loadingText={fa ? "در حال بارگذاری…" : "Loading…"}
      noOptionsText={fa ? "موردی پیدا نشد" : "No options"}
      disabled={props.disabled}
      fullWidth={props.fullWidth}
      renderInput={(params) => (
        <BaabTextField
          {...params}
          digits="none"
          label={props.label}
          helperText={props.helperText}
          error={props.error}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading && <CircularProgress size={18} />}
                {params.InputProps.endAdornment}
                {/* The form receives the option value, not its label. */}
                {props.name && <input type="hidden" name={props.name} value={(value !== undefined ? value : own) ?? ""} />}
              </>
            ),
          }}
        />
      )}
    />
  );
}

import { useMemo, useState, type ReactNode } from "react";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalaliV3/index.js";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3/index.js";
import { faIR } from "@mui/x-date-pickers/locales/index.js";
import { Stack } from "./adapters/mui/index.js";
import { useBaab } from "./core/provider/index.js";
import { formatDigits, toEnglishDigits } from "./core/localization/index.js";

const persianWeekDays = ["ی", "د", "س", "چ", "پ", "ج", "ش"];

class PersianJalaliAdapter extends AdapterDateFnsJalali {
  constructor(...args: ConstructorParameters<typeof AdapterDateFnsJalali>) {
    super(...args);
    const { format, formatByString, formatNumber, parse } = this;
    this.formatTokenMap = { ...this.formatTokenMap, yyyy: { sectionType: "year", contentType: "digit", maxLength: 4 } };
    this.format = (value, key) => formatDigits(format(value, key), "fa");
    this.formatByString = (value, pattern) => formatDigits(formatByString(value, pattern), "fa");
    this.formatNumber = (value) => formatDigits(formatNumber(value), "fa");
    this.parse = (value, pattern) => parse(toEnglishDigits(value), pattern);
  }
}

function CalendarProvider({ children }: { children: ReactNode }) {
  const { settings } = useBaab();
  const jalali = settings.calendar === "jalali";
  const adapter = useMemo(() => (!jalali ? AdapterDateFns : settings.digits === "fa" ? PersianJalaliAdapter : AdapterDateFnsJalali),
    [jalali, settings.digits]);
  return <LocalizationProvider key={settings.calendar} dateAdapter={adapter}
    localeText={settings.locale === "fa" ? faIR.components.MuiLocalizationProvider.defaultProps.localeText : undefined}>{children}</LocalizationProvider>;
}

export interface BaabDatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (value: Date | null) => void;
  label?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  format?: string;
}
export function BaabDatePicker(props: BaabDatePickerProps) {
  const { settings } = useBaab();
  return <CalendarProvider><DatePicker
    {...props}
    dayOfWeekFormatter={settings.calendar === "jalali" && settings.locale === "fa"
      ? (date: Date) => persianWeekDays[date.getDay()] : undefined}
  /></CalendarProvider>;
}

export interface BaabTimePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (value: Date | null) => void;
  label?: string;
  disabled?: boolean;
}
export function BaabTimePicker(props: BaabTimePickerProps) {
  const { settings } = useBaab();
  return <CalendarProvider><TimePicker ampm={settings.locale !== "fa"} {...props} /></CalendarProvider>;
}

export type BaabDateRange = [Date | null, Date | null];
export interface BaabDateRangePickerProps {
  value?: BaabDateRange;
  defaultValue?: BaabDateRange;
  onChange?: (value: BaabDateRange) => void;
  startLabel?: string;
  endLabel?: string;
  disabled?: boolean;
}
export function BaabDateRangePicker(props: BaabDateRangePickerProps) {
  const { value, defaultValue, onChange, disabled } = props;
  const { settings } = useBaab();
  const fa = settings.locale === "fa";
  const [own, setOwn] = useState<BaabDateRange>(defaultValue ?? [null, null]);
  const [start, end] = value ?? own;
  const update = (next: BaabDateRange) => { setOwn(next); onChange?.(next); };
  return <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
    <BaabDatePicker label={props.startLabel ?? (fa ? "از تاریخ" : "Start date")} value={start}
      maxDate={end ?? undefined} disabled={disabled} onChange={(date) => update([date, end])} />
    <BaabDatePicker label={props.endLabel ?? (fa ? "تا تاریخ" : "End date")} value={end}
      minDate={start ?? undefined} disabled={disabled} onChange={(date) => update([start, date])} />
  </Stack>;
}

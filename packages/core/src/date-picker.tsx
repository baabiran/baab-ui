import { useMemo } from "react";
import { DatePicker, LocalizationProvider, type DatePickerProps } from "@mui/x-date-pickers";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalaliV3/index.js";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3/index.js";
import { faIR } from "@mui/x-date-pickers/locales/index.js";
import { useBaab } from "./core/provider/index.js";
import { formatDigits, toEnglishDigits } from "./core/localization/index.js";

// Indexed by Date#getDay(), Sunday first.
const persianWeekDays = ["ی", "د", "س", "چ", "پ", "ج", "ش"];

/** Jalali adapter that shows Persian digits and accepts them when typed. */
class PersianJalaliAdapter extends AdapterDateFnsJalali {
  constructor(...args: ConstructorParameters<typeof AdapterDateFnsJalali>) {
    super(...args);
    const { format, formatByString, formatNumber, parse } = this;
    // MUI detects padded years by an ASCII "0", so state the year length explicitly.
    this.formatTokenMap = { ...this.formatTokenMap, yyyy: { sectionType: "year", contentType: "digit", maxLength: 4 } };
    this.format = (value, key) => formatDigits(format(value, key), "fa");
    this.formatByString = (value, pattern) => formatDigits(formatByString(value, pattern), "fa");
    this.formatNumber = (value) => formatDigits(formatNumber(value), "fa");
    this.parse = (value, pattern) => parse(toEnglishDigits(value), pattern);
  }
}

export type BaabDatePickerProps = DatePickerProps<Date>;

/** `value` is always a normal `Date`; only the calendar shown to the user changes. */
export function BaabDatePicker(props: BaabDatePickerProps) {
  const { settings } = useBaab();
  const jalali = settings.calendar === "jalali";
  const adapter = useMemo(
    () => (!jalali ? AdapterDateFns : settings.digits === "fa" ? PersianJalaliAdapter : AdapterDateFnsJalali),
    [jalali, settings.digits],
  );
  return (
    <LocalizationProvider
      key={settings.calendar}
      dateAdapter={adapter}
      localeText={settings.locale === "fa" ? faIR.components.MuiLocalizationProvider.defaultProps.localeText : undefined}
    >
      <DatePicker<Date>
        {...(jalali && settings.locale === "fa"
          ? { dayOfWeekFormatter: (date: Date) => persianWeekDays[date.getDay()] }
          : {})}
        {...props}
      />
    </LocalizationProvider>
  );
}

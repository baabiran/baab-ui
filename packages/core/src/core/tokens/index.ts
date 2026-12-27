export const tokens = {
  color: {
    primary: "#1976d2",
    secondary: "#9c27b0",
    background: "#ffffff",
    text: "#1f1f1f",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  fontFamily: {
    fa: "Vazirmatn, sans-serif",
    en: "Roboto, sans-serif",
  },
} as const;

export type Locale = "fa" | "en";
export type DigitStyle = "fa" | "en";
export type Calendar = "jalali" | "gregorian";

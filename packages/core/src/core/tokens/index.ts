export const tokens = {
  color: {
    // BAAB IRAN brand palette preview: forest green, charcoal and soft sage.
    primary: "#123C35",
    secondary: "#1F7A62",
    background: "#FFFFFF",
    surface: "#F7FAF8",
    text: "#202826",
    textSecondary: "#586762",
    border: "#DCE5E1",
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

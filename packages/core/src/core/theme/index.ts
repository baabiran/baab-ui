import { createTheme } from "../../adapters/mui";
import { tokens } from "../tokens";

export function createBaabTheme(locale: "fa" | "en", direction: "rtl" | "ltr") {
  return createTheme({
    direction,
    typography: {
      fontFamily: locale === "fa" ? tokens.fontFamily.fa : tokens.fontFamily.en,
    },
    palette: {
      primary: { main: tokens.color.primary },
      secondary: { main: tokens.color.secondary },
      background: { default: tokens.color.background },
      text: { primary: tokens.color.text },
    },
  });
}

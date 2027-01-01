import { createTheme, materialFaIR } from "../../adapters/mui/index.js";
import { tokens } from "../tokens/index.js";

export interface BaabTheme {
  direction: "rtl" | "ltr";
  typography: { fontFamily: string };
  shape: { borderRadius: number };
  palette: {
    primary: { main: string };
    secondary: { main: string };
    background: { default: string; paper: string };
    text: { primary: string; secondary: string };
    divider: string;
  };
  components?: {
    MuiAlert?: { defaultProps?: { closeText?: string } };
    [componentName: string]: unknown;
  };
}

export function createBaabTheme(locale: "fa" | "en", direction: "rtl" | "ltr"): BaabTheme {
  return createTheme(
    {
      direction,
      typography: { fontFamily: locale === "fa" ? tokens.fontFamily.fa : tokens.fontFamily.en },
      shape: { borderRadius: tokens.radius.md },
      palette: {
        primary: { main: tokens.color.primary },
        secondary: { main: tokens.color.secondary },
        background: { default: tokens.color.background, paper: tokens.color.surface },
        text: { primary: tokens.color.text, secondary: tokens.color.textSecondary },
        divider: tokens.color.border,
      },
      components: {
        MuiOutlinedInput: { styleOverrides: { notchedOutline: { borderColor: tokens.color.border } } },
      },
    },
    locale === "fa" ? materialFaIR : {},
  ) as unknown as BaabTheme;
}

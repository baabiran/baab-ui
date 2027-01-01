import { createTheme } from "../../adapters/mui/index.js";
// The CommonJS build is the one path both Node ESM and bundlers resolve in MUI v6.
// @ts-ignore -- no type declarations for this path
import { faIR } from "@mui/material/node/locale/index.js";
import { tokens } from "../tokens/index.js";

export function createBaabTheme(locale: "fa" | "en", direction: "rtl" | "ltr") {
  return createTheme(
    {
      direction,
      typography: {
        fontFamily: locale === "fa" ? tokens.fontFamily.fa : tokens.fontFamily.en,
      },
      shape: { borderRadius: tokens.radius.md },
      palette: {
        primary: { main: tokens.color.primary },
        secondary: { main: tokens.color.secondary },
        background: {
          default: tokens.color.background,
          paper: tokens.color.surface,
        },
        text: {
          primary: tokens.color.text,
          secondary: tokens.color.textSecondary,
        },
        divider: tokens.color.border,
      },
      components: {
        MuiOutlinedInput: {
          styleOverrides: {
            notchedOutline: {
              borderColor: tokens.color.border,
            },
          },
        },
      },
    },
    locale === "fa" ? faIR : {},
  );
}

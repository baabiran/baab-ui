import { createContext, useContext, useState, useEffect, useMemo, useCallback, type ReactNode } from "react";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "../../adapters/mui/index.js";
import { createBaabTheme } from "../theme/index.js";
import { defaultSettings, type LocalizationSettings } from "../localization/index.js";

interface BaabContextValue {
  settings: LocalizationSettings;
  setLocale: (locale: "fa" | "en") => void;
}

export const BaabContext = createContext<BaabContextValue | null>(null);

export function useBaab() {
  const ctx = useContext(BaabContext);
  if (!ctx) throw new Error("useBaab must be used within BAABProvider");
  return ctx;
}

export interface BAABProviderProps {
  locale?: "fa" | "en";
  children: ReactNode;
}

function normalizeLocale(locale?: string): "fa" | "en" {
  return locale === "en" ? "en" : "fa";
}

function createEmotionCache(direction: "rtl" | "ltr") {
  return createCache({
    key: direction === "rtl" ? "muirtl" : "muiltr",
    stylisPlugins: direction === "rtl" ? [prefixer, rtlPlugin] : [prefixer],
  });
}

export function BAABProvider({ locale = "fa", children }: BAABProviderProps) {
  const fromProp = normalizeLocale(locale);
  const [state, setState] = useState(() => ({ fromProp, current: fromProp }));

  // Follow the `locale` prop when the parent changes it, while still allowing setLocale.
  if (state.fromProp !== fromProp) setState({ fromProp, current: fromProp });

  const settings = useMemo(() => defaultSettings(state.current), [state.current]);
  const cache = useMemo(() => createEmotionCache(settings.direction), [settings.direction]);
  const setLocale = useCallback((next: "fa" | "en") => {
    setState((prev) => ({ ...prev, current: normalizeLocale(next) }));
  }, []);

  useEffect(() => {
    const prevLang = document.documentElement.lang;
    const prevDir = document.documentElement.dir;
    document.documentElement.lang = settings.locale;
    document.documentElement.dir = settings.direction;
    return () => {
      document.documentElement.lang = prevLang;
      document.documentElement.dir = prevDir;
    };
  }, [settings.locale, settings.direction]);

  const value = useMemo<BaabContextValue>(() => ({ settings, setLocale }), [settings, setLocale]);
  const theme = createBaabTheme(settings.locale, settings.direction);

  return (
    <BaabContext.Provider value={value}>
      <CacheProvider value={cache}>
        <MuiThemeProvider theme={theme as any}>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      </CacheProvider>
    </BaabContext.Provider>
  );
}

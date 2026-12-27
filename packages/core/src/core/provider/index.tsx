import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from "react";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "../../adapters/mui";
import { createBaabTheme } from "../theme";
import { defaultSettings, type LocalizationSettings } from "../localization";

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
    stylisPlugins: direction === "rtl" ? [rtlPlugin] : [],
  });
}

export function BAABProvider({ locale = "fa", children }: BAABProviderProps) {
  const initial = normalizeLocale(locale);
  const [settings, setSettings] = useState<LocalizationSettings>(() => defaultSettings(initial));
  const [cache, setCache] = useState(() => createEmotionCache(defaultSettings(initial).direction));

  const setLocale = (next: "fa" | "en") => {
    const normalized = normalizeLocale(next);
    const nextSettings = defaultSettings(normalized);
    setSettings(nextSettings);
    setCache(createEmotionCache(nextSettings.direction));
  };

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

  const value = useMemo<BaabContextValue>(() => ({ settings, setLocale }), [settings]);
  const theme = createBaabTheme(settings.locale, settings.direction);

  return (
    <BaabContext.Provider value={value}>
      <CacheProvider value={cache}>
        <MuiThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      </CacheProvider>
    </BaabContext.Provider>
  );
}

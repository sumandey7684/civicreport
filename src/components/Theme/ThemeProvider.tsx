import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

type ThemeProviderContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /** Resolved theme applied to the document (same as `theme` — no system mode). */
  actualTheme: Theme;
};

const STORAGE_KEY = "theme";

const ThemeProviderContext = createContext<ThemeProviderContextType | undefined>(
  undefined
);

export function useTheme() {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

/**
 * Resolve persisted preference.
 * - Explicit light/dark are kept.
 * - Legacy `system` migrates once to the OS preference at migration time.
 * - Missing / unknown values default to light.
 */
export function resolveStoredTheme(
  stored: string | null,
  prefersDark = false
): Theme {
  if (stored === "light" || stored === "dark") return stored;
  if (stored === "system") {
    return prefersDark ? "dark" : "light";
  }
  return "light";
}

function applyThemeClass(theme: Theme) {
  const root = window.document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";

    const stored = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const resolved = resolveStoredTheme(stored, prefersDark);

    // Persist migration away from `system` (and normalize unknown values)
    if (stored !== resolved) {
      localStorage.setItem(STORAGE_KEY, resolved);
    }

    applyThemeClass(resolved);
    return resolved;
  });

  const setTheme = (next: Theme) => {
    setThemeState(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyThemeClass(next);
  };

  useEffect(() => {
    applyThemeClass(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <ThemeProviderContext.Provider
      value={{
        theme,
        setTheme,
        actualTheme: theme,
      }}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
}

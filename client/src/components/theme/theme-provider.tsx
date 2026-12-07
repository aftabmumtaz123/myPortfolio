"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

type Theme = "dark" | "light";
type ThemeMode = Theme | "system";
type ThemeContextValue = { theme: Theme; mode: ThemeMode; toggleTheme: () => void; setMode: (mode: ThemeMode) => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

function systemTheme(): Theme {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [mode, setModeState] = useState<ThemeMode>("dark");
  const [theme, setTheme] = useState<Theme>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const storageKey = isAdmin ? "devstak-admin-theme" : "devstak-public-theme";
    const load = async () => {
      let preferred: ThemeMode = "dark";
      if (isAdmin) {
        const saved = window.localStorage.getItem(storageKey);
        if (saved === "light" || saved === "dark") preferred = saved;
      } else {
        try {
          const response = await fetch(`${API_URL}/settings`, { cache: "no-store" });
          if (response.ok) {
            const payload = await response.json() as { data?: { publicTheme?: ThemeMode; accentColor?: string } };
            const published = payload.data?.publicTheme;
            if (published === "dark" || published === "light" || published === "system") preferred = published;
            if (payload.data?.accentColor && /^#[0-9A-Fa-f]{6}$/.test(payload.data.accentColor)) document.documentElement.style.setProperty("--purple", payload.data.accentColor);
          }
        } catch { /* Keep the branded dark fallback when settings are unavailable. */ }
        const visitorChoice = window.localStorage.getItem(storageKey);
        if (visitorChoice === "light" || visitorChoice === "dark") preferred = visitorChoice;
      }
      if (!active) return;
      const resolved = preferred === "system" ? systemTheme() : preferred;
      setModeState(preferred);
      setTheme(resolved);
      document.documentElement.dataset.theme = resolved;
      setReady(true);
    };
    void load();
    return () => { active = false; };
  }, [isAdmin]);

  useEffect(() => {
    if (mode !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const update = () => setTheme(media.matches ? "light" : "dark");
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, [mode]);

  useEffect(() => {
    if (ready) document.documentElement.dataset.theme = theme;
  }, [theme, ready]);

  const setMode = useCallback((next: ThemeMode) => {
    const storageKey = isAdmin ? "devstak-admin-theme" : "devstak-public-theme";
    setModeState(next);
    const resolved = next === "system" ? systemTheme() : next;
    setTheme(resolved);
    if (next === "dark" || next === "light") window.localStorage.setItem(storageKey, next);
    else window.localStorage.removeItem(storageKey);
  }, [isAdmin]);

  const toggleTheme = useCallback(() => setMode(theme === "dark" ? "light" : "dark"), [setMode, theme]);
  const value = useMemo(() => ({ theme, mode, toggleTheme, setMode }), [theme, mode, toggleTheme, setMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}

"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/theme-provider";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[.04] text-white/70 transition hover:border-purple/40 hover:text-white ${compact ? "h-9 w-9" : "h-10 px-3 text-xs"}`}>
      {theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}
      {!compact && <span>{theme === "dark" ? "Light" : "Dark"}</span>}
    </button>
  );
}

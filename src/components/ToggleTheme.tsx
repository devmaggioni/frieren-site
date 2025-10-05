"use client";

import { useThemeProvider } from "@/providers/ThemeProvider";

export function ToggleTheme() {
  const { theme, setTheme } = useThemeProvider();
  return (
    <button
      className="bg-button text-button-text dark:bg-button-d dark:text-button-text-d h-10 rounded-2xl p-2"
      onClick={setTheme}
    >
      set theme {theme}
    </button>
  );
}

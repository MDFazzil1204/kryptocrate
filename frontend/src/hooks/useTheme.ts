
import { useEffect, useState } from "react";
import type { ThemeMode } from "../types/file";

const STORAGE_KEY = "cloudspace-theme";

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (
      saved === "light" ||
      saved === "dark" ||
      saved === "system"
    ) {
      return saved;
    }
  } catch {
    // Fall back to system appearance if storage is unavailable.
  }

  return "system";
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const applyTheme = () => {
      const resolvedTheme =
        theme === "system"
          ? media.matches
            ? "dark"
            : "light"
          : theme;

      document.documentElement.dataset.theme = resolvedTheme;
    };

    applyTheme();

    if (theme === "system") {
      media.addEventListener("change", applyTheme);
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The theme still works for the current session.
    }

    return () => {
      media.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  return {
    theme,
    setTheme,
  };
}

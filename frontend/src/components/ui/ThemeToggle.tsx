
import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemeMode } from "../../types/file";

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}

export default function ThemeToggle({
  theme,
  onChange,
}: ThemeToggleProps) {
  return (
    <div className="theme-toggle" aria-label="Appearance settings">
      <button
        type="button"
        title="Light mode"
        aria-label="Light mode"
        aria-pressed={theme === "light"}
        className={theme === "light" ? "active" : ""}
        onClick={() => onChange("light")}
      >
        <Sun size={16} />
      </button>

      <button
        type="button"
        title="Dark mode"
        aria-label="Dark mode"
        aria-pressed={theme === "dark"}
        className={theme === "dark" ? "active" : ""}
        onClick={() => onChange("dark")}
      >
        <Moon size={16} />
      </button>

      <button
        type="button"
        title="System default"
        aria-label="System default"
        aria-pressed={theme === "system"}
        className={theme === "system" ? "active" : ""}
        onClick={() => onChange("system")}
      >
        <Monitor size={16} />
      </button>
    </div>
  );
}

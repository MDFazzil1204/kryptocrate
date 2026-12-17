
import { Menu, Search } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import type { AppSection, ThemeMode } from "../../types/file";

interface TopbarProps {
  activeSection: AppSection;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onMenuClick: () => void;
}

export default function Topbar({
  activeSection,
  theme,
  onThemeChange,
  onMenuClick
}: TopbarProps) {
  return (
    <header className="app-topbar">
      <div className="topbar-start">
        <button
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div className="topbar-breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <strong>{activeSection}</strong>
        </div>
      </div>

      <div className="topbar-end">
        <div className="topbar-search-hint">
          <Search size={16} />
          <span>Search your workspace</span>
        </div>

        <ThemeToggle
          theme={theme}
          onChange={onThemeChange}
        />

        <div className="topbar-profile">C</div>
      </div>
    </header>
  );
}


import { useState } from "react";
import {
  Cloud,
  ArrowRight,
  FolderOpen,
  Clock3,
  Share2,
  Star,
  Trash2
} from "lucide-react";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Dashboard from "./pages/Dashboard";

import { useTheme } from "./hooks/useTheme";
import type { AppSection } from "./types/file";

import "./styles/theme.css";
import "./App.css";

function App() {
  const { theme, setTheme } = useTheme();

  const [activeSection, setActiveSection] =
    useState<AppSection>("Overview");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [notice, setNotice] = useState("");

  const handleConnect = () => {
    setNotice(
      "Google Drive authentication is our next milestone. Your existing backend will be used for the secure connection."
    );
  };

  const sectionDetails: Record<
    Exclude<AppSection, "Overview">,
    { icon: typeof FolderOpen; description: string }
  > = {
    "My Files": {
      icon: FolderOpen,
      description: "Your connected cloud files will appear here."
    },
    Recent: {
      icon: Clock3,
      description: "Recently accessed files will appear here."
    },
    Shared: {
      icon: Share2,
      description: "Files shared with you will appear here."
    },
    Starred: {
      icon: Star,
      description: "Your favourite files will appear here."
    },
    Trash: {
      icon: Trash2,
      description: "Deleted files will appear here when cloud storage is connected."
    }
  };

  const currentSection =
    activeSection === "Overview"
      ? null
      : sectionDetails[activeSection];
const CurrentSectionIcon = currentSection?.icon;
  return (
    <div className="cloudspace-app">

      <Sidebar
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          setNotice("");
        }}
        onConnect={handleConnect}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-main">

        <Topbar
          activeSection={activeSection}
          theme={theme}
          onThemeChange={setTheme}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="app-content">

          {notice && (
            <div className="app-notice" role="status">
              <Cloud size={18} />
              <span>{notice}</span>

              <button
                onClick={() => setNotice("")}
                aria-label="Dismiss notification"
              >
                ×
              </button>
            </div>
          )}

          {activeSection === "Overview" ? (
            <Dashboard onConnect={handleConnect} />
          ) : currentSection ? (
            <section className="placeholder-page">
              <div className="placeholder-icon">
                {CurrentSectionIcon && <CurrentSectionIcon size={32} />}
              </div>

              <span className="placeholder-kicker">
                CLOUDSPACE WORKSPACE
              </span>

              <h1>{activeSection}</h1>

              <p>{currentSection.description}</p>

              <button onClick={() => setActiveSection("Overview")}>
                Back to overview
                <ArrowRight size={16} />
              </button>
            </section>
          ) : null}

        </main>
      </div>
    </div>
  );
}

export default App;

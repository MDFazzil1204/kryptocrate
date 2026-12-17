
import {
  Cloud,
  LayoutDashboard,
  Folder,
  Clock3,
  Share2,
  Star,
  Trash2,
  Plus,
  X
} from "lucide-react";

import type { AppSection } from "../../types/file";

interface SidebarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onConnect: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My Files", icon: Folder },
  { label: "Recent", icon: Clock3 },
  { label: "Shared", icon: Share2 },
  { label: "Starred", icon: Star },
  { label: "Trash", icon: Trash2 }
] satisfies { label: AppSection; icon: typeof Folder }[];

export default function Sidebar({
  activeSection,
  onNavigate,
  onConnect,
  isOpen,
  onClose
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`app-sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-symbol">
            <Cloud size={23} />
          </div>

          <span>Cloud<span className="brand-accent">Space</span></span>

          <button
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-workspace">
          <div className="workspace-avatar">C</div>

          <div className="workspace-details">
            <strong>My workspace</strong>
            <span>Personal space</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-navigation" aria-label="Main navigation">
          {menuItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`sidebar-link ${
                activeSection === label ? "sidebar-link-active" : ""
              }`}
              onClick={() => {
                onNavigate(label);
                onClose();
              }}
              aria-current={activeSection === label ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-connect-card">
            <div className="connect-card-icon">
              <Cloud size={19} />
            </div>

            <strong>Connect your cloud</strong>
            <span>Bring your files into one workspace.</span>

            <button onClick={onConnect}>
              Connect storage <Plus size={15} />
            </button>
          </div>

          <div className="sidebar-footer">
            <div className="footer-avatar">C</div>
            <div>
              <strong>CloudSpace</strong>
              <span>Personal workspace</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}


import {
  Cloud,
  FolderOpen,
  Search,
  ShieldCheck,
  ArrowRight,
  Upload
} from "lucide-react";

interface DashboardProps {
  onConnect: () => void;
}

export default function Dashboard({ onConnect }: DashboardProps) {
  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome">
        <div className="welcome-copy">
          <div className="welcome-eyebrow">
            <span className="welcome-dot" />
            YOUR PERSONAL CLOUD WORKSPACE
          </div>

          <h1>
            Everything in one place.
            <br />
            <span>Finally, organised.</span>
          </h1>

          <p>
            A simpler way to access, organise and manage
            your cloud files.
          </p>

          <div className="welcome-actions">
            <button
              className="dashboard-primary-button"
              onClick={onConnect}
            >
              <Cloud size={18} />
              Connect Google Drive
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="welcome-caption">
            Your files stay in your own cloud account.
          </div>
        </div>

        <div className="welcome-visual" aria-hidden="true">
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />
          <div className="visual-cloud">
            <Cloud size={86} strokeWidth={1.25} />
          </div>

          <div className="visual-file visual-file-one">
            <FolderOpen size={23} />
          </div>

          <div className="visual-file visual-file-two">
            <Search size={21} />
          </div>

          <div className="visual-file visual-file-three">
            <ShieldCheck size={21} />
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-title">
          <div>
            <h2>Your cloud workspace</h2>
            <p>Start by connecting your storage provider.</p>
          </div>
        </div>

        <div className="empty-cloud-state">
          <div className="empty-cloud-icon">
            <Cloud size={30} />
          </div>

          <h3>No cloud storage connected yet</h3>

          <p>
            Connect Google Drive to start browsing your real files
            and folders from CloudSpace.
          </p>

          <button onClick={onConnect}>
            <Upload size={16} />
            Connect your storage
          </button>
        </div>
      </section>

      <section className="getting-started">
        <div className="section-title">
          <div>
            <h2>Made simple for you</h2>
            <p>Everything you need, without the complexity.</p>
          </div>
        </div>

        <div className="benefit-grid">
          <article className="benefit-card">
            <div className="benefit-icon benefit-purple">
              <FolderOpen size={21} />
            </div>
            <h3>One organised space</h3>
            <p>
              Browse folders and files without jumping
              between different screens.
            </p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon benefit-blue">
              <Search size={21} />
            </div>
            <h3>Find things faster</h3>
            <p>
              Discover your files with straightforward
              search and useful filters.
            </p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon benefit-green">
              <ShieldCheck size={21} />
            </div>
            <h3>Your cloud, your control</h3>
            <p>
              Your files remain with your cloud provider.
              CloudSpace provides a unified way to manage them.
            </p>
          </article>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>CloudSpace</span>
        <span>A simpler home for your files.</span>
      </footer>
    </div>
  );
}

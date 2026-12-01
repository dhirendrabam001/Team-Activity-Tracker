import { NavLink } from "react-router-dom";
import {
  CalendarDays,
  CheckSquare,
  Folder,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import "./Sidebar.css";

export interface SidebarProjectItem {
  id: string;
  name: string;
  taskCount: number;
}

interface SidebarProps {
  brandTitle: string;
  userName: string;
  projects?: SidebarProjectItem[];
  isOpen: boolean;
  onSignOut: () => void;
  onClose: () => void;
}

const workspaceLinks = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard, end: true },
  { to: "/projects", label: "Projects", Icon: Folder, end: false },
  { to: "/tasks", label: "My Tasks", Icon: CheckSquare, end: false },
  { to: "/activity", label: "Activity", Icon: CalendarDays, end: false },
] as const;

const Sidebar = ({
  brandTitle,
  userName,
  projects = [],
  isOpen,
  onSignOut,
  onClose,
}: SidebarProps) => {
  return (
    <aside
      id="appSidebar"
      className={`app-sidebar${isOpen ? " is-open" : ""}`}
      aria-label="Sidebar navigation"
    >
      <div className="app-sidebar-head">
        <div className="app-sidebar-brand-mark" aria-hidden="true">
          <Menu size={21} />
        </div>
        <div className="app-sidebar-brand-copy">
          <span className="app-sidebar-brand">{brandTitle}</span>
          <span className="app-sidebar-workspace">Team Workspace</span>
        </div>
        <button
          type="button"
          className="app-sidebar-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={19} />
        </button>
      </div>

      <nav className="app-sidebar-nav" aria-label="Main navigation">
        <div className="app-sidebar-section">
          <p className="app-sidebar-label">Workspace</p>
          <ul className="app-sidebar-list">
            {workspaceLinks.map(({ to, label, Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `app-sidebar-item${isActive ? " is-active" : ""}`
                  }
                  onClick={onClose}
                >
                  <Icon size={17} className="app-sidebar-icon" />
                  <span>{label}</span>
                </NavLink>
                {to === "/projects" && projects.length > 0 && (
                  <ul className="app-sidebar-projects">
                    {projects.map((project) => (
                      <li key={project.id}>
                        <NavLink
                          to={`/projects/${encodeURIComponent(project.id)}`}
                          className={({ isActive }) =>
                            `app-sidebar-project${isActive ? " is-active" : ""}`
                          }
                          onClick={onClose}
                        >
                          <span className="app-sidebar-project-name">
                            {project.name}
                          </span>
                          <span className="app-sidebar-badge">
                            {project.taskCount}
                          </span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="app-sidebar-section app-sidebar-preferences">
          <p className="app-sidebar-label">Preferences</p>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `app-sidebar-item${isActive ? " is-active" : ""}`
            }
            onClick={onClose}
          >
            <Settings size={17} className="app-sidebar-icon" />
            <span>Settings</span>
          </NavLink>
        </div>
      </nav>

      <div className="app-sidebar-foot">
        <div className="app-sidebar-user" aria-label={`Signed in as ${userName}`}>
          <span className="app-sidebar-avatar" aria-hidden="true">
            {userName.trim().charAt(0).toUpperCase()}
          </span>
          <span className="app-sidebar-user-name">{userName}</span>
        </div>
        <button
          type="button"
          className="app-sidebar-signout"
          onClick={onSignOut}
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

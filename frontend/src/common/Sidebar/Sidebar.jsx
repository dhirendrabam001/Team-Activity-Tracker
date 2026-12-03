import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import axios from "axios";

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
import { USER_API_END_POINT } from "@/apis/apis";
import { showPromise } from "@/utils/toast";
import { logout } from "@/redux/authSlice";

const workspaceLinks = [
  { to: "/dashboard", label: "Dashboard", Icon: LayoutDashboard, end: true },
  { to: "/projects", label: "Projects", Icon: Folder, end: false },
  { to: "/tasks", label: "My Tasks", Icon: CheckSquare, end: false },
  { to: "/activity", label: "Activity", Icon: CalendarDays, end: false },
];

const Sidebar = ({ brandTitle, userName, projects = [], isOpen, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  // Logout user
  const handleLogout = async () => {
    try {
      setLoading(true);

      await showPromise(
        axios.post(
          `${USER_API_END_POINT}/logout`,
          {},
          { withCredentials: true },
        ),
        {
          pending: "Logging out...",
          success: "Logged out successfully!",
          error: "Logout failed",
        },
      );

      // Clear Redux user data
      dispatch(logout());

      // Redirect to login
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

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
      </nav>

      <div className="app-sidebar-foot">
        <div
          className="app-sidebar-user"
          aria-label={`Signed in as ${userName}`}
        >
          <span className="app-sidebar-avatar" aria-hidden="true">
            {userName?.trim().charAt(0).toUpperCase()}
          </span>

          <span className="app-sidebar-user-name">{userName}</span>
        </div>

        <button
          type="button"
          className="app-sidebar-signout"
          onClick={handleLogout}
          disabled={loading}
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

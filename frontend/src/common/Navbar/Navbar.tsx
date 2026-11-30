import { Menu, Search } from "lucide-react";
import "./Navbar.css";

interface NavbarProps {
  title: string;
  subtitle: string;
  userName: string;
  onMenuClick: () => void;
}

const Navbar = ({ title, subtitle, userName, onMenuClick }: NavbarProps) => {
  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <header className="app-navbar">
      <div className="app-navbar-heading">
        <button
          type="button"
          className="app-navbar-menu"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-controls="appSidebar"
        >
          <Menu size={20} />
        </button>
        <div className="app-navbar-title-group">
          <h1 className="app-navbar-title">{title}</h1>
          <p className="app-navbar-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="app-navbar-actions">
        <label className="app-navbar-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search your workspace"
            aria-label="Search your workspace"
          />
        </label>

        <span className="app-navbar-divider" aria-hidden="true" />

        <div className="app-navbar-profile" aria-label={`Signed in as ${userName}`}>
          <span className="app-navbar-avatar" aria-hidden="true">
            {initials}
          </span>
          <span className="app-navbar-profile-name">{userName}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
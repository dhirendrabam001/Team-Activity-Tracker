import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import "../App.css";
import Navbar from "../common/Navbar/Navbar";
import Sidebar from "../common/Sidebar/Sidebar";

const userName = "Dhiren";

const pageDetails: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Your team's work, all in one place",
  },
  "/projects": {
    title: "Projects",
    subtitle: "Organize and track your team projects",
  },
  "/tasks": {
    title: "My Tasks",
    subtitle: "Stay on top of your work",
  },
  "/activity": {
    title: "Activity",
    subtitle: "Recent updates from your workspace",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Manage your workspace preferences",
  },
};

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const pagePath = pathname.startsWith("/projects/") ? "/projects" : pathname;
  const page = pageDetails[pagePath] ?? {
    title: "Page not found",
    subtitle: "This page isn't available",
  };

  return (
    <div className="app-layout">
      <Sidebar
        brandTitle="TaskFlow"
        userName={userName}
        projects={[]}
        isOpen={sidebarOpen}
        onSignOut={() => {}}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          type="button"
          className="app-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <div className="app-main">
        <Navbar
          title={page.title}
          subtitle={page.subtitle}
          userName={userName}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;

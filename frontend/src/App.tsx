import { Navigate, Route, Routes, useParams } from "react-router-dom";
import Login from "./auth/Login/Login";
import Register from "./auth/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Layout from "./layout/layout";
import Projects from "./pages/Projects/Projects";
import Tasks from "./pages/Tasks/Tasks";
import Activity from "./pages/Activity/Activity";
import Settings from "./pages/Settings/Settings";

function PagePlaceholder({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="app-welcome" aria-labelledby="workspace-page-title">
      <span className="app-welcome-eyebrow">{eyebrow}</span>
      <h2 id="workspace-page-title">{title}</h2>
      <p>{description}</p>
    </section>
  );
}

function ProjectPage() {
  const { projectId } = useParams();

  return (
    <PagePlaceholder
      eyebrow="PROJECT"
      title={projectId ?? "Project"}
      description="Project details and tasks will appear here."
    />
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:projectId" element={<ProjectPage />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="activity" element={<Activity />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

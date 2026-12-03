import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import axios from "axios";

import Login from "./auth/Login/Login";
import Register from "./auth/Register/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import Layout from "./layout/layout";
import Projects from "./pages/Projects/Projects";
import Tasks from "./pages/Tasks/Tasks";
import Activity from "./pages/Activity/Activity";
import Settings from "./pages/Settings/Settings";
import { USER_PROFILE_API_END_POINT } from "@/apis/apis";
import { logout, setAuthError, setUser } from "@/redux/authSlice";

function PagePlaceholder({ eyebrow, title, description }) {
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
  const dispatch = useDispatch();
  const authStatus = useSelector((store) => store.auth.status);

  useEffect(() => {
    if (authStatus !== "checking") return undefined;

    let isActive = true;

    const verifySession = async () => {
      try {
        const response = await axios.get(
          `${USER_PROFILE_API_END_POINT}/me`,
          { withCredentials: true },
        );

        if (!response.data.success || !response.data.data) {
          throw new Error("Unable to verify your session.");
        }

        if (isActive) {
          dispatch(setUser(response.data.data));
        }
      } catch (error) {
        if (!isActive) return;

        if (error.response?.status === 401) {
          dispatch(logout());
        } else {
          dispatch(
            setAuthError(
              "Unable to verify your session. Check the server connection and try again.",
            ),
          );
        }
      }
    };

    verifySession();

    return () => {
      isActive = false;
    };
  }, [authStatus, dispatch]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:projectId" element={<ProjectPage />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="activity" element={<Activity />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

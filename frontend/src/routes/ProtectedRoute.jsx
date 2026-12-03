import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const { user, status, error } = useSelector((store) => store.auth);
  const location = useLocation();

  if (status === "checking") {
    return (
      <main className="auth-route-state" role="status">
        Verifying your session...
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="auth-route-state" role="alert">
        <p>{error}</p>
        <button
          type="button"
          className="auth-route-retry"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

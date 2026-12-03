import { useState } from "react";
import { ArrowRight, FolderKanban, Lock, Mail } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

import "./Login.css";
import { USER_API_END_POINT } from "@/apis/apis";
import { showPromise } from "@/utils/toast";
import { setUser } from "@/redux/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const changeHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  // Login user
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await showPromise(
        axios.post(`${USER_API_END_POINT}/login`, input, {
          withCredentials: true,
        }),
        {
          pending: "Signing in...",
          success: "Login successful!",
          error: "Invalid email or password",
        },
      );

      if (response?.data?.success) {
        // Store user in Redux
        dispatch(setUser(response.data.data.user));

        // Clear form
        setInput({
          email: "",
          password: "",
        });

        const returnPath = location.state?.from?.pathname || "/dashboard";
        navigate(returnPath, { replace: true });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-glow" aria-hidden="true" />

      <section className="login-card" aria-labelledby="login-heading">
        <div className="login-brand">
          <span className="login-brand-mark" aria-hidden="true">
            <FolderKanban size={20} strokeWidth={2.2} />
          </span>
          <span className="login-brand-name">TaskFlow</span>
        </div>

        <header className="login-header">
          <h1 id="login-heading" className="login-title">
            Welcome back
          </h1>
          <p className="login-subtitle">
            Sign in to access your projects, boards, and team tasks.
          </p>
        </header>

        <form className="login-form" onSubmit={submitHandler}>
          <div className="login-field">
            <label className="login-label" htmlFor="login-email">
              Work email
            </label>

            <div className="login-input-wrap">
              <Mail size={16} className="login-input-icon" aria-hidden="true" />
              <input
                id="login-email"
                name="email"
                type="email"
                value={input.email}
                onChange={changeHandler}
                className="login-input"
                placeholder="name@company.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="login-field">
            <div className="login-label-row">
              <label className="login-label" htmlFor="login-password">
                Password
              </label>

              <Link to="/forgot-password" className="login-link-subtle">
                Forgot password?
              </Link>
            </div>

            <div className="login-input-wrap">
              <Lock size={16} className="login-input-icon" aria-hidden="true" />
              <input
                id="login-password"
                name="password"
                type="password"
                value={input.password}
                onChange={changeHandler}
                className="login-input"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button type="submit" className="login-submit" disabled={loading}>
            <span>{loading ? "Signing in..." : "Sign in"}</span>
            {!loading && <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </form>

        <footer className="login-footer">
          <span>New to the workspace?</span>
          <Link to="/register" className="login-link-accent">
            Create an account
          </Link>
        </footer>
      </section>
    </main>
  );
};

export default Login;

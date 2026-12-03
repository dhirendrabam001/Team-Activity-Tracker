import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, FolderKanban, Lock, Mail, User } from "lucide-react";
import axios from "axios";

import "./Register.css";
import { USER_API_END_POINT } from "@/apis/apis";
import { showPromise } from "@/utils/toast";

const Register = () => {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await showPromise(
        axios.post(`${USER_API_END_POINT}/register`, input, {
          withCredentials: true,
        }),
        {
          pending: "Creating account...",
          success: "Account created successfully!",
          error: "Failed to create account",
        },
      );

      if (response?.data?.success) {
        setInput({
          name: "",
          email: "",
          password: "",
        });

        navigate("/login");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <div className="register-glow" aria-hidden="true" />

      <section className="register-card" aria-labelledby="register-heading">
        <div className="register-brand">
          <span className="register-brand-mark" aria-hidden="true">
            <FolderKanban size={20} strokeWidth={2.2} />
          </span>
          <span className="register-brand-name">TaskFlow</span>
        </div>

        <header className="register-header">
          <h1 id="register-heading" className="register-title">
            Create your account
          </h1>
          <p className="register-subtitle">
            Set up your workspace to organize projects and track team tasks.
          </p>
        </header>

        <form onSubmit={submitHandler} className="register-form">
          <div className="register-field">
            <label className="register-label" htmlFor="register-name">
              Full name
            </label>
            <div className="register-input-wrap">
              <User
                size={16}
                className="register-input-icon"
                aria-hidden="true"
              />
              <input
                id="register-name"
                name="name"
                value={input.name}
                onChange={changeHandler}
                type="text"
                className="register-input"
                placeholder="Dhiren Bam"
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label className="register-label" htmlFor="register-email">
              Work email
            </label>
            <div className="register-input-wrap">
              <Mail
                size={16}
                className="register-input-icon"
                aria-hidden="true"
              />
              <input
                id="register-email"
                name="email"
                value={input.email}
                onChange={changeHandler}
                type="email"
                className="register-input"
                placeholder="name@company.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="register-field">
            <label className="register-label" htmlFor="register-password">
              Password
            </label>
            <div className="register-input-wrap">
              <Lock
                size={16}
                className="register-input-icon"
                aria-hidden="true"
              />
              <input
                id="register-password"
                name="password"
                value={input.password}
                onChange={changeHandler}
                type="password"
                className="register-input"
                placeholder="At least 8 characters"
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          <button type="submit" className="register-submit" disabled={loading}>
            <span>{loading ? "Creating account..." : "Create account"}</span>
            {!loading && <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </form>

        <footer className="register-footer">
          <span>Already have an account?</span>
          <Link to="/login" className="register-link-accent">
            Sign in
          </Link>
        </footer>
      </section>
    </main>
  );
};

export default Register;

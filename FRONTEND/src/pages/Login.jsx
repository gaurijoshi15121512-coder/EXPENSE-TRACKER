import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { state } = useLocation();

  const loginUser = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      const response = await API.post("/login", { email, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userName", response.data.name);
      navigate("/dashboard");
    } catch (error) {
      const status = error.response?.status;

      if (status === 404) setErrors({ email: "No account found with this email." });
      else if (status === 401) setErrors({ password: "Incorrect password. Please try again." });
      else if (status === 422) setErrors({ email: "Enter a valid email address." });
      else if (status === 429) setErrors({ form: "Too many attempts. Wait 5 minutes and try again." });
      else setErrors({ form: "We couldn’t reach the server. Please try again." });
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">◈</div>

        <div className="auth-label">
          EXPENSE TRACKER
        </div>

        <h1>Welcome back.</h1>

        <p className="auth-subtitle">
          Sign in and pick up where you left off.
        </p>

        <form className="auth-form" onSubmit={loginUser}>

          {state?.registered && <p className="auth-success" role="status">Account created. You can sign in now.</p>}
          {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              required
              onChange={(e) => { setEmail(e.target.value); setErrors({}); }}
            />
            {errors.email && <p className="auth-error" role="alert">{errors.email}</p>}
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              required
              onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
            />
            {errors.password && <p className="auth-error" role="alert">{errors.password}</p>}
          </div>

          <button
            className="auth-btn"
          >
            Sign In
            <span>→</span>
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">
            Create one
          </Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to home
        </Link>

      </div>

    </div>
  );
}

export default Login;
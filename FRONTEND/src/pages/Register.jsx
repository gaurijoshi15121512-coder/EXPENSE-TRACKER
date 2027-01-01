import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      await API.post("/register", { full_name: fullName, email, password });
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      const status = error.response?.status;

      if (status === 400) setErrors({ email: "This email is already registered." });
      else if (status === 422) setErrors({ form: "Use a valid email and a password of 6 to 72 characters." });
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

        <h1>Start managing smarter.</h1>

        <p className="auth-subtitle">
          Create an account and take control of your finances.
        </p>

        <form className="auth-form" onSubmit={registerUser}>

          {errors.form && <p className="auth-error" role="alert">{errors.form}</p>}

          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              required
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              required
              minLength={6}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="auth-btn"
          >
            Create Account
            <span>→</span>
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">
            Sign in
          </Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to home
        </Link>

      </div>

    </div>
  );
}

export default Register;
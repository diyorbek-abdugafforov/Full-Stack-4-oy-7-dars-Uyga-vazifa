import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/api";
import logotip from "../../assets/Imags/SVG.svg";
import backArrow from "../../assets/Imags/back-arrow.svg";
import loginImg from "../../assets/Imags/login.png";

function Login() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(login.trim(), password);
      localStorage.setItem("token", data.token || "true");
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-page">
      <div className="login-left">
        <div className="login-box">
          <Link to="/" className="login-logo">
            <img src={logotip} alt="Blogify" />
            <span>Blogify</span>
          </Link>

          <Link to="/" className="login-back">
            <img src={backArrow} alt="" />
            <span>Back to Home</span>
          </Link>

          <div className="login-card">
            <div className="login-card-header">
              <h1>Welcome Back</h1>
              <p>Enter your credentials to access your account</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login">Login</label>
                <input
                  id="login"
                  type="text"
                  placeholder="admin"
                  value={login}
                  onChange={(e) => {
                    setLogin(e.target.value);
                    setError("");
                  }}
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="password">Password</label>
                <div className="password-box">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Kirilmoqda..." : "Login"}
              </button>
            </form>

            <p className="login-footer-text">
              Don&apos;t have an account? <Link to="/auth">Sign up</Link>
            </p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-right-content">
          <div className="login-illustration">
            <img src={loginImg} alt="Login illustration" />
          </div>
          <div className="login-right-text">
            <h2>Start Your Journey</h2>
            <p>Join thousands of creators sharing their stories on Blogify</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;

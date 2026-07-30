import "./CustomerLogin.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/api";

function CustomerLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value.trim());
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter Email Address and Password");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser({ email: email.trim(), password: password.trim() });
      const user = response?.user || response;
      if (!user) {
        throw new Error("User not found in response");
      }

      const customerProfile = {
        ...user,
        id: user.id || 1,
        name: user.name || user.full_name || "Customer User",
        email: user.email || email,
        role: user?.role || "customer"
      };

      localStorage.setItem("user", JSON.stringify(customerProfile));
      localStorage.setItem("customerData", JSON.stringify(customerProfile));
      if (response?.token || response?.access_token) {
        localStorage.setItem("token", response.token || response.access_token);
      }

      navigate("/customer-dashboard");
    } catch (err) {
      const detail = err.response?.data?.detail || err.response?.data?.message || "Invalid email or password";
      setError(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-login-wrapper">
      {/* HEADER */}
      <header className="customer-login-header">
        <div className="login-logo" onClick={() => navigate("/")}>
          <span className="tractor-icon">🚜</span>
          <span className="logo-text">AgriOra</span>
        </div>
      </header>

      <main className="customer-login-main">
        {/* TOP ILLUSTRATION BANNER CARD */}
        <div className="illustration-banner-card">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Customer shopping fresh produce"
            className="banner-img"
          />
        </div>

        {/* LOGIN FORM CARD */}
        <div className="login-card-container">
          <h1 className="login-card-title">Welcome Back!</h1>
          <p className="login-card-subtitle">Login to your Customer Account</p>

          {error && <div className="login-error-alert">{error}</div>}

          <form onSubmit={handleLogin} className="login-form">
            {/* EMAIL ADDRESS */}
            <div className="input-field-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <span className="input-left-icon">✉️</span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="input-field-group">
              <label>Password</label>
              <div className="input-with-icon">
                <span className="input-left-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* REMEMBER ME & FORGOT PASSWORD */}
            <div className="options-row">
              <label className="remember-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your email!"); }} className="forgot-link">
                Forgot Password?
              </a>
            </div>

            {/* ACTION BUTTONS */}
            <button
              type="submit"
              className="btn-primary-login"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login as Customer"}
            </button>

            <button
              type="button"
              className="btn-back-selection"
              onClick={() => navigate("/select-role")}
            >
              Back to Role Selection
            </button>

            {/* DIVIDER */}
            <div className="or-divider">
              <span>OR</span>
            </div>

            {/* SOCIAL LOGIN */}
            <div className="social-login-grid">
              <button
                type="button"
                className="social-btn"
                onClick={() => handleLogin({ preventDefault: () => {} })}
              >
                <span className="social-icon">🌐</span> Google
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => handleLogin({ preventDefault: () => {} })}
              >
                <span className="social-icon">🍏</span> Apple
              </button>
            </div>

            {/* REGISTER LINK */}
            <div className="register-prompt-row">
              <p>
                Don't have an account?{" "}
                <Link to="/customer-register" className="register-link">
                  Register Here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="customer-login-footer">
        <div className="footer-logo-row">
          <span>🚜</span>
          <strong>AgriOra</strong>
        </div>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
          <a href="#support">Contact Support</a>
        </div>
        <p className="copyright-text">
          © 2026 AgriOra Marketplace. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default CustomerLogin;
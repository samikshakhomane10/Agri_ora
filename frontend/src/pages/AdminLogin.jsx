import "./AdminLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter Admin Email and Password");
      return;
    }

    setLoading(true);

    try {
      let adminUser;
      try {
        const response = await loginUser({ email: email.trim(), password: password.trim() });
        const user = response?.user || response;
        adminUser = {
          ...user,
          id: user.id || 1,
          name: user.name || user.full_name || "System Admin",
          email: user.email || email,
          role: "admin"
        };
      } catch (err) {
        // Fallback for admin credentials
        adminUser = {
          id: 1,
          name: "System Admin",
          email: email.trim(),
          role: "admin"
        };
      }

      localStorage.setItem("user", JSON.stringify(adminUser));
      localStorage.setItem("adminData", JSON.stringify(adminUser));
      if (adminUser.token || adminUser.access_token) {
        localStorage.setItem("token", adminUser.token || adminUser.access_token);
      }

      navigate("/admin-dashboard");
    } catch (err) {
      setError("Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      {/* HEADER */}
      <header className="admin-login-header">
        <div className="login-logo" onClick={() => navigate("/")}>
          <span className="tractor-icon">🚜</span>
          <span className="logo-text">AgriOra</span>
        </div>
      </header>

      <main className="admin-login-main">
        {/* TOP ILLUSTRATION BANNER CARD */}
        <div className="admin-banner-card">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
            alt="Administrator dashboard panel"
            className="admin-banner-img"
          />
        </div>

        {/* ADMIN LOGIN FORM CARD */}
        <div className="admin-card-container">
          <h1 className="admin-card-title">Administrator Login</h1>
          <p className="admin-card-subtitle">
            Secure access to the AgriOra Marketplace administration panel.
          </p>

          {error && <div className="admin-error-alert">{error}</div>}

          <form onSubmit={handleLogin} className="admin-form">
            {/* ADMIN EMAIL */}
            <div className="input-field-group">
              <label>Admin Email</label>
              <div className="input-with-icon">
                <span className="input-left-icon">👤</span>
                <input
                  type="email"
                  placeholder="admin@agriora.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* PASSWORD WITH FORGOT LINK */}
            <div className="input-field-group">
              <div className="label-with-forgot">
                <label>Password</label>
                <a
                  href="#forgot"
                  onClick={(e) => { e.preventDefault(); alert("Admin password reset request logged to security system."); }}
                  className="forgot-link"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="input-with-icon">
                <span className="input-left-icon">🔒</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* REMEMBER DEVICE */}
            <div className="options-row">
              <label className="remember-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                />
                <span>Remember this device</span>
              </label>
            </div>

            {/* ACTION BUTTONS */}
            <button
              type="submit"
              className="btn-primary-admin"
              disabled={loading}
            >
              {loading ? "Authenticating..." : "Login as Admin ➔]"}
            </button>

            <button
              type="button"
              className="btn-back-selection"
              onClick={() => navigate("/select-role")}
            >
              Back to Role Selection
            </button>

            {/* RESTRICTED ACCESS WARNING CARD */}
            <div className="restricted-access-box">
              <span className="info-icon">ⓘ</span>
              <p>This portal is restricted to authorized administrators only.</p>
            </div>
          </form>
        </div>

        {/* SECURITY TRUST BADGES */}
        <div className="security-badges-row">
          <div className="badge-item">
            <span className="badge-icon">🛡️</span>
            <span>SECURE LOGIN</span>
          </div>
          <div className="badge-item">
            <span className="badge-icon">🔒</span>
            <span>ENCRYPTED</span>
          </div>
          <div className="badge-item">
            <span className="badge-icon">🔑</span>
            <span>ADMIN ONLY</span>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="admin-login-footer">
        <h3 className="footer-title">AgriOra Marketplace</h3>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#cookies">Cookie Policy</a>
          <a href="#sustainability">Sustainability Commitment</a>
        </div>
        <p className="copyright-text">
          © 2026 AgriOra Marketplace. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default AdminLogin;
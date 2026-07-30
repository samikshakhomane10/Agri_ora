import { useNavigate } from "react-router-dom";
import "./SelectRole.css";

function SelectRole() {
  const navigate = useNavigate();

  return (
    <div className="portal-selection-wrapper">
      {/* HEADER LOGO */}
      <header className="portal-header">
        <div className="portal-logo" onClick={() => navigate("/")}>
          <span className="tractor-icon">🚜</span>
          <span className="logo-text">AgriOra</span>
        </div>
      </header>

      <main className="portal-main-content">
        {/* TITLE & SUBTITLE */}
        <div className="portal-title-block">
          <h1 className="portal-main-title">
            Login to AgriOra Portal
          </h1>
          <p className="portal-sub-description">
            Welcome back to AgriOra. Select your access portal below to continue growing your community.
          </p>
        </div>

        {/* 3 PORTAL CARDS STACK */}
        <div className="portal-cards-stack">
          {/* CARD 1: CUSTOMER LOGIN */}
          <div className="portal-card">
            <div className="portal-card-icon-badge icon-customer">
              👤
            </div>
            <h2 className="portal-card-title">Customer Login</h2>
            <p className="portal-card-desc">
              Shop fresh products directly from local farms. Support sustainable growth in your neighborhood.
            </p>
            <button
              type="button"
              className="portal-action-btn btn-customer-action"
              onClick={() => navigate("/customer-login")}
            >
              Login <span>→</span>
            </button>
          </div>

          {/* CARD 2: FARMER LOGIN */}
          <div className="portal-card">
            <div className="portal-card-icon-badge icon-farmer">
              🚜
            </div>
            <h2 className="portal-card-title">Farmer Login</h2>
            <p className="portal-card-desc">
              Manage your crops, track sales analytics, and reach thousands of local customers instantly.
            </p>
            <button
              type="button"
              className="portal-action-btn btn-farmer-action"
              onClick={() => navigate("/farmer-login")}
            >
              Access Farm Dashboard <span>→</span>
            </button>
          </div>

          {/* CARD 3: ADMIN LOGIN */}
          <div className="portal-card">
            <div className="portal-card-icon-badge icon-admin">
              🛡️
            </div>
            <h2 className="portal-card-title">Admin Login</h2>
            <p className="portal-card-desc">
              Access system controls, monitor marketplace health, and manage platform analytics.
            </p>
            <button
              type="button"
              className="portal-action-btn btn-admin-action"
              onClick={() => navigate("/admin-login")}
            >
              System Control <span>⚙</span>
            </button>
          </div>
        </div>

        {/* JOIN MARKETPLACE LINK */}
        <div className="portal-join-link-container">
          <p>
            New to the platform?{" "}
            <span className="join-link-text" onClick={() => navigate("/customer-register")}>
              Join the Marketplace today.
            </span>
          </p>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="portal-footer">
        <div className="footer-logo-row">
          <span>🚜</span>
          <strong>AgriOra</strong>
        </div>
        <p className="footer-copyright">
          © 2026 AgriOra Marketplace. All rights reserved.
        </p>
        <div className="footer-meta-links">
          <a href="#terms">Terms</a>
          <a href="#privacy">Privacy</a>
          <a href="#support">Support</a>
        </div>
      </footer>
    </div>
  );
}

export default SelectRole;

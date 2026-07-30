import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FarmerLogin.css";
import { loginUser } from "../services/api";
import { useLanguage } from "../context/LanguageContext";

function FarmerLogin() {
  const navigate = useNavigate();
  const { lang, setLang, t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(t("missing") || "Please enter Email and Password");
      return;
    }

    if (!validateEmail(email)) {
      setError(t("invalidEmail") || "Please enter a valid email");
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser({
        email: email.trim(),
        password: password.trim(),
      });

      const user = response?.user || response;
      if (!user) {
        throw new Error("User not found in response");
      }

      const farmerProfile = {
        ...user,
        id: user.farmer_id || user.user_id || user.id || 1,
        user_id: user.user_id || user.id || 1,
        farmer_id: user.farmer_id || user.id || 1,
        name: user.name || user.full_name || "Farmer User",
        full_name: user.full_name || user.name || "Farmer User",
        email: user.email || email,
        role: user?.role || "farmer"
      };

      localStorage.setItem("user", JSON.stringify(farmerProfile));
      localStorage.setItem("farmerData", JSON.stringify(farmerProfile));
      if (response?.token || response?.access_token) {
        localStorage.setItem("token", response.token || response.access_token);
      }

      if (user?.role === "farmer" || !user?.role) {
        navigate("/farmer-dashboard");
      } else if (user?.role === "customer") {
        navigate("/customer-dashboard");
      } else {
        navigate("/farmer-dashboard");
      }
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="farmer-page">
      {/* TOP RIGHT LANGUAGE BUTTON */}
      <div className="login-top-lang">
        <button
          type="button"
          onClick={() => navigate("/language-selection")}
          style={{ background: "#239447", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}
        >
          🌐 {lang === "hi" ? "हिंदी" : lang === "mr" ? "मराठी" : "English"}
        </button>
      </div>

      <div className="farmer-image">
        <div className="overlay">
          <h1>🌱 Smart Farming with AgriOra</h1>
          <p>AI Support | Market Price | Direct Customer Connection</p>
        </div>
      </div>

      <div className="farmer-login-box">
        <h2>🌾 {t("farmer_login")}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-field-group">
            <label>{t("email")}</label>
            <input
              type="email"
              placeholder={t("email")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field-group">
            <label>{t("password")}</label>
            <input
              type="password"
              placeholder={t("password")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? t("loggingIn") || "Logging in..." : t("sign_in")}
          </button>
        </form>

        <div className="extra-cards">
          <div className="small-card">
            <div className="card-icon">🤖</div>
            <h4>AI Assistant</h4>
            <p>Get crop advice and farming solutions</p>
          </div>

          <div className="small-card">
            <div className="card-icon">🌤️</div>
            <h4>Weather</h4>
            <p>28°C - Good farming conditions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FarmerLogin;
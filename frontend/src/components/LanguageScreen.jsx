import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useLanguage } from "../context/LanguageContext";
import "./Splash.css";
import bg from "../assets/splash2.png";

const API_BASE = "http://127.0.0.1:8000";

export default function LanguageScreen({ onSelect }) {
  const navigate = useNavigate();
  const { setLang } = useLanguage();
  const [selected, setSelected] = useState(() => {
    return localStorage.getItem("lang") || localStorage.getItem("language") || "en";
  });

  const handleSelect = async (langChoice) => {
    const targetLang = langChoice || selected;
    localStorage.setItem("lang", targetLang);
    localStorage.setItem("language", targetLang);
    if (setLang) setLang(targetLang);

    try {
      await axios.post(`${API_BASE}/settings/save`, {
        user_id: 1,
        language: targetLang,
        theme: "light"
      });
    } catch (e) {}

    if (onSelect) {
      onSelect(targetLang);
    } else {
      navigate("/select-role");
    }
  };

  return (
    <div
      className="language-screen"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="language-overlay"></div>

      <div className="language-content">

        {/* Welcome */}
        <h2 className="welcome-text">🌿 Welcome to 🌿</h2>

        {/* Logo */}
        <h1 className="language-logo">
          Agri <span>Ora</span>
        </h1>

        {/* Divider */}
        <div className="language-divider">
          <span>━</span> ❧ <span>━</span>
        </div>

        {/* Title */}
        <h2 className="choose-title">
          🌿 Choose Your Language 🌿
        </h2>

        {/* Language Cards */}
        <div className="language-cards">

          <button
            type="button"
            className={`language-card ${
              selected === "en" ? "selected" : ""
            }`}
            onClick={() => setSelected("en")}
          >
            <div className="language-icon">🏛️</div>
            <h3>English</h3>
            <p>英語</p>
            <span>🍃</span>
          </button>

          <button
            type="button"
            className={`language-card ${
              selected === "hi" ? "selected" : ""
            }`}
            onClick={() => setSelected("hi")}
          >
            <div className="language-icon">🕌</div>
            <h3>हिंदी</h3>
            <p>हिंदी</p>
            <span>🍃</span>
          </button>

          <button
            type="button"
            className={`language-card ${
              selected === "mr" ? "selected" : ""
            }`}
            onClick={() => setSelected("mr")}
          >
            <div className="language-icon">🏰</div>
            <h3>मराठी</h3>
            <p>मराठी</p>
            <span>🍃</span>
          </button>

        </div>

        {/* Get Started */}
        <button
          type="button"
          className="language-start-btn"
          onClick={() => handleSelect(selected)}
        >
          Get Started <span>→</span>
        </button>

      </div>
    </div>
  );
}
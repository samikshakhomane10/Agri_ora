import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useLanguage } from "../context/LanguageContext";
import "./LanguageSelection.css";

const API_BASE = "http://127.0.0.1:8000";

export default function LanguageSelection() {
  const navigate = useNavigate();
  const { setLang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState(() => {
    return (
      localStorage.getItem("lang") ||
      localStorage.getItem("language") ||
      localStorage.getItem("appLanguage") ||
      "en"
    );
  });

  const handleContinue = async () => {
    setLoading(true);

    // 1. Save language locally
    localStorage.setItem("lang", selectedLang);
    localStorage.setItem("language", selectedLang);
    localStorage.setItem("appLanguage", selectedLang);
    if (setLang) {
      setLang(selectedLang);
    }

    // 2. Send to backend POST /settings/save
    try {
      let user = {};
      try {
        const rawUser = localStorage.getItem("user") || localStorage.getItem("farmerData");
        if (rawUser && rawUser !== "undefined" && rawUser !== "null") {
          user = JSON.parse(rawUser);
        }
      } catch (e) {}
      const userId = user?.id || user?.user_id || 1;

      await axios.post(`${API_BASE}/settings/save`, {
        user_id: userId,
        language: selectedLang,
        theme: "light",
        notifications_enabled: true
      });
    } catch (err) {
      console.warn("Backend settings/save warning:", err);
    } finally {
      setLoading(false);
      // 3. Redirect to Home Page / Select Role Page
      navigate("/home");
    }
  };

  return (
    <div className="lang-selection-container">
      <div className="lang-selection-card">
        <div className="lang-logo">
          <span className="logo-leaf">🌱</span>
          <h1>AgriOra</h1>
        </div>
        
        <h2>Select Your Language / भाषा निवडा / भाषा चुनें</h2>
        <p className="lang-subtitle">Choose your preferred language to continue to AgriOra</p>

        {/* 1. Language Dropdown */}
        <div className="lang-dropdown-wrapper" style={{ marginBottom: "20px" }}>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="lang-select-dropdown"
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: "8px",
              border: "2px solid #239447",
              fontSize: "16px",
              fontWeight: "600",
              color: "#239447",
              backgroundColor: "#ffffff",
              cursor: "pointer",
              outline: "none"
            }}
          >
            <option value="en">🌐 English (English)</option>
            <option value="hi">🇮🇳 हिंदी (Hindi)</option>
            <option value="mr">🚩 मराठी (Marathi)</option>
          </select>
        </div>

        {/* 2. Language Button Cards */}
        <div className="lang-buttons-wrapper" style={{ marginBottom: "24px" }}>
          <button
            type="button"
            className={`lang-btn ${selectedLang === "en" ? "active" : ""}`}
            onClick={() => setSelectedLang("en")}
          >
            <span className="lang-flag">🌐</span>
            <span className="lang-name">English</span>
          </button>

          <button
            type="button"
            className={`lang-btn ${selectedLang === "hi" ? "active" : ""}`}
            onClick={() => setSelectedLang("hi")}
          >
            <span className="lang-flag">🇮🇳</span>
            <span className="lang-name">हिंदी</span>
          </button>

          <button
            type="button"
            className={`lang-btn ${selectedLang === "mr" ? "active" : ""}`}
            onClick={() => setSelectedLang("mr")}
          >
            <span className="lang-flag">🚩</span>
            <span className="lang-name">मराठी</span>
          </button>
        </div>

        {/* 3. Continue Button */}
        <button
          type="button"
          className="lang-continue-btn"
          onClick={handleContinue}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px 24px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#239447",
            color: "#ffffff",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.2s ease",
            boxShadow: "0 4px 12px rgba(35, 148, 71, 0.25)"
          }}
        >
          {loading ? "Saving..." : selectedLang === "hi" ? "आगे बढ़ें →" : selectedLang === "mr" ? "पुढे जा →" : "Continue →"}
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({
  language = "en",
  cartCount = 0,
  userProfile = null,
}) {
  const navigate = useNavigate();

  const text = {
    en: {
      home: "Home",
      categories: "Categories",
      products: "Products",
      farmers: "Farmers",
      marketPrice: "Market Price",
      aiService: "AI Service",
      aboutUs: "About Us",
      contact: "Contact",
      cart: "Cart",
      login: "Login",
    },
    hi: {
      home: "होम",
      categories: "श्रेणियाँ",
      products: "उत्पाद",
      farmers: "किसान",
      marketPrice: "बाज़ार भाव",
      aiService: "एआई सेवा",
      aboutUs: "हमारे बारे में",
      contact: "संपर्क",
      cart: "कार्ट",
      login: "लॉगिन",
    },
    mr: {
      home: "मुख्यपृष्ठ",
      categories: "श्रेणी",
      products: "उत्पादने",
      farmers: "शेतकरी",
      marketPrice: "बाजारभाव",
      aiService: "एआई सेवा",
      aboutUs: "आमच्याबद्दल",
      contact: "संपर्क",
      cart: "कार्ट",
      login: "लॉगिन",
    },
  };

  const t = text[language] || text.en;

  return (
    <nav className="navbar-screenshot">
      <div className="navbar-container">
        {/* LOGO */}
        <div className="nav-logo" onClick={() => navigate("/home")}>
          <span className="logo-sprout">🌱</span>
          <span className="logo-text-agri">Agri</span>
          <span className="logo-text-ora">Ora</span>
        </div>

        {/* MENU LINKS */}
        <ul className="nav-menu">
          <li onClick={() => navigate("/home")}>{t.home}</li>
          <li onClick={() => navigate("/categories")}>{t.categories}</li>
          <li onClick={() => navigate("/products")}>{t.products}</li>
          <li onClick={() => navigate("/farmers")}>{t.farmers}</li>
          <li><a href="#market-price" style={{ textDecoration: "none", color: "inherit" }}>{t.marketPrice}</a></li>
          <li><a href="#ai-service" style={{ textDecoration: "none", color: "inherit" }}>{t.aiService}</a></li>
          <li onClick={() => navigate("/about")}>{t.aboutUs}</li>
          <li onClick={() => navigate("/contact")}>{t.contact}</li>
        </ul>

        {/* RIGHT ACTIONS */}
        <div className="nav-actions">
          <div className="cart-action-btn" onClick={() => navigate("/cart")}>
            🛒 <span className="cart-text">{t.cart} ({cartCount})</span>
          </div>

          {userProfile ? (
            <div className="profile-pill-btn" onClick={() => navigate("/profile")}>
              👤 {userProfile.name?.split(" ")[0] || "Profile"}
            </div>
          ) : (
            <button
              type="button"
              className="login-pill-btn"
              onClick={() => navigate("/select-role")}
            >
              {t.login}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
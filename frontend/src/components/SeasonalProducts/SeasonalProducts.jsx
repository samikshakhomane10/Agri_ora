import { useState } from "react";
import "./SeasonalProducts.css";

function SeasonalProducts({ products = [], onAddToCart = () => {}, language = "en" }) {
  const [activeSeason, setActiveSeason] = useState("Summer");

  const text = {
    en: {
      title1: "Seasonal Fresh",
      title2: "Harvest Specials",
      subtitle: "Handpicked crops in peak natural flavor and nutritional richness for each season.",
      summer: "☀️ Summer Harvest",
      winter: "❄️ Winter Crop",
      monsoon: "🌧️ Monsoon Special",
      festival: "🎉 Festival Collection",
      addToCart: "🛒 Add to Cart",
    },
    hi: {
      title1: "मौसमी ताज़ा",
      title2: "फसल विशेष",
      subtitle: "प्रत्येक मौसम के लिए प्राकृतिक स्वाद और पोषण से भरपूर चुनिंदा फसलें।",
      summer: "☀️ ग्रीष्मकालीन फसल",
      winter: "❄️ शीतकालीन फसल",
      monsoon: "🌧️ मानसून विशेष",
      festival: "🎉 त्योहार संग्रह",
      addToCart: "🛒 कार्ट में जोड़ें",
    },
    mr: {
      title1: "हंगामातील ताजी",
      title2: "काढणी विशेष",
      subtitle: "प्रत्येक हंगामासाठी नैसर्गिक चव आणि पोषणाने समृद्ध पिके.",
      summer: "☀️ उन्हाळी पिके",
      winter: "❄️ हिवाळी पिके",
      monsoon: "🌧️ पावसाळी विशेष",
      festival: "🎉 सण संग्रह",
      addToCart: "🛒 कार्टमध्ये टाका",
    },
  };

  const t = text[language] || text.en;

  return (
    <section className="seasonal-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>

        {/* Season Tabs */}
        <div className="season-tabs">
          <button
            className={`tab-btn ${activeSeason === "Summer" ? "active" : ""}`}
            onClick={() => setActiveSeason("Summer")}
          >
            {t.summer}
          </button>
          <button
            className={`tab-btn ${activeSeason === "Winter" ? "active" : ""}`}
            onClick={() => setActiveSeason("Winter")}
          >
            {t.winter}
          </button>
          <button
            className={`tab-btn ${activeSeason === "Monsoon" ? "active" : ""}`}
            onClick={() => setActiveSeason("Monsoon")}
          >
            {t.monsoon}
          </button>
          <button
            className={`tab-btn ${activeSeason === "Festival" ? "active" : ""}`}
            onClick={() => setActiveSeason("Festival")}
          >
            {t.festival}
          </button>
        </div>
      </div>

      <div className="seasonal-grid">
        {products.slice(0, 4).map((item) => (
          <div className="seasonal-card" key={item.id}>
            <div className="seasonal-img-box">
              <img src={item.image} alt={item.name} />
              <span className="season-badge">{activeSeason}</span>
            </div>
            <div className="seasonal-body">
              <h4>{item.name}</h4>
              <p className="farmer-line">👨‍🌾 {item.farmer_name} ({item.location})</p>
              <div className="seasonal-price-row">
                <span className="seasonal-price">₹{item.price} /{item.unit || "kg"}</span>
                <button
                  type="button"
                  className="btn-season-add"
                  onClick={() => onAddToCart(item)}
                >
                  {t.addToCart}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SeasonalProducts;

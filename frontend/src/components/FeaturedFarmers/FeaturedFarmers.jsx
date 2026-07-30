import "./FeaturedFarmers.css";

function FeaturedFarmers({ farmers = [], language = "en" }) {
  const text = {
    en: {
      title1: "Our Verified",
      title2: "Partner Farmers",
      subtitle: "Connect directly with local agricultural producers in your region.",
      verified: "Verified Seller",
      experience: "Years Exp.",
      products: "Products Listed",
      visitStore: "🏬 Visit Store",
      follow: "➕ Follow Farmer",
      rating: "Rating",
    },
    hi: {
      title1: "हमारे सत्यापित",
      title2: "भागीदार किसान",
      subtitle: "अपने क्षेत्र के स्थानीय कृषि उत्पादकों से सीधे जुड़ें।",
      verified: "सत्यापित विक्रेता",
      experience: "वर्षों का अनुभव",
      products: "सूचीबद्ध उत्पाद",
      visitStore: "🏬 स्टोर देखें",
      follow: "➕ किसान को फॉलो करें",
      rating: "रेटिंग",
    },
    mr: {
      title1: "आमचे प्रमाणित",
      title2: "भागीदार शेतकरी",
      subtitle: "तुमच्या परिसरातील स्थानिक कृषी उत्पादकांशी थेट संपर्क साधा.",
      verified: "प्रमाणित विक्रेते",
      experience: "वर्षे अनुभव",
      products: "सूचीबद्ध उत्पादने",
      visitStore: "🏬 दुकानाला भेट द्या",
      follow: "➕ फॉलो करा",
      rating: "रेटिंग",
    },
  };

  const t = text[language] || text.en;

  return (
    <section id="farmers" className="farmers-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="farmers-grid">
        {farmers.map((farmer) => (
          <div className="farmer-card" key={farmer.id}>
            {/* Header Badge */}
            <div className="farmer-card-header">
              <span className="verified-badge">✔ {t.verified}</span>
              <span className="farmer-rating">⭐ {farmer.rating || 4.9}</span>
            </div>

            {/* Avatar & Info */}
            <div className="farmer-avatar-container">
              <img src={farmer.avatar} alt={farmer.name} className="farmer-avatar-img" />
            </div>

            <h3 className="farmer-name">{farmer.name}</h3>
            <p className="farmer-location">
              📍 {farmer.village}, {farmer.district}
            </p>

            {/* Metrics */}
            <div className="farmer-stats-row">
              <div className="farmer-stat">
                <strong>{farmer.experience_years || 10}+</strong>
                <small>{t.experience}</small>
              </div>
              <div className="stat-divider"></div>
              <div className="farmer-stat">
                <strong>{farmer.products_count || 8}</strong>
                <small>{t.products}</small>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="farmer-card-actions">
              <button type="button" className="btn-visit-store">
                {t.visitStore}
              </button>
              <button type="button" className="btn-follow-farmer">
                {t.follow}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedFarmers;

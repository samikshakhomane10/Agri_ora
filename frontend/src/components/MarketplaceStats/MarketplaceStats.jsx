import "./MarketplaceStats.css";

function MarketplaceStats({ stats = {}, language = "en" }) {
  const text = {
    en: {
      title1: "Impact In Numbers",
      title2: "Empowering Rural Agriculture",
      farmers: "Verified Farmers",
      customers: "Happy Customers",
      products: "Fresh Products Listed",
      orders: "Orders Delivered",
      villages: "Villages Connected",
    },
    hi: {
      title1: "आंकड़ों में प्रभाव",
      title2: "ग्रामीण कृषि को सशक्त बनाना",
      farmers: "सत्यापित किसान",
      customers: "प्रसन्न ग्राहक",
      products: "सूचीबद्ध ताज़ा उत्पाद",
      orders: "वितरित किए गए ऑर्डर",
      villages: "जुड़े हुए गांव",
    },
    mr: {
      title1: "संख्यांमधील प्रभाव",
      title2: "ग्रामीण शेतीला सबळ बनवणे",
      farmers: "प्रमाणित शेतकरी",
      customers: "समाधानी ग्राहक",
      products: "सूचीबद्ध ताजी उत्पादने",
      orders: "पूर्ण झालेले ऑर्डर्स",
      villages: "जोडलेली गावे",
    },
  };

  const t = text[language] || text.en;

  return (
    <section className="stats-section">
      <div className="section-header color-white">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">👨‍🌾</span>
          <h3>{(stats.verified_farmers || 1250).toLocaleString()}+</h3>
          <p>{t.farmers}</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <h3>{(stats.happy_customers || 45000).toLocaleString()}+</h3>
          <p>{t.customers}</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🥦</span>
          <h3>{(stats.total_products || 3800).toLocaleString()}+</h3>
          <p>{t.products}</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <h3>{(stats.orders_delivered || 120000).toLocaleString()}+</h3>
          <p>{t.orders}</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🏡</span>
          <h3>{(stats.villages_connected || 350).toLocaleString()}+</h3>
          <p>{t.villages}</p>
        </div>
      </div>
    </section>
  );
}

export default MarketplaceStats;

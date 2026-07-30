import "./Footer.css";

function Footer({ language = "en" }) {
  const text = {
    en: {
      tagline: "Empowering Rural Farmers, Delivering Fresh Farm Harvests To Every Home.",
      quickLinks: "Quick Links",
      categories: "Categories",
      farmers: "Farmers",
      support: "Support & Legal",
      home: "Home",
      products: "Products",
      market: "Market Price",
      ai: "AI Advisory",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      faq: "Frequently Asked Questions",
      contact: "Contact Us",
      copyright: "© 2026 AgriOra Marketplace Inc. All Rights Reserved.",
    },
    hi: {
      tagline: "ग्रामीण किसानों को सशक्त बनाना, हर घर तक ताजी खेत की फसल पहुंचाना।",
      quickLinks: "त्वरित लिंक्स",
      categories: "श्रेणियाँ",
      farmers: "किसान",
      support: "सहायता और कानूनी",
      home: "होम",
      products: "उत्पाद",
      market: "बाज़ार भाव",
      ai: "एआई सलाह",
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      faq: "अक्सर पूछे जाने वाले प्रश्न",
      contact: "संपर्क करें",
      copyright: "© 2026 AgriOra बाज़ार | सर्वाधिकार सुरक्षित।",
    },
    mr: {
      tagline: "ग्रामीण शेतकऱ्यांना सक्षम बनवणे, प्रत्येक घरात ताजी काढणी पोहोचवणे.",
      quickLinks: "जलद लिंक्स",
      categories: "श्रेणी",
      farmers: "शेतकरी",
      support: "मदत आणि कायदेशीर",
      home: "मुख्यपृष्ठ",
      products: "उत्पादने",
      market: "बाजारभाव",
      ai: "AI सल्लागार",
      privacy: "गोपनीयता धोरण",
      terms: "सेवा अटी",
      faq: "सतत विचारले जाणारे प्रश्न",
      contact: "संपर्क साधा",
      copyright: "© 2026 AgriOra बाजारपेठ | सर्व हक्क राखीव.",
    },
  };

  const t = text[language] || text.en;

  return (
    <footer className="footer-marketplace">
      <div className="footer-container">
        {/* Col 1: Brand info */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <span className="logo-icon">🌱</span>
            <span className="logo-text">AgriOra</span>
          </div>
          <p className="footer-tagline">{t.tagline}</p>
          <div className="social-links">
            <a href="#facebook" title="Facebook">🌐</a>
            <a href="#twitter" title="Twitter">🐤</a>
            <a href="#instagram" title="Instagram">📸</a>
            <a href="#youtube" title="YouTube">▶️</a>
          </div>
        </div>

        {/* Col 2: Quick links */}
        <div className="footer-col">
          <h4>{t.quickLinks}</h4>
          <ul>
            <li><a href="#home">{t.home}</a></li>
            <li><a href="#products">{t.products}</a></li>
            <li><a href="#market">{t.market}</a></li>
            <li><a href="#ai">{t.ai}</a></li>
          </ul>
        </div>

        {/* Col 3: Categories & Farmers */}
        <div className="footer-col">
          <h4>{t.categories} & {t.farmers}</h4>
          <ul>
            <li><a href="#categories">Vegetables & Fruits</a></li>
            <li><a href="#categories">Grains & Pulses</a></li>
            <li><a href="#categories">Organic Produce</a></li>
            <li><a href="#farmers">Verified Farmer Directory</a></li>
          </ul>
        </div>

        {/* Col 4: Support */}
        <div className="footer-col">
          <h4>{t.support}</h4>
          <ul>
            <li><a href="#contact">{t.contact}</a></li>
            <li><a href="#faq">{t.faq}</a></li>
            <li><a href="#privacy">{t.privacy}</a></li>
            <li><a href="#terms">{t.terms}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{t.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
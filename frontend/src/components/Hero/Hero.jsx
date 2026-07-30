import "./Hero.css";

function Hero({ language = "en" }) {
  const text = {
    en: {
      title1: "Fresh From",
      title2: "Farms",
      title3: "Directly To",
      title4: "Your Home",
      sub1: "100% Organic, Best Quality & Best Price",
      sub2: "Support Farmers, Strengthen India 🌾",
      shop: "Shop Now",
      exploreFarmers: "Explore Farmers",
      aiTitle: "AI Assistant",
      aiList: [
        { icon: "🤖", text: "AI Chatbot" },
        { icon: "⛅", text: "Weather Forecast" },
        { icon: "🏷️", text: "Live Market Price" },
        { icon: "🧺", text: "Merge Basket" },
        { icon: "📍", text: "Live Tracking" },
      ],
    },
    hi: {
      title1: "खेतों से",
      title2: "ताज़ा",
      title3: "सीधे आपके",
      title4: "घर तक",
      sub1: "100% जैविक, सर्वोत्तम गुणवत्ता और सर्वोत्तम मूल्य",
      sub2: "किसानों का समर्थन करें, भारत को सशक्त बनाएं 🌾",
      shop: "अभी खरीदें",
      exploreFarmers: "किसानों को देखें",
      aiTitle: "एआई सहायक",
      aiList: [
        { icon: "🤖", text: "एआई चैटबॉट" },
        { icon: "⛅", text: "मौसम का पूर्वानुमान" },
        { icon: "🏷️", text: "लाइव बाज़ार भाव" },
        { icon: "🧺", text: "मर्ज बास्केट" },
        { icon: "📍", text: "लाइव ट्रैकिंग" },
      ],
    },
    mr: {
      title1: "शेतातून",
      title2: "ताजे",
      title3: "थेट तुमच्या",
      title4: "घरापर्यंत",
      sub1: "100% सेंद्रिय, उत्तम दर्जा आणि सर्वोत्तम किंमत",
      sub2: "शेतकऱ्यांना पाठिंबा द्या, भारताला सक्षम करा 🌾",
      shop: "आता खरेदी करा",
      exploreFarmers: "शेतकऱ्यांना पहा",
      aiTitle: "एआई सहाय्यक",
      aiList: [
        { icon: "🤖", text: "एआई चॅटबॉट" },
        { icon: "⛅", text: "हवामान अंदाज" },
        { icon: "🏷️", text: "थेट बाजारभाव" },
        { icon: "🧺", text: "मर्ज बास्केट" },
        { icon: "📍", text: "थेट ट्रॅकिंग" },
      ],
    },
  };

  const t = text[language] || text.en;

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* LEFT SIDE TEXT */}
        <div className="left-content hero-left">
          <h1 className="hero-title">
            <span className="title-black">{t.title1} {t.title2}</span>
            <span className="title-green">{t.title3} {t.title4}</span>
          </h1>

          <div className="hero-subtext">
            <p>{t.sub1}</p>
            <p>{t.sub2}</p>
          </div>

          <div className="hero-buttons">
            <a href="#products" className="btn-shop">
              🛒 {t.shop}
            </a>
            <a href="#farmers" className="btn-explore">
              🧑‍🌾 {t.exploreFarmers}
            </a>
          </div>
        </div>

        {/* RIGHT SIDE CARD (AI ASSISTANT BOX) */}
        <div className="ai-box hero-right">
          <div className="ai-assistant-card">
            <div className="ai-title-row">
              <span className="ai-title-icon">🤖</span>
              <span className="ai-title-text">{t.aiTitle}</span>
            </div>
            <ul className="ai-feature-list">
              {t.aiList.map((item, index) => (
                <li key={index} className="ai-feature-item">
                  <span className="item-icon">{item.icon}</span>
                  <span className="item-text">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
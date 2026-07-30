import { useNavigate } from "react-router-dom";
import "./LoginSelection.css";

function LoginSelection({ language = "en" }) {
  const navigate = useNavigate();

  const text = {
    en: {
      welcome: "🌱 Welcome to AgriOra",
      subtitle: "AI Powered Farmer to Customer Marketplace",
      farmer: "Farmer Login",
      farmerDesc: "Sell products, check market prices and get AI farming support",
      customer: "Customer Login",
      customerDesc: "Buy fresh farm products directly from farmers",
      admin: "Admin Login",
      adminDesc: "Manage users, products and system control",
      continue: "Continue",
    },
    hi: {
      welcome: "🌱 AgriOra में आपका स्वागत है",
      subtitle: "किसान से ग्राहक तक AI संचालित मार्केटप्लेस",
      farmer: "किसान लॉगिन",
      farmerDesc: "उत्पाद बेचें, बाजार भाव देखें और AI खेती सहायता पाएं",
      customer: "ग्राहक लॉगिन",
      customerDesc: "किसानों से सीधे ताज़े उत्पाद खरीदें",
      admin: "प्रशासक लॉगिन",
      adminDesc: "उपयोगकर्ताओं, उत्पादों और सिस्टम को नियंत्रित करें",
      continue: "जारी रखें",
    },
    mr: {
      welcome: "🌱 AgriOra मध्ये आपले स्वागत आहे",
      subtitle: "शेतकर्‍यांपासून ग्राहकांपर्यंत AI संचालित मार्केटप्लेस",
      farmer: "शेतकरी लॉगिन",
      farmerDesc: "उत्पादने विक्री करा, बाजारभाव तपासा आणि AI शेती सहाय्य मिळवा",
      customer: "ग्राहक लॉगिन",
      customerDesc: "शेतकर्‍यांकडून थेट ताजे उत्पादने खरेदी करा",
      admin: "प्रशासक लॉगिन",
      adminDesc: "वापरकर्ते, उत्पादने आणि सिस्टम नियंत्रित करा",
      continue: "सुरू करा",
    },
  };

  const t = text[language] || text.en;

  return (
    <div
      className="login-container"
      style={{
        backgroundImage: "url('/images/farm-bg.png')", // ✅ PUBLIC PATH
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="login-header">
        <h1>{t.welcome}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="login-cards">

        {/* Farmer */}
        <div
          className="login-card farmer"
          onClick={() => navigate("/farmer-login")}
        >
          <div className="icon">🌾</div>
          <h2>{t.farmer}</h2>
          <p>{t.farmerDesc}</p>
          <button>{t.continue}</button>
        </div>

        {/* Customer */}
        <div
          className="login-card customer"
          onClick={() => navigate("/customer-login")}
        >
          <div className="icon">🛒</div>
          <h2>{t.customer}</h2>
          <p>{t.customerDesc}</p>
          <button>{t.continue}</button>
        </div>

        {/* Admin */}
        <div
          className="login-card admin"
          onClick={() => navigate("/admin-login")}
        >
          <div className="icon">⚙️</div>
          <h2>{t.admin}</h2>
          <p>{t.adminDesc}</p>
          <button>{t.continue}</button>
        </div>

      </div>
    </div>
  );
}

export default LoginSelection;
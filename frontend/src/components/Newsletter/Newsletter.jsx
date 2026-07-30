import { useState } from "react";
import "./Newsletter.css";

function Newsletter({ language = "en" }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const text = {
    en: {
      title: "Subscribe For Fresh Harvest Updates & Discounts",
      subtitle: "Get weekly farm harvest alerts, seasonal recipes, and special discounts directly in your inbox.",
      placeholder: "Enter your email address...",
      subscribe: "Subscribe Now",
      successMsg: "Thank you for subscribing to AgriOra Newsletter! 🎉",
    },
    hi: {
      title: "ताज़ा फसल अपडेट और छूट के लिए सदस्यता लें",
      subtitle: "साप्ताहिक खेत फसल अलर्ट और विशेष छूट सीधे अपने इनबॉक्स में प्राप्त करें।",
      placeholder: "अपना ईमेल दर्ज करें...",
      subscribe: "सदस्यता लें",
      successMsg: "AgriOra न्यूज़लेटर की सदस्यता लेने के लिए धन्यवाद! 🎉",
    },
    mr: {
      title: "ताजी काढणी अपडेट्स आणि सवलतींसाठी सबस्क्राईब करा",
      subtitle: "साप्ताहिक काढणी अलर्ट आणि विशेष सवलती थेट तुमच्या इनबॉक्समध्ये मिळवा.",
      placeholder: "तुमचा ईमेल प्रविष्ट करा...",
      subscribe: "सबस्क्राईब करा",
      successMsg: "AgriOra वृत्तपत्राची सबस्क्रिप्शन घेतल्याबद्दल धन्यवाद! 🎉",
    },
  };

  const t = text[language] || text.en;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-box">
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>

        {subscribed ? (
          <div className="subscribed-msg">{t.successMsg}</div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder={t.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">{t.subscribe}</button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Newsletter;

import "./WhyChooseUs.css";

function WhyChooseUs({ language = "en" }) {
  const text = {
    en: {
      title1: "Why Choose",
      title2: "AgriOra Marketplace?",
      subtitle: "The most trusted direct farmer-to-consumer digital ecosystem.",
      f1Title: "Direct From Farmers",
      f1Desc: "Zero middlemen markup. 100% money goes directly to rural agricultural producers.",
      f2Title: "Fresh Every Day",
      f2Desc: "Crops harvested after order placement and delivered to your doorstep within 24 hours.",
      f3Title: "Fair Pricing",
      f3Desc: "Up to 30% lower prices for consumers and 40% higher earnings for hard-working farmers.",
      f4Title: "Fast Express Delivery",
      f4Desc: "Temperature-controlled hygenic packing & express farm-to-kitchen logistics.",
      f5Title: "Verified Sellers",
      f5Desc: "Every farmer is physically verified with village origin and transparent land details.",
      f6Title: "Secure Payments",
      f6Desc: "Multiple safe payment options including UPI, Cards, Net Banking, and Cash on Delivery.",
    },
    hi: {
      title1: "क्यों चुनें",
      title2: "AgriOra बाज़ार?",
      subtitle: "सबसे विश्वसनीय सीधा किसान-से-उपभोक्ता डिजिटल प्लेटफॉर्म।",
      f1Title: "सीधे किसानों से",
      f1Desc: "शून्य बिचौलिए। 100% राशि सीधे ग्रामीण किसानों तक पहुंचती है।",
      f2Title: "हर दिन ताज़ा",
      f2Desc: "ऑर्डर के बाद ताजी कटी फसलें 24 घंटे में आपके दरवाजे पर।",
      f3Title: "उचित मूल्य निर्धारण",
      f3Desc: "ग्राहकों के लिए 30% तक कम कीमत और किसानों के लिए 40% अधिक आय।",
      f4Title: "तेज़ एक्सप्रेस डिलीवरी",
      f4Desc: "तापमान नियंत्रित हाइजीनिक पैकिंग और एक्सप्रेस डिलीवरी।",
      f5Title: "सत्यापित विक्रेता",
      f5Desc: "प्रत्येक किसान का गांव और भूमि विवरण भौतिक रूप से सत्यापित है।",
      f6Title: "सुरक्षित भुगतान",
      f6Desc: "UPI, कार्ड, नेट बैंकिंग और कैश ऑन डिलीवरी सहित सुरक्षित विकल्प।",
    },
    mr: {
      title1: "का निवडावे",
      title2: "AgriOra बाजारपेठ?",
      subtitle: "सर्वात विश्वासार्ह थेट शेतकरी-ते-ग्राहक डिजिटल प्लॅटफॉर्म.",
      f1Title: "थेट शेतकाऱ्यांकडून",
      f1Desc: "शून्य मध्यस्थ. १००% रक्कम थेट ग्रामीण शेतकऱ्यांना मिळते.",
      f2Title: "दररोज ताजे",
      f2Desc: "ऑर्डरनंतर ताजी काढलेली उत्पादने २४ तासांत तुमच्या घरी.",
      f3Title: "योग्य दर",
      f3Desc: "ग्राहकांसाठी ३०% पर्यंत कमी दर आणि शेतकऱ्यांसाठी ४०% जास्त उत्पन्न.",
      f4Title: "जलद एक्सप्रेस डिलिव्हरी",
      f4Desc: "तापमान नियंत्रित पॅकिंग आणि जलद डिलिव्हरी.",
      f5Title: "प्रमाणित विक्रेते",
      f5Desc: "प्रत्येक शेतकऱ्याचे गाव आणि शेतजमीन तपशील प्रमाणित आहे.",
      f6Title: "सुरक्षित पेमेंट",
      f6Desc: "UPI, कार्ड, नेट बँकिंग आणि रोख पेमेंट पर्याय.",
    },
  };

  const t = text[language] || text.en;

  const features = [
    { icon: "👨‍🌾", title: t.f1Title, desc: t.f1Desc },
    { icon: "🥬", title: t.f2Title, desc: t.f2Desc },
    { icon: "🏷️", title: t.f3Title, desc: t.f3Desc },
    { icon: "🚀", title: t.f4Title, desc: t.f4Desc },
    { icon: "✅", title: t.f5Title, desc: t.f5Desc },
    { icon: "🔒", title: t.f6Title, desc: t.f6Desc },
  ];

  return (
    <section className="why-us-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="why-us-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon-box">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;

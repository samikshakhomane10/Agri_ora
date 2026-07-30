import "./HowItWorks.css";

function HowItWorks({ language = "en" }) {
  const text = {
    en: {
      title1: "How AgriOra Works",
      title2: "Simple 4-Step Direct Marketplace",
      subtitle: "Connecting farm harvests directly to urban consumers seamlessly.",
      step1: "Farmer Lists Produce",
      step1Desc: "Farmer uploads crop photos, stock quantity, harvest date, and price per kg.",
      step2: "Customer Places Order",
      step2Desc: "Customer browses verified products, checks farmer profile, and places order.",
      step3: "Farmer Packs Fresh",
      step3Desc: "Farmer harvests and packs fresh organic produce directly at the farm.",
      step4: "Express Home Delivery",
      step4Desc: "Eco-friendly express logistics delivers produce to doorstep within 24 Hours.",
    },
    hi: {
      title1: "AgriOra कैसे काम करता है",
      title2: "सरल 4-चरणीय सीधा बाज़ार",
      subtitle: "खेत की उपज को सीधे शहरी उपभोक्ताओं से निर्बाध रूप से जोड़ना।",
      step1: "किसान उत्पाद सूचीबद्ध करता है",
      step1Desc: "किसान फसल की तस्वीरें, स्टॉक, कटाई की तारीख और कीमत अपलोड करता है।",
      step2: "ग्राहक ऑर्डर देता है",
      step2Desc: "ग्राहक सत्यापित उत्पादों को देखता है और ऑर्डर देता है।",
      step3: "किसान ताज़ा पैक करता है",
      step3Desc: "किसान खेत में सीधे ताज़ी जैविक उपज की कटाई और पैकिंग करता है।",
      step4: "एक्सप्रेस होम डिलीवरी",
      step4Desc: "24 घंटे में आपके दरवाजे तक डिलीवरी।",
    },
    mr: {
      title1: "AgriOra कसे कार्य करते",
      title2: "सोपी ४-टप्प्यांची थेट बाजारपेठ",
      subtitle: "शेतातील माल थेट शहरातील ग्राहकांशी जोडणे.",
      step1: "शेतकरी माल सूचीबद्ध करतो",
      step1Desc: "शेतकरी पिकांचे फोटो, प्रमाण आणि दर अपलोड करतो.",
      step2: "ग्राहक ऑर्डर करतो",
      step2Desc: "ग्राहक उत्पादने पाहून ऑर्डर करतो.",
      step3: "शेतकरी ताजी पॅकिंग करतो",
      step3Desc: "शेतकरी शेतातून थेट ताजी पॅकिंग करतो.",
      step4: "एक्सप्रेस घरपोच डिलिव्हरी",
      step4Desc: "२४ तासांत घरपोच डिलिव्हरी.",
    },
  };

  const t = text[language] || text.en;

  const steps = [
    { num: "1", icon: "📱", title: t.step1, desc: t.step1Desc },
    { num: "2", icon: "🛒", title: t.step2, desc: t.step2Desc },
    { num: "3", icon: "📦", title: t.step3, desc: t.step3Desc },
    { num: "4", icon: "🚚", title: t.step4, desc: t.step4Desc },
  ];

  return (
    <section className="how-it-works-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="steps-container">
        {steps.map((item, idx) => (
          <div className="step-card" key={idx}>
            <div className="step-number">{item.num}</div>
            <div className="step-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            {idx < steps.length - 1 && <span className="step-arrow">➔</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;

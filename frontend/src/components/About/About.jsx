import "./About.css";

function About({ language = "en" }) {
const text = {
en: {
title1: "About",
description:
"AgroConnect is an AI-powered agriculture platform that connects farmers directly with customers. Our goal is to eliminate middlemen, provide fair prices to farmers, and deliver fresh products to buyers.",

  feature1: "✅ Direct Farmer to Customer",
  feature2: "🤖 AI Farming Assistance",
  feature3: "📈 Live Market Prices",
  feature4: "🚚 Fast & Secure Delivery",

  button: "Learn More",
},

hi: {
  title1: "AgriOra के बारे में",
  description:
    "AgroConnect एक AI-संचालित कृषि प्लेटफ़ॉर्म है जो किसानों को सीधे ग्राहकों से जोड़ता है। हमारा उद्देश्य बिचौलियों को हटाना, किसानों को उचित मूल्य देना और खरीदारों तक ताज़ा उत्पाद पहुँचाना है।",

  feature1: "✅ किसान से ग्राहक तक सीधा संपर्क",
  feature2: "🤖 AI कृषि सहायता",
  feature3: "📈 लाइव बाजार भाव",
  feature4: "🚚 तेज़ और सुरक्षित डिलीवरी",

  button: "और जानें",
},

mr: {
  title1: "AgriOra बद्दल",
  description:
    "AgroConnect हे AI आधारित कृषी प्लॅटफॉर्म आहे जे शेतकऱ्यांना थेट ग्राहकांशी जोडते. मध्यस्थांना दूर करणे, शेतकऱ्यांना योग्य भाव मिळवून देणे आणि ग्राहकांपर्यंत ताजी उत्पादने पोहोचवणे हे आमचे उद्दिष्ट आहे.",

  feature1: "✅ शेतकरी ते ग्राहक थेट संपर्क",
  feature2: "🤖 AI शेती सहाय्य",
  feature3: "📈 लाईव्ह बाजारभाव",
  feature4: "🚚 जलद आणि सुरक्षित डिलिव्हरी",

  button: "अधिक जाणून घ्या",
},

};

const t = text[language] || text.en;

return (
<section id="about" className="about">

  <div className="about-left">
    <img
      src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700"
      alt="Farmer"
    />
  </div>

  <div className="about-right">

    <h2>
      {t.title1} <span>AgriOra</span>
    </h2>

    <p>
      {t.description}
    </p>

    <div className="about-features">

      <div className="feature">
        {t.feature1}
      </div>

      <div className="feature">
        {t.feature2}
      </div>

      <div className="feature">
        {t.feature3}
      </div>

      <div className="feature">
        {t.feature4}
      </div>

    </div>

    <button>
      {t.button}
    </button>

  </div>

</section>

);
}

export default About;
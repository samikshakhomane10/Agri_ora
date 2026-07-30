import "./AIService.css";

function AIService({ language = "en" }) {
const text = {
en: {
title1: "Smart",
title2: "AI Services",
description:
"AI-powered solutions to help farmers make better decisions.",
tryNow: "Try Now",

  cropTitle: "AI Crop Recommendation",
  cropDesc:
    "Get the best crop suggestions based on your land and season.",

  diseaseTitle: "Disease Detection",
  diseaseDesc:
    "Upload crop images and detect diseases instantly using AI.",

  fertilizerTitle: "Fertilizer Suggestion",
  fertilizerDesc:
    "Know the right fertilizer and quantity for healthy crops.",

  weatherTitle: "Weather Prediction",
  weatherDesc:
    "Receive weather forecasts and farming recommendations.",
},

hi: {
  title1: "स्मार्ट",
  title2: "AI सेवाएँ",
  description:
    "किसानों को बेहतर निर्णय लेने में मदद करने वाले AI समाधान।",
  tryNow: "अभी आज़माएँ",

  cropTitle: "AI फसल सुझाव",
  cropDesc:
    "अपनी भूमि और मौसम के आधार पर सबसे अच्छी फसल के सुझाव प्राप्त करें।",

  diseaseTitle: "रोग पहचान",
  diseaseDesc:
    "फसल की तस्वीरें अपलोड करें और AI की मदद से तुरंत रोगों का पता लगाएँ।",

  fertilizerTitle: "उर्वरक सुझाव",
  fertilizerDesc:
    "स्वस्थ फसलों के लिए सही उर्वरक और मात्रा जानें।",

  weatherTitle: "मौसम पूर्वानुमान",
  weatherDesc:
    "मौसम का पूर्वानुमान और खेती से जुड़ी सलाह प्राप्त करें।",
},

mr: {
  title1: "स्मार्ट",
  title2: "AI सेवा",
  description:
    "शेतकऱ्यांना चांगले निर्णय घेण्यास मदत करणारे AI आधारित उपाय.",
  tryNow: "आता वापरा",

  cropTitle: "AI पीक शिफारस",
  cropDesc:
    "तुमची जमीन आणि हंगामानुसार सर्वोत्तम पिकांच्या शिफारसी मिळवा.",

  diseaseTitle: "रोग ओळख",
  diseaseDesc:
    "पिकांचे फोटो अपलोड करा आणि AI च्या मदतीने रोग त्वरित ओळखा.",

  fertilizerTitle: "खताची शिफारस",
  fertilizerDesc:
    "निरोगी पिकांसाठी योग्य खत आणि त्याचे प्रमाण जाणून घ्या.",

  weatherTitle: "हवामानाचा अंदाज",
  weatherDesc:
    "हवामानाचा अंदाज आणि शेतीसाठी उपयुक्त शिफारसी मिळवा.",
},

};

const t = text[language] || text.en;

const services = [
{
id: 1,
icon: "🤖",
title: t.cropTitle,
desc: t.cropDesc,
},
{
id: 2,
icon: "🌱",
title: t.diseaseTitle,
desc: t.diseaseDesc,
},
{
id: 3,
icon: "💧",
title: t.fertilizerTitle,
desc: t.fertilizerDesc,
},
{
id: 4,
icon: "☁️",
title: t.weatherTitle,
desc: t.weatherDesc,
},
];

return (
<section id="ai" className="ai-service">

  <h2>
    {t.title1} <span>{t.title2}</span>
  </h2>

  <p className="ai-desc">
    {t.description}
  </p>

  <div className="ai-container">

    {services.map((item) => (
      <div className="ai-box" key={item.id}>

        <div className="ai-icon">
          {item.icon}
        </div>

        <h3>{item.title}</h3>

        <p>{item.desc}</p>

        <button>{t.tryNow}</button>

      </div>
    ))}

  </div>

</section>

);
}

export default AIService;
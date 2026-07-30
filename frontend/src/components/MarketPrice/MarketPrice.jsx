import "./MarketPrice.css";

function MarketPrice({ language = "en" }) {
const text = {
en: {
title1: "Today's",
title2: "Market Prices",
description:
"Check the latest crop prices from different markets.",
crop: "Crop",
market: "Market",
price: "Price",
status: "Status",
quintal: "Quintal",
stable: "Stable",

  wheat: "Wheat",
  tomato: "Tomato",
  onion: "Onion",
  maize: "Maize",

  pune: "Pune APMC",
  nashik: "Nashik APMC",
  lasalgaon: "Lasalgaon",
  kolhapur: "Kolhapur",
},

hi: {
  title1: "आज के",
  title2: "बाज़ार भाव",
  description:
    "विभिन्न बाजारों से फसलों के नवीनतम भाव देखें।",
  crop: "फसल",
  market: "बाज़ार",
  price: "कीमत",
  status: "स्थिति",
  quintal: "क्विंटल",
  stable: "स्थिर",

  wheat: "गेहूं",
  tomato: "टमाटर",
  onion: "प्याज़",
  maize: "मक्का",

  pune: "पुणे APMC",
  nashik: "नासिक APMC",
  lasalgaon: "लासलगांव",
  kolhapur: "कोल्हापुर",
},

mr: {
  title1: "आजचे",
  title2: "बाजारभाव",
  description:
    "वेगवेगळ्या बाजारपेठांमधील पिकांचे नवीनतम भाव पहा.",
  crop: "पीक",
  market: "बाजार",
  price: "किंमत",
  status: "स्थिती",
  quintal: "क्विंटल",
  stable: "स्थिर",

  wheat: "गहू",
  tomato: "टोमॅटो",
  onion: "कांदा",
  maize: "मका",

  pune: "पुणे APMC",
  nashik: "नाशिक APMC",
  lasalgaon: "लासलगाव",
  kolhapur: "कोल्हापूर",
},

};

const t = text[language] || text.en;

const prices = [
{
id: 1,
crop: "🌾 ${t.wheat}",
market: t.pune,
price: "₹3200 / ${t.quintal}",
status: "📈 +150",
},

{
  id: 2,
  crop: `🍅 ${t.tomato}`,
  market: t.nashik,
  price: `₹1800 / ${t.quintal}`,
  status: "📉 -100",
},

{
  id: 3,
  crop: `🧅 ${t.onion}`,
  market: t.lasalgaon,
  price: `₹2500 / ${t.quintal}`,
  status: "📈 +200",
},

{
  id: 4,
  crop: `🌽 ${t.maize}`,
  market: t.kolhapur,
  price: `₹2100 / ${t.quintal}`,
  status: `➖ ${t.stable}`,
},

];

return (
<section id="market" className="market">

  <h2>
    {t.title1} <span>{t.title2}</span>
  </h2>

  <p className="market-desc">
    {t.description}
  </p>

  <div className="market-table">

    <div className="market-header">
      <span>{t.crop}</span>
      <span>{t.market}</span>
      <span>{t.price}</span>
      <span>{t.status}</span>
    </div>

    {prices.map((item) => (
      <div className="market-row" key={item.id}>

        <span>{item.crop}</span>

        <span>{item.market}</span>

        <span>{item.price}</span>

        <span>{item.status}</span>

      </div>
    ))}

  </div>

</section>

);
}

export default MarketPrice;
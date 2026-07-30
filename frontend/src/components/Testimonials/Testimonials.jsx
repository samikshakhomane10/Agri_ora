import "./Testimonials.css";

function Testimonials({ testimonials = [], language = "en" }) {
  const text = {
    en: {
      title1: "Loved By Thousands Of",
      title2: "Happy Customers",
      subtitle: "Read authentic reviews from consumers buying directly from farmers.",
    },
    hi: {
      title1: "हजारों द्वारा पसंद किया गया",
      title2: "प्रसन्न ग्राहक",
      subtitle: "सीधे किसानों से खरीदारी करने वाले उपभोक्ताओं की प्रामाणिक समीक्षाएं पढ़ें।",
    },
    mr: {
      title1: "हजारो समाधानी",
      title2: "ग्राहकांची पसंती",
      subtitle: "थेट शेतकऱ्यांकडून खरेदी करणाऱ्या ग्राहकांच्या अस्सल प्रतिक्रिया वाचा.",
    },
  };

  const t = text[language] || text.en;

  return (
    <section className="testimonials-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <div className="stars-row">
              {"⭐".repeat(item.rating || 5)}
            </div>
            <p className="review-quote">"{item.review}"</p>
            <div className="reviewer-info">
              <img src={item.avatar} alt={item.name} className="reviewer-avatar" />
              <div>
                <strong>{item.name}</strong>
                <small>{item.role}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

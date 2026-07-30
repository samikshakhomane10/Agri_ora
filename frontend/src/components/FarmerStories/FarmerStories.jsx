import "./FarmerStories.css";

function FarmerStories({ stories = [], language = "en" }) {
  const text = {
    en: {
      title1: "Farmer Success",
      title2: "Impact Stories",
      subtitle: "Empowering rural farmers with fair direct pricing and national reach.",
      readMore: "Read Full Story ➔",
    },
    hi: {
      title1: "किसान सफलता",
      title2: "प्रभाव की कहानियां",
      subtitle: "उचित सीधे मूल्य निर्धारण और राष्ट्रीय पहुंच के साथ ग्रामीण किसानों को सशक्त बनाना।",
      readMore: "पूरी कहानी पढ़ें ➔",
    },
    mr: {
      title1: "शेतकरी यश",
      title2: "प्रभाव कथा",
      subtitle: "योग्य थेट दरांसह ग्रामीण शेतकऱ्यांना सक्षम बनवणे.",
      readMore: "पूर्ण कथा वाचा ➔",
    },
  };

  const t = text[language] || text.en;

  return (
    <section className="farmer-stories-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="stories-grid">
        {stories.map((story) => (
          <div className="story-card" key={story.id}>
            <div className="story-img-container">
              <img src={story.image} alt={story.farmer_name} />
              <span className="growth-badge">{story.growth}</span>
            </div>
            <div className="story-content">
              <h3>{story.farmer_name}</h3>
              <p className="story-village">📍 {story.village}</p>
              <p className="story-text">{story.story}</p>
              <button type="button" className="story-btn">
                {t.readMore}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FarmerStories;

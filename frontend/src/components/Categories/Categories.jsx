import "./Categories.css";

function Categories({
  categories = [],
  onSelectCategory = () => {},
  selectedCategory = "",
  language = "en",
}) {
  const text = {
    en: {
      title1: "Explore Our",
      title2: "Marketplace Categories",
      description: "Direct farm-fresh produce grouped by category",
      all: "All Categories",
      items: "Items",
    },
    hi: {
      title1: "हमारी",
      title2: "बाज़ार श्रेणियाँ देखें",
      description: "श्रेणी के अनुसार सीधे खेत-ताज़े उत्पाद",
      all: "सभी श्रेणियां",
      items: "उत्पाद",
    },
    mr: {
      title1: "आमच्या",
      title2: "बाजारपेठ श्रेणी पहा",
      description: "प्रकारानुसार थेट शेतातील ताजी उत्पादने",
      all: "सर्व श्रेणी",
      items: "उत्पादने",
    },
  };

  const t = text[language] || text.en;

  return (
    <section id="categories" className="categories-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p className="category-text">{t.description}</p>
      </div>

      <div className="category-container">
        {/* All Categories Pill */}
        <div
          className={`category-card ${selectedCategory === "" ? "active-category" : ""}`}
          onClick={() => onSelectCategory("")}
        >
          <div className="category-icon-wrapper">
            <span className="cat-icon">🌾</span>
          </div>
          <h3>{t.all}</h3>
          <span className="cat-count">100+ {t.items}</span>
        </div>

        {categories.map((item) => (
          <div
            className={`category-card ${
              selectedCategory.toLowerCase() === item.name.toLowerCase()
                ? "active-category"
                : ""
            }`}
            key={item.id}
            onClick={() => onSelectCategory(item.name)}
          >
            <div className="category-image-wrapper">
              <img src={item.image} alt={item.name} />
              <span className="cat-icon-badge">{item.icon}</span>
            </div>
            <h3>{item.name}</h3>
            <span className="cat-count">
              {item.count} {t.items}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
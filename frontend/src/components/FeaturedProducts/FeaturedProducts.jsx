import { useState } from "react";
import "./FeaturedProducts.css";

function FeaturedProducts({
  products = [],
  onAddToCart = () => {},
  onToggleWishlist = () => {},
  wishlistIds = [],
  language = "en",
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const text = {
    en: {
      title1: "Featured Farm Produce",
      title2: "Direct From Local Harvest",
      subtitle: "Highest quality crops directly harvested and sold by verified local farmers.",
      addToCart: "🛒 Add to Cart",
      buyNow: "⚡ Buy Now",
      quickView: "👁️ Quick View",
      freshBadge: "Fresh Harvest",
      organicBadge: "Organic",
      inStock: "In Stock",
      farmerBy: "Grown by",
      rating: "Rating",
      close: "Close",
      location: "Location",
      unit: "per",
    },
    hi: {
      title1: "विशेष रुप से प्रदर्शित खेत उपज",
      title2: "सीधे स्थानीय फसल से",
      subtitle: "सत्यापित स्थानीय किसानों द्वारा कटाई और बेचे गए सर्वोच्च गुणवत्ता वाले उत्पाद।",
      addToCart: "🛒 कार्ट में जोड़ें",
      buyNow: "⚡ अभी खरीदें",
      quickView: "👁️ त्वरित झलक",
      freshBadge: "ताज़ा फसल",
      organicBadge: "जैविक",
      inStock: "स्टॉक में",
      farmerBy: "किसान",
      rating: "रेटिंग",
      close: "बंद करें",
      location: "स्थान",
      unit: "प्रति",
    },
    mr: {
      title1: "खास शेतमाल उत्पादने",
      title2: "थेट स्थानिक काढणीतून",
      subtitle: "प्रमाणित स्थानिक शेतकाऱ्यांनी पिकवलेले व विक्री केलेले उच्च दर्जाचे पीक.",
      addToCart: "🛒 कार्टमध्ये टाका",
      buyNow: "⚡ आता खरेदी करा",
      quickView: "👁️ झटपट पहा",
      freshBadge: "ताजी काढणी",
      organicBadge: "सेंद्रिय",
      inStock: "स्टॉकमध्ये",
      farmerBy: "शेतकरी",
      rating: "रेटिंग",
      close: "बंद करा",
      location: "स्थान",
      unit: "प्रति",
    },
  };

  const t = text[language] || text.en;

  return (
    <section id="products" className="products-section">
      <div className="section-header">
        <h2>
          {t.title1} <span>{t.title2}</span>
        </h2>
        <p>{t.subtitle}</p>
      </div>

      <div className="products-grid">
        {products.map((item) => {
          const isWishlisted = wishlistIds.includes(item.id);

          return (
            <div className="modern-product-card" key={item.id}>
              {/* Image & Badges */}
              <div className="product-image-container">
                <img src={item.image} alt={item.name} />

                <div className="badge-stack">
                  {item.is_fresh && <span className="badge-item badge-green">{t.freshBadge}</span>}
                  {item.is_organic && <span className="badge-item badge-amber">{t.organicBadge}</span>}
                </div>

                {/* Wishlist Icon */}
                <button
                  type="button"
                  className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
                  onClick={() => onToggleWishlist(item)}
                  title="Toggle Wishlist"
                >
                  {isWishlisted ? "❤️" : "🤍"}
                </button>

                {/* Quick View Button Overlay */}
                <button
                  type="button"
                  className="quick-view-btn"
                  onClick={() => setSelectedProduct(item)}
                >
                  {t.quickView}
                </button>
              </div>

              {/* Card Body */}
              <div className="product-info">
                <div className="category-rating-row">
                  <span className="product-category">{item.category}</span>
                  <span className="product-rating">⭐ {item.rating || 4.8} ({item.reviews_count || 30})</span>
                </div>

                <h3 className="product-title">{item.name}</h3>

                {/* Farmer Details */}
                <div className="farmer-by-line">
                  <span className="farmer-icon">👨‍🌾</span>
                  <span className="farmer-name">
                    {t.farmerBy}: <strong>{item.farmer_name}</strong> ({item.location})
                  </span>
                </div>

                {/* Price & Unit */}
                <div className="price-unit-row">
                  <div className="price-tag">
                    <span className="currency">₹</span>
                    <span className="amount">{item.price}</span>
                    <span className="unit-label">/{item.unit || "kg"}</span>
                  </div>
                  <span className="stock-tag">{t.inStock}</span>
                </div>

                {/* Action Buttons */}
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-add-cart"
                    onClick={() => onAddToCart(item)}
                  >
                    {t.addToCart}
                  </button>
                  <button
                    type="button"
                    className="btn-buy-now"
                    onClick={() => {
                      onAddToCart(item);
                    }}
                  >
                    {t.buyNow}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>
            <div className="modal-grid">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-img" />
              <div className="modal-details">
                <span className="product-category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <p className="modal-desc">{selectedProduct.description}</p>
                <p><strong>{t.farmerBy}:</strong> {selectedProduct.farmer_name} ({selectedProduct.location})</p>
                <p><strong>{t.rating}:</strong> ⭐ {selectedProduct.rating || 4.8}</p>
                <div className="price-tag mb-4">
                  <span className="currency">₹</span>
                  <span className="amount">{selectedProduct.price}</span>
                  <span className="unit-label">/{selectedProduct.unit || "kg"}</span>
                </div>
                <div className="modal-buttons">
                  <button
                    className="btn-add-cart"
                    onClick={() => {
                      onAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  >
                    {t.addToCart}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;

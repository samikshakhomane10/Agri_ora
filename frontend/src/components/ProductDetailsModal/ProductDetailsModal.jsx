import { useState, useEffect } from "react";
import axios from "axios";
import "./ProductDetailsModal.css";

// UI Components
import Button from "../ui/Button";

function ProductDetailsModal({ product, isOpen, onClose, onAddToCart, onToggleWishlist, isWishlisted = false, onCompare }) {
  const [selectedImg, setSelectedImg] = useState("");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [activeTab, setActiveTab] = useState("details"); // details, reviews, qa

  useEffect(() => {
    if (!product) return;
    setSelectedImg(product.image || "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500");
    const vars = product.variants ? product.variants.split(",").map((v) => v.trim()) : ["Standard"];
    setSelectedVariant(vars[0] || "Standard");

    // Fetch reviews
    axios.get(`http://127.0.0.1:8000/reviews/product/${product.id}`)
      .then((res) => setReviews(Array.isArray(res.data) ? res.data : []))
      .catch(() => setReviews([]));
  }, [product]);

  if (!isOpen || !product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const variantsList = product.variants ? product.variants.split(",").map((v) => v.trim()) : ["500g", "1kg"];

  // Share Link
  const handleShare = () => {
    const shareUrl = `${window.location.origin}/products/${product.category}?product_id=${product.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      alert("📋 Product link copied to clipboard!");
    } else {
      alert(`Share this link: ${shareUrl}`);
    }
  };

  // Submit Review
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/reviews/add", {
        product_id: product.id,
        user_id: 1,
        rating: newReview.rating,
        comment: newReview.comment
      });
      alert("Review submitted!");
      setNewReview({ rating: 5, comment: "" });
      const res = await axios.get(`http://127.0.0.1:8000/reviews/product/${product.id}`);
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      alert("Failed to submit review");
    }
  };

  return (
    <div className="product-modal-overlay">
      <div className="product-modal-container">
        <button className="modal-close-btn" onClick={onClose}>✕</button>

        <div className="product-modal-grid">
          {/* LEFT: IMAGE GALLERY & ZOOM */}
          <div className="product-gallery-box">
            <div className="main-image-zoom-box">
              <img src={selectedImg} alt={product.name} className="zoomable-img" />
              {product.discount_percent > 0 && <span className="discount-tag">{product.discount_percent}% OFF</span>}
            </div>

            <div className="thumbnails-row">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="thumb"
                  className={`thumb-img ${selectedImg === img ? "active" : ""}`}
                  onClick={() => setSelectedImg(img)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: DETAILS & ACTIONS */}
          <div className="product-info-box">
            <div className="badges-row">
              {product.is_organic && <span className="badge organic-badge">🌿 100% Organic</span>}
              {product.is_seasonal && <span className="badge seasonal-badge">☀️ Seasonal Harvest</span>}
            </div>

            <h2>{product.name}</h2>
            <p className="farmer-by">Direct Harvest from <strong>{product.farmer_name || "Partner Farm"}</strong> ({product.location || "Maharashtra"})</p>

            <div className="pricing-box">
              <span className="current-price">₹{product.price}</span>
              <span className="unit-text">/ {product.unit || "kg"}</span>
            </div>

            {/* VARIANTS SELECTOR */}
            <div className="variants-section">
              <label>Select Weight Variant:</label>
              <div className="variants-pills">
                {variantsList.map((v, i) => (
                  <button
                    key={i}
                    className={`variant-pill ${selectedVariant === v ? "selected" : ""}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <p className="description">{product.description || "Freshly harvested organic produce directly from local farms with zero pesticides."}</p>

            {/* ACTIONS */}
            <div className="action-buttons-group">
              <Button variant="primary" size="lg" onClick={() => onAddToCart({ ...product, selectedVariant })}>
                🛒 Add to Cart
              </Button>
              <Button variant={isWishlisted ? "danger" : "outline"} size="lg" onClick={() => onToggleWishlist(product.id)}>
                {isWishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
              </Button>
              <Button variant="secondary" size="lg" onClick={handleShare}>
                🔗 Share
              </Button>
              {onCompare && (
                <Button variant="outline" size="lg" onClick={() => onCompare(product)}>
                  ⚖️ Compare
                </Button>
              )}
            </div>

            {/* REVIEWS & Q&A TABS */}
            <div className="details-tabs">
              <div className="tabs-header">
                <button className={activeTab === "details" ? "active" : ""} onClick={() => setActiveTab("details")}>Specifications</button>
                <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>Customer Reviews ({reviews.length})</button>
              </div>

              {activeTab === "details" && (
                <div className="tab-body">
                  <p><strong>Harvest Method:</strong> Handpicked Organic</p>
                  <p><strong>Shelf Life:</strong> 5-7 Days</p>
                  <p><strong>Stock Quantity:</strong> {product.quantity} {product.unit || "kg"} available</p>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="tab-body">
                  <form onSubmit={handleSubmitReview} className="review-form">
                    <select value={newReview.rating} onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}>
                      <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                      <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    </select>
                    <input placeholder="Write review..." value={newReview.comment} onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })} required />
                    <Button type="submit" variant="primary" size="sm">Submit Review</Button>
                  </form>

                  <div className="reviews-list">
                    {reviews.map((r, i) => (
                      <div key={i} className="review-item">
                        <strong>{"⭐".repeat(r.rating || 5)}</strong>
                        <p>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsModal;

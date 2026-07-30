import "./CompareModal.css";
import Button from "../ui/Button";

function CompareModal({ products = [], isOpen, onClose, onAddToCart }) {
  if (!isOpen || !products || products.length === 0) return null;

  return (
    <div className="compare-modal-overlay">
      <div className="compare-modal-container">
        <header className="compare-modal-header">
          <h2>⚖️ Produce Side-by-Side Comparison</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </header>

        <div className="compare-grid">
          {products.map((p, i) => (
            <div key={i} className="compare-card">
              <img src={p.image} alt={p.name} className="compare-img" />
              <h3>{p.name}</h3>
              <p className="price-tag">₹{p.price} / {p.unit || "kg"}</p>

              <div className="compare-details">
                <p><strong>Category:</strong> {p.category}</p>
                <p><strong>Farmer Store:</strong> {p.farmer_name || "Direct Farm"}</p>
                <p><strong>Location:</strong> {p.location || "Maharashtra"}</p>
                <p><strong>Organic Badge:</strong> {p.is_organic ? "🌿 Yes" : "No"}</p>
                <p><strong>Seasonal Badge:</strong> {p.is_seasonal ? "☀️ Yes" : "No"}</p>
                <p><strong>Discount:</strong> {p.discount_percent || 0}% OFF</p>
              </div>

              <Button variant="primary" onClick={() => onAddToCart(p)}>
                🛒 Add to Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CompareModal;

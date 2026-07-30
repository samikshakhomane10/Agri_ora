import "./CartPopup.css";

function CartPopup({
  cart = [],
  setShowCart = () => {},
  onUpdateQuantity = () => {},
  onRemoveItem = () => {},
  onProceedCheckout = () => {},
}) {
  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const priceNum = typeof item.price === "number" ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
      const qty = item.quantity || 1;
      return total + priceNum * qty;
    }, 0);
  };

  const subtotal = calculateSubtotal();

  return (
    <div className="cart-overlay" onClick={() => setShowCart(false)}>
      <div className="cart-box" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={() => setShowCart(false)}>
          ✖
        </button>

        <h2>🛒 Your Farm Basket ({cart.length})</h2>

        {cart.length === 0 ? (
          <div className="empty-cart-view">
            <span className="empty-icon">🌾</span>
            <p>Your basket is currently empty.</p>
            <small>Browse farm fresh produce and add items to your cart!</small>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cart.map((item, index) => {
                const priceNum = typeof item.price === "number" ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;

                return (
                  <div className="cart-item" key={item.id || index}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="item-farmer">👨‍🌾 {item.farmer_name || "Verified Farmer"}</p>
                      <p className="item-price">₹{priceNum} /{item.unit || "kg"}</p>
                    </div>

                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item, (item.quantity || 1) - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity || 1}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item, (item.quantity || 1) + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveItem(item)}
                      title="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-footer">
              <div className="subtotal-row">
                <span>Subtotal</span>
                <strong>₹{subtotal.toFixed(2)}</strong>
              </div>
              <p className="delivery-note">🚚 Free delivery from local farm within 24 Hours</p>
              <button
                type="button"
                className="checkout-btn"
                onClick={onProceedCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPopup;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMarketplaceHome, getCustomerOrders } from "../services/api";

import CartPopup from "../components/CartPopup/CartPopup";
import CheckoutModal from "../components/CheckoutModal/CheckoutModal";
import CustomerHubModal from "../components/CustomerHubModal/CustomerHubModal";

import "./CustomerDashboard.css";

function CustomerDashboard({ language = "en" }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Read Logged-in Customer Profile
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const stored = localStorage.getItem("customerData") || localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          id: parsed.id || parsed.user_id || 1,
          name: parsed.name || parsed.full_name || "Vaishnavi",
          email: parsed.email || "customer@agriora.com",
          avatar: parsed.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
        };
      }
    } catch (e) {}
    return {
      id: 1,
      name: "Vaishnavi",
      email: "vaishnavi@example.com",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    };
  });

  const [activeOrdersCount, setActiveOrdersCount] = useState(4);
  const [wishlistCount, setWishlistCount] = useState(12);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showHubModal, setShowHubModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("dash");
  const [freshOffers, setFreshOffers] = useState([
    {
      id: 101,
      name: "Organic Red Tomatoes",
      category: "Vegetables",
      price: 40,
      original_price: 60,
      discount: "33% OFF",
      unit: "1 kg",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400",
      farmer_name: "Ramesh Kumar",
      rating: 4.8,
    },
    {
      id: 102,
      name: "Fresh Alphonso Mangoes",
      category: "Fruits",
      price: 350,
      original_price: 450,
      discount: "22% OFF",
      unit: "1 Dozen",
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400",
      farmer_name: "Suresh Patil",
      rating: 4.9,
    },
    {
      id: 103,
      name: "Farm Organic Spinach",
      category: "Vegetables",
      price: 25,
      original_price: 35,
      discount: "28% OFF",
      unit: "1 Bunch",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400",
      farmer_name: "Aniket Deshmukh",
      rating: 4.7,
    },
  ]);

  // Fetch Backend Customer Orders & Marketplace Products
  useEffect(() => {
    setLoading(true);

    if (userProfile?.id) {
      getCustomerOrders(userProfile.id)
        .then((res) => {
          const orders = res.data?.orders || res.data || [];
          if (Array.isArray(orders) && orders.length > 0) {
            setActiveOrdersCount(orders.length);
          }
        })
        .catch(() => {});
    }

    getMarketplaceHome(userProfile?.id || 1)
      .then((res) => {
        if (res.data?.featured_products && res.data.featured_products.length > 0) {
          setFreshOffers(res.data.featured_products.slice(0, 6));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [userProfile?.id]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setShowCart(true);
  };

  const handleUpdateQuantity = (product, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== product.id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === product.id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveFromCart = (product) => {
    setCart((prev) => prev.filter((item) => item.id !== product.id));
  };

  const cartTotalAmount = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 124.50);

  return (
    <div className="customer-dash-wrapper">
      {/* 1. HEADER BAR */}
      <header className="customer-dash-header">
        <button
          type="button"
          className="dash-menu-icon"
          onClick={() => setShowHubModal(true)}
          aria-label="Open menu"
        >
          ☰
        </button>

        <div className="dash-search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search fresh produce..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && searchQuery.trim()) {
                navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
              }
            }}
          />
        </div>

        <div className="dash-header-right">
          <div className="notification-bell-btn" onClick={() => alert("You have 3 active order updates!")}>
            🔔 <span className="notification-dot"></span>
          </div>
          <div className="user-avatar-btn" onClick={() => setShowHubModal(true)}>
            <img src={userProfile.avatar} alt={userProfile.name} />
          </div>
        </div>
      </header>

      {/* 2. MAIN DASHBOARD CONTENT */}
      <main className="customer-dash-main">
        {/* STAT CARD 1: ACTIVE ORDERS */}
        <div className="stat-card" onClick={() => navigate("/my-orders")}>
          <div className="stat-card-header">
            <span className="stat-label">Active Orders</span>
            <span className="stat-value">{String(activeOrdersCount).padStart(2, "0")}</span>
          </div>
          <div className="segmented-progress-bar">
            <span className="progress-segment filled"></span>
            <span className="progress-segment filled"></span>
            <span className="progress-segment filled"></span>
            <span className="progress-segment filled"></span>
            <span className="progress-segment"></span>
          </div>
        </div>

        {/* STAT CARD 2: WISHLIST ITEMS */}
        <div className="stat-card" onClick={() => navigate("/products")}>
          <div className="stat-card-row">
            <div>
              <span className="stat-label">Wishlist Items</span>
              <span className="stat-value">{wishlistCount}</span>
              <span className="stat-subtext-green">+3 this week</span>
            </div>
            <div className="stat-side-icon">❤️</div>
          </div>
        </div>

        {/* STAT CARD 3: CART TOTAL */}
        <div className="stat-card" onClick={() => setShowCart(true)}>
          <div className="stat-card-header">
            <span className="stat-label">Cart Total</span>
            <span className="stat-value">₹{cartTotalAmount.toFixed(2)}</span>
          </div>
          <div className="linear-progress-bar">
            <div className="progress-fill" style={{ width: "65%" }}></div>
          </div>
        </div>

        {/* STAT CARD 4: TOTAL SAVINGS */}
        <div className="stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Total Savings</span>
            <span className="stat-value">₹42.10</span>
          </div>
          <div className="tier-badge-pill">
            Tier: Harvest Gold
          </div>
        </div>

        {/* SECTION: TODAY'S FRESH OFFERS */}
        <section className="offers-section">
          <div className="section-header">
            <h2>Today's Fresh Offers</h2>
            <button
              type="button"
              className="view-all-link"
              onClick={() => navigate("/products")}
            >
              View All
            </button>
          </div>

          <div className="offers-scroll-grid">
            {freshOffers.map((product) => (
              <div key={product.id} className="offer-item-card">
                <div className="offer-badge-tag">LIMITED TIME</div>
                <img src={product.image} alt={product.name} className="offer-img" />
                <div className="offer-details">
                  <h3 className="offer-name">{product.name}</h3>
                  <p className="offer-farmer">By {product.farmer_name || "Local Farmer"}</p>
                  <div className="offer-price-row">
                    <span className="current-price">₹{product.price}</span>
                    {product.original_price && (
                      <span className="original-price">₹{product.original_price}</span>
                    )}
                    <span className="unit-label">/{product.unit || "kg"}</span>
                  </div>
                  <button
                    type="button"
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FLOATING AI CHATBOT BUTTON */}
      <button
        type="button"
        className="floating-ai-chatbot-btn"
        onClick={() => alert("🤖 AgriOra AI Chatbot is online! Ask about crop prices or weather.")}
        aria-label="Open AI Assistant"
      >
        💬
      </button>

      {/* FIXED BOTTOM NAVIGATION BAR */}
      <nav className="fixed-bottom-navbar">
        <button
          type="button"
          className={`nav-tab-item ${activeTab === "dash" ? "active" : ""}`}
          onClick={() => setActiveTab("dash")}
        >
          <span className="tab-icon">🎛️</span>
          <span className="tab-label">Dash</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "shop" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("shop");
            navigate("/products");
          }}
        >
          <span className="tab-icon">🪴</span>
          <span className="tab-label">Shop</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "cart" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("cart");
            setShowCart(true);
          }}
        >
          <span className="tab-icon">🛒</span>
          <span className="tab-label">Cart</span>
          {cart.length > 0 && <span className="bottom-cart-badge">{cart.length}</span>}
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("profile");
            setShowHubModal(true);
          }}
        >
          <span className="tab-icon">👤</span>
          <span className="tab-label">Profile</span>
        </button>
      </nav>

      {/* Slide-out Cart Popup */}
      {showCart && (
        <CartPopup
          cart={cart}
          setShowCart={setShowCart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onProceedCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          userId={userProfile?.id}
          cart={cart}
          language={language}
          onClose={() => setShowCheckout(false)}
          onOrderSuccess={(orderId) => {
            setCart([]);
            setShowCheckout(false);
            alert(`🎉 Order #${orderId} Placed Successfully! Direct farm delivery confirmed.`);
            navigate("/my-orders");
          }}
        />
      )}

      {/* Customer Account Hub Modal */}
      <CustomerHubModal
        isOpen={showHubModal}
        onClose={() => setShowHubModal(false)}
        userProfile={userProfile}
        onProfileUpdate={(updated) => {
          setUserProfile((prev) => ({ ...prev, ...updated }));
        }}
      />
    </div>
  );
}

export default CustomerDashboard;
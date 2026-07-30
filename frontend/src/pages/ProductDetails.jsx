import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMarketplaceHome } from "../services/api";

import CartPopup from "../components/CartPopup/CartPopup";
import CheckoutModal from "../components/CheckoutModal/CheckoutModal";
import CustomerHubModal from "../components/CustomerHubModal/CustomerHubModal";
import "./ProductDetails.css";

const DETAILED_PRODUCT = {
  id: 101,
  name: "Organic Red Tomatoes",
  category: "Vegetables",
  subcategory: "Fresh Farm Vegetables",
  price: 40,
  original_price: 60,
  discount: "33% OFF",
  rating: 4.8,
  reviews_count: 120,
  stock_count: 250,
  status: "In Stock",
  unit: "1 Kg",
  harvest_date: "Today's Fresh Harvest",
  shelf_life: "7 Days",
  farmer: {
    id: 1,
    name: "Ramesh Patil",
    store_name: "Patil Organic Farms",
    location: "Nashik, Maharashtra (12.4 km away)",
    experience: "12 Years",
    verified: true,
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150",
    address: "Plot #42, Nashik Agri-Zone, Maharashtra",
  },
  images: [
    "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800",
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800",
    "https://images.unsplash.com/photo-1546470427-0d4db154ceb7?w=800",
    "https://images.unsplash.com/photo-1561136594-7f68413baa99?w=800",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
  ],
  description:
    "Fresh farm-grown tomatoes harvested today directly from Patil Organic Farms in Nashik. Grown 100% organically without synthetic chemicals or pesticides. These vine-ripened tomatoes are packed with vitamins A, C, and K, offering rich natural sweetness and juicy flavor for everyday meals.",
  specifications: {
    category: "Vegetables",
    weight: "1 Kg",
    organic: "Yes (100% Certified Organic)",
    origin: "Nashik Local Farm",
    harvest_date: "Today's Date",
    shelf_life: "7 Days",
  },
  nutrition: {
    calories: "18 kcal",
    protein: "0.9 g",
    fiber: "1.2 g",
    vitamin_c: "28% DV",
    vitamin_a: "15% DV",
    iron: "2% DV",
  },
  delivery_info: {
    time: "Within 24 Hours",
    charge: "Free Delivery on orders above ₹500",
    estimated: "Tomorrow by 10:00 AM",
  },
  rating_breakdown: [
    { stars: 5, pct: 85 },
    { stars: 4, pct: 10 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ],
  reviews: [
    {
      id: 1,
      name: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      date: "2 days ago",
      rating: 5,
      comment: "Unmatched freshness! Tasted so natural and rich in juice. Arrived neatly packed.",
    },
    {
      id: 2,
      name: "Amit Verma",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      date: "4 days ago",
      rating: 5,
      comment: "Delivered within 4 hours of harvest. Outstanding quality from Ramesh Ji!",
    },
  ],
  related_products: [
    {
      id: 102,
      name: "Fresh Alphonso Mangoes",
      price: 350,
      original_price: 450,
      unit: "1 Dozen",
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400",
    },
    {
      id: 103,
      name: "Farm Organic Spinach",
      price: 25,
      original_price: 35,
      unit: "1 Bunch",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400",
    },
    {
      id: 104,
      name: "Organic Baby Potatoes",
      price: 30,
      original_price: 45,
      unit: "1 Kg",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400",
    },
    {
      id: 105,
      name: "Fresh Red Onions",
      price: 28,
      original_price: 40,
      unit: "1 Kg",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400",
    },
  ],
  same_farmer_products: [
    {
      id: 201,
      name: "Green Bell Peppers",
      price: 45,
      unit: "1 Kg",
      image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400",
    },
    {
      id: 202,
      name: "Organic Cucumbers",
      price: 20,
      unit: "1 Kg",
      image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb7?w=400",
    },
  ],
  ai_recommended: [
    {
      id: 301,
      name: "Fresh Coriander Bunch",
      price: 15,
      unit: "1 Bunch",
      image: "https://images.unsplash.com/photo-1608683265761-02497792ce37?w=400",
    },
    {
      id: 302,
      name: "Pure Himalayan Honey",
      price: 420,
      unit: "500g Jar",
      image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400",
    },
  ],
};

function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(DETAILED_PRODUCT);
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState("1 Kg");
  const [activeTab, setActiveTab] = useState("description");

  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isFavoriteFarmer, setIsFavoriteFarmer] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showHubModal, setShowHubModal] = useState(false);

  // Sync product data if ID passed
  useEffect(() => {
    if (id) {
      getMarketplaceHome()
        .then((res) => {
          if (res.data?.featured_products) {
            const found = res.data.featured_products.find((p) => String(p.id) === String(id));
            if (found) {
              setProduct((prev) => ({
                ...prev,
                ...found,
                images: found.image ? [found.image, ...prev.images.slice(1)] : prev.images,
              }));
            }
          }
        })
        .catch(() => {});
    }
  }, [id]);

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (!pincode || pincode.length < 6) {
      setPincodeStatus("Please enter a valid 6-digit Pincode");
      return;
    }
    setPincodeStatus("✅ Delivery available! Express delivery tomorrow by 10 AM.");
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === "HARVEST20") {
      setCouponMsg("🎉 Coupon HARVEST20 applied! Extra 20% discount applied at checkout.");
    } else {
      setCouponMsg("Invalid coupon code. Try HARVEST20 for 20% OFF!");
    }
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, Math.min(product.stock_count, prev + delta)));
  };

  const handleAddToCart = (itemToAdd = null) => {
    const item = itemToAdd || {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
      unit: selectedUnit,
      farmer_name: product.farmer.name,
    };

    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i));
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });

    setShowCart(true);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setShowCart(false);
    setShowCheckout(true);
  };

  const unitMultipliers = { "1 Kg": 1, "2 Kg": 2, "5 Kg": 4.8 };
  const currentMultiplier = unitMultipliers[selectedUnit] || 1;
  const calculatedPrice = product.price * currentMultiplier * quantity;

  return (
    <div className="product-page-full-wrapper">
      {/* 1. TOP STICKY NAVIGATION BAR */}
      <header className="product-topbar-sticky">
        <div className="topbar-container">
          <div className="topbar-left-group">
            <button type="button" className="btn-hamburger" onClick={() => setShowHubModal(true)}>
              ☰
            </button>
            <div className="topbar-logo" onClick={() => navigate("/")}>
              <span className="logo-sprout">🌱</span>
              <span className="logo-title">Farmer Marketplace</span>
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="topbar-search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search crops, vegetables, organic products..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  navigate(`/products?search=${encodeURIComponent(e.target.value.trim())}`);
                }
              }}
            />
          </div>

          {/* TOPBAR ICONS */}
          <div className="topbar-icons-group">
            <button
              type="button"
              className="topbar-icon-item"
              onClick={() => setIsWishlisted(!isWishlisted)}
              title="Wishlist"
            >
              {isWishlisted ? "❤️" : "🤍"}
            </button>

            <button
              type="button"
              className="topbar-icon-item cart-rel"
              onClick={() => setShowCart(true)}
              title="Cart"
            >
              🛒 {cart.length > 0 && <span className="cart-count-badge">{cart.length}</span>}
            </button>

            <button
              type="button"
              className="topbar-icon-item"
              onClick={() => alert("3 new market price alerts!")}
              title="Notifications"
            >
              🔔
            </button>

            <div className="topbar-user-avatar" onClick={() => setShowHubModal(true)}>
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="Profile" />
            </div>
          </div>
        </div>
      </header>

      {/* 2. BREADCRUMB */}
      <nav className="breadcrumb-nav">
        <div className="breadcrumb-container">
          <span onClick={() => navigate("/")}>Home</span> ›{" "}
          <span onClick={() => navigate("/products")}>{product.category}</span> ›{" "}
          <span className="current">{product.name}</span>
        </div>
      </nav>

      {/* 3. MAIN PRODUCT SECTION */}
      <main className="product-details-content-container">
        {/* LIMITED TIME COUNTDOWN BANNER */}
        <div className="limited-countdown-banner">
          <span>⚡ LIMITED TIME OFFER: Get 33% OFF on Fresh Today Harvest! Ends in <strong>02h 45m 12s</strong></span>
        </div>

        <div className="product-main-grid">
          {/* LEFT SIDE: IMAGE GALLERY */}
          <div className="gallery-left-column">
            <div className="main-image-display-card">
              <img
                src={product.images[selectedImgIndex] || product.images[0]}
                alt={product.name}
                className="zoom-image-main"
              />
              <div className="image-overlay-badges">
                <span className="badge-tag tag-organic">100% Organic</span>
                <span className="badge-tag tag-fresh">Fresh Today</span>
              </div>
            </div>

            {/* 5 THUMBNAILS GALLERY */}
            <div className="thumbnails-strip-grid">
              {product.images.slice(0, 5).map((img, idx) => (
                <div
                  key={idx}
                  className={`thumb-item-box ${selectedImgIndex === idx ? "active" : ""}`}
                  onClick={() => setSelectedImgIndex(idx)}
                >
                  <img src={img} alt={`thumb-${idx}`} />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: PRODUCT DETAILS */}
          <div className="info-right-column">
            <h1 className="product-main-title">{product.name}</h1>

            {/* RATING & REVIEWS ROW */}
            <div className="rating-review-strip">
              <span className="stars-rating">★★★★☆</span>
              <strong className="rating-val">{product.rating} Rating</strong>
              <span className="dot">•</span>
              <span className="review-count">({product.reviews_count} Reviews)</span>
            </div>

            {/* FARMER INFORMATION CARD */}
            <div className="farmer-info-glass-card">
              <img src={product.farmer.avatar} alt={product.farmer.name} className="farmer-card-avatar" />
              <div className="farmer-card-body">
                <div className="farmer-title-line">
                  <h3>{product.farmer.name}</h3>
                  <span className="verified-badge">🟢 Verified Farmer</span>
                </div>
                <p className="farmer-loc-text">📍 {product.farmer.location} • {product.farmer.experience} Exp</p>
                <div className="farmer-btn-actions">
                  <button type="button" className="btn-view-profile" onClick={() => navigate("/farmers")}>
                    View Farmer Profile
                  </button>
                  <button type="button" className="btn-chat-farmer" onClick={() => alert(`Chatting with ${product.farmer.name}...`)}>
                    💬 Chat with Farmer
                  </button>
                  <button
                    type="button"
                    className={`btn-fav-farmer ${isFavoriteFarmer ? "active" : ""}`}
                    onClick={() => setIsFavoriteFarmer(!isFavoriteFarmer)}
                  >
                    {isFavoriteFarmer ? "★ Favorite" : "☆ Add Favorite"}
                  </button>
                </div>
              </div>
            </div>

            {/* PRICE & DISCOUNT */}
            <div className="price-box-card">
              <div className="price-row">
                <span className="price-currency">₹</span>
                <span className="price-big">{product.price.toFixed(2)}</span>
                <span className="price-unit">/{product.unit}</span>
                {product.original_price && (
                  <span className="price-old">₹{product.original_price.toFixed(2)}</span>
                )}
                {product.discount && (
                  <span className="discount-pill">{product.discount}</span>
                )}
              </div>
            </div>

            {/* AVAILABILITY & LIVE STOCK COUNTER */}
            <div className="stock-counter-badge">
              <span className="live-dot"></span>
              <strong>{product.status}</strong> ({product.stock_count} Kg available • 100% Fresh Guarantee)
            </div>

            {/* DELIVERY PINCODE CHECKER */}
            <div className="pincode-checker-box">
              <label>Delivery Availability Checker:</label>
              <form onSubmit={handleCheckPincode} className="pincode-form">
                <input
                  type="text"
                  placeholder="Enter Pincode (e.g. 400001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                />
                <button type="submit">Check</button>
              </form>
              {pincodeStatus && <p className="pincode-msg">{pincodeStatus}</p>}
            </div>

            {/* PROMO COUPON CODE SECTION */}
            <div className="coupon-code-box">
              <label>Apply Promo Coupon:</label>
              <form onSubmit={handleApplyCoupon} className="coupon-form">
                <input
                  type="text"
                  placeholder="Use code HARVEST20"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button type="submit">Apply</button>
              </form>
              {couponMsg && <p className="coupon-msg">{couponMsg}</p>}
            </div>

            {/* UNIT SELECTOR */}
            <div className="unit-selector-block">
              <label>Select Weight Pack:</label>
              <div className="unit-pills-row">
                {["1 Kg", "2 Kg", "5 Kg"].map((unitOption) => (
                  <button
                    key={unitOption}
                    type="button"
                    className={`unit-pill ${selectedUnit === unitOption ? "active" : ""}`}
                    onClick={() => setSelectedUnit(unitOption)}
                  >
                    {unitOption}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY SELECTOR */}
            <div className="quantity-block">
              <label>Quantity:</label>
              <div className="counter-btn-group">
                <button type="button" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>-</button>
                <span className="qty-val">{quantity}</span>
                <button type="button" onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock_count}>+</button>
              </div>
              <span className="calculated-total">Total Price: <strong>₹{calculatedPrice.toFixed(2)}</strong></span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="primary-actions-grid">
              <button type="button" className="btn-add-cart-solid" onClick={() => handleAddToCart()}>
                🛒 Add to Cart
              </button>
              <button type="button" className="btn-buy-now-solid" onClick={handleBuyNow}>
                ⚡ Buy Now
              </button>
              <button type="button" className="btn-icon-action" onClick={() => setIsWishlisted(!isWishlisted)} title="Wishlist">
                {isWishlisted ? "❤️ Saved" : "🤍 Wishlist"}
              </button>
              <button type="button" className="btn-icon-action" onClick={() => alert("Product link copied!")} title="Share">
                🔗 Share
              </button>
              <button type="button" className="btn-icon-action" onClick={() => alert("Compare product feature enabled!")} title="Compare">
                ⚖️ Compare
              </button>
            </div>

            {/* RETURN POLICY & SECURE PAYMENTS CARD */}
            <div className="trust-policy-card">
              <div className="policy-item">
                <span>🛡️ 100% Fresh Guarantee</span>
                <small>Full replacement if produce isn't fresh upon delivery.</small>
              </div>
              <div className="policy-item">
                <span>🔒 Secure Payments</span>
                <small>UPI • Visa • Mastercard • NetBanking • COD</small>
              </div>
            </div>

            {/* DELIVERY INFORMATION CARD */}
            <div className="delivery-info-card">
              <div className="delivery-item">
                <span>🚚 Delivery Time:</span>
                <strong>{product.delivery_info.time}</strong>
              </div>
              <div className="delivery-item">
                <span>🎁 Shipping Charge:</span>
                <strong>{product.delivery_info.charge}</strong>
              </div>
              <div className="delivery-item">
                <span>⏱ Estimated Arrival:</span>
                <strong>{product.delivery_info.estimated}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* 4. PRODUCT DESCRIPTION TABS SECTION */}
        <section className="tabs-container-card">
          <div className="tabs-navigation-strip">
            <button
              type="button"
              className={`tab-link ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            <button
              type="button"
              className={`tab-link ${activeTab === "specifications" ? "active" : ""}`}
              onClick={() => setActiveTab("specifications")}
            >
              Specifications
            </button>
            <button
              type="button"
              className={`tab-link ${activeTab === "nutrition" ? "active" : ""}`}
              onClick={() => setActiveTab("nutrition")}
            >
              Nutrition Facts
            </button>
            <button
              type="button"
              className={`tab-link ${activeTab === "storage" ? "active" : ""}`}
              onClick={() => setActiveTab("storage")}
            >
              Storage Tips
            </button>
          </div>

          <div className="tab-pane-content">
            {activeTab === "description" && (
              <div className="pane-description">
                <p>{product.description}</p>
                <div className="highlights-row">
                  <span>✔ Fresh farm-grown</span>
                  <span>✔ No chemicals</span>
                  <span>✔ 100% Organic</span>
                  <span>✔ Rich in vitamins</span>
                </div>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="specs-table-grid">
                <div className="table-row"><span>Category</span><strong>{product.specifications.category}</strong></div>
                <div className="table-row"><span>Weight</span><strong>{selectedUnit}</strong></div>
                <div className="table-row"><span>Organic</span><strong>{product.specifications.organic}</strong></div>
                <div className="table-row"><span>Origin</span><strong>{product.specifications.origin}</strong></div>
                <div className="table-row"><span>Harvest Date</span><strong>{product.specifications.harvest_date}</strong></div>
                <div className="table-row"><span>Shelf Life</span><strong>{product.specifications.shelf_life}</strong></div>
              </div>
            )}

            {activeTab === "nutrition" && (
              <div className="nutrition-cards-grid">
                <div className="nutri-card"><span>Calories</span><strong>{product.nutrition.calories}</strong></div>
                <div className="nutri-card"><span>Protein</span><strong>{product.nutrition.protein}</strong></div>
                <div className="nutri-card"><span>Fiber</span><strong>{product.nutrition.fiber}</strong></div>
                <div className="nutri-card"><span>Vitamin C</span><strong>{product.nutrition.vitamin_c}</strong></div>
                <div className="nutri-card"><span>Vitamin A</span><strong>{product.nutrition.vitamin_a}</strong></div>
                <div className="nutri-card"><span>Iron</span><strong>{product.nutrition.iron}</strong></div>
              </div>
            )}

            {activeTab === "storage" && (
              <div className="pane-storage">
                <p>Store in a cool, ventilated place at room temperature. Avoid sealing in airtight plastic bags before ripening. Refrigerate after full ripeness to extend shelf life up to 7 days.</p>
              </div>
            )}
          </div>
        </section>

        {/* 5. DELIVERY TIMELINE TRACKER */}
        <section className="timeline-tracker-section">
          <h2 className="section-title">Delivery Timeline Tracker</h2>
          <div className="timeline-stepper">
            <div className="step-point completed">
              <div className="point-circle">✓</div>
              <span>Order Placed</span>
            </div>
            <div className="step-line active"></div>
            <div className="step-point active">
              <div className="point-circle">📦</div>
              <span>Packed</span>
            </div>
            <div className="step-line"></div>
            <div className="step-point">
              <div className="point-circle">🚚</div>
              <span>Picked Up</span>
            </div>
            <div className="step-line"></div>
            <div className="step-point">
              <div className="point-circle">📍</div>
              <span>Out For Delivery</span>
            </div>
            <div className="step-line"></div>
            <div className="step-point">
              <div className="point-circle">🏡</div>
              <span>Delivered</span>
            </div>
          </div>
        </section>

        {/* 6. FARM LOCATION & MAP PLACEHOLDER */}
        <section className="farm-location-section">
          <h2 className="section-title">Farm Origin & Location</h2>
          <div className="farm-map-card">
            <div className="map-placeholder-box">
              <span className="map-icon">🗺️</span>
              <p>Google Maps Preview — {product.farmer.store_name}</p>
              <small>{product.farmer.address}</small>
            </div>
            <div className="farm-map-meta">
              <p>📍 Distance: <strong>12.4 km from your address</strong></p>
              <button type="button" className="btn-visit-farm" onClick={() => alert("Farm visit appointment requested!")}>
                Visit Farm
              </button>
            </div>
          </div>
        </section>

        {/* 7. CUSTOMER REVIEWS & 5-STAR PROGRESS BARS */}
        <section className="reviews-full-section">
          <div className="section-header-line">
            <h2>Customer Reviews ({product.reviews_count})</h2>
            <button type="button" className="btn-write-review" onClick={() => alert("Write review modal opened!")}>
              ✍ Write Review
            </button>
          </div>

          {/* 5-STAR PROGRESS BARS */}
          <div className="rating-progress-block">
            <div className="rating-score-large">
              <h2>{product.rating}</h2>
              <div className="stars-gold">★★★★★</div>
              <span>Out of 5 Stars</span>
            </div>
            <div className="progress-bars-stack">
              {product.rating_breakdown.map((b) => (
                <div key={b.stars} className="bar-row">
                  <span>{b.stars}★</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${b.pct}%` }}></div>
                  </div>
                  <span>{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reviews-cards-list">
            {product.reviews.map((r) => (
              <div key={r.id} className="review-user-card">
                <img src={r.avatar} alt={r.name} className="rev-user-avatar" />
                <div className="rev-user-body">
                  <div className="rev-user-top">
                    <h4>{r.name}</h4>
                    <span className="stars">★★★★★</span>
                  </div>
                  <span className="rev-date-text">{r.date}</span>
                  <p className="rev-comment">"{r.comment}"</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. AI RECOMMENDED PRODUCTS */}
        <section className="carousel-products-section">
          <h2 className="section-title">🤖 AI Recommended Products for You</h2>
          <div className="carousel-scroll-row">
            {product.ai_recommended.map((item) => (
              <div key={item.id} className="carousel-item-card">
                <img src={item.image} alt={item.name} />
                <div className="card-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price} <small>/{item.unit}</small></p>
                  <button type="button" className="btn-quick-add" onClick={() => handleAddToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. RELATED PRODUCTS CAROUSEL */}
        <section className="carousel-products-section">
          <h2 className="section-title">Related Fresh Products</h2>
          <div className="carousel-scroll-row">
            {product.related_products.map((item) => (
              <div key={item.id} className="carousel-item-card">
                <img src={item.image} alt={item.name} />
                <div className="card-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price} <small>/{item.unit}</small></p>
                  <button type="button" className="btn-quick-add" onClick={() => handleAddToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. SIMILAR PRODUCTS FROM SAME FARMER */}
        <section className="carousel-products-section">
          <h2 className="section-title">More Produce from {product.farmer.name}</h2>
          <div className="carousel-scroll-row">
            {product.same_farmer_products.map((item) => (
              <div key={item.id} className="carousel-item-card">
                <img src={item.image} alt={item.name} />
                <div className="card-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price} <small>/{item.unit}</small></p>
                  <button type="button" className="btn-quick-add" onClick={() => handleAddToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 11. MOBILE BOTTOM STICKY ACTION BAR */}
      <div className="mobile-sticky-action-bar">
        <button type="button" className="icon-sub-btn" onClick={() => setIsWishlisted(!isWishlisted)}>
          {isWishlisted ? "❤️" : "🤍"}
        </button>
        <button type="button" className="icon-sub-btn" onClick={() => alert("Product Shared!")}>
          🔗
        </button>
        <button type="button" className="btn-mobile-add" onClick={() => handleAddToCart()}>
          Add to Cart
        </button>
        <button type="button" className="btn-mobile-buy" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>

      {/* FOOTER */}
      <footer className="product-page-footer">
        <div className="footer-cols-grid">
          <div className="f-col">
            <h3>Farmer Marketplace</h3>
            <p>Direct farm-to-table organic produce marketplace connecting verified local farmers to households.</p>
          </div>
          <div className="f-col">
            <h4>Quick Links</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact Us</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>
          <div className="f-col">
            <h4>Customer Support</h4>
            <p>📞 +91 1800-123-4567</p>
            <p>✉️ support@agriora.com</p>
          </div>
        </div>
        <div className="footer-bottom-copy">
          <p>© 2026 Farmer Marketplace (AgriOra). All rights reserved.</p>
        </div>
      </footer>

      {/* Slide-out Cart Drawer Popup */}
      {showCart && (
        <CartPopup
          cart={cart}
          setShowCart={setShowCart}
          onUpdateQuantity={(prod, newQ) => {
            if (newQ <= 0) setCart((prev) => prev.filter((i) => i.id !== prod.id));
            else setCart((prev) => prev.map((i) => (i.id === prod.id ? { ...i, quantity: newQ } : i)));
          }}
          onRemoveItem={(prod) => setCart((prev) => prev.filter((i) => i.id !== prod.id))}
          onProceedCheckout={() => {
            setShowCart(false);
            setShowCheckout(true);
          }}
        />
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onOrderSuccess={(orderId) => {
            setCart([]);
            setShowCheckout(false);
            alert(`🎉 Order #${orderId} Placed Successfully! Direct farm delivery confirmed.`);
            navigate("/my-orders");
          }}
        />
      )}

      {/* Customer Hub Modal */}
      <CustomerHubModal
        isOpen={showHubModal}
        onClose={() => setShowHubModal(false)}
      />
    </div>
  );
}

export default ProductDetails;

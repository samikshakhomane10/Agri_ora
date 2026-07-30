import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getFarmerProducts, getFarmerOrders } from "../services/api";
import "./FarmerDashboard.css";

function FarmerDashboard() {
  const navigate = useNavigate();

  // Read Logged-in Farmer Profile
  const [farmer, setFarmer] = useState(() => {
    try {
      const stored = localStorage.getItem("farmerData") || localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          id: parsed.id || parsed.farmer_id || 1,
          name: parsed.name || parsed.full_name || "Ramesh Patil",
          avatar: parsed.avatar || "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150",
        };
      }
    } catch (e) {}
    return {
      id: 1,
      name: "Ramesh Patil",
      avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150",
    };
  });

  const [stats, setStats] = useState({
    today_orders: 42,
    total_revenue: 1240.50,
    products_listed: 156,
    pending_deliveries: 8,
  });

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Organic Cherry Tomatoes",
      location: "Greenhouse A",
      price: 490.00,
      sold: "45 Sold",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200",
    },
    {
      id: 2,
      name: "Mountain Crisp Kale",
      location: "Sustainable Field C",
      price: 320.40,
      sold: "189 Sold",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200",
    },
  ]);

  const [activeTab, setActiveTab] = useState("home");
  const [selectedYear, setSelectedYear] = useState("2026");

  // Fetch Live Farmer Data from Backend
  useEffect(() => {
    const farmerId = farmer.id || 1;

    getFarmerProducts(farmerId)
      .then((res) => {
        const productList = res.data?.products || res.data || [];
        if (Array.isArray(productList) && productList.length > 0) {
          setStats((prev) => ({ ...prev, products_listed: productList.length }));
        }
      })
      .catch(() => {});

    getFarmerOrders(farmerId)
      .then((res) => {
        const orderList = res.data?.orders || res.data || [];
        if (Array.isArray(orderList) && orderList.length > 0) {
          const revenue = orderList.reduce((sum, o) => sum + (o.total_price || 0), 1240.50);
          setStats((prev) => ({
            ...prev,
            today_orders: orderList.length,
            total_revenue: revenue,
          }));
        }
      })
      .catch(() => {});
  }, [farmer.id]);

  return (
    <div className="farmer-dash-wrapper">
      {/* 1. HEADER BAR */}
      <header className="farmer-dash-header">
        <button
          type="button"
          className="dash-menu-icon"
          onClick={() => alert("Farmer Menu Drawer")}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <h1 className="header-title">Farmer Dashboard</h1>

        <div className="farmer-avatar-btn" onClick={() => navigate("/profile")}>
          <img src={farmer.avatar} alt={farmer.name} />
        </div>
      </header>

      {/* 2. MAIN CONTENT STACK */}
      <main className="farmer-dash-main">
        {/* STAT CARD 1: TODAY'S ORDERS */}
        <div className="farmer-stat-card" onClick={() => navigate("/farmer-dashboard")}>
          <div className="card-top-row">
            <div className="stat-icon-badge badge-green">🧺</div>
            <span className="badge-pill pill-green">+12%</span>
          </div>
          <span className="stat-label">Today's Orders</span>
          <span className="stat-value">{stats.today_orders}</span>
        </div>

        {/* STAT CARD 2: TOTAL REVENUE */}
        <div className="farmer-stat-card" onClick={() => navigate("/farmer-earnings")}>
          <div className="card-top-row">
            <div className="stat-icon-badge badge-pink">💳</div>
            <span className="badge-pill pill-green">+8%</span>
          </div>
          <span className="stat-label">Total Revenue</span>
          <span className="stat-value">₹{stats.total_revenue.toLocaleString()}</span>
        </div>

        {/* STAT CARD 3: PRODUCTS LISTED */}
        <div className="farmer-stat-card" onClick={() => navigate("/my-products")}>
          <div className="card-top-row">
            <div className="stat-icon-badge badge-mint">🪴</div>
            <span className="badge-pill pill-green">+24%</span>
          </div>
          <span className="stat-label">Products Listed</span>
          <span className="stat-value">{stats.products_listed}</span>
        </div>

        {/* STAT CARD 4: PENDING DELIVERIES */}
        <div className="farmer-stat-card">
          <div className="card-top-row">
            <div className="stat-icon-badge badge-red">🚚</div>
            <span className="badge-pill pill-grey">5 Left</span>
          </div>
          <span className="stat-label">Pending Deliveries</span>
          <span className="stat-value">0{stats.pending_deliveries}</span>
        </div>

        {/* CHART 1: MONTHLY SALES BAR CHART */}
        <div className="farmer-chart-card">
          <div className="chart-header">
            <h3>Monthly Sales</h3>
            <select
              className="year-dropdown"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="2026">Year 2026</option>
              <option value="2025">Year 2025</option>
            </select>
          </div>

          <div className="bar-chart-visual">
            <div className="bar-column"><div className="bar-fill" style={{ height: "45%" }}></div><span>Jan</span></div>
            <div className="bar-column"><div className="bar-fill" style={{ height: "58%" }}></div><span>Feb</span></div>
            <div className="bar-column"><div className="bar-fill" style={{ height: "72%" }}></div><span>Mar</span></div>
            <div className="bar-column"><div className="bar-fill" style={{ height: "64%" }}></div><span>Apr</span></div>
            <div className="bar-column"><div className="bar-fill" style={{ height: "92%" }}></div><span>May</span></div>
            <div className="bar-column"><div className="bar-fill active-bar" style={{ height: "84%" }}></div><span>Jun</span></div>
          </div>
        </div>

        {/* CHART 2: WEEKLY TRENDS LINE CHART */}
        <div className="farmer-chart-card">
          <div className="chart-header">
            <h3>Weekly Trends</h3>
            <div className="chart-legend">
              <span className="legend-dot dot-green"></span> Orders
              <span className="legend-dot dot-dark"></span> Visits
            </div>
          </div>

          <div className="line-chart-visual">
            <svg viewBox="0 0 300 100" className="trend-svg">
              <path
                d="M 10 50 Q 50 65 90 40 T 170 20 T 250 55 T 290 25"
                fill="none"
                stroke="#064e23"
                strokeWidth="3"
              />
              <circle cx="10" cy="50" r="4" fill="#064e23" />
              <circle cx="90" cy="40" r="4" fill="#064e23" />
              <circle cx="170" cy="20" r="4" fill="#064e23" />
              <circle cx="250" cy="55" r="4" fill="#064e23" />
              <circle cx="290" cy="25" r="4" fill="#064e23" />
            </svg>
            <div className="days-row">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS SECTION */}
        <section className="quick-actions-section">
          <span className="section-subheading">QUICK ACTIONS</span>

          <div className="action-cards-stack">
            {/* ACTION 1: ADD PRODUCT */}
            <div className="action-card dark-green-action" onClick={() => navigate("/add-product")}>
              <div className="action-icon-wrapper">⊕</div>
              <div className="action-text">
                <h3>Add Product</h3>
                <p>List new organic harvest</p>
              </div>
            </div>

            {/* ACTION 2: VIEW ORDERS */}
            <div className="action-card white-action" onClick={() => navigate("/farmer-dashboard")}>
              <div className="action-icon-wrapper">🛍️</div>
              <div className="action-text">
                <h3>View Orders</h3>
                <p>Manage customer requests</p>
              </div>
            </div>

            {/* ACTION 3: WITHDRAW */}
            <div className="action-card peach-action" onClick={() => navigate("/farmer-earnings")}>
              <div className="action-icon-wrapper">👛</div>
              <div className="action-text">
                <h3>Withdraw</h3>
                <p>Transfer funds to bank</p>
              </div>
            </div>
          </div>
        </section>

        {/* TOP PERFORMING PRODUCTS */}
        <section className="top-products-section">
          <div className="section-header">
            <h3>Top Performing Products</h3>
            <button type="button" className="view-analytics-btn" onClick={() => navigate("/my-products")}>
              View Analytics
            </button>
          </div>

          <div className="top-products-list">
            {products.map((item) => (
              <div key={item.id} className="top-product-strip">
                <img src={item.image} alt={item.name} className="product-thumb" />
                <div className="product-meta">
                  <h4>{item.name}</h4>
                  <p>Grown in {item.location}</p>
                </div>
                <div className="product-price-meta">
                  <strong>₹{item.price.toFixed(2)}</strong>
                  <small>{item.sold}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CUSTOMER LOVE CARD */}
        <section className="customer-love-card">
          <div className="love-card-header">
            <h3>Customer Love</h3>
            <span className="star-badge">🌟</span>
          </div>

          <div className="reviews-stack">
            <div className="review-box">
              <div className="stars">★★★★★</div>
              <p>"The tomatoes were so fresh, still tasted like sunshine! Best quality ever."</p>
              <small>— Sarah A.</small>
            </div>

            <div className="review-box">
              <p>"Incredible speed of delivery. Products arrived perfectly chilled."</p>
              <small>— Mark P.</small>
            </div>
          </div>
        </section>
      </main>

      {/* 3. FIXED BOTTOM NAVIGATION BAR */}
      <nav className="fixed-bottom-navbar">
        <button
          type="button"
          className={`nav-tab-item ${activeTab === "home" ? "active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          <div className="tab-pill-active">
            <span className="tab-icon">🏡</span>
            <span className="tab-label">Home</span>
          </div>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "products" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("products");
            navigate("/my-products");
          }}
        >
          <span className="tab-icon">🪴</span>
          <span className="tab-label">Products</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "add" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("add");
            navigate("/add-product");
          }}
        >
          <span className="tab-icon">➕</span>
          <span className="tab-label">Add</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("orders");
          }}
        >
          <span className="tab-icon">🛍️</span>
          <span className="tab-label">Orders</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("profile");
            navigate("/profile");
          }}
        >
          <span className="tab-icon">👤</span>
          <span className="tab-label">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default FarmerDashboard;
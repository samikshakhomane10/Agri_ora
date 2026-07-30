import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

const API_BASE = "http://127.0.0.1:8000";

function AdminDashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(() => {
    try {
      const stored = localStorage.getItem("adminData") || localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          name: parsed.name || parsed.full_name || "System Admin",
          initials: "AD",
        };
      }
    } catch (e) {}
    return { name: "System Admin", initials: "AD" };
  });

  const [stats, setStats] = useState({
    total_revenue: 124592.00,
    active_farmers: 1402,
    total_customers: 42850,
    pending_approvals: 24,
  });

  const [recentUsers, setRecentUsers] = useState([
    {
      id: 1,
      name: "Martha Jenkins",
      role: "Farmer",
      time: "2h ago",
      badge: "New",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    },
    {
      id: 2,
      name: "David Chen",
      role: "Customer",
      time: "5h ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
    {
      id: 3,
      name: "Samuel Oak",
      role: "Farmer",
      time: "Yesterday",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    },
  ]);

  const [recentPayments, setRecentPayments] = useState([
    { id: 1, amount: 428.50, date: "Jun 18, 2026", status: "Completed" },
    { id: 2, amount: 1250.00, date: "Jun 18, 2026", status: "Pending" },
    { id: 3, amount: 89.20, date: "Jun 16, 2026", status: "Completed" },
  ]);

  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 101,
      name: "Green Valley Organics",
      desc: "Specializes in hydroponic berries",
      submitted: "Submitted 2h ago",
      thumb: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200",
    },
    {
      id: 102,
      name: "Hillside Vineyards",
      desc: "Artisan grape and wine producer",
      submitted: "Submitted 6h ago",
      thumb: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200",
    },
  ]);

  const [activeTab, setActiveTab] = useState("home");
  const [timeframe, setTimeframe] = useState("6m");

  // Fetch Real Admin Stats from FastAPI Backend
  useEffect(() => {
    axios
      .get(`${API_BASE}/api/dashboard/home`)
      .then((res) => {
        if (res.data?.marketplace_stats) {
          const s = res.data.marketplace_stats;
          setStats((prev) => ({
            ...prev,
            active_farmers: s.total_farmers || prev.active_farmers,
            total_customers: s.total_customers || prev.total_customers,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleApprove = (id) => {
    setPendingApprovals((prev) => prev.filter((item) => item.id !== id));
    setStats((prev) => ({ ...prev, pending_approvals: Math.max(0, prev.pending_approvals - 1) }));
    alert("Approval confirmed for farm store!");
  };

  return (
    <div className="admin-dash-wrapper">
      {/* 1. HEADER BAR */}
      <header className="admin-dash-header">
        <button
          type="button"
          className="dash-menu-icon"
          onClick={() => alert("Admin System Menu")}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <h1 className="header-title">Dashboard</h1>

        <div className="admin-header-right">
          <div className="notification-bell-btn" onClick={() => alert("24 pending approvals requiring urgent review!")}>
            🔔 <span className="notification-dot"></span>
          </div>
          <div className="admin-avatar-badge">
            AD
          </div>
        </div>
      </header>

      {/* 2. MAIN DASHBOARD STACK */}
      <main className="admin-dash-main">
        {/* STAT CARD 1: TOTAL REVENUE */}
        <div className="admin-stat-card">
          <div className="card-top-row">
            <div className="stat-icon-badge badge-green">💵</div>
            <span className="badge-pill pill-green">+12.4%</span>
          </div>
          <span className="stat-label">Total Revenue</span>
          <span className="stat-value">₹{stats.total_revenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
          <div className="segmented-blocks-row">
            <span className="block-segment opacity-4"></span>
            <span className="block-segment opacity-6"></span>
            <span className="block-segment opacity-5"></span>
            <span className="block-segment opacity-7"></span>
            <span className="block-segment opacity-8"></span>
            <span className="block-segment opacity-10"></span>
          </div>
        </div>

        {/* STAT CARD 2: ACTIVE FARMERS */}
        <div className="admin-stat-card">
          <div className="card-top-row">
            <div className="stat-icon-badge badge-green">🚜</div>
          </div>
          <span className="stat-label">Active Farmers</span>
          <span className="stat-value">{stats.active_farmers.toLocaleString()}</span>
          <div className="stacked-user-avatars">
            <span className="mini-avatar av1">👨‍🌾</span>
            <span className="mini-avatar av2">👩‍🌾</span>
            <span className="mini-avatar av3">🧑‍🌾</span>
          </div>
        </div>

        {/* STAT CARD 3: TOTAL CUSTOMERS */}
        <div className="admin-stat-card">
          <div className="card-top-row">
            <div className="stat-icon-badge badge-beige">👥</div>
            <span className="badge-pill pill-green">+5.1%</span>
          </div>
          <span className="stat-label">Total Customers</span>
          <span className="stat-value">{stats.total_customers.toLocaleString()}</span>
        </div>

        {/* STAT CARD 4: PENDING APPROVALS */}
        <div className="admin-stat-card alert-border">
          <div className="card-top-row">
            <div className="stat-icon-badge badge-red">📝</div>
          </div>
          <span className="stat-label">Pending Approvals</span>
          <span className="stat-value text-red">{stats.pending_approvals}</span>
          <span className="stat-subtext-red">Requires urgent review</span>
        </div>

        {/* CHART 1: REVENUE OVERVIEW */}
        <div className="admin-chart-card">
          <div className="chart-header">
            <h3>Revenue Overview</h3>
            <span className="timeframe-pill">Last 6 Months</span>
          </div>
          <div className="bar-chart-visual">
            <div className="bar-col"><div className="bar-item" style={{ height: "40%" }}></div><span>Jan</span></div>
            <div className="bar-col"><div className="bar-item" style={{ height: "55%" }}></div><span>Feb</span></div>
            <div className="bar-col"><div className="bar-item" style={{ height: "48%" }}></div><span>Mar</span></div>
            <div className="bar-col"><div className="bar-item" style={{ height: "65%" }}></div><span>Apr</span></div>
            <div className="bar-col"><div className="bar-item" style={{ height: "60%" }}></div><span>May</span></div>
            <div className="bar-col"><div className="bar-item active-bar" style={{ height: "82%" }}></div><span>Jun</span></div>
          </div>
        </div>

        {/* CHART 2: ORDERS ANALYTICS */}
        <div className="admin-chart-card">
          <div className="chart-header">
            <h3>Orders Analytics</h3>
            <div className="chart-legend">
              <span className="legend-dot dot-dark"></span> Direct
              <span className="legend-dot dot-light"></span> Marketplace
            </div>
          </div>
          <div className="line-chart-visual">
            <svg viewBox="0 0 300 100" className="trend-svg">
              <path
                d="M 10 75 Q 70 60 120 40 T 200 25 T 290 35"
                fill="none"
                stroke="#064e23"
                strokeWidth="3"
              />
            </svg>
            <div className="days-row">
              <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
            </div>
          </div>
        </div>

        {/* SECTION: RECENT USERS */}
        <section className="admin-section-card">
          <div className="section-header">
            <h3>Recent Users</h3>
            <button type="button" className="see-all-btn" onClick={() => navigate("/admin-dashboard")}>
              See all
            </button>
          </div>

          <div className="users-list">
            {recentUsers.map((user) => (
              <div key={user.id} className="user-strip">
                <img src={user.avatar} alt={user.name} className="user-thumb" />
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p>{user.role} • {user.time}</p>
                </div>
                {user.badge && <span className="tag-badge-green">{user.badge}</span>}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: RECENT PAYMENTS */}
        <section className="admin-section-card">
          <div className="section-header">
            <h3>Recent Payments</h3>
            <button type="button" className="filter-icon-btn" aria-label="Filter">⚙</button>
          </div>

          <div className="payments-list">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="payment-strip">
                <div className="payment-icon">💰</div>
                <div className="payment-info">
                  <h4>₹{payment.amount.toFixed(2)}</h4>
                  <p>{payment.date}</p>
                </div>
                <span className={`status-badge ${payment.status.toLowerCase()}`}>
                  {payment.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: APPROVALS */}
        <section className="admin-approvals-container">
          <div className="approvals-header">
            <span>🛡️</span>
            <h3>Approvals</h3>
          </div>

          <div className="approvals-stack">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="approval-card">
                <div className="approval-top">
                  <img src={item.thumb} alt={item.name} className="approval-thumb" />
                  <div className="approval-info">
                    <h4>{item.name}</h4>
                    <p>{item.desc}</p>
                    <small>{item.submitted}</small>
                  </div>
                </div>

                <div className="approval-actions">
                  <button
                    type="button"
                    className="btn-approve"
                    onClick={() => handleApprove(item.id)}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="btn-details"
                    onClick={() => alert(`Details for ${item.name}`)}
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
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
            <span className="tab-icon">🎛️</span>
            <span className="tab-label">Home</span>
          </div>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("orders");
            navigate("/orders");
          }}
        >
          <span className="tab-icon">🛍️</span>
          <span className="tab-label">Orders</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "products" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("products");
            navigate("/products");
          }}
        >
          <span className="tab-icon">📦</span>
          <span className="tab-label">Products</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("reports");
          }}
        >
          <span className="tab-icon">📊</span>
          <span className="tab-label">Reports</span>
        </button>

        <button
          type="button"
          className={`nav-tab-item ${activeTab === "admin" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("admin");
          }}
        >
          <span className="tab-icon">🛡️</span>
          <span className="tab-label">Admin</span>
        </button>
      </nav>
    </div>
  );
}

export default AdminDashboard;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./FarmerDashboard.css";
import "./MyFarmerProducts.css";

function MyFarmerProducts() {
  const navigate = useNavigate();
  const storedFarmer = JSON.parse(localStorage.getItem("farmerData") || localStorage.getItem("user") || "{}") || {};
  const farmerId = storedFarmer?.farmer_id || storedFarmer?.user_id || storedFarmer?.id || 1;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = () => {
    setLoading(true);
    setError("");
    axios
      .get(`http://127.0.0.1:8000/products/farmer/${farmerId}`)
      .then((res) => {
        setProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch farmer products:", err);
        setError("Unable to load inventory. Please check server.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, [farmerId]);

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this produce listing?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/products/${productId}`);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (err) {
      alert("Failed to delete product.");
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <h2 className="logo">🌱 AgriOra Store</h2>
          <ul className="sidebar-menu">
            <li onClick={() => navigate("/farmer-dashboard")}>
              📊 <span>Dashboard</span>
            </li>
            <li onClick={() => navigate("/add-product")}>
              ➕ <span>Add Produce</span>
            </li>
            <li className="active" onClick={() => navigate("/my-products")}>
              📦 <span>My Inventory</span>
            </li>
            <li onClick={() => navigate("/farmer-earnings")}>
              💰 <span>Earnings</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h3>📦 My Listed Produce Inventory</h3>
          </div>
          <div className="topbar-user">
            <strong>{storedFarmer?.name || storedFarmer?.full_name || "Verified Farmer"}</strong>
          </div>
        </header>

        <div className="content" style={{ display: "block", padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
          {/* HEADER TOOLBAR */}
          <div className="inventory-header-card">
            <div>
              <h2 style={{ margin: 0, color: "#239447" }}>My Products Inventory</h2>
              <p style={{ margin: "4px 0 0", color: "#68756d", fontSize: "14px" }}>
                Manage live stock, prices, and crop listings in your direct farm store.
              </p>
            </div>
            <button className="add-produce-btn" onClick={() => navigate("/add-product")}>
              ➕ Add New Produce
            </button>
          </div>

          {/* SEARCH FILTER */}
          <div className="search-filter-box">
            <span className="icon">🔍</span>
            <input
              type="text"
              placeholder="Search your listed produce by title or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* TABLE SECTION */}
          <div className="inventory-table-container">
            {loading ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
                <p>Loading your inventory listings...</p>
              </div>
            ) : error ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#c62828" }}>
                <p>{error}</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="empty-inventory-box">
                <span>📦</span>
                <h3>No Produce Listings Found</h3>
                <p>Click "Add New Produce" to list fresh crops on the customer marketplace.</p>
              </div>
            ) : (
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price / Unit</th>
                    <th>Stock</th>
                    <th>Badges</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="product-title-cell">
                          <img
                            src={p.image || "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=120"}
                            alt={p.name}
                            className="product-thumb"
                          />
                          <div>
                            <strong className="p-name">{p.name}</strong>
                            <small className="p-variants">{p.variants || "500g, 1kg"}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="category-pill">{p.category}</span>
                      </td>
                      <td>
                        <strong className="price-tag">₹{p.price}</strong> / {p.unit || "kg"}
                      </td>
                      <td>
                        <span className={`stock-qty ${p.quantity > 0 ? "positive" : "zero"}`}>
                          {p.quantity} {p.unit || "kg"}
                        </span>
                      </td>
                      <td>
                        <div className="badges-cell">
                          {p.is_organic && <span className="badge-tag organic">🌿 Organic</span>}
                          {p.is_seasonal && <span className="badge-tag seasonal">☀️ Seasonal</span>}
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${p.quantity > 0 ? "in-stock" : "out-stock"}`}>
                          {p.quantity > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="del-btn" onClick={() => handleDelete(p.id)}>
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyFarmerProducts;

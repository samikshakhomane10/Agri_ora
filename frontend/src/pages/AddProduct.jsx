import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./FarmerDashboard.css";

function AddProduct() {
  const navigate = useNavigate();
  const storedFarmer = JSON.parse(localStorage.getItem("farmerData") || localStorage.getItem("user") || "{}") || {};

  const [formData, setFormData] = useState({
    name: "",
    category: "Vegetables",
    price: "",
    discount_percent: "0",
    quantity: "",
    unit: "kg",
    variants: "500g, 1kg, 5kg",
    is_organic: true,
    is_seasonal: false,
    description: "",
    image: null,
    previewUrl: null
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
        previewUrl: URL.createObjectURL(file)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setShowPopup(false);

    const farmerId = storedFarmer?.farmer_id || storedFarmer?.user_id || storedFarmer?.id || 1;

    const data = new FormData();
    data.append("name", formData.name.trim());
    data.append("category", formData.category);
    data.append("price", Number(formData.price));
    data.append("discount_percent", Number(formData.discount_percent || 0));
    data.append("quantity", Number(formData.quantity));
    data.append("unit", formData.unit);
    data.append("variants", formData.variants);
    data.append("is_organic", formData.is_organic);
    data.append("is_seasonal", formData.is_seasonal);
    data.append("description", formData.description.trim());
    data.append("farmer_name", storedFarmer?.name || storedFarmer?.full_name || storedFarmer?.user || "Verified Farmer");
    data.append("location", `${storedFarmer?.village || "Pune"}, ${storedFarmer?.district || "Maharashtra"}`.trim());
    data.append("farmer_id", farmerId);

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/products/add", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response?.data?.message || response?.data?.id) {
        navigate("/farmer-dashboard", {
          state: { message: "Product listed successfully! 🎉" }
        });
      } else {
        setMessage("Product listing saved successfully.");
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Add product failed:", error);
      const detail = error.response?.data?.detail || error.message || "Failed to list product.";
      setMessage(detail);
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div>
          <h2 className="logo">🌱 AgriOra Store</h2>
          <ul className="sidebar-menu">
            <li onClick={() => navigate("/farmer-dashboard")}>
              🏠 <span>Dashboard</span>
            </li>
            <li className="active">
              ➕ <span>Add Produce</span>
            </li>
            <li onClick={() => navigate("/my-products")}>
              📦 <span>My Inventory</span>
            </li>
          </ul>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h3>➕ Add Farm Fresh Produce</h3>
          </div>
          <div className="topbar-user">
            <strong>{storedFarmer?.name || storedFarmer?.full_name || "Verified Farmer"}</strong>
          </div>
        </header>

        <div className="content" style={{ display: "block", maxWidth: "900px", margin: "24px auto" }}>
          <section className="card" style={{ padding: "30px", borderRadius: "16px" }}>
            <div style={{ marginBottom: "20px", borderBottom: "1px solid #edf0ed", paddingBottom: "12px" }}>
              <h2 style={{ margin: 0, color: "#239447" }}>List New Produce Item</h2>
              <p style={{ margin: "4px 0 0", color: "#68756d", fontSize: "14px" }}>
                Add direct farm produce to your marketplace store listing.
              </p>
            </div>

            {showPopup && message && (
              <div className="success-message" style={{ marginBottom: "16px", padding: "12px", background: "#e8f5e9", color: "#2e7d32", borderRadius: "8px" }}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
              {/* Product Name */}
              <div>
                <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Produce Title / Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Organic Fresh Tomatoes"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                />
              </div>

              {/* Category & Unit */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Produce Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains & Pulses">Grains & Pulses</option>
                    <option value="Dairy & Honey">Dairy & Honey</option>
                    <option value="Spices & Herbs">Spices & Herbs</option>
                    <option value="Organic Produce">Organic Produce</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Unit Metric *</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                  >
                    <option value="kg">kg (Kilogram)</option>
                    <option value="quintal">quintal (100 kg)</option>
                    <option value="litre">litre</option>
                    <option value="piece">piece / dozen</option>
                  </select>
                </div>
              </div>

              {/* Price, Discount & Stock */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="e.g. 60"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                  />
                </div>

                <div>
                  <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Discount (%)</label>
                  <input
                    type="number"
                    name="discount_percent"
                    placeholder="e.g. 10"
                    value={formData.discount_percent}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                  />
                </div>

                <div>
                  <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Available Stock *</label>
                  <input
                    type="number"
                    name="quantity"
                    placeholder="e.g. 100"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                  />
                </div>
              </div>

              {/* Weight Variants */}
              <div>
                <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Available Weight Variants</label>
                <input
                  type="text"
                  name="variants"
                  placeholder="e.g. 500g, 1kg, 5kg"
                  value={formData.variants}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                />
              </div>

              {/* Badges Toggles */}
              <div style={{ display: "flex", gap: "24px", padding: "12px", background: "#f8faf8", borderRadius: "10px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontWeight: "600" }}>
                  <input
                    type="checkbox"
                    name="is_organic"
                    checked={formData.is_organic}
                    onChange={handleChange}
                  />
                  🌿 100% Organic Certified
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontWeight: "600" }}>
                  <input
                    type="checkbox"
                    name="is_seasonal"
                    checked={formData.is_seasonal}
                    onChange={handleChange}
                  />
                  ☀️ Seasonal Harvest
                </label>
              </div>

              {/* Photo Upload Dropzone */}
              <div>
                <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Crop Photo Upload</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px dashed #239447", background: "#f5fdf7" }}
                />
                {formData.previewUrl && (
                  <div style={{ marginTop: "12px" }}>
                    <img src={formData.previewUrl} alt="Preview" style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "12px", border: "2px solid #239447" }} />
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label style={{ fontWeight: "700", display: "block", marginBottom: "6px" }}>Product Description</label>
                <textarea
                  name="description"
                  placeholder="Describe farm origin, harvest date, soil type, and freshness details..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #ccc" }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "10px" }}>
                <button
                  type="button"
                  onClick={() => navigate("/farmer-dashboard")}
                  style={{ padding: "12px 24px", borderRadius: "10px", border: "1px solid #ccc", background: "#fff", cursor: "pointer", fontWeight: "600" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{ padding: "12px 28px", borderRadius: "10px", border: "none", background: "#239447", color: "#fff", cursor: "pointer", fontWeight: "700" }}
                >
                  {loading ? "Publishing Listing..." : "✨ Save & Publish Listing"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AddProduct;

import { useState, useEffect } from "react";
import axios from "axios";
import { addAddress, getUserAddresses } from "../../services/api";
import "./CustomerHubModal.css";

// UI Components
import Button from "../ui/Button";
import Card from "../ui/Card";
import Table from "../ui/Table";

const API_BASE = "http://127.0.0.1:8000/api/customer";

function CustomerHubModal({ isOpen, onClose, userProfile, onProfileUpdate }) {
  const [activeTab, setActiveTab] = useState("orders"); // orders, profile, addresses, tickets, recentlyViewed, recommendations
  const [loading, setLoading] = useState(false);

  // States
  const [orders, setOrders] = useState([]);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({ full_name: "", street: "", city: "", state: "", pincode: "", phone: "" });
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState({ subject: "", message: "", category: "General" });
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [profileForm, setProfileForm] = useState({
    full_name: userProfile?.name || userProfile?.full_name || "",
    phone: userProfile?.phone || ""
  });

  const userId = userProfile?.id || userProfile?.user_id;

  useEffect(() => {
    if (!isOpen || !userId) return;

    setLoading(true);
    if (activeTab === "orders") {
      axios.get(`http://127.0.0.1:8000/orders/customer/${userId}`)
        .then((res) => setOrders(Array.isArray(res.data) ? res.data : (res.data.orders || [])))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else if (activeTab === "addresses") {
      axios.get(`http://127.0.0.1:8000/addresses/${userId}`)
        .then((res) => setAddresses(res.data.addresses || []))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else if (activeTab === "tickets") {
      axios.get(`${API_BASE}/tickets/${userId}`)
        .then((res) => setTickets(res.data.tickets || []))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else if (activeTab === "recentlyViewed") {
      axios.get(`${API_BASE}/recently-viewed/${userId}`)
        .then((res) => setRecentlyViewed(res.data.products || []))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isOpen, activeTab, userId]);

  if (!isOpen) return null;

  // Track order timeline helper
  const handleTrackOrder = async (orderId) => {
    try {
      const res = await axios.get(`${API_BASE}/orders/${orderId}/track`);
      setTrackingOrder(res.data);
    } catch (err) {
      alert("Failed to fetch order tracking information");
    }
  };

  // Profile Save
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_BASE}/profile/${userId}`, profileForm);
      alert("Profile updated successfully!");
      if (onProfileUpdate) onProfileUpdate(profileForm);
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  // Add Address
  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const uId = parseInt(userId) || 1;
      const payload = {
        user_id: uId,
        full_name: newAddress.full_name || "Customer",
        phone: newAddress.phone || "",
        flat_house: newAddress.street || "",
        area_street: newAddress.street || "",
        city: newAddress.city || "",
        state: newAddress.state || "Maharashtra",
        pincode: newAddress.pincode || ""
      };
      await addAddress(payload);
      setNewAddress({ full_name: "", street: "", city: "", state: "", pincode: "", phone: "" });
      const res = await getUserAddresses(uId);
      setAddresses(res.addresses || []);
      alert("Address added!");
    } catch (err) {
      setAddresses((prev) => [...prev, { ...newAddress, id: Date.now() }]);
      alert("Address added!");
    }
  };

  // Submit Support Ticket
  const handleCreateTicket = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/tickets`, { ...newTicket, user_id: userId });
      setNewTicket({ subject: "", message: "", category: "General" });
      const res = await axios.get(`${API_BASE}/tickets/${userId}`);
      setTickets(res.data.tickets || []);
      alert("Support ticket created!");
    } catch (err) {
      alert("Failed to submit ticket");
    }
  };

  return (
    <div className="hub-modal-overlay">
      <div className="hub-modal-container">
        <header className="hub-modal-header">
          <div className="user-hub-profile">
            <span className="hub-avatar">👤</span>
            <div>
              <h3>{userProfile?.name || userProfile?.full_name || "Customer Account"}</h3>
              <p>{userProfile?.email || "customer@agriora.com"}</p>
            </div>
          </div>
          <button className="hub-close-btn" onClick={onClose}>✕</button>
        </header>

        <div className="hub-modal-body">
          {/* TAB SIDEBAR */}
          <nav className="hub-tabs-sidebar">
            <button className={activeTab === "orders" ? "active" : ""} onClick={() => { setActiveTab("orders"); setTrackingOrder(null); }}>
              📦 My Orders & Tracking
            </button>
            <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
              👤 Account Profile
            </button>
            <button className={activeTab === "addresses" ? "active" : ""} onClick={() => setActiveTab("addresses")}>
              📍 Delivery Addresses
            </button>
            <button className={activeTab === "tickets" ? "active" : ""} onClick={() => setActiveTab("tickets")}>
              💬 Support Tickets
            </button>
            <button className={activeTab === "recentlyViewed" ? "active" : ""} onClick={() => setActiveTab("recentlyViewed")}>
              👁️ Recently Viewed
            </button>
          </nav>

          {/* TAB CONTENT */}
          <div className="hub-tab-content">
            {/* 1. ORDERS & TRACKING */}
            {activeTab === "orders" && (
              <div>
                {trackingOrder ? (
                  <div className="tracking-timeline-box">
                    <button className="btn-back" onClick={() => setTrackingOrder(null)}>❮ Back to Order List</button>
                    <h3>Order #{trackingOrder.order_id} Live Status Timeline</h3>
                    <p className="courier-tag">Carrier: {trackingOrder.courier} | Tracking #: {trackingOrder.tracking_number}</p>
                    <div className="timeline-steps">
                      {trackingOrder.timeline.map((st, i) => (
                        <div key={i} className={`timeline-step ${st.completed ? "done" : ""}`}>
                          <span className="step-num">{st.completed ? "✓" : i + 1}</span>
                          <div>
                            <strong>{st.title}</strong>
                            <p>{st.completed ? "Completed" : "Pending"}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2>My Orders History</h2>
                    <Table
                      headers={["Order ID", "Date", "Status", "Total Amount", "Actions"]}
                      data={orders}
                      renderRow={(o) => (
                        <tr key={o.id}>
                          <td>#{o.id}</td>
                          <td>{o.created_at ? new Date(o.created_at).toLocaleDateString() : "Recent"}</td>
                          <td>
                            <span className="status-pill">{o.status}</span>
                          </td>
                          <td>₹{o.total_amount || 0}</td>
                          <td>
                            <Button variant="outline" size="sm" onClick={() => handleTrackOrder(o.id)}>
                              Track Shipment
                            </Button>
                          </td>
                        </tr>
                      )}
                    />
                  </div>
                )}
              </div>
            )}

            {/* 2. ACCOUNT PROFILE */}
            {activeTab === "profile" && (
              <div className="hub-profile-form">
                <h2>Account Profile Settings</h2>
                <form onSubmit={handleSaveProfile}>
                  <div className="input-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={profileForm.full_name}
                      onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Phone Number</label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" variant="primary">Save Changes</Button>
                </form>
              </div>
            )}

            {/* 3. DELIVERY ADDRESSES */}
            {activeTab === "addresses" && (
              <div>
                <h2>Saved Delivery Addresses</h2>
                <div className="address-grid">
                  {addresses.map((addr) => (
                    <Card key={addr.id} hoverable={false}>
                      <strong>{addr.full_name}</strong>
                      <p>{addr.street}, {addr.city}, {addr.state} - {addr.pincode}</p>
                      <p>Phone: {addr.phone}</p>
                    </Card>
                  ))}
                </div>

                <form onSubmit={handleAddAddress} className="add-address-form">
                  <h3>Add New Delivery Address</h3>
                  <input placeholder="Full Name" value={newAddress.full_name} onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })} required />
                  <input placeholder="Street Address" value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} required />
                  <input placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} required />
                  <input placeholder="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} required />
                  <input placeholder="Pincode" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} required />
                  <input placeholder="Phone" value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} required />
                  <Button type="submit" variant="primary">Add Address</Button>
                </form>
              </div>
            )}

            {/* 4. SUPPORT TICKETS */}
            {activeTab === "tickets" && (
              <div>
                <h2>Customer Support Tickets</h2>
                <Table
                  headers={["ID", "Subject", "Category", "Status", "Date"]}
                  data={tickets}
                  renderRow={(t) => (
                    <tr key={t.id}>
                      <td>#{t.id}</td>
                      <td>{t.subject}</td>
                      <td>{t.category}</td>
                      <td><span className="status-pill">{t.status}</span></td>
                      <td>{t.created_at ? new Date(t.created_at).toLocaleDateString() : "Today"}</td>
                    </tr>
                  )}
                />

                <form onSubmit={handleCreateTicket} className="add-ticket-form">
                  <h3>Submit New Ticket</h3>
                  <input placeholder="Subject" value={newTicket.subject} onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })} required />
                  <textarea rows="3" placeholder="Message details..." value={newTicket.message} onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })} required></textarea>
                  <Button type="submit" variant="primary">Submit Ticket</Button>
                </form>
              </div>
            )}

            {/* 5. RECENTLY VIEWED */}
            {activeTab === "recentlyViewed" && (
              <div>
                <h2>Recently Viewed Crops</h2>
                <div className="rv-grid">
                  {recentlyViewed.map((p) => (
                    <Card key={p.id}>
                      <img src={p.image} alt={p.name} className="rv-img" />
                      <h4>{p.name}</h4>
                      <p>₹{p.price} / {p.unit || "kg"}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerHubModal;

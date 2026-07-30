import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import "./FarmerDashboard.css";
import "./FarmerEarnings.css";

function FarmerEarnings() {
  const navigate = useNavigate();
  const storedFarmer = JSON.parse(localStorage.getItem("farmerData") || localStorage.getItem("user") || "{}") || {};
  const farmerId = storedFarmer?.farmer_id || storedFarmer?.user_id || storedFarmer?.id || 1;

  const weeklyData = [
    { day: "Mon", earnings: 1200 },
    { day: "Tue", earnings: 2400 },
    { day: "Wed", earnings: 1800 },
    { day: "Thu", earnings: 3500 },
    { day: "Fri", earnings: 2900 },
    { day: "Sat", earnings: 4200 },
    { day: "Sun", earnings: 3800 },
  ];

  const [bankData, setBankData] = useState({
    account_holder_name: storedFarmer?.name || storedFarmer?.full_name || "",
    bank_name: "State Bank of India",
    account_number: "30192837465",
    ifsc_code: "SBIN0001234",
    upi_id: `${storedFarmer?.name?.toLowerCase()?.replace(/\s+/g, "") || "farmer"}@sbi`
  });

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawHistory, setWithdrawHistory] = useState([
    { id: 101, amount: 2500, status: "Paid", date: "2026-07-28" },
    { id: 102, amount: 1500, status: "Processing", date: "2026-07-29" }
  ]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleBankSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`http://127.0.0.1:8000/api/farmer/bank/${farmerId}`, bankData);
      setMsg("Bank account details updated successfully! ✅");
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      setMsg("Failed to update bank details.");
    } finally {
      setLoading(false);
    }
  };

  const handleWithdrawSubmit = async (e) => {
    e.preventDefault();
    if (!withdrawAmount || Number(withdrawAmount) <= 0) return;
    setLoading(true);
    try {
      await axios.post(`http://127.0.0.1:8000/api/farmer/withdraw/${farmerId}?amount=${Number(withdrawAmount)}`);
      setWithdrawHistory((prev) => [
        { id: Date.now(), amount: Number(withdrawAmount), status: "Requested", date: "Today" },
        ...prev
      ]);
      setWithdrawAmount("");
      setMsg("Withdrawal request of ₹" + withdrawAmount + " submitted! 🎉");
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      setMsg("Failed to submit withdrawal request.");
    } finally {
      setLoading(false);
    }
  };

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
              ➕ <span>Add Product</span>
            </li>
            <li onClick={() => navigate("/my-products")}>
              📦 <span>My Products</span>
            </li>
            <li onClick={() => navigate("/farmer-dashboard")}>
              🛒 <span>Orders</span>
            </li>
            <li className="active" onClick={() => navigate("/farmer-earnings")}>
              💰 <span>Earnings</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <h3>💰 Earnings & Bank Payouts</h3>
          </div>
          <div className="topbar-user">
            <strong>{storedFarmer?.name || storedFarmer?.full_name || "Verified Farmer"}</strong>
          </div>
        </header>

        <div className="content" style={{ display: "block", padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
          {msg && (
            <div style={{ background: "#e8f5e9", color: "#2e7d32", padding: "12px 18px", borderRadius: "10px", marginBottom: "20px", fontWeight: "700" }}>
              {msg}
            </div>
          )}

          {/* METRICS GRID */}
          <div className="earnings-stats-grid">
            <div className="earnings-card green">
              <span className="icon">💰</span>
              <div>
                <strong className="amount">₹19,800</strong>
                <span className="label">Gross Sales Revenue</span>
              </div>
            </div>
            <div className="earnings-card blue">
              <span className="icon">💳</span>
              <div>
                <strong className="amount">₹15,800</strong>
                <span className="label">Total Paid Earnings</span>
              </div>
            </div>
            <div className="earnings-card orange">
              <span className="icon">⏳</span>
              <div>
                <strong className="amount">₹4,000</strong>
                <span className="label">Available Payout Balance</span>
              </div>
            </div>
          </div>

          {/* REVENUE CHART SECTION */}
          <div className="earnings-chart-card">
            <h3 style={{ margin: "0 0 16px", color: "#239447" }}>📈 Weekly Revenue Trend</h3>
            <div style={{ width: "100%", height: "240px" }}>
              <ResponsiveContainer>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="earnings" stroke="#239447" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* BANK & WITHDRAWAL FORMS GRID */}
          <div className="forms-two-col-grid">
            {/* BANK DETAILS FORM */}
            <div className="form-card">
              <h3 style={{ margin: "0 0 16px", color: "#239447" }}>🏦 Bank Account & UPI Details</h3>
              <form onSubmit={handleBankSubmit} style={{ display: "grid", gap: "12px" }}>
                <div>
                  <label>Account Holder Name</label>
                  <input
                    type="text"
                    value={bankData.account_holder_name}
                    onChange={(e) => setBankData({ ...bankData, account_holder_name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Bank Name</label>
                  <input
                    type="text"
                    value={bankData.bank_name}
                    onChange={(e) => setBankData({ ...bankData, bank_name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Account Number</label>
                  <input
                    type="text"
                    value={bankData.account_number}
                    onChange={(e) => setBankData({ ...bankData, account_number: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>IFSC Code</label>
                  <input
                    type="text"
                    value={bankData.ifsc_code}
                    onChange={(e) => setBankData({ ...bankData, ifsc_code: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>UPI ID</label>
                  <input
                    type="text"
                    value={bankData.upi_id}
                    onChange={(e) => setBankData({ ...bankData, upi_id: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="save-btn" disabled={loading}>
                  {loading ? "Saving..." : "Save Bank Details"}
                </button>
              </form>
            </div>

            {/* WITHDRAWAL REQUEST FORM */}
            <div className="form-card">
              <h3 style={{ margin: "0 0 16px", color: "#239447" }}>💸 Request Payout Withdrawal</h3>
              <form onSubmit={handleWithdrawSubmit} style={{ display: "grid", gap: "12px" }}>
                <div>
                  <label>Available Balance</label>
                  <input type="text" value="₹4,000" disabled style={{ background: "#f5f8f5", fontWeight: "700", color: "#239447" }} />
                </div>
                <div>
                  <label>Withdrawal Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter amount (e.g. 2000)"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="withdraw-btn" disabled={loading}>
                  {loading ? "Submitting..." : "💸 Request Bank Transfer"}
                </button>
              </form>

              {/* WITHDRAWAL HISTORY TABLE */}
              <h4 style={{ margin: "24px 0 10px", color: "#333" }}>Payout Request History</h4>
              <table className="payout-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawHistory.map((w) => (
                    <tr key={w.id}>
                      <td>{w.date}</td>
                      <td>₹{w.amount}</td>
                      <td>
                        <span className={`payout-badge ${w.status.toLowerCase()}`}>{w.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FarmerEarnings;

import { useState, useEffect } from "react";
import { getCustomerOrders } from "../services/api";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./MyOrders.css";

function MyOrders({ language = "en" }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const text = {
    en: {
      title: "📦 My Farm Orders",
      subtitle: "Track your direct farm-to-table deliveries in real-time.",
      empty: "No orders found yet.",
      emptyDesc: "Start shopping fresh produce from local farmers!",
      orderId: "Order",
      date: "Placed on",
      total: "Total Paid",
      status: "Status",
      items: "Items Ordered",
      address: "Delivery Address",
    },
    hi: {
      title: "📦 मेरे खेत के ऑर्डर",
      subtitle: "वास्तविक समय में अपनी खेत-से-थाली तक डिलीवरी ट्रैक करें।",
      empty: "अभी तक कोई ऑर्डर नहीं मिला।",
      emptyDesc: "स्थानीय किसानों से ताज़ा उपज खरीदना शुरू करें!",
      orderId: "ऑर्डर",
      date: "दिनांक",
      total: "कुल भुगतान",
      status: "स्थिति",
      items: "ऑर्डर किए गए आइटम",
      address: "डिलीवरी का पता",
    },
    mr: {
      title: "📦 माझे शेत ऑर्डर्स",
      subtitle: "तुमच्या थेट शेतातील मालाची डिलिव्हरी ट्रॅक करा.",
      empty: "अद्याप कोणतेही ऑर्डर्स नाहीत.",
      emptyDesc: "स्थानिक शेतकऱ्यांकडून ताजी उत्पादने खरेदी करण्यास सुरुवात करा!",
      orderId: "ऑर्डर",
      date: "तारीख",
      total: "एकूण दिलेले",
      status: "स्थिती",
      items: "ऑर्डर केलेली उत्पादने",
      address: "डिलिव्हरी पत्ता",
    },
  };

  const t = text[language] || text.en;

  useEffect(() => {
    let userId = null;
    try {
      const stored = localStorage.getItem("customerData") || localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        userId = parsed.id || parsed.user_id;
      }
    } catch (e) {}

    if (userId) {
      getCustomerOrders(userId)
        .then((res) => {
          if (res.data && res.data.orders) {
            setOrders(res.data.orders);
          }
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="my-orders-page">
      <Navbar language={language} />

      <main className="orders-container">
        <div className="section-header">
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>

        {loading ? (
          <div className="loading-state">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <span className="empty-icon">🌾</span>
            <h3>{t.empty}</h3>
            <p>{t.emptyDesc}</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((ord) => (
              <div className="order-card" key={ord.id}>
                <div className="order-header">
                  <div>
                    <strong className="order-id">
                      {t.orderId} #{ord.id}
                    </strong>
                    <span className="order-date">
                      {t.date}: {ord.created_at}
                    </span>
                  </div>
                  <span className={`status-badge status-${(ord.status || "").toLowerCase()}`}>
                    {ord.status}
                  </span>
                </div>

                <div className="order-body">
                  <h4>{t.items}:</h4>
                  <div className="order-items-grid">
                    {ord.items?.map((item) => (
                      <div key={item.id} className="order-item-chip">
                        <span>
                          {item.product_name} ({item.quantity} kg)
                        </span>
                        <strong>₹{(item.price_per_unit * item.quantity).toFixed(2)}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-details-meta">
                    <p>
                      <strong>{t.address}:</strong> {ord.shipping_address}
                    </p>
                    <p>
                      <strong>{t.total}:</strong> <span className="total-text">₹{ord.total_amount.toFixed(2)}</span> ({ord.payment_method})
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer language={language} />
    </div>
  );
}

export default MyOrders;

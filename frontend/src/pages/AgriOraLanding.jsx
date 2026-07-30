import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AgriOraLanding.css";

export default function AgriOraLanding() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="agriora-landing-container">
      {/* HEADER / NAVBAR */}
      <header className="agriora-header">
        <div className="agriora-logo" onClick={() => navigate("/")}>
          <span className="logo-icon">🌱</span>
          <span className="logo-text">AgriOra</span>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {menuOpen && (
          <div className="nav-dropdown-menu">
            <button type="button" onClick={() => navigate("/select-role")}>Login</button>
            <button type="button" onClick={() => navigate("/customer-register")}>Register</button>
            <button type="button" onClick={() => navigate("/farmer-login")}>Farmer Login</button>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="agriora-hero-section">
        {/* Top Hero Banner Illustration Card */}
        <div className="hero-illustration-card">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
            alt="Farm fresh produce marketplace"
            className="hero-banner-img"
          />
        </div>

        <div className="hero-text-content">
          <h1 className="hero-heading">
            Fresh From Farm To Your Home
          </h1>
          <p className="hero-subtext">
            Buy fresh vegetables, fruits, grains, dairy products directly from trusted farmers. Cut out the middleman and support local agriculture with every bite.
          </p>

          <div className="hero-cta-buttons">
            <button
              type="button"
              className="btn-login-now"
              onClick={() => navigate("/select-role")}
            >
              Log In Now
            </button>
            <button
              type="button"
              className="btn-register"
              onClick={() => navigate("/customer-register")}
            >
              Register
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE AGRIORA SECTION */}
      <section className="why-choose-section">
        <div className="section-promise-badge">
          OUR PROMISE
        </div>
        <h2 className="section-title">
          Why Choose AgriOra?
        </h2>

        <div className="features-stack">
          <div className="feature-card">
            <div className="feature-icon-circle">🍏</div>
            <h3>Fresh Products</h3>
            <p>Picked at peak freshness and delivered fast to preserve nutrition and flavor.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-circle">👨‍🌾</div>
            <h3>Direct From Farmers</h3>
            <p>Connecting you to verified farmers directly with 100% transparent pricing.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-circle">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Optimized supply chain logistics for maximum freshness from farm to home.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-circle">🛡️</div>
            <h3>Secure Payment</h3>
            <p>Encrypted transactions, multiple payment options, and buyer protection.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-circle">📈</div>
            <h3>Live Tracking</h3>
            <p>Monitor your order's real-time journey from harvest to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* SIMPLE JOURNEY TO QUALITY SECTION */}
      <section className="journey-section">
        <h2 className="section-title">
          Simple Journey to Quality
        </h2>

        <div className="steps-list">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Register</h3>
              <p>Create your account in seconds and set your location preferences.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Choose Products</h3>
              <p>Browse seasonal harvests from local farms with transparent sourcing.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Make Payment</h3>
              <p>Checkout securely with our flexible payment options and instant confirmation.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>Fast Delivery</h3>
              <p>Relax while our logistics team brings the harvest straight to your door.</p>
            </div>
          </div>
        </div>

        {/* Farm Showcase Banner */}
        <div className="farm-showcase-card">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
            alt="Lush green farm greenhouse"
            className="showcase-img"
          />
          <div className="showcase-badge">
            <span className="badge-tag">QUALITY FIRST</span>
            <p>100% Organic Certified Farmers</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <h2 className="section-title">
          Loved by the Community
        </h2>

        <div className="testimonials-stack">
          <div className="testimonial-card">
            <div className="star-rating">★★★★★</div>
            <p className="testimonial-quote">
              "The quality of tomatoes and greens I get here is unmatched by any supermarket. You can really taste the difference when it's picked the same day."
            </p>
            <div className="testimonial-author">
              <strong>Sarah Jenkins</strong>
              <small>Regular Customer</small>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="star-rating">★★★★★</div>
            <p className="testimonial-quote">
              "As a restaurant owner, consistency and speed are key. AgriOra has become my primary sourcing partner for all seasonal grains and dairy."
            </p>
            <div className="testimonial-author">
              <strong>Marcus Thorne</strong>
              <small>Chef & Owner</small>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="star-rating">★★★★★</div>
            <p className="testimonial-quote">
              "The live tracking feature is a game-changer. I love knowing exactly when my organic honey and eggs are arriving. Extremely convenient and reliable."
            </p>
            <div className="testimonial-author">
              <strong>David Chen</strong>
              <small>Frequent Buyer</small>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="cta-banner-container">
        <div className="cta-banner-card">
          <h2>Ready to Taste the Harvest?</h2>
          <p>
            Join thousands of households who have already switched to farm-fresh produce. Sign up today and get your first delivery free.
          </p>
          <div className="cta-buttons">
            <button
              type="button"
              className="btn-get-started"
              onClick={() => navigate("/customer-register")}
            >
              Get Started Free
            </button>
            <button
              type="button"
              className="btn-learn-more"
              onClick={() => navigate("/select-role")}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="agriora-footer">
        <div className="footer-logo">
          <span>🌱</span>
          <strong>AgriOra</strong>
        </div>

        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#cookies">Cookie Policy</a>
          <a href="#sustainability">Sustainability Commitment</a>
        </div>

        <div className="footer-social-icons">
          <button type="button" aria-label="Share">🔗</button>
          <button type="button" aria-label="Phone">📞</button>
          <button type="button" aria-label="Support">✉️</button>
        </div>

        <div className="footer-copyright">
          <p>© 2026 AgriOra Marketplace. All rights reserved.</p>
          <p>Empowering farmers and consumers since 2026.</p>
        </div>
      </footer>
    </div>
  );
}

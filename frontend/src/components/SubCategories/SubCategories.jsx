import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./SubCategories.css";

// UI Components
import LoadingSkeleton from "../ui/LoadingSkeleton";
import ErrorState from "../ui/ErrorState";

function SubCategories() {
  const navigate = useNavigate();
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("most_products");

  const fetchSubcategories = () => {
    setLoading(true);
    setError(null);
    axios
      .get("http://127.0.0.1:8000/api/subcategories", {
        params: {
          q: searchQuery,
          category: selectedCategory,
          sort_by: sortBy
        }
      })
      .then((res) => {
        setSubcategories(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to load subcategories:", err);
        setError("Unable to load subcategories. Please check your backend server.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSubcategories();
  }, [searchQuery, selectedCategory, sortBy]);

  const handleCardClick = (sc) => {
    navigate(`/products/${encodeURIComponent(sc.category)}?subcategory=${sc.id}&slug=${sc.slug}`);
  };

  return (
    <section className="subcategories-section">
      <div className="subcategories-container">
        {/* HEADER */}
        <div className="subcategories-header">
          <div>
            <h2 className="subcategories-title">Browse by Sub Categories</h2>
            <p className="subcategories-subtitle">Find fresh products from your favorite farming categories.</p>
          </div>
        </div>

        {/* FILTERS TOOLBAR */}
        <div className="subcategories-filters-bar">
          <div className="search-input-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search Subcategories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filters-right-group">
            <div className="filter-select-box">
              <label>Category:</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Fruits">Fruits</option>
                <option value="Grains & Pulses">Grains & Pulses</option>
                <option value="Dairy & Honey">Dairy & Honey</option>
                <option value="Spices & Herbs">Spices & Herbs</option>
              </select>
            </div>

            <div className="filter-select-box">
              <label>Sort By:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="most_products">Most Products</option>
                <option value="a-z">A-Z Name</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* CONTENT STATES */}
        {error ? (
          <ErrorState message={error} onRetry={fetchSubcategories} />
        ) : loading ? (
          <div className="subcategories-grid">
            <LoadingSkeleton type="card" count={6} />
          </div>
        ) : subcategories.length === 0 ? (
          <div className="empty-subcategories-box">
            <span>🌿</span>
            <h3>No Sub Categories Found</h3>
            <p>Try adjusting your search query or category filter.</p>
          </div>
        ) : (
          /* RESPONSIVE GRID */
          <div className="subcategories-grid">
            {subcategories.map((sc) => (
              <div key={sc.id} className="subcategory-card" onClick={() => handleCardClick(sc)}>
                <div className="card-image-box">
                  <img
                    src={sc.image}
                    alt={sc.name}
                    loading="lazy"
                    className="sc-img"
                  />
                  <span className="sc-count-badge">{sc.productCount} Products</span>
                </div>

                <div className="card-details-box">
                  <span className="sc-parent-badge">{sc.category}</span>
                  <div className="sc-title-row">
                    <h3 className="sc-name">{sc.name}</h3>
                    <span className="sc-arrow-icon">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default SubCategories;

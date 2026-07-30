import "./LoadingSkeleton.css";

function LoadingSkeleton({ type = "card", count = 4 }) {
  const items = Array.from({ length: count });

  if (type === "table") {
    return (
      <div className="skeleton-table">
        {items.map((_, i) => (
          <div key={i} className="skeleton-row pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="skeleton-grid">
      {items.map((_, i) => (
        <div key={i} className="skeleton-card pulse">
          <div className="skeleton-img"></div>
          <div className="skeleton-line short"></div>
          <div className="skeleton-line long"></div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;

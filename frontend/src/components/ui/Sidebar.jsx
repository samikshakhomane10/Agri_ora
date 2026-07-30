import "./Sidebar.css";

function Sidebar({ title = "Filters", children, isOpen = true, onClose }) {
  return (
    <aside className={`ui-sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h3>{title}</h3>
        {onClose && (
          <button className="sidebar-close-btn" onClick={onClose}>
            ✕
          </button>
        )}
      </div>
      <div className="sidebar-content">{children}</div>
    </aside>
  );
}

export default Sidebar;

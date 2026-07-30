import "./Button.css";

function Button({
  children,
  variant = "primary", // primary, secondary, outline, danger, ghost
  size = "md", // sm, md, lg
  loading = false,
  disabled = false,
  onClick,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`ui-btn ui-btn-${variant} ui-btn-${size} ${loading ? "is-loading" : ""} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="spinner"></span>}
      <span className="btn-content">{children}</span>
    </button>
  );
}

export default Button;

import "./Card.css";

function Card({ children, className = "", hoverable = true, ...props }) {
  return (
    <div className={`ui-card ${hoverable ? "hoverable" : ""} ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Card;

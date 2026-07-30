import "./ErrorState.css";
import Button from "./Button";

function ErrorState({
  title = "Something went wrong",
  message = "Failed to load data. Please check your connection and try again.",
  onRetry,
}) {
  return (
    <div className="error-state-box">
      <span className="error-icon">⚠️</span>
      <h3>{title}</h3>
      <p>{message}</p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          Try Again 🔄
        </Button>
      )}
    </div>
  );
}

export default ErrorState;

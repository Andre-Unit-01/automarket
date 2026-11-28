import "./State.css";

function ErrorState({ message, onRetry }) {
  return (
    <div className="state-container" role="alert">
      <h2>Something went wrong</h2>
      <p>{message}</p>

      {onRetry && (
        <button type="button" className="state-button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState;

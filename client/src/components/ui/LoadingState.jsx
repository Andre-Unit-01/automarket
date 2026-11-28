import "./State.css";

function LoadingState({ message = "Loading..." }) {
  return (
    <div className="state-container" role="status">
      <div className="loading-spinner" aria-hidden="true"></div>
      <p>{message}</p>
    </div>
  );
}

export default LoadingState;

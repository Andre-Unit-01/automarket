import "./State.css";

function EmptyState({
  title = "No vehicles found",
  message = "Try changing your search or filters.",
}) {
  return (
    <div className="state-container">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;

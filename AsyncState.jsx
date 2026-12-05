export function LoadingState({ label = "Loading weather…" }) {
  return (
    <div className="status-panel" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="error-panel" role="alert">
      <strong>We couldn’t load the weather.</strong>
      <p>{message}</p>
    </div>
  );
}

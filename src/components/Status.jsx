export default function Status({ loading, error }) {
  return (
    <>
      {error && <p className="error" role="alert">{error}</p>}
      {loading && <div className="loading" role="status"><span className="spin" />Fetching weather</div>}
    </>
  );
}

export default function NotFound() {
  return (
    <div className="section" style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌊</div>
      <h1 className="section-title">Page Not Found</h1>
      <p className="section-sub" style={{ maxWidth: 400 }}>The page you're looking for doesn't exist. It may have drifted away with the current.</p>
      <button className="btn-primary" style={{ marginTop: "2rem" }} onClick={() => window.location.hash = ""}>← Back to Home</button>
    </div>
  );
}

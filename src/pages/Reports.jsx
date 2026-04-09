import { useState, useEffect, useMemo } from "react";
import AnimDiv from "@/components/ui/AnimDiv";
import { getLocalReports } from "@/lib/api";

export default function Reports() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [reportsData, setReportsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  useEffect(() => {
    getLocalReports()
      .then((data) => {
        const norm = (Array.isArray(data) ? data : []).map((r) => ({
          id: r.id, name: r.name || r.fileName || "Untitled",
          cat: r.sector || "Unknown", size: r.size || "N/A", year: r.year || "N/A",
          downloadUrl: `/api/downloads/report-file/${r.id}`,
          previewUrl: `/api/downloads/report-file/${r.id}`,
        }));
        setReportsData(norm);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cats = useMemo(() => ["All", ...new Set(reportsData.map((r) => r.cat))], [reportsData]);
  const filtered = useMemo(() => reportsData.filter((r) => (cat === "All" || r.cat === cat) && r.name.toLowerCase().includes(search.toLowerCase())), [reportsData, search, cat]);

  useEffect(() => {
    if (!previewUrl) return;
    const handler = (e) => { if (e.key === "Escape") { setPreviewUrl(""); setPreviewTitle(""); } };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [previewUrl]);

  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Annual Reports Library</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Reports <span className="accent">Library</span></h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Browse, search, preview, and download annual report PDFs from company folders.</p></AnimDiv>
      <AnimDiv delay={300}><div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", margin: "2rem 0 1rem" }}>
        <div className="search-bar" style={{ flex: 1, minWidth: "240px" }}><span>🔍</span><input placeholder="Search reports..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{filtered.length} reports</span>
      </div></AnimDiv>
      <div className="tabs">{cats.map((c) => <button key={c} className={`tab${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="reports-grid">{filtered.map((r) => (
        <AnimDiv key={r.id}><div className="report-card">
          <div className="report-card-top"><span className="report-icon">📑</span><span className="report-cat">{r.cat}</span></div>
          <div className="report-name">{r.name}</div>
          <div className="report-meta">{r.year} · {r.size}</div>
          <div className="report-actions">
            <a href={r.downloadUrl} style={{ flex: 1, textDecoration: "none" }}><button className="report-btn primary" style={{ width: "100%" }}>📥 Download</button></a>
            <button className="report-btn" style={{ width: "100%" }} onClick={() => { setPreviewUrl(r.previewUrl); setPreviewTitle(r.name); }}>👁 Preview</button>
          </div>
        </div></AnimDiv>
      ))}</div>

      {previewUrl && <div className="pdf-preview-overlay">
        <div className="pdf-preview-header">
          <div className="pdf-preview-title">📄 {previewTitle}</div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="pdf-preview-btn" onClick={() => window.open(previewUrl, "_blank")}>🔗 New Tab</button>
            <button className="pdf-preview-btn close" onClick={() => { setPreviewUrl(""); setPreviewTitle(""); }}>✕ Close</button>
          </div>
        </div>
        <div className="pdf-preview-body">
          <iframe title="pdf-preview" src={previewUrl} />
        </div>
      </div>}
    </div>
  );
}

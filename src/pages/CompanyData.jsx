import { useState, useEffect, useMemo } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, Legend, Tooltip, ResponsiveContainer } from "recharts";
import AnimDiv from "@/components/ui/AnimDiv";
import { getAllCompanies } from "@/lib/api";
import { STATUS_COLOR, RADAR_DATA, TT } from "@/lib/constants";

export default function CompanyData() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selSector, setSelSector] = useState("All");
  const [sel, setSel] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => { getAllCompanies().then((d) => { setCompanies(d); if (d.length) setSel(d[0]); }).catch(() => {}).finally(() => setLoading(false)); }, []);
  const sectors = useMemo(() => ["All", ...new Set(companies.map((c) => c.sector))], [companies]);
  const filtered = useMemo(() => companies.filter((c) => (selSector === "All" || c.sector === selSector) && c.name.toLowerCase().includes(search.toLowerCase())), [companies, selSector, search]);

  if (loading) return <div className="section">{[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 80, marginBottom: 12 }} />)}</div>;

  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Company Data — {companies.length} Companies</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Company <span className="accent">Deep Dive</span></h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Structured financial, emission, and ESG data for all {companies.length} companies across {sectors.length - 1} sectors.</p></AnimDiv>
      <AnimDiv delay={300}><div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "2rem 0 1rem", alignItems: "center" }}>
        <div className="search-bar" style={{ flex: 1, minWidth: "200px" }}><span>🔍</span><input placeholder="Search any company..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      </div>
      <div className="tabs">{sectors.map((s) => <button key={s} className={`tab${selSector === s ? " active" : ""}`} onClick={() => setSelSector(s)}>{s} {s !== "All" && `(${companies.filter((c) => c.sector === s).length})`}</button>)}</div></AnimDiv>
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "2rem" }}>
        <div style={{ maxHeight: "70vh", overflowY: "auto", paddingRight: "8px" }}>
          {filtered.map((c) => (
            <div key={c.id} onClick={() => setSel(c)} style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer", marginBottom: 4, border: `1px solid ${sel?.id === c.id ? "rgba(0,184,148,0.3)" : "transparent"}`, background: sel?.id === c.id ? "rgba(0,184,148,0.08)" : "transparent", transition: "all 0.2s" }}>
              <div style={{ fontWeight: 500, fontSize: "0.85rem" }}>{c.name}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--muted)", display: "flex", justifyContent: "space-between" }}><span>{c.sector}</span><span className={`badge ${STATUS_COLOR[c.status] || "blue"}`} style={{ fontSize: "0.65rem" }}>{c.status}</span></div>
            </div>
          ))}
          {filtered.length === 0 && <p style={{ color: "var(--muted)", fontSize: "0.85rem", padding: "1rem" }}>No companies found.</p>}
        </div>
        {sel && <div>
          <AnimDiv><div className="card" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <div><h3 style={{ fontSize: "1.3rem", marginBottom: 4 }}>{sel.name}</h3><span className="badge blue">{sel.sector}</span></div>
              <span className={`badge ${STATUS_COLOR[sel.status] || "blue"}`} style={{ fontSize: "0.85rem", padding: "6px 14px" }}>{sel.status}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "0.8rem" }}>
              {[{ l: "NPV", v: sel.npv, c: "var(--teal)" }, { l: "IRR", v: sel.irr, c: "#42a5f5" }, { l: "WACC", v: sel.wacc, c: "#ffc107" }, { l: "Payback", v: sel.payback, c: "#ff9800" }, { l: "BCR", v: sel.bcr, c: "var(--teal)" }, { l: "Credits/yr", v: `${(sel.creditsGenerable || 0).toLocaleString()} t`, c: "#66bb6a" }, { l: "Carbon Cost", v: `$${sel.carbonCost}/t`, c: "#ef5350" }, { l: "Total Emission", v: `${(sel.totalEmission || 0).toLocaleString()} tCO₂e`, c: "var(--muted)" }].map((m, i) => (
                <div key={i} style={{ background: "var(--glass)", border: "1px solid var(--border)", borderRadius: 10, padding: 10 }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginBottom: 3 }}>{m.l}</div>
                  <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: "0.95rem", color: m.c }}>{m.v}</div>
                </div>
              ))}
            </div>
          </div></AnimDiv>
          {sel.creditsActivity && <AnimDiv delay={100}><div className="card" style={{ marginBottom: "1rem" }}><h4 style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>🌿 Carbon Credits Activity</h4><p style={{ color: "var(--muted)", fontSize: "0.82rem", lineHeight: 1.6 }}>{sel.creditsActivity}</p></div></AnimDiv>}
          {sel.esgContact && <AnimDiv delay={200}><div className="card"><h4 style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>📧 ESG / Sustainability Contact</h4><p style={{ color: "var(--muted)", fontSize: "0.82rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>{sel.esgContact.replace(/\|/g, "\n")}</p></div></AnimDiv>}
          <AnimDiv delay={300}><div className="chart-container"><div className="chart-title" style={{ marginBottom: "1.2rem" }}>Multi-Metric Comparison — {sel.name}</div>
            <ResponsiveContainer width="100%" height={260}><RadarChart data={RADAR_DATA}><PolarGrid stroke="rgba(255,255,255,0.08)" /><PolarAngleAxis dataKey="metric" tick={{ fill: "#7da9be", fontSize: 10 }} /><Radar name={sel.name} dataKey="A" stroke="#00b894" fill="#00b894" fillOpacity={0.15} /><Radar name="Sector Avg" dataKey="B" stroke="#1e88e5" fill="#1e88e5" fillOpacity={0.1} /><Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{v}</span>} /><Tooltip contentStyle={TT} /></RadarChart></ResponsiveContainer>
          </div></AnimDiv>
        </div>}
      </div>
    </div>
  );
}

import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import AnimDiv from "@/components/ui/AnimDiv";
import AnimCounter from "@/components/ui/AnimCounter";
import { getSectorEmissions } from "@/lib/api";
import { SECTOR_COLORS, TT } from "@/lib/constants";

export default function Emissions() {
  const [sectors, setSectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSector, setExpandedSector] = useState(null);
  const [viewMode, setViewMode] = useState("sectors");
  useEffect(() => { getSectorEmissions().then((d) => setSectors(Array.isArray(d) ? d : [])).catch(() => setSectors([])).finally(() => setLoading(false)); }, []);
  const maxEmission = useMemo(() => Math.max(...sectors.map((s) => s.totalEmission), 1), [sectors]);
  const allCompanies = useMemo(() => sectors.flatMap((s) => s.companies || []), [sectors]);

  if (loading) return <div className="section">{[1, 2, 3, 4].map((i) => <div key={i} className="skeleton" style={{ height: 80, marginBottom: 12 }} />)}</div>;

  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Emission Intelligence</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Integrated <span className="accent">Emissions</span> Data</h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Real emission data from FY 2023-24 annual reports. Scope 1+2+3 emissions, carbon credit activity, and sector comparisons.</p></AnimDiv>
      <div className="kpi-grid" style={{ marginTop: "2rem" }}>
        <AnimDiv><div className="kpi"><div className="kpi-label">Total Companies</div><div className="kpi-value teal"><AnimCounter end={allCompanies.length} /></div></div></AnimDiv>
        <AnimDiv delay={100}><div className="kpi"><div className="kpi-label">Sectors Covered</div><div className="kpi-value blue"><AnimCounter end={sectors.length} /></div></div></AnimDiv>
        <AnimDiv delay={200}><div className="kpi"><div className="kpi-label">Total Scope 1+2</div><div className="kpi-value gold">{(allCompanies.reduce((a, c) => a + c.totalEmission, 0) / 1e6).toFixed(1)}M tCO₂e</div></div></AnimDiv>
        <AnimDiv delay={300}><div className="kpi"><div className="kpi-label">Avg IRR</div><div className="kpi-value green">{sectors.length ? `${(sectors.reduce((a, s) => a + s.avgIRR, 0) / sectors.length).toFixed(1)}%` : "—"}</div></div></AnimDiv>
      </div>
      <AnimDiv><div className="tabs" style={{ marginBottom: "1.5rem" }}>
        <button className={`tab${viewMode === "sectors" ? " active" : ""}`} onClick={() => setViewMode("sectors")}>Sector Comparison</button>
        <button className={`tab${viewMode === "chart" ? " active" : ""}`} onClick={() => setViewMode("chart")}>Visual Charts</button>
        <button className={`tab${viewMode === "table" ? " active" : ""}`} onClick={() => setViewMode("table")}>All Companies Table</button>
      </div></AnimDiv>

      {viewMode === "sectors" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "1.2rem" }}>
        {sectors.map((s, i) => (
          <AnimDiv delay={i * 100} key={s.sector}><div className={`sector-card${expandedSector === s.sector ? " expanded" : ""}`} onClick={() => setExpandedSector(expandedSector === s.sector ? null : s.sector)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <h3 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 600, fontSize: "1rem" }}>{s.sector}</h3>
              <span className="badge green">{s.companyCount} companies</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Total Scope 1+2</div><div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "var(--teal)" }}>{(s.totalEmission / 1000).toFixed(0)}K tCO₂e</div></div>
              <div><div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Avg IRR</div><div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#42a5f5" }}>{s.avgIRR}%</div></div>
            </div>
            <div className="emission-bar"><div className="emission-bar-fill" style={{ width: `${(s.totalEmission / maxEmission) * 100}%` }} /></div>
            {expandedSector === s.sector && <div style={{ marginTop: "1rem", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
              <table className="data-table" style={{ marginTop: 0 }}><thead><tr><th>Company</th><th>Emission (tCO₂e)</th><th>IRR</th><th>Status</th></tr></thead><tbody>
                {(s.companies || []).map((c, j) => <tr key={j}><td style={{ fontWeight: 500, fontSize: "0.82rem" }}>{c.name}</td><td style={{ fontSize: "0.82rem" }}>{c.totalEmission?.toLocaleString()}</td><td style={{ color: "var(--teal)", fontWeight: 600, fontSize: "0.82rem" }}>{c.irr}</td><td><span className={`badge ${c.status === "Highly Feasible" ? "green" : c.status === "Feasible" ? "blue" : c.status === "Moderate" ? "gold" : "red"}`} style={{ fontSize: "0.65rem" }}>{c.status}</span></td></tr>)}
              </tbody></table>
            </div>}
          </div></AnimDiv>
        ))}
      </div>}

      {viewMode === "chart" && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <AnimDiv><div className="chart-container"><div className="chart-title" style={{ marginBottom: "1rem" }}>Sector Emission Comparison (tCO₂e)</div>
          <ResponsiveContainer width="100%" height={300}><BarChart data={sectors.map((s) => ({ sector: s.sector.substring(0, 15), emission: Math.round(s.totalEmission / 1000) }))} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} /><XAxis type="number" stroke="#7da9be" tick={{ fontSize: 10 }} /><YAxis type="category" dataKey="sector" stroke="#7da9be" tick={{ fontSize: 9 }} width={130} /><Tooltip contentStyle={TT} formatter={(v) => [`${v}K tCO₂e`, "Emission"]} /><Bar dataKey="emission" radius={[0, 6, 6, 0]}>{sectors.map((_, i) => <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
        </div></AnimDiv>
        <AnimDiv delay={200}><div className="chart-container"><div className="chart-title" style={{ marginBottom: "1rem" }}>Sector-wise Company Count & Avg IRR</div>
          <ResponsiveContainer width="100%" height={300}><BarChart data={sectors.map((s) => ({ sector: s.sector.substring(0, 12), count: s.companyCount, irr: s.avgIRR }))}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="sector" stroke="#7da9be" tick={{ fontSize: 8 }} angle={-20} textAnchor="end" height={50} /><YAxis stroke="#7da9be" tick={{ fontSize: 10 }} /><Tooltip contentStyle={TT} /><Bar dataKey="count" fill="#1e88e5" name="Companies" radius={[4, 4, 0, 0]} /><Bar dataKey="irr" fill="#00b894" name="Avg IRR %" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
        </div></AnimDiv>
      </div>}

      {viewMode === "table" && <AnimDiv><div style={{ overflowX: "auto" }}><table className="data-table"><thead><tr><th>Company</th><th>Sector</th><th>Total Emission</th><th>Carbon Credits Activity</th><th>IRR</th><th>Status</th></tr></thead><tbody>
        {allCompanies.map((c, i) => <tr key={i}><td style={{ fontWeight: 500, fontSize: "0.82rem" }}>{c.name}</td><td><span className="badge blue" style={{ fontSize: "0.65rem" }}>{c.sector}</span></td><td style={{ fontSize: "0.82rem" }}>{c.totalEmission?.toLocaleString()} tCO₂e</td><td style={{ fontSize: "0.78rem", color: "var(--muted)", maxWidth: 250, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.creditsActivity?.substring(0, 80)}</td><td style={{ color: "var(--teal)", fontWeight: 600 }}>{c.irr}</td><td><span className={`badge ${c.status === "Highly Feasible" ? "green" : c.status === "Feasible" ? "blue" : c.status === "Moderate" ? "gold" : "red"}`}>{c.status}</span></td></tr>)}
      </tbody></table></div></AnimDiv>}
    </div>
  );
}

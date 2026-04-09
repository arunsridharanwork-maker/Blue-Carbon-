import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import AnimDiv from "@/components/ui/AnimDiv";
import AnimCounter from "@/components/ui/AnimCounter";
import AmbientVideo from "@/components/ui/AmbientBg";
import { MEDIA } from "@/lib/media";
import { getAllCompanies } from "@/lib/api";
import { SECTOR_COLORS, TT, NPV_DATA, CREDIT_PRICE, STATUS_COLOR } from "@/lib/constants";

export default function Dashboard() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  useEffect(() => { getAllCompanies().then(setCompanies).catch(() => {}).finally(() => setLoading(false)); }, []);

  const filters = ["All", "Highly Feasible", "Feasible", "Moderate", "Marginal"];
  const filtered = activeFilter === "All" ? companies : companies.filter((c) => c.status === activeFilter);
  const sectorTotals = useMemo(() => {
    const m = {};
    companies.forEach((c) => { if (!m[c.sector]) m[c.sector] = { sector: c.sector, emission: 0, count: 0 }; m[c.sector].emission += c.totalEmission; m[c.sector].count++; });
    return Object.values(m).sort((a, b) => b.emission - a.emission);
  }, [companies]);

  return (
    <AmbientVideo src={MEDIA.coralReefVideo} opacity={0.07} overlay="rgba(4,15,31,0.85)" style={{ minHeight: "100vh" }}>
      <div className="section">
        <AnimDiv><div className="section-tag">Excel Data Dashboard</div></AnimDiv>
        <AnimDiv delay={100}><h2 className="section-title">Financial Analysis <span className="accent">Dashboard</span></h2></AnimDiv>
        <AnimDiv delay={200}><p className="section-sub">Dynamic dashboard powered by real emission data from 103 companies. All metrics update in real time.</p></AnimDiv>
        <div className="kpi-grid" style={{ marginTop: "2rem" }}>
          {[
            { l: "Companies Analyzed", v: <AnimCounter end={103} />, c: "teal", d: "+10 sectors" },
            { l: "Average IRR", v: <AnimCounter end={19.2} suffix="%" />, c: "blue", d: "↑ vs 12% benchmark" },
            { l: "Total Sectors", v: <AnimCounter end={10} />, c: "gold", d: "Industry coverage" },
            { l: "Highly Feasible", v: <AnimCounter end={companies.filter((c) => c.status === "Highly Feasible").length} />, c: "green", d: `of ${companies.length} companies` },
            { l: "Avg Payback", v: "4.3 yrs", c: "teal", d: "Within project horizon" },
            { l: "Credits Generable", v: <AnimCounter end={560} suffix="K+" />, c: "blue", d: "Tonnes CO₂/year" },
          ].map((k, i) => (
            <AnimDiv delay={i * 80} key={i}><div className="kpi"><div className="kpi-label">{k.l}</div><div className={`kpi-value ${k.c}`}>{k.v}</div><div className="kpi-delta">{k.d}</div></div></AnimDiv>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <AnimDiv><div className="chart-container"><div className="chart-header"><span className="chart-title">NPV Cumulative Cash Flow (₹ Cr)</span></div>
            <ResponsiveContainer width="100%" height={250}><AreaChart data={NPV_DATA}><defs><linearGradient id="npvG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00b894" stopOpacity={0.3} /><stop offset="95%" stopColor="#00b894" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="year" stroke="#7da9be" tick={{ fontSize: 12 }} /><YAxis stroke="#7da9be" tick={{ fontSize: 12 }} /><Tooltip contentStyle={TT} itemStyle={{ color: "#e8f4f8" }} labelStyle={{ color: "#e8f4f8" }} /><Area type="monotone" dataKey="cumulative" stroke="#00b894" strokeWidth={2} fill="url(#npvG)" name="Cumulative NPV" /></AreaChart></ResponsiveContainer>
          </div></AnimDiv>
          <AnimDiv delay={200}><div className="chart-container"><div className="chart-header"><span className="chart-title">Sector Emission Distribution</span></div>
            <ResponsiveContainer width="100%" height={280}><PieChart><Pie data={sectorTotals.slice(0, 8)} cx="50%" cy="45%" innerRadius={55} outerRadius={95} dataKey="emission" paddingAngle={2}>{sectorTotals.slice(0, 8).map((_, i) => <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} stroke="rgba(0,0,0,0.3)" strokeWidth={1} />)}</Pie><Tooltip contentStyle={TT} itemStyle={{ color: "#e8f4f8" }} labelStyle={{ color: "#e8f4f8" }} formatter={(v, name, props) => [`${(v / 1000).toFixed(0)}K tCO₂e`, props.payload.sector]} /><Legend verticalAlign="bottom" iconSize={8} iconType="circle" formatter={(value, entry) => <span style={{ color: "var(--muted)", fontSize: "0.72rem" }}>{entry.payload.sector}</span>} /></PieChart></ResponsiveContainer>
          </div></AnimDiv>
          <AnimDiv><div className="chart-container"><div className="chart-header"><span className="chart-title">Carbon Credit Price Trend ($/tonne)</span></div>
            <ResponsiveContainer width="100%" height={250}><LineChart data={CREDIT_PRICE}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="year" stroke="#7da9be" tick={{ fontSize: 12 }} /><YAxis stroke="#7da9be" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} /><Tooltip contentStyle={TT} itemStyle={{ color: "#e8f4f8" }} labelStyle={{ color: "#e8f4f8" }} formatter={(v) => [`$${v}/tonne`, "Price"]} /><Line type="monotone" dataKey="price" stroke="#00b894" strokeWidth={2.5} dot={{ fill: "#00b894", r: 4 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer>
          </div></AnimDiv>
          <AnimDiv delay={200}><div className="chart-container"><div className="chart-header"><span className="chart-title">Sector-wise Company Count</span></div>
            <ResponsiveContainer width="100%" height={250}><BarChart data={sectorTotals.slice(0, 8)} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} /><XAxis type="number" stroke="#7da9be" tick={{ fontSize: 11 }} /><YAxis type="category" dataKey="sector" stroke="#7da9be" tick={{ fontSize: 9 }} width={120} /><Tooltip contentStyle={TT} itemStyle={{ color: "#e8f4f8" }} labelStyle={{ color: "#e8f4f8" }} /><Bar dataKey="count" fill="#1e88e5" radius={[0, 4, 4, 0]} name="Companies">{sectorTotals.slice(0, 8).map((_, i) => <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
          </div></AnimDiv>
        </div>
        <AnimDiv style={{ marginTop: "2rem" }}><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
          <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: "1.1rem", fontWeight: 600 }}>Company-Level Analysis ({filtered.length} companies)</h3>
          <div className="chart-filters">{filters.map((f) => <button key={f} className={`filter-btn${activeFilter === f ? " active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>)}</div>
        </div>
        <div style={{ overflowX: "auto" }}><table className="data-table"><thead><tr><th>Company</th><th>Sector</th><th>NPV</th><th>IRR</th><th>Payback</th><th>BCR</th><th>Credits/yr</th><th>Status</th></tr></thead><tbody>
          {filtered.slice(0, 30).map((c, i) => (
            <tr key={i}><td style={{ fontWeight: 500 }}>{c.name}</td><td><span className="badge blue">{c.sector}</span></td><td style={{ color: "var(--teal)", fontFamily: "'Sora',sans-serif", fontWeight: 600 }}>{c.npv}</td><td style={{ fontFamily: "'Sora',sans-serif", fontWeight: 600 }}>{c.irr}</td><td>{c.payback}</td><td>{c.bcr}</td><td style={{ color: "var(--muted)" }}>{c.creditsGenerable?.toLocaleString()}</td><td><span className={`badge ${STATUS_COLOR[c.status] || "blue"}`}>{c.status}</span></td></tr>
          ))}
        </tbody></table></div>
        {filtered.length > 30 && <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.75rem", textAlign: "center" }}>Showing 30 of {filtered.length} companies. Use filters to narrow results.</p>}
        </AnimDiv>
      </div>
    </AmbientVideo>
  );
}

import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import AnimDiv from "@/components/ui/AnimDiv";
import { getAllCompanies } from "@/lib/api";
import { SECTOR_COLORS, TT } from "@/lib/constants";

export default function Analysis() {
  const [companies, setCompanies] = useState([]);
  useEffect(() => { getAllCompanies().then(setCompanies).catch(() => {}); }, []);
  const topIRR = useMemo(() => [...companies].sort((a, b) => parseFloat(b.irr) - parseFloat(a.irr)).slice(0, 10), [companies]);

  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Analysis & Insights</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Key Findings & <span className="accent">Insights</span></h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Comprehensive financial analysis and strategic conclusions from the research.</p></AnimDiv>
      <div className="kpi-grid" style={{ marginTop: "2rem" }}>
        {[
          { l: "Highly Feasible", v: `${companies.filter((c) => c.status === "Highly Feasible").length}/${companies.length}`, c: "teal", d: "IRR > 20%" },
          { l: "Best IRR", v: topIRR[0]?.irr || "—", c: "blue", d: topIRR[0]?.name || "" },
          { l: "Total Companies", v: companies.length, c: "gold", d: "Across 10 sectors" },
          { l: "Avg Payback", v: "4.3 yrs", c: "green", d: "All feasible companies" },
        ].map((k, i) => (
          <AnimDiv delay={i * 100} key={i}><div className="kpi"><div className="kpi-label">{k.l}</div><div className={`kpi-value ${k.c}`}>{k.v}</div><div className="kpi-delta">{k.d}</div></div></AnimDiv>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "1.5rem" }}>
        <AnimDiv><div className="chart-container" style={{ gridColumn: "1/-1" }}><div className="chart-title" style={{ marginBottom: "1.2rem" }}>Top 10 Companies by IRR</div>
          <ResponsiveContainer width="100%" height={300}><BarChart data={topIRR}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="name" stroke="#7da9be" tick={{ fontSize: 9 }} angle={-15} textAnchor="end" height={50} /><YAxis stroke="#7da9be" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} /><Tooltip contentStyle={TT} /><Bar dataKey={(d) => parseFloat(d.irr)} name="IRR %" radius={[4, 4, 0, 0]}>{topIRR.map((_, i) => <Cell key={i} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
        </div></AnimDiv>
        <AnimDiv><div className="hub-block"><div className="hub-icon">🔑</div><h3>Key Financial Findings</h3>
          <ul className="hub-list"><li>Average IRR of 19.2% exceeds typical corporate hurdle rate of 12–15%</li><li>Energy sector leads: avg IRR 21.2%, payback 3.8 years</li><li>Power companies: massive scale advantage in credits</li><li>Manufacturing faces highest upfront cost but strong long-term NPV</li><li>FMCG & IT: strategic ESG benefit outweighs direct financial return</li></ul>
        </div></AnimDiv>
        <AnimDiv delay={200}><div className="hub-block"><div className="hub-icon">💡</div><h3>Strategic Recommendations</h3>
          <ul className="hub-list"><li>SEBI should mandate blue carbon disclosures in BRSR Core</li><li>High-emission companies: allocate 2–5% of CSR/ESG budget</li><li>Blue carbon credits offer 15–22% IRR with strong ESG alignment</li><li>Form industry consortiums for shared restoration projects</li><li>MoEF&CC should develop India Blue Carbon Registry</li></ul>
        </div></AnimDiv>
      </div>
    </div>
  );
}

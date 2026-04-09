import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import AnimDiv from "@/components/ui/AnimDiv";
import { TT } from "@/lib/constants";

export default function Feasibility() {
  const [activePhase, setActivePhase] = useState(0);
  const flowSteps = [
    { title: "Data Collection", desc: "Cost of purchasing carbon credits compiled from corporations by questionnaire", formula: null },
    { title: "Investment Estimation", desc: "Investment values in blue carbon credits estimated for selected firms", formula: "Total Investment = Carbon Credits Purchased × Market Price per Credit" },
    { title: "Financial Benefits Identification", desc: "Compliance cost reduction, ESG-related capital access, and reputational advantage identified", formula: "WACC = (E/V × Rₑ) + (D/V × R_d × (1 − Tс))" },
    { title: "Cost–Benefit Analysis", desc: "CBA performed by comparing total investment cost with estimated financial benefits", formula: null },
    { title: "Net Present Value (NPV)", desc: "NPV calculated using projected cash flow benefits over project horizon", formula: "NPV = Σ(t=1 to n) Rₜ / (1+i)ᵗ − C₀" },
    { title: "Internal Rate of Return (IRR)", desc: "IRR computed to find the discount rate that makes NPV = 0", formula: "0 = NPV = Σ(t=0 to n) CFₜ / (1+r)ᵗ" },
    { title: "Benefit–Cost Ratio (BCR)", desc: "BCR calculated to determine financial viability of the investment", formula: "BCR = Present Value of Benefits / Present Value of Costs" },
    { title: "Sensitivity Analysis", desc: "Analysis conducted by varying carbon credit prices ($50–$200) and discount rates (8%–15%)", formula: null },
  ];
  const phases = [
    { num: "01", title: "Foundation & Data Gathering", cls: "p1", items: ["Define project goals, timeline, and total estimated investment", "Estimate potential revenue based on market size and pricing", "Categorize CapEx (equipment) and OpEx (labor, utilities)", "Tools: Market research databases, CRM data, Excel"] },
    { num: "02", title: "Financial Projection Modeling", cls: "p2", items: ["Create 3–5 year revenue projections based on sales volume", "Map cash flow projections for liquidity planning", "Draft projected Income Statements, Balance Sheets, Cash Flows", "Tools: PlanGuru, LivePlan, Quantrix for multi-dimensional modeling"] },
    { num: "03", title: "Quantitative Analysis (Stress Test)", cls: "p3", items: ["Calculate NPV (is it positive?) and IRR (> cost of capital?)", "Determine break-even point — exact month where project profits", "Identify payback period to earn back initial investment", "Tools: Excel (NPV/IRR functions), Anaplan for enterprise scale"] },
    { num: "04", title: "Risk & Sensitivity Analysis", cls: "p4", items: ["What if material costs rise by 15%? Sales 20% lower?", "Create Best Case, Worst Case, and Most Likely scenarios", "Run Monte Carlo Simulations — thousands of what-if variations", "Tools: @RISK, Oracle Crystal Ball for statistical risk modeling"] },
    { num: "05", title: "Reporting & Decision Making", cls: "p5", items: ["Use visual dashboards to show debt, equity, and returns", "Provide clear Go or No-Go recommendation based on data", "Compare results against company's Hurdle Rate (minimum return)", "Tools: Power BI, Tableau for visual storytelling"] },
  ];
  const scenarioData = [{ scenario: "Bear $50/t", npv: 820, irr: 14.2 }, { scenario: "Base $80/t", npv: 1790, irr: 19.2 }, { scenario: "Bull $120/t", npv: 3250, irr: 24.8 }, { scenario: "Super $160/t", npv: 4800, irr: 29.1 }];

  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Economic Feasibility</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Economic Feasibility of <span className="accent">Investing in Blue Carbon Credits</span></h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Step-by-step methodology and financial framework for evaluating blue carbon credit investments.</p></AnimDiv>
      <AnimDiv delay={300}><h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: "1.3rem", fontWeight: 600, marginTop: "3rem", marginBottom: "0.5rem" }}>📐 Investment Analysis <span style={{ color: "var(--teal)" }}>Methodology</span></h3></AnimDiv>
      <div className="flow-container">
        {flowSteps.map((s, i) => (
          <div key={i}>
            <AnimDiv delay={i * 120}><div className="flow-step"><div className="step-num">Step {i + 1}</div><h4>{s.title}</h4><p>{s.desc}</p>{s.formula && <div className="formula">{s.formula}</div>}</div></AnimDiv>
            {i < flowSteps.length - 1 && <div className="flow-arrow">▼</div>}
          </div>
        ))}
      </div>
      <div className="divider" />
      <AnimDiv><h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: "1.3rem", fontWeight: 600, marginBottom: "0.5rem" }}>🏗️ Financial Feasibility <span style={{ color: "var(--teal)" }}>Framework</span></h3>
      <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginBottom: "1rem" }}>5-phase approach for comprehensive financial feasibility analysis of all companies.</p></AnimDiv>
      <div className="phase-grid">
        {phases.map((ph, i) => (
          <AnimDiv delay={i * 150} key={i}><div className={`phase-card ${ph.cls}`} style={{ cursor: "pointer" }} onClick={() => setActivePhase(i)}>
            <div className="phase-num">{ph.num}</div>
            <h3 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 600, fontSize: "1.05rem", marginBottom: "0.75rem" }}>{ph.title}</h3>
            <ul className="hub-list" style={{ marginTop: 0 }}>{ph.items.map((item, j) => <li key={j} style={{ fontSize: "0.85rem" }}>{item}</li>)}</ul>
          </div></AnimDiv>
        ))}
      </div>
      <div className="divider" />
      <AnimDiv><h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: "1.3rem", fontWeight: 600, marginBottom: "1rem" }}>📊 Scenario <span style={{ color: "var(--teal)" }}>Analysis</span></h3></AnimDiv>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <AnimDiv><div className="chart-container"><div className="chart-title" style={{ marginBottom: "1rem" }}>NPV by Carbon Price Scenario (₹ Cr)</div>
          <ResponsiveContainer width="100%" height={260}><BarChart data={scenarioData}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="scenario" stroke="#7da9be" tick={{ fontSize: 10 }} /><YAxis stroke="#7da9be" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}Cr`} /><Tooltip contentStyle={TT} /><Bar dataKey="npv" radius={[6, 6, 0, 0]} name="Average NPV">{["#ef5350", "#1e88e5", "#00b894", "#ffc107"].map((c, i) => <Cell key={i} fill={c} />)}</Bar></BarChart></ResponsiveContainer>
        </div></AnimDiv>
        <AnimDiv delay={200}><div className="chart-container"><div className="chart-title" style={{ marginBottom: "1rem" }}>IRR by Scenario (%)</div>
          <ResponsiveContainer width="100%" height={260}><BarChart data={scenarioData}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" /><XAxis dataKey="scenario" stroke="#7da9be" tick={{ fontSize: 10 }} /><YAxis stroke="#7da9be" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} /><Tooltip contentStyle={TT} /><Bar dataKey="irr" radius={[6, 6, 0, 0]} name="IRR %">{["#ef5350", "#1e88e5", "#00b894", "#ffc107"].map((c, i) => <Cell key={i} fill={c} />)}</Bar></BarChart></ResponsiveContainer>
        </div></AnimDiv>
      </div>
    </div>
  );
}

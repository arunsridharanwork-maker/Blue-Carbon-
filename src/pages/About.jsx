import AnimDiv from "@/components/ui/AnimDiv";
import AmbientVideo from "@/components/ui/AmbientBg";
import { MEDIA } from "@/lib/media";

export default function About() {
  const cards = [
    { icon: "🎯", cls: "teal", t: "Research Objectives", p: "Assess economic feasibility of blue carbon credit adoption across 103 Indian companies spanning 10 sectors using NPV, IRR, and Payback Period analysis." },
    { icon: "📚", cls: "blue", t: "MBA Relevance", p: "Integrates Finance (capital budgeting), ESG strategy, Environmental Economics, and Corporate Governance — core pillars of modern MBA curriculum." },
    { icon: "🔬", cls: "gold", t: "Methodology", p: "Quantitative financial modelling using discounted cash flow analysis, sensitivity testing, and comparative sector benchmarking across annual reports 2021–2024." },
    { icon: "🌏", cls: "coral", t: "Scope", p: "Covers 10 industry categories: Energy, Manufacturing, IT & Digital, FMCG, Automobiles, Aviation, Shipping, Construction, Chemical & Pharma, and Fisheries." },
    { icon: "💡", cls: "purple", t: "Key Hypothesis", p: "High-carbon-footprint Indian corporates can achieve 15–22% IRR by investing in blue carbon credits, creating dual financial and ESG value creation." },
    { icon: "🏆", cls: "teal", t: "Expected Outcomes", p: "Strategic framework for corporate blue carbon adoption, policy recommendations, and investment thesis for ESG-aligned institutional investors." },
  ];
  const timeline = [
    { t: "Literature Review", p: "Review of global blue carbon credit mechanisms, REDD+, VCS, Gold Standard frameworks, and SEBI ESG disclosure norms." },
    { t: "Data Collection", p: "Gathered 103 annual reports across 10 sectors. Extracted Scope 1, 2, 3 emissions and financial metrics." },
    { t: "Financial Modelling", p: "Built NPV/IRR models with 8% WACC, 7-year projection, carbon credit prices at $50–$120/tonne scenarios." },
    { t: "Analysis & Findings", p: "Identified highly feasible, feasible, moderate, and marginal companies for blue carbon adoption." },
    { t: "Policy & Strategy", p: "Developed strategic recommendations for corporate boards, SEBI regulators, and ESG fund managers." },
  ];
  return (
    <AmbientVideo src={MEDIA.oceanSurfaceVideo} opacity={0.06} overlay="rgba(4,15,31,0.88)" style={{ minHeight: "100vh" }}>
      <div className="section">
        <AnimDiv><div className="section-tag">About the Research</div></AnimDiv>
        <AnimDiv delay={100}><h2 className="section-title">MBA Research <span className="accent">Overview</span></h2></AnimDiv>
        <AnimDiv delay={200}><p className="section-sub">A comprehensive study on the economic viability and strategic implications of blue carbon credit adoption for Indian corporations.</p></AnimDiv>
        <div className="cards-grid">
          {cards.map((c, i) => (
            <AnimDiv delay={i * 100} key={i}><div className="card"><div className={`card-icon ${c.cls}`}>{c.icon}</div><h3>{c.t}</h3><p>{c.p}</p></div></AnimDiv>
          ))}
        </div>
        <div className="divider" />
        <AnimDiv><h3 className="section-title" style={{ fontSize: "1.6rem" }}>Research <span className="accent">Timeline</span></h3></AnimDiv>
        <div className="timeline" style={{ marginTop: "2rem" }}>
          {timeline.map((item, i) => (
            <AnimDiv delay={i * 120} key={i}><div className="timeline-item"><h4>{item.t}</h4><p>{item.p}</p></div></AnimDiv>
          ))}
        </div>
      </div>
    </AmbientVideo>
  );
}

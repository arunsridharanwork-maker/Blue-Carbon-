import AnimCounter from "@/components/ui/AnimCounter";
import AmbientVideo from "@/components/ui/AmbientBg";
import { MEDIA } from "@/lib/media";

export default function Home({ setPage }) {
  return (
    <AmbientVideo
      src={MEDIA.oceanDroneVideo}
      opacity={0.12}
      overlay="rgba(2,13,31,0.82)"
      style={{ minHeight: "100vh" }}
    >
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-orb o1" /><div className="hero-orb o2" /><div className="hero-orb o3" />
        <div className="hero-content">
          <div>
            <div className="hero-badge"><div className="hero-badge-dot" />MBA Research · Finance & ESG</div>
            <h1 className="hero-title">
              <div>Corporate Adoption of</div>
              <div className="line2">Blue Carbon Credit</div>
              <div className="line3">Mechanism</div>
            </h1>
            <p className="hero-desc">An Economic Feasibility & Strategic Impact Analysis examining 103 Indian corporates across 10 sectors for blue carbon credit adoption potential.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => setPage("dashboard")}>📊 View Dashboard</button>
              <button className="btn-secondary" onClick={() => setPage("feasibility")}>🔬 Economic Feasibility</button>
            </div>
            <div className="hero-stats">
              <div className="stat-card"><div className="stat-num"><AnimCounter end={103} suffix="+" /></div><div className="stat-label">Companies Analyzed</div></div>
              <div className="stat-card"><div className="stat-num"><AnimCounter end={19.2} suffix="%" /></div><div className="stat-label">Avg. IRR</div></div>
              <div className="stat-card"><div className="stat-num">10</div><div className="stat-label">Industry Sectors</div></div>
            </div>
          </div>
          <div className="hero-visual">
            <div style={{ position: "relative" }}>
              <div className="floating-tag top">🌊 Coastal ecosystem value: $28B</div>
              <div className="hero-card">
                <div className="hero-card-header">
                  <span className="hero-card-title">Top Feasibility Scores</span>
                  <span className="hero-card-badge">Live Analysis</span>
                </div>
                {[
                  { name: "Reliance Industries", val: "₹4,210 Cr NPV", irr: "22.5%", icon: "⚡", cls: "blue" },
                  { name: "NTPC", val: "₹2,400 Cr NPV", irr: "21.0%", icon: "🔋", cls: "green" },
                  { name: "ITC Limited", val: "₹980 Cr NPV", irr: "20.1%", icon: "🌿", cls: "gold" },
                  { name: "ONGC", val: "₹2,960 Cr NPV", irr: "19.7%", icon: "🛢️", cls: "blue" },
                ].map((m, i) => (
                  <div className="metric-row" key={i}>
                    <div className={`metric-icon ${m.cls}`}>{m.icon}</div>
                    <div className="metric-info"><div className="metric-name">{m.name}</div><div className="metric-val">{m.val}</div></div>
                    <div className="metric-change">{m.irr}</div>
                  </div>
                ))}
              </div>
              <div className="floating-tag bottom">📈 Credit price: $95/tonne (2025e)</div>
            </div>
          </div>
        </div>
      </section>
    </AmbientVideo>
  );
}

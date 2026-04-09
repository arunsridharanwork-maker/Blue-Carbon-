import AnimDiv from "@/components/ui/AnimDiv";
import AmbientVideo from "@/components/ui/AmbientBg";
import { MEDIA } from "@/lib/media";

export default function KnowledgeHub() {
  const blocks = [
    { icon: "🌿", t: "Ecological Importance", items: ["Protects coastlines from storms and erosion", "Supports 80% of global fish species", "Reduces ocean acidification locally", "Provides livelihoods for coastal communities", "High biodiversity hotspots — IUCN priority areas"] },
    { icon: "💰", t: "Economic Benefits", items: ["Carbon credit revenue: $50–$200/tonne", "Tax incentives under India's PAT scheme", "ESG score improvement → lower cost of capital", "Regulatory compliance cost avoidance", "Access to green bonds and ESG funds"] },
    { icon: "🏢", t: "Corporate Strategy", items: ["Net-zero roadmap acceleration by 5–8 years", "BRSR compliance", "Premium brand positioning in ESG indices", "Green procurement advantage", "Access to $130B+ global carbon market"] },
    { icon: "📜", t: "Regulatory Framework", items: ["Paris Agreement Article 6 — carbon markets", "India's CCTS 2023", "SEBI BRSR Core disclosure requirements", "VCS & Gold Standard certification", "MoEF&CC mangrove conservation policy"] },
    { icon: "🔮", t: "Market Outlook", items: ["Global voluntary carbon market: $2B → $50B by 2030", "Blue carbon premium: 20–40% over terrestrial", "India carbon market launch: 2026 target", "Net-zero pledges covering 90% of global GDP"] },
  ];
  return (
    <AmbientVideo src={MEDIA.seagrassVideo} opacity={0.07} overlay="rgba(4,15,31,0.85)" style={{ minHeight: "100vh" }}>
      <div className="section">
        <AnimDiv><div className="section-tag">Knowledge Hub</div></AnimDiv>
        <AnimDiv delay={100}><h2 className="section-title">What is <span className="accent">Blue Carbon?</span></h2></AnimDiv>
        <AnimDiv delay={200}><p className="section-sub">Blue carbon is carbon captured and stored by the world's ocean and coastal ecosystems — nature's most powerful carbon sinks.</p></AnimDiv>
        <div className="hub-grid">
          <AnimDiv><div className="hub-block featured"><div className="hub-icon">🌊</div><h3>Blue Carbon Explained</h3><p>Blue carbon refers to CO₂ removed from the atmosphere and stored in coastal and marine ecosystems. Mangroves, seagrasses, and tidal marshes are up to <strong style={{ color: "var(--teal)" }}>5× more efficient</strong> at sequestering carbon than terrestrial forests.</p>
            <ul className="hub-list"><li>1 hectare of mangrove stores 1,000+ tonnes of CO₂ per year</li><li>Blue carbon ecosystems cover &lt;2% of ocean but store 50%+ of marine carbon</li><li>India has 4,975 km² of mangrove cover — world's 3rd largest</li><li>Credit prices: $30–$120/tonne (projected $200+ by 2030)</li></ul>
          </div></AnimDiv>
          {blocks.map((b, i) => (
            <AnimDiv delay={i * 100} key={i}><div className="hub-block"><div className="hub-icon">{b.icon}</div><h3>{b.t}</h3><ul className="hub-list">{b.items.map((item, j) => <li key={j}>{item}</li>)}</ul></div></AnimDiv>
          ))}
        </div>
      </div>
    </AmbientVideo>
  );
}

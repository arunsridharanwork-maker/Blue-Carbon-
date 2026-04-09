import { useState } from "react";
import AnimDiv from "@/components/ui/AnimDiv";
import { SLIDES } from "@/lib/constants";

const DRIVE_URL = "https://drive.google.com/drive/folders/1fJv6bJSThHfHQb43QeM6Xzh9RCjWGrt1?usp=drive_link";

export default function Presentation() {
  const [slide, setSlide] = useState(0);
  const s = SLIDES[slide];
  return (
    <div className="section">
      <AnimDiv><div className="section-tag">Presentation</div></AnimDiv>
      <AnimDiv delay={100}><h2 className="section-title">Research <span className="accent">Presentation</span></h2></AnimDiv>
      <AnimDiv delay={200}><p className="section-sub">Interactive slide preview. Download the full PPTX from Google Drive.</p></AnimDiv>
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", marginTop: "2rem" }}>
        <div>{SLIDES.map((sl, i) => (
          <div key={i} onClick={() => setSlide(i)} style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 4, border: `1px solid ${slide === i ? "rgba(0,184,148,0.3)" : "transparent"}`, background: slide === i ? "rgba(0,184,148,0.08)" : "transparent", transition: "all 0.2s" }}>
            <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Slide {sl.num}</div>
            <div style={{ fontWeight: 500, fontSize: "0.85rem", lineHeight: 1.3 }}>{sl.title}</div>
          </div>
        ))}</div>
        <div>
          <div style={{ background: "linear-gradient(135deg,#041a35,#0a2e50)", borderRadius: 16, border: "1px solid var(--border)", aspectRatio: "16/9", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem", textAlign: "center", marginBottom: "1.5rem", position: "relative" }}>
            <div style={{ position: "absolute", top: "1rem", left: "1rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.3)" }}>Slide {s.num} / {SLIDES.length}</div>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{s.type === "cover" ? "🌊" : s.type === "concept" ? "🌿" : s.type === "method" ? "🔬" : "📊"}</div>
            <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 700, marginBottom: "0.75rem" }}>{s.title}</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem" }}>{s.sub}</p>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", justifyContent: "space-between" }}>
            <button className="btn-secondary" disabled={slide === 0} onClick={() => setSlide((s) => s - 1)} style={{ padding: "8px 20px" }}>← Prev</button>
            <div style={{ display: "flex", gap: 6 }}>{SLIDES.map((_, i) => <div key={i} onClick={() => setSlide(i)} style={{ width: slide === i ? 20 : 8, height: 8, borderRadius: 4, background: slide === i ? "var(--teal)" : "rgba(255,255,255,0.2)", cursor: "pointer", transition: "all 0.3s" }} />)}</div>
            <button className="btn-secondary" disabled={slide === SLIDES.length - 1} onClick={() => setSlide((s) => s + 1)} style={{ padding: "8px 20px" }}>Next →</button>
          </div>
          <div style={{ marginTop: "1.5rem" }}><a href={DRIVE_URL} target="_blank" rel="noreferrer"><button className="btn-primary" style={{ width: "100%", padding: "14px" }}>📥 Download Full Presentation</button></a></div>
        </div>
      </div>
    </div>
  );
}

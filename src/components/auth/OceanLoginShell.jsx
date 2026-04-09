import { useMemo } from "react";

const wavePath = "M0,64 C120,20 240,100 360,64 C480,28 600,100 720,64 C840,28 960,100 1080,64 C1200,28 1320,100 1440,64 L1440,120 L0,120 Z";

export default function OceanLoginShell({ children }) {
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 25; i++) {
      const size = Math.random() * 6 + 2;
      arr.push({ left: Math.random() * 100 + "%", bottom: -10 - Math.random() * 60 + "px", width: size + "px", height: size + "px", animationDuration: (Math.random() * 18 + 14) + "s", animationDelay: -(Math.random() * 20) + "s" });
    }
    return arr;
  }, []);

  const rays = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      arr.push({ left: (8 + i * 12) + "%", width: (2 + Math.random() * 4) + "px", opacity: 0.06 + Math.random() * 0.08, animationDuration: (6 + Math.random() * 6) + "s", animationDelay: -(Math.random() * 8) + "s" });
    }
    return arr;
  }, []);

  return (
    <div className="ocean-login">
      <div className="ocean-bg-scene" />
      <div className="ocean-light-rays">
        {rays.map((r, i) => <div key={i} className="light-ray" style={r} />)}
      </div>
      <div className="ocean-wave-layer ocean-wave-1">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d={wavePath} fill="rgba(0,184,148,0.3)" /></svg>
      </div>
      <div className="ocean-wave-layer ocean-wave-2">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,80 C160,40 320,100 480,60 C640,20 800,90 960,50 C1120,10 1280,80 1440,50 L1440,120 L0,120 Z" fill="rgba(0,120,180,0.2)" /></svg>
      </div>
      <div className="ocean-wave-layer ocean-wave-3">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,50 C200,80 400,30 600,70 C800,110 1000,40 1200,70 C1300,85 1400,55 1440,60 L1440,120 L0,120 Z" fill="rgba(0,90,140,0.15)" /></svg>
      </div>
      <div className="ocean-reef" />
      <div className="ocean-particles">
        {particles.map((p, i) => <div key={i} className="o-particle" style={p} />)}
      </div>
      <div className="ocean-card-wrap">{children}</div>
    </div>
  );
}

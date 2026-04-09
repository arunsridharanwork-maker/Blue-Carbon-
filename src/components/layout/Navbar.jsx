import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "knowledge", label: "Knowledge Hub" },
  { id: "dashboard", label: "Dashboard" }, { id: "feasibility", label: "Economic Feasibility" },
  { id: "reports", label: "Reports" }, { id: "company", label: "Company Data" }, { id: "emissions", label: "Emissions" },
  { id: "presentation", label: "Presentation" }, { id: "analysis", label: "Analysis" },
];

export default function Navbar({ page, setPage, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => setPage("home")}>
          <div className="logo-mark" />
          <div><span>Blue Carbon</span> Credit</div>
        </div>
        <div className="nav-links">
          {NAV_ITEMS.map((n) => (
            <button key={n.id} className={`nav-btn${page === n.id ? " active" : ""}`} onClick={() => setPage(n.id)}>{n.label}</button>
          ))}
          {onLogout && (
            <button className="nav-btn" onClick={onLogout} style={{ color: "#ff9a9a" }}>Sign Out</button>
          )}
        </div>
        <button className="nav-cta" onClick={() => setPage("dashboard")}>📊 Dashboard</button>
      </div>
    </nav>
  );
}

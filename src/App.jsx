import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AuthGate from "@/components/auth/AuthGate";
import OceanLoginShell from "@/components/auth/OceanLoginShell";
import Home from "@/pages/Home";
import About from "@/pages/About";
import KnowledgeHub from "@/pages/KnowledgeHub";
import Dashboard from "@/pages/Dashboard";
import Feasibility from "@/pages/Feasibility";
import Reports from "@/pages/Reports";
import CompanyData from "@/pages/CompanyData";
import Emissions from "@/pages/Emissions";
import Presentation from "@/pages/Presentation";
import Analysis from "@/pages/Analysis";
import { checkAuth, logout as apiLogout } from "@/lib/api";

const pages = {
  home: Home,
  about: About,
  knowledge: KnowledgeHub,
  dashboard: Dashboard,
  feasibility: Feasibility,
  reports: Reports,
  company: CompanyData,
  emissions: Emissions,
  presentation: Presentation,
  analysis: Analysis,
};

export default function App() {
  const [page, setPage] = useState("home");
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkAuth()
      .then((d) => setAuthenticated(!!d.authenticated))
      .catch(() => setAuthenticated(false))
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleLogout = async () => {
    try { await apiLogout(); } catch {}
    setAuthenticated(false);
  };

  if (checking) {
    return (
      <OceanLoginShell>
        <div className="ocean-card">
          <div className="ocean-welcome" style={{ WebkitTextFillColor: "rgba(220,245,255,0.95)", background: "none" }}>Blue Carbon Credit</div>
          <p className="ocean-tagline">Preparing your session beneath the surface…</p>
        </div>
      </OceanLoginShell>
    );
  }

  if (!authenticated) {
    return <AuthGate onVerified={() => setAuthenticated(true)} />;
  }

  const PageComponent = pages[page] || Home;

  return (
    <>
      <Navbar page={page} setPage={setPage} onLogout={handleLogout} />
      <main>
        {page === "home" ? <PageComponent setPage={setPage} /> : <PageComponent />}
      </main>
      <Footer />
    </>
  );
}

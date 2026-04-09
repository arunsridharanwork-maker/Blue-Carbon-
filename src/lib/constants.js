export const SECTOR_COLORS = ["#00b894","#1e88e5","#ffc107","#9c27b0","#ef5350","#ff9800","#26c6da","#66bb6a","#ff7675","#a29bfe"];

export const TT = { background: "#071a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#e8f4f8", backdropFilter: "blur(10px)" };

export const NPV_DATA = [
  { year: "Y1", npv: -500, cumulative: -500 }, { year: "Y2", npv: 200, cumulative: -300 },
  { year: "Y3", npv: 380, cumulative: 80 }, { year: "Y4", npv: 520, cumulative: 600 },
  { year: "Y5", npv: 680, cumulative: 1280 }, { year: "Y6", npv: 750, cumulative: 2030 },
  { year: "Y7", npv: 820, cumulative: 2850 }, { year: "Y8", npv: 890, cumulative: 3740 },
];

export const CREDIT_PRICE = [
  { year: "2020", price: 15 }, { year: "2021", price: 22 }, { year: "2022", price: 38 },
  { year: "2023", price: 52 }, { year: "2024", price: 71 }, { year: "2025e", price: 95 },
  { year: "2026e", price: 128 }, { year: "2027e", price: 165 }, { year: "2028e", price: 210 },
];

export const RADAR_DATA = [
  { metric: "NPV Score", A: 90, B: 65 }, { metric: "IRR", A: 85, B: 70 },
  { metric: "ESG Impact", A: 95, B: 80 }, { metric: "Market Ready", A: 78, B: 85 },
  { metric: "Carbon Offset", A: 88, B: 72 }, { metric: "Payback", A: 82, B: 68 },
];

export const SLIDES = [
  { num: 1, title: "Blue Carbon Credits", sub: "Corporate Adoption & Economic Feasibility Analysis", type: "cover" },
  { num: 2, title: "What is Blue Carbon?", sub: "Carbon sequestered in coastal & marine ecosystems", type: "concept" },
  { num: 3, title: "Research Objectives", sub: "Economic feasibility analysis for Indian corporates", type: "content" },
  { num: 4, title: "Methodology", sub: "NPV, IRR, Payback Period Analysis", type: "method" },
  { num: 5, title: "Key Findings", sub: "18 of 60 companies show high feasibility", type: "findings" },
  { num: 6, title: "Financial Analysis", sub: "Average IRR: 19.2% | Average NPV: ₹1,790 Cr", type: "analysis" },
  { num: 7, title: "Strategic Recommendations", sub: "Policy, investment, and ESG framework", type: "recommend" },
  { num: 8, title: "Conclusion", sub: "Blue Carbon as a strategic ESG asset class", type: "conclude" },
];

export const COUNTRY_CODES = [
  { code: "+91", name: "India", flag: "🇮🇳" }, { code: "+1", name: "USA", flag: "🇺🇸" },
  { code: "+44", name: "UK", flag: "🇬🇧" }, { code: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "+81", name: "Japan", flag: "🇯🇵" }, { code: "+49", name: "Germany", flag: "🇩🇪" },
  { code: "+33", name: "France", flag: "🇫🇷" }, { code: "+86", name: "China", flag: "🇨🇳" },
  { code: "+971", name: "UAE", flag: "🇦🇪" }, { code: "+65", name: "Singapore", flag: "🇸🇬" },
  { code: "+60", name: "Malaysia", flag: "🇲🇾" }, { code: "+966", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+82", name: "South Korea", flag: "🇰🇷" }, { code: "+55", name: "Brazil", flag: "🇧🇷" },
  { code: "+92", name: "Pakistan", flag: "🇵🇰" }, { code: "+880", name: "Bangladesh", flag: "🇧🇩" },
  { code: "+94", name: "Sri Lanka", flag: "🇱🇰" }, { code: "+977", name: "Nepal", flag: "🇳🇵" },
];

export const STATUS_COLOR = { "Highly Feasible": "green", Feasible: "blue", Moderate: "gold", Marginal: "red" };

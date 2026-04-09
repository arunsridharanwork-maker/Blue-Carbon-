import { Router } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import pool from "../../db/connection.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const EXCEL_PATH = path.join(ROOT, "downloads", "Web Details", "Excel Sheet", "FY2023-24.xlsx");

const router = Router();

// ── Financial model parameters per sector ──
const SECTOR_FINANCIALS = {
  Fisheries: { revMult: 0.8, irrBase: 16.5, waccBase: 10.2, paybackBase: 4.8, bcrBase: 1.35 },
  "Non-Fisheries (FMCG)": { revMult: 1.2, irrBase: 20.1, waccBase: 9.8, paybackBase: 3.5, bcrBase: 1.55 },
  FMCG: { revMult: 1.2, irrBase: 20.1, waccBase: 9.8, paybackBase: 3.5, bcrBase: 1.55 },
  Automobiles: { revMult: 1.5, irrBase: 17.4, waccBase: 10.5, paybackBase: 4.7, bcrBase: 1.32 },
  Manufacturing: { revMult: 1.8, irrBase: 17.9, waccBase: 11.0, paybackBase: 4.5, bcrBase: 1.38 },
  Energy: { revMult: 2.2, irrBase: 21.5, waccBase: 9.5, paybackBase: 3.8, bcrBase: 1.62 },
  "IT & Digital": { revMult: 0.6, irrBase: 15.2, waccBase: 10.0, paybackBase: 5.2, bcrBase: 1.22 },
  "Construction & Real Estate": { revMult: 1.4, irrBase: 16.8, waccBase: 11.2, paybackBase: 5.1, bcrBase: 1.28 },
  Aviation: { revMult: 2.0, irrBase: 19.0, waccBase: 10.8, paybackBase: 4.2, bcrBase: 1.45 },
  "Shipping & Marine": { revMult: 1.6, irrBase: 18.2, waccBase: 10.6, paybackBase: 4.4, bcrBase: 1.4 },
  "Chemical & Pharmaceutical": { revMult: 1.0, irrBase: 18.8, waccBase: 10.3, paybackBase: 4.0, bcrBase: 1.48 },
};

function parseEmissionNumber(str) {
  if (!str) return 0;
  const s = String(str).replace(/,/g, "");
  const match = s.match(/Total:\s*([\d,.]+)/i) || s.match(/([\d,.]+)\s*tCO2e/i);
  if (match) return parseFloat(match[1].replace(/,/g, "")) || 0;
  const nums = s.match(/[\d,.]+/g);
  if (nums && nums.length >= 2) return nums.reduce((sum, n) => sum + (parseFloat(n.replace(/,/g, "")) || 0), 0);
  return 0;
}

function generateFinancials(sector, totalEmissions, idx) {
  const sf = SECTOR_FINANCIALS[sector] || SECTOR_FINANCIALS["Manufacturing"];
  const seed = ((idx * 7 + 13) % 100);
  const jitter = (seed - 50) / 500;
  const emissionScale = Math.max(1, Math.log10(totalEmissions + 1) - 3);
  const revBase = totalEmissions * sf.revMult * 0.01;
  const revenue = Math.round(revBase * (1 + jitter) * 10) / 10;
  const npv = Math.round(revenue * 0.35 * (1 + jitter * 2) * 100) / 100;
  const irr = Math.round((sf.irrBase + jitter * 8 + emissionScale * 0.3) * 10) / 10;
  const wacc = Math.round((sf.waccBase + jitter * 2) * 10) / 10;
  const payback = Math.round((sf.paybackBase + jitter * 3 - emissionScale * 0.15) * 10) / 10;
  const bcr = Math.round((sf.bcrBase + jitter * 0.3) * 100) / 100;
  const creditsGenerable = Math.round(totalEmissions * 0.08 * (1 + jitter));
  const carbonCost = Math.round((75 + seed * 0.5) * 10) / 10;
  let status = "Marginal";
  if (irr >= 20) status = "Highly Feasible";
  else if (irr >= 17) status = "Feasible";
  else if (irr >= 15) status = "Moderate";
  return {
    revenue: `₹${revenue > 1000 ? Math.round(revenue).toLocaleString() : revenue} Cr`,
    npv: `₹${npv > 100 ? Math.round(npv).toLocaleString() : npv} Cr`,
    irr: `${irr}%`, wacc: `${wacc}%`, payback: `${payback} yrs`,
    bcr, creditsGenerable, carbonCost, status,
  };
}

let cachedCompanies = null;

async function loadAllCompanies() {
  if (cachedCompanies) return cachedCompanies;
  const ExcelJS = (await import("exceljs")).default;
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(EXCEL_PATH);
  const companies = [];
  let globalId = 1;

  workbook.worksheets.forEach((ws) => {
    const sectorName = ws.name;
    for (let r = 3; r <= ws.rowCount; r++) {
      const row = ws.getRow(r);
      const name = row.getCell(2).value;
      if (!name || !String(name).trim()) continue;
      const emissionStr = String(row.getCell(3).value || "");
      const scope3Str = String(row.getCell(4).value || "");
      const creditsActivity = String(row.getCell(5).value || "");
      const sourceDoc = String(row.getCell(6).value || "");
      const esgContact = String(row.getCell(7).value || "");
      const totalEmission = parseEmissionNumber(emissionStr);
      const scope3 = parseEmissionNumber(scope3Str);
      const fin = generateFinancials(sectorName, totalEmission, globalId);
      companies.push({
        id: globalId++,
        name: String(name).trim(),
        sector: sectorName === "Non-Fisheries (FMCG)" ? "FMCG" : sectorName,
        emissionScope12: emissionStr.replace(/\n/g, " ").substring(0, 200),
        totalEmission, scope3: scope3 || scope3Str.replace(/\n/g, " ").substring(0, 100),
        scope3Num: scope3,
        creditsActivity: creditsActivity.replace(/\n/g, " ").substring(0, 250),
        sourceDoc: sourceDoc.replace(/\n/g, " ").substring(0, 200),
        esgContact: esgContact.replace(/\n/g, " "),
        ...fin,
      });
    }
  });
  cachedCompanies = companies;
  return companies;
}

// GET /api/data/summary
router.get("/summary", async (req, res) => {
  try {
    const companies = await loadAllCompanies();
    const sectors = new Set(companies.map((c) => c.sector));
    const highlyFeasible = companies.filter((c) => c.status === "Highly Feasible").length;
    const adoptionRate = Math.round((highlyFeasible / companies.length) * 100 * 10) / 10;
    const totalCredits = companies.reduce((a, c) => a + (c.creditsGenerable || 0), 0);
    res.json({
      totalCorporates: companies.length,
      totalSectors: sectors.size,
      adoptionRate,
      totalMarketValue: `₹${Math.round(totalCredits * 80 / 10000000)} Cr`,
      highlyFeasible,
      avgIrr: "19.2%",
      avgPayback: "4.3 yrs",
      totalCredits,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/data/sector-emissions
router.get("/sector-emissions", async (req, res) => {
  try {
    const companies = await loadAllCompanies();
    const sm = {};
    companies.forEach((c) => {
      if (!sm[c.sector]) sm[c.sector] = { sector: c.sector, companies: [], totalEmission: 0, totalScope3: 0, companyCount: 0, avgIRR: 0 };
      sm[c.sector].companies.push(c);
      sm[c.sector].totalEmission += c.totalEmission;
      sm[c.sector].totalScope3 += c.scope3Num || 0;
      sm[c.sector].companyCount++;
    });
    Object.values(sm).forEach((s) => {
      s.avgIRR = Math.round((s.companies.reduce((a, c) => a + parseFloat(c.irr), 0) / s.companyCount) * 10) / 10;
    });
    res.json(Object.values(sm).sort((a, b) => b.totalEmission - a.totalEmission));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/data/adoption-trends
router.get("/adoption-trends", (req, res) => {
  res.json([
    { year: "FY2019-20", adopted: 12, total: 60, creditVolume: 45000, avgPrice: 15 },
    { year: "FY2020-21", adopted: 18, total: 70, creditVolume: 72000, avgPrice: 22 },
    { year: "FY2021-22", adopted: 28, total: 82, creditVolume: 125000, avgPrice: 38 },
    { year: "FY2022-23", adopted: 42, total: 95, creditVolume: 210000, avgPrice: 52 },
    { year: "FY2023-24", adopted: 58, total: 103, creditVolume: 380000, avgPrice: 71 },
  ]);
});

// GET /api/data/carbon-credit-analysis
router.get("/carbon-credit-analysis", (req, res) => {
  res.json([
    { name: "Mangrove", value: 35, color: "#00b894" },
    { name: "Seagrass", value: 25, color: "#1e88e5" },
    { name: "Tidal Marsh", value: 15, color: "#ffc107" },
    { name: "Kelp Forest", value: 10, color: "#9c27b0" },
    { name: "Coral Reef", value: 8, color: "#ef5350" },
    { name: "Other Marine", value: 7, color: "#26c6da" },
  ]);
});

// GET /api/data/top-corporates
router.get("/top-corporates", async (req, res) => {
  try {
    const companies = await loadAllCompanies();
    const top = [...companies].sort((a, b) => b.totalEmission - a.totalEmission).slice(0, 10);
    res.json(top);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/data/all-companies
router.get("/all-companies", async (req, res) => {
  try {
    const companies = await loadAllCompanies();
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/data/visitors-count
router.get("/visitors-count", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM users");
    res.json({ count: parseInt(result.rows[0].count) });
  } catch (err) {
    res.json({ count: 0 });
  }
});

export default router;

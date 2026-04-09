import { Router } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const DL_DIR = path.join(ROOT, "downloads");
const REPORTS_BASE = path.join(DL_DIR, "Web Details");
const DRIVE_URL = "https://drive.google.com/drive/folders/1fJv6bJSThHfHQb43QeM6Xzh9RCjWGrt1?usp=drive_link";

const router = Router();

// GET /api/downloads/list
router.get("/list", (req, res) => {
  res.json([
    { id: "excel-analysis", name: "Blue Carbon Analysis (Excel)", type: "xlsx", description: "Complete financial analysis of 103 companies", url: DRIVE_URL, icon: "📊" },
    { id: "excel-fy2024", name: "FY2023-24 Emission Data (Excel)", type: "xlsx", description: "Sector-wise emission data from annual reports", url: DRIVE_URL, icon: "📈" },
    { id: "pptx-research", name: "Research Presentation (PPTX)", type: "pptx", description: "MBA research presentation on blue carbon credits", url: DRIVE_URL, icon: "📑" },
    { id: "pdf-proposal", name: "Research Proposal (PDF)", type: "pdf", description: "Full research proposal document", url: DRIVE_URL, icon: "📄" },
    { id: "reports-all", name: "All Annual Reports (PDFs)", type: "zip", description: "Company annual reports across 10 sectors", url: DRIVE_URL, icon: "📁" },
    { id: "brsr-reports", name: "BRSR Compliance Reports", type: "pdf", description: "Business Responsibility and Sustainability reports", url: DRIVE_URL, icon: "🏛️" },
  ]);
});

// POST /api/downloads/generate-excel
router.post("/generate-excel", (req, res) => {
  res.json({ success: true, url: DRIVE_URL });
});

// POST /api/downloads/generate-report
router.post("/generate-report", (req, res) => {
  res.json({ success: true, url: DRIVE_URL });
});

// Scan local PDF reports
function collectPDFs(dirPath, basePath) {
  basePath = basePath || dirPath;
  let pdfs = [];
  if (!fs.existsSync(dirPath)) return pdfs;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) pdfs = pdfs.concat(collectPDFs(fullPath, basePath));
    else if (entry.name.toLowerCase().endsWith(".pdf")) {
      pdfs.push({ name: entry.name, fullPath, relativePath: path.relative(basePath, fullPath) });
    }
  }
  return pdfs;
}

// GET /api/downloads/local-reports
router.get("/local-reports", (req, res) => {
  const reports = [];
  let id = 1;
  const files = collectPDFs(REPORTS_BASE);
  for (const file of files) {
    const stats = fs.statSync(file.fullPath);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(1);
    const parts = file.relativePath.split(path.sep);
    let sector = "Uncategorized";
    if (parts.length > 1) {
      sector = parts[0].toLowerCase().includes("company annual report") ? (parts[1] || "Uncategorized") : parts[0];
    }
    const yearMatch = file.name.match(/20\d{2}[-/ ]?\d{0,2}/);
    reports.push({
      id: id++, name: file.name.replace(/\.pdf$/i, ""), sector,
      size: `${sizeMB} MB`, year: yearMatch ? yearMatch[0] : "N/A",
      fileName: file.name, relativePath: file.relativePath, fullPath: file.fullPath,
    });
  }
  res.json(reports.sort((a, b) => a.sector.localeCompare(b.sector)));
});

// GET /api/downloads/report-file/:reportId
router.get("/report-file/:reportId", (req, res) => {
  const reports = [];
  let id = 1;
  const files = collectPDFs(REPORTS_BASE);
  for (const file of files) {
    const stats = fs.statSync(file.fullPath);
    reports.push({ id: id++, fullPath: file.fullPath, fileName: file.name });
  }
  const report = reports.find((r) => r.id === parseInt(req.params.reportId));
  if (!report) return res.status(404).json({ error: "Report not found" });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${report.fileName}"`);
  res.sendFile(report.fullPath);
});

// Static file downloads
router.get("/file/:fileId", (req, res) => {
  const fileMap = {
    proposal: { file: "blue_carbon_proposal.pdf", mime: "application/pdf", name: "Blue_Carbon_Proposal.pdf" },
    presentation: { file: "blue_carbon_presentation.pptx", mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation", name: "Blue_Carbon_Presentation.pptx" },
    excel: { file: "blue_carbon_analysis.xlsx", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", name: "Blue_Carbon_Analysis.xlsx" },
  };
  const info = fileMap[req.params.fileId];
  if (!info) return res.status(404).json({ error: "File not found" });
  const fp = path.join(DL_DIR, info.file);
  if (!fs.existsSync(fp)) return res.status(404).json({ error: "File not yet generated" });
  res.setHeader("Content-Type", info.mime);
  const disposition = req.query.inline ? "inline" : "attachment";
  res.setHeader("Content-Disposition", `${disposition}; filename="${info.name}"`);
  res.sendFile(fp);
});

export default router;

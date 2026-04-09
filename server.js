import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import helmet from "helmet";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import authRoutes from "./server/routes/auth.js";
import dataRoutes from "./server/routes/data.js";
import reportsRoutes from "./server/routes/reports.js";
import downloadsRoutes from "./server/routes/downloads.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Security
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(cors({ origin: true, credentials: true }));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || "bcc-session-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 7 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: "lax" },
  })
);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/reports", reportsRoutes);
app.use("/api/downloads", downloadsRoutes);

// Serve Vite build in production
const distPath = path.join(__dirname, "dist");
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Start server
app.listen(PORT, () => {
  console.log("🌊 Blue Carbon Credit Server v2");
  console.log("─────────────────────────────────");
  console.log(`✓ API server:  http://localhost:${PORT}`);
  console.log(`✓ Database:    PostgreSQL (bluecarbon)`);
  console.log(`✓ SMTP:        ${process.env.SMTP_USER || "not configured"}`);
  console.log("─────────────────────────────────");
});

export default app;

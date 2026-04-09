import { Router } from "express";
import rateLimit from "express-rate-limit";
import pool from "../../db/connection.js";
import { generateOtp, storeOtp, verifyStoredOtp, removeOtp } from "../lib/otp-store.js";
import { sendOtpEmail, sendVisitorNotify, sendVerifiedNotify } from "../lib/email.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { error: "Too many attempts. Please try again after 15 minutes." },
});

// POST /api/auth/send-otp
router.post("/send-otp", authLimiter, async (req, res) => {
  const { username, email, contact } = req.body;
  if (!username || !String(username).trim()) return res.status(400).json({ error: "Username is required" });
  if (!email || !String(email).includes("@")) return res.status(400).json({ error: "A valid email is required" });
  if (!contact || !String(contact).trim()) return res.status(400).json({ error: "Contact number is required" });

  const otp = generateOtp();
  const now = new Date();
  const visitDate = now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "long", year: "numeric" });
  const visitTime = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });

  const uTrim = String(username).trim();
  const eTrim = String(email).trim();
  const cTrim = String(contact).trim();

  storeOtp(req.sessionID, { otp, username: uTrim, email: eTrim, contact: cTrim, visitDate, visitTime });
  req.session.step = "otp";

  try {
    await sendOtpEmail(eTrim, uTrim, otp);
  } catch (err) {
    console.error("OTP email error:", err.message);
    removeOtp(req.sessionID);
    req.session.step = undefined;
    return res.status(500).json({ error: "Unable to send verification email. Please retry." });
  }

  // Non-blocking developer notification
  sendVisitorNotify(uTrim, eTrim, cTrim, visitDate, visitTime).catch((e) => console.error("Notify error:", e.message));

  res.json({ success: true, message: `Verification code sent to ${eTrim}. Check your inbox.` });
});

// POST /api/auth/verify-otp
router.post("/verify-otp", authLimiter, async (req, res) => {
  if (req.session.step !== "otp") return res.status(403).json({ error: "Request a verification code first" });

  const { otp } = req.body;
  const stored = verifyStoredOtp(req.sessionID, otp);
  if (!stored) return res.status(401).json({ error: "Invalid or expired verification code" });

  req.session.authenticated = true;
  req.session.userName = stored.username;
  req.session.userEmail = stored.email;
  delete req.session.step;

  // Upsert user in PostgreSQL
  try {
    await pool.query(
      `INSERT INTO users (username, email, contact, visit_date, visit_time)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE SET
         username = EXCLUDED.username,
         contact = EXCLUDED.contact,
         visit_date = EXCLUDED.visit_date,
         visit_time = EXCLUDED.visit_time,
         updated_at = NOW()`,
      [stored.username, stored.email, stored.contact, stored.visitDate, stored.visitTime]
    );
  } catch (err) {
    console.error("DB upsert error:", err.message);
  }

  sendVerifiedNotify(stored.username, stored.email, stored.contact, stored.visitDate, stored.visitTime).catch((e) => console.error("Verified notify error:", e.message));

  res.json({ success: true });
});

// GET /api/auth/me
router.get("/me", (req, res) => {
  if (req.session.authenticated) {
    res.json({ authenticated: true, username: req.session.userName, email: req.session.userEmail });
  } else {
    res.json({ authenticated: false });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

export default router;

import { useState } from "react";
import OceanLoginShell from "./OceanLoginShell";
import { sendOtp, verifyOtp } from "@/lib/api";
import { COUNTRY_CODES } from "@/lib/constants";

export default function AuthGate({ onVerified }) {
  const [mode, setMode] = useState("welcome");
  const [form, setForm] = useState({ username: "", email: "", countryCode: "+91", phone: "", otp: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const update = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const fullContact = form.countryCode + " " + form.phone;

  const handleSend = async () => {
    setBusy(true); setErr(""); setMsg("");
    try {
      const data = await sendOtp({ username: form.username.trim(), email: form.email.trim(), contact: fullContact.trim() });
      setMode("otp");
      setMsg(data.message || "Check your email for the verification code.");
    } catch (e) {
      setErr(e.message || "Could not send code");
    }
    setBusy(false);
  };

  const handleVerify = async () => {
    setBusy(true); setErr(""); setMsg("");
    try {
      await verifyOtp({ otp: form.otp });
      onVerified();
    } catch (e) {
      setErr(e.message || "Verification failed");
    }
    setBusy(false);
  };

  return (
    <OceanLoginShell>
      <div className="ocean-card fade-in">
        <div className="ocean-logo-area">
          <div className="ocean-logo-circle"><span>🐢</span></div>
          <div className="ocean-logo-text"><strong>Blue Carbon</strong> Credit</div>
        </div>
        <div className="step-indicator">
          <div className={`step-dot ${mode === "welcome" ? "active" : "done"}`} />
          <div className={`step-dot ${mode === "otp" ? "active" : ""}`} />
        </div>
        <div className="ocean-welcome">
          <span className="ocean-wave-icon">🌊</span>
          {mode === "welcome" ? "Welcome Aboard" : "Almost There"}
        </div>
        <p className="ocean-tagline">
          {mode === "welcome"
            ? "Dive into the Blue Carbon Credit platform. Enter your details below — we'll send a verification code to your email."
            : "Enter the 6-digit verification code we sent to your email."}
        </p>

        {mode === "welcome" && (
          <div className="auth-grid">
            <div>
              <div className="ocean-label"><span className="ocean-label-icon">👤</span>Username</div>
              <div className="auth-input-wrap">
                <input className="auth-input" placeholder="Enter your name" value={form.username} onChange={(e) => update("username", e.target.value)} />
                <div className="input-glow" />
              </div>
            </div>
            <div>
              <div className="ocean-label"><span className="ocean-label-icon">📧</span>Email ID</div>
              <div className="auth-input-wrap">
                <input className="auth-input" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
                <div className="input-glow" />
              </div>
            </div>
            <div>
              <div className="ocean-label"><span className="ocean-label-icon">📱</span>Contact Number</div>
              <div className="phone-row">
                <select className="country-select" value={form.countryCode} onChange={(e) => update("countryCode", e.target.value)}>
                  {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code} {c.name}</option>)}
                </select>
                <div className="auth-input-wrap" style={{ flex: 1 }}>
                  <input className="auth-input" type="tel" inputMode="numeric" placeholder="Enter your number" value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/[^\d]/g, ""))} />
                  <div className="input-glow" />
                </div>
              </div>
            </div>
            <button className="ocean-btn" onClick={handleSend} disabled={busy || !form.username.trim() || !form.email.includes("@") || form.phone.length < 6}>
              {busy ? "🔄 Sending code..." : "🌊 Send Verification Code"}
            </button>
          </div>
        )}

        {mode === "otp" && (
          <div className="auth-grid fade-in">
            <div>
              <div className="ocean-label"><span className="ocean-label-icon">🔐</span>Verification Code</div>
              <input className="otp-input-big" inputMode="numeric" placeholder="• • • • • •" maxLength={6} value={form.otp} onChange={(e) => update("otp", e.target.value.replace(/\D/g, ""))} />
            </div>
            <p className="ocean-otp-hint">Code expires in 5 minutes. Sent to <strong style={{ color: "#00dcc8" }}>{form.email}</strong></p>
            <button className="ocean-btn" onClick={handleVerify} disabled={busy || form.otp.length < 6}>
              {busy ? "🔄 Verifying..." : "🐢 Verify & Dive In"}
            </button>
            <button className="ocean-btn-secondary" onClick={() => { setMode("welcome"); setMsg(""); setErr(""); setForm((s) => ({ ...s, otp: "" })); }}>← Edit details</button>
          </div>
        )}

        {msg && <div className="auth-ok">✅ {msg}</div>}
        {err && <div className="auth-error">⚠️ {err}</div>}
      </div>
    </OceanLoginShell>
  );
}

import nodemailer from "nodemailer";

const SMTP_USER = process.env.SMTP_USER || "bluecarboncredit@gmail.com";
const SMTP_PASS = process.env.SMTP_PASS || "";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: SMTP_USER, pass: SMTP_PASS },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function getOtpEmailHtml(name, otp) {
  return `<div style="font-family:'Segoe UI',Arial,sans-serif;max-width:500px;margin:0 auto;background:#020d1f;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);">
  <div style="background:linear-gradient(135deg,#00b894,#1565c0);padding:32px;text-align:center;">
    <div style="font-size:36px;margin-bottom:8px;">🐢</div>
    <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">Blue Carbon Credit</h1>
    <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Verification Code</p>
  </div>
  <div style="padding:32px;color:#e8f4f8;">
    <p style="margin:0 0 16px;font-size:15px;">Hello <strong>${esc(name)}</strong>,</p>
    <p style="margin:0 0 24px;font-size:14px;color:#7da9be;">Use the following code to complete your verification:</p>
    <div style="text-align:center;margin:24px 0;">
      <div style="display:inline-block;font-size:36px;font-weight:800;letter-spacing:12px;color:#00b894;background:rgba(0,184,148,0.1);padding:16px 32px;border-radius:12px;border:1px solid rgba(0,184,148,0.2);">${esc(otp)}</div>
    </div>
    <p style="margin:24px 0 0;font-size:13px;color:#7da9be;text-align:center;">This code expires in <strong style="color:#00b894;">5 minutes</strong>.</p>
    <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:24px 0;">
    <p style="margin:0;font-size:12px;color:#5a8a9e;text-align:center;">If you did not request this code, please ignore this email.</p>
  </div></div>`;
}

export function getVisitorNotifyHtml(name, email, contact, visitDate, visitTime) {
  return `<div style="font-family:'Segoe UI',Arial,sans-serif;max-width:540px;margin:0 auto;background:#020d1f;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);">
  <div style="background:linear-gradient(135deg,#00b894,#1565c0);padding:24px;">
    <div style="font-size:28px;margin-bottom:6px;">🌊</div>
    <h2 style="margin:0;color:#fff;font-size:18px;">Visitor Login Request – Blue Carbon Credit</h2>
  </div>
  <div style="padding:24px;color:#e8f4f8;">
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:12px 0;color:#7da9be;width:140px;font-size:13px;">👤 Username</td><td style="padding:12px 0;font-size:14px;font-weight:600;">${esc(name)}</td></tr>
      <tr><td style="padding:12px 0;color:#7da9be;font-size:13px;border-top:1px solid rgba(255,255,255,0.08);">📧 Email</td><td style="padding:12px 0;font-size:14px;border-top:1px solid rgba(255,255,255,0.08);">${esc(email)}</td></tr>
      <tr><td style="padding:12px 0;color:#7da9be;font-size:13px;border-top:1px solid rgba(255,255,255,0.08);">📱 Contact</td><td style="padding:12px 0;font-size:14px;border-top:1px solid rgba(255,255,255,0.08);">${esc(contact)}</td></tr>
      <tr><td style="padding:12px 0;color:#7da9be;font-size:13px;border-top:1px solid rgba(255,255,255,0.08);">📅 Date</td><td style="padding:12px 0;font-size:14px;border-top:1px solid rgba(255,255,255,0.08);">${esc(visitDate)}</td></tr>
      <tr><td style="padding:12px 0;color:#7da9be;font-size:13px;border-top:1px solid rgba(255,255,255,0.08);">⏰ Time</td><td style="padding:12px 0;font-size:14px;border-top:1px solid rgba(255,255,255,0.08);">${esc(visitTime)}</td></tr>
    </table>
  </div></div>`;
}

export async function sendOtpEmail(email, name, otp) {
  await transporter.sendMail({
    from: `"Blue Carbon Credit" <${SMTP_USER}>`,
    to: email,
    subject: "Your Verification Code - Blue Carbon Credit",
    html: getOtpEmailHtml(name, otp),
  });
}

export async function sendVisitorNotify(name, email, contact, visitDate, visitTime) {
  const devEmail = process.env.DEVELOPER_EMAIL || SMTP_USER;
  await transporter.sendMail({
    from: `"Blue Carbon Credit" <${SMTP_USER}>`,
    to: devEmail,
    subject: `[BCC] Visitor login – ${name}`,
    html: getVisitorNotifyHtml(name, email, contact, visitDate, visitTime),
  });
}

export async function sendVerifiedNotify(name, email, contact, visitDate, visitTime) {
  const devEmail = process.env.DEVELOPER_EMAIL || SMTP_USER;
  await transporter.sendMail({
    from: `"Blue Carbon Credit" <${SMTP_USER}>`,
    to: devEmail,
    subject: `[BCC] Verified access – ${name}`,
    html: getVisitorNotifyHtml(name, email, contact, visitDate, visitTime),
  });
}

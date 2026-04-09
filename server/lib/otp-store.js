// In-memory OTP store
const otpStore = new Map();

export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function storeOtp(sessionId, { otp, username, email, contact, visitDate, visitTime }) {
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
  otpStore.set(sessionId, { otp, username, email, contact, visitDate, visitTime, expiresAt });
  console.log(`[OTP] Code for ${email}: ${otp}`);
}

export function verifyStoredOtp(sessionId, inputOtp) {
  const stored = otpStore.get(sessionId);
  if (!stored) return null;
  if (Date.now() > stored.expiresAt) {
    otpStore.delete(sessionId);
    return null;
  }
  if (String(stored.otp) !== String(inputOtp).trim()) {
    return null;
  }
  otpStore.delete(sessionId);
  return stored;
}

export function removeOtp(sessionId) {
  otpStore.delete(sessionId);
}

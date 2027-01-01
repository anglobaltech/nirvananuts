import crypto from "crypto";

export const RESET_COLLECTION = "passwordResets";
export const MAX_OTP_ATTEMPTS = 5;

export function normalizeEmail(raw) {
  return typeof raw === "string" ? raw.trim().toLowerCase() : "";
}

export function sha256(value) {
  return crypto.createHash("sha256").update(String(value)).digest("hex");
}

export function safeHexEquals(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  try {
    return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

export function getResetDocRef(adminDb, cleanEmail) {
  return adminDb.collection(RESET_COLLECTION).doc(sha256(cleanEmail));
}

import crypto from "crypto";
import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";
import {
  getResetDocRef,
  MAX_OTP_ATTEMPTS,
  normalizeEmail,
  safeHexEquals,
  sha256,
} from "@/lib/passwordResetStore";

export async function POST(request) {
  try {
    if (!adminDb) {
      return NextResponse.json(
        { error: "Firebase Admin SDK is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const cleanEmail = normalizeEmail(body?.email);
    const otp = typeof body?.otp === "string" ? body.otp.trim() : "";

    if (!cleanEmail || !otp) {
      return NextResponse.json(
        { error: "Email and OTP are required." },
        { status: 400 }
      );
    }

    const docRef = getResetDocRef(adminDb, cleanEmail);
    const snap = await docRef.get();

    if (!snap.exists) {
      return NextResponse.json(
        { error: "No active OTP request found. Please request a new OTP." },
        { status: 400 }
      );
    }

    const record = snap.data();
    if (!record?.otpHash || Date.now() > (record.expiresAt || 0)) {
      await docRef.delete().catch(() => {});
      return NextResponse.json(
        { error: "OTP has expired. Please request a new OTP." },
        { status: 400 }
      );
    }

    if ((record.attempts || 0) >= MAX_OTP_ATTEMPTS) {
      await docRef.delete().catch(() => {});
      return NextResponse.json(
        { error: "Too many failed OTP attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    const incomingHash = sha256(otp);
    if (!safeHexEquals(incomingHash, record.otpHash)) {
      await docRef.update({ attempts: (record.attempts || 0) + 1 });
      return NextResponse.json(
        { error: "Invalid OTP. Please try again." },
        { status: 400 }
      );
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    await docRef.update({
      otpHash: null,
      resetTokenHash: sha256(resetToken),
      expiresAt: Date.now() + 10 * 60 * 1000,
      updatedAt: Date.now(),
    });

    return NextResponse.json({ success: true, resetToken }, { status: 200 });
  } catch (error) {
    console.error("Verify reset OTP error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to verify OTP" },
      { status: 500 }
    );
  }
}

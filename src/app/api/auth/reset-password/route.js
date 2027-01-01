import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import {
  getResetDocRef,
  normalizeEmail,
  safeHexEquals,
  sha256,
} from "@/lib/passwordResetStore";

export async function POST(request) {
  try {
    if (!adminAuth || !adminDb) {
      return NextResponse.json(
        {
          error:
            "Firebase Admin SDK is not configured. Missing FIREBASE_PRIVATE_KEY in .env.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const cleanEmail = normalizeEmail(body?.email);
    const resetToken =
      typeof body?.resetToken === "string" ? body.resetToken.trim() : "";
    const newPassword =
      typeof body?.newPassword === "string" ? body.newPassword : "";

    if (!cleanEmail || !resetToken || !newPassword) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const docRef = getResetDocRef(adminDb, cleanEmail);
    const snap = await docRef.get();

    if (!snap.exists) {
      return NextResponse.json(
        { error: "Invalid or expired reset session. Please restart OTP verification." },
        { status: 401 }
      );
    }

    const record = snap.data();
    if (!record?.resetTokenHash || Date.now() > (record.expiresAt || 0)) {
      await docRef.delete().catch(() => {});
      return NextResponse.json(
        { error: "Reset session expired. Please request a new OTP." },
        { status: 401 }
      );
    }

    if (!safeHexEquals(sha256(resetToken), record.resetTokenHash)) {
      return NextResponse.json(
        { error: "Unauthorized password reset request." },
        { status: 401 }
      );
    }

    const userRecord = await adminAuth.getUserByEmail(cleanEmail);
    await adminAuth.updateUser(userRecord.uid, {
      password: newPassword,
    });

    await docRef.delete().catch(() => {});

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Password reset error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to reset password" },
      { status: 500 }
    );
  }
}

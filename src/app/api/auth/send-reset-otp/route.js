import crypto from "crypto";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import {
  getResetDocRef,
  normalizeEmail,
  sha256,
} from "@/lib/passwordResetStore";

export async function POST(request) {
  try {
    if (!adminAuth || !adminDb) {
      return NextResponse.json(
        { error: "Firebase Admin SDK is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const cleanEmail = normalizeEmail(body?.email);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    try {
      await adminAuth.getUserByEmail(cleanEmail);
    } catch (err) {
      if (err?.code === "auth/user-not-found") {
        return NextResponse.json(
          { error: "No account found with this email" },
          { status: 404 }
        );
      }
      throw err;
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { error: "Email service credentials are missing on the server." },
        { status: 500 }
      );
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const expiresAt = Date.now() + 10 * 60 * 1000;

    await getResetDocRef(adminDb, cleanEmail).set({
      email: cleanEmail,
      otpHash: sha256(otp),
      resetTokenHash: null,
      attempts: 0,
      expiresAt,
      updatedAt: Date.now(),
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Nirvana Nuts" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: "Your Password Reset OTP",
      html: `
        <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
          <h2 style="color: #8B5E3C;">Password Reset Request</h2>
          <p>Your One-Time Password (OTP) for resetting your Nirvana Nuts account is:</p>
          <h1 style="font-size: 32px; letter-spacing: 5px; color: #2D1B0D; background: #F4EDE4; padding: 10px; border-radius: 8px; display: inline-block;">${otp}</h1>
          <p style="color: #666; margin-top: 20px;">This code expires in 10 minutes. If you did not request this, please ignore this email.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Send reset OTP error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send OTP" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/verifyAdminRequest";

export async function POST(req) {
  try {
    const authResult = await verifyAdminRequest(req);
    if (authResult.errorResponse) return authResult.errorResponse;

    const { adminAuth, adminDb } = authResult;
    const { uid, name, email } = await req.json();

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!uid || !cleanName || !cleanEmail) {
      return NextResponse.json(
        { error: "UID, name, and email are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const targetRef = adminDb.collection("users").doc(uid);
    const targetSnap = await targetRef.get();
    if (!targetSnap.exists || targetSnap.data()?.role !== "admin") {
      return NextResponse.json(
        { error: "Admin record not found." },
        { status: 404 }
      );
    }

    await adminAuth.updateUser(uid, {
      email: cleanEmail,
      displayName: cleanName,
    });

    await targetRef.update({
      name: cleanName,
      email: cleanEmail,
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Admin updated in Auth and Firestore",
    });
  } catch (error) {
    console.error("UPDATE ADMIN ERROR:", error);
    const status =
      error?.code === "auth/email-already-exists" ||
      error?.code === "auth/invalid-email"
        ? 400
        : 500;
    const message =
      error?.code === "auth/email-already-exists"
        ? "That email address is already used by another account."
        : error?.message || "Failed to update admin";
    return NextResponse.json({ error: message }, { status });
  }
}

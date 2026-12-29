import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    if (!adminAuth || !adminDb) {
      return NextResponse.json(
        { error: "Firebase Admin SDK is not configured on the server." },
        { status: 500 }
      );
    }

    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized request" }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(token);
    const callerSnap = await adminDb.collection("users").doc(decoded.uid).get();
    if (!callerSnap.exists || callerSnap.data()?.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const { uid } = await req.json();

    if (!uid) {
      return NextResponse.json(
        { error: "UID missing" },
        { status: 400 }
      );
    }

    if (uid === decoded.uid) {
      return NextResponse.json(
        { error: "Cannot delete your own admin account while signed in." },
        { status: 400 }
      );
    }

    try {
      await adminAuth.getUser(uid);
      await adminAuth.deleteUser(uid);
    } catch {
      // User not found in Auth, continue deleting Firestore record
    }

    await adminDb.collection("users").doc(uid).delete();

    return NextResponse.json({
      success: true,
      message: "Admin deleted from Auth + Firestore",
    });
  } catch (error) {
    console.error("DELETE ADMIN ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Failed to delete admin" },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/verifyAdminRequest";

export async function POST(req) {
  try {
    const authResult = await verifyAdminRequest(req);
    if (authResult.errorResponse) return authResult.errorResponse;

    const { uid: callerUid, adminAuth, adminDb } = authResult;
    const { uid } = await req.json();

    if (!uid) {
      return NextResponse.json({ error: "UID missing" }, { status: 400 });
    }

    if (uid === callerUid) {
      return NextResponse.json(
        { error: "Cannot delete your own admin account while signed in." },
        { status: 400 }
      );
    }

    try {
      await adminAuth.getUser(uid);
      await adminAuth.deleteUser(uid);
    } catch (err) {
      if (err?.code !== "auth/user-not-found") {
        throw err;
      }
    }

    await adminDb.collection("users").doc(uid).delete();

    return NextResponse.json({
      success: true,
      message: "Admin deleted from Auth + Firestore",
    });
  } catch (error) {
    console.error("DELETE ADMIN ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to delete admin" },
      { status: 500 }
    );
  }
}

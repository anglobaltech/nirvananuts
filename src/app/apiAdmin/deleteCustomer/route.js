import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/verifyAdminRequest";

export async function POST(req) {
  try {
    const authResult = await verifyAdminRequest(req);
    if (authResult.errorResponse) return authResult.errorResponse;

    const { uid: callerUid, adminAuth, adminDb } = authResult;
    const { uid } = await req.json();

    if (!uid) {
      return NextResponse.json({ error: "Customer UID is missing" }, { status: 400 });
    }

    if (uid === callerUid) {
      return NextResponse.json(
        { error: "Cannot delete your currently signed-in account." },
        { status: 400 }
      );
    }

    const targetSnap = await adminDb.collection("users").doc(uid).get();
    if (targetSnap.exists && targetSnap.data()?.role === "admin") {
      return NextResponse.json(
        { error: "Cannot delete an admin account from customer management." },
        { status: 403 }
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
      message: "Customer deleted from Auth and Firestore",
    });
  } catch (error) {
    console.error("DELETE CUSTOMER ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to delete customer" },
      { status: 500 }
    );
  }
}

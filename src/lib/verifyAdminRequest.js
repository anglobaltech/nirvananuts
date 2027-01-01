import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

/**
 * Verifies the Firebase ID token from the Authorization Bearer header
 * and confirms the caller holds role === "admin" in Firestore `users`.
 */
export async function verifyAdminRequest(req) {
  if (!adminAuth || !adminDb) {
    return {
      errorResponse: NextResponse.json(
        { error: "Firebase Admin SDK is not configured on the server." },
        { status: 500 }
      ),
    };
  }

  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
  if (!token) {
    return {
      errorResponse: NextResponse.json(
        { error: "Unauthorized request" },
        { status: 401 }
      ),
    };
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const callerSnap = await adminDb.collection("users").doc(decoded.uid).get();

    if (!callerSnap.exists || callerSnap.data()?.role !== "admin") {
      return {
        errorResponse: NextResponse.json(
          { error: "Admin access required" },
          { status: 403 }
        ),
      };
    }

    return { uid: decoded.uid, adminAuth, adminDb };
  } catch (error) {
    return {
      errorResponse: NextResponse.json(
        { error: error?.message || "Invalid or expired session token" },
        { status: 401 }
      ),
    };
  }
}

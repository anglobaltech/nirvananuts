"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "./component/AdminLayout";
import AuthContextProvider, { useAuth } from "../../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import "react-toastify/dist/ReactToastify.css";

const CircularProgress = dynamic(
  () => import("@heroui/react").then((mod) => mod.CircularProgress),
  { ssr: false }
);

export default function AdminAuthShell({ children }) {
  return (
    <div>
      <AuthContextProvider>
        <AdminChecking>{children}</AdminChecking>
      </AuthContextProvider>
    </div>
  );
}

function AdminChecking({ children }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [roleStatus, setRoleStatus] = useState("checking"); // "checking" | "admin" | "denied"

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      setRoleStatus("denied");
      router.replace("/login?redirect=/admin");
      return;
    }

    let cancelled = false;
    setRoleStatus("checking");

    const verifyAdminRole = async () => {
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (cancelled) return;
        if (snap.exists() && snap.data().role === "admin") {
          setRoleStatus("admin");
        } else {
          setRoleStatus("denied");
          router.replace("/customer");
        }
      } catch (err) {
        console.error("Admin verification error:", err);
        if (!cancelled) {
          setRoleStatus("denied");
          router.replace("/");
        }
      }
    };

    verifyAdminRole();

    return () => {
      cancelled = true;
    };
  }, [user, isLoading, router]);

  if (isLoading || (user && roleStatus === "checking")) {
    return (
      <div className="h-screen w-screen bg-[#FAF6F0] flex flex-col justify-center items-center gap-3 text-[#2D1B16]">
        <CircularProgress aria-label="Loading..." color="warning" />
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#75665D]">
          Verifying Admin Access
        </p>
      </div>
    );
  }

  if (!user || roleStatus !== "admin") {
    return (
      <div className="h-screen w-screen bg-[#FAF6F0] flex justify-center items-center px-4">
        <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-8 text-center max-w-sm w-full shadow-sm">
          <h1 className="text-lg font-bold text-[#2D1B16] mb-2">
            {!user ? "Please Login First" : "Admin Access Required"}
          </h1>
          <p className="text-sm text-[#6E5A4F] mb-5">
            {!user
              ? "Redirecting to the Nirvana Nuts sign-in portal..."
              : "This account does not have administrator privileges."}
          </p>
          <Link
            href={!user ? "/login" : "/"}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#8B3516] text-white text-xs font-semibold hover:bg-[#6E2810] transition-colors"
          >
            {!user ? "Go to Login" : "Back to Storefront"}
          </Link>
        </div>
      </div>
    );
  }

  return <AdminLayout>{children}</AdminLayout>;
}

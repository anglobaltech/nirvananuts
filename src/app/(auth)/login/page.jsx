"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../../contexts/AuthContext";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";

export default function Page() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      const cleanEmail = email.trim().toLowerCase();

      await signInWithEmailAndPassword(auth, cleanEmail, password);

      toast.success("Login successful");
    } catch (error) {
      if (error.code === "auth/invalid-email") {
        toast.error("Invalid email format");
      } else if (error.code === "auth/too-many-requests") {
        toast.error("Too many attempts. Please try again later or reset your password.");
      } else if (error.code === "auth/user-disabled") {
        toast.error("This account has been disabled.");
      } else if (error.code === "auth/user-not-found") {
        toast.error("User not found. Please create an account.");
      } else if (error.code === "auth/wrong-password") {
        toast.error("Incorrect password");
      } else if (error.code === "auth/invalid-credential") {
        try {
          const cleanEmail = email.trim().toLowerCase();
          const q = query(
            collection(db, "users"),
            where("email", "==", cleanEmail)
          );
          const querySnapshot = await getDocs(q);
          if (querySnapshot.empty) {
            toast.error("Invalid email or password. Please check your credentials.");
          } else {
            toast.error("Incorrect password");
          }
        } catch {
          toast.error("Invalid email or password.");
        }
      } else {
        toast.error(error?.message || "Login failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;

    const getRoleAndRedirect = async () => {
      try {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);

        let role = "customer";

        if (snap.exists()) {
          role = snap.data().role || "customer";
        } else {
          await setDoc(
            ref,
            {
              uid: user.uid,
              email: user.email || "",
              fullName: user.displayName || user.email?.split("@")[0] || "Customer",
              role: "customer",
              createdAt: serverTimestamp(),
            },
            { merge: true }
          );
        }

        const params = new URLSearchParams(window.location.search);
        const redirectTarget = params.get("redirect");
        const safeRedirect =
          redirectTarget && redirectTarget.startsWith("/") && !redirectTarget.startsWith("//")
            ? redirectTarget
            : null;

        router.refresh();
        if (role === "admin") {
          router.replace("/admin");
        } else {
          router.replace(safeRedirect || "/customer");
        }
      } catch (error) {
        console.error("Login redirect error:", error);
        router.replace("/customer");
      }
    };

    getRoleAndRedirect();
  }, [user, router]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF8EF]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#8B3516] border-t-transparent" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
            Verifying Session
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans flex flex-col lg:flex-row overflow-x-clip">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Left Brand Showcase Column */}
      <aside
        className="relative hidden lg:flex lg:w-[46%] xl:w-[48%] flex-col justify-between p-10 xl:p-14 text-[#FFF8EF] overflow-hidden"
        style={{
          background: "linear-gradient(155deg, #3D1608 0%, #240B03 100%)",
        }}
      >
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/shoping.png"
            alt="Nirvana Nuts Storefront"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-[#B94720]/25 blur-3xl z-0"
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-[#FFF8EF] shadow-lg"
          >
            <Image
              src="/nirvana-logo.avif"
              alt="Nirvana Nuts"
              width={118}
              height={74}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF] text-[#FFF8EF] hover:text-[#2D1B16] border border-[#FFF8EF]/20 text-[12px] font-semibold transition-all"
          >
            <ArrowLeft size={14} />
            <span>Back to Shop</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-5 my-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#511E0B] border border-[#F6BD35]/35 text-[#F6BD35] text-[11px] font-bold uppercase tracking-[0.18em]">
            Customer &amp; Member Portal
          </span>
          <h2 className="text-3xl xl:text-4xl font-bold leading-tight tracking-tight text-[#FFFFFF]">
            Wholesome Crunch, Delivered to Your Doorstep.
          </h2>
          <p className="text-[14.5px] text-[#EBD9C6] leading-relaxed">
            Sign in to track orders, reorder your favourite roasted makhana
            flavours, manage wishlist picks, and check cart discounts.
          </p>

          <div className="space-y-2.5 pt-2">
            {[
              "100% Natural Roasted Makhana",
              "Real-Time Order Tracking & History",
              "Saved Cart & Buy-More Offers",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-[13px] font-medium text-[#FFF8EF]"
              >
                <CheckCircle2 size={15} className="text-[#F6BD35] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-[12px] text-[#EBD9C6]/75">
          Need assistance?{" "}
          <Link
            href="/contact-us"
            className="text-[#F6BD35] font-semibold hover:underline"
          >
            Contact Support
          </Link>
        </p>
      </aside>

      {/* Right Sign-In Form Column */}
      <section className="flex-1 flex flex-col justify-center items-center px-4 py-8 sm:px-8 lg:px-12 relative">
        {/* Mobile Top Navigation */}
        <div className="w-full max-w-[440px] flex items-center justify-between mb-6 lg:hidden">
          <Link
            href="/"
            className="inline-flex items-center px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E8D9C7] shadow-2xs"
          >
            <Image
              src="/nirvana-logo.avif"
              alt="Nirvana Nuts"
              width={96}
              height={60}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-semibold text-[#2D1B16] hover:border-[#8B3516] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Shop</span>
          </Link>
        </div>

        <div className="w-full max-w-[440px] bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] p-6 sm:p-8 shadow-[0_14px_38px_rgba(45,27,22,0.06)]">
          <div className="mb-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] mb-1.5">
              Welcome Back
            </span>
            <h1 className="text-[26px] sm:text-[30px] font-bold text-[#2D1B16] tracking-tight leading-tight">
              Sign In to Your Account
            </h1>
            <p className="mt-1.5 text-[13.5px] text-[#6E5A4F]">
              Enter your registered email and password to continue.
            </p>
          </div>

          <form onSubmit={loginUser} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-4 text-[14px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                  Password
                </label>
                <Link
                  href="/forget-password"
                  className="text-[12px] font-semibold text-[#9A3A18] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-11 text-[14px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E7769] hover:text-[#2D1B16] cursor-pointer"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 mt-2 cursor-pointer rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#FFFFFF] border-t-transparent" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#F0E4D5] flex items-center justify-between gap-3 text-[13px]">
            <span className="text-[#6E5A4F]">New to Nirvana Nuts?</span>
            <Link
              href="/customerSignup"
              className="font-bold text-[#9A3A18] hover:text-[#6E2810] hover:underline underline-offset-4"
            >
              Create an Account &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

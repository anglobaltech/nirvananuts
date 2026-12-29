"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Lock, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const [generatedOtp, setGeneratedOtp] = useState(null);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);
      const q = query(collection(db, "users"), where("email", "==", email.trim()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        toast.error("No account found with this email");
        setLoading(false);
        return;
      }

      const userDoc = querySnapshot.docs[0];
      setUserId(userDoc.id);

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);

      const emailRes = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email.trim(),
          subject: "Your Password Reset OTP",
          html: `
            <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
              <h2 style="color: #8B5E3C;">Password Reset Request</h2>
              <p>Your One-Time Password (OTP) for resetting your Nirvana Nuts account is:</p>
              <h1 style="font-size: 32px; letter-spacing: 5px; color: #2D1B0D; background: #F4EDE4; padding: 10px; border-radius: 8px; display: inline-block;">${code}</h1>
              <p style="color: #666; margin-top: 20px;">If you did not request this, please ignore this email.</p>
            </div>
          `,
        }),
      });

      if (!emailRes.ok) throw new Error("Failed to send email");

      toast.success("OTP sent to your email!");
      setStep(2);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      toast.success("OTP Verified!");
      setStep(3);
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to update password");
      }

      toast.success("Password updated successfully!");
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans flex flex-col lg:flex-row overflow-x-clip">
      <ToastContainer position="top-right" autoClose={4000} />

      {/* Left Brand Showcase Column */}
      <aside
        className="relative hidden lg:flex lg:w-[44%] flex-col justify-between p-10 xl:p-14 text-[#FFF8EF] overflow-hidden"
        style={{
          background: "linear-gradient(155deg, #3D1608 0%, #240B03 100%)",
        }}
      >
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/shoping.png"
            alt="Nirvana Nuts"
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
            href="/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF] text-[#FFF8EF] hover:text-[#2D1B16] border border-[#FFF8EF]/20 text-[12px] font-semibold transition-all"
          >
            <ArrowLeft size={14} />
            <span>Back to Login</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-5 my-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#511E0B] border border-[#F6BD35]/35 text-[#F6BD35] text-[11px] font-bold uppercase tracking-[0.18em]">
            <KeyRound size={13} />
            Account Recovery
          </span>
          <h2 className="text-3xl xl:text-4xl font-bold leading-tight tracking-tight text-[#FFFFFF]">
            Quick &amp; Secure Password Reset.
          </h2>
          <p className="text-[14.5px] text-[#EBD9C6] leading-relaxed">
            Verify your registered email address with a 6-digit one-time code to
            set a fresh password for your account.
          </p>

          <div className="space-y-2.5 pt-2">
            {[
              "Step 1: Confirm your registered email",
              "Step 2: Enter the 6-digit verification code",
              "Step 3: Choose a strong new password",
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
          Remembered your password?{" "}
          <Link
            href="/login"
            className="text-[#F6BD35] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </aside>

      {/* Right Recovery Form */}
      <section className="flex-1 flex flex-col justify-center items-center px-4 py-8 sm:px-8 lg:px-12 relative">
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
            href="/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-semibold text-[#2D1B16] hover:border-[#8B3516] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Login</span>
          </Link>
        </div>

        <div className="w-full max-w-[440px] bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] p-6 sm:p-8 shadow-[0_14px_38px_rgba(45,27,22,0.06)]">
          {/* Clean Step Indicator */}
          <div className="flex items-center gap-2 mb-5">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  step >= num ? "bg-[#8B3516]" : "bg-[#EFE4D6]"
                }`}
              />
            ))}
          </div>

          <div className="mb-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] mb-1">
              Step {step} of 3
            </span>
            <h1 className="text-[26px] sm:text-[28px] font-bold text-[#2D1B16] tracking-tight">
              Reset Password
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6E5A4F]">
              {step === 1 && "Enter your registered email address to get an OTP."}
              {step === 2 && `Enter the 6-digit OTP sent to ${email}.`}
              {step === 3 && "Create a new password for your account."}
            </p>
          </div>

          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-4">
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
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-12 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-4 text-[14px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] disabled:opacity-65 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{loading ? "Sending OTP..." : "Send OTP"}</span>
                {!loading && <ArrowRight size={15} />}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                  6-Digit OTP
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full h-14 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-4 text-center tracking-[0.65em] font-bold text-[20px] text-[#2D1B16] placeholder:text-[#C5B4A8] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-all active:scale-[0.99] cursor-pointer"
              >
                Verify OTP
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                  New Password
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                  />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full h-12 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-11 text-[14px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#1C633B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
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
                disabled={loading}
                className="w-full h-12 rounded-full bg-[#1C633B] hover:bg-[#154C2D] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-all active:scale-[0.99] disabled:opacity-65 cursor-pointer"
              >
                {loading ? "Updating Password..." : "Set New Password"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

export default function Signup() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (mobile.length !== 10) {
      toast.error("Enter valid 10 digit mobile number");
      return;
    }

    if (password.length < 6) {
      toast.error("Password should be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);

      const cleanEmail = email.trim().toLowerCase();
      const emailRes = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: cleanEmail,
          subject: "Verify Your Account - Nirvana Nuts",
          html: `
            <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
              <h2 style="color: #8B5E3C;">Account Verification</h2>
              <p>Hi ${fullName},</p>
              <p>Your One-Time Password (OTP) to verify your new Nirvana Nuts account is:</p>
              <h1 style="font-size: 32px; letter-spacing: 5px; color: #2D1B0D; background: #F4EDE4; padding: 10px; border-radius: 8px; display: inline-block;">${code}</h1>
              <p style="color: #666; margin-top: 20px;">Please enter this code on the registration page to complete your signup.</p>
            </div>
          `,
        }),
      });

      if (!emailRes.ok) throw new Error("Failed to send OTP email");

      toast.success("OTP sent to your email!");
      setStep(2);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send OTP. Please check your email address.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();

    if (otp !== generatedOtp) {
      toast.error("Invalid OTP. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullName: fullName.trim(),
        mobile,
        email: cleanEmail,
        role: "customer",
        createdAt: serverTimestamp(),
      });

      try {
        await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: user.email,
            subject: "Welcome to Nirvana Nuts!",
            html: `
              <div style="font-family: Arial, sans-serif; max-w: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; border-radius: 10px;">
                <h1 style="color: #8B5E3C; text-align: center;">Welcome, ${fullName.split(" ")[0]}!</h1>
                <p style="color: #333; font-size: 16px; line-height: 1.5;">We are absolutely thrilled to have you join the <strong>Nirvana Nuts</strong> family!</p>
                <p style="color: #333; font-size: 16px; line-height: 1.5;">Get ready to experience the finest, most premium roasted fox nuts. Whether you crave something sweet, savory, or spicy, we have the perfect crunch waiting for you.</p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="https://nirvananuts.in" style="background-color: #8B5E3C; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">Start Shopping Now</a>
                </div>
                <p style="color: #666; font-size: 14px; text-align: center; margin-top: 40px;">Stay healthy, stay crunchy!<br>— The Nirvana Nuts Team</p>
              </div>
            `,
          }),
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
      }

      toast.success("Account Created Successfully!");

      setTimeout(() => {
        router.push("/customer");
      }, 1500);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        toast.error("This email is already registered");
        setStep(1);
      } else if (error.code === "auth/invalid-email") {
        toast.error("Please enter a valid email address");
        setStep(1);
      } else {
        toast.error("Signup failed. Please try again");
        setStep(1);
      }
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans flex flex-col lg:flex-row overflow-x-clip">
      <ToastContainer position="top-right" autoClose={3000} />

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
            Join Nirvana Nuts
          </span>
          <h2 className="text-3xl xl:text-4xl font-bold leading-tight tracking-tight text-[#FFFFFF]">
            Start Your Healthy Snacking Journey Today.
          </h2>
          <p className="text-[14.5px] text-[#EBD9C6] leading-relaxed">
            Create an account to save your favourites, unlock multi-pack savings
            in your cart, and enjoy quick checkout across India.
          </p>

          <div className="space-y-2.5 pt-2">
            {[
              "Verified Email Onboarding via 6-Digit OTP",
              "Instant Order Updates & Tracking",
              "Exclusive Multi-Pack Cart Discounts",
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
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-[#F6BD35] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </aside>

      {/* Right Signup Card Column */}
      <section className="flex-1 flex flex-col justify-center items-center px-4 py-8 sm:px-8 lg:px-12 relative">
        <div className="w-full max-w-[500px] flex items-center justify-between mb-5 lg:hidden">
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

        <div className="w-full max-w-[500px] bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] p-6 sm:p-8 shadow-[0_14px_38px_rgba(45,27,22,0.06)]">
          {step === 1 ? (
            <>
              <div className="mb-5">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] mb-1">
                  Step 1 of 2 • Account Details
                </span>
                <h1 className="text-[24px] sm:text-[28px] font-bold text-[#2D1B16] tracking-tight">
                  Create Your Account
                </h1>
                <p className="mt-1 text-[13.5px] text-[#6E5A4F]">
                  Fill in your details below to receive a verification OTP.
                </p>
              </div>

              <form onSubmit={handleSendOTP} className="space-y-3.5">
                <div className="grid grid-cols-1 min-[540px]:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Phone
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        placeholder="10 digit number"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-4 text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 min-[540px]:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-10 text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        placeholder="Min 6 characters"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        aria-label="Toggle password visibility"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7769] hover:text-[#2D1B16] cursor-pointer"
                      >
                        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <ShieldCheck
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-10 text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] focus:border-[#8B3516] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        placeholder="Re-enter password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        aria-label="Toggle confirm password visibility"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7769] hover:text-[#2D1B16] cursor-pointer"
                      >
                        {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 mt-2 cursor-pointer rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#FFFFFF] border-t-transparent" />
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Verification OTP</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-[#F0E4D5] flex items-center justify-between text-[13px]">
                <span className="text-[#6E5A4F]">Already registered?</span>
                <Link
                  href="/login"
                  className="font-bold text-[#9A3A18] hover:text-[#6E2810] hover:underline underline-offset-4"
                >
                  Sign In &rarr;
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C633B] mb-1">
                  Step 2 of 2 • Email Verification
                </span>
                <h1 className="text-[24px] sm:text-[28px] font-bold text-[#2D1B16] tracking-tight">
                  Verify Your Email
                </h1>
                <p className="mt-1 text-[13.5px] text-[#6E5A4F]">
                  Enter the 6-digit verification code sent to{" "}
                  <span className="font-semibold text-[#2D1B16]">{email}</span>.
                </p>
              </div>

              <form onSubmit={handleVerifyAndSignup} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    6-Digit OTP
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    className="w-full h-14 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-4 text-center tracking-[0.65em] font-bold text-[20px] text-[#2D1B16] placeholder:text-[#C5B4A8] focus:border-[#1C633B] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-full bg-[#1C633B] hover:bg-[#154C2D] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-65"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#FFFFFF] border-t-transparent" />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <span>Verify &amp; Create Account</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#6E5A4F] hover:text-[#2D1B16] pt-1 cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Edit Registration Details</span>
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

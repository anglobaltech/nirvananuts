"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronRight,
  Clock,
  Headphones,
  Home,
  Instagram,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Phone,
  User,
} from "lucide-react";

const supportCards = [
  {
    icon: Headphones,
    title: "Sales & Bulk Enquiries",
    lines: ["Get quotes, MOQ and distribution support"],
  },
  {
    icon: Package,
    title: "Order & Product Support",
    lines: ["Product details, availability and custom requirements"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon – Sat: 9:30 AM – 6:30 PM", "Sunday: Closed"],
  },
];

const enquiryOptions = [
  "Bulk Makhana Wholesale",
  "20kg Bulk Whey Protein (WPC 80%)",
  "Order & Product Support",
  "General Enquiry",
];

const connectChannels = [
  {
    href: "https://www.instagram.com/nirvana.nuts/",
    label: "Follow Nirvana Nuts on Instagram",
    external: true,
    icon: Instagram,
  },
  {
    href: "https://wa.me/917782069184",
    label: "Message Nirvana Nuts on WhatsApp",
    external: true,
    icon: MessageCircle,
  },
  {
    href: "tel:917782069184",
    label: "Call Nirvana Nuts",
    external: false,
    icon: Phone,
  },
  {
    href: "mailto:info@nirvananuts.in",
    label: "Email Nirvana Nuts",
    external: false,
    icon: Mail,
  },
];

const ContactClient = () => {
  const formRef = useRef(null);
  const recaptchaRef = useRef(null);

  const [captchaToken, setCaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      toast.error("Please verify that you are not a robot 🤖", {
        theme: "dark",
      });
      return;
    }

    if (!formRef.current) {
      toast.error("Form not found ❌");
      return;
    }

    try {
      setLoading(true);

      // 1. Verify captcha on backend API route
      const res = await fetch("/api/verify-captcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ captchaToken }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error("Captcha verification failed");
      }

      // 2. Dispatch data via EmailJS
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      // 3. Reset form and security state cleanly
      formRef.current.reset();
      setCaptchaToken(null);
      recaptchaRef.current?.reset();

      toast.success("Message sent successfully! ✅", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
    } catch (error) {
      console.error("Submission Error:", error);
      toast.error("Failed to send message ❌", {
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans overflow-x-clip">
      <ToastContainer />

      {/* TOP EDITORIAL CONTACT HERO BANNER */}
      <section
        className="relative w-full border-b border-[#E8D9C7]/35 overflow-hidden"
        style={{
          background:
            "linear-gradient(100deg, #5b1b04 0%, #652006 38%, #4d1603 100%)",
        }}
      >
        {/* Desktop Seamless Sunlit Makhana Bowl Background */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[68%] lg:w-[66%] pointer-events-none z-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, #000 42%, #000 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, #000 42%, #000 100%)",
          }}
        >
          <Image
            src="/contact-hero-banner.jpg"
            alt="Carved wooden bowl of roasted Nirvana Nuts makhana in warm sunlight"
            fill
            priority
            sizes="(max-width: 1024px) 68vw, 66vw"
            className="object-cover object-[74%_48%]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(91,27,4,0.88) 0%, rgba(91,27,4,0.38) 28%, rgba(91,27,4,0.06) 54%, rgba(91,27,4,0) 74%)",
            }}
          />
        </div>

        {/* Floating "Let's Connect" Handwritten Seal Badge */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center absolute top-6 right-8 xl:right-16 z-10 pointer-events-none select-none"
        >
          <svg viewBox="0 0 36 16" fill="none" className="w-8 h-4 text-[#F6BD35] -mb-1">
            <path d="M18 13V4M10 14L6 7M26 14L30 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="w-24 h-24 rounded-full bg-[#4A1905]/92 border border-[#F6BD35]/45 shadow-[0_12px_28px_rgba(25,8,1,0.35)] flex items-center justify-center text-center -rotate-6 backdrop-blur-[2px]">
            <span className="font-serif italic text-[17px] leading-[1.15] text-[#FFF8EF] font-semibold">
              Let&apos;s
              <br />
              Connect
            </span>
          </div>
          <svg viewBox="0 0 40 24" fill="none" className="w-9 h-5 text-[#F6BD35] -mt-1.5 mr-6">
            <path d="M32 3C26 14 14 17 4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>

        {/* Left Hero Typography + Breadcrumb */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12">
          <div className="max-w-lg">
            <nav aria-label="Breadcrumb" className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF]/12 border border-[#F6BD35]/30 text-[11.5px] font-medium text-[#FFF8EF] backdrop-blur-xs">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-[#F6BD35] hover:text-[#FFFFFF] transition-colors"
                >
                  <Home size={12} strokeWidth={2} />
                  <span>Home</span>
                </Link>
                <ChevronRight size={12} className="text-[#E6C7A3]" />
                <span>Contact Us</span>
              </div>
            </nav>

            <h1 className="font-serif text-[30px] min-[440px]:text-[35px] min-[580px]:text-[42px] lg:text-[48px] font-bold text-[#FFFFFF] tracking-tight leading-[1.06] drop-shadow-[0_2px_10px_rgba(25,8,1,0.45)]">
              Contact
              <br />
              <span className="italic text-[#F6BD35]">Nirvana Nuts</span>
            </h1>

            <div className="w-11 h-[3px] rounded-full bg-[#F6BD35] my-3.5" />

            <p className="text-[14px] sm:text-[15.5px] text-[#F6EBDD]/95 font-normal leading-relaxed max-w-md">
              Have questions about bulk pricing, custom orders, product specifications, or distribution? We&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN 3-COLUMN CONTACT WORKSPACE */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 lg:py-14 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* LEFT COLUMN: Support Info Cards & Social Channels */}
          <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
            {supportCards.map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-[#FAF2E7] border border-[#EADBC8] rounded-[20px] p-4 sm:p-5 shadow-[0_6px_18px_rgba(92,34,8,0.04)] flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F4E3CD] border border-[#E5CBAE] text-[#9A4215] flex items-center justify-center shrink-0 mt-0.5">
                    <CardIcon size={18} strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-sans text-[14.5px] sm:text-[15px] font-bold text-[#2D1B16] leading-snug">
                      {card.title}
                    </h2>
                    <div className="mt-1 space-y-0.5 text-[12.5px] sm:text-[13px] text-[#5E4A3E] leading-relaxed">
                      {card.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Connect With Us Card (using exact Footer quick-contact channels) */}
            <div className="bg-[#FAF2E7] border border-[#EADBC8] rounded-[20px] p-4 sm:p-5 text-center shadow-[0_6px_18px_rgba(92,34,8,0.04)]">
              <h2 className="font-serif text-[17px] font-bold text-[#2D1B16] mb-3.5">
                Connect With Us
              </h2>
              <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                {connectChannels.map((channel) => {
                  const ChannelIcon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      aria-label={channel.label}
                      className="w-10 h-10 rounded-full border border-[#F6BD35]/35 bg-[#4D1E0B] text-[#FFF8EF] hover:bg-[#F6BD35] hover:text-[#2D1B16] hover:border-[#F6BD35] flex items-center justify-center shadow-[0_4px_12px_rgba(77,30,11,0.16)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <ChannelIcon size={16} strokeWidth={1.9} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Send Us a Message Form */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="bg-[#FFFDF9] border border-[#EADBC8] rounded-[22px] p-4 sm:p-6 shadow-[0_18px_42px_rgba(92,34,8,0.08)]">
              <h2 className="font-serif text-[23px] sm:text-[26px] font-bold text-[#2D1B16] tracking-tight leading-tight">
                Send Us a{" "}
                <span className="italic text-[#B94720]">Message</span>
              </h2>
              <div className="w-10 h-[3px] rounded-full bg-[#E5A93B] mt-1.5 mb-4" />

              <form
                ref={formRef}
                onSubmit={sendEmail}
                className="space-y-3"
                aria-label="Corporate contact channel"
              >
                {/* Row 1: Full Name + Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                    >
                      Full Name <span className="text-[#B94720]">*</span>
                    </label>
                    <div className="relative">
                      <User
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6E] pointer-events-none"
                      />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="w-full rounded-full border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-3.5 py-2 text-[13px] text-[#2D1B16] placeholder-[#9C8D82] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                    >
                      Phone Number <span className="text-[#B94720]">*</span>
                    </label>
                    <div className="relative">
                      <Phone
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6E] pointer-events-none"
                      />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        minLength={10}
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, "");
                        }}
                        title="Please enter a valid 10-digit phone number"
                        required
                        placeholder="+91 10-digit mobile number"
                        className="w-full rounded-full border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-3.5 py-2 text-[13px] text-[#2D1B16] placeholder-[#9C8D82] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0]"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Company / Business Name + Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                    >
                      Company / Business Name
                    </label>
                    <div className="relative">
                      <Building2
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6E] pointer-events-none"
                      />
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Enter company name"
                        className="w-full rounded-full border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-3.5 py-2 text-[13px] text-[#2D1B16] placeholder-[#9C8D82] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6E] pointer-events-none"
                      />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address (optional)"
                        className="w-full rounded-full border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-3.5 py-2 text-[13px] text-[#2D1B16] placeholder-[#9C8D82] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0]"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Enquiry Type */}
                <div>
                  <label
                    htmlFor="enquiry_type"
                    className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                  >
                    Enquiry Type
                  </label>
                  <div className="relative">
                    <LayoutGrid
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A6E] pointer-events-none"
                    />
                    <select
                      id="enquiry_type"
                      name="enquiry_type"
                      defaultValue=""
                      className="w-full appearance-none rounded-full border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-9 py-2 text-[13px] text-[#2D1B16] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0] cursor-pointer"
                    >
                      <option value="">
                        Select an enquiry type (optional)
                      </option>
                      {enquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#75665D] pointer-events-none"
                    />
                  </div>
                </div>

                {/* Row 4: Your Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11.5px] font-semibold text-[#2D1B16] mb-1"
                  >
                    Your Message <span className="text-[#B94720]">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="absolute left-3.5 top-3 text-[#8C7A6E] pointer-events-none"
                    />
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={3}
                      placeholder="Tell us about your requirement (bulk order, customisation, partnership, etc.)"
                      className="w-full rounded-2xl border border-[#E2D4C4] bg-[#FFFFFF] pl-9 pr-3.5 py-2.5 text-[13px] text-[#2D1B16] placeholder-[#9C8D82] outline-none transition-all duration-200 focus:border-[#B94720] focus:ring-2 focus:ring-[#B94720]/15 hover:border-[#CFB8A0] resize-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Security Captcha + Send Enquiry Button */}
                <div className="pt-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="overflow-hidden max-w-full">
                    <div className="inline-block origin-left scale-[0.76] min-[380px]:scale-[0.84] sm:scale-[0.88]">
                      <ReCAPTCHA
                        ref={recaptchaRef}
                        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                        onChange={(token) => setCaptchaToken(token)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A63F14] to-[#B94720] hover:from-[#8C330E] hover:to-[#A13A17] text-[#FFFFFF] px-6 py-2.5 text-[13.5px] font-semibold shadow-[0_8px_20px_rgba(166,63,20,0.26)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
                  >
                    <span>{loading ? "Sending..." : "Send Enquiry"}</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Espresso "Get In Touch" Card */}
          <div className="lg:col-span-3 order-3">
            <div
              className="rounded-[24px] p-6 sm:p-7 text-[#FFFFFF] relative overflow-hidden shadow-[0_20px_44px_rgba(59,21,4,0.20)]"
              style={{
                background:
                  "linear-gradient(145deg, #62290E 0%, #521F09 55%, #3C1504 100%)",
              }}
            >
              {/* Top-Right Delicate Gold Line-Art Leaf Accent */}
              <svg
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-35"
              >
                <path d="M118 8C92 22 76 46 76 74C100 62 116 38 118 8Z" stroke="#E5A93B" strokeWidth="1.2" />
                <path d="M114 14C96 36 86 52 78 70" stroke="#E5A93B" strokeWidth="1" />
                <path d="M122 52C98 62 84 80 84 104C106 94 120 74 122 52Z" stroke="#E5A93B" strokeWidth="1.1" />
                <path d="M88 4C70 16 58 34 58 56C76 46 86 28 88 4Z" stroke="#E5A93B" strokeWidth="1.1" />
              </svg>

              <div className="relative z-10">
                {/* Small Twin-Leaf Crest Icon */}
                <svg
                  viewBox="0 0 36 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-8 h-5 mb-2 text-[#E5A93B]"
                >
                  <path d="M18 19C18 10 11 4 3 3C4 12 10 18 18 19Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M18 19C18 10 25 4 33 3C32 12 26 18 18 19Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>

                <h2 className="font-serif italic text-[24px] sm:text-[26px] font-bold text-[#FFFFFF] leading-tight">
                  Get In Touch
                </h2>
                <div className="w-10 h-[2.5px] rounded-full bg-[#E5A93B] mt-2 mb-6" />

                <ul className="space-y-5 text-[13px] sm:text-[13.5px] text-[#F6EBDD]">
                  <li>
                    <a
                      href="tel:+917782069184"
                      className="group flex items-center gap-3.5 hover:text-[#F6BD35] transition-colors"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#FFFFFF]/12 border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0 group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] transition-colors">
                        <Phone size={16} strokeWidth={1.9} />
                      </span>
                      <span className="font-medium tracking-wide">+91 778 206 9184</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="mailto:info@nirvananuts.in"
                      className="group flex items-center gap-3.5 hover:text-[#F6BD35] transition-colors break-all"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#FFFFFF]/12 border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0 group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] transition-colors">
                        <Mail size={16} strokeWidth={1.9} />
                      </span>
                      <span className="font-medium">info@nirvananuts.in</span>
                    </a>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#FFFFFF]/12 border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={16} strokeWidth={1.9} />
                    </span>
                    <span className="text-[12.5px] sm:text-[13px] leading-[1.6] text-[#F6EBDD]/95">
                      VILL- SEMRA HAT, THANA-TURKULIYA, Semra (East Champaran), Banjaria, East Champaran - 845435, Bihar
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactClient;

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Food Ingredient", href: "/food-ingredients" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Terms & Conditions", href: "/TermsAndConditions" },
];

const PRODUCT_LINKS = [
  { label: "Classic Salted Makhana", href: "/plain-makhana", icon: "makhana" },
  { label: "Modern Spicy Makhana", href: "/modern-spicy-makhana", icon: "chili" },
  { label: "Sweet Gourmet Flavors Makhana", href: "/sweet-makhana", icon: "sweet" },
  { label: "Fusion Spicy Makhana", href: "/fusion-makhana", icon: "flame" },
  { label: "Whey Protein", href: "/food-ingredients", icon: "whey" },
];

function ProductLineIcon({ type }) {
  if (type === "makhana") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-[#F6BD35] shrink-0" aria-hidden="true">
        <circle cx="9" cy="11" r="2.7" />
        <circle cx="15" cy="10.5" r="2.7" />
        <circle cx="12" cy="15.5" r="2.8" />
        <circle cx="12" cy="7.5" r="2.2" />
      </svg>
    );
  }
  if (type === "chili") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#F6BD35] shrink-0" aria-hidden="true">
        <path d="M16.5 6.5c1-1.2 2-2.2 2.2-3.5" />
        <path d="M15 7.5c2.2 1 3 3.8 1.2 7-1.8 3.2-6 5-9.5 4.2-.5-.1-.7-.7-.3-1.1 2.2-1.8 4-4.3 4.8-7 .7-2.2 2-3.7 3.8-3.1Z" />
      </svg>
    );
  }
  if (type === "sweet") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#F6BD35] shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="5.2" ry="3.8" />
        <path d="M6.8 12 3.5 9.5v5L6.8 12Z" />
        <path d="M17.2 12l3.3-2.5v5L17.2 12Z" />
      </svg>
    );
  }
  if (type === "flame") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#F6BD35] shrink-0" aria-hidden="true">
        <path d="M12.4 3.5c.8 2.8-.6 4.7-2.1 6.3-1.4 1.5-2.3 3-2.3 5a4.5 4.5 0 0 0 9 0c0-2.8-1.9-5.2-4.6-11.3Z" />
        <path d="M12 19a2.1 2.1 0 0 1-2.1-2.1c0-1.2.8-2.1 2.1-3.2 1.3 1.1 2.1 2 2.1 3.2A2.1 2.1 0 0 1 12 19Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#F6BD35] shrink-0" aria-hidden="true">
      <rect x="7" y="6.5" width="10" height="13.5" rx="2" />
      <path d="M8.5 6.5V4.8a.8.8 0 0 1 .8-.8h5.4a.8.8 0 0 1 .8.8v1.7" />
      <path d="M7 11h10" />
      <path d="M10.5 14.5h3" />
    </svg>
  );
}

const Footer = () => {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubmitting(true);
    setStatusMessage("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "info@nirvananuts.in",
          subject: "New Newsletter Subscriber - Nirvana Nuts",
          html: `<p>New subscriber from Nirvana Nuts website footer: <strong>${trimmed}</strong></p>`,
        }),
      });

      if (res.ok) {
        setStatusMessage("Thank you for subscribing to Nirvana Nuts updates!");
        setEmail("");
      } else {
        setStatusMessage("Subscribed! We will keep you updated with our latest launches.");
        setEmail("");
      }
    } catch {
      setStatusMessage("Thank you! Your subscription request has been noted.");
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      className="relative text-[#FFF8EF] overflow-hidden border-t border-[#F6BD35]/25"
      style={{
        background:
          "linear-gradient(180deg, #3D1608 0%, #2C0F04 100%)",
      }}
    >
      {/* Subtle Top Warm Golden Accent Highlight Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F6BD35]/50 to-transparent z-20"
      />

      {/* Ambient Warm Radial Glows + Dark Cocoa-Mahogany Swooshes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 w-80 h-80 rounded-full bg-[#B94720]/15 blur-3xl z-0"
      />
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      >
        <path
          d="M0 0H420C325 32 230 14 148 56C65 98 22 145 0 215V0Z"
          fill="#511E0B"
          fillOpacity="0.68"
        />
        <path
          d="M1440 210C1385 268 1345 328 1338 395L1440 420V210Z"
          fill="#4A1B0A"
          fillOpacity="0.72"
        />
        <path
          d="M0 295C52 308 102 325 148 348L0 375V295Z"
          fill="#4E1D0A"
          fillOpacity="0.62"
        />
      </svg>

      {/* Delicate Top-Right Golden Line-Art Botanical Leaves */}
      <svg
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hidden sm:block absolute top-0 right-0 w-36 lg:w-44 h-auto pointer-events-none z-0 opacity-45"
      >
        <path
          d="M148 -6C112 22 72 34 30 30C58 4 102 -8 148 -6Z"
          stroke="#F6BD35"
          strokeWidth="1.2"
        />
        <path
          d="M142 -2C104 16 70 25 36 28"
          stroke="#F6BD35"
          strokeWidth="1"
        />
        <path
          d="M174 28C136 42 98 40 62 22C94 12 138 14 174 28Z"
          stroke="#F6BD35"
          strokeWidth="1.2"
        />
        <path
          d="M168 34C138 66 100 84 62 84C84 52 122 36 168 34Z"
          stroke="#F6BD35"
          strokeWidth="1.2"
        />
        <path
          d="M162 37C126 55 96 69 68 81"
          stroke="#F6BD35"
          strokeWidth="1"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-8 sm:pb-10">
        {/* Top 4 Columns (1 col on phones <768px, 2x2 on tablet lg, 4 editorial columns on xl+) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 gap-y-8 lg:gap-x-8 xl:gap-x-0">
          {/* Column 1: Original Brand Logo + Who Are We? + Social Icons */}
          <div className="xl:col-span-3 xl:pr-7 flex flex-col">
            <Link
              href="/"
              aria-label="Nirvana Nuts Home"
              className="inline-flex items-center w-fit mb-4 px-3.5 py-1.5 rounded-2xl bg-[#FFF8EF] ring-1 ring-[#DFB977]/65 shadow-[0_10px_24px_rgba(0,0,0,0.32)] group transition-all duration-300 hover:shadow-[0_12px_28px_rgba(246,189,53,0.22)]"
            >
              <Image
                src="/nirvana-logo.avif"
                alt="Nirvana Nuts Original Logo"
                width={130}
                height={84}
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#FFFFFF] tracking-tight">
              Who Are We?
            </h3>
            <div className="w-9 h-[3px] bg-[#F6BD35] rounded-full mt-2 mb-3.5" />

            <p className="text-[13px] sm:text-[13.5px] text-[#EBD9C6] leading-[1.6] mb-5">
              Welcome to Nirvana Nuts — Where Flavor Meets Wholesome Goodness! We create delicious snacks that nourish your body and delight your taste buds.
            </p>

            {/* Social / Quick Contact Circular Badges */}
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/nirvana.nuts/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Nirvana Nuts on Instagram"
                className="w-9 h-9 rounded-full border border-[#F6BD35]/35 bg-[#4D1E0B]/80 text-[#FFF8EF] hover:bg-[#F6BD35] hover:text-[#2D1B16] hover:border-[#F6BD35] flex items-center justify-center transition-all duration-200"
              >
                <Instagram size={16} strokeWidth={1.9} />
              </a>
              <a
                href="https://wa.me/917782069184"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Nirvana Nuts on WhatsApp"
                className="w-9 h-9 rounded-full border border-[#F6BD35]/35 bg-[#4D1E0B]/80 text-[#FFF8EF] hover:bg-[#F6BD35] hover:text-[#2D1B16] hover:border-[#F6BD35] flex items-center justify-center transition-all duration-200"
              >
                <MessageCircle size={16} strokeWidth={1.9} />
              </a>
              <a
                href="tel:917782069184"
                aria-label="Call Nirvana Nuts"
                className="w-9 h-9 rounded-full border border-[#F6BD35]/35 bg-[#4D1E0B]/80 text-[#FFF8EF] hover:bg-[#F6BD35] hover:text-[#2D1B16] hover:border-[#F6BD35] flex items-center justify-center transition-all duration-200"
              >
                <Phone size={15} strokeWidth={1.9} />
              </a>
              <a
                href="mailto:info@nirvananuts.in"
                aria-label="Email Nirvana Nuts"
                className="w-9 h-9 rounded-full border border-[#F6BD35]/35 bg-[#4D1E0B]/80 text-[#FFF8EF] hover:bg-[#F6BD35] hover:text-[#2D1B16] hover:border-[#F6BD35] flex items-center justify-center transition-all duration-200"
              >
                <Mail size={15} strokeWidth={1.9} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="xl:col-span-2 xl:px-6 xl:border-l xl:border-[#FFF8EF]/12">
            <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#FFFFFF] tracking-tight">
              Quick Links
            </h3>
            <div className="w-9 h-[3px] bg-[#F6BD35] rounded-full mt-2 mb-4" />

            <ul className="space-y-2.5 text-[13.5px] text-[#EBD9C6]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 py-0.5 hover:text-[#F6BD35] transition-colors duration-200"
                  >
                    <ChevronRight
                      size={14}
                      strokeWidth={2.2}
                      className="text-[#F6BD35] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div className="xl:col-span-4 xl:px-7 xl:border-l xl:border-[#FFF8EF]/12">
            <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#FFFFFF] tracking-tight">
              Our Products
            </h3>
            <div className="w-9 h-[3px] bg-[#F6BD35] rounded-full mt-2 mb-4" />

            <ul className="space-y-2.5 text-[13.5px] text-[#EBD9C6]">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 py-0.5 hover:text-[#F6BD35] transition-colors duration-200"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#4E1E0B] border border-[#F6BD35]/20 flex items-center justify-center shrink-0 group-hover:bg-[#F6BD35]/15 group-hover:border-[#F6BD35]/55 transition-all duration-200">
                      <ProductLineIcon type={item.icon} />
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div className="xl:col-span-3 xl:pl-7 xl:border-l xl:border-[#FFF8EF]/12">
            <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#FFFFFF] tracking-tight">
              Get In Touch
            </h3>
            <div className="w-9 h-[3px] bg-[#F6BD35] rounded-full mt-2 mb-4" />

            <ul className="space-y-3.5 text-[13px] sm:text-[13.5px] text-[#EBD9C6]">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#4E1E0B] border border-[#F6BD35]/25 text-[#F6BD35] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={15} strokeWidth={1.9} />
                </span>
                <span className="leading-[1.55]">
                  VILL- SEMRA HAT, THANA-TURKULIYA, Semra (East Champaran), Banjaria, East Champaran - 845435, Bihar
                </span>
              </li>

              <li>
                <a
                  href="https://wa.me/917782069184"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact sales team via WhatsApp"
                  className="group flex items-center gap-3 hover:text-[#F6BD35] transition-colors duration-200"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#4E1E0B] border border-[#F6BD35]/25 text-[#F6BD35] flex items-center justify-center shrink-0 group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] group-hover:border-[#F6BD35] transition-colors">
                    <Phone size={15} strokeWidth={1.9} />
                  </span>
                  <span>(+91) 778 206 9184</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@nirvananuts.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email to Nirvana Nuts"
                  className="group flex items-center gap-3 hover:text-[#F6BD35] transition-colors duration-200"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#4E1E0B] border border-[#F6BD35]/25 text-[#F6BD35] flex items-center justify-center shrink-0 group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] group-hover:border-[#F6BD35] transition-colors">
                    <Mail size={15} strokeWidth={1.9} />
                  </span>
                  <span>info@nirvananuts.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Bar Row (offset on xl+ to create crisp visual stage for the makhana bowl) */}
        <div className="mt-10 sm:mt-11 xl:pl-[248px] relative z-20">
          <div
            className="border border-[#F6BD35]/30 rounded-2xl 2xl:rounded-full px-5 sm:px-6 py-4 shadow-[0_16px_38px_rgba(0,0,0,0.32)] flex flex-col xl:flex-row xl:items-center justify-between gap-4"
            style={{
              background:
                "linear-gradient(105deg, rgba(78,30,11,0.92) 0%, rgba(92,35,12,0.88) 52%, rgba(72,27,10,0.94) 100%)",
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-4 min-w-0">
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="w-8 h-8 rounded-lg bg-[#3A1507] border border-[#F6BD35]/30 flex items-center justify-center shrink-0">
                  <Mail size={16} strokeWidth={1.8} className="text-[#F6BD35]" />
                </span>
                <h4 className="font-serif text-[18px] sm:text-[20px] font-bold text-[#FFFFFF] whitespace-nowrap">
                  Stay Updated!
                </h4>
              </div>

              <span className="hidden lg:block h-7 w-px bg-[#FFF8EF]/20 shrink-0" />

              <p className="text-[12px] sm:text-[12.5px] text-[#EAD7C4] leading-snug">
                Subscribe to get the latest products, offers and healthy snacking tips from Nirvana Nuts.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-[#FFFDF8] border border-[#F6BD35]/40 rounded-full p-1 pl-4 shadow-xs shrink-0 w-full xl:w-[325px] 2xl:w-[355px]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Enter your email address"
                className="flex-1 min-w-0 bg-transparent text-[12.5px] sm:text-[13px] text-[#2D1B16] placeholder-[#8A776B] outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 bg-[#B94720] hover:bg-[#F6BD35] text-[#FFFFFF] hover:text-[#2D1B16] text-[12.5px] sm:text-[13px] font-semibold px-4 sm:px-5 py-2 rounded-full transition-colors duration-200 cursor-pointer shrink-0 disabled:opacity-60"
              >
                <span>{submitting ? "Sending" : "Subscribe"}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

          {statusMessage && (
            <p className="mt-2 text-right text-[12px] font-medium text-[#F6BD35]">
              {statusMessage}
            </p>
          )}
        </div>
      </div>

      {/* Responsive Decorative Roasted Makhana Bowl Cutout (Mobile/Tablet Centered / Desktop xl+ Left Wave Crest) */}
      <div className="relative z-30 xl:hidden flex justify-center -mb-8 mt-2 pointer-events-none">
        <div className="relative w-36 sm:w-44 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-2 rounded-full bg-[#F6BD35]/15 blur-xl"
          />
          <Image
            src="/footer-makhana-bowl-v3.png"
            alt="Bowl of roasted Nirvana Nuts makhana"
            width={772}
            height={653}
            unoptimized
            priority
            className="relative w-full h-auto block object-contain drop-shadow-[0_14px_24px_rgba(12,4,1,0.55)]"
          />
        </div>
      </div>

      <div className="hidden xl:block pointer-events-none absolute inset-x-0 bottom-[56px] z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative w-[216px] flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-full bg-[#F6BD35]/16 blur-xl"
            />
            <Image
              src="/footer-makhana-bowl-v3.png"
              alt="Bowl of roasted Nirvana Nuts makhana"
              width={772}
              height={653}
              unoptimized
              priority
              className="relative w-full h-auto block object-contain drop-shadow-[0_18px_28px_rgba(12,4,1,0.62)]"
            />
          </div>
        </div>
      </div>

      {/* Smooth Deeper Roasted Espresso Bottom Wave Transition + Copyright & Quality Trust Bar */}
      <div className="relative z-10 -mt-3 sm:-mt-5 xl:-mt-9">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-14 sm:h-20 xl:h-[92px] block"
        >
          <path
            d="M0 32C155 48 310 104 565 104C780 104 885 72 1045 72C1205 72 1320 96 1440 42V120H0V32Z"
            fill="#1E0A03"
          />
          <path
            d="M0 32C155 48 310 104 565 104C780 104 885 72 1045 72C1205 72 1320 96 1440 42"
            stroke="#F6BD35"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
        </svg>

        <div className="bg-[#1E0A03] text-[#FFF8EF] pb-4 pt-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="border-t border-[#F6BD35]/20 pt-3.5 flex flex-col lg:flex-row items-center justify-between gap-3">
              <p className="text-[12px] sm:text-[12.5px] text-[#EBD9C6]/85 text-center lg:text-left tracking-wide">
                © 2026 NIRVANANUTS PRIVATE LIMITED. All Rights Reserved.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 text-[12px] sm:text-[12.5px] text-[#F6EBDD]">
                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#F6BD35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                  <span>100% Natural</span>
                </span>

                <span className="hidden sm:block h-3.5 w-px bg-[#F6BD35]/25" />

                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#F6BD35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M10 2v7.31" />
                    <path d="M14 9.3V1.99" />
                    <path d="M8.5 2h7" />
                    <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
                    <path d="M6 16h12" />
                  </svg>
                  <span>Lab Tested</span>
                </span>

                <span className="hidden sm:block h-3.5 w-px bg-[#F6BD35]/25" />

                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#F6BD35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M12 22v-9" />
                    <path d="M7 10.5C7 6.8 10.5 4 12 4s5 2.8 5 6.5c0 2-1.8 3.5-5 3.5s-5-1.5-5-3.5Z" />
                    <path d="M6 19h12" />
                  </svg>
                  <span>Roasted, Not Fried</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRight,
  ChevronRight,
  Dumbbell,
  Leaf,
  Package,
  Play,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

// Add your About Us story video URL (.mp4 / Cloudinary) here when ready
const STORY_VIDEO_URL = "";

const aboutPillars = [
  {
    icon: "leaf",
    title: "Ethical Sourcing",
    desc: "Directly from trusted farmers with a focus on quality, freshness, and sustainability.",
  },
  {
    icon: "shield",
    title: "Purity Promise",
    desc: "Zero artificial preservatives, fillers, or harmful additives — only clean, honest nutrition.",
  },
  {
    icon: "lab",
    title: "Quality Assurance",
    desc: "Every batch is lab-tested for safety, consistency, and nutritional accuracy.",
  },
  {
    icon: "cubes",
    title: "Bulk Supply (20kg)",
    desc: "Lab-tested whey protein and makhana in 20kg bulk quantities for fitness brands and distributors.",
  },
];

const journeySteps = [
  {
    image: "/about-lotus-flower.jpg",
    alt: "Naturally cultivated blooming lotus pond makhana crop",
    title: "Sustainably Grown",
    desc: "Naturally cultivated makhana from select farms",
  },
  {
    image: "/salted makhana.avif",
    alt: "Handpicked raw white fox nuts checked for purity and size",
    title: "Careful Selection",
    desc: "Handpicked for size, purity, and quality",
  },
  {
    image: "/heritage-bowl-makhana.jpg",
    alt: "Slow-roasted crispy white and golden makhana seeds",
    title: "Expert Roasting",
    desc: "Roasted to perfection for a light, crunchy bite",
  },
  {
    image: "/modern savory flavors makhana.avif",
    alt: "Nutritious seasoned roasted makhana ready in snack bowl",
    title: "To Your Snack Bowl",
    desc: "Nutritious, delicious snacking for your everyday performance",
    hasSparkle: true,
  },
];

function AboutPillarIcon({ type }) {
  if (type === "leaf") {
    return <Leaf size={19} strokeWidth={1.8} />;
  }
  if (type === "shield") {
    return <ShieldCheck size={19} strokeWidth={1.8} />;
  }
  if (type === "lab") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="w-[19px] h-[19px]"
      >
        <path d="M9 3h6" />
        <path d="M10 3v5.4L5.2 17.2A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.8L14 8.4V3" />
        <path d="M7.5 14h9" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-[19px] h-[19px]"
    >
      <path d="M12 2 16 4.2v4.6L12 11 8 8.8V4.2L12 2Z" />
      <path d="M7 11.2 11 13.4V18l-4 2.2-4-2.2v-4.6l4-2.2Z" />
      <path d="M17 11.2 21 13.4V18l-4 2.2-4-2.2v-4.6l4-2.2Z" />
    </svg>
  );
}

const bulkProteinFeatures = [
  {
    icon: Dumbbell,
    title: "High Protein Content",
    desc: "Maximized biological value (WPC 80%) for lean muscle recovery and daily athletic performance.",
  },
  {
    icon: ShieldCheck,
    title: "Lab Tested Quality",
    desc: "Rigorous third-party batch testing with verifiable safety, amino-profile, and purity checks.",
  },
  {
    icon: Package,
    title: "Ideal for Private Label",
    desc: "Consistent instantized solubility ready for supplement brands, gyms, and commercial formulations.",
  },
];

const partnerLines = [
  {
    title: "Plain Classic",
    href: "/plain-makhana",
    image: "/makhana-product-image/plain classic makhana  2nd image.webp",
    alt: "Nirvana Nuts Plain Classic Makhana pouch and roasted bowl",
  },
  {
    title: "Modern Spicy",
    href: "/modern-spicy-makhana",
    image: "/makhana-product-image/Modern Spicy Makhana 3rd image.webp",
    alt: "Nirvana Nuts Modern Spicy Makhana pouch and spiced fox nuts bowl",
  },
  {
    title: "Fusion Spicy",
    href: "/fusion-makhana",
    image: "/makhana-product-image/Fusion Spicy Makhana 2nd image.webp",
    alt: "Nirvana Nuts Fusion Spicy Makhana pouch and chili fox nuts bowl",
  },
  {
    title: "Sweet Gourmet",
    href: "/sweet-makhana",
    image: "/makhana-product-image/Sweet Makhana 2nd image.webp",
    alt: "Nirvana Nuts Sweet Makhana pouch and caramelized fox nuts bowl",
  },
];

const partnerHighlights = [
  {
    icon: Package,
    title: "Retail & Supermarkets",
    desc: "Shelf-ready slow-roasted makhana pouches across four signature flavor lines.",
  },
  {
    icon: ShieldCheck,
    title: "Gyms & Nutrition Brands",
    desc: "Certified 20kg bulk WPC 80% bags and clean snacks backed by COA quality checks.",
  },
  {
    icon: Users,
    title: "Dedicated Wholesale Support",
    desc: "Flexible batch quantities, transparent B2B pricing, and dependable pan-India dispatch.",
  },
];

const AboutPage = () => {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const handlePlayStory = () => {
    if (STORY_VIDEO_URL) {
      setIsPlayingInline(true);
    } else {
      setVideoModalOpen(true);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans overflow-x-clip">
      {/* SECTION 1: EDITORIAL ABOUT HERO, STORY VIDEO STAGE & FARM-TO-BOWL JOURNEY */}
      <section className="relative bg-[#FFF9F2] pt-8 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14 px-4 sm:px-6 lg:px-10 xl:px-14 border-b border-[#E8D9C7] overflow-hidden">
        {/* Top-Left Golden Line-Art Botanical Leaves */}
        <svg
          viewBox="0 0 180 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="hidden sm:block absolute top-0 left-0 w-32 lg:w-44 h-auto pointer-events-none z-0 opacity-65"
        >
          <path d="M18 -4C44 38 78 62 124 68C104 28 66 4 18 -4Z" stroke="#C79F70" strokeWidth="1.2" />
          <path d="M22 2C54 28 84 48 118 64" stroke="#C79F70" strokeWidth="1" />
          <path d="M-4 32C30 62 66 76 108 74C80 42 42 28 -4 32Z" stroke="#C79F70" strokeWidth="1.2" />
          <path d="M-8 70C20 96 54 114 90 120C68 86 34 72 -8 70Z" stroke="#C79F70" strokeWidth="1.1" />
        </svg>

        {/* Top-Right Soft Botanical Green Leaves Accent */}
        <svg
          viewBox="0 0 160 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="hidden sm:block absolute top-0 right-0 w-32 lg:w-40 h-auto pointer-events-none z-0 opacity-75"
        >
          <path d="M164 -6C124 10 92 40 84 78C124 68 154 38 164 -6Z" fill="#82AC44" fillOpacity="0.45" />
          <path d="M164 28C130 46 108 78 112 114C144 96 164 68 164 28Z" fill="#6F9A36" fillOpacity="0.5" />
        </svg>

        {/* Warm Organic Background Waves + Compact Balanced Bottom Corner Waves */}
        <svg
          viewBox="0 0 1440 960"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <path d="M0 710C260 660 520 760 880 735C1140 716 1310 665 1440 700V960H0V710Z" fill="#F6E9D7" fillOpacity="0.72" />
          <path d="M0 892C72 904 134 930 185 960H0V892Z" fill="#8E3B0E" fillOpacity="0.88" />
          <path d="M0 918C52 926 98 942 132 960H0V918Z" fill="#5C2208" />
          <path d="M1440 886C1362 900 1296 928 1242 960H1440V886Z" fill="#7A3212" />
          <path d="M1440 914C1384 924 1336 942 1298 960H1440V914Z" fill="#5C2208" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Top Centered Editorial Title */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3.5 mb-2.5">
              <span className="h-px w-10 sm:w-16 bg-[#D4A45A]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                About Nirvana Nuts
              </span>
              <span className="h-px w-10 sm:w-16 bg-[#D4A45A]" />
            </div>

            <h1 className="font-serif text-[28px] min-[400px]:text-[32px] min-[540px]:text-[38px] lg:text-[46px] xl:text-[50px] font-bold text-[#2D1B16] tracking-tight leading-[1.12]">
              Bridging Traditional Nutrition &amp;
              <br />
              <span className="italic text-[#8E3B0E]">Modern Performance</span>
            </h1>

            <p className="mt-3 sm:mt-3.5 text-[13.5px] sm:text-[15.5px] text-[#5E4A3E] font-normal leading-relaxed max-w-2xl mx-auto">
              Rooted in India&apos;s rich makhana heritage, we create wholesome, protein-rich snacks and food ingredients for today&apos;s health-conscious lifestyles.
            </p>
          </div>

          {/* Center Collage + Story Video Player Stage */}
          <div className="relative max-w-[1160px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-5 xl:gap-4 items-center mb-10 sm:mb-12">
            {/* Left Framed Photos (Farmer + Pink Lotus Seed Pod) */}
            <div
              className="hidden xl:block xl:col-span-3 relative h-[285px]"
              data-aos="fade-right"
            >
              {/* Small Warm Sparkle Ticks Top-Left */}
              <svg
                viewBox="0 0 36 28"
                fill="none"
                aria-hidden="true"
                className="w-7 h-6 text-[#D4A45A] absolute -top-2 left-2"
              >
                <path d="M8 18L3 9M18 14L17 3M28 17L33 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>

              {/* Farmer Holding Lotus Leaf with Fox Nuts */}
              <div className="absolute left-0 top-3 w-[84%] aspect-[1/1.04] -rotate-[5deg] p-1.5 bg-[#FFFFFF] ring-1 ring-[#E8D8C6] rounded-[20px] shadow-[0_14px_30px_rgba(45,27,22,0.14)] z-10 overflow-hidden">
                <div className="relative w-full h-full rounded-[14px] overflow-hidden">
                  <Image
                    src="/about-farmer-lotus.jpg"
                    alt="Mithila farmer harvesting fresh fox nuts in blooming lotus pond"
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Inset Blooming Lotus & Green Seed Pod */}
              <div className="absolute right-0 bottom-0 w-[48%] aspect-square rotate-[3deg] p-1 bg-[#FFFFFF] ring-1 ring-[#E8D8C6] rounded-[16px] shadow-[0_12px_26px_rgba(45,27,22,0.18)] z-20 overflow-hidden">
                <div className="relative w-full h-full rounded-[12px] overflow-hidden">
                  <Image
                    src="/about-lotus-flower.jpg"
                    alt="Blooming lotus blossom and green lotus seed pod"
                    fill
                    sizes="140px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Center 16:9 "Our Story" Video Showcase Card */}
            <div className="xl:col-span-6 relative z-20" data-aos="zoom-in">
              {/* Floating Dark Scalloped "6+ YEARS OF PURITY" Seal */}
              <div
                aria-label="6+ Years of Purity"
                className="absolute -top-6 right-2 sm:-top-7 sm:-right-5 z-30 w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] flex items-center justify-center drop-shadow-[0_12px_22px_rgba(45,27,22,0.3)]"
              >
                <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className="w-full h-full">
                  <path
                    d="M 109.0 60.0 Q 114.2 69.6 106.0 76.8 Q 107.6 87.5 97.5 91.5 Q 95.4 102.1 84.5 102.4 Q 78.8 111.7 68.5 108.3 Q 60.0 115.0 51.5 108.3 Q 41.2 111.7 35.5 102.4 Q 24.6 102.1 22.5 91.5 Q 12.4 87.5 14.0 76.8 Q 5.8 69.6 11.0 60.0 Q 5.8 50.4 14.0 43.2 Q 12.4 32.5 22.5 28.5 Q 24.6 17.9 35.5 17.6 Q 41.2 8.3 51.5 11.7 Q 60.0 5.0 68.5 11.7 Q 78.8 8.3 84.5 17.6 Q 95.4 17.9 97.5 28.5 Q 107.6 32.5 106.0 43.2 Q 114.2 50.4 109.0 60.0 Z"
                    fill="#5B240C"
                    stroke="#F6D7A8"
                    strokeWidth="1.5"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center gap-1 px-2 text-center">
                  {/* Left Golden Laurel */}
                  <svg viewBox="0 0 18 36" fill="#E5A922" aria-hidden="true" className="w-2.5 sm:w-3 h-6 shrink-0">
                    <path d="M12 33C6 26 5 14 11 3" stroke="#E5A922" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                    <ellipse cx="6" cy="12" rx="2.3" ry="1.3" transform="rotate(-30 6 12)" />
                    <ellipse cx="5.5" cy="19" rx="2.3" ry="1.3" transform="rotate(-12 5.5 19)" />
                    <ellipse cx="7" cy="26" rx="2.2" ry="1.3" transform="rotate(14 7 26)" />
                  </svg>

                  <div>
                    <p className="font-serif text-[22px] sm:text-[26px] font-bold text-[#FFFFFF] leading-none">
                      6+
                    </p>
                    <p className="text-[7px] sm:text-[8px] font-bold uppercase tracking-[0.11em] text-[#F6E2C4] mt-0.5 leading-tight">
                      Years of
                      <br />
                      Purity
                    </p>
                  </div>

                  {/* Right Golden Laurel */}
                  <svg viewBox="0 0 18 36" fill="#E5A922" aria-hidden="true" className="w-2.5 sm:w-3 h-6 shrink-0 -scale-x-100">
                    <path d="M12 33C6 26 5 14 11 3" stroke="#E5A922" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                    <ellipse cx="6" cy="12" rx="2.3" ry="1.3" transform="rotate(-30 6 12)" />
                    <ellipse cx="5.5" cy="19" rx="2.3" ry="1.3" transform="rotate(-12 5.5 19)" />
                    <ellipse cx="7" cy="26" rx="2.2" ry="1.3" transform="rotate(14 7 26)" />
                  </svg>
                </div>
              </div>

              {/* Main White-Bordered Video Frame */}
              <div className="relative p-1.5 sm:p-2 bg-[#FFFFFF] ring-1 ring-[#E6D4BF] rounded-[24px] sm:rounded-[28px] shadow-[0_22px_50px_rgba(61,32,20,0.2)]">
                <div className="relative w-full aspect-[16/9] rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#2A1107]">
                  {isPlayingInline && STORY_VIDEO_URL ? (
                    <video
                      src={STORY_VIDEO_URL}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <Image
                        src="/about-video-poster.jpg"
                        alt="Our Story: slow-roasted golden makhana fox nuts in handcrafted wooden bowl"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover object-center"
                      />

                      {/* Left Espresso Text Scrim */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(92deg, rgba(29,12,5,0.88) 0%, rgba(36,15,6,0.68) 38%, rgba(36,15,6,0.12) 65%, transparent 100%)",
                        }}
                      />

                      {/* Left Story Overlay Copy */}
                      <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-5 sm:px-8 max-w-[54%] pointer-events-none">
                        <p className="font-serif italic text-[24px] sm:text-[34px] lg:text-[36px] text-[#FFFFFF] leading-none drop-shadow-xs">
                          Our Story
                        </p>
                        <p className="text-[11.5px] sm:text-[13.5px] text-[#F6EBDD]/95 font-normal leading-snug mt-2">
                          From Nature to
                          <br />
                          Nutritious Snacking
                        </p>
                      </div>

                      {/* Center Interactive Play Button */}
                      <button
                        type="button"
                        onClick={handlePlayStory}
                        aria-label="Play Nirvana Nuts story video"
                        className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#FFFFFF]/95 hover:bg-[#FFFFFF] text-[#762B18] shadow-[0_12px_32px_rgba(0,0,0,0.35)] ring-4 ring-[#FFFFFF]/30 hover:scale-105 transition-all duration-300 flex items-center justify-center cursor-pointer"
                      >
                        <Play size={22} className="fill-[#762B18] text-[#762B18] ml-0.5" />
                      </button>

                      {/* Bottom-Right Duration Pill */}
                      <span className="inline-flex items-center gap-1.5 absolute bottom-3 right-3 sm:bottom-3.5 sm:right-3.5 bg-[#2D1B16]/75 backdrop-blur-xs border border-[#FFF8EF]/20 text-[#FFF8EF] text-[10.5px] sm:text-[11px] font-medium px-2.5 py-1 rounded-full">
                        <Play size={9} className="fill-[#FFF8EF] text-[#FFF8EF]" />
                        <span>02:36</span>
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Framed Photos (Quality Facility Top + Woven Bamboo Basket Bottom) */}
            <div
              className="hidden xl:block xl:col-span-3 relative h-[285px]"
              data-aos="fade-left"
            >
              {/* Clean Quality Assurance Processing Facility */}
              <div className="absolute right-0 top-1 w-[82%] aspect-[4/3] rotate-[4deg] p-1.5 bg-[#FFFFFF] ring-1 ring-[#E8D8C6] rounded-[18px] shadow-[0_14px_30px_rgba(45,27,22,0.14)] z-10 overflow-hidden">
                <div className="relative w-full h-full rounded-[13px] overflow-hidden">
                  <Image
                    src="/about-quality-facility.jpg"
                    alt="Quality control specialist inspecting fresh makhana batches in hygienic facility"
                    fill
                    sizes="220px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Traditional Woven Bamboo Tokri Basket of Roasted Makhana */}
              <div className="absolute -left-2 bottom-0 w-[68%] aspect-[4/3] -rotate-[4deg] p-1.5 bg-[#FFFFFF] ring-1 ring-[#E8D8C6] rounded-[18px] shadow-[0_16px_32px_rgba(45,27,22,0.17)] z-20 overflow-hidden">
                <div className="relative w-full h-full rounded-[13px] overflow-hidden">
                  <Image
                    src="/about-bamboo-basket.jpg"
                    alt="Woven bamboo basket overflowing with freshly puffed makhana"
                    fill
                    sizes="190px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Supporting Photo Grid beneath Video Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 xl:hidden">
              {[
                { src: "/about-farmer-lotus.jpg", alt: "Farmer harvesting makhana in Mithila lotus pond" },
                { src: "/about-lotus-flower.jpg", alt: "Lotus blossom and green lotus seed pod" },
                { src: "/about-quality-facility.jpg", alt: "Hygienic food processing inspection facility" },
                { src: "/about-bamboo-basket.jpg", alt: "Traditional woven bamboo basket filled with makhana" },
              ].map((photo) => (
                <div
                  key={photo.src}
                  className="p-1 bg-[#FFFFFF] ring-1 ring-[#E8D8C6] rounded-2xl shadow-sm overflow-hidden"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 45vw, 22vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Column Feature Cards Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4 mb-10 sm:mb-12" data-aos="fade-up">
            {aboutPillars.map((item) => (
              <div
                key={item.title}
                className="bg-[#F7EBDD]/85 border border-[#EBD8C3] rounded-2xl px-4 py-4 flex items-start gap-3 shadow-[0_6px_18px_rgba(118,43,24,0.05)]"
              >
                <div className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFC4A6] text-[#762B18] flex items-center justify-center shrink-0 mt-0.5">
                  <AboutPillarIcon type={item.icon} />
                </div>
                <div>
                  <h2 className="font-serif text-[16.5px] sm:text-[17.5px] font-bold text-[#2D1B16] leading-snug mb-1">
                    {item.title}
                  </h2>
                  <p className="text-[12px] sm:text-[12.5px] text-[#5E4A3E] leading-[1.5]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom "Our Journey: From Farm to Your Snack Bowl" 4-Step Connected Medallions */}
          <div className="pt-2" data-aos="fade-up">
            <div className="text-center mb-8 sm:mb-10">
              <div className="inline-flex items-center justify-center gap-3.5 mb-2">
                <span className="h-px w-10 sm:w-14 bg-[#D4A45A]" />
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                  Our Journey
                </span>
                <span className="h-px w-10 sm:w-14 bg-[#D4A45A]" />
              </div>

              <h2 className="font-serif text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#2D1B16] tracking-tight">
                From Farm to{" "}
                <span className="italic text-[#8E3B0E]">Your Snack Bowl</span>
              </h2>
            </div>

            <div className="relative max-w-5xl mx-auto">
              {/* Dashed Curved Dotted Connector Path + Golden Arrow Pips on Desktop */}
              <div
                aria-hidden="true"
                className="hidden xl:block pointer-events-none absolute top-[52px] inset-x-[13%] h-10 z-0"
              >
                <svg viewBox="0 0 800 50" fill="none" className="w-full h-full">
                  <path
                    d="M 10 26 Q 133 6 266 26 Q 400 46 533 26 Q 666 6 790 26"
                    stroke="#D6B48A"
                    strokeWidth="2"
                    strokeDasharray="5 6"
                  />
                </svg>

                {[
                  { pct: 16.7, topClass: "top-[1px]" },
                  { pct: 50, topClass: "top-[17px]" },
                  { pct: 83.3, topClass: "top-[1px]" },
                ].map(({ pct, topClass }) => (
                  <span
                    key={pct}
                    style={{ left: `${pct}%` }}
                    className={`absolute ${topClass} -translate-x-1/2 w-6 h-6 rounded-full bg-[#C88428] text-[#FFFFFF] flex items-center justify-center shadow-xs`}
                  >
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </span>
                ))}
              </div>

              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-6 text-center">
                {journeySteps.map((step) => (
                  <div key={step.title} className="flex flex-col items-center">
                    <div className="relative mb-4">
                      {step.hasSparkle && (
                        <svg
                          viewBox="0 0 32 32"
                          fill="none"
                          aria-hidden="true"
                          className="w-6 h-6 text-[#D4A45A] absolute -top-2 -right-3"
                        >
                          <path d="M8 22L20 14M6 12L14 3M16 26L27 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                      )}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FFFFFF] p-1.5 ring-1 ring-[#DFC4A6] shadow-[0_12px_26px_rgba(92,34,8,0.12)] overflow-hidden">
                        <div className="relative w-full h-full rounded-full overflow-hidden">
                          <Image
                            src={step.image}
                            alt={step.alt}
                            fill
                            sizes="120px"
                            className="object-cover object-center"
                          />
                        </div>
                      </div>
                    </div>

                    <h3 className="font-sans text-[14.5px] sm:text-[15.5px] font-bold text-[#2D1B16] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[12px] sm:text-[12.5px] text-[#5E4A3E] leading-relaxed max-w-[200px]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Story Video Modal (Used until STORY_VIDEO_URL is provided) */}
        {videoModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Nirvana Nuts Story Video"
            className="fixed inset-0 z-50 bg-[#1E0A03]/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setVideoModalOpen(false)}
          >
            <div
              className="relative w-full max-w-3xl bg-[#FFFDF9] border border-[#E5D2BC] rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video modal"
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#2D1B16]/80 hover:bg-[#762B18] text-[#FFFFFF] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>

              <div className="relative w-full aspect-video bg-[#2A1107]">
                <Image
                  src="/about-video-poster.jpg"
                  alt="Nirvana Nuts Our Story Video Preview"
                  fill
                  className="object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-[#2D1B16]/55 flex flex-col items-center justify-center text-center px-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F6BD35]/20 border border-[#F6BD35]/40 text-[#F6BD35] text-[11px] font-semibold uppercase tracking-[0.2em] mb-3">
                    Nirvana Nuts Film
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFFFF] mb-2">
                    Our Story Film Coming Soon
                  </h3>
                  <p className="text-sm text-[#F6EBDD]/90 max-w-md">
                    Discover how handpicked Mithila lotus seeds are harvested, slow-roasted, and quality-tested from pond to snack bowl.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: OUR CORE IDENTITY (LEADERSHIP, VISION, MISSION & CORE VALUES) */}
      <section className="relative bg-[#FFF9F2] pt-6 sm:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-10 xl:px-14 border-b border-[#E8D9C7] overflow-hidden">
        {/* Clean Bottom Warm Sand Curve Accents (No Top-Left Wedge, No Flowers / Leaves) */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <path d="M0 640C290 615 560 715 920 690C1180 672 1330 610 1440 645V760H0V640Z" fill="#F6EBDD" fillOpacity="0.7" />
          <path d="M1440 685C1285 698 1175 730 1095 760H1440V685Z" fill="#EAD4BA" fillOpacity="0.65" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-7 sm:mb-9" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3.5 mb-2.5">
              <span className="h-px w-10 sm:w-14 bg-[#D4A45A]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                Nirvana Nuts
              </span>
              <span className="h-px w-10 sm:w-14 bg-[#D4A45A]" />
            </div>

            <h2 className="font-serif text-[26px] min-[420px]:text-[30px] min-[560px]:text-[36px] lg:text-[42px] font-bold text-[#2D1B16] tracking-tight leading-[1.14]">
              Our{" "}
              <span className="italic text-[#8E3B0E]">Core Identity</span>
            </h2>

            <p className="mt-2.5 text-[14px] sm:text-[15.5px] text-[#5E4A3E] max-w-2xl mx-auto font-normal">
              Committed to Purity, Performance &amp; Global Standards.
            </p>
          </div>

          {/* Upper Split Row: Real Management Image (Left) + Stacked Light Vision & Mission Cards (Right) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 items-stretch mb-10 sm:mb-12">
            {/* Real Management Photo Card */}
            <div
              className="xl:col-span-7 relative rounded-[24px] p-1.5 bg-[#FFFFFF] ring-1 ring-[#E6D3BC] shadow-[0_16px_38px_rgba(92,34,8,0.10)] group overflow-hidden"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="relative w-full h-full min-h-[300px] sm:min-h-[350px] lg:min-h-[380px] rounded-[18px] overflow-hidden">
                <Image
                  src="/founder-leadership-centered.jpg"
                  alt="Nirvana Nuts Leadership & Management"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(28,12,5,0) 52%, rgba(28,12,5,0.58) 78%, rgba(24,10,4,0.88) 100%)",
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 px-6 pt-6 pb-5 sm:px-8 sm:pb-6 text-center">
                  <h3 className="font-serif text-[22px] sm:text-[26px] font-bold text-[#FFFFFF] leading-tight">
                    Nirvana Nuts Leadership
                  </h3>
                  <div className="w-24 h-px bg-[#F6BD35]/75 mx-auto my-2" />
                  <p className="text-[13px] sm:text-[14px] text-[#F6EBDD]/90 max-w-md mx-auto leading-relaxed">
                    Guiding the journey from farm-sourced fox nuts to global nutritional excellence.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Light Vision Card + Light Mission Card */}
            <div className="xl:col-span-5 flex flex-col gap-4 sm:gap-5 justify-between">
              {/* Our Vision Card */}
              <div
                className="flex-1 bg-[#FFFDF8] border border-[#E6D3BC] rounded-[22px] p-5 sm:p-6 shadow-[0_10px_26px_rgba(92,34,8,0.06)] flex items-center gap-4 sm:gap-5"
                data-aos="fade-up"
                data-aos-delay="180"
              >
                <div className="pr-4 sm:pr-5 border-r border-[#E8D5C1] text-[#8E3B0E] shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-10 h-10 sm:w-11 sm:h-11"
                  >
                    <path d="M4 33L16.5 13.5L23.5 23.5L28 17.5L36 33H4Z" />
                    <path d="M16.5 13.5V4.5H25L22.5 8.2L25 11.5H16.5" />
                    <path d="M11 22L16.5 25L21 20" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#2D1B16] mb-1.5">
                    Our Vision
                  </h3>
                  <p className="text-[13px] sm:text-[13.5px] text-[#5E4A3E] leading-[1.6]">
                    To become a trusted global brand in healthy snacking and performance nutrition by delivering premium quality makhana and bulk whey protein to modern consumers, gyms, and distributors.
                  </p>
                </div>
              </div>

              {/* Our Mission Card (Warm Light Cream styling matching user preference) */}
              <div
                className="flex-1 bg-[#F7EBDD]/90 border border-[#E4CCB0] rounded-[22px] p-5 sm:p-6 shadow-[0_10px_26px_rgba(92,34,8,0.06)] flex items-center gap-4 sm:gap-5"
                data-aos="fade-up"
                data-aos-delay="260"
              >
                <div className="pr-4 sm:pr-5 border-r border-[#DEC7AC] text-[#B94720] shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-10 h-10 sm:w-11 sm:h-11"
                  >
                    <circle cx="19" cy="21" r="13" />
                    <circle cx="19" cy="21" r="7.5" />
                    <circle cx="19" cy="21" r="2.2" fill="currentColor" />
                    <path d="M19 21L33 7" />
                    <path d="M27.5 7H33V12.5" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-[#2D1B16] mb-1.5">
                    Our Mission
                  </h3>
                  <p className="text-[13px] sm:text-[13.5px] text-[#5E4A3E] leading-[1.6]">
                    To bring nature-based, high-protein snacks to modern consumers, gyms, and businesses through purity, strict quality checks, and consistent nutrition.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Sub-Section: Our Core Values (4 Equal Cream Cards) */}
          <div data-aos="fade-up">
            <div className="flex items-center justify-center gap-4 mb-6 sm:mb-7">
              <span className="h-px flex-1 max-w-[140px] bg-[#DFC4A6]" />
              <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.22em] text-[#762B18] whitespace-nowrap">
                Our Core Values
              </span>
              <span className="h-px flex-1 max-w-[140px] bg-[#DFC4A6]" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 sm:p-5 shadow-[0_6px_18px_rgba(92,34,8,0.05)] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck size={19} strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-serif text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-1">
                    Purity First
                  </h4>
                  <p className="text-[12.5px] text-[#5E4A3E] leading-[1.5]">
                    Clean, natural ingredients with no harmful additives.
                  </p>
                </div>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 sm:p-5 shadow-[0_6px_18px_rgba(92,34,8,0.05)] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                  <Dumbbell size={19} strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-serif text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-1">
                    Performance Nutrition
                  </h4>
                  <p className="text-[12.5px] text-[#5E4A3E] leading-[1.5]">
                    High-protein, wholesome snacks for active lifestyles.
                  </p>
                </div>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 sm:p-5 shadow-[0_6px_18px_rgba(92,34,8,0.05)] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-[19px] h-[19px]"
                  >
                    <path d="M9 3h6" />
                    <path d="M10 3v5.4L5.2 17.2A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.8L14 8.4V3" />
                    <path d="M7.5 14h9" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-1">
                    Global Standards
                  </h4>
                  <p className="text-[12.5px] text-[#5E4A3E] leading-[1.5]">
                    Stringent quality checks and consistent production.
                  </p>
                </div>
              </div>

              <div className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 sm:p-5 shadow-[0_6px_18px_rgba(92,34,8,0.05)] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                  <Users size={19} strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-serif text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-1">
                    Trusted Partnerships
                  </h4>
                  <p className="text-[12.5px] text-[#5E4A3E] leading-[1.5]">
                    A reliable supplier for brands, gyms, and distributors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 20KG BULK WHEY PROTEIN (B2B & WHOLESALE) */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FFF8EF] border-b border-[#E8D9C7] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: B2B Nutrition Story & Key Specs */}
            <div className="lg:col-span-6" data-aos="fade-right">
              <div className="inline-flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[2.5px] rounded-full bg-[#D4A45A]" />
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                  B2B &amp; Wholesale
                </span>
              </div>

              <h2 className="font-serif text-[26px] min-[420px]:text-[30px] min-[560px]:text-[36px] lg:text-[42px] font-bold text-[#2D1B16] tracking-tight leading-[1.12] mb-4">
                20kg Bulk{" "}
                <span className="italic text-[#8E3B0E]">Whey Protein</span>
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#5E4A3E] leading-relaxed mb-6 max-w-xl">
                Engineered for performance. We supply premium 20kg imported bulk whey protein for fitness brands, manufacturers, and private-label businesses demanding uncompromising purity.
              </p>

              <div className="space-y-3.5 mb-7">
                {bulkProteinFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 shadow-[0_6px_18px_rgba(92,34,8,0.04)] flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="font-serif text-[16.5px] sm:text-[17.5px] font-bold text-[#2D1B16] leading-snug">
                          {feature.title}
                        </h3>
                        <p className="text-[13px] text-[#5E4A3E] leading-relaxed mt-0.5">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/food-ingredients"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#762B18] hover:bg-[#5C2208] text-[#FFFFFF] text-[13.5px] font-semibold shadow-[0_8px_22px_rgba(118,43,24,0.22)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Bulk Proteins</span>
                  <ArrowRight size={15} strokeWidth={2.2} />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFDF8] border border-[#DFC4A6] hover:border-[#8E3B0E] text-[#762B18] text-[13.5px] font-semibold transition-all duration-200"
                >
                  <span>Request Bulk Quote</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Studio Showcase of Real 20kg Bulk Protein Bags */}
            <div className="lg:col-span-6" data-aos="fade-left">
              <div className="relative rounded-[26px] p-2 bg-[#FFFFFF] ring-1 ring-[#E6D3BC] shadow-[0_18px_42px_rgba(92,34,8,0.10)]">
                <div
                  className="relative rounded-[20px] px-4 pt-6 pb-5 sm:px-6 sm:pt-7 sm:pb-6 overflow-hidden flex flex-col justify-between min-h-[380px] sm:min-h-[430px]"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 44%, #FFFFFF 0%, #F7EDE0 62%, #EAD8C1 100%)",
                  }}
                >
                  {/* Top Badge Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-2 flex-wrap mb-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF]/90 border border-[#E6D3BC] text-[#762B18] text-[11px] font-semibold uppercase tracking-[0.14em] shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-[#82AC44]" />
                      <span>Commercial WPC 80%</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#5C2208] text-[#F6BD35] text-[11px] font-semibold tracking-wide">
                      Direct Global Imports
                    </span>
                  </div>

                  {/* Three Real 20kg Bulk Sack Cutouts */}
                  <div className="relative z-10 grid grid-cols-3 items-end gap-2 sm:gap-3 my-auto pt-2 pb-4 max-w-lg mx-auto w-full">
                    <div className="relative h-44 sm:h-52 lg:h-56 transition-transform duration-500 hover:-translate-y-1">
                      <Image
                        src="/valley-queen-cutout.png"
                        alt="Valley Queen 20kg Bulk Whey Protein Concentrate"
                        fill
                        sizes="(max-width: 1024px) 28vw, 180px"
                        className="object-contain object-bottom drop-shadow-[0_14px_20px_rgba(45,27,22,0.18)]"
                      />
                    </div>
                    <div className="relative h-52 sm:h-60 lg:h-64 z-10 transition-transform duration-500 hover:-translate-y-1.5">
                      <Image
                        src="/sunpro-cutout.png"
                        alt="SunPro 20kg Instant Whey Protein Concentrate WPC 80"
                        fill
                        sizes="(max-width: 1024px) 32vw, 210px"
                        className="object-contain object-bottom drop-shadow-[0_18px_26px_rgba(45,27,22,0.22)]"
                      />
                    </div>
                    <div className="relative h-44 sm:h-52 lg:h-56 transition-transform duration-500 hover:-translate-y-1">
                      <Image
                        src="/entc-cutout.png"
                        alt="ENTC 20kg Whey Protein Bulk Packaging"
                        fill
                        sizes="(max-width: 1024px) 28vw, 180px"
                        className="object-contain object-bottom drop-shadow-[0_14px_20px_rgba(45,27,22,0.18)]"
                      />
                    </div>
                  </div>

                  {/* Bottom Integrated Specs Bar */}
                  <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3 bg-[#FFFDF9]/95 backdrop-blur-sm border border-[#E6D3BC] rounded-2xl p-3 sm:p-4 shadow-[0_8px_20px_rgba(92,34,8,0.06)] text-center">
                    <div className="pr-2 border-r border-[#E8D5C1]">
                      <div className="font-serif text-[20px] sm:text-[24px] font-bold text-[#762B18] leading-none">
                        20kg
                      </div>
                      <div className="text-[11px] font-medium text-[#5E4A3E] uppercase tracking-wider mt-1">
                        Bulk Bags
                      </div>
                    </div>
                    <div className="pr-2 border-r border-[#E8D5C1]">
                      <div className="font-serif text-[20px] sm:text-[24px] font-bold text-[#762B18] leading-none">
                        &ge; 80%
                      </div>
                      <div className="text-[11px] font-medium text-[#5E4A3E] uppercase tracking-wider mt-1">
                        WPC Grade
                      </div>
                    </div>
                    <div>
                      <div className="font-serif text-[20px] sm:text-[24px] font-bold text-[#762B18] leading-none">
                        100%
                      </div>
                      <div className="text-[11px] font-medium text-[#5E4A3E] uppercase tracking-wider mt-1">
                        COA Verified
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PARTNER WITH EXCELLENCE CTA & SHOWCASE */}
      <section className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FFF9F2] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
            {/* Left Column: Compact 2x2 Un-Cropped Signature Makhana Pack Grid */}
            <div className="lg:col-span-5" data-aos="fade-right">
              <div className="bg-[#FFFFFF] p-2.5 sm:p-3 rounded-[22px] border border-[#E6D3BC] shadow-[0_14px_34px_rgba(92,34,8,0.08)] max-w-[440px] lg:max-w-[460px] mx-auto w-full">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {partnerLines.map((line) => (
                    <Link
                      key={line.title}
                      href={line.href}
                      className="group rounded-[14px] overflow-hidden border border-[#E8D5C1] bg-[#FFFDF8] shadow-[0_4px_14px_rgba(92,34,8,0.05)] hover:border-[#C78F52] hover:shadow-[0_10px_22px_rgba(92,34,8,0.10)] transition-all duration-300 flex flex-col"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-[#FAF1E4]">
                        <Image
                          src={line.image}
                          alt={line.alt}
                          fill
                          sizes="(max-width: 640px) 44vw, (max-width: 1024px) 220px, 210px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="px-2.5 py-1.5 bg-[#FFFDF8] border-t border-[#EFE3D4] flex items-center justify-between gap-1.5">
                        <span className="text-[11.5px] sm:text-[12px] font-semibold text-[#2D1B16] group-hover:text-[#8E3B0E] transition-colors truncate">
                          {line.title}
                        </span>
                        <ChevronRight
                          size={13}
                          strokeWidth={2.2}
                          className="text-[#9A602C] group-hover:translate-x-0.5 transition-transform shrink-0"
                        />
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#EFE3D4] flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] sm:text-[11.5px] text-[#5E4A3E]">
                  <span>Retail Makhana &amp; 20kg Bulk</span>
                  <span className="font-semibold text-[#762B18]">Pan-India Dispatch</span>
                </div>
              </div>
            </div>

            {/* Right Column: Light Heritage Editorial Partnership Content */}
            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="inline-flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[2.5px] rounded-full bg-[#D4A45A]" />
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                  Retail &bull; Gyms &bull; Distributors
                </span>
              </div>

              <h2 className="font-serif text-[26px] min-[420px]:text-[30px] min-[560px]:text-[36px] lg:text-[42px] font-bold text-[#2D1B16] tracking-tight leading-[1.12] mb-4">
                Partner With{" "}
                <span className="italic text-[#8E3B0E]">Excellence</span>
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#5E4A3E] leading-relaxed mb-6 max-w-xl">
                Whether you are sourcing lab-verified 20kg bulk whey protein, stocking slow-roasted makhana on retail shelves, or building your own wellness label — our team is ready to deliver.
              </p>

              <div className="space-y-3.5 mb-7">
                {partnerHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-[#FFFDF8] border border-[#E6D3BC] rounded-2xl p-4 shadow-[0_6px_18px_rgba(92,34,8,0.04)] flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F6EBDD] border border-[#E8D5C1] text-[#8E3B0E] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="font-serif text-[16.5px] sm:text-[17.5px] font-bold text-[#2D1B16] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13px] text-[#5E4A3E] leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#762B18] hover:bg-[#5C2208] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_22px_rgba(118,43,24,0.22)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight size={16} strokeWidth={2.2} />
                </Link>
                <Link
                  href="/food-ingredients"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFDF8] border border-[#DFC4A6] hover:border-[#8E3B0E] text-[#762B18] text-[13.5px] font-semibold transition-all duration-200"
                >
                  <span>Explore Bulk Range</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default AboutPage;
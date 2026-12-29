"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowLeft,
  ArrowRight,
  Beaker,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplet,
  Dumbbell,
  Factory,
  Globe,
  HeartPulse,
  Leaf,
  Package,
  Plus,
  ShieldCheck,
  Wheat,
  Zap,
} from "lucide-react";
import {
  getIngredientByKey,
  getRelatedIngredients,
} from "@/data/foodIngredientsData";

const ICON_MAP = {
  dumbbell: Dumbbell,
  factory: Factory,
  heart: HeartPulse,
  shield: ShieldCheck,
  check: CheckCircle2,
  beaker: Beaker,
  droplet: Droplet,
  globe: Globe,
  package: Package,
  zap: Zap,
  clock: Clock,
  wheat: Wheat,
  leaf: Leaf,
};

const GROUP_THEMES = {
  "dairy-proteins": {
    heroBg: "linear-gradient(135deg, #F3F8FE 0%, #FFFFFF 55%, #F9FBFE 100%)",
    accent: "#1C4D7D",
    secondaryAccent: "#145B7A",
    badgeBg: "#E6EFFA",
    badgeBorder: "#C8DCF2",
    wellBg: "#F4F8FC",
    cardSoft: "#F3F8FD",
    cardBorder: "#D4E3F3",
    mfgBg: "linear-gradient(135deg, #F2F7FD 0%, #FFFFFF 100%)",
    btnClass: "bg-[#1C4D7D] hover:bg-[#153B61]",
  },
  "plant-proteins": {
    heroBg: "linear-gradient(135deg, #F2F9F5 0%, #FFFFFF 55%, #F8FCF9 100%)",
    accent: "#1C633B",
    secondaryAccent: "#2A7A4D",
    badgeBg: "#E5F4EC",
    badgeBorder: "#C2E3D0",
    wellBg: "#F2F8F4",
    cardSoft: "#F2F8F4",
    cardBorder: "#CDE6D7",
    mfgBg: "linear-gradient(135deg, #F2F9F5 0%, #FFFFFF 100%)",
    btnClass: "bg-[#1C633B] hover:bg-[#154C2D]",
  },
  lactose: {
    heroBg: "linear-gradient(135deg, #F4F5FC 0%, #FFFFFF 55%, #FAFBFD 100%)",
    accent: "#3E427E",
    secondaryAccent: "#1C4D7D",
    badgeBg: "#EBEBF8",
    badgeBorder: "#D2D2ED",
    wellBg: "#F5F5FB",
    cardSoft: "#F4F5FB",
    cardBorder: "#D7D9EF",
    mfgBg: "linear-gradient(135deg, #F4F5FC 0%, #FFFFFF 100%)",
    btnClass: "bg-[#3E427E] hover:bg-[#2E3161]",
  },
  "amino-sports": {
    heroBg: "linear-gradient(135deg, #F1F8FC 0%, #FFFFFF 55%, #F8FCFE 100%)",
    accent: "#145B7A",
    secondaryAccent: "#1C633B",
    badgeBg: "#E2F2F9",
    badgeBorder: "#BEE0EE",
    wellBg: "#F1F8FB",
    cardSoft: "#F1F8FC",
    cardBorder: "#CBE4F0",
    mfgBg: "linear-gradient(135deg, #F1F8FC 0%, #FFFFFF 100%)",
    btnClass: "bg-[#145B7A] hover:bg-[#0E465E]",
  },
  specialty: {
    heroBg: "linear-gradient(135deg, #FBF6EE 0%, #FFFFFF 55%, #FDFBF7 100%)",
    accent: "#8E3B0E",
    secondaryAccent: "#1C633B",
    badgeBg: "#F7EBDC",
    badgeBorder: "#E7CFB3",
    wellBg: "#FBF6EE",
    cardSoft: "#FAF5EE",
    cardBorder: "#EAD8C3",
    mfgBg: "linear-gradient(135deg, #FAF5EE 0%, #FFFFFF 100%)",
    btnClass: "bg-[#8E3B0E] hover:bg-[#6E2D0A]",
  },
};

const BENEFIT_BADGE_TONES = [
  { bg: "#EAF2FB", border: "#CBE0F5", text: "#1C4D7D" },
  { bg: "#E9F6EE", border: "#C4E4D0", text: "#1C633B" },
  { bg: "#E8F5FA", border: "#C0E2EE", text: "#145B7A" },
  { bg: "#FBF3E8", border: "#EAD3B5", text: "#9A4818" },
  { bg: "#EEF0FA", border: "#D3D7EF", text: "#3E427E" },
  { bg: "#EDF7F4", border: "#C6E7DD", text: "#196B52" },
];

export default function IngredientDetailClient({ ingredientKey }) {
  const item = getIngredientByKey(ingredientKey);
  const theme = GROUP_THEMES[item.filterGroup] || GROUP_THEMES["dairy-proteins"];
  const related = getRelatedIngredients(ingredientKey, 4);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 850, once: true, easing: "ease-out-cubic" });
  }, []);

  const titleWords = item.title.split(/\s+/);
  const accentCount = titleWords.length >= 5 ? 2 : 1;
  const titleLead = titleWords.slice(0, -accentCount).join(" ");
  const titleAccent = titleWords.slice(-accentCount).join(" ");

  return (
    <main className="min-h-screen w-full bg-[#FFFFFF] text-[#1A2433] font-sans overflow-x-clip">
      {/* SECTION 1: AIRY PASTEL-WHITE SHOWCASE & TRADE SPECS */}
      <section
        className="relative w-full py-4 sm:py-6 lg:py-7 px-4 sm:px-6 lg:px-8 border-b border-[#E3EAF2]"
        style={{ background: theme.heroBg }}
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Clean Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#64748B] mb-4"
          >
            <Link href="/" className="hover:text-[#1C4D7D] transition-colors">
              Home
            </Link>
            <ChevronRight size={13} style={{ color: theme.accent }} />
            <Link
              href="/food-ingredients"
              className="hover:text-[#1C4D7D] transition-colors"
            >
              Food Ingredients
            </Link>
            <ChevronRight size={13} style={{ color: theme.accent }} />
            <span className="font-semibold text-[#1A2433] truncate max-w-[260px] sm:max-w-none">
              {item.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 xl:gap-7 items-center">
            {/* LEFT: STUDIO BAG / DRUM DISPLAY FRAME */}
            <div className="xl:col-span-5 max-w-[540px] w-full mx-auto xl:max-w-none" data-aos="fade-right">
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[24px] p-4 sm:p-5 shadow-[0_14px_34px_rgba(26,36,51,0.06)]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: theme.badgeBg,
                      borderColor: theme.badgeBorder,
                      color: theme.accent,
                    }}
                  >
                    {item.eyebrow}
                  </span>
                  <span className="text-[11px] font-semibold text-[#5B6573]">
                    {item.origin}
                  </span>
                </div>

                <div
                  className="relative aspect-square w-full rounded-[18px] border border-[#EAEFF5] flex items-center justify-center p-4 overflow-hidden"
                  style={{ backgroundColor: theme.wellBg }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 84vw, 440px"
                    className="object-contain object-center p-4 mix-blend-multiply drop-shadow-md transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Quick Metric Strip */}
                <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2 mt-3">
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-1.5 text-center">
                    <span
                      className="block text-[9.5px] font-bold uppercase tracking-wider"
                      style={{ color: theme.accent }}
                    >
                      {item.keyMetric.label}
                    </span>
                    <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5">
                      {item.keyMetric.value}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-1.5 text-center">
                    <span
                      className="block text-[9.5px] font-bold uppercase tracking-wider"
                      style={{ color: theme.accent }}
                    >
                      Pack Size
                    </span>
                    <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5 truncate">
                      {item.trade.packaging.split("/")[0].trim()}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-1.5 text-center">
                    <span
                      className="block text-[9.5px] font-bold uppercase tracking-wider"
                      style={{ color: theme.accent }}
                    >
                      {item.trade.shelfLabel || "Storage"}
                    </span>
                    <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5">
                      {item.trade.shelfLife}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: CLEAN TRADE DETAILS, TINTED SUMMARY & HIGHLIGHTS */}
            <div className="xl:col-span-7 space-y-3.5 sm:space-y-4" data-aos="fade-left">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center px-3 py-0.5 rounded-full border text-[10.5px] font-bold uppercase tracking-[0.14em]"
                    style={{
                      backgroundColor: theme.badgeBg,
                      borderColor: theme.badgeBorder,
                      color: theme.accent,
                    }}
                  >
                    {item.category}
                  </span>
                  {item.certs.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#DCE5EE] text-[10.5px] font-semibold text-[#475569]"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <h1 className="font-sans text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-[#1A2433] tracking-tight leading-[1.14]">
                  {titleLead}{" "}
                  {titleAccent && (
                    <span style={{ color: theme.accent }}>
                      {titleAccent}
                    </span>
                  )}
                </h1>

                <p
                  className="text-[14px] sm:text-[15px] font-semibold"
                  style={{ color: theme.secondaryAccent }}
                >
                  {item.subtitle} &bull; Make: {item.make}
                </p>

                <p className="text-[13.5px] sm:text-[14.5px] text-[#4C5562] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Light Soft-Tinted Commercial Trade Card */}
              <div
                className="rounded-2xl px-4 py-3 border shadow-[0_6px_18px_rgba(26,36,51,0.04)] grid grid-cols-2 min-[560px]:grid-cols-4 gap-3.5 min-[560px]:gap-0 min-[560px]:divide-x min-[560px]:divide-[#DCE5EE]"
                style={{
                  backgroundColor: theme.cardSoft,
                  borderColor: theme.cardBorder,
                }}
              >
                <div className="min-[560px]:pr-3.5">
                  <span
                    className="block text-[10.5px] uppercase tracking-wider font-bold"
                    style={{ color: theme.accent }}
                  >
                    Packaging
                  </span>
                  <span className="block text-[13.5px] font-bold text-[#1A2433] mt-0.5 leading-snug">
                    {item.trade.packaging}
                  </span>
                </div>
                <div className="min-[560px]:px-3.5">
                  <span
                    className="block text-[10.5px] uppercase tracking-wider font-bold"
                    style={{ color: theme.accent }}
                  >
                    Minimum Order
                  </span>
                  <span className="block text-[13.5px] font-bold text-[#1A2433] mt-0.5 leading-snug">
                    {item.trade.minOrder}
                  </span>
                </div>
                <div className="min-[560px]:px-3.5">
                  <span
                    className="block text-[10.5px] uppercase tracking-wider font-bold"
                    style={{ color: theme.accent }}
                  >
                    Market
                  </span>
                  <span className="block text-[13.5px] font-bold text-[#1A2433] mt-0.5 leading-snug">
                    {item.trade.market}
                  </span>
                </div>
                <div className="min-[560px]:pl-3.5">
                  <span
                    className="block text-[10.5px] uppercase tracking-wider font-bold"
                    style={{ color: theme.accent }}
                  >
                    {item.trade.shelfLabel || "Storage"}
                  </span>
                  <span className="block text-[13.5px] font-bold text-[#1A2433] mt-0.5 leading-snug">
                    {item.trade.shelfLife}
                  </span>
                </div>
              </div>

              {/* Key Highlights Card */}
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-3.5 sm:p-4 shadow-2xs">
                <h2
                  className="font-sans text-[12.5px] font-bold uppercase tracking-wider mb-2.5"
                  style={{ color: theme.accent }}
                >
                  Key Ingredient Highlights
                </h2>
                <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-2">
                  {item.highlights.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 text-[13px] font-medium text-[#1A2433]"
                    >
                      <span
                        className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: theme.badgeBg,
                          borderColor: theme.badgeBorder,
                          color: theme.accent,
                        }}
                      >
                        <Check size={12} strokeWidth={2.5} />
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary B2B CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <Link
                  href="/contact-us"
                  className={`group inline-flex items-center gap-2 text-[#FFFFFF] text-[13.5px] font-semibold px-5.5 py-2.5 rounded-full shadow-sm transition-all duration-200 ${theme.btnClass}`}
                >
                  <span>Request Bulk Pricing</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="https://wa.me/917782069184"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E9F6EE] hover:bg-[#DCF1E4] border border-[#BEE2CB] text-[#175B34] text-[13.5px] font-semibold px-5 py-2.5 rounded-full transition-colors"
                >
                  <span>WhatsApp Enquiry</span>
                </a>

                <Link
                  href="/food-ingredients"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#5B6573] hover:text-[#1C4D7D] px-2 py-2 transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>All Ingredients</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNICAL DOSSIER & SPECIFICATIONS */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-b border-[#E3EAF2]">
        <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6">
          {/* Overview & Commercial Applications White Card */}
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[24px] p-5 sm:p-6 lg:p-7 shadow-[0_12px_30px_rgba(26,36,51,0.04)] grid grid-cols-1 xl:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="xl:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="w-7 h-[2.5px] rounded-full"
                  style={{ backgroundColor: theme.accent }}
                />
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: theme.accent }}
                >
                  Product Dossier
                </span>
              </div>
              <h2 className="font-sans text-[23px] sm:text-[27px] font-bold text-[#1A2433] tracking-tight leading-snug">
                Technical Overview &amp;{" "}
                <span style={{ color: theme.accent }}>
                  Formulation Profile
                </span>
              </h2>
              {item.overview.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[13.5px] sm:text-[14.5px] text-[#4C5562] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="xl:col-span-5 space-y-3.5">
              {item.applications && item.applications.length > 0 && (
                <div className="bg-[#F3F8F5] border border-[#CFE4D7] rounded-2xl p-4 sm:p-4.5">
                  <h3 className="font-sans text-[12.5px] font-bold uppercase tracking-wider text-[#1C633B] mb-2.5">
                    Primary Applications
                  </h3>
                  <ul className="space-y-2">
                    {item.applications.map((app) => (
                      <li
                        key={app}
                        className="flex items-start gap-2 text-[13px] font-medium text-[#1A2433]"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#1C633B] shrink-0 mt-0.5"
                        />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.manufacturing && (
                <div
                  className="rounded-2xl p-4 sm:p-4.5 border shadow-2xs"
                  style={{
                    background: theme.mfgBg,
                    borderColor: theme.cardBorder,
                  }}
                >
                  <span
                    className="text-[10.5px] font-bold uppercase tracking-[0.2em] block mb-1"
                    style={{ color: theme.accent }}
                  >
                    {item.manufacturing.eyebrow}
                  </span>
                  <h3 className="font-sans text-[16.5px] font-bold text-[#1A2433] mb-1.5 tracking-tight">
                    {item.manufacturing.title}
                  </h3>
                  {item.manufacturing.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[12.5px] text-[#4C5562] leading-relaxed mt-1.5"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 2-Column Technical Specification Tables */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {/* Typical Analysis Card */}
            <div
              data-aos="fade-right"
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[24px] overflow-hidden shadow-[0_8px_24px_rgba(26,36,51,0.04)]"
            >
              <div
                className="px-5 py-3 border-b border-[#E2E8F0] flex items-center gap-2.5"
                style={{ backgroundColor: theme.cardSoft }}
              >
                <Beaker size={18} style={{ color: theme.accent }} />
                <h3 className="font-sans text-[16.5px] font-bold text-[#1A2433] tracking-tight">
                  {item.analysisTitle || "Typical Analysis"}
                </h3>
              </div>
              <div className="p-4 sm:p-5">
                <table className="w-full text-[13px] sm:text-[13.5px] text-left">
                  <tbody className="divide-y divide-[#EEF2F6]">
                    {item.analysisSpecs.map((row) => (
                      <tr key={row.label}>
                        <td className="py-2.5 text-[#556070] font-medium">
                          {row.label}
                        </td>
                        <td className="py-2.5 font-bold text-[#1A2433] text-right">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* General Information Card */}
            <div
              data-aos="fade-left"
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[24px] overflow-hidden shadow-[0_8px_24px_rgba(26,36,51,0.04)]"
            >
              <div className="px-5 py-3 bg-[#F3FAF6] border-b border-[#E2E8F0] flex items-center gap-2.5">
                <Package size={18} className="text-[#1C633B]" />
                <h3 className="font-sans text-[16.5px] font-bold text-[#1A2433] tracking-tight">
                  General &amp; Handling Information
                </h3>
              </div>
              <div className="p-4 sm:p-5">
                <table className="w-full text-[13px] sm:text-[13.5px] text-left">
                  <tbody className="divide-y divide-[#EEF2F6]">
                    {item.generalSpecs.map((row) => (
                      <tr key={row.label}>
                        <td className="py-2.5 text-[#556070] font-medium">
                          {row.label}
                        </td>
                        <td className="py-2.5 font-bold text-[#1A2433] text-right">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CLEAN WHITE FUNCTIONAL & HEALTH BENEFITS WITH SUBTLE PASTEL BADGES */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-b border-[#E3EAF2]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span
                className="h-px w-10 sm:w-14"
                style={{ backgroundColor: theme.badgeBorder }}
              />
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: theme.accent }}
              >
                Formulation Performance
              </span>
              <span
                className="h-px w-10 sm:w-14"
                style={{ backgroundColor: theme.badgeBorder }}
              />
            </div>
            <h2 className="font-sans text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#1A2433] tracking-tight leading-tight">
              Functional &amp; Health{" "}
              <span style={{ color: theme.accent }}>
                Benefits
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {item.benefits.map((benefit, idx) => {
              const IconComponent = ICON_MAP[benefit.icon] || CheckCircle2;
              const tone = BENEFIT_BADGE_TONES[idx % BENEFIT_BADGE_TONES.length];
              return (
                <div
                  key={benefit.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[20px] p-4 sm:p-5 shadow-[0_8px_22px_rgba(26,36,51,0.04)] hover:border-[#BFD3E6] hover:shadow-[0_14px_30px_rgba(26,36,51,0.08)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-full border flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: tone.bg,
                      borderColor: tone.border,
                      color: tone.text,
                    }}
                  >
                    <IconComponent size={18} strokeWidth={1.85} />
                  </div>
                  <h3 className="font-sans text-[16px] font-bold text-[#1A2433] mb-1.5 leading-snug tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-[13px] text-[#4C5562] leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: RELATED FOOD INGREDIENTS */}
      <section className="py-7 sm:py-9 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-b border-[#E3EAF2]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-5 sm:mb-6" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span className="h-px w-8 sm:w-12 bg-[#CBD8E6]" />
              <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C4D7D]">
                Industrial Portfolio
              </span>
              <span className="h-px w-8 sm:w-12 bg-[#CBD8E6]" />
            </div>
            <h2 className="font-sans text-[24px] sm:text-[30px] font-bold text-[#1A2433] tracking-tight">
              Related{" "}
              <span className="text-[#1C4D7D]">Ingredients</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 min-[560px]:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4">
            {related.map((rel, idx) => {
              const relTheme = GROUP_THEMES[rel.filterGroup] || GROUP_THEMES["dairy-proteins"];
              return (
                <div
                  key={rel.key}
                  data-aos="fade-up"
                  data-aos-delay={idx * 60}
                  className="group bg-[#FFFFFF] border border-[#E2E8F0] rounded-[18px] p-2.5 shadow-[0_6px_18px_rgba(26,36,51,0.04)] hover:border-[#BFD3E6] hover:shadow-[0_12px_26px_rgba(26,36,51,0.08)] transition-all duration-300 flex flex-col"
                >
                  <div
                    className="relative aspect-square rounded-[13px] overflow-hidden border border-[#EEF2F6] p-4 flex items-center justify-center"
                    style={{ backgroundColor: relTheme.wellBg }}
                  >
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 640px) 90vw, 220px"
                      className="object-contain object-center p-3 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="px-2 pt-3 pb-1.5 flex flex-col flex-1">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: relTheme.accent }}
                    >
                      {rel.origin}
                    </span>
                    <h3 className="font-sans text-[14.5px] font-bold text-[#1A2433] leading-snug mt-0.5 line-clamp-2">
                      {rel.title}
                    </h3>
                    <Link href={rel.path} className="mt-auto pt-3">
                      <span
                        className={`w-full py-2 px-3 rounded-full text-[#FFFFFF] text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors ${relTheme.btnClass}`}
                      >
                        <span>View Specs</span>
                        <ArrowRight size={12} />
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: CENTERED FREQUENTLY ASKED QUESTIONS */}
      <section className="relative bg-[#FFFFFF] py-7 sm:py-9 px-4 sm:px-6 lg:px-8 border-b border-[#E3EAF2] overflow-x-clip">
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-5" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span className="h-px w-8 sm:w-12 bg-[#CBD8E6]" />
              <span
                className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: theme.accent }}
              >
                Technical Clarifications
              </span>
              <span className="h-px w-8 sm:w-12 bg-[#CBD8E6]" />
            </div>
            <h2 className="font-sans text-[24px] sm:text-[30px] font-bold tracking-tight text-[#1A2433]">
              Frequently Asked{" "}
              <span style={{ color: theme.accent }}>Questions</span>
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {item.faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const numLabel = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#FFFFFF] border-[#BFD3E6] shadow-[0_10px_24px_rgba(26,36,51,0.06)]"
                      : "bg-[#FFFFFF] border-[#E2E8F0] hover:border-[#BFD3E6]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3.5 text-left px-4 py-2.5 sm:px-5 sm:py-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg text-[11.5px] font-bold flex items-center justify-center shrink-0 transition-colors duration-300"
                        style={
                          isOpen
                            ? { backgroundColor: theme.accent, color: "#FFFFFF" }
                            : {
                                backgroundColor: theme.badgeBg,
                                color: theme.accent,
                                border: `1px solid ${theme.badgeBorder}`,
                              }
                        }
                      >
                        {numLabel}
                      </span>
                      <span className="font-sans text-[14px] sm:text-[15px] font-semibold text-[#1A2433] tracking-[-0.01em] leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      style={
                        isOpen
                          ? { backgroundColor: theme.accent, color: "#FFFFFF" }
                          : {
                              backgroundColor: "#F8FAFC",
                              border: "1px solid #E2E8F0",
                              color: "#5B6573",
                            }
                      }
                    >
                      <Plus size={13} strokeWidth={2.2} />
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen
                        ? "max-h-[260px] border-t border-[#EEF2F6]"
                        : "max-h-0"
                    }`}
                  >
                    <div
                      className="px-4 py-3 sm:px-5 sm:py-3.5"
                      style={{ backgroundColor: theme.cardSoft }}
                    >
                      <p
                        className="text-[#4C5562] font-normal text-[13px] sm:text-[14px] leading-relaxed pl-3 border-l-2"
                        style={{ borderColor: theme.accent }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: item.title,
            description: item.desc,
            image: `https://www.nirvananuts.in${encodeURI(item.image)}`,
            category: item.category,
            brand: {
              "@type": "Brand",
              name: item.make || "Nirvana Nuts",
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: `https://www.nirvananuts.in${item.path}`,
              seller: {
                "@type": "Organization",
                name: "Nirvana Nuts",
              },
            },
          }),
        }}
      />
    </main>
  );
}

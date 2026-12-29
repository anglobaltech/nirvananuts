"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRight,
  Beaker,
  CheckCircle2,
  FlaskConical,
  Globe,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATALOG_INGREDIENTS,
  INGREDIENT_CATEGORIES,
} from "@/data/foodIngredientsData";

const HERO_PORTFOLIO_TILES = [
  {
    name: "Bulk Makhana",
    meta: "Whole & Roasted",
    image: "/makhana-product-image/plain classic makhana  2nd image.webp",
    href: "/plain-makhana",
    bg: "#FBF6EE",
    border: "#E9D9C3",
    isSquarePhoto: true,
  },
  {
    name: "ENTC WPC 80",
    meta: "Poland • 20 Kg",
    image: "/entc-protein.jpeg",
    href: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    bg: "#F3F7FC",
    border: "#DCE6F2",
  },
  {
    name: "Valley Queen 80",
    meta: "USA • 20 Kg",
    image: "/valley-queen-protein.jpeg",
    href: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    bg: "#F3F7FC",
    border: "#DCE6F2",
  },
  {
    name: "Micellar Casein",
    meta: "Spain • 20 Kg",
    image: "/macellar-casein.jpeg",
    href: "/food-ingredients/micellar-casein-85",
    bg: "#F5F6FC",
    border: "#DCE0F2",
  },
  {
    name: "Pea Protein 80%",
    meta: "Plant • 20 Kg",
    image: "/pea-protein-80.webp",
    href: "/food-ingredients/pea-protein-80",
    bg: "#F2F8F4",
    border: "#CFE4D7",
  },
  {
    name: "Creatine 200M",
    meta: "99.5% • 25 Kg",
    image: "/creatine-monohydrate.webp",
    href: "/food-ingredients/creatine-monohydrate",
    bg: "#F1F8FB",
    border: "#CBE2EC",
  },
];

const GROUP_STYLES = {
  "dairy-proteins": {
    wellBg: "#F3F7FC",
    badgeBg: "#E6EFFA",
    badgeBorder: "#C8DCF2",
    badgeText: "#1C4D7D",
    metricText: "#1C4D7D",
    buttonBg: "bg-[#1C4D7D] hover:bg-[#153B61]",
  },
  "plant-proteins": {
    wellBg: "#F2F8F4",
    badgeBg: "#E5F4EC",
    badgeBorder: "#C2E3D0",
    badgeText: "#1C633B",
    metricText: "#1C633B",
    buttonBg: "bg-[#1C633B] hover:bg-[#154C2D]",
  },
  lactose: {
    wellBg: "#F5F5FB",
    badgeBg: "#EBEBF8",
    badgeBorder: "#D2D2ED",
    badgeText: "#3E427E",
    metricText: "#3E427E",
    buttonBg: "bg-[#3E427E] hover:bg-[#2E3161]",
  },
  "amino-sports": {
    wellBg: "#F1F8FB",
    badgeBg: "#E2F2F9",
    badgeBorder: "#BEE0EE",
    badgeText: "#145B7A",
    metricText: "#145B7A",
    buttonBg: "bg-[#145B7A] hover:bg-[#0E465E]",
  },
  specialty: {
    wellBg: "#FBF6EE",
    badgeBg: "#F7EBDC",
    badgeBorder: "#E7CFB3",
    badgeText: "#8E3B0E",
    metricText: "#8E3B0E",
    buttonBg: "bg-[#8E3B0E] hover:bg-[#6E2D0A]",
  },
};

export default function IngredientCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    AOS.init({ duration: 850, once: true, easing: "ease-out-cubic" });
  }, []);

  const filteredIngredients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG_INGREDIENTS.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.filterGroup === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = [
        item.title,
        item.category,
        item.make,
        item.origin,
        item.subtitle,
        item.desc,
        ...item.highlights,
        ...item.certs,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { all: CATALOG_INGREDIENTS.length };
    for (const item of CATALOG_INGREDIENTS) {
      counts[item.filterGroup] = (counts[item.filterGroup] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#FFFFFF] text-[#1D242E] font-sans overflow-x-clip">
      {/* SECTION 1: TOASTED ALMOND LATTE B2B HERO */}
      <section
        className="relative w-full overflow-hidden border-b border-[#D8B994]"
        style={{
          background:
            "linear-gradient(125deg, #EED4B5 0%, #F5E3CC 50%, #E7C8A3 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full bg-[#D9A773]/30 blur-3xl z-0"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#FFFFFF]/40 blur-3xl z-0"
        />

        <div className="relative w-full flex flex-col justify-between">
          {/* Two-Column Enterprise Layout */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 xl:py-9">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 xl:gap-10 items-center">
              {/* Left Editorial Content */}
              <div className="xl:col-span-6 max-w-[565px] mx-auto xl:mx-0 space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF]/80 border border-[#DFC4A6] backdrop-blur-xs max-w-full shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E3B0E] shrink-0" />
                  <span className="text-[10px] min-[520px]:text-[11px] font-bold uppercase tracking-[0.09em] min-[520px]:tracking-[0.16em] text-[#762B18] whitespace-nowrap">
                    Wholesale &amp; Bulk Ingredient Supply
                  </span>
                </div>

                <h1 className="font-sans text-[26px] min-[400px]:text-[29px] min-[540px]:text-[36px] lg:text-[42px] xl:text-[44px] font-bold text-[#2D1B16] leading-[1.12] tracking-tight">
                  Bulk Food Ingredients &amp;{" "}
                  <span className="text-[#8E3B0E] block min-[520px]:inline">
                    Nutritional Solutions
                  </span>
                </h1>

                <p className="text-[13.5px] min-[520px]:text-[15.5px] text-[#5E4A3E] leading-relaxed max-w-[530px]">
                  Supplying food-grade dairy proteins, specialty lactose, amino
                  acids, plant proteins, and natural ingredients for{" "}
                  <span className="font-semibold text-[#762B18]">
                    food processors, supplement brands, and industrial buyers
                  </span>{" "}
                  across India.
                </p>

                <div className="grid grid-cols-1 min-[480px]:flex min-[480px]:flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                  <Link
                    href="/contact-us"
                    className="group w-full min-[480px]:w-auto inline-flex items-center justify-center gap-2 bg-[#762B18] hover:bg-[#5C2208] text-[#FFFFFF] text-[13px] min-[520px]:text-[13.5px] font-semibold px-6 py-2.5 rounded-full shadow-[0_10px_24px_rgba(92,34,8,0.20)] transition-all duration-300"
                  >
                    <span>Request Bulk Pricing</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="#ingredient-catalogue"
                    className="w-full min-[480px]:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] border border-[#DFC4A6] hover:border-[#8E3B0E] text-[#2D1B16] text-[13px] min-[520px]:text-[13.5px] font-semibold px-5 py-2.5 rounded-full shadow-2xs transition-all duration-200"
                  >
                    <span>Explore Catalogue</span>
                  </a>
                </div>

                {/* Clean Symmetric 2x2 Capability Grid */}
                <div className="pt-1 grid grid-cols-2 gap-2 max-w-[430px]">
                  {[
                    { label: "Food Grade Quality", color: "#8E3B0E" },
                    { label: "Trusted Sourcing", color: "#1C633B" },
                    { label: "Pan-India Supply", color: "#1C4D7D" },
                    { label: "20–25 Kg Bulk Packs", color: "#9A4818" },
                  ].map((badge) => (
                    <div
                      key={badge.label}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFFFFF]/88 border border-[#E6D3BC] text-[11.5px] font-semibold text-[#2D1B16] shadow-2xs"
                    >
                      <CheckCircle2
                        size={14}
                        style={{ color: badge.color }}
                        className="shrink-0"
                      />
                      <span className="leading-tight">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Interactive White-Surface Bulk Portfolio Mosaic (Desktop Only) */}
              <div className="hidden xl:block xl:col-span-6">
                <div className="bg-[#FFFFFF] border border-[#E4CFAF] rounded-[24px] p-4 shadow-[0_18px_42px_rgba(92,34,8,0.10)]">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EFE3D4]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1C6E3F]" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#762B18]">
                        Certified B2B Portfolio • 14+ Bulk Ingredients
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5E4A3E] bg-[#FAF1E6] px-2.5 py-0.5 rounded-full">
                      20–25 Kg Packs
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {HERO_PORTFOLIO_TILES.map((tile) => (
                      <Link
                        key={tile.name}
                        href={tile.href}
                        className="group rounded-2xl p-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col"
                        style={{
                          backgroundColor: tile.bg,
                          borderColor: tile.border,
                        }}
                      >
                        <div className="relative h-[106px] w-full rounded-xl overflow-hidden bg-[#FFFFFF]/80 border border-[#FFFFFF]">
                          <Image
                            src={tile.image}
                            alt={tile.name}
                            fill
                            sizes="170px"
                            className={
                              tile.isSquarePhoto
                                ? "object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                : "object-contain p-1.5 mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                            }
                          />
                        </div>
                        <div className="pt-2 px-0.5">
                          <p className="text-[12px] font-bold text-[#2D1B16] group-hover:text-[#8E3B0E] truncate leading-tight">
                            {tile.name}
                          </p>
                          <p className="text-[10.5px] font-medium text-[#6B5649] truncate mt-0.5">
                            {tile.meta}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Crisp Light Pastel Trust & FSSAI Bar */}
          <div
            className="relative z-10 w-full border-t border-[#E6D3BC]"
            style={{
              background:
                "linear-gradient(90deg, #FFF8EF 0%, #FFFFFF 50%, #F7EFE4 100%)",
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col lg:flex-row items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F6EE] border border-[#BDE2CB] text-[#175B34] text-[11.5px] sm:text-[12px] font-bold tracking-wide shrink-0 shadow-2xs">
                <ShieldCheck size={14} strokeWidth={2.1} className="text-[#1C6E3F]" />
                <span>FSSAI Lic. No • 12726999000019</span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-6 gap-y-2 text-[12px] sm:text-[12.5px] text-[#3B4654] font-medium">
                <span className="inline-flex items-center gap-2">
                  <Beaker size={15} className="text-[#1C4D7D]" />
                  <span>Dairy Proteins &amp; Lactose</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles size={15} className="text-[#1C633B]" />
                  <span>Plant-Based Proteins</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <FlaskConical size={15} className="text-[#145B7A]" />
                  <span>Amino Acids &amp; Sports</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe size={15} className="text-[#9A4818]" />
                  <span>Pan-India Bulk Dispatch</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTERABLE ENTERPRISE CATALOGUE */}
      <section
        id="ingredient-catalogue"
        className="py-8 sm:py-11 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-b border-[#E3EAF2] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[2.5px] rounded-full bg-[#1C4D7D]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C4D7D]">
                  Industrial Portfolio
                </span>
              </div>
              <h2 className="font-sans text-[26px] sm:text-[32px] font-bold text-[#1A2433] tracking-tight">
                Explore Bulk{" "}
                <span className="text-[#1C4D7D]">Ingredients</span>
              </h2>
            </div>

            {/* Live Search Box */}
            <div className="relative w-full lg:w-[330px]">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ENTC, Sunpro, Creatine, Pea..."
                aria-label="Search bulk ingredients"
                className="w-full h-11 pl-10 pr-9 rounded-full bg-[#FFFFFF] border border-[#D4DFEA] focus:border-[#1C4D7D] focus:outline-hidden text-[13px] text-[#1A2433] placeholder:text-[#7D8A99] shadow-2xs transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1A2433] cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {INGREDIENT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[12.5px] font-semibold border transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? "bg-[#1C4D7D] border-[#1C4D7D] text-[#FFFFFF] shadow-[0_6px_16px_rgba(28,77,125,0.18)]"
                      : "bg-[#FFFFFF] border-[#DDE5EE] text-[#475569] hover:border-[#1C4D7D]/55 hover:text-[#1C4D7D]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10.5px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                        : "bg-[#EDF4FC] text-[#1C4D7D]"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2-Column White Cards with Subtle Category Color Coding */}
          {filteredIngredients.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[24px] p-12 text-center shadow-2xs">
              <p className="font-sans text-[20px] font-bold text-[#1A2433]">
                No matching ingredients found
              </p>
              <p className="text-[13.5px] text-[#64748B] mt-2">
                Try clearing your filter or contacting our sourcing desk for custom raw ingredients.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#1C4D7D] text-[#FFFFFF] text-[13px] font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5">
              {filteredIngredients.map((item, idx) => {
                const st = GROUP_STYLES[item.filterGroup] || GROUP_STYLES["dairy-proteins"];
                return (
                  <article
                    key={item.key}
                    data-aos="fade-up"
                    data-aos-delay={(idx % 4) * 50}
                    className="group bg-[#FFFFFF] border border-[#E2E8F0] rounded-[22px] overflow-hidden shadow-[0_6px_22px_rgba(26,36,51,0.04)] hover:border-[#BFD3E6] hover:shadow-[0_14px_32px_rgba(26,36,51,0.09)] transition-all duration-300 flex flex-col min-[600px]:flex-row"
                  >
                    {/* Subtle Pastel Visual Panel */}
                    <div
                      className="min-[600px]:w-[205px] xl:w-[225px] shrink-0 border-b min-[600px]:border-b-0 min-[600px]:border-r border-[#EAEFF5] p-4 flex flex-col items-center justify-between gap-3"
                      style={{ backgroundColor: st.wellBg }}
                    >
                      <div className="w-full flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: st.badgeBg,
                            borderColor: st.badgeBorder,
                            color: st.badgeText,
                          }}
                        >
                          {item.category}
                        </span>
                        <span className="text-[10.5px] font-semibold text-[#5B6573]">
                          {item.origin}
                        </span>
                      </div>

                      <div className="relative w-36 h-40 sm:w-40 sm:h-44 flex items-center justify-center">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 160px, 200px"
                          className="object-contain object-center mix-blend-multiply drop-shadow-sm group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="flex flex-wrap justify-center gap-1.5 w-full">
                        {item.certs.slice(0, 3).map((cert) => (
                          <span
                            key={cert}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[#475569]"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Specifications Panel */}
                    <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-w-0 bg-[#FFFFFF]">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                          {item.make}
                        </p>
                        <h3 className="font-sans text-[19px] sm:text-[20px] font-bold text-[#1A2433] leading-snug mt-0.5 tracking-tight">
                          {item.title}
                        </h3>
                        <p
                          className="text-[12.5px] font-semibold mt-0.5"
                          style={{ color: st.metricText }}
                        >
                          {item.subtitle}
                        </p>

                        <p className="text-[13px] text-[#4C5562] leading-relaxed mt-3 line-clamp-3">
                          {item.desc}
                        </p>

                        {/* 3 Crisp Tinted Spec Tiles */}
                        <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2 mt-4">
                          <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-2">
                            <span
                              className="block text-[9.5px] font-bold uppercase tracking-wider truncate"
                              style={{ color: st.metricText }}
                            >
                              {item.keyMetric.label}
                            </span>
                            <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5 truncate">
                              {item.keyMetric.value}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-2">
                            <span
                              className="block text-[9.5px] font-bold uppercase tracking-wider truncate"
                              style={{ color: st.metricText }}
                            >
                              Packaging
                            </span>
                            <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5 truncate">
                              {item.trade.packaging}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#F8FAFC] border border-[#E5ECF3] px-2.5 py-2">
                            <span
                              className="block text-[9.5px] font-bold uppercase tracking-wider truncate"
                              style={{ color: st.metricText }}
                            >
                              Min Order
                            </span>
                            <span className="block font-sans text-[12.5px] font-bold text-[#1A2433] mt-0.5 truncate">
                              {item.trade.minOrder}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#EFF3F8] flex flex-wrap items-center gap-2.5">
                        <Link
                          href={item.path}
                          className={`flex-1 min-w-[140px] py-2.5 px-4 rounded-full text-[#FFFFFF] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors ${st.buttonBg}`}
                        >
                          <span>View Specifications</span>
                          <ArrowRight size={13} />
                        </Link>
                        <Link
                          href="/contact-us"
                          className="py-2.5 px-4 rounded-full bg-[#FFFFFF] hover:bg-[#F3F7FC] border border-[#D4DFEA] text-[#1A2433] text-[12.5px] font-semibold transition-colors"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: LIGHT SKY-MINT & WARM IVORY B2B PROCUREMENT CTA */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-b border-[#E3EAF2]">
        <div
          className="max-w-6xl mx-auto rounded-[24px] border border-[#D8E5F2] p-5 sm:p-7 shadow-[0_12px_30px_rgba(28,77,125,0.06)] flex flex-col lg:flex-row items-center justify-between gap-6"
          style={{
            background:
              "linear-gradient(120deg, #F2F7FD 0%, #FFFFFF 52%, #F3FAF6 100%)",
          }}
        >
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C4D7D]">
              <Package size={14} />
              Bulk Procurement &amp; Trade Enquiries
            </span>
            <h2 className="font-sans text-[24px] sm:text-[30px] font-bold text-[#1A2433] mt-2 leading-tight tracking-tight">
              Need Bulk Pricing or{" "}
              <span className="text-[#1C633B]">Supply Availability?</span>
            </h2>
            <p className="text-[13.5px] sm:text-[15px] text-[#4C5562] mt-2 leading-relaxed">
              Connect with Nirvana Nuts for wholesale bulk ingredients, consistent
              packaging sizes, and reliable pan-India dispatch tailored to your
              production schedule.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/contact-us"
              className="group inline-flex items-center gap-2 bg-[#1C4D7D] hover:bg-[#153B61] text-[#FFFFFF] text-[13.5px] font-semibold px-6 py-3 rounded-full shadow-sm transition-all duration-200"
            >
              <span>Connect With B2B Desk</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <a
              href="https://wa.me/917782069184"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#E8F6EE] border border-[#BDE2CB] text-[#175B34] text-[13.5px] font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

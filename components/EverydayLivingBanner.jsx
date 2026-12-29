"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, Heart, Leaf, ShoppingCart } from "lucide-react";

/**
 * Full-bleed "A Healthier Snack for Everyday Living" editorial banner backed by
 * `/hero-page-banner3.png`, shared between the homepage and the Plain Makhana page.
 */
export default function EverydayLivingBanner({
  ctaHref = "/#featured-products",
  eyebrow = "Classic Plain Makhana",
  headingAs = "h2",
  prioritizeImage = false,
  useAos = true,
  inSlider = false,
}) {
  const HeadingTag = headingAs === "h1" ? "h1" : "h2";
  const WrapperTag = inSlider ? "div" : "section";

  return (
    <WrapperTag
      data-aos={!inSlider && useAos ? "fade-up" : undefined}
      className={
        inSlider
          ? "relative w-full shrink-0 xl:h-[505px] 2xl:h-[540px] overflow-hidden"
          : "relative w-full overflow-hidden border-t border-b border-[#E8D9C7]/25"
      }
      style={{
        background:
          "linear-gradient(100deg, #5b1b04 0%, #652006 36%, #5b1b04 100%)",
      }}
    >
      <div className="relative w-full h-full xl:h-[505px] 2xl:h-[540px]">
        <div className="hidden md:block px-4 pt-3.5 min-[520px]:px-6 min-[520px]:pt-5 xl:hidden">
          <div className="relative w-full aspect-[16/9] max-w-[560px] mx-auto rounded-[18px] overflow-hidden border border-[#F6BD35]/30 shadow-[0_14px_32px_rgba(18,6,1,0.34)] bg-[#481503]">
            <Image
              src="/plain-classic-makhana-home.webp"
              alt="Nirvana Nuts Plain Classic Makhana bowl and pouch for everyday healthy snacking"
              fill
              priority={prioritizeImage}
              sizes="(max-width: 1023px) 94vw, 560px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(72,21,3,0) 0%, rgba(38,11,2,0.38) 100%)",
              }}
            />
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2D1B16]/80 backdrop-blur-md border border-[#F6BD35]/40 text-[10px] font-semibold text-[#FFF8EF] tracking-wide shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F6BD35]" />
              Roasted, Not Fried
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute right-0 top-0 bottom-0 aspect-[2.14/1] overflow-hidden z-0 pointer-events-none">
          <div className="relative w-full aspect-[1717/916] -top-[10.5%]">
            <div
              className="absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, #000 10%, #000 100%)",
                maskImage:
                  "linear-gradient(90deg, transparent 0%, #000 10%, #000 100%)",
              }}
            >
              <Image
                src="/hero-page-banner3.png"
                alt="Nirvana Nuts Plain Classic Makhana bowl and pouch for everyday healthy snacking"
                fill
                priority={prioritizeImage}
                sizes="90vw"
                className="object-cover object-center"
              />
            </div>

            <div
              className="absolute left-[56%] top-[20%] w-[104px] h-[104px] xl:w-[116px] xl:h-[116px] 2xl:w-[126px] 2xl:h-[126px] flex items-center justify-center drop-shadow-[0_14px_26px_rgba(45,27,22,0.16)]"
              aria-label="Roasted, Not Fried"
            >
              <svg
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-full h-full"
              >
                <path
                  d="M 109.0 60.0 Q 114.2 69.6 106.0 76.8 Q 107.6 87.5 97.5 91.5 Q 95.4 102.1 84.5 102.4 Q 78.8 111.7 68.5 108.3 Q 60.0 115.0 51.5 108.3 Q 41.2 111.7 35.5 102.4 Q 24.6 102.1 22.5 91.5 Q 12.4 87.5 14.0 76.8 Q 5.8 69.6 11.0 60.0 Q 5.8 50.4 14.0 43.2 Q 12.4 32.5 22.5 28.5 Q 24.6 17.9 35.5 17.6 Q 41.2 8.3 51.5 11.7 Q 60.0 5.0 68.5 11.7 Q 78.8 8.3 84.5 17.6 Q 95.4 17.9 97.5 28.5 Q 107.6 32.5 106.0 43.2 Q 114.2 50.4 109.0 60.0 Z"
                  fill="#FFFDF8"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="#5b1b04"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-4 h-4 xl:w-[18px] xl:h-[18px] mb-1"
                >
                  <path d="M18.5 4.5C12.2 4.8 7 8.8 6.4 15.2c-.2 2 .5 3.4 1.7 4 5.1 1.7 10.4-3.3 10.8-10.2.1-1.6-.1-3.1-.4-4.5Z" />
                  <path
                    d="M5.5 20.5c2.4-2.8 5.4-6 9.8-10.2"
                    stroke="#FFFDF8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-serif font-bold text-[12px] xl:text-[13.5px] 2xl:text-[14.5px] leading-[1.15] text-[#2D1B16]">
                  Roasted,
                  <br />
                  Not Fried
                </span>
                <svg
                  viewBox="0 0 64 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="w-11 xl:w-12 h-2 mt-1"
                >
                  <path
                    d="M3 5.5C21 1.5 43 1.5 61 5"
                    stroke="#F6BD35"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-7 sm:pt-8 md:pt-5 xl:py-0 xl:h-full flex items-center ${
            inSlider ? "pb-16 min-[520px]:pb-16" : "pb-9 sm:pb-10"
          }`}
        >
          <div className="w-full max-w-[560px] mx-auto xl:mx-0 xl:max-w-[565px] 2xl:max-w-[630px]">
            <div className="inline-flex items-center gap-2.5 mb-2 min-[520px]:mb-3">
              <span className="w-7 min-[520px]:w-8 h-[3px] rounded-full bg-[#F6BD35]" />
              <span className="text-[#F6EBDD] font-semibold uppercase tracking-[0.18em] text-[10.5px] min-[520px]:text-[11.5px]">
                {eyebrow}
              </span>
            </div>

            <HeadingTag className="font-serif font-bold text-[26px] min-[400px]:text-[29px] min-[540px]:text-[36px] lg:text-[42px] xl:text-[50px] 2xl:text-[58px] text-[#FFFFFF] leading-[1.1] tracking-tight drop-shadow-[0_2px_10px_rgba(25,8,1,0.45)]">
              A Cleaner, Healthier
              <br />
              Roasted Snack for
              <br />
              <span className="text-[#F6BD35]">
                Everyday{" "}
                <span className="relative inline-block pb-2">
                  Living
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute left-0 -bottom-0.5 w-full h-3"
                  >
                    <path
                      d="M3 9.5C50 2.5 130 2 177 8.5"
                      stroke="#F6BD35"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </HeadingTag>

            <p className="mt-2.5 min-[520px]:mt-3 text-[13.5px] min-[520px]:text-[15.5px] xl:text-[16.5px] font-normal text-[#FFF8EF]/90 leading-relaxed max-w-[490px] xl:max-w-[540px]">
              Naturally light, crunchy and nutrient-rich makhana — the guilt-free snack you&apos;ll love.
            </p>

            <div className="mt-4 min-[520px]:mt-5 xl:mt-6">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2.5 bg-[#F6BD35] hover:bg-[#FFFFFF] text-[#2D1B16] text-[13px] min-[520px]:text-[14px] xl:text-[14.5px] font-semibold px-5 py-2.5 min-[520px]:px-6 min-[520px]:py-3 xl:px-7 xl:py-3.5 rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all duration-300"
              >
                <ShoppingCart size={16} strokeWidth={2.1} />
                <span>Shop Makhana Now</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-4 min-[520px]:mt-6 xl:mt-7 w-full max-w-[490px] xl:max-w-[550px] grid grid-cols-2 min-[560px]:grid-cols-4 gap-2 min-[560px]:gap-0 min-[560px]:divide-x divide-[#FFF8EF]/20">
              <div className="rounded-xl bg-[#FFF8EF]/10 border border-[#FFF8EF]/15 px-3 py-2 flex flex-row items-center justify-start gap-2.5 text-left min-[560px]:rounded-none min-[560px]:bg-transparent min-[560px]:border-0 min-[560px]:flex-col min-[560px]:justify-start min-[560px]:gap-1.5 min-[560px]:px-2 min-[560px]:py-0 min-[560px]:text-center">
                <Leaf
                  size={18}
                  strokeWidth={1.7}
                  className="text-[#F6BD35] shrink-0"
                />
                <span className="text-[11px] xl:text-[12px] font-medium leading-tight text-[#FFF8EF]/95">
                  High
                  <br />
                  Protein
                </span>
              </div>

              <div className="rounded-xl bg-[#FFF8EF]/10 border border-[#FFF8EF]/15 px-3 py-2 flex flex-row items-center justify-start gap-2.5 text-left min-[560px]:rounded-none min-[560px]:bg-transparent min-[560px]:border-0 min-[560px]:flex-col min-[560px]:justify-start min-[560px]:gap-1.5 min-[560px]:px-2 min-[560px]:py-0 min-[560px]:text-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-[18px] h-[18px] text-[#F6BD35] shrink-0"
                >
                  <path d="M12 21V7" />
                  <path d="M12 11c-2.5 0-4.5-1.8-4.5-4.2C9.8 6.8 12 8.6 12 11Z" />
                  <path d="M12 11c2.5 0 4.5-1.8 4.5-4.2C14.2 6.8 12 8.6 12 11Z" />
                  <path d="M12 16c-2.5 0-4.5-1.8-4.5-4.2C9.8 11.8 12 13.6 12 16Z" />
                  <path d="M12 16c2.5 0 4.5-1.8 4.5-4.2C14.2 11.8 12 13.6 12 16Z" />
                  <path d="M12 7c0-2 1.2-3.5 2-4" />
                </svg>
                <span className="text-[11px] xl:text-[12px] font-medium leading-tight text-[#FFF8EF]/95">
                  Rich in
                  <br />
                  Fiber
                </span>
              </div>

              <div className="rounded-xl bg-[#FFF8EF]/10 border border-[#FFF8EF]/15 px-3 py-2 flex flex-row items-center justify-start gap-2.5 text-left min-[560px]:rounded-none min-[560px]:bg-transparent min-[560px]:border-0 min-[560px]:flex-col min-[560px]:justify-start min-[560px]:gap-1.5 min-[560px]:px-2 min-[560px]:py-0 min-[560px]:text-center">
                <Heart
                  size={18}
                  strokeWidth={1.7}
                  className="text-[#F6BD35] shrink-0"
                />
                <span className="text-[11px] xl:text-[12px] font-medium leading-tight text-[#FFF8EF]/95">
                  Low
                  <br />
                  Calories
                </span>
              </div>

              <div className="rounded-xl bg-[#FFF8EF]/10 border border-[#FFF8EF]/15 px-3 py-2 flex flex-row items-center justify-start gap-2.5 text-left min-[560px]:rounded-none min-[560px]:bg-transparent min-[560px]:border-0 min-[560px]:flex-col min-[560px]:justify-start min-[560px]:gap-1.5 min-[560px]:px-2 min-[560px]:py-0 min-[560px]:text-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-[18px] h-[18px] text-[#F6BD35] shrink-0"
                >
                  <path d="M12 3.5C15.5 8 18 11.2 18 14.5a6 6 0 0 1-12 0c0-3.3 2.5-6.5 6-11Z" />
                  <path d="M5 19 19 5" />
                </svg>
                <span className="text-[11px] xl:text-[12px] font-medium leading-tight text-[#FFF8EF]/90">
                  No
                  <br />
                  Preservatives
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WrapperTag>  
  );
}
  
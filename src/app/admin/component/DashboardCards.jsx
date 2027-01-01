"use client";

import { motion } from "framer-motion";

export default function DashboardCards({
  title,
  value,
  sublabel,
  icon,
  iconBg = "#FAF1E6",
  iconColor = "#9A3A18",
}) {
  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="relative overflow-hidden bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#D4B89B] p-4 rounded-xl shadow-[0_4px_14px_rgba(45,27,22,0.04)] flex flex-col justify-between min-h-[104px] group transition-colors"
    >
      <div className="flex justify-between items-start gap-2.5">
        <div
          className="p-2 rounded-lg border border-black/5 transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </div>
        <span className="h-2 w-2 rounded-full bg-[#1C633B]/75 mt-1" />
      </div>

      <div className="mt-2.5">
        <h2 className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#75665D]">
          {title}
        </h2>
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <p className="text-[22px] lg:text-[24px] font-bold text-[#2D1B16] tracking-tight leading-tight">
            {value}
          </p>
          {sublabel ? (
            <span className="text-[10.5px] font-semibold text-[#9A3A18] whitespace-nowrap">
              {sublabel}
            </span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

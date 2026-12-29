"use client";

import { motion } from "framer-motion";

export default function DashboardCards({
  title,
  value,
  icon,
  iconBg = "#FAF1E6",
  iconColor = "#9A3A18",
}) {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative overflow-hidden bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#D4B89B] p-5 sm:p-6 rounded-2xl shadow-[0_6px_20px_rgba(45,27,22,0.04)] flex flex-col justify-between min-h-[136px] group transition-colors"
    >
      <div className="flex justify-between items-start gap-3">
        <div
          className="p-2.5 rounded-xl border border-black/5 transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </div>
        <span className="h-2 w-2 rounded-full bg-[#1C633B]/75 mt-1" />
      </div>

      <div className="mt-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#75665D]">
          {title}
        </h2>
        <p className="text-[26px] sm:text-[30px] font-bold text-[#2D1B16] tracking-tight leading-tight mt-1">
          {value}
        </p>
      </div>
    </motion.div>
  );
}

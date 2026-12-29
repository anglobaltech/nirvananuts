"use client";

import React from "react";
import { Phone } from "lucide-react";

const Whatsapp = () => {
  return (
    <div className="fixed bottom-3.5 right-3.5 lg:bottom-5 lg:right-5 z-30 flex flex-col items-end gap-2 lg:gap-2.5">
      {/* WHATSAPP TRIGGER */}
      <a
        href="https://wa.me/917782069184"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Nirvana Nuts support"
        className="group relative flex items-center focus:outline-hidden"
      >
        <span className="hidden xl:block mr-2.5 px-2.5 py-1 rounded-full bg-[#2D1B16] text-[#FFF8EF] text-[11px] font-medium whitespace-nowrap shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          WhatsApp Us
        </span>
        <span
          className="w-9 h-9 lg:w-[42px] lg:h-[42px] rounded-full flex items-center justify-center text-[#FFFFFF] ring-1 ring-[#FFFFFF]/45 shadow-[0_6px_16px_rgba(22,138,67,0.3)] group-hover:shadow-[0_10px_22px_rgba(22,138,67,0.4)] group-hover:scale-105 group-focus-visible:ring-emerald-400 transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, #25D366 0%, #159A48 100%)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="w-[18px] h-[18px] lg:w-5 lg:h-5"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.08c-.24.69-1.42 1.31-1.97 1.39-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.74-.16 1.43Z" />
          </svg>
        </span>
      </a>

      {/* DIRECT DIALER TRIGGER */}
      <a
        href="tel:7782069184"
        aria-label="Call Nirvana Nuts customer service"
        className="group relative flex items-center focus:outline-hidden"
      >
        <span className="hidden xl:block mr-2.5 px-2.5 py-1 rounded-full bg-[#2D1B16] text-[#FFF8EF] text-[11px] font-medium whitespace-nowrap shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          Call 7782069184
        </span>
        <span
          className="w-9 h-9 lg:w-[42px] lg:h-[42px] rounded-full flex items-center justify-center text-[#F6BD35] ring-1 ring-[#FFFFFF]/45 shadow-[0_6px_16px_rgba(45,27,22,0.28)] group-hover:shadow-[0_10px_22px_rgba(118,43,24,0.36)] group-hover:scale-105 group-focus-visible:ring-amber-400 transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, #8B3516 0%, #561D09 100%)",
          }}
        >
          <Phone className="w-4 h-4 lg:w-[18px] lg:h-[18px]" strokeWidth={2.1} />
        </span>
      </a>
    </div>
  );
};

export default Whatsapp;
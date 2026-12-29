"use client";

import React from 'react';
import Image from 'next/image';

const Whatsapp = () => {
  return (
    // DIV instead of section for a tiny, non-content layout component
    <div className="fixed bottom-2.5 right-2.5 sm:bottom-6 sm:right-6 z-30 flex flex-col gap-2 sm:gap-3.5">

      {/* WHATSAPP TRIGGER */}
      <a
        href="https://wa.me/917782069184"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Nirvana Nuts support"
        className="group focus:outline-hidden"
      >
        <div className="bg-white/95 backdrop-blur-xs border border-[#E8D9C7]/70 shadow-lg rounded-full p-1.5 sm:p-3 transition-all duration-300 group-hover:scale-110 group-focus:ring-2 group-focus:ring-emerald-500 hover:shadow-2xl flex items-center justify-center">
          <Image
            src="/whatsapp-image.webp"
            alt="WhatsApp Support Icon"
            width={30}
            height={30}
            loading="lazy"
            className="object-contain w-6 h-6 sm:w-[30px] sm:h-[30px]"
          />
        </div>
      </a>

      {/* DIRECT DIALER TRIGGER */}
      <a
        href="tel:+917782069184"
        aria-label="Call Nirvana Nuts customer service instantly"
        className="group focus:outline-hidden"
      >
        <div className="bg-white/95 backdrop-blur-xs border border-[#E8D9C7]/70 shadow-lg rounded-full p-1.5 sm:p-3 transition-all duration-300 group-hover:scale-110 group-focus:ring-2 group-focus:ring-amber-500 hover:shadow-2xl flex items-center justify-center">
          <Image
            src="/dialer-icon.avif"
            alt="Phone Call Dialer Icon"
            width={30}
            height={30}
            loading="lazy"
            className="object-contain w-6 h-6 sm:w-[30px] sm:h-[30px]"
          />
        </div>
      </a>

    </div>
  );
};

export default Whatsapp;
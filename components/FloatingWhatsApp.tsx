'use client';

import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  customMessage?: string;
}

export default function FloatingWhatsApp({ customMessage }: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false);

  // الرابط الرسمي لكتالوج وتواصل واتساب المباشر
  const whatsappUrl = "https://wa.me/p/6823046971055489/201154558329";

  return (
    <aside 
      aria-label="المحادثة المباشرة عبر واتساب"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-2 sm:gap-3 group select-none pointer-events-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip (Desktop only) */}
      <div 
        className={`hidden sm:block bg-midnight-950/95 backdrop-blur-xl text-pearl-100 text-xs md:text-sm font-medium py-2 px-3.5 rounded-xl border border-holo-cyan/40 shadow-2xl transition-all duration-300 pointer-events-none whitespace-nowrap ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          تواصل معنا مباشرة
        </span>
      </div>

      {/* Button with animated holographic glow ring */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/40 group-hover:shadow-[0_0_35px_rgba(16,185,129,0.5)]"
      >
        <span className="absolute -inset-1 rounded-full bg-holo-cyan/30 animate-ping pointer-events-none opacity-75"></span>
        <span className="absolute inset-0 rounded-full bg-emerald-400/20 blur-sm pointer-events-none"></span>

        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 fill-current drop-shadow-md text-white transition-transform group-hover:rotate-12" />
      </a>
    </aside>
  );
}

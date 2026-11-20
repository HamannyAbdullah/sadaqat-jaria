'use client';

import React from 'react';

export default function FloatingHologramIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0">
      
      {/* 1. Floating Holographic Quran (Top Right) */}
      <div 
        className="absolute top-16 right-[6%] w-20 h-20 sm:w-28 sm:h-28 text-holo-cyan opacity-25 animate-float blur-[0.3px]"
        aria-hidden="true"
      >
        <div className="relative w-full h-full filter drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Open Book Hologram */}
            <path d="M50 75 C40 68 25 70 10 78 L10 25 C25 18 40 20 50 28 Z" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" />
            <path d="M50 75 C60 68 75 70 90 78 L90 25 C75 18 60 20 50 28 Z" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" />
            <line x1="50" y1="28" x2="50" y2="75" stroke="#d4af37" strokeWidth="2.5" />
            {/* Golden Star above book */}
            <circle cx="50" cy="15" r="3" fill="#d4af37" />
          </svg>
        </div>
      </div>

      {/* 2. Floating Holographic Crescent (Top Left) */}
      <div 
        className="absolute top-28 left-[8%] w-16 h-16 sm:w-24 sm:h-24 text-gold-400 opacity-30 animate-float-slow blur-[0.2px]"
        aria-hidden="true"
      >
        <div className="relative w-full h-full filter drop-shadow-[0_0_22px_rgba(212,175,55,0.6)]">
          <svg viewBox="0 0 100 100" fill="none">
            <path 
              d="M30 15 A 40 40 0 1 0 75 80 A 32 32 0 1 1 30 15 Z" 
              fill="rgba(212, 175, 55, 0.12)" 
              stroke="#eed997" 
              strokeWidth="2" 
            />
            {/* Small Glowing Star */}
            <polygon 
              points="70,30 73,38 82,38 75,44 78,52 70,47 62,52 65,44 58,38 67,38" 
              fill="#67e8f9" 
              stroke="#38bdf8" 
              strokeWidth="1" 
            />
          </svg>
        </div>
      </div>

      {/* 3. Floating Holographic Islamic Lantern Fanous (Middle Right) */}
      <div 
        className="absolute top-[48%] right-[4%] w-16 h-24 sm:w-20 sm:h-32 text-holo-sky opacity-25 animate-float-reverse"
        aria-hidden="true"
      >
        <div className="relative w-full h-full filter drop-shadow-[0_0_25px_rgba(103,232,249,0.4)]">
          <svg viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            {/* Hanging chain */}
            <line x1="30" y1="0" x2="30" y2="15" stroke="#d4af37" strokeWidth="2" />
            {/* Top cap */}
            <path d="M18 25 L30 15 L42 25 Z" fill="rgba(212,175,55,0.2)" stroke="#d4af37" />
            {/* Glass body */}
            <path d="M18 25 L10 55 L30 75 L50 55 L42 25 Z" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" />
            {/* Inner flame light */}
            <circle cx="30" cy="48" r="7" fill="rgba(212,175,55,0.7)" />
            {/* Base */}
            <path d="M22 75 L30 85 L38 75 Z" fill="rgba(212,175,55,0.2)" stroke="#d4af37" />
          </svg>
        </div>
      </div>

      {/* 4. Floating Holographic Tasbeeh Beads Ring (Middle Left) */}
      <div 
        className="absolute top-[55%] left-[5%] w-24 h-24 sm:w-32 sm:h-32 text-gold-300 opacity-20 animate-float"
        aria-hidden="true"
      >
        <div className="relative w-full h-full filter drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">
          <svg viewBox="0 0 100 100" fill="none">
            {/* Circular necklace of beads */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const cx = 50 + 35 * Math.cos(angle);
              const cy = 50 + 35 * Math.sin(angle);
              return (
                <circle 
                  key={i} 
                  cx={cx} 
                  cy={cy} 
                  r={i === 0 ? "5" : "3.5"} 
                  fill={i === 0 ? "#67e8f9" : "rgba(212,175,55,0.5)"} 
                  stroke={i === 0 ? "#38bdf8" : "#d4af37"} 
                  strokeWidth="1.5" 
                />
              );
            })}
            {/* Tassel */}
            <line x1="50" y1="85" x2="50" y2="98" stroke="#67e8f9" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* 5. Floating Holographic Praying Hands (Bottom Center/Left) */}
      <div 
        className="absolute bottom-16 left-[12%] w-20 h-20 sm:w-28 sm:h-28 text-holo-cyan opacity-20 animate-float-reverse"
        aria-hidden="true"
      >
        <div className="relative w-full h-full filter drop-shadow-[0_0_25px_rgba(56,189,248,0.4)]">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
            {/* Cupped Praying Hands Outline */}
            <path d="M30 65 C25 50 32 30 42 20 C45 35 48 45 48 65" stroke="#38bdf8" fill="rgba(56,189,248,0.05)" />
            <path d="M70 65 C75 50 68 30 58 20 C55 35 52 45 52 65" stroke="#38bdf8" fill="rgba(56,189,248,0.05)" />
            <path d="M42 65 C45 72 55 72 58 65" stroke="#d4af37" strokeWidth="2" />
          </svg>
        </div>
      </div>

    </div>
  );
}

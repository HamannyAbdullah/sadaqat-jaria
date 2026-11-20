'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ExternalLink, Heart, Flame, Compass } from 'lucide-react';
import { SadaqaPageRecord, SAMPLE_MEMORIAL_PAGES } from '@/lib/sample-data';

export default function OrbitalMemorialShowcase() {
  const [mounted, setMounted] = useState(false);
  const [pages, setPages] = useState<SadaqaPageRecord[]>(SAMPLE_MEMORIAL_PAGES);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredPageId, setHoveredPageId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    async function fetchPages() {
      try {
        const res = await fetch('/api/sadaqa', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setPages(data);
          }
        }
      } catch (err) {
        console.warn('Failed to load orbital pages, using sample data:', err);
      }
    }
    fetchPages();
  }, []);

  // توزيع الصفحات على مسارين (مدار داخلي ومدار خارجي)
  const innerOrbitPages = pages.filter((_, idx) => idx % 2 === 0).slice(0, 4);
  const outerOrbitPages = pages.filter((_, idx) => idx % 2 !== 0).slice(0, 5);

  // في حال قلة الصفحات، نكرر أو نوزع الصفحات المتاحة
  const safeInnerPages = innerOrbitPages.length > 0 ? innerOrbitPages : pages.slice(0, 2);
  const safeOuterPages = outerOrbitPages.length > 0 ? outerOrbitPages : pages.slice(2, 6);

  return (
    <section id="orbital-showcase" className="relative py-16 sm:py-24 overflow-hidden scroll-mt-20">
      
      {/* Background Starfield & Radial Aura */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-gradient-to-r from-gold-500/10 via-holo-cyan/10 to-transparent rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
        
        {/* Section Title */}
        <div className="max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-holo-cyan animate-pulse" />
            <span>نظام كواكب الوفاء والبر ثلاثي الأبعاد</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-amiri text-pearl-100 tracking-wide">
            كواكب الصدقات الجارية <span className="gold-gradient-text">تدور حول شمس الخير</span>
          </h2>
          
          <p className="text-xs sm:text-sm text-pearl-200/80 mt-2 font-cairo">
            كل صفحة صدقة تم إنشاؤها تدور ككوكب نوراني في هذا الفلك المبارك.. اقترب من أي كوكب للدعاء وزيارة الصفحة
          </p>
        </div>

        {/* 3D Solar Orbital Container */}
        <div 
          className="relative w-full max-w-[340px] sm:max-w-[540px] md:max-w-[680px] lg:max-w-[760px] aspect-square mx-auto flex items-center justify-center select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setHoveredPageId(null);
          }}
        >

          {/* ======================================================= */}
          {/* 1. المدار الخارجي (Outer Orbit Ring)                     */}
          {/* ======================================================= */}
          <div 
            className="absolute inset-[4%] sm:inset-[2%] rounded-full border border-holo-cyan/20 border-dashed pointer-events-none"
            style={{
              boxShadow: '0 0 25px rgba(56, 189, 248, 0.05)',
            }}
          ></div>

          {/* الحاوية الدوارة للمدار الخارجي */}
          <div 
            className="absolute inset-[4%] sm:inset-[2%] rounded-full"
            style={{
              animation: 'spin-orbit 55s linear infinite',
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {safeOuterPages.map((page, idx) => {
              const count = safeOuterPages.length;
              const angleDeg = (idx / count) * 360;
              const angleRad = (angleDeg * Math.PI) / 180;
              // الإحداثيات بالنسبة لمركز الدائرة (50% + cos/sin * 50%)
              const leftPercent = 50 + 50 * Math.cos(angleRad);
              const topPercent = 50 + 50 * Math.sin(angleRad);

              return (
                <div
                  key={`outer-${page.id}-${idx}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                >
                  {/* الكوكب المضاد للدوران للحفاظ على استقامة النص والصورة */}
                  <div
                    style={{
                      animation: 'spin-counter-orbit 55s linear infinite',
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  >
                    <Link
                      href={`/sadaqa/${page.slug}`}
                      onMouseEnter={() => setHoveredPageId(page.id)}
                      className="group relative flex flex-col items-center cursor-pointer pointer-events-auto"
                    >
                      {/* Avatar with Golden Hologram Border */}
                      <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full p-1 bg-gradient-to-tr from-gold-500 via-holo-cyan to-amber-200 shadow-[0_0_25px_rgba(212,175,55,0.4)] group-hover:scale-115 group-hover:shadow-[0_0_35px_rgba(56,189,248,0.7)] transition-all duration-300">
                        <div className="w-full h-full rounded-full overflow-hidden bg-midnight-950 relative">
                          <Image
                            src={page.image_url || '/images/memorial-quran-roses.jpg'}
                            alt={page.deceased_name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        {/* Pulse Ring */}
                        <div className="absolute -inset-1 rounded-full border border-holo-cyan/50 animate-ping opacity-25 pointer-events-none"></div>
                      </div>

                      {/* Deceased Name Card */}
                      <div className="mt-1.5 px-2 py-0.5 rounded-lg bg-midnight-950/90 border border-white/20 text-center shadow-lg backdrop-blur-sm max-w-[100px] sm:max-w-[130px] group-hover:border-holo-cyan transition-colors">
                        <span className="text-[9px] sm:text-[11px] font-bold font-amiri text-pearl-100 truncate block">
                          {page.deceased_name}
                        </span>
                      </div>

                      {/* Hover Pill: زيارة الصفحة والدعاء */}
                      <div className="absolute -top-7 px-2.5 py-1 rounded-full bg-gradient-to-r from-holo-cyan to-blue-500 text-midnight-950 text-[10px] font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap flex items-center gap-1 z-30">
                        <span>زيارة الصفحة والدعاء</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ======================================================= */}
          {/* 2. المدار الداخلي (Inner Orbit Ring)                      */}
          {/* ======================================================= */}
          <div 
            className="absolute inset-[24%] sm:inset-[20%] rounded-full border border-gold-500/25 border-dashed pointer-events-none"
            style={{
              boxShadow: '0 0 20px rgba(212, 175, 55, 0.08)',
            }}
          ></div>

          {/* الحاوية الدوارة للمدار الداخلي (دوران عكسي لإعطاء بعد فضائي مذهل) */}
          <div 
            className="absolute inset-[24%] sm:inset-[20%] rounded-full"
            style={{
              animation: 'spin-orbit-reverse 42s linear infinite',
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {safeInnerPages.map((page, idx) => {
              const count = safeInnerPages.length;
              const angleDeg = (idx / count) * 360 + 45;
              const angleRad = (angleDeg * Math.PI) / 180;
              const leftPercent = 50 + 50 * Math.cos(angleRad);
              const topPercent = 50 + 50 * Math.sin(angleRad);

              return (
                <div
                  key={`inner-${page.id}-${idx}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                >
                  <div
                    style={{
                      animation: 'spin-counter-orbit-reverse 42s linear infinite',
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  >
                    <Link
                      href={`/sadaqa/${page.slug}`}
                      onMouseEnter={() => setHoveredPageId(page.id)}
                      className="group relative flex flex-col items-center cursor-pointer pointer-events-auto"
                    >
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full p-1 bg-gradient-to-tr from-amber-300 via-gold-500 to-holo-cyan shadow-[0_0_20px_rgba(212,175,55,0.4)] group-hover:scale-115 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.7)] transition-all duration-300">
                        <div className="w-full h-full rounded-full overflow-hidden bg-midnight-950 relative">
                          <Image
                            src={page.image_url || '/images/memorial-quran-roses.jpg'}
                            alt={page.deceased_name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="mt-1 px-1.5 py-0.5 rounded-lg bg-midnight-950/90 border border-white/20 text-center shadow-md backdrop-blur-sm max-w-[90px] sm:max-w-[110px] group-hover:border-gold-400 transition-colors">
                        <span className="text-[8px] sm:text-[10px] font-bold font-amiri text-pearl-100 truncate block">
                          {page.deceased_name}
                        </span>
                      </div>

                      <div className="absolute -top-7 px-2 py-0.5 rounded-full bg-gradient-to-r from-gold-500 to-amber-300 text-midnight-950 text-[9px] font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap flex items-center gap-1 z-30">
                        <span>زيارة الصفحة والدعاء</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ======================================================= */}
          {/* 3. شمس المركز - شمس الأجر المستدام (Radiant Circular Sun)  */}
          {/* ======================================================= */}
          <div className="relative z-20 flex flex-col items-center justify-center pointer-events-auto">
            
            {/* Corona Radial Radiance (وهج الهالة الشمسية الخارجية) */}
            <div className="absolute w-44 h-44 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-full bg-gradient-to-r from-amber-500/30 via-gold-500/35 to-yellow-400/25 blur-3xl animate-pulse pointer-events-none"></div>

            {/* Rotating Solar Flare Ray Ring (الأشعة الشمسية الدوارة الفلكية) */}
            <div 
              className="absolute w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full pointer-events-none opacity-70"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.3) 15deg, transparent 30deg, rgba(245,158,11,0.3) 45deg, transparent 60deg, rgba(212,175,55,0.3) 75deg, transparent 90deg, rgba(245,158,11,0.3) 105deg, transparent 120deg, rgba(212,175,55,0.3) 135deg, transparent 150deg, rgba(245,158,11,0.3) 165deg, transparent 180deg, rgba(212,175,55,0.3) 195deg, transparent 210deg, rgba(245,158,11,0.3) 225deg, transparent 240deg, rgba(212,175,55,0.3) 255deg, transparent 270deg, rgba(245,158,11,0.3) 285deg, transparent 300deg, rgba(212,175,55,0.3) 315deg, transparent 330deg, rgba(245,158,11,0.3) 345deg, transparent 360deg)',
                animation: 'spin-orbit 50s linear infinite',
              }}
            ></div>

            {/* Solar Flare Pulsing Shockwave */}
            <div className="absolute -inset-2 rounded-full border border-gold-400/50 animate-ping opacity-25 pointer-events-none"></div>

            {/* Glowing Circular Sun Core - Seamless Pure Circle with ZERO Square Edges */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full p-1 sm:p-1.5 bg-gradient-to-tr from-amber-600 via-gold-400 to-amber-200 shadow-[0_0_60px_rgba(212,175,55,0.85),0_0_90px_rgba(245,158,11,0.5)] flex items-center justify-center transition-transform duration-500 hover:scale-105">
              
              {/* Pure Circular Radiant Sun Chamber with warm radial-gradient and ZERO square edges */}
              <div 
                className="w-full h-full rounded-full flex items-center justify-center relative overflow-hidden shadow-inner border border-gold-300/60 bg-transparent"
                style={{
                  background: 'radial-gradient(circle at center, #1a1002 0%, #0c0803 60%, #060b17 100%)',
                }}
              >
                {/* Warm Golden-Amber Solar Core Glow */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.4)_0%,rgba(212,175,55,0.2)_50%,transparent_80%)] pointer-events-none animate-pulse"></div>

                {/* Transparent Official Logo with mix-blend-screen and perfect circular fit */}
                <div className="relative w-[90%] h-[90%] rounded-full overflow-hidden flex items-center justify-center bg-transparent">
                  <Image
                    src="/images/official-logo.png"
                    alt="شمس الأجر المستدام - صدقات جارية"
                    fill
                    sizes="176px"
                    priority
                    className="object-contain p-1 rounded-full mix-blend-screen drop-shadow-[0_0_18px_rgba(212,175,55,0.85)] filter contrast-125"
                  />
                </div>

                {/* Animated Inner Corona Ring */}
                <div className="absolute inset-0 rounded-full border border-gold-400/40 animate-pulse pointer-events-none"></div>
              </div>
            </div>

            {/* Solar Center Caption */}
            <div className="mt-3.5 px-3.5 py-1 rounded-full bg-midnight-950/90 border border-gold-500/50 text-center shadow-[0_0_20px_rgba(212,175,55,0.3)] backdrop-blur-md">
              <span className="text-xs sm:text-sm font-bold font-amiri text-gold-300 block leading-tight">
                صَدَقَاتٌ جَارِيَة
              </span>
              <span className="text-[8px] sm:text-[10px] text-holo-cyan font-bold block mt-0.5 tracking-wide">
                ☀️ شمس الأجر المستدام
              </span>
            </div>

          </div>

        </div>

        {/* Global Interactive Hint */}
        <div className="mt-8 text-xs text-pearl-200/60 font-cairo">
          <span>💡 مرر الفأرة فوق أي كوكب لإيقاف المدار وزيارة صفحة الصدقة الجارية فوراً</span>
        </div>

      </div>

      {/* CSS Keyframes for Counter-Rotating Orbits */}
      <style jsx>{`
        @keyframes spin-orbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-counter-orbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        @keyframes spin-orbit-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes spin-counter-orbit-reverse {
          from {
            transform: rotate(-360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
      `}</style>

    </section>
  );
}

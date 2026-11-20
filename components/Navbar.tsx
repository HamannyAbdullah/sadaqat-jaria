'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HeartHandshake, Sparkles, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { audioManager } from '@/lib/audio-manager';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [fatihaPlaying, setFatihaPlaying] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return audioManager.subscribe((activeId) => {
      setFatihaPlaying(activeId === 'fatiha-welcome');
    });
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0a1128]/15 backdrop-blur-sm border-b border-white/5 shadow-sm' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
          
          {/* Logo & Brand with Official Calligraphy - Seamless Pure Circle with ZERO Square Edges */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-transparent border border-gold-500/30 p-0.5 flex items-center justify-center group-hover:border-holo-cyan group-hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] group-hover:scale-105 transition-all shrink-0">
              <Image
                src="/images/official-logo.png"
                alt="شعار صدقات جارية"
                fill
                priority
                sizes="(max-width: 640px) 32px, 40px"
                className="object-contain p-0.5 rounded-full mix-blend-screen drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]"
              />
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-holo-cyan animate-ping"></div>
            </div>

            <div className="text-right truncate">
              <span className="text-base sm:text-xl font-bold font-amiri text-pearl-100 group-hover:text-gold-300 tracking-wide block leading-none transition-colors truncate drop-shadow-sm">
                صَدَقَاتٌ جَارِيَة
              </span>
              <span className="hidden min-[380px]:block text-[9px] sm:text-[11px] text-holo-cyan/80 font-light tracking-wider mt-0.5 truncate">
                أجرٌ دائم ونورٌ مستمر
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <Link 
              href="/" 
              className="text-pearl-200 hover:text-gold-300 transition-colors flex items-center gap-1.5"
            >
              <span>الرئيسية</span>
            </Link>
            <Link 
              href="/#reciters-section" 
              className="text-pearl-200 hover:text-holo-cyan transition-colors flex items-center gap-1.5"
            >
              <span>🎙️ التلاوات المعتمدة</span>
            </Link>
            <Link 
              href="/#tasbeeh-section" 
              className="text-pearl-200 hover:text-holo-cyan transition-colors flex items-center gap-1.5"
            >
              <span>📿 المسبحة الرقمية</span>
            </Link>
            <Link 
              href="/#wizard" 
              className="text-pearl-200 hover:text-gold-300 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>أنشئ صفحة صدقة</span>
            </Link>
            <Link 
              href="/#orbital-showcase" 
              className="text-pearl-200 hover:text-holo-cyan transition-colors flex items-center gap-1.5"
            >
              <HeartHandshake className="w-4 h-4 text-holo-cyan" />
              <span>كواكب الصدقات</span>
            </Link>
            <Link 
              href="/admin" 
              className="text-pearl-300/70 hover:text-pearl-100 text-xs transition-colors"
            >
              <span>لوحة التحكم</span>
            </Link>
          </nav>

          {/* Action Buttons & Al-Fatiha Indicator */}
          <div className="flex items-center gap-2 shrink-0">
            
            {/* Global Al-Fatiha Audio Pill Indicator */}
            {mounted && (
              <button
                onClick={() => audioManager.toggleFatiha()}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition-all min-h-[36px] ${
                  fatihaPlaying
                    ? 'bg-holo-cyan/20 border-holo-cyan text-holo-cyan shadow-[0_0_15px_rgba(56,189,248,0.3)] animate-pulse'
                    : 'bg-midnight-900/60 border-white/10 text-pearl-200/80 hover:text-white hover:border-holo-cyan/40'
                }`}
                title={fatihaPlaying ? 'إيقاف تلاوة الفاتحة مؤقتاً' : 'استماع لسورة الفاتحة - الشيخ محمد الفقيه'}
                aria-label={fatihaPlaying ? 'إيقاف الفاتحة' : 'تشغيل الفاتحة'}
              >
                {fatihaPlaying ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-holo-cyan animate-pulse shrink-0" />
                    <span className="hidden sm:inline font-amiri font-bold">الفاتحة (محمد الفقيه)</span>
                    <Pause className="w-3 h-3 text-holo-cyan shrink-0" />
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="hidden sm:inline font-amiri">سورة الفاتحة</span>
                    <Play className="w-3 h-3 text-gold-400 shrink-0 fill-current" />
                  </>
                )}
              </button>
            )}

            {/* Create Page Button */}
            <Link
              href="/#wizard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-amber-400 hover:to-gold-300 text-midnight-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(212,175,55,0.3)] active:scale-95 transition-all min-h-[36px]"
            >
              <Sparkles className="w-3.5 h-3.5 text-midnight-950 hidden sm:inline" />
              <span>إنشاء صفحة</span>
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}

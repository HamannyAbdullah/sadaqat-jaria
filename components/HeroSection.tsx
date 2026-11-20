'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Pause, Volume2, Sparkles } from 'lucide-react';
import { audioManager } from '@/lib/audio-manager';

export default function HeroSection() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const unregister = audioManager.register('hero-audio', () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsPlayingAudio(false);
    });

    const unsubscribe = audioManager.subscribe((activeId) => {
      setIsPlayingAudio(activeId === 'hero-audio');
    });

    return () => {
      unregister();
      unsubscribe();
    };
  }, []);

  const toggleHeroAudio = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      audioManager.pause('hero-audio');
      setIsPlayingAudio(false);
    } else {
      audioManager.play('hero-audio');
      audioRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch((e) => {
        console.warn('Hero audio play error:', e);
      });
    }
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      
      {/* Audio Element for Emotional Showcase Track */}
      <audio
        ref={audioRef}
        src="/audio/dua-deceased.mp3"
        onEnded={() => {
          setIsPlayingAudio(false);
          audioManager.pause('hero-audio');
        }}
      />

      {/* 1. Top Spiritual Hadith Banner with Holographic Glow */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 mb-8 sm:mb-10 text-center">
        <div className="relative inline-block p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl holo-card border border-gold-500/40 shadow-[0_0_35px_rgba(212,175,55,0.15)]">
          
          <div className="text-holo-cyan text-[11px] sm:text-xs select-none tracking-widest font-amiri mb-1.5 sm:mb-2">
            ۞ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۞
          </div>

          <p className="text-sm sm:text-xl md:text-2xl font-bold font-amiri text-pearl-100 leading-relaxed drop-shadow">
            «إِذَا مَاتَ ابْنُ آدَمَ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ»
          </p>

          <span className="block text-[11px] sm:text-sm text-gold-300 font-cairo mt-1.5 sm:mt-2 font-medium">
            — رواه مسلم
          </span>
        </div>
      </div>

      {/* 2. Main Hero Typography & Call-To-Actions */}
      <div className="max-w-5xl mx-auto px-3 sm:px-4 text-center">
        
        {/* Holographic Badge */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-midnight-800/80 border border-holo-cyan/40 text-holo-cyan text-[11px] sm:text-sm font-semibold mb-5 sm:mb-6 shadow-[0_0_15px_rgba(56,189,248,0.25)]">
          <Sparkles className="w-3.5 h-3.5 text-holo-cyan shrink-0" />
          <span>منصة الوفاء والبر بالراحلين بهوية رقمية هولوغرامية راقية</span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-5xl md:text-6xl font-extrabold font-amiri text-pearl-100 tracking-tight leading-snug sm:leading-snug mb-4 sm:mb-6">
          اجعل ذكرى من تحب حيةً <span className="gold-gradient-text">بالقرآن والعلم النافع</span>
          <br className="hidden sm:inline" /> صدقة جارية ينتفع بها الملايين
        </h1>

        {/* Subheadline */}
        <p className="text-sm sm:text-lg md:text-xl text-pearl-200/80 max-w-3xl mx-auto font-cairo leading-relaxed mb-8 sm:mb-10 font-light">
          أنشئ صفحة صدقة جارية إلكترونية متكاملة باسم فقيدك في ثوانٍ معدودة، لتكون نوراً له في قبره وأجراً مستداماً إلى يوم القيامة، مع تلاوة عطرة بصوت <strong className="text-holo-cyan font-normal">الشيخ محمد الفقيه</strong> ومسبحة إلكترونية رقمية.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          <Link
            href="#wizard"
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-amber-400 hover:to-gold-300 text-midnight-950 font-bold text-sm sm:text-base md:text-lg shadow-[0_0_30px_rgba(212,175,55,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2.5 min-h-[48px]"
          >
            <Sparkles className="w-5 h-5 text-midnight-950 shrink-0" />
            <span>أنشئ صدقة جارية الآن (مجاناً وبثوانٍ)</span>
          </Link>

          <Link
            href="#tasbeeh-section"
            className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl holo-card hover:border-holo-cyan text-holo-cyan text-xs sm:text-sm md:text-base font-semibold shadow-lg transition-all flex items-center justify-center gap-2 min-h-[48px]"
          >
            <span>📿 المسبحة الإلكترونية التفاعلية</span>
          </Link>
        </div>

        {/* 3. Interactive Official Media Showcase */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Hologram Glassmorphism Frame with Cyan & Gold Light Reflection */}
          <div className="relative rounded-2xl sm:rounded-3xl p-2 sm:p-5 holo-card border-2 border-holo-cyan/30 shadow-[0_0_50px_rgba(10,17,40,0.8)] group">
            
            <div className="relative min-h-[280px] sm:min-h-[360px] md:min-h-[420px] rounded-xl sm:rounded-2xl overflow-hidden bg-midnight-950 shadow-2xl flex items-center justify-center">
              
              {/* Official Showcase Background Image: Quran with Red Roses & Mockup */}
              <Image
                src="/images/memorial-quran-roses.jpg"
                alt="المصحف الشريف والصدقة الجارية"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/70 to-midnight-950/40"></div>

              {/* Floating Center Badge with Official Logo Phone Mockup */}
              <div className="relative z-10 text-center p-4 sm:p-6 max-w-lg">
                
                {/* Audio Recitation Toggle Button */}
                <button
                  type="button"
                  onClick={toggleHeroAudio}
                  className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-gold-500 to-holo-cyan text-midnight-950 flex items-center justify-center mx-auto mb-3 sm:mb-4 cursor-pointer shadow-[0_0_30px_rgba(56,189,248,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/40 min-h-[48px] min-w-[48px]"
                  title={isPlayingAudio ? 'إيقاف المقطع' : 'استماع لتسجيل أثر الصدقة الجارية'}
                  aria-label={isPlayingAudio ? 'إيقاف المقطع' : 'استماع لتسجيل أثر الصدقة الجارية'}
                >
                  {isPlayingAudio ? (
                    <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current mr-1" />
                  )}
                </button>

                <h3 className="text-lg sm:text-3xl font-bold font-amiri text-pearl-100 drop-shadow-lg leading-tight">
                  أثر الصدقة الجارية على الميت في برزخه
                </h3>
                
                <p className="text-xs sm:text-sm text-pearl-200/90 mt-1 font-cairo line-clamp-2">
                  شاهد كيف يتحول كل ذكر وقراءة للقرآن إلى نور وسرور يصل إلى روحه الطاهرة
                </p>

                {/* Reciter badge */}
                <div className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-midnight-950/80 backdrop-blur-md border border-holo-cyan/40 text-[11px] sm:text-xs text-holo-cyan shadow-md">
                  <Volume2 className="w-3.5 h-3.5 text-holo-cyan animate-pulse shrink-0" />
                  <span>تسجيل خاشع: أثر الصدقة الجارية ونورها في البرزخ</span>
                </div>

              </div>

              {/* Hologram Corner Accents (Hidden on very small screens) */}
              <div className="hidden sm:block absolute top-4 right-4 text-holo-cyan text-xs font-amiri bg-midnight-950/70 px-3 py-1 rounded-xl border border-holo-cyan/30 backdrop-blur-sm pointer-events-none">
                ﴿ صَدَقَاتٌ جَارِيَة ﴾
              </div>
              <div className="hidden sm:block absolute bottom-4 left-4 text-xs text-gold-300 bg-midnight-950/70 px-3 py-1 rounded-xl border border-gold-500/30 backdrop-blur-sm pointer-events-none">
                نورٌ وضياءٌ في القبر
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

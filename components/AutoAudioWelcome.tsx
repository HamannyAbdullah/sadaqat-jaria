'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, X, BookOpen, Sparkles } from 'lucide-react';
import { audioManager } from '@/lib/audio-manager';

export default function AutoAudioWelcome() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // استخدام الملف المحلي ذي الأولوية الفائقة، مع fallback لـ CDN الرسمي
  const audioSrc = '/audio/fatiha-alfaqi.mp3';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // تسجيل العنصر مع المدير الصوتي العام
    audioManager.setFatihaAudioElement(audio);

    // الاشتراك في تحديثات المدير الصوتي
    const unsubscribe = audioManager.subscribe((activeId) => {
      const active = activeId === 'fatiha-welcome';
      setIsPlaying(active);
      if (active) setShowPrompt(false);
    });

    // محاولة التشغيل التلقائي عبر المدير العام
    audio.play().then(() => {
      audioManager.play('fatiha-welcome');
      setIsPlaying(true);
      setShowPrompt(false);
    }).catch(() => {
      // تم حظر التشغيل التلقائي من المتصفح
      // سيقوم المدير العام بتشغيلها مع أول نقرة في الشاشة
      setIsPlaying(false);
      setShowPrompt(true);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleStartRecitation = () => {
    audioManager.toggleFatiha();
    setShowPrompt(false);
  };

  const togglePlayback = () => {
    audioManager.toggleFatiha();
  };

  return (
    <>
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        onEnded={() => audioManager.pause('fatiha-welcome')}
        onError={() => {
          // Fallback to CDN if local file fails
          if (audioRef.current && audioRef.current.src !== 'https://cdn.mp3quran.net/audio/muhammad-faqih/r1/001.mp3') {
            audioRef.current.src = 'https://cdn.mp3quran.net/audio/muhammad-faqih/r1/001.mp3';
            audioRef.current.load();
          }
        }}
      />

      {/* 1. Holographic Autoplay Prompt (إذا حظر المتصفح التشغيل التلقائي قبل أي تفاعل) */}
      {showPrompt && !isPlaying && (
        <div className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-3 sm:px-4 animate-bounce-short">
          <div className="relative rounded-2xl p-3 sm:p-4 bg-gradient-to-r from-midnight-950/95 via-midnight-900/95 to-slate-950/95 border-2 border-holo-cyan/50 shadow-[0_0_35px_rgba(56,189,248,0.35)] backdrop-blur-2xl flex items-center justify-between gap-2.5 sm:gap-3 text-right">
            
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0 animate-pulse">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="text-[10px] sm:text-[11px] text-gold-300 font-bold block truncate">
                  ✨ تلاوة استهلالية مباركة
                </span>
                <p className="text-[11px] sm:text-sm font-amiri font-bold text-pearl-100 line-clamp-2">
                  اضغط لبدء الاستماع لسورة الفاتحة (الشيخ محمد الفقيه)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={handleStartRecitation}
                className="px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-holo-cyan to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-midnight-950 font-bold text-xs shadow-lg active:scale-95 transition-all flex items-center gap-1.5 whitespace-nowrap min-h-[38px]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>تشغيل الفاتحة</span>
              </button>

              <button
                onClick={() => setShowPrompt(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                title="إغلاق التنبيه"
                aria-label="إغلاق التنبيه"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 2. Floating Docked Audio Controller (عندما تعمل التلاوة) */}
      {isPlaying && (
        <div className="fixed top-18 sm:top-24 right-3 sm:right-6 z-40 flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 rounded-full bg-midnight-950/90 border border-holo-cyan/40 shadow-[0_0_25px_rgba(56,189,248,0.25)] backdrop-blur-xl animate-fadeIn">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-holo-cyan/20 flex items-center justify-center text-holo-cyan shrink-0">
            <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse" />
          </div>

          <div className="text-right text-[11px] sm:text-xs pl-1 sm:pl-2">
            <span className="block font-bold font-amiri text-gold-300 leading-none">
              سورة الفاتحة
            </span>
            <span className="text-[9px] sm:text-[10px] text-holo-cyan/80 truncate block max-w-[100px] sm:max-w-none">
              الشيخ محمد الفقيه
            </span>
          </div>

          <button
            onClick={togglePlayback}
            className="w-7 h-7 rounded-full bg-holo-cyan text-midnight-950 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shrink-0 min-h-[28px] min-w-[28px]"
            title={isPlaying ? 'إيقاف مؤقت' : 'متابعة التشغيل'}
            aria-label={isPlaying ? 'إيقاف مؤقت' : 'متابعة التشغيل'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
        </div>
      )}
    </>
  );
}

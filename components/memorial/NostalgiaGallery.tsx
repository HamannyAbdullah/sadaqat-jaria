'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { 
  Images, 
  Play, 
  Pause, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Maximize2, 
  Sparkles,
  Heart
} from 'lucide-react';

interface NostalgiaGalleryProps {
  photos?: string[];
  deceasedName?: string;
}

export default function NostalgiaGallery({ photos, deceasedName }: NostalgiaGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState<boolean>(false);

  const validPhotos = Array.isArray(photos) ? photos.filter(p => !!p) : [];

  const handleNext = useCallback(() => {
    if (selectedIdx === null || validPhotos.length === 0) return;
    setSelectedIdx((prev) => (prev! + 1) % validPhotos.length);
  }, [selectedIdx, validPhotos.length]);

  const handlePrev = useCallback(() => {
    if (selectedIdx === null || validPhotos.length === 0) return;
    setSelectedIdx((prev) => (prev! - 1 + validPhotos.length) % validPhotos.length);
  }, [selectedIdx, validPhotos.length]);

  const handleClose = () => {
    setSelectedIdx(null);
    setIsPlayingSlideshow(false);
  };

  // تشغيل عرض الشرائح السينمائي التلقائي
  useEffect(() => {
    if (!isPlayingSlideshow || selectedIdx === null) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlayingSlideshow, selectedIdx, handleNext]);

  // التحكم عبر لوحة المفاتيح
  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handlePrev(); // RTL: Right is previous in Arabic
      if (e.key === 'ArrowLeft') handleNext();  // RTL: Left is next
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlayingSlideshow((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handleNext, handlePrev]);

  if (validPhotos.length === 0) {
    return null;
  }

  return (
    <section className="relative pt-6 sm:pt-10 scroll-mt-20">
      
      {/* 1. ترويسة قسم النوستالجيا الروحانية */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold mb-2">
          <Heart className="w-4 h-4 text-rose-400 shrink-0" />
          <span>ألبوم النوستالجيا والذكريات العطرة</span>
        </div>

        <h3 className="text-xl sm:text-3xl font-bold font-amiri text-pearl-100 flex items-center justify-center gap-2">
          <span>نوستالجيا | ذكريات لا تُنسى</span>
          <Sparkles className="w-5 h-5 text-gold-400 hidden sm:inline" />
        </h3>

        <p className="text-xs sm:text-sm text-pearl-200/80 mt-1.5 font-cairo max-w-xl mx-auto">
          محطات وصور عطرة لـ {deceasedName ? `«${deceasedName}»` : 'فقيدنا الغالي'} تخليداً لذكراه الطيبة، نسأل الله أن يجمعنا به في الفردوس الأعلى
        </p>
      </div>

      {/* 2. شبكة صور النوستالجيا الزجاجية الهولوغرامية */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {validPhotos.map((photo, idx) => (
          <div
            key={idx}
            onClick={() => {
              setSelectedIdx(idx);
              setIsPlayingSlideshow(false);
            }}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-midnight-950/80 border border-white/10 hover:border-gold-400/60 shadow-lg hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] cursor-pointer transition-all duration-300 hover:scale-[1.03]"
          >
            <Image
              src={photo}
              alt={`ذكرى طيبة ${idx + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* طبقة تظليل وتأثير زجاجي */}
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-transparent to-transparent opacity-40 group-hover:opacity-80 transition-opacity"></div>

            {/* زر التكبير الهولوغرامي */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-gold-500/80 text-midnight-950 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                <Maximize2 className="w-5 h-5" />
              </div>
            </div>

            {/* شارة رقم الصورة */}
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-midnight-950/80 backdrop-blur-sm border border-white/10 text-[10px] text-pearl-200 font-mono">
              #{idx + 1}
            </div>
          </div>
        ))}
      </div>

      {/* 3. العارض السينمائي الكامل (Cinematic Lightbox & Slideshow) */}
      {selectedIdx !== null && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-6 bg-midnight-950/95 backdrop-blur-2xl animate-fadeIn select-none">
          
          {/* الشريط العلوي للعارض */}
          <div className="flex items-center justify-between gap-3 w-full max-w-5xl mx-auto z-10 py-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-300 flex items-center justify-center">
                <Images className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-pearl-100 font-amiri">
                ذكرى {selectedIdx + 1} من {validPhotos.length}
              </span>
            </div>

            {/* أدوات التحكم: تشغيل الشرائح التلقائي والإغلاق */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlayingSlideshow((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  isPlayingSlideshow
                    ? 'bg-gold-500 text-midnight-950 border-gold-400 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                    : 'bg-midnight-900/80 text-pearl-200 border-white/10 hover:border-gold-400/40'
                }`}
                title={isPlayingSlideshow ? 'إيقاف العرض التلقائي مؤقتاً' : 'تشغيل العرض التلقائي للشرائح'}
              >
                {isPlayingSlideshow ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>إيقاف مؤقت</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>عرض تلقائي</span>
                  </>
                )}
              </button>

              <button
                onClick={handleClose}
                className="p-2 rounded-xl bg-midnight-900/80 border border-white/10 text-pearl-300 hover:text-white hover:border-red-400/50 transition-colors"
                title="إغلاق العارض (Esc)"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* الصورة الرئيسية المعروضة وأزرار التنقل */}
          <div className="relative flex-1 flex items-center justify-center my-2 max-w-5xl mx-auto w-full">
            
            {/* زر السابق (Previous) */}
            <button
              onClick={handlePrev}
              className="absolute right-2 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-midnight-900/80 hover:bg-midnight-800 border border-gold-400/40 text-gold-300 hover:text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
              title="الصورة السابقة"
              aria-label="الصورة السابقة"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* الحاوية المركزية للصورة الكبيرة */}
            <div className="relative w-full h-[65vh] sm:h-[70vh] flex items-center justify-center">
              <Image
                src={validPhotos[selectedIdx]}
                alt={`صورة نوستالجيا ${selectedIdx + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain drop-shadow-2xl animate-fadeIn transition-all duration-300"
              />
            </div>

            {/* زر التالي (Next) */}
            <button
              onClick={handleNext}
              className="absolute left-2 sm:left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-midnight-900/80 hover:bg-midnight-800 border border-gold-400/40 text-gold-300 hover:text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95"
              title="الصورة التالية"
              aria-label="الصورة التالية"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          {/* شريط الصور المصغرة بالأسفل للتنقل السريع */}
          <div className="w-full max-w-3xl mx-auto py-2">
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {validPhotos.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedIdx(idx);
                    setIsPlayingSlideshow(false);
                  }}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    idx === selectedIdx
                      ? 'border-gold-400 scale-110 shadow-[0_0_15px_rgba(212,175,55,0.5)]'
                      : 'border-white/10 opacity-50 hover:opacity-90'
                  }`}
                >
                  <Image
                    src={thumb}
                    alt={`مصغرة ${idx + 1}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
            <p className="text-[10px] text-center text-pearl-200/50 mt-1.5 font-cairo">
              تصفح الذكريات لا يوقف الاستماع لتلاوة القرآن الكريم أو الدعاء المستمر في الخلفية
            </p>
          </div>

        </div>
      )}

    </section>
  );
}

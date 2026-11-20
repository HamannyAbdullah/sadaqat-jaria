'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  BookOpen, 
  Sparkles, 
  ChevronDown,
  Download,
  CheckCircle2,
  Loader2,
  HardDrive
} from 'lucide-react';
import { POPULAR_SURAHS, RECITERS, SurahItem, Reciter } from '@/lib/sample-data';
import { audioManager } from '@/lib/audio-manager';
import { isAudioCached, cacheAudio } from '@/lib/offline-audio';

export default function QuranReader() {
  const [selectedSurahIndex, setSelectedSurahIndex] = useState(0);
  const [selectedReciterId, setSelectedReciterId] = useState(RECITERS[0].id); // Sheikh Muhammad Al-Faqih
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [fontSize, setFontSize] = useState<number>(24);
  const [isCached, setIsCached] = useState(false);
  const [isCaching, setIsCaching] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSurah: SurahItem = POPULAR_SURAHS[selectedSurahIndex] || POPULAR_SURAHS[0];
  const currentReciter: Reciter = RECITERS.find(r => r.id === selectedReciterId) || RECITERS[0];

  // رابط التلاوة: الأولوية للملف المحلي للفاتحة (الشيخ محمد الفقيه)، أو سيرفر CDN الرسمي
  const formattedSurahNumber = String(currentSurah.number).padStart(3, '0');
  const audioSourceUrl = (currentReciter.id === 'faqih' && currentSurah.number === 1)
    ? '/audio/fatiha-alfaqi.mp3'
    : `${currentReciter.serverUrl}${formattedSurahNumber}.mp3`;

  // فحص حالة الكاش عند تغيير السورة أو المقرئ
  const checkCacheStatus = useCallback(async () => {
    const cached = await isAudioCached(audioSourceUrl);
    setIsCached(cached);
  }, [audioSourceUrl]);

  useEffect(() => {
    checkCacheStatus();
  }, [checkCacheStatus]);

  // الاشتراك في المدير الصوتي العام
  useEffect(() => {
    const unregister = audioManager.register('quran-reader', () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    });

    const unsubscribe = audioManager.subscribe((activeId) => {
      setIsPlaying(activeId === 'quran-reader');
    });

    return () => {
      unregister();
      unsubscribe();
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      audioManager.pause('quran-reader');
      setIsPlaying(false);
    } else {
      audioManager.play('quran-reader');
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        // حفظ تلقائي في الكاش لتشغيل أوفلاين مستقبلاً
        cacheAudio(audioSourceUrl).then((success) => {
          if (success) setIsCached(true);
        });
      }).catch(() => setIsPlaying(false));
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      audioRef.current.load();
    }
  }, [selectedSurahIndex, selectedReciterId]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setAudioProgress(audioRef.current.currentTime);
      setAudioDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setAudioProgress(val);
    }
  };

  const handleManualCache = async () => {
    if (isCached || isCaching) return;
    setIsCaching(true);
    try {
      const success = await cacheAudio(audioSourceUrl);
      if (success) {
        setIsCached(true);
      }
    } finally {
      setIsCaching(false);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-b border-white/10 pb-5 sm:pb-6 mb-5 sm:mb-6">
        
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-amiri text-pearl-100 flex items-center gap-2">
              <span>المصحف الشريف والتلاوات المعتمدة</span>
              <span className="text-[10px] text-gold-300 px-2 py-0.5 rounded-full bg-gold-500/10 border border-gold-500/30 font-sans">
                16 مقرئاً معتمداً
              </span>
            </h3>
            <p className="text-[11px] sm:text-xs text-pearl-200/70 font-cairo">
              استمع واقرأ لكبار قراء العالم الإسلامي مع حفظ التلاوات للتشغيل أوفلاين بدون إنترنت
            </p>
          </div>
        </div>

        {/* Selectors & Font Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:w-auto">
          
          {/* Surah Selector Dropdown */}
          <div className="relative flex-1 sm:flex-initial min-w-[140px]">
            <select
              value={selectedSurahIndex}
              onChange={(e) => setSelectedSurahIndex(Number(e.target.value))}
              className="w-full appearance-none px-3 sm:px-4 py-2 pl-7 sm:pl-8 rounded-xl bg-midnight-950/80 border border-white/20 text-xs sm:text-sm font-amiri font-bold text-pearl-100 focus:outline-none focus:border-holo-cyan cursor-pointer min-h-[40px]"
            >
              {POPULAR_SURAHS.map((s, idx) => (
                <option key={s.number} value={idx} className="bg-midnight-950 text-pearl-100">
                  سورة {s.name} ({s.type} - {s.totalVerses} آيات)
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-holo-cyan absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Reciter Selector (16+ Renowned Reciters) */}
          <div className="relative flex-1 sm:flex-initial min-w-[160px]">
            <select
              value={selectedReciterId}
              onChange={(e) => setSelectedReciterId(e.target.value)}
              className="w-full appearance-none px-3 sm:px-4 py-2 pl-7 sm:pl-8 rounded-xl bg-midnight-950/80 border border-white/20 text-xs sm:text-sm font-cairo text-holo-cyan focus:outline-none focus:border-holo-cyan cursor-pointer min-h-[40px]"
            >
              {RECITERS.map((r) => (
                <option key={r.id} value={r.id} className="bg-midnight-950 text-pearl-100">
                  {r.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-holo-cyan absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Font Size Buttons */}
          <div className="flex items-center gap-1 bg-midnight-950/80 rounded-xl border border-white/10 p-1 min-h-[40px]">
            <button
              onClick={() => setFontSize(prev => Math.max(18, prev - 2))}
              className="px-2.5 py-1 text-xs text-pearl-200 hover:text-white rounded transition-colors min-h-[32px]"
              title="تصغير الخط"
            >
              A-
            </button>
            <span className="text-[11px] text-holo-cyan font-mono px-1">{fontSize}</span>
            <button
              onClick={() => setFontSize(prev => Math.min(36, prev + 2))}
              className="px-2.5 py-1 text-xs text-pearl-200 hover:text-white rounded transition-colors min-h-[32px]"
              title="تكبير الخط"
            >
              A+
            </button>
          </div>

        </div>

      </div>

      {/* Reciters Quick Select Grid (16 Renowned Reciters) */}
      <div className="mb-6">
        <span className="text-[11px] text-gold-300 font-bold block mb-2 font-cairo">
          اختر القارئ المفضل من كبار أئمة التلاوة:
        </span>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar touch-pan-x">
          {RECITERS.map((r) => {
            const isSelected = r.id === selectedReciterId;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedReciterId(r.id)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-all border whitespace-nowrap min-h-[36px] ${
                  isSelected
                    ? 'bg-gradient-to-r from-holo-cyan to-blue-500 text-midnight-950 font-bold border-holo-cyan shadow-[0_0_15px_rgba(56,189,248,0.35)]'
                    : 'bg-midnight-950/70 hover:bg-midnight-900 text-pearl-200/80 border-white/10'
                }`}
              >
                {r.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Built-in Audio Player Bar with Offline Device Caching */}
      <div className="rounded-2xl bg-midnight-950/70 border border-white/10 p-3.5 sm:p-5 mb-8 shadow-inner">
        <audio
          ref={audioRef}
          src={audioSourceUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            setIsPlaying(false);
            audioManager.pause('quran-reader');
          }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Play/Pause Button & Reciter Name */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-gradient-to-tr from-gold-500 via-amber-400 to-holo-cyan text-midnight-950 flex items-center justify-center shadow-lg active:scale-95 transition-all shrink-0 min-h-[48px] min-w-[48px]"
              title={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current mr-0.5" />
              )}
            </button>

            <div className="min-w-0">
              <h4 className="text-sm font-bold text-pearl-100 font-amiri truncate">
                سورة {currentSurah.name}
              </h4>
              <p className="text-xs text-holo-cyan truncate">
                {currentReciter.name}
              </p>
            </div>
          </div>

          {/* Time Slider */}
          <div className="flex-1 flex items-center gap-2 sm:gap-3 w-full">
            <span className="text-[11px] sm:text-xs font-mono text-pearl-200/70 w-10 text-left shrink-0">
              {formatTime(audioProgress)}
            </span>

            <input
              type="range"
              min={0}
              max={audioDuration || 100}
              value={audioProgress}
              onChange={handleSeek}
              className="w-full accent-holo-cyan cursor-pointer h-1.5 rounded-lg bg-midnight-950"
            />

            <span className="text-[11px] sm:text-xs font-mono text-pearl-200/70 w-10 text-right shrink-0">
              {formatTime(audioDuration)}
            </span>
          </div>

          {/* Strict Offline Device Caching Button */}
          <div className="w-full sm:w-auto flex items-center justify-end shrink-0">
            {isCached ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>محفوظ أوفلاين ✓</span>
              </span>
            ) : (
              <button
                onClick={handleManualCache}
                disabled={isCaching}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-midnight-900/90 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/40 text-xs font-medium transition-all shadow-sm active:scale-95 disabled:opacity-60"
                title="تنزيل التلاوة على جهازك للاستماع بدون اتصال بالإنترنت"
              >
                {isCaching ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>جاري الحفظ...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>حفظ للاستماع أوفلاين</span>
                  </>
                )}
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Surah Details Banner */}
      <div className="text-center mb-6">
        <div className="inline-block px-4 sm:px-6 py-2 sm:py-2.5 rounded-2xl bg-midnight-950/80 border border-holo-cyan/30">
          <h4 className="text-xl sm:text-2xl font-bold font-amiri text-pearl-100 mb-1">
            سُورَةُ {currentSurah.name}
          </h4>
          <span className="text-xs text-holo-cyan">
            {currentSurah.type} • عدد آياتها: {currentSurah.totalVerses} آية
          </span>
          {currentSurah.virtue && (
            <p className="text-[11px] text-gold-300 font-amiri mt-1">
              {currentSurah.virtue}
            </p>
          )}
        </div>
      </div>

      {/* Quran Script Reading Card */}
      <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-10 bg-midnight-950/80 border border-white/10 shadow-inner">
        <div 
          className="quran-script text-pearl-100 text-justify sm:text-center leading-[2.6] transition-all"
          style={{ fontSize: `${fontSize}px` }}
        >
          {currentSurah.textArabic}
        </div>
      </div>

    </div>
  );
}

'use client';

import React, { useState, useCallback, useTransition } from 'react';
import { 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Flame, 
  Award
} from 'lucide-react';
import { DHIKR_ITEMS, DhikrItem } from '@/lib/sample-data';
import { soundController } from '@/lib/audio';

interface DigitalTasbeehProps {
  pageSlug?: string;
  initialTotalTasbeeh?: number;
  deceasedName?: string;
}

export default function DigitalTasbeeh({ 
  pageSlug, 
  initialTotalTasbeeh = 0, 
  deceasedName 
}: DigitalTasbeehProps) {
  const [activeDhikrIndex, setActiveDhikrIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [sessionHasanat, setSessionHasanat] = useState(0);
  const [totalPageTasbeeh, setTotalPageTasbeeh] = useState(initialTotalTasbeeh);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isPressing, setIsPressing] = useState(false);
  const [, startTransition] = useTransition();

  const currentDhikr: DhikrItem = DHIKR_ITEMS[activeDhikrIndex] || DHIKR_ITEMS[0];
  const progressPercent = Math.min(100, Math.round((count / currentDhikr.target) * 100));

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundController.soundEnabled = next;
  };

  const syncTasbeehToServer = useCallback(async (amount: number) => {
    if (!pageSlug) return;

    // في حال عدم وجود اتصال، حفظ التسبيحات في طابور محلي للمزامنة لاحقاً
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      try {
        const key = `tasbeeh_offline_queue_${pageSlug}`;
        const queued = parseInt(localStorage.getItem(key) || '0', 10);
        localStorage.setItem(key, String(queued + amount));
      } catch {
        // ignore
      }
      return;
    }

    try {
      const res = await fetch('/api/sadaqa', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'increment',
          slug: pageSlug,
          count: amount,
        }),
      });

      if (!res.ok) {
        const key = `tasbeeh_offline_queue_${pageSlug}`;
        const queued = parseInt(localStorage.getItem(key) || '0', 10);
        localStorage.setItem(key, String(queued + amount));
      }
    } catch {
      const key = `tasbeeh_offline_queue_${pageSlug}`;
      const queued = parseInt(localStorage.getItem(key) || '0', 10);
      localStorage.setItem(key, String(queued + amount));
    }
  }, [pageSlug]);

  // مزامنة التسبيحات المتراكمة في وضع عدم الاتصال فور عودة الإنترنت
  React.useEffect(() => {
    if (!pageSlug || typeof window === 'undefined') return;

    const flushOfflineQueue = async () => {
      try {
        const key = `tasbeeh_offline_queue_${pageSlug}`;
        const queued = parseInt(localStorage.getItem(key) || '0', 10);
        if (queued > 0) {
          localStorage.removeItem(key);
          await fetch('/api/sadaqa', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'increment',
              slug: pageSlug,
              count: queued,
            }),
          });
        }
      } catch {
        // Retry next time
      }
    };

    flushOfflineQueue();
    window.addEventListener('online', flushOfflineQueue);
    return () => window.removeEventListener('online', flushOfflineQueue);
  }, [pageSlug]);

  const fireConfetti = async () => {
    if (typeof window !== 'undefined') {
      try {
        const confettiModule = await import('canvas-confetti');
        const confetti = confettiModule.default || confettiModule;
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#38bdf8', '#d4af37', '#ffffff', '#67e8f9'],
        });
      } catch {
        // Ignore
      }
    }
  };

  const handleTasbeehTap = () => {
    soundController.playBeadClick();
    soundController.triggerHaptic(40);

    const nextCount = count + 1;
    setSessionHasanat(prev => prev + 10);
    setTotalPageTasbeeh(prev => prev + 1);

    if (nextCount >= currentDhikr.target) {
      soundController.playTargetComplete();
      soundController.triggerHaptic(80);
      fireConfetti();

      startTransition(() => {
        setCount(0);
        setActiveDhikrIndex(prev => (prev + 1) % DHIKR_ITEMS.length);
      });
    } else {
      setCount(nextCount);
    }

    syncTasbeehToServer(1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="relative rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-[0_0_50px_rgba(10,17,40,0.8)] backdrop-blur-2xl">
      
      {/* Widget Header & Dedication */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-5 mb-5 sm:mb-6">
        <div className="text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-pearl-100 font-bold text-base sm:text-lg">
            <span className="text-2xl">📿</span>
            <h3 className="font-amiri text-gold-300">المسبحة الإلكترونية الرقمية</h3>
          </div>
          <p className="text-xs text-pearl-200/70 mt-1">
            {deceasedName ? (
              <>أهدِ ثواب التسبيح لروح: <strong className="text-holo-cyan">{deceasedName}</strong></>
            ) : (
              <>أهدِ ثواب الذكر والتسبيح لجميع موتى المسلمين وتزوّد بالحسنات</>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleSound}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-midnight-950/70 hover:bg-midnight-900 text-holo-cyan border border-holo-cyan/30 transition-all text-xs active:scale-95"
            title={soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            aria-label={soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
          </button>

          <button
            onClick={handleReset}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-midnight-950/70 hover:bg-midnight-900 text-gold-400 border border-gold-500/20 transition-all text-xs active:scale-95"
            title="تصفير عداد الذكر الحالي"
            aria-label="تصفير عداد الذكر الحالي"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Selectable Dhikr Tabs with Holographic Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 sm:mb-6 no-scrollbar touch-pan-x">
        {DHIKR_ITEMS.map((item, idx) => {
          const isActive = idx === activeDhikrIndex;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveDhikrIndex(idx);
                setCount(0);
              }}
              className={`flex-shrink-0 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-2xl text-xs font-amiri font-bold transition-all border flex items-center justify-center ${
                isActive
                  ? 'bg-gradient-to-r from-holo-cyan to-blue-500 text-midnight-950 border-holo-cyan shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-[1.02]'
                  : 'bg-midnight-950/60 hover:bg-midnight-900 text-pearl-200/80 border-white/10'
              }`}
            >
              <span>{item.name.length > 25 ? item.name.slice(0, 25) + '...' : item.name}</span>
              <span className="mr-1.5 opacity-80">({item.target})</span>
            </button>
          );
        })}
      </div>

      {/* Main Dhikr Display Card */}
      <div className="text-center mb-5 sm:mb-6 p-3 sm:p-4 rounded-2xl bg-midnight-950/60 border border-holo-cyan/20 shadow-inner">
        <h4 className="text-lg sm:text-2xl font-bold font-amiri text-pearl-100 tracking-wide mb-1 leading-relaxed">
          {currentDhikr.name}
        </h4>
        <p className="text-[11px] sm:text-xs text-holo-cyan/80 font-cairo">
          {currentDhikr.virtue}
        </p>
      </div>

      {/* Holographic Bead Clicker & Digital LED Counter */}
      <div className="flex flex-col items-center justify-center my-4 sm:my-6">
        
        <div className="relative group">
          
          {/* Glowing Aura */}
          <div className="absolute -inset-4 rounded-full bg-holo-cyan/20 blur-2xl group-hover:bg-holo-cyan/35 transition-all pointer-events-none"></div>

          {/* Clickable Circle Container */}
          <button
            type="button"
            onClick={handleTasbeehTap}
            onMouseDown={() => setIsPressing(true)}
            onMouseUp={() => setIsPressing(false)}
            onTouchStart={() => setIsPressing(true)}
            onTouchEnd={() => setIsPressing(false)}
            className={`relative w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2.5 sm:p-3 bg-gradient-to-tr from-holo-cyan via-gold-400 to-amber-200 shadow-[0_0_45px_rgba(56,189,248,0.4)] transition-transform active:scale-95 select-none cursor-pointer touch-manipulation ${
              isPressing ? 'scale-95' : ''
            }`}
          >
            {/* Inner Dark LED Screen */}
            <div className="w-full h-full rounded-full bg-gradient-to-b from-[#060b17] via-[#0a1128] to-[#060b17] border-4 border-holo-cyan/40 flex flex-col items-center justify-center shadow-inner relative overflow-hidden">
              
              <span className="text-[9px] sm:text-xs text-holo-cyan font-mono tracking-widest uppercase mb-0.5 sm:mb-1">
                الهدف: {currentDhikr.target}
              </span>

              {/* Glowing LED Counter */}
              <span className="text-4xl sm:text-6xl font-extrabold font-mono text-pearl-100 drop-shadow-[0_0_20px_rgba(56,189,248,0.8)] leading-none my-0.5 sm:my-1">
                {count}
              </span>

              <span className="text-[11px] sm:text-xs text-gold-300 font-amiri font-bold mt-0.5 sm:mt-1">
                اضغط للتسبيح
              </span>

              <div className="absolute bottom-2 sm:bottom-3 text-[9px] sm:text-[10px] text-holo-cyan/80 font-mono">
                {progressPercent}%
              </div>

            </div>
          </button>

        </div>

        {/* Progress Bar towards Target */}
        <div className="w-full max-w-sm mt-6">
          <div className="flex items-center justify-between text-xs text-pearl-200/70 mb-1.5 font-mono">
            <span>التقدم نحو الهدف</span>
            <span>{count} / {currentDhikr.target}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-midnight-950 border border-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-holo-cyan to-gold-400 transition-all duration-200 rounded-full"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* Stats Footer: Hasanat & Total Tasbeeh */}
      <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10 text-center">
        
        <div className="p-3 rounded-2xl bg-midnight-950/60 border border-white/10">
          <div className="flex items-center justify-center gap-1.5 text-xs text-holo-cyan mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>حسنات جلستك الحالية</span>
          </div>
          <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
            +{sessionHasanat.toLocaleString('ar-EG')}
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-midnight-950/60 border border-white/10">
          <div className="flex items-center justify-center gap-1.5 text-xs text-gold-300 mb-1">
            <Flame className="w-3.5 h-3.5" />
            <span>{pageSlug ? 'تسبيحات الصفحة' : 'مجموع التسبيحات'}</span>
          </div>
          <span className="text-xl sm:text-2xl font-bold font-mono text-pearl-100">
            {totalPageTasbeeh.toLocaleString('ar-EG')}
          </span>
        </div>

      </div>

    </div>
  );
}

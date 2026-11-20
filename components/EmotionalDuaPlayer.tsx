'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Sparkles, Heart, RotateCcw } from 'lucide-react';
import { audioManager } from '@/lib/audio-manager';

export default function EmotionalDuaPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audioSrc = '/audio/dua-deceased.mp3';

  useEffect(() => {
    const unregister = audioManager.register('emotional-dua', () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    });

    const unsubscribe = audioManager.subscribe((activeId) => {
      setIsPlaying(activeId === 'emotional-dua');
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
      audioManager.pause('emotional-dua');
      setIsPlaying(false);
    } else {
      audioManager.play('emotional-dua');
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setProgress(val);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="relative rounded-3xl p-4 sm:p-6 md:p-8 holo-card border border-gold-500/30 overflow-hidden shadow-2xl">
      <audio
        ref={audioRef}
        src={audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Ambient background light sheen */}
      <div className="absolute top-0 right-1/4 w-72 h-32 bg-holo-cyan/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        
        {/* Left/Right Text & Header */}
        <div className="flex items-center gap-3 sm:gap-4 text-right w-full md:w-auto">
          <button
            onClick={togglePlay}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-gold-500 via-amber-400 to-holo-cyan text-midnight-950 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all shrink-0 min-h-[48px] min-w-[48px]"
            title={isPlaying ? 'إيقاف مؤقت' : 'استماع للدعاء'}
            aria-label={isPlaying ? 'إيقاف مؤقت للدعاء' : 'استماع للدعاء'}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
            ) : (
              <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current mr-0.5" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-holo-cyan text-[10px] sm:text-xs font-semibold mb-1">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>تسجيل خاشع ومؤثر للأموات</span>
            </div>

            <h3 className="text-lg sm:text-2xl font-bold font-amiri text-pearl-100 truncate">
              دعاء للأموات بصوت ندي وشجون
            </h3>
            
            <p className="text-[11px] sm:text-xs text-pearl-200/70 mt-0.5 sm:mt-1 font-cairo line-clamp-2">
              «اللهم ارحم من غابوا غياباً أبدياً.. اللهم ابعث لهم نوراً وضياءً وسروراً إلى يوم يبعثون»
            </p>
          </div>
        </div>

        {/* Audio Waveform Simulation & Track Bar */}
        <div className="w-full md:w-80 flex flex-col gap-2">
          
          {/* Animated sound waves */}
          <div className="flex items-center justify-center gap-1 h-8">
            {[40, 75, 55, 90, 65, 80, 45, 95, 60, 85, 50, 70, 90, 60, 45].map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  isPlaying
                    ? 'bg-gradient-to-t from-gold-500 to-holo-cyan animate-pulse'
                    : 'bg-white/20'
                }`}
                style={{
                  height: isPlaying ? `${Math.max(20, (h * (progress % 5 + 1)) % 100)}%` : '25%',
                  animationDelay: `${i * 0.08}s`,
                }}
              ></span>
            ))}
          </div>

          {/* Slider & Time */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-pearl-200/70 w-10 text-left">
              {formatTime(progress)}
            </span>

            <input
              type="range"
              min={0}
              max={duration || 100}
              value={progress}
              onChange={handleSeek}
              className="w-full accent-holo-cyan cursor-pointer h-1.5 rounded-lg bg-midnight-950"
            />

            <span className="text-[11px] font-mono text-pearl-200/70 w-10 text-right">
              {formatTime(duration)}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Accessibility, Play, X, Clock, CheckCircle } from 'lucide-react';
import { SIGN_LANGUAGE_LESSONS, SignLanguageLesson } from '@/lib/sample-data';

export default function DeafIslamicEducation() {
  const [activeVideo, setActiveVideo] = useState<SignLanguageLesson | null>(null);

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0">
            <Accessibility className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-amiri text-pearl-100">
              تعليم الإسلام للصم والبكم (دروس لغة الإشارة)
            </h3>
            <p className="text-[11px] sm:text-xs text-pearl-200/70 font-cairo">
              قسم إنساني خاص ومتاح لتيسير تعلم أحكام الصلاة، والقرآن، والوضوء لذوي الهمم
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-midnight-950/70 border border-holo-cyan/30 text-xs text-holo-cyan shrink-0">
          <CheckCircle className="w-3.5 h-3.5 text-holo-cyan" />
          <span>محتوى شرعي موثق بلغة الإشارة</span>
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SIGN_LANGUAGE_LESSONS.map((lesson) => (
          <div
            key={lesson.id}
            onClick={() => setActiveVideo(lesson)}
            className="group cursor-pointer rounded-2xl bg-midnight-950/70 border border-white/10 overflow-hidden hover:border-holo-cyan/50 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-midnight-950">
                <Image
                  src={lesson.thumbnail}
                  alt={lesson.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-midnight-950/40 group-hover:bg-midnight-950/20 transition-colors flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-gold-500 to-holo-cyan group-hover:from-cyan-400 group-hover:to-gold-300 text-midnight-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current mr-0.5" />
                  </div>
                </div>

                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/70 text-[10px] text-pearl-100 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-400" />
                  {lesson.duration}
                </span>
              </div>

              {/* Info */}
              <div className="p-4">
                <span className="inline-block text-[10px] text-holo-cyan font-bold mb-1">
                  {lesson.category}
                </span>
                <h4 className="text-sm font-bold font-amiri text-pearl-100 group-hover:text-gold-300 transition-colors line-clamp-2 leading-relaxed">
                  {lesson.title}
                </h4>
                <p className="text-[11px] text-pearl-200/60 mt-1 line-clamp-2">
                  {lesson.description}
                </p>
              </div>
            </div>

            <div className="p-4 pt-0">
              <span className="text-xs text-holo-cyan font-medium group-hover:underline">
                مشاهدة الدرس الآن ←
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl holo-card border-2 border-holo-cyan/40 rounded-3xl overflow-hidden shadow-2xl">
            
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-midnight-950/70">
              <div>
                <h4 className="text-base font-bold font-amiri text-pearl-100">
                  {activeVideo.title}
                </h4>
                <span className="text-xs text-holo-cyan">{activeVideo.category}</span>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full text-pearl-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-4 bg-midnight-950/90 text-xs text-pearl-200/80 leading-relaxed">
              {activeVideo.description}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Globe2, ExternalLink, BookOpen, Sparkles } from 'lucide-react';
import { GLOBAL_LANGUAGES, GlobalLanguageItem } from '@/lib/sample-data';

export default function IslamGlobalLanguages() {
  const [selectedLanguageCode, setSelectedLanguageCode] = useState('en');

  const activeLang: GlobalLanguageItem = GLOBAL_LANGUAGES.find(l => l.code === selectedLanguageCode) || GLOBAL_LANGUAGES[0];

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-amiri text-pearl-100">
              التعريف بالإسلام حول العالم (114 لغة)
            </h3>
            <p className="text-[11px] sm:text-xs text-pearl-200/70 font-cairo">
              نشر رسالة التوحيد والسلام ليكون لك ولفقيدك أجر كل من يهتدي إلى نور الإسلام
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-xs text-holo-cyan shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-holo-cyan" />
          <span>دعوة عالمية مستمرة</span>
        </div>
      </div>

      {/* Language Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 sm:mb-6 no-scrollbar touch-pan-x">
        {GLOBAL_LANGUAGES.map((lang) => {
          const isSelected = lang.code === selectedLanguageCode;
          return (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguageCode(lang.code)}
              className={`shrink-0 flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl sm:rounded-2xl text-xs font-medium transition-all border min-h-[40px] ${
                isSelected
                  ? 'bg-gradient-to-r from-holo-cyan to-blue-500 text-midnight-950 font-bold border-holo-cyan shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-105'
                  : 'bg-midnight-950/60 hover:bg-midnight-900 text-pearl-200/80 border-white/10'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.nativeName}</span>
              <span className="opacity-60 text-[10px]">({lang.name})</span>
            </button>
          );
        })}
      </div>

      {/* Selected Language Dawah Showcase */}
      <div className="rounded-2xl bg-midnight-950/70 border border-white/10 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{activeLang.flag}</span>
            <div>
              <h4 className="text-lg sm:text-xl font-bold text-pearl-100">
                {activeLang.dawahTitle}
              </h4>
              <p className="text-xs text-holo-cyan font-mono">
                {activeLang.nativeName} • {activeLang.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activeLang.quranLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-midnight-900 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/30 text-xs font-semibold transition-all shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>تصفح القرآن بهذه اللغة</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>

            <a
              href={activeLang.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 text-gold-300 border border-gold-500/30 text-xs font-semibold transition-all shadow-sm"
            >
              <span>المكتبة الدعوية المعتمدة</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-midnight-900/60 border border-white/10 my-4">
          <p className="text-sm sm:text-base text-pearl-100 leading-relaxed font-sans" dir="ltr">
            {activeLang.summary}
          </p>
        </div>

        <p className="text-xs text-holo-cyan/80 text-right mt-4 font-cairo">
          * تتيح هذه النافذة لزوار الصفحة من مختلف الجنسيات واللغات التعرف على محاسن الإسلام وقراءة ترجمات معاني القرآن الكريم المعتمدة.
        </p>
      </div>

    </div>
  );
}

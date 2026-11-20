'use client';

import React, { useState } from 'react';
import { Search, BookCheck, Copy, Check, Sparkles, Share2 } from 'lucide-react';
import { HADITH_LIBRARY, HadithItem } from '@/lib/sample-data';

export default function HadithEncyclopedia() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const books = ['all', 'صحيح مسلم', 'صحيح البخاري', 'رياض الصالحين / الترمذي', 'الأربعون النووية', 'سنن ابن ماجه (صحيح)'];

  const filteredHadiths = HADITH_LIBRARY.filter((h) => {
    const matchesSearch = 
      h.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBook = selectedBook === 'all' || h.book.includes(selectedBook);
    return matchesSearch && matchesBook;
  });

  const handleCopyHadith = (hadith: HadithItem) => {
    const textToCopy = `«${hadith.text}»\n[المصدر: ${hadith.book} - ${hadith.chapter} رقم: ${hadith.number}]\nالفائدة: ${hadith.benefit}`;
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(textToCopy);
      setCopiedId(hadith.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0">
            <BookCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-amiri text-pearl-100">
              المكتبة الدينية والموسوعة الحديثية
            </h3>
            <p className="text-[11px] sm:text-xs text-pearl-200/70 font-cairo">
              أحاديث نبوية صحيحة في فضل الصدقة الجارية، الاستغفار للميت، وثواب الذكر
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-holo-cyan absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث بكلمة في الأحاديث..."
            className="w-full pl-4 pr-10 py-2 rounded-xl bg-midnight-950/80 border border-white/20 text-xs text-pearl-100 placeholder-pearl-200/40 focus:outline-none focus:border-holo-cyan"
          />
        </div>
      </div>

      {/* Book Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {books.map((b) => (
          <button
            key={b}
            onClick={() => setSelectedBook(b)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              selectedBook === b
                ? 'bg-holo-cyan text-midnight-950 font-bold shadow-md'
                : 'bg-midnight-950/60 hover:bg-midnight-900 text-pearl-200/80 border border-white/10'
            }`}
          >
            {b === 'all' ? 'جميع الأبواب' : b}
          </button>
        ))}
      </div>

      {/* Hadith Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredHadiths.map((h) => (
          <div
            key={h.id}
            className="rounded-2xl bg-midnight-950/70 border border-white/10 p-5 hover:border-holo-cyan/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-holo-cyan mb-3 border-b border-white/10 pb-2">
                <span className="font-bold font-amiri text-gold-300">{h.book}</span>
                <span>{h.chapter}</span>
              </div>

              <p className="text-base font-amiri text-pearl-100 leading-relaxed mb-4">
                {h.text}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-end justify-between gap-3">
              <div className="text-[11px] text-pearl-200/80 font-cairo leading-normal">
                <strong className="text-holo-cyan block mb-0.5">ثمرة الحديث:</strong>
                {h.benefit}
              </div>

              <button
                onClick={() => handleCopyHadith(h)}
                className="p-2 rounded-lg bg-midnight-900 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/30 transition-all flex-shrink-0 text-xs"
                title="نسخ الحديث الشريف"
              >
                {copiedId === h.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

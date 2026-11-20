'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Share2, Copy, Check, MessageCircle, Heart, Sparkles } from 'lucide-react';
import type { SadaqaPageRecord } from '@/types/sadaqa';

interface MemorialHeaderProps {
  page: SadaqaPageRecord;
}

export default function MemorialHeader({ page }: MemorialHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentUrl = mounted && typeof window !== 'undefined' ? window.location.href : `/sadaqa/${page.slug}`;
  
  const whatsappShareMessage = `السلام عليكم ورحمة الله وبركاته 🌿\n\nصدقة جارية مباركة على روح المغفور له بإذن الله:\n⭐ *${page.deceased_name}*\n\nنسألكم الدعاء له وتصفح المصحف الشريف والأذكار وإهداء ثواب التسبيح لروحه الطاهرة عبر هذا الرابط:\n${currentUrl}\n\n«جزاكم الله خيراً وتقبل منا ومنكم صالح الأعمال»`;
  
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappShareMessage)}`;

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="relative text-center pt-6 sm:pt-8 pb-10 sm:pb-12 px-3 sm:px-4 overflow-hidden">
      
      {/* Decorative Quranic Verse Header */}
      <div className="max-w-2xl mx-auto mb-6 sm:mb-8">
        <div className="inline-block p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-midnight-950/70 border border-holo-cyan/30 backdrop-blur-md">
          <p className="text-xs sm:text-sm font-amiri text-pearl-100 leading-relaxed">
            ﴿ كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ ﴾
          </p>
        </div>
      </div>

      {/* Ornate Circular Gold & Cyan Hologram Memorial Photo Frame */}
      <div className="relative inline-block mb-5 sm:mb-6">
        
        {/* Outer Radiant Glow */}
        <div className="absolute -inset-4 rounded-full bg-holo-cyan/20 blur-2xl animate-pulse-slow"></div>

        {/* Ornate Holographic Border Ring */}
        <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1.5 sm:p-2 bg-gradient-to-tr from-gold-500 via-holo-cyan to-amber-200 shadow-[0_0_40px_rgba(56,189,248,0.4)]">
          
          {/* Inner Frame */}
          <div className="w-full h-full rounded-full overflow-hidden bg-midnight-950 border-2 border-white/20 relative flex items-center justify-center">
            <Image
              src={page.image_url || '/images/memorial-quran-roses.jpg'}
              alt={page.deceased_name}
              fill
              priority
              sizes="(max-width: 640px) 128px, 176px"
              className="object-cover"
            />
          </div>

          {/* Decorative Bottom Rosette */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-holo-cyan text-midnight-950 text-[10px] font-bold shadow-md tracking-wider whitespace-nowrap">
            رَحِمَهُ اللَّهُ
          </div>

        </div>

      </div>

      {/* Deceased Full Name */}
      <div className="max-w-3xl mx-auto space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
        <div className="text-holo-cyan text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-holo-cyan" />
          <span>صدقة جارية أبدية لوجه الله تعالى عن</span>
        </div>

        <h1 className="text-2xl sm:text-5xl md:text-6xl font-extrabold font-amiri text-pearl-100 tracking-wide drop-shadow-md">
          {page.deceased_name}
        </h1>
      </div>

      {/* Heartfelt Dua Box */}
      <div className="max-w-2xl mx-auto mb-6 sm:mb-8">
        <div className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 holo-card border border-white/20 shadow-2xl backdrop-blur-2xl">
          <div className="absolute top-2 right-3 sm:right-4 text-holo-cyan/50 text-xl font-amiri select-none">❝</div>
          <p className="text-sm sm:text-xl font-amiri text-pearl-100 leading-relaxed drop-shadow">
            {page.dua_text || "اللهم اغفر له وارحمه، وعافه واعف عنه، وأكرم نزله ووسع مدخله، واغسله بالماء والثلج والبرد، ونقه من الذنوب والخطايا كما ينقى الثوب الأبيض من الدنس."}
          </p>
          <div className="absolute bottom-2 left-3 sm:left-4 text-holo-cyan/50 text-xl font-amiri select-none">❞</div>
        </div>
      </div>

      {/* Share Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto sm:max-w-none">
        
        {/* WhatsApp Share Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs sm:text-base shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all border border-emerald-400/40 min-h-[48px]"
        >
          <MessageCircle className="w-5 h-5 fill-current shrink-0" />
          <span>مشاركة الصفحة عبر واتساب</span>
        </a>

        {/* Copy Link Button */}
        <button
          onClick={handleCopyLink}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-midnight-950/70 hover:bg-midnight-900 text-holo-cyan border border-white/20 text-xs sm:text-sm font-semibold transition-all active:scale-95 min-h-[48px]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>تم نسخ الرابط بنجاح!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-holo-cyan" />
              <span>نسخ رابط الصفحة</span>
            </>
          )}
        </button>

      </div>

    </div>
  );
}

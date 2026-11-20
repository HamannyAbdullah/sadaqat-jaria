'use client';

import React from 'react';
import { ShieldCheck, MessageCircle, Sparkles } from 'lucide-react';

interface ActivationNoticeProps {
  pageName: string;
  pageSlug: string;
}

export default function ActivationNotice({ pageName, pageSlug }: ActivationNoticeProps) {
  // الرابط الرسمي لكتالوج وتواصل واتساب المباشر
  const whatsappUrl = "https://wa.me/p/6823046971055489/201154558329";

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-holo-cyan/40 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-right">
        
        {/* Icon & Message */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0 shadow-lg">
            <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-xs text-holo-cyan font-semibold mb-1.5 sm:mb-2">
              <Sparkles className="w-3.5 h-3.5 text-holo-cyan shrink-0" />
              <span>صفحة صدقة جارية نشطة ومستدامة</span>
            </div>

            <h4 className="text-base sm:text-xl font-bold font-amiri text-pearl-100">
              تقبّل الله طاعتكم وكتب أجركم وأجر فقيدكم الكريم
            </h4>
            
            <p className="text-xs sm:text-sm text-pearl-200/80 mt-1 max-w-xl font-cairo leading-relaxed">
              تم إنشاء هذه الصفحة بنجاح لوجه الله تعالى. لطلب ربط نطاق مخصص (دومين خاص باسم الفقيد)، أو لتأكيد التفعيل وطلب أي إضافات، يرجى التواصل معنا عبر واتساب.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs sm:text-base shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all border border-emerald-400/40 shrink-0 min-h-[48px]"
        >
          <MessageCircle className="w-5 h-5 fill-current shrink-0" />
          <span>تأكيد التفعيل والدعم عبر واتساب</span>
        </a>

      </div>
    </div>
  );
}

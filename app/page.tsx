'use client';

export const dynamic = 'force-dynamic';

import React from 'react';
import HeroSection from '@/components/HeroSection';
import SadaqaBuilderWizard from '@/components/SadaqaBuilderWizard';
import DigitalTasbeeh from '@/components/memorial/DigitalTasbeeh';
import EmotionalDuaPlayer from '@/components/EmotionalDuaPlayer';
import RecentSadaqat from '@/components/RecentSadaqat';
import FloatingHologramIcons from '@/components/FloatingHologramIcons';
import AutoAudioWelcome from '@/components/AutoAudioWelcome';
import QuranReader from '@/components/memorial/QuranReader';
import OrbitalMemorialShowcase from '@/components/OrbitalMemorialShowcase';
import { 
  BookOpen, 
  Sparkles, 
  Globe2, 
  Accessibility, 
  Compass, 
  HeartHandshake 
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden">
      
      {/* 1. Welcoming Recitation (Sheikh Muhammad Al-Faqih - Surah Al-Fatiha) */}
      <AutoAudioWelcome />

      {/* 2. Floating Holographic Spiritual Icons (Quran, Crescent, Lantern, Tasbeeh, Hands) */}
      <FloatingHologramIcons />

      {/* 3. Hero Section with Hadith Banner & Official Media Showcase */}
      <HeroSection />

      {/* 4. Emotional Dua for the Deceased Audio Widget */}
      <section className="max-w-4xl mx-auto px-3 sm:px-6 my-8 sm:my-10 relative z-10">
        <EmotionalDuaPlayer />
      </section>

      {/* 5. PROMINENT DIGITAL TASBEEH DIRECTLY ON HOMEPAGE */}
      <section id="tasbeeh-section" className="max-w-4xl mx-auto px-3 sm:px-6 my-12 sm:my-16 scroll-mt-20 sm:scroll-mt-24 relative z-10">
        <div className="text-center mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-holo-cyan text-xs sm:text-sm font-semibold mb-2">
            <span>📿 مسبحة إلكترونية رقمية حية</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold font-amiri text-pearl-100">
            أهدِ ثواب التسبيح والأذكار لأرواح المسلمين
          </h2>
          <p className="text-xs sm:text-sm text-pearl-200/70 mt-1 font-cairo">
            سبّح واذكر الله مباشرة من الصفحة الرئيسية مع تفاعل لمسي رقمي واحتساب فوري للحسنات
          </p>
        </div>

        {/* Global Homepage Interactive Digital Tasbeeh */}
        <DigitalTasbeeh />
      </section>

      {/* 6. Massive Reciters Library (16+ Renowned Reciters) on Homepage */}
      <section id="reciters-section" className="max-w-4xl mx-auto px-3 sm:px-6 my-12 sm:my-16 scroll-mt-20 sm:scroll-mt-24 relative z-10">
        <QuranReader />
      </section>

      {/* 7. Interactive Instant Sadaqa Builder (Wizard Card) */}
      <SadaqaBuilderWizard />

      {/* 7. Platform Pillars (ماذا تقدم صفحة الصدقة الجارية؟) */}
      <section className="py-16 bg-midnight-950/40 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold mb-3">
              <Sparkles className="w-4 h-4 text-holo-cyan" />
              <span>وقف رقمي مستدام</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-bold font-amiri text-pearl-100">
              ماذا تحتوي كل صفحة صدقة جارية؟
            </h2>
            <p className="text-xs sm:text-sm text-pearl-200/80 mt-2 font-cairo">
              لوحة روحانية تفاعلية متكاملة تلبي رغبة كل من يزور الصفحة في إهداء الأجر للفقيد
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Pillar 1 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                المصحف الشريف بتلاوة الشيخ محمد الفقيه
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                تلاوة وقراءة السور المباركة مع المشغل الصوتي المعتمد بصوت الشيخ محمد الفقيه وكبار القراء.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300 mb-4">
                <span className="text-2xl">📿</span>
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                المسبحة الإلكترونية الرقمية
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                أذكار التسبيح، التحميد، والتكبير، مع عداد LED رقمي، أصوات نقر واقعية، واهتزاز تفاعلي للهواتف.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan mb-4">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                مواقيت الصلاة وبوصلة القبلة
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                متابعة أوقات الصلوات الخمس اليومية لشتى العواصم الإسلامية مع بوصلة ترشد الزائر مباشرة نحو الكعبة المشرفة.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300 mb-4">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                التعريف بالإسلام حول العالم (114 لغة)
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                بوابة دعوية عالمية مترجمة بشتى لغات العالم لنشر محاسن التوحيد وكسب أجر كل من يهتدي.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan mb-4">
                <Accessibility className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                تعليم الإسلام للصم والبكم
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                مرئيات تعليمية متخصصة بلغة الإشارة المعتمدة لتفسير الفاتحة وتعليم أحكام الصلاة والوضوء.
              </p>
            </div>

            {/* Pillar 6 */}
            <div className="p-6 rounded-3xl holo-card shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-300 mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-amiri text-pearl-100 mb-2">
                مشاركة سهلة عبر واتساب
              </h3>
              <p className="text-xs text-pearl-200/70 leading-relaxed font-cairo">
                رسالة إسلامية منسقة بلمسة زر واحدة لمشاركة الصفحة في مجموعات العائلة والأصدقاء لنشر الخير.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Recent Sadaqat Showcase */}
      <RecentSadaqat />

      {/* 9. Luxury 3D Holographic Orbital Showcase ("الكواكب حول الشمس") */}
      <OrbitalMemorialShowcase />

    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShieldCheck, MessageCircle, Sparkles } from 'lucide-react';
import InstallAppButton from './InstallAppButton';

export default function Footer() {
  return (
    <footer className="relative bg-midnight-950 border-t border-white/10 text-pearl-100 overflow-hidden pt-14 pb-12">
      {/* Background Holographic Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-holo-cyan/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Universal Cross-Platform PWA Banner */}
        <div className="mb-12">
          <InstallAppButton variant="banner" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand & Purpose with Official Logo */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-2xl bg-midnight-900 border border-gold-500/40 p-1 flex items-center justify-center shadow-lg">
                <Image
                  src="/images/official-logo.png"
                  alt="شعار صدقات جارية"
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              </div>
              <span className="text-2xl font-bold font-amiri text-pearl-100">
                صَدَقَاتٌ جَارِيَة
              </span>
            </div>
            
            <p className="text-sm text-pearl-200/80 leading-relaxed max-w-lg font-cairo">
              منصة إسلامية خيرية متكاملة لإنشاء صفحات صدقات جارية رقمية مستدامة على أرواح موتانا وموتى المسلمين، تجمع القرآن الكريم، الأذكار، العلوم الشرعية، ومواقيت الصلاة في واجهة روحانية وقورة بهوية هولوغرامية راقية.
            </p>

            <div className="p-3.5 rounded-2xl bg-midnight-900/60 border border-white/10 text-xs text-gold-300 font-amiri leading-relaxed">
              «إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلاثَةٍ: إِلا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ» — رواه مسلم.
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-gold-300 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-holo-cyan" />
              <span>روابط سريعة</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-pearl-200/80">
              <li>
                <Link href="/" className="hover:text-gold-300 transition-colors">الصفحة الرئيسية</Link>
              </li>
              <li>
                <Link href="/#tasbeeh-section" className="hover:text-holo-cyan transition-colors">📿 المسبحة الإلكترونية الرقمية</Link>
              </li>
              <li>
                <Link href="/#wizard" className="hover:text-gold-300 transition-colors">إنشاء صدقة جارية الآن</Link>
              </li>
              <li>
                <Link href="/#recent" className="hover:text-holo-cyan transition-colors">صفحات الصدقات الأخيرة</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold-300 transition-colors flex items-center gap-1.5 text-gold-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>لوحة تحكم المشرف</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-gold-300 mb-4 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>الدعم والتواصل</span>
            </h4>
            <p className="text-xs text-pearl-200/70 mb-3">
              يسعدنا تلقي استفساراتكم واقتراحاتكم لتطوير المنصة أو ربط النطاقات المخصصة عبر واتساب مباشرة.
            </p>
            <a
              href="https://wa.me/p/6823046971055489/201154558329"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-midnight-900/80 hover:bg-midnight-800 text-gold-300 border border-gold-500/30 text-xs font-semibold transition-all shadow-md"
            >
              <span>محادثة واتساب مباشرة</span>
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pearl-200/60">
          <p suppressHydrationWarning>© {new Date().getFullYear()} منصة صدقات جارية — عمل خالص لوجه الله تعالى نسألكم الدعاء.</p>
          <div className="flex items-center gap-2 text-gold-300/80">
            <span>صُنع بإحسان لخدمة كتاب الله وسنة رسوله ﷺ</span>
            <Heart className="w-3.5 h-3.5 fill-current text-red-400 inline" />
          </div>
        </div>

      </div>
    </footer>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HeartHandshake, ExternalLink, Sparkles, Flame, Clock } from 'lucide-react';
import { SadaqaPageRecord, SAMPLE_MEMORIAL_PAGES } from '@/lib/sample-data';

export default function RecentSadaqat() {
  const [mounted, setMounted] = useState(false);
  const [pages, setPages] = useState<SadaqaPageRecord[]>(SAMPLE_MEMORIAL_PAGES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    async function loadPages() {
      try {
        const res = await fetch('/api/sadaqa', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setPages(data);
          }
        }
      } catch (err) {
        console.warn('Failed to fetch recent sadaqat:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPages();
  }, []);

  return (
    <section id="recent" className="relative py-12 sm:py-16 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-holo-cyan text-xs sm:text-sm font-semibold mb-3">
            <HeartHandshake className="w-4 h-4 text-holo-cyan shrink-0" />
            <span>سجل الوفاء والبر</span>
          </div>

          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold font-amiri text-pearl-100">
            أحدث صفحات الصدقات الجارية
          </h2>
          <p className="text-xs sm:text-sm text-pearl-200/80 mt-1.5 sm:mt-2 font-cairo">
            شارك في الدعاء والتسبيح لراحة أرواح الراحلين.. ولك مثل أجرهم بإذن الله
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {pages.slice(0, 6).map((page) => (
            <div
              key={page.id}
              className="group relative rounded-2xl sm:rounded-3xl holo-card p-4 sm:p-6 shadow-xl flex flex-col justify-between"
            >
              <div>
                
                {/* Top: Avatar & Tasbeeh Pill */}
                <div className="flex items-center justify-between gap-3 sm:gap-4 mb-4">
                  
                  {/* Avatar with Holographic Gold/Cyan Frame */}
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-0.5 bg-gradient-to-tr from-gold-500 via-holo-cyan to-amber-200 shadow-lg shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-midnight-950 relative flex items-center justify-center">
                      <Image
                        src={page.image_url || '/images/memorial-quran-roses.jpg'}
                        alt={page.deceased_name}
                        fill
                        sizes="64px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Tasbeeh Count Badge */}
                  <div className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-midnight-950/80 border border-white/10 text-[11px] sm:text-xs text-gold-300 font-mono">
                    <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span suppressHydrationWarning>
                      {mounted ? (page.tasbeeh_count || 0).toLocaleString('ar-EG') : (page.tasbeeh_count || 0)} تسبيحة
                    </span>
                  </div>

                </div>

                {/* Deceased Name */}
                <h3 className="text-base sm:text-lg font-bold font-amiri text-pearl-100 group-hover:text-gold-300 transition-colors line-clamp-1 mb-1.5 sm:mb-2">
                  {page.deceased_name}
                </h3>

                {/* Dua snippet */}
                <p className="text-[11px] sm:text-xs text-pearl-200/70 line-clamp-2 leading-relaxed mb-4 font-cairo">
                  {page.dua_text || 'اللهم اغفر له وارحمه وعافه واعف عنه وأكرم نزله ووسع مدخله.'}
                </p>

              </div>

              {/* Bottom: Date & CTA Link */}
              <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs gap-2">
                
                <span className="text-holo-cyan/70 flex items-center gap-1 text-[11px] sm:text-xs">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span suppressHydrationWarning>
                    {mounted && page.created_at ? new Date(page.created_at).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' }) : 'مستمرة'}
                  </span>
                </span>

                <Link
                  href={`/sadaqa/${page.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-holo-cyan/10 hover:bg-holo-cyan text-holo-cyan hover:text-midnight-950 font-semibold border border-holo-cyan/30 transition-all text-xs min-h-[36px]"
                >
                  <span>زيارة الصفحة</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

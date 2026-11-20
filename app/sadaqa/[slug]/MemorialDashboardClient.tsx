'use client';

import React, { useState } from 'react';
import type { SadaqaPageRecord } from '@/types/sadaqa';
import MemorialHeader from '@/components/memorial/MemorialHeader';
import DigitalTasbeeh from '@/components/memorial/DigitalTasbeeh';
import EmotionalDuaPlayer from '@/components/EmotionalDuaPlayer';
import NostalgiaGallery from '@/components/memorial/NostalgiaGallery';
import QuranReader from '@/components/memorial/QuranReader';
import HadithEncyclopedia from '@/components/memorial/HadithEncyclopedia';
import PrayerTimesWidget from '@/components/memorial/PrayerTimesWidget';
import IslamGlobalLanguages from '@/components/memorial/IslamGlobalLanguages';
import DeafIslamicEducation from '@/components/memorial/DeafIslamicEducation';
import ActivationNotice from '@/components/memorial/ActivationNotice';
import FloatingHologramIcons from '@/components/FloatingHologramIcons';
import AutoAudioWelcome from '@/components/AutoAudioWelcome';
import { 
  BookOpen, 
  BookCheck, 
  Clock, 
  Globe2, 
  Accessibility, 
  Layers
} from 'lucide-react';

interface Props {
  page: SadaqaPageRecord;
}

type TabType = 'quran' | 'hadith' | 'prayer' | 'languages' | 'deaf';

export default function MemorialDashboardClient({ page }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>('quran');

  const getThemeWrapperClass = () => {
    switch (page.theme) {
      case 'parchment':
        return 'bg-gradient-to-b from-[#16120e] via-[#221c17] to-[#0c0a09] text-amber-100';
      case 'emerald':
        return 'bg-gradient-to-b from-[#06141c] via-[#091b26] to-[#050c12] text-pearl-100';
      case 'midnight':
      default:
        return 'bg-gradient-to-b from-[#050814] via-[#0a1128] to-[#050814] text-pearl-100';
    }
  };

  const tabs = [
    { id: 'quran', name: 'المصحف الشريف (16 قارئاً معتمد)', icon: BookOpen },
    { id: 'hadith', name: 'الموسوعة الحديثية', icon: BookCheck },
    { id: 'prayer', name: 'مواقيت الصلاة والقبلة', icon: Clock },
    { id: 'languages', name: 'الإسلام بـ 114 لغة', icon: Globe2 },
    { id: 'deaf', name: 'تعليم الصم والبكم', icon: Accessibility },
  ];

  return (
    <div className={`min-h-screen py-6 sm:py-8 px-3 sm:px-6 lg:px-8 relative overflow-x-hidden transition-colors duration-500 ${getThemeWrapperClass()}`}>
      
      {/* تشغيل سورة الفاتحة تلقائياً عند الدخول (الشيخ محمد الفقيه) ومتحكم الصوت الموحد */}
      <AutoAudioWelcome />

      {/* Floating Holographic Spiritual Icons in Background */}
      <FloatingHologramIcons />

      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12 relative z-10">
        
        {/* 1. Memorial Header with Hologram Gold/Cyan Ring & WhatsApp Share */}
        <MemorialHeader page={page} />

        {/* 2. Emotional Dua Player Widget Dedicated to the Deceased */}
        <EmotionalDuaPlayer />

        {/* 3. "نوستالجيا | ذكريات لا تُنسى" - ألبوم الصور العطرة مع العارض السينمائي */}
        {page.nostalgiaPhotos && page.nostalgiaPhotos.length > 0 && (
          <NostalgiaGallery
            photos={page.nostalgiaPhotos}
            deceasedName={page.deceased_name}
          />
        )}

        {/* 4. Interactive Digital Tasbeeh dedicated to the Deceased */}
        <div id="tasbeeh">
          <DigitalTasbeeh 
            pageSlug={page.slug}
            initialTotalTasbeeh={page.tasbeeh_count || 0}
            deceasedName={page.deceased_name}
          />
        </div>

        {/* 5. Embedded Islamic Libraries Navigation Tabs */}
        <div className="pt-4 sm:pt-6">
          <div className="text-center mb-5 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-holo-cyan text-xs sm:text-sm font-semibold mb-2">
              <Layers className="w-4 h-4 text-holo-cyan shrink-0" />
              <span>المكتبات الإسلامية الشاملة في نفس الصفحة</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-bold font-amiri text-pearl-100">
              واحة القرآن والعلم النافع
            </h2>
          </div>

          {/* Tab Selector Buttons */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 sm:pb-4 no-scrollbar touch-pan-x px-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all border shrink-0 min-h-[44px] ${
                    isActive
                      ? 'bg-gradient-to-r from-holo-cyan to-blue-500 text-midnight-950 border-holo-cyan shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-105'
                      : 'bg-midnight-950/60 hover:bg-midnight-900 text-pearl-200/80 border-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap">{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Display */}
          <div className="mt-4 transition-all">
            {activeTab === 'quran' && <QuranReader />}
            {activeTab === 'hadith' && <HadithEncyclopedia />}
            {activeTab === 'prayer' && <PrayerTimesWidget />}
            {activeTab === 'languages' && <IslamGlobalLanguages />}
            {activeTab === 'deaf' && <DeafIslamicEducation />}
          </div>
        </div>

        {/* 6. Soft Activation Notice Banner */}
        <div className="pt-8">
          <ActivationNotice 
            pageName={page.deceased_name}
            pageSlug={page.slug}
          />
        </div>

      </div>
    </div>
  );
}

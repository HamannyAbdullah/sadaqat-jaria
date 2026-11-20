'use client';

import React, { useState } from 'react';
import { Compass, Clock, MapPin, ChevronDown, Sun, Sunset, Moon } from 'lucide-react';
import { CITIES_PRAYER_TIMES, CityPrayer } from '@/lib/sample-data';

export default function PrayerTimesWidget() {
  const [selectedCityName, setSelectedCityName] = useState('مكة المكرمة');

  const currentCity: CityPrayer = CITIES_PRAYER_TIMES.find(c => c.city === selectedCityName) || CITIES_PRAYER_TIMES[0];

  const prayers = [
    { name: 'الفجر', time: currentCity.fajr, icon: Moon },
    { name: 'الشروق', time: currentCity.sunrise, icon: Sun },
    { name: 'الظهر', time: currentCity.dhuhr, icon: Sun },
    { name: 'العصر', time: currentCity.asr, icon: Sun },
    { name: 'المغرب', time: currentCity.maghrib, icon: Sunset },
    { name: 'العشاء', time: currentCity.isha, icon: Moon },
  ];

  return (
    <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/30 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-holo-cyan/20 border border-holo-cyan/40 flex items-center justify-center text-holo-cyan shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-amiri text-pearl-100">
              مواقيت الصلاة واتجاه القبلة
            </h3>
            <p className="text-[11px] sm:text-xs text-pearl-200/70 font-cairo">
              مواقيت الصلوات الخمس اليومية وبوصلة القبلة المشرفة
            </p>
          </div>
        </div>

        {/* City Selector Dropdown */}
        <div className="relative w-full sm:w-auto">
          <select
            value={selectedCityName}
            onChange={(e) => setSelectedCityName(e.target.value)}
            className="w-full sm:w-auto appearance-none px-3.5 sm:px-4 py-2 pl-9 rounded-xl bg-midnight-950/80 border border-white/20 text-xs sm:text-sm font-semibold text-holo-cyan focus:outline-none focus:border-holo-cyan cursor-pointer min-h-[40px]"
          >
            {CITIES_PRAYER_TIMES.map((c) => (
              <option key={c.city} value={c.city} className="bg-midnight-950 text-pearl-100">
                {c.city} ({c.country})
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-holo-cyan absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        
        {/* Prayer Times Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {prayers.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.name}
                className="p-4 rounded-2xl bg-midnight-950/70 border border-white/10 text-center hover:border-holo-cyan/40 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-holo-cyan/10 text-holo-cyan flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="block text-xs font-amiri font-bold text-pearl-200/80 mb-1">
                  صلاة {p.name}
                </span>
                <span className="text-lg sm:text-xl font-extrabold font-mono text-gold-300">
                  {p.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* Visual Qibla Compass Indicator */}
        <div className="p-6 rounded-2xl bg-midnight-950/70 border border-white/10 text-center flex flex-col items-center justify-center">
          <div className="flex items-center gap-1.5 text-xs font-bold text-holo-cyan mb-4">
            <Compass className="w-4 h-4 text-holo-cyan" />
            <span>بوصلة القبلة المشرفة</span>
          </div>

          {/* Compass Dial */}
          <div className="relative w-36 h-36 rounded-full border-2 border-holo-cyan/40 p-2 bg-gradient-to-b from-midnight-900 to-black flex items-center justify-center shadow-lg">
            
            {/* Cardinal Markers */}
            <span className="absolute top-1 text-[10px] font-bold text-gold-400">ش</span>
            <span className="absolute bottom-1 text-[10px] font-bold text-pearl-200/60">ج</span>
            <span className="absolute right-2 text-[10px] font-bold text-pearl-200/60">ق</span>
            <span className="absolute left-2 text-[10px] font-bold text-pearl-200/60">غ</span>

            {/* Needle pointing to Qibla Angle */}
            <div 
              className="w-full h-full relative transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${currentCity.qiblaAngle}deg)` }}
            >
              <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[20px] border-b-holo-cyan"></div>
                <span className="text-[9px] font-bold text-pearl-100 bg-midnight-950 px-1 rounded mt-0.5">🕋 الكعبة</span>
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[14px] border-t-amber-600"></div>
            </div>

            {/* Center Pivot */}
            <div className="w-4 h-4 rounded-full bg-holo-cyan border border-midnight-950 shadow z-10"></div>
          </div>

          <div className="mt-3 text-xs text-pearl-200/80 font-mono">
            زاوية القبلة: <strong className="text-holo-cyan">{currentCity.qiblaAngle}°</strong> من الشمال
          </div>
        </div>

      </div>

    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Download, 
  Monitor, 
  Smartphone, 
  Share2, 
  PlusSquare, 
  X, 
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type PlatformType = 'windows' | 'mac-safari' | 'mac-chromium' | 'ios' | 'android' | 'other-desktop' | 'other';

interface InstallAppButtonProps {
  variant?: 'button' | 'banner' | 'pill' | 'hero' | 'floating';
  className?: string;
  showIcon?: boolean;
}

export default function InstallAppButton({
  variant = 'button',
  className = '',
  showIcon = true,
}: InstallAppButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [platform, setPlatform] = useState<PlatformType>('other');
  const [isInstalled, setIsInstalled] = useState(false);
  const [activeModal, setActiveModal] = useState<'ios' | 'mac-safari' | 'generic' | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (typeof window === 'undefined') return;

    // 1. فحص حالة التثبيت السابقة (Already Installed State)
    const checkInstalled = () => {
      const isStandalone = 
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
        document.referrer.includes('android-app://');
      
      if (isStandalone) {
        setIsInstalled(true);
      }
    };
    checkInstalled();

    // الاستماع لتغير وضع العرض
    const matchMediaHandler = (e: MediaQueryListEvent) => {
      if (e.matches) setIsInstalled(true);
    };
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    mediaQuery.addEventListener('change', matchMediaHandler);

    // 2. كشف نظام التشغيل والمتصفح بدقة (Universal Platform Detection)
    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(ua) || 
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroidDevice = /android/.test(ua);
    const isMac = /macintosh|mac os x/.test(ua) && !isIOSDevice;
    const isWindows = /windows|win32|win64/.test(ua);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    const isChromium = /chrome|edg|brave|opera|opr/.test(ua);

    if (isIOSDevice) {
      setPlatform('ios');
    } else if (isAndroidDevice) {
      setPlatform('android');
    } else if (isWindows) {
      setPlatform('windows');
    } else if (isMac && isSafari) {
      setPlatform('mac-safari');
    } else if (isMac && isChromium) {
      setPlatform('mac-chromium');
    } else if (isMac) {
      setPlatform('mac-safari');
    } else {
      setPlatform('other-desktop');
    }

    // 3. التقاط حدث beforeinstallprompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // حدث انتهاء التثبيت بنجاح
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setActiveModal(null);
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener('change', matchMediaHandler);
    };
  }, []);

  // منع أي خطأ Hydration بين السيرفر والعميل: لا يتم العرض حتى اكتمال التثبيت على العميل
  if (!mounted) {
    return null;
  }

  // إخفاء الزر بالكامل عند التصفح من داخل التطبيق المثبت بالفعل
  if (isInstalled) {
    return null;
  }

  // معالجة الضغط على زر التثبيت بحسب المنصة
  const handleInstallClick = async () => {
    // أجهزة iOS: عرض نافذة التعليمات الخاصة بـ Safari
    if (platform === 'ios') {
      setActiveModal('ios');
      return;
    }

    // ماك سفاري: عرض نافذة تعليمات إضافة إلى شريط Dock
    if (platform === 'mac-safari') {
      setActiveModal('mac-safari');
      return;
    }

    // المتصفحات التي تدعم beforeinstallprompt (كروم، إيدج، بريف، أندرويد)
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
      } catch (err) {
        console.warn('Install prompt error:', err);
      }
      return;
    }

    // في حال عدم توفر الحدث المباشر (مثل متصفح المعاينة أو سطح المكتب)
    setActiveModal('generic');
  };

  // أيقونة المنصة
  const getPlatformIcon = () => {
    if (platform === 'windows' || platform === 'mac-chromium' || platform === 'mac-safari' || platform === 'other-desktop') {
      return <Monitor className="w-4 h-4 text-midnight-950 shrink-0" />;
    }
    return <Smartphone className="w-4 h-4 text-midnight-950 shrink-0" />;
  };

  return (
    <>
      {/* 1. نمط الزر الرئيسي العائم المركزي السفلي الدائم (Always-Visible Cyan Floating Pill) */}
      {variant === 'floating' && (
        <aside
          aria-label="تثبيت التطبيق على جهازك"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[999] flex items-center justify-center pointer-events-none select-none max-w-[calc(100vw-120px)] sm:max-w-md"
        >
          <button
            onClick={handleInstallClick}
            aria-label="تثبيت التطبيق"
            className={`group relative pointer-events-auto flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-gradient-to-r from-sky-400 via-holo-cyan to-blue-500 text-midnight-950 font-bold text-xs sm:text-sm border-2 border-white/70 shadow-[0_0_20px_rgba(56,189,248,0.6),0_0_35px_rgba(14,165,233,0.35)] backdrop-blur-xl active:scale-95 hover:scale-105 transition-all duration-300 min-h-[42px] shrink-0 ${className}`}
          >
            {/* هالة النبض الهولوغرامية المتحركة */}
            <span className="absolute -inset-1 rounded-full bg-holo-cyan/50 blur-sm animate-pulse -z-10 pointer-events-none"></span>
            <span className="absolute inset-0 rounded-full bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></span>

            {showIcon && (
              <span className="relative flex items-center justify-center text-midnight-950">
                {getPlatformIcon()}
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
              </span>
            )}

            <span className="whitespace-nowrap font-cairo drop-shadow-sm font-bold text-midnight-950">
              تثبيت التطبيق
            </span>

            <Download className="w-3.5 h-3.5 text-midnight-950 animate-bounce shrink-0" />
          </button>
        </aside>
      )}

      {/* 2. نمط الزر العادي القديم (Button) */}
      {variant === 'button' && (
        <button
          onClick={handleInstallClick}
          aria-label="تثبيت التطبيق"
          className={`group relative inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl bg-midnight-900/90 hover:bg-midnight-800 text-pearl-100 border border-holo-cyan/40 hover:border-holo-cyan hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] active:scale-95 transition-all duration-300 min-h-[40px] select-none ${className}`}
        >
          {showIcon && getPlatformIcon()}
          <span className="whitespace-nowrap">تثبيت التطبيق</span>
          <Download className="w-3.5 h-3.5 text-holo-cyan/80 group-hover:text-white transition-colors shrink-0" />
        </button>
      )}

      {/* 3. نمط الكبسولة المدمجة (Pill) */}
      {variant === 'pill' && (
        <button
          onClick={handleInstallClick}
          aria-label="تثبيت التطبيق"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-midnight-950/80 hover:bg-midnight-900 text-holo-cyan border border-holo-cyan/30 hover:border-holo-cyan text-[11px] font-medium shadow-sm transition-all active:scale-95 min-h-[36px] ${className}`}
        >
          {getPlatformIcon()}
          <span>تثبيت التطبيق</span>
        </button>
      )}

      {/* 4. نمط البانر التفاعلي (Banner) */}
      {variant === 'banner' && (
        <div className={`holo-card rounded-2xl p-4 sm:p-6 border border-holo-cyan/30 shadow-[0_0_35px_rgba(10,17,40,0.6)] ${className}`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-transparent border border-gold-500/40 p-1 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Image
                  src="/images/official-logo.png"
                  alt="شعار تطبيق صدقات جارية"
                  fill
                  sizes="56px"
                  className="object-contain p-1 rounded-full mix-blend-screen"
                />
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-holo-cyan animate-pulse"></div>
              </div>

              <div className="text-right flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm sm:text-base font-bold text-pearl-100 font-amiri">
                    ثبّت تطبيق «صَدَقَاتٌ جَارِيَة» على جهازك
                  </h4>
                  <span className="text-[10px] text-holo-cyan px-2 py-0.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 font-mono">
                    PWA App
                  </span>
                </div>
                <p className="text-xs text-pearl-200/80 mt-1 leading-relaxed">
                  تصفح المصحف، والمسبحة الرقمية، ومواقيت الصلاة مباشرة من شاشتك بلمسة واحدة.
                </p>
              </div>
            </div>

            <button
              onClick={handleInstallClick}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-holo-cyan via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-midnight-950 font-bold text-xs sm:text-sm shadow-[0_0_25px_rgba(56,189,248,0.35)] active:scale-95 transition-all flex items-center justify-center gap-2 whitespace-nowrap min-h-[44px]"
            >
              <span>تثبيت التطبيق</span>
              <Download className="w-4 h-4 text-midnight-950" />
            </button>

          </div>
        </div>
      )}

      {/* 5. نمط الهيرو البارز (Hero) */}
      {variant === 'hero' && (
        <button
          onClick={handleInstallClick}
          className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-midnight-900/90 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/50 hover:border-holo-cyan text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(56,189,248,0.25)] hover:shadow-[0_0_30px_rgba(56,189,248,0.45)] active:scale-95 transition-all min-h-[48px] ${className}`}
        >
          <span>تثبيت التطبيق</span>
          <Download className="w-4 h-4 animate-bounce" />
        </button>
      )}

      {/* ======================================================= */}
      {/* نافذة iOS Safari الإرشادية الهولوغرامية                 */}
      {/* ======================================================= */}
      {activeModal === 'ios' && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-midnight-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md holo-card border-2 border-holo-cyan/50 rounded-3xl p-6 sm:p-7 shadow-2xl text-right">
            
            <button
              onClick={() => setActiveModal(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 p-2 rounded-full text-pearl-300 hover:text-white hover:bg-white/10 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 rounded-full bg-transparent border border-holo-cyan/50 p-2 mx-auto mb-3 shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                <Image
                  src="/images/official-logo.png"
                  alt="شعار صدقات جارية"
                  fill
                  sizes="64px"
                  className="object-contain p-1 rounded-full mix-blend-screen"
                />
              </div>

              <h3 className="text-lg font-bold text-pearl-100 font-amiri">
                تثبيت التطبيق على iPhone / iPad
              </h3>
              <p className="text-xs text-holo-cyan mt-1">
                خطوتان بسيطتان لإضافة أيقونة التطبيق مباشرة إلى شاشتك الرئيسية
              </p>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-pearl-100">
              
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-holo-cyan/20 text-holo-cyan flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  1
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span>اضغط على زر المشاركة <strong>(Share)</strong> أسفل شاشة Safari</span>
                  <Share2 className="w-5 h-5 text-holo-cyan ml-2 shrink-0 animate-pulse" />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  2
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span>مرر القائمة لأسفل ثم اختر <strong>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</strong></span>
                  <PlusSquare className="w-5 h-5 text-gold-400 ml-2 shrink-0" />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  3
                </div>
                <div className="flex-1">
                  <span>اضغط على <strong>«إضافة» (Add)</strong> في الزاوية العلوية ليظهر التطبيق في شاشتك فوراً.</span>
                </div>
              </div>

            </div>

            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-holo-cyan via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-midnight-950 font-bold text-sm transition-all shadow-lg active:scale-95 min-h-[48px]"
            >
              تم، سأقوم بالتثبيت الآن
            </button>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* نافذة macOS Safari الإرشادية (Add to Dock)              */}
      {/* ======================================================= */}
      {activeModal === 'mac-safari' && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-midnight-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md holo-card border-2 border-holo-cyan/50 rounded-3xl p-6 sm:p-7 shadow-2xl text-right">
            
            <button
              onClick={() => setActiveModal(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 p-2 rounded-full text-pearl-300 hover:text-white hover:bg-white/10 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 rounded-full bg-transparent border border-holo-cyan/50 p-2 mx-auto mb-3 shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                <Image
                  src="/images/official-logo.png"
                  alt="شعار صدقات جارية"
                  fill
                  sizes="64px"
                  className="object-contain p-1 rounded-full mix-blend-screen"
                />
              </div>

              <h3 className="text-lg font-bold text-pearl-100 font-amiri">
                تثبيت التطبيق على Mac (متصفح Safari)
              </h3>
              <p className="text-xs text-holo-cyan mt-1">
                تثبيت فوري كتطبيق مستقل في شريط Dock لـ macOS Sonoma والأحدث
              </p>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-pearl-100">
              
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-holo-cyan/20 text-holo-cyan flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  1
                </div>
                <div className="flex-1">
                  <span>من شريط القائمة العلوي في شاشتك، اضغط على <strong>ملف (File)</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  2
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span>اختر <strong>«إضافة إلى شريط Dock» (Add to Dock)</strong></span>
                  <PlusSquare className="w-5 h-5 text-gold-400 ml-2 shrink-0" />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  3
                </div>
                <div className="flex-1">
                  <span>اضغط <strong>«إضافة» (Add)</strong> وسيعمل التطبيق في نافذة مستقلة أنيقة.</span>
                </div>
              </div>

            </div>

            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-holo-cyan via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-midnight-950 font-bold text-sm transition-all shadow-lg active:scale-95 min-h-[48px]"
            >
              حسناً، فهمت ذلك
            </button>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* نافذة متصفحات سطح المكتب العامة (Generic / Chrome / Edge) */}
      {/* ======================================================= */}
      {activeModal === 'generic' && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-midnight-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md holo-card border-2 border-holo-cyan/50 rounded-3xl p-6 sm:p-7 shadow-2xl text-right">
            
            <button
              onClick={() => setActiveModal(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 p-2 rounded-full text-pearl-300 hover:text-white hover:bg-white/10 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="relative w-16 h-16 rounded-full bg-transparent border border-holo-cyan/50 p-2 mx-auto mb-3 shadow-[0_0_25px_rgba(56,189,248,0.4)]">
                <Image
                  src="/images/official-logo.png"
                  alt="شعار صدقات جارية"
                  fill
                  sizes="64px"
                  className="object-contain p-1 rounded-full mix-blend-screen"
                />
              </div>

              <h3 className="text-lg font-bold text-pearl-100 font-amiri">
                تثبيت التطبيق على جهازك
              </h3>
              <p className="text-xs text-holo-cyan mt-1">
                يعمل كتطبيق سطح مكتب سريع على Windows و macOS وأندرويد
              </p>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-pearl-100">
              
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-holo-cyan/20 text-holo-cyan flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  1
                </div>
                <div className="flex-1">
                  <span>انظر إلى شريط العنوان (URL bar) أعلى المتصفح، ستجد أيقونة تثبيت صغيرة <strong>(Install App)</strong> أو شاشة كمبيوتر صغيرة.</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  2
                </div>
                <div className="flex-1">
                  <span>أو اضغط على قائمة المتصفح <strong>(⋮)</strong> ثم اختر <strong>«تثبيت صدقات جارية» (Install Sadaqat Jaria)</strong> أو «حفظ ومشاركة → إنشاء اختصار».</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-midnight-950/70 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  3
                </div>
                <div className="flex-1">
                  <span>سيتم وضع أيقونة البرنامج فوراً على شريط المهام (Taskbar) وسطح المكتب.</span>
                </div>
              </div>

            </div>

            <button
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-holo-cyan via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-midnight-950 font-bold text-sm transition-all shadow-lg active:scale-95 min-h-[48px]"
            >
              حسناً، فهمت ذلك
            </button>
          </div>
        </div>
      )}
    </>
  );
}

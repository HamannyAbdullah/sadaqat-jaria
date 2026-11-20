'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  Sparkles, 
  Upload, 
  User, 
  Heart, 
  Palette, 
  CheckCircle, 
  ArrowLeft, 
  Image as ImageIcon,
  Loader2,
  Images,
  Trash2,
  Plus,
  AlertCircle
} from 'lucide-react';
import { DEFAULT_DUA_PRESETS } from '@/lib/sample-data';
import { uploadMemorialImage, uploadNostalgiaPhotos, createSadaqaPage } from '@/lib/sadaqa-service';
import PhotoZoomPanEditor, { PhotoEditorHandle } from './PhotoZoomPanEditor';

export default function SadaqaBuilderWizard() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nostalgiaInputRef = useRef<HTMLInputElement>(null);
  const photoEditorRef = useRef<PhotoEditorHandle>(null);

  // حالة النموذج
  const [deceasedName, setDeceasedName] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  
  // صور ألبوم النوستالجيا
  const [nostalgiaFiles, setNostalgiaFiles] = useState<File[]>([]);
  const [nostalgiaPreviews, setNostalgiaPreviews] = useState<string[]>([]);

  const [duaText, setDuaText] = useState(DEFAULT_DUA_PRESETS[0]);
  const [selectedTheme, setSelectedTheme] = useState<'emerald' | 'midnight' | 'parchment'>('midnight');
  
  // حالة الإرسال
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // معالجة اختيار الصورة الرئيسية
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedPhoto(file);
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  // معالجة اختيار صور ألبوم النوستالجيا
  const handleNostalgiaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      const newPreviews = newFiles.map(f => URL.createObjectURL(f));
      
      setNostalgiaFiles(prev => [...prev, ...newFiles]);
      setNostalgiaPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeNostalgiaPhoto = (index: number) => {
    setNostalgiaFiles(prev => prev.filter((_, i) => i !== index));
    setNostalgiaPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const fireConfetti = async () => {
    if (typeof window !== 'undefined') {
      try {
        const confettiModule = await import('canvas-confetti');
        const confetti = confettiModule.default || confettiModule;
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#d4af37', '#ffffff', '#c5a059'],
        });
      } catch {
        // Ignore
      }
    }
  };

  // إرسال وإنشاء الصفحة
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deceasedName.trim()) {
      setErrorMsg('يرجى كتابة اسم المتوفى الكريم');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // إعداد الرابط الموحد والفريد للصفحة لربطه بالصور والوسائط
      const cleanBase = deceasedName
        .trim()
        .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .slice(0, 30);
      const timeHash = Date.now().toString(36).slice(-4);
      const randHash = Math.random().toString(36).substring(2, 6);
      const memorialSlug = `${cleanBase || 'sadaqa'}-${timeHash}${randHash}`;

      let finalImageUrl: string | null = null;

      // 1. تصدير ورفع الصورة الرئيسية المقصوصة بدقة عبر Canvas إلى Supabase Storage (sadaqa-media) إن اختار صورة
      if (selectedPhoto && photoEditorRef.current) {
        try {
          const croppedBlob = await photoEditorRef.current.getCroppedBlob();
          if (croppedBlob) {
            finalImageUrl = await uploadMemorialImage(croppedBlob, memorialSlug, `${memorialSlug}-portrait.jpg`);
          } else {
            finalImageUrl = await uploadMemorialImage(selectedPhoto, memorialSlug);
          }
        } catch (cropErr) {
          console.warn('Canvas crop fallback to direct upload:', cropErr);
          finalImageUrl = await uploadMemorialImage(selectedPhoto, memorialSlug);
        }
      } else if (selectedPhoto) {
        finalImageUrl = await uploadMemorialImage(selectedPhoto, memorialSlug);
      } else {
        // لم يتم رفع صورة: يتم ترك photo_url كـ null بشكل صريح ومباشر
        finalImageUrl = null;
      }

      // 2. رفع صور ألبوم النوستالجيا دفعة واحدة إلى Supabase Storage (sadaqa-media) إن وجدت
      let nostalgiaUrls: string[] = [];
      if (nostalgiaFiles.length > 0) {
        nostalgiaUrls = await uploadNostalgiaPhotos(nostalgiaFiles, memorialSlug);
      }

      // 3. إنشاء السجل وحفظه حياً في جدول memorials على Supabase
      const newPage = await createSadaqaPage({
        deceasedName,
        duaText,
        theme: selectedTheme,
        imageUrl: finalImageUrl,
        slug: memorialSlug,
        nostalgiaPhotos: nostalgiaUrls,
      });

      // 4. إطلاق مؤثر الاحتفال المبارك
      fireConfetti();

      // 5. التوجيه الفوري المباشر إلى الصفحة الحية المنشأة
      router.push(`/sadaqa/${newPage.slug || memorialSlug}`);

    } catch (err: unknown) {
      console.error('Failed to create sadaqa page:', err);
      const message = err instanceof Error ? err.message : 'حدث خطأ أثناء إنشاء الصفحة، يرجى المحاولة مرة أخرى';
      setErrorMsg(message);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="wizard" className="relative py-12 sm:py-16 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-4xl mx-auto px-3 sm:px-6">
        
        {/* Hologram Card Container */}
        <div className="relative rounded-2xl sm:rounded-3xl holo-card border-2 border-gold-500/40 p-4 sm:p-6 md:p-10 shadow-[0_0_50px_rgba(10,17,40,0.7)] backdrop-blur-2xl">
          
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-holo-cyan/10 border border-holo-cyan/30 text-holo-cyan text-xs sm:text-sm font-semibold mb-3">
              <Sparkles className="w-4 h-4 text-holo-cyan shrink-0" />
              <span>إنشاء فوري وبسيط بلمسات يسيرة</span>
            </div>
            
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold font-amiri text-pearl-100">
              أنشئ صفحة صدقة جارية لفقيدك الآن
            </h2>
            <p className="text-xs sm:text-sm text-pearl-200/80 mt-1.5 sm:mt-2 font-cairo">
              أدخل بيانات المتوفى ليتم إعداد صفحة إسلامية تفاعلية شاملة تضم المصحف، المسبحة، ومواقيت الصلاة
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 text-sm flex items-start sm:items-center gap-3 shadow-lg">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-right flex-1 leading-relaxed">
                <strong className="block text-red-300 font-bold mb-0.5">تنبيه في إنشاء الصفحة:</strong>
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Input 1: Deceased Full Name */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gold-300 flex items-center gap-2">
                <User className="w-4 h-4 text-holo-cyan" />
                <span>الاسم الكريم للمتوفى</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={deceasedName}
                  onChange={(e) => setDeceasedName(e.target.value)}
                  placeholder="مثال: المغفور له بإذن ربه / الحاج أحمد محمود"
                  className="w-full px-4 py-3.5 rounded-2xl bg-midnight-950/70 border border-white/20 text-pearl-100 placeholder-pearl-200/40 focus:outline-none focus:border-holo-cyan focus:ring-2 focus:ring-holo-cyan/20 text-base font-amiri transition-all"
                />
              </div>
              <p className="text-[11px] text-holo-cyan/70">
                يمكنك كتابة لقب الترحم والاسم الكامل ليظهر في أعلى الصفحة والشهادة التذكارية
              </p>
            </div>

            {/* Input 2: Interactive Main Photo Editor (Zoom & Pan Inside Circular Frame) */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gold-300 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-holo-cyan" />
                <span>صورة الفقيد الرئيسية (محرر التوسيط والتكبير الدائري)</span>
              </label>

              <div className="flex flex-col items-center gap-6 p-5 sm:p-6 rounded-2xl bg-midnight-950/60 border border-white/10">
                
                {photoPreview ? (
                  /* المحرر التفاعلي الدائري للتقريب والتحريك */
                  <div className="w-full flex flex-col items-center">
                    <PhotoZoomPanEditor
                      ref={photoEditorRef}
                      imageSrc={photoPreview}
                    />

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-1.5 rounded-xl bg-midnight-900 border border-holo-cyan/40 text-holo-cyan text-xs hover:bg-midnight-800 transition-colors"
                      >
                        تغيير الصورة
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPhoto(null);
                          setPhotoPreview('');
                        }}
                        className="px-3.5 py-1.5 rounded-xl text-xs text-red-300 hover:bg-red-950/50 transition-colors"
                      >
                        إلغاء الصورة
                      </button>
                    </div>
                  </div>
                ) : (
                  /* حالة عدم اختيار صورة بعد */
                  <div className="w-full flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-gold-500 via-holo-cyan to-amber-200 shadow-xl flex-shrink-0">
                      <div className="w-full h-full rounded-full overflow-hidden bg-midnight-950 relative flex items-center justify-center">
                        <div className="text-center p-2 text-holo-cyan/80">
                          <User className="w-10 h-10 mx-auto opacity-40 mb-1" />
                          <span className="text-[10px] block font-cairo">بدون صورة</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 text-center sm:text-right space-y-3">
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-holo-cyan/20 hover:bg-holo-cyan/30 text-holo-cyan border border-holo-cyan/40 text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
                        >
                          <Upload className="w-4 h-4 text-holo-cyan" />
                          <span>اختر صورة الفقيد لتوسيطها</span>
                        </button>
                      </div>

                      <p className="text-[11px] text-pearl-200/60 leading-normal">
                        إذا لم تكن الصورة متوفرة، سيتم تلقائياً تزيين الصفحة بزخارف إسلامية ذهبية ومصحف شريف وقور.
                      </p>
                    </div>
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handlePhotoChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            </div>

            {/* Input 3: "نوستالجيا | ذكريات لا تُنسى" (Nostalgia Photo Album Upload) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-gold-300 flex items-center gap-2">
                  <Images className="w-4 h-4 text-holo-cyan" />
                  <span>ألبوم النوستالجيا (صور وذكريات الفقيد - اختياري)</span>
                </label>
                <span className="text-[11px] text-holo-cyan/80">
                  {nostalgiaPreviews.length > 0 ? `${nostalgiaPreviews.length} صور مختارة` : 'إضافة عدة صور'}
                </span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-midnight-950/60 border border-white/10 space-y-3">
                <input
                  type="file"
                  ref={nostalgiaInputRef}
                  onChange={handleNostalgiaChange}
                  accept="image/*"
                  multiple
                  className="hidden"
                />

                {nostalgiaPreviews.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 pt-1">
                    {nostalgiaPreviews.map((previewUrl, idx) => (
                      <div
                        key={idx}
                        className="group relative aspect-square rounded-xl overflow-hidden bg-midnight-900 border border-white/10"
                      >
                        <Image
                          src={previewUrl}
                          alt={`ذكرى ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeNostalgiaPhoto(idx)}
                          className="absolute inset-0 bg-red-950/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          title="حذف هذه الصورة"
                        >
                          <Trash2 className="w-4 h-4 text-red-300" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => nostalgiaInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 border border-gold-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>إضافة صور لألبوم الذكريات</span>
                  </button>
                  <span className="text-[11px] text-pearl-200/50">
                    يمكنك اختيار صور تذكارية متعددة ليتم عرضها في معرض سينمائي أنيق داخل صفحة الفقيد
                  </span>
                </div>
              </div>
            </div>

            {/* Input 4: Custom Prayer / Dedication */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gold-300 flex items-center gap-2">
                <Heart className="w-4 h-4 text-holo-cyan" />
                <span>الدعاء المخصص والوقفية</span>
              </label>

              {/* Pre-filled dignified presets chips */}
              <div className="flex flex-wrap gap-2 mb-2">
                {DEFAULT_DUA_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setDuaText(preset)}
                    className={`text-xs px-3 py-1.5 rounded-xl border transition-all text-right ${
                      duaText === preset
                        ? 'bg-holo-cyan/20 border-holo-cyan text-holo-cyan font-semibold'
                        : 'bg-midnight-950/50 border-white/10 text-pearl-200/70 hover:bg-midnight-950/80'
                    }`}
                  >
                    دعاء مأثور #{idx + 1}
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={duaText}
                onChange={(e) => setDuaText(e.target.value)}
                placeholder="اكتب الدعاء المخصص لفقيدك هنا..."
                className="w-full px-4 py-3 rounded-2xl bg-midnight-950/70 border border-white/20 text-pearl-100 placeholder-pearl-200/40 focus:outline-none focus:border-holo-cyan text-sm font-amiri leading-relaxed"
              />
            </div>

            {/* Input 5: Interactive Theme Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gold-300 flex items-center gap-2">
                <Palette className="w-4 h-4 text-holo-cyan" />
                <span>طابع وتصميم الصفحة (السمة الهولوغرامية)</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Theme 1: Midnight Serenity (Default) */}
                <button
                  type="button"
                  onClick={() => setSelectedTheme('midnight')}
                  className={`p-4 rounded-2xl border text-right transition-all relative overflow-hidden ${
                    selectedTheme === 'midnight'
                      ? 'border-holo-cyan bg-midnight-900/90 shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                      : 'border-white/10 bg-midnight-950/50 hover:bg-midnight-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-4 h-4 rounded-full bg-slate-900 border border-holo-cyan"></span>
                    {selectedTheme === 'midnight' && <CheckCircle className="w-4 h-4 text-holo-cyan" />}
                  </div>
                  <h4 className="text-sm font-bold text-pearl-100 font-amiri">سكينة الليل الملكية</h4>
                  <p className="text-[11px] text-holo-cyan/80 mt-1">كحلي عميق بنور هولوغرامي سماوي</p>
                </button>

                {/* Theme 2: Royal Gold & Emerald */}
                <button
                  type="button"
                  onClick={() => setSelectedTheme('emerald')}
                  className={`p-4 rounded-2xl border text-right transition-all relative overflow-hidden ${
                    selectedTheme === 'emerald'
                      ? 'border-gold-400 bg-midnight-900/90 shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                      : 'border-white/10 bg-midnight-950/50 hover:bg-midnight-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-4 h-4 rounded-full bg-[#0a1f18] border border-gold-400"></span>
                    {selectedTheme === 'emerald' && <CheckCircle className="w-4 h-4 text-gold-400" />}
                  </div>
                  <h4 className="text-sm font-bold text-pearl-100 font-amiri">الزمرد والذهب</h4>
                  <p className="text-[11px] text-gold-300 mt-1">لمسات زمردية ملكية مع إطار ذهبي</p>
                </button>

                {/* Theme 3: Warm Parchment */}
                <button
                  type="button"
                  onClick={() => setSelectedTheme('parchment')}
                  className={`p-4 rounded-2xl border text-right transition-all relative overflow-hidden ${
                    selectedTheme === 'parchment'
                      ? 'border-gold-400 bg-[#ede4d3]/20 shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                      : 'border-white/10 bg-black/30 hover:bg-black/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-4 h-4 rounded-full bg-[#f5f0e6] border border-gold-600"></span>
                    {selectedTheme === 'parchment' && <CheckCircle className="w-4 h-4 text-gold-400" />}
                  </div>
                  <h4 className="text-sm font-bold text-pearl-100 font-amiri">الرقوق العتيقة</h4>
                  <p className="text-[11px] text-pearl-200/70 mt-1">طابع المخطوطات والورق الأندلسي الفاخر</p>
                </button>

              </div>
            </div>

            {/* Submit Action Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-gold-500 via-amber-400 to-holo-cyan hover:from-amber-400 hover:to-cyan-400 text-midnight-950 font-bold text-base sm:text-lg shadow-[0_0_30px_rgba(212,175,55,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin text-midnight-950" />
                    <span>جاري إعداد الصفحة وتوسيط الصورة وحفظ الذكريات...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6 text-midnight-950" />
                    <span>إنشاء صفحة الصدقة الجارية والبدء فوراً</span>
                    <ArrowLeft className="w-5 h-5 text-midnight-950 mr-1" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-holo-cyan/70 mt-3 font-cairo">
                بمجرد الضغط سيتم إنشاء الرابط وتفعيله مباشرة لمشاركته مع الأهل والأصدقاء
              </p>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}

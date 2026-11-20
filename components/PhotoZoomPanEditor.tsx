'use client';

import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Move, Sparkles, Check } from 'lucide-react';

export interface PhotoEditorHandle {
  getCroppedBlob: () => Promise<Blob | null>;
}

interface PhotoZoomPanEditorProps {
  imageSrc: string;
  onCroppedChange?: (blob: Blob | null) => void;
  className?: string;
}

const PhotoZoomPanEditor = forwardRef<PhotoEditorHandle, PhotoZoomPanEditorProps>(function PhotoZoomPanEditor(
  { imageSrc, onCroppedChange, className = '' },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(1.2);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ startX: number; startY: number; initialPanX: number; initialPanY: number }>({
    startX: 0,
    startY: 0,
    initialPanX: 0,
    initialPanY: 0,
  });

  const [imgDimensions, setImgDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const imageObjRef = useRef<HTMLImageElement | null>(null);

  // تحميل أبعاد الصورة الأصلية
  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      setImgDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      imageObjRef.current = img;
      // إعادة ضبط التكبير والموضع عند تغيير الصورة
      setZoom(1.15);
      setPan({ x: 0, y: 0 });
    };
  }, [imageSrc]);

  // دالة تصدير الصورة المقصوصة بجودة عالية 512x512 عبر HTML5 Canvas
  const getCroppedBlob = async (): Promise<Blob | null> => {
    const img = imageObjRef.current;
    const container = containerRef.current;
    if (!img || !container) return null;

    const frameSize = container.clientWidth; // e.g. 176px
    const exportSize = 512; // دقة التصدير المثالية لجميع المنصات
    const canvas = document.createElement('canvas');
    canvas.width = exportSize;
    canvas.height = exportSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // تفعيل التنعيم فائق الجودة
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // مسح الخلفية بلون كحلي داكن
    ctx.fillStyle = '#060b17';
    ctx.fillRect(0, 0, exportSize, exportSize);

    // حساب مقياس الرسم من العرض في الإطار إلى الكانفاس المصدر
    const scaleFactor = exportSize / frameSize;

    // حساب مركز الإطار بالنسبة للأصل
    const imgAspect = img.naturalWidth / img.naturalHeight;
    let baseDisplayW = frameSize;
    let baseDisplayH = frameSize;

    if (imgAspect > 1) {
      // صورة عرضية
      baseDisplayH = frameSize;
      baseDisplayW = frameSize * imgAspect;
    } else {
      // صورة طولية
      baseDisplayW = frameSize;
      baseDisplayH = frameSize / imgAspect;
    }

    const currentW = baseDisplayW * zoom;
    const currentH = baseDisplayH * zoom;

    // موضع رسم الصورة داخل الإطار
    const displayX = (frameSize - currentW) / 2 + pan.x;
    const displayY = (frameSize - currentH) / 2 + pan.y;

    // رسم الصورة على الكانفاس المكبر
    ctx.drawImage(
      img,
      displayX * scaleFactor,
      displayY * scaleFactor,
      currentW * scaleFactor,
      currentH * scaleFactor
    );

    return new Promise<Blob | null>((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.92);
    });
  };

  // إتاحة الدالة للأب عبر ref
  useImperativeHandle(ref, () => ({
    getCroppedBlob,
  }));

  // تفاعلات السحب بالفأرة واللمس
  const handlePointerDown = (clientX: number, clientY: number) => {
    setIsDragging(true);
    dragStartRef.current = {
      startX: clientX,
      startY: clientY,
      initialPanX: pan.x,
      initialPanY: pan.y,
    };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    const deltaX = clientX - dragStartRef.current.startX;
    const deltaY = clientY - dragStartRef.current.startY;
    setPan({
      x: dragStartRef.current.initialPanX + deltaX,
      y: dragStartRef.current.initialPanY + deltaY,
    });
  };

  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
      // إشعار فوري للأب إن رغب
      if (onCroppedChange) {
        getCroppedBlob().then((b) => onCroppedChange(b));
      }
    }
  };

  const handleReset = () => {
    setZoom(1.15);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      
      {/* 1. الإطار الدائري التفاعلي للقص مع شبكة الضبط الهولوغرامية */}
      <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-gold-500 via-holo-cyan to-amber-200 shadow-[0_0_35px_rgba(212,175,55,0.4)]">
        
        <div
          ref={containerRef}
          onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
          onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            if (touch) handlePointerDown(touch.clientX, touch.clientY);
          }}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) handlePointerMove(touch.clientX, touch.clientY);
          }}
          onTouchEnd={handlePointerUp}
          className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-midnight-950 cursor-grab active:cursor-grabbing touch-none flex items-center justify-center border-2 border-white/20 shadow-inner group"
          title="اسحب الصورة لتوسيط الوجه داخل الإطار الدائري"
        >
          {/* الصورة المعروضة مع التحويل الهندسي الفوري */}
          {imageSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc}
              alt="معاينة الصورة وتوسيط الوجه"
              draggable={false}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: isDragging ? 'none' : 'transform 0.15s ease-out',
                maxWidth: 'none',
                userSelect: 'none',
              }}
              className="max-h-full max-w-full object-contain pointer-events-none"
            />
          )}

          {/* شبكة توجيه خفية لتوسيط الوجه تظهر أثناء السحب والتكبير */}
          <div
            className={`absolute inset-0 pointer-events-none rounded-full border border-holo-cyan/40 transition-opacity duration-200 ${
              isDragging ? 'opacity-80' : 'opacity-0 group-hover:opacity-40'
            }`}
          >
            {/* خطوط تقاطع هولوغرامية خفيفة */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-holo-cyan/50 -translate-y-1/2"></div>
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-holo-cyan/50 -translate-x-1/2"></div>
            <div className="absolute inset-4 rounded-full border border-dashed border-gold-400/40"></div>
          </div>

          {/* شارة إرشادية عائمة عند التمرير */}
          {!isDragging && (
            <div className="absolute bottom-2 px-2 py-0.5 rounded-full bg-midnight-950/80 backdrop-blur-sm border border-holo-cyan/40 text-[9px] text-holo-cyan opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1 pointer-events-none">
              <Move className="w-2.5 h-2.5" />
              <span>اسحب للتوسيط</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. شريط تحكم التكبير والتصغير وسحب الوجه */}
      <div className="w-full max-w-xs mt-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs text-pearl-200/80">
          <span className="flex items-center gap-1 font-semibold text-gold-300">
            <Sparkles className="w-3.5 h-3.5 text-holo-cyan" />
            <span>تكبير وتوسيط الوجه</span>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 text-[10px] text-pearl-300/70 hover:text-holo-cyan transition-colors"
            title="إعادة ضبط الموضع والتكبير"
          >
            <RotateCcw className="w-3 h-3" />
            <span>إعادة ضبط</span>
          </button>
        </div>

        {/* شريط السلايدر */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1.0, +(z - 0.1).toFixed(2)))}
            className="p-1 rounded-lg bg-midnight-900 border border-white/10 text-pearl-300 hover:text-white hover:border-holo-cyan/40 transition-colors"
            title="تصغير"
            aria-label="تصغير"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <input
            type="range"
            min="1.0"
            max="3.0"
            step="0.05"
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="flex-1 h-1.5 bg-midnight-900 rounded-lg appearance-none cursor-pointer accent-holo-cyan"
            aria-label="مستوى التكبير"
          />

          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3.0, +(z + 0.1).toFixed(2)))}
            className="p-1 rounded-lg bg-midnight-900 border border-white/10 text-pearl-300 hover:text-white hover:border-holo-cyan/40 transition-colors"
            title="تكبير"
            aria-label="تكبير"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-[10px] text-center text-holo-cyan/70 font-cairo">
          اضغط واسحب بإصبعك أو الفأرة لتحديد موضع الوجه في منتصف الإطار الدائري بدقة
        </p>
      </div>

    </div>
  );
});

export default PhotoZoomPanEditor;

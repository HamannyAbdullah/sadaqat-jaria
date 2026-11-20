import { SadaqaPageRecord, SAMPLE_MEMORIAL_PAGES } from './sample-data';

// جلب صفحة بواسطة الرابط
export async function getSadaqaPageBySlug(slug: string): Promise<SadaqaPageRecord | null> {
  const decoded = decodeURIComponent(slug).trim();
  try {
    const res = await fetch(`/api/sadaqa?slug=${encodeURIComponent(decoded)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      if (data && !data.error) return data;
    }
  } catch (err) {
    console.warn('API fetch by slug failed, using fallback:', err);
  }

  // Fallback to sample data
  return SAMPLE_MEMORIAL_PAGES.find(p => p.slug === decoded || p.slug === slug) || null;
}

// جلب أحدث صفحات الصدقات
export async function getRecentSadaqaPages(): Promise<SadaqaPageRecord[]> {
  try {
    const res = await fetch('/api/sadaqa', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) return data;
    }
  } catch (err) {
    console.warn('API getRecent failed, using fallback:', err);
  }
  return SAMPLE_MEMORIAL_PAGES;
}

// رفع صورة المتوفى محلياً (يدعم ملف File أو مقصوص من Canvas كـ Blob)
export async function uploadMemorialImage(file: File | Blob, customName = 'portrait.jpg'): Promise<string> {
  try {
    const formData = new FormData();
    const finalFile = file instanceof File ? file : new File([file], customName, { type: 'image/jpeg' });
    formData.append('file', finalFile);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      if (data.url) return data.url;
    }
  } catch (err) {
    console.warn('Local file upload failed, falling back to base64 DataURL:', err);
  }

  // Fallback: Base64 Data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

// رفع صور ألبوم النوستالجيا دفعة واحدة
export async function uploadNostalgiaPhotos(files: File[], folder = 'nostalgia'): Promise<string[]> {
  if (!files || files.length === 0) return [];

  try {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    formData.append('folder', folder);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.urls) && data.urls.length > 0) {
        return data.urls;
      }
    }
  } catch (err) {
    console.warn('Nostalgia batch upload failed, falling back to sequential DataURLs:', err);
  }

  // Fallback: convert each to DataURL
  const urls: string[] = [];
  for (const f of files) {
    const url = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(f);
    });
    urls.push(url);
  }
  return urls;
}

// إنشاء صفحة جديدة
export async function createSadaqaPage(params: {
  deceasedName: string;
  duaText: string;
  theme: 'emerald' | 'midnight' | 'parchment';
  imageUrl?: string;
  nostalgiaPhotos?: string[];
}): Promise<SadaqaPageRecord> {
  const res = await fetch('/api/sadaqa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      deceased_name: params.deceasedName,
      dua_text: params.duaText,
      theme: params.theme,
      image_url: params.imageUrl,
      nostalgiaPhotos: params.nostalgiaPhotos || [],
    }),
  });

  if (!res.ok) {
    throw new Error('فشل إنشاء صفحة الصدقة الجارية');
  }

  return await res.json();
}

// زيادة عداد التسبيح
export async function incrementTasbeehCount(slug: string, count: number = 1): Promise<number> {
  try {
    const res = await fetch('/api/sadaqa', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'increment',
        slug,
        count,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.tasbeeh_count;
    }
  } catch (err) {
    console.warn('Increment tasbeeh error:', err);
  }
  return 0;
}

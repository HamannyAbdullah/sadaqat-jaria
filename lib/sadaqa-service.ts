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

// جلب أحدث صفحات الصدقات الحية من Supabase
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

// رفع صورة المتوفى الشخصية المقصوصة مباشرة إلى Supabase Storage bucket 'sadaqa-media' تحت portraits/[slug]-[timestamp].jpg
export async function uploadMemorialImage(
  file: File | Blob, 
  slug = 'portrait', 
  customName = 'portrait.jpg'
): Promise<string> {
  try {
    const formData = new FormData();
    const finalFile = file instanceof File ? file : new File([file], customName, { type: 'image/jpeg' });
    formData.append('file', finalFile);
    formData.append('slug', slug);
    formData.append('type', 'portrait');
    formData.append('folder', 'portraits');

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      if (data.url || data.photo_url) return data.url || data.photo_url;
    } else {
      const errData = await res.json().catch(() => null);
      console.warn('Upload API responded with error:', errData);
    }
  } catch (err) {
    console.warn('Supabase image upload failed, falling back to base64 DataURL:', err);
  }

  // Fallback: Base64 Data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

// رفع صور ألبوم النوستالجيا دفعة واحدة إلى Supabase Storage bucket 'sadaqa-media' تحت nostalgia/[slug]/[filename]
export async function uploadNostalgiaPhotos(
  files: File[], 
  slug = 'general', 
  folder = 'nostalgia'
): Promise<string[]> {
  if (!files || files.length === 0) return [];

  try {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    formData.append('slug', slug);
    formData.append('folder', folder);
    formData.append('type', 'nostalgia');

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      const urls = data.urls || data.nostalgia_photos;
      if (Array.isArray(urls) && urls.length > 0) {
        return urls;
      }
    } else {
      const errData = await res.json().catch(() => null);
      console.warn('Nostalgia batch upload API error:', errData);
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

// إنشاء صفحة صدقة جارية جديدة وحفظها في جدول memorials
export async function createSadaqaPage(params: {
  deceasedName: string;
  duaText: string;
  theme: 'emerald' | 'midnight' | 'parchment';
  imageUrl?: string | null;
  slug?: string;
  nostalgiaPhotos?: string[];
}): Promise<SadaqaPageRecord> {
  const photoVal = params.imageUrl && params.imageUrl.trim() ? params.imageUrl.trim() : null;

  const res = await fetch('/api/sadaqa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      deceased_name: params.deceasedName,
      name: params.deceasedName,
      dua_text: params.duaText,
      dua_message: params.duaText,
      theme: params.theme,
      image_url: photoVal,
      photo_url: photoVal,
      slug: params.slug,
      nostalgiaPhotos: params.nostalgiaPhotos || [],
      nostalgia_photos: params.nostalgiaPhotos || [],
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => null);
    const detailedMessage = 
      errData?.error || 
      errData?.message || 
      `فشل إنشاء صفحة الصدقة الجارية (رمز الخطأ: ${res.status})`;
    throw new Error(detailedMessage);
  }

  return await res.json();
}

// مزامنة وزيادة عداد التسبيح
export async function incrementTasbeehCount(slug: string, count: number = 1): Promise<number> {
  try {
    const res = await fetch('/api/sadaqa', {
      method: 'PATCH',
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

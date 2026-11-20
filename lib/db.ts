import type { SadaqaPageRecord } from '@/types/sadaqa';
import { SAMPLE_MEMORIAL_PAGES } from './sample-data';
import { getSupabase, isSupabaseConfigured } from './supabase';

export type { SadaqaPageRecord };

export interface MemorialRecord extends SadaqaPageRecord {
  name: string;
  dua_message: string;
  photo_url: string | null;
  is_active: boolean;
  nostalgia_photos: string[];
}

// تحويل سجل Supabase إلى واجهة SadaqaPageRecord المتوافقة مع جميع مكونات الواجهة
export function mapSupabaseToRecord(item: any): MemorialRecord {
  const is_active = item.is_active !== false;
  const nostalgiaList = Array.isArray(item.nostalgia_photos)
    ? item.nostalgia_photos
    : Array.isArray(item.nostalgiaPhotos)
    ? item.nostalgiaPhotos
    : [];

  const deceasedName = item.name || item.deceased_name || '';
  const duaText = item.dua_message || item.dua_text || '';
  const rawPhoto = item.photo_url || item.image_url || null;
  const displayPhoto = rawPhoto || '/images/memorial-quran-roses.jpg';

  return {
    id: String(item.id || `sadaqa-${Date.now()}`),
    slug: String(item.slug || 'sadaqa'),
    deceased_name: deceasedName,
    name: deceasedName,
    dua_text: duaText,
    dua_message: duaText,
    image_url: displayPhoto,
    photo_url: rawPhoto,
    theme: item.theme || 'midnight',
    tasbeeh_count: Number(item.tasbeeh_count) || 0,
    status: is_active ? 'active' : 'pending',
    is_active,
    created_at: item.created_at || new Date().toISOString(),
    nostalgiaPhotos: nostalgiaList,
    nostalgia_photos: nostalgiaList,
  };
}

// قراءة كل السجلات الحية من جدول memorials مرتبة من الأحدث إلى الأقدم
export async function getAllPages(): Promise<MemorialRecord[]> {
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    return SAMPLE_MEMORIAL_PAGES.map(mapSupabaseToRecord);
  }

  try {
    const { data, error } = await supabase
      .from('memorials')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      return data.map(mapSupabaseToRecord);
    }

    if (error) {
      console.warn('Supabase getAllPages error, falling back to sample data:', error.message);
    }
  } catch (err) {
    console.warn('Supabase getAllPages exception:', err);
  }

  return SAMPLE_MEMORIAL_PAGES.map(mapSupabaseToRecord);
}

// جلب صفحة بواسطة الرابط (slug)
export async function getPageBySlug(slug: string): Promise<MemorialRecord | null> {
  const decodedSlug = decodeURIComponent(slug).trim();
  const supabase = getSupabase();

  if (supabase && isSupabaseConfigured()) {
    try {
      let record = null;

      const { data: d1 } = await supabase
        .from('memorials')
        .select('*')
        .eq('slug', decodedSlug)
        .maybeSingle();

      if (d1) {
        record = d1;
      } else if (slug !== decodedSlug) {
        const { data: d2 } = await supabase
          .from('memorials')
          .select('*')
          .eq('slug', slug)
          .maybeSingle();
        if (d2) record = d2;
      }

      if (record) {
        return mapSupabaseToRecord(record);
      }
    } catch (err) {
      console.warn('Supabase getPageBySlug query failed:', err);
    }
  }

  // Fallback to sample data
  const sample = SAMPLE_MEMORIAL_PAGES.find(
    p =>
      p.slug.toLowerCase() === decodedSlug.toLowerCase() ||
      p.slug === slug ||
      p.slug === decodedSlug
  );
  return sample ? mapSupabaseToRecord(sample) : null;
}

// جلب صفحة بواسطة الـ ID
export async function getPageById(id: string): Promise<MemorialRecord | null> {
  const supabase = getSupabase();

  if (supabase && isSupabaseConfigured()) {
    try {
      const { data } = await supabase
        .from('memorials')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (data) {
        return mapSupabaseToRecord(data);
      }
    } catch (err) {
      console.warn('Supabase getPageById error:', err);
    }
  }

  const sample = SAMPLE_MEMORIAL_PAGES.find(p => p.id === id);
  return sample ? mapSupabaseToRecord(sample) : null;
}

// إنشاء صفحة جديدة داخل جدول memorials
export async function createPage(pageData: {
  deceased_name: string;
  dua_text?: string;
  image_url?: string | null;
  slug?: string;
  theme?: 'emerald' | 'midnight' | 'parchment';
  nostalgiaPhotos?: string[];
}): Promise<MemorialRecord> {
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    throw new Error('قاعدة بيانات Supabase غير مهيأة. يرجى التأكد من تعيين المفاتيح NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY في بيئة التشغيل.');
  }

  const cleanBase = (pageData.deceased_name || '')
    .trim()
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 30);
  const timeHash = Date.now().toString(36).slice(-4);
  const randHash = Math.random().toString(36).substring(2, 6);
  let slug = pageData.slug || `${cleanBase || 'sadaqa'}-${timeHash}${randHash}`;

  const nostalgiaList = Array.isArray(pageData.nostalgiaPhotos)
    ? pageData.nostalgiaPhotos.filter(Boolean)
    : [];

  const rawPhoto = pageData.image_url && pageData.image_url.trim() ? pageData.image_url.trim() : null;

  const payload = {
    slug,
    name: pageData.deceased_name.trim(),
    dua_message: (pageData.dua_text || '').trim(),
    photo_url: rawPhoto,
    nostalgia_photos: nostalgiaList,
    tasbeeh_count: 0,
    is_active: true,
  };

  const { data, error } = await supabase
    .from('memorials')
    .insert([payload])
    .select()
    .single();

  if (!error && data) {
    return mapSupabaseToRecord(data);
  }

  // في حال تعارض الـ slug (duplicate key 23505)، إعادة المحاولة برمز فريد تماماً
  if (error && error.code === '23505') {
    payload.slug = `${cleanBase || 'sadaqa'}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const retry = await supabase.from('memorials').insert([payload]).select().single();
    if (!retry.error && retry.data) {
      return mapSupabaseToRecord(retry.data);
    }
    throw new Error(retry.error?.message || 'تعارض في رابط الصفحة (Slug duplicate)');
  }

  if (error) {
    console.error('Supabase createPage insert error:', error);
    throw new Error(`خطأ Supabase (${error.code || 'DB_ERROR'}): ${error.message || error.details || 'فشل إدراج السجل'}`);
  }

  return mapSupabaseToRecord({
    id: `local-${Date.now()}`,
    slug: payload.slug,
    name: payload.name,
    dua_message: payload.dua_message,
    photo_url: payload.photo_url,
    theme: pageData.theme || 'midnight',
    tasbeeh_count: 0,
    is_active: true,
    created_at: new Date().toISOString(),
    nostalgia_photos: nostalgiaList,
  });
}

// تحديث صفحة
export async function updatePage(
  id: string,
  updates: Partial<SadaqaPageRecord & { name?: string; dua_message?: string; photo_url?: string | null; is_active?: boolean; nostalgia_photos?: string[] }>
): Promise<MemorialRecord | null> {
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) return null;

  try {
    const dbUpdates: any = {};
    if (updates.deceased_name !== undefined || updates.name !== undefined) {
      dbUpdates.name = updates.deceased_name || updates.name;
    }
    if (updates.dua_text !== undefined || updates.dua_message !== undefined) {
      dbUpdates.dua_message = updates.dua_text || updates.dua_message;
    }
    if (updates.image_url !== undefined || updates.photo_url !== undefined) {
      dbUpdates.photo_url = updates.photo_url !== undefined ? updates.photo_url : updates.image_url;
    }
    if (updates.nostalgiaPhotos !== undefined || updates.nostalgia_photos !== undefined) {
      dbUpdates.nostalgia_photos = updates.nostalgiaPhotos || updates.nostalgia_photos;
    }
    if (updates.tasbeeh_count !== undefined) {
      dbUpdates.tasbeeh_count = updates.tasbeeh_count;
    }
    if (updates.is_active !== undefined) {
      dbUpdates.is_active = updates.is_active;
    } else if (updates.status !== undefined) {
      dbUpdates.is_active = updates.status === 'active';
    }

    const { data, error } = await supabase
      .from('memorials')
      .update(dbUpdates)
      .eq('id', id)
      .select()
      .single();

    if (!error && data) {
      return mapSupabaseToRecord(data);
    }
  } catch (err) {
    console.warn('Supabase updatePage error:', err);
  }
  return null;
}

// مزامنة وزيادة عداد التسبيح
export async function incrementTasbeeh(slug: string, count: number = 1): Promise<number> {
  const decodedSlug = decodeURIComponent(slug).trim();
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) return count;

  try {
    let pageData: any = null;

    const { data: d1 } = await supabase
      .from('memorials')
      .select('id, tasbeeh_count')
      .eq('slug', decodedSlug)
      .maybeSingle();

    if (d1) {
      pageData = d1;
    } else if (slug !== decodedSlug) {
      const { data: d2 } = await supabase
        .from('memorials')
        .select('id, tasbeeh_count')
        .eq('slug', slug)
        .maybeSingle();
      if (d2) pageData = d2;
    }

    if (pageData) {
      const nextCount = (Number(pageData.tasbeeh_count) || 0) + count;
      const { data: updated } = await supabase
        .from('memorials')
        .update({ tasbeeh_count: nextCount })
        .eq('id', pageData.id)
        .select('tasbeeh_count')
        .single();

      if (updated) {
        return Number(updated.tasbeeh_count);
      }
    }
  } catch (err) {
    console.warn('Supabase incrementTasbeeh error:', err);
  }

  return count;
}

// تبديل حالة التفعيل (active / is_active)
export async function togglePageStatus(id: string): Promise<MemorialRecord | null> {
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) return null;

  try {
    const { data: existing } = await supabase
      .from('memorials')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (existing) {
      const newActive = !existing.is_active;
      const { data: updated, error } = await supabase
        .from('memorials')
        .update({ is_active: newActive })
        .eq('id', id)
        .select()
        .single();

      if (!error && updated) {
        return mapSupabaseToRecord(updated);
      }
    }
  } catch (err) {
    console.warn('Supabase togglePageStatus error:', err);
  }

  return null;
}

// حذف صفحة
export async function deletePage(id: string): Promise<boolean> {
  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) return false;

  try {
    const { error } = await supabase
      .from('memorials')
      .delete()
      .eq('id', id);

    if (!error) return true;
    console.error('Supabase deletePage error:', error);
  } catch (err) {
    console.error('Supabase deletePage error:', err);
  }
  return false;
}

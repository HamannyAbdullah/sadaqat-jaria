import fs from 'fs/promises';
import path from 'path';
import type { SadaqaPageRecord } from '@/types/sadaqa';
import { SAMPLE_MEMORIAL_PAGES } from './sample-data';

export type { SadaqaPageRecord };

const DB_FILE_PATH = path.join(process.cwd(), 'data', 'sadaqa.json');

// قراءة كل السجلات مع fallback آمن لبيئة السيرفر في Vercel
export async function getAllPages(): Promise<SadaqaPageRecord[]> {
  try {
    const data = await fs.readFile(DB_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SAMPLE_MEMORIAL_PAGES;
  } catch (error) {
    console.warn('Reading sadaqa.json failed or file missing in serverless, using fallback:', error);
    return SAMPLE_MEMORIAL_PAGES;
  }
}

// حفظ كل السجلات مع معالجة آمنة لأنظمة الملفات للقراءة فقط
async function saveAllPages(pages: SadaqaPageRecord[]): Promise<void> {
  try {
    await fs.writeFile(DB_FILE_PATH, JSON.stringify(pages, null, 2), 'utf-8');
  } catch (error) {
    console.warn('Filesystem write failed (read-only serverless environment):', error);
  }
}

// جلب صفحة بواسطة الـ slug
export async function getPageBySlug(slug: string): Promise<SadaqaPageRecord | null> {
  const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();
  const pages = await getAllPages();
  return pages.find(p => p.slug.toLowerCase() === decodedSlug || p.slug === slug) || null;
}

// جلب صفحة بواسطة الـ ID
export async function getPageById(id: string): Promise<SadaqaPageRecord | null> {
  const pages = await getAllPages();
  return pages.find(p => p.id === id) || null;
}

// إنشاء صفحة جديدة
export async function createPage(pageData: {
  deceased_name: string;
  dua_text: string;
  image_url: string;
  theme?: 'emerald' | 'midnight' | 'parchment';
  nostalgiaPhotos?: string[];
}): Promise<SadaqaPageRecord> {
  const pages = await getAllPages();

  const cleanBase = pageData.deceased_name
    .trim()
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 35);
  const randomSuffix = Math.random().toString(36).substring(2, 6);
  const slug = `${cleanBase || 'sadaqa'}-${randomSuffix}`;

  const newRecord: SadaqaPageRecord = {
    id: `sadaqa-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    slug,
    deceased_name: pageData.deceased_name.trim(),
    dua_text: pageData.dua_text.trim(),
    image_url: pageData.image_url || '/images/memorial-quran-roses.jpg',
    theme: pageData.theme || 'midnight',
    tasbeeh_count: 0,
    status: 'active',
    created_at: new Date().toISOString(),
    nostalgiaPhotos: Array.isArray(pageData.nostalgiaPhotos) ? pageData.nostalgiaPhotos : [],
  };

  pages.unshift(newRecord);
  await saveAllPages(pages);
  return newRecord;
}

// تحديث صفحة
export async function updatePage(id: string, updates: Partial<SadaqaPageRecord>): Promise<SadaqaPageRecord | null> {
  const pages = await getAllPages();
  const index = pages.findIndex(p => p.id === id);
  if (index === -1) return null;

  pages[index] = { ...pages[index], ...updates };
  await saveAllPages(pages);
  return pages[index];
}

// زيادة عداد التسبيح
export async function incrementTasbeeh(slug: string, count: number = 1): Promise<number> {
  const decodedSlug = decodeURIComponent(slug).trim().toLowerCase();
  const pages = await getAllPages();
  const index = pages.findIndex(p => p.slug.toLowerCase() === decodedSlug || p.slug === slug);
  if (index === -1) return 0;

  pages[index].tasbeeh_count = (pages[index].tasbeeh_count || 0) + count;
  await saveAllPages(pages);
  return pages[index].tasbeeh_count;
}

// تبديل حالة التفعيل (active <-> pending)
export async function togglePageStatus(id: string): Promise<SadaqaPageRecord | null> {
  const pages = await getAllPages();
  const index = pages.findIndex(p => p.id === id);
  if (index === -1) return null;

  pages[index].status = pages[index].status === 'active' ? 'pending' : 'active';
  await saveAllPages(pages);
  return pages[index];
}

// حذف صفحة
export async function deletePage(id: string): Promise<boolean> {
  const pages = await getAllPages();
  const filtered = pages.filter(p => p.id !== id);
  if (filtered.length === pages.length) return false;

  await saveAllPages(filtered);
  return true;
}

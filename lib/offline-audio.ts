// ========================================================
// صدقات جارية - إدارة التخزين المؤقت الصوتي للأجهزة (Offline Audio Cache)
// يعتمد على Cache API المدمج في المتصفح لتشغيل التلاوات أوفلاين 100%
// ========================================================

export const CACHE_NAME = 'sadaqa-reciters-offline-v1';

// فحص ما إذا كان الملف الصوتي مخزناً بالفعل على جهاز المستخدم
export async function isAudioCached(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    const match = await cache.match(url);
    return !!match;
  } catch (err) {
    console.warn('Error checking cache for audio:', err);
    return false;
  }
}

// حفظ التلاوة الصوتية على جهاز المستخدم للاستماع أوفلاين
export async function cacheAudio(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    
    // جلب الملف الصوتي
    const response = await fetch(url, { mode: 'cors' });
    if (!response.ok && response.type !== 'opaque') {
      throw new Error(`Failed to fetch audio: ${response.status}`);
    }

    // حفظه في الكاش
    await cache.put(url, response);
    return true;
  } catch (err) {
    console.warn('Failed to cache audio for offline:', err);
    return false;
  }
}

// إزالة الملف الصوتي من الكاش
export async function removeCachedAudio(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return false;
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    return await cache.delete(url);
  } catch (err) {
    console.warn('Failed to delete cached audio:', err);
    return false;
  }
}

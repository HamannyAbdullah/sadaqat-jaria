import { NextRequest, NextResponse } from 'next/server';
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // استخراج الملفات
    const files: File[] = [];
    const allFiles = formData.getAll('files');
    const singleFiles = formData.getAll('file');
    
    for (const item of [...allFiles, ...singleFiles]) {
      if (item instanceof File && item.size > 0) {
        files.push(item);
      }
    }

    if (files.length === 0) {
      return NextResponse.json({ error: 'لم يتم إرسال أي ملف صالح' }, { status: 400 });
    }

    // المعرف أو الرابط (slug) والمجلد المستهدف
    const rawSlug = (formData.get('slug') as string) || '';
    const cleanSlug = rawSlug
      .trim()
      .replace(/[^\u0600-\u06FFa-zA-Z0-9\-_]/g, '')
      .slice(0, 40) || `sadaqa-${Date.now()}`;

    const folderParam = (formData.get('folder') as string) || '';
    const typeParam = (formData.get('type') as string) || '';
    const isNostalgia = folderParam === 'nostalgia' || typeParam === 'nostalgia';

    const uploadedUrls: string[] = [];

    // استدعاء عميل Supabase كسولاً داخل دالة الطلب فقط
    const supabase = getSupabase();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const ext = (file.name && file.name.includes('.')) 
        ? file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'jpg'
        : 'jpg';

      let storagePath = '';
      if (isNostalgia) {
        // صور ألبوم النوستالجيا: nostalgia/[slug]/[filename]
        const rawFileName = file.name 
          ? file.name.replace(/[^\u0600-\u06FFa-zA-Z0-9.-]/g, '_')
          : `photo_${i + 1}.${ext}`;
        storagePath = `nostalgia/${cleanSlug}/${Date.now()}_${rawFileName}`;
      } else {
        // صورة المتوفى الشخصية: portraits/[slug]-[timestamp].jpg
        storagePath = `portraits/${cleanSlug}-${Date.now()}.${ext}`;
      }

      if (supabase && isSupabaseConfigured()) {
        const { error: uploadError } = await supabase.storage
          .from('sadaqa-media')
          .upload(storagePath, buffer, {
            contentType: file.type || 'image/jpeg',
            upsert: true,
          });

        if (uploadError) {
          console.error('Supabase storage upload error:', uploadError);
          // في حال حدوث خطأ بالسيرفر، تحويل إلى Data URL كإجراء احترازي
          const base64 = buffer.toString('base64');
          uploadedUrls.push(`data:${file.type || 'image/jpeg'};base64,${base64}`);
        } else {
          const { data: urlData } = supabase.storage
            .from('sadaqa-media')
            .getPublicUrl(storagePath);

          if (urlData?.publicUrl) {
            uploadedUrls.push(urlData.publicUrl);
          } else {
            const base64 = buffer.toString('base64');
            uploadedUrls.push(`data:${file.type || 'image/jpeg'};base64,${base64}`);
          }
        }
      } else {
        // Fallback: Data URL إذا لم يكن عميل Supabase متوفراً
        const base64 = buffer.toString('base64');
        uploadedUrls.push(`data:${file.type || 'image/jpeg'};base64,${base64}`);
      }
    }

    return NextResponse.json({
      success: true,
      url: uploadedUrls[0],
      photo_url: uploadedUrls[0],
      urls: uploadedUrls,
      nostalgia_photos: uploadedUrls,
      count: uploadedUrls.length,
    });
  } catch (error) {
    console.error('Upload API error:', error);
    return NextResponse.json({ error: 'فشل رفع الملفات إلى Supabase Storage' }, { status: 500 });
  }
}

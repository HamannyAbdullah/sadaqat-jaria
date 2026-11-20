import { NextRequest, NextResponse } from 'next/server';
import { 
  getAllPages, 
  getPageBySlug, 
  createPage, 
  incrementTasbeeh, 
  togglePageStatus, 
  deletePage, 
  updatePage 
} from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// GET: جلب صفحة بواسطة slug أو جلب جميع الصفحات الحية من Supabase
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (slug) {
      const page = await getPageBySlug(slug);
      if (!page) {
        return NextResponse.json({ error: 'الصفحة غير موجودة' }, { status: 404 });
      }
      return NextResponse.json(page);
    }

    const pages = await getAllPages();
    return NextResponse.json(pages);
  } catch (error: any) {
    const message = error?.message || 'فشل جلب البيانات';
    console.error('Sadaqa API GET error:', error);
    return NextResponse.json({ error: `فشل جلب البيانات: ${message}`, message }, { status: 500 });
  }
}

// POST: إنشاء صفحة صدقة جارية جديدة في جدول memorials
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { 
      deceased_name, 
      name, 
      dua_text, 
      dua_message, 
      custom_dua, 
      image_url, 
      imageUrl, 
      photo_url, 
      slug, 
      theme, 
      nostalgiaPhotos, 
      nostalgia_photos 
    } = body;

    const finalName = (deceased_name || name || '').trim();
    if (!finalName) {
      return NextResponse.json({ error: 'يرجى كتابة اسم المتوفى الكريم' }, { status: 400 });
    }

    const finalDua = (dua_text || dua_message || custom_dua || '').trim();

    // التعامل الآمن مع حالة عدم إرفاق صورة: تعيين photo_url كـ null بشكل صريح
    const rawPhoto = image_url || imageUrl || photo_url;
    const finalPhoto = rawPhoto && typeof rawPhoto === 'string' && rawPhoto.trim() !== '' 
      ? rawPhoto.trim() 
      : null;

    const finalNostalgia = Array.isArray(nostalgia_photos)
      ? nostalgia_photos.filter(Boolean)
      : Array.isArray(nostalgiaPhotos)
      ? nostalgiaPhotos.filter(Boolean)
      : [];

    const newPage = await createPage({
      deceased_name: finalName,
      dua_text: finalDua,
      image_url: finalPhoto,
      slug: slug ? String(slug).trim() : undefined,
      theme: theme || 'midnight',
      nostalgiaPhotos: finalNostalgia,
    });

    return NextResponse.json(newPage, { status: 201 });
  } catch (error: any) {
    const message = error?.message || String(error);
    console.error('Sadaqa API POST error:', error);
    return NextResponse.json({ 
      error: `فشل إنشاء صفحة الصدقة الجارية: ${message}`, 
      message,
      details: error?.details || null,
      code: error?.code || null
    }, { status: 500 });
  }
}

// PATCH: مزامنة عداد التسبيح وتحديث الحالة أو البيانات
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { action, slug, count, id, updates } = body;

    // زيادة عداد التسبيح
    if ((action === 'increment' || typeof count === 'number') && slug) {
      const newCount = await incrementTasbeeh(slug, count || 1);
      return NextResponse.json({ success: true, tasbeeh_count: newCount });
    }

    // تبديل حالة التفعيل
    if (action === 'toggle_status' && id) {
      const updated = await togglePageStatus(id);
      return NextResponse.json({ success: true, page: updated });
    }

    // تحديث بيانات
    if (action === 'update' && id && updates) {
      const updated = await updatePage(id, updates);
      return NextResponse.json({ success: true, page: updated });
    }

    return NextResponse.json({ error: 'طلب غير صالح' }, { status: 400 });
  } catch (error: any) {
    const message = error?.message || 'فشل تحديث البيانات';
    console.error('Sadaqa API PATCH error:', error);
    return NextResponse.json({ error: `فشل تحديث البيانات: ${message}`, message }, { status: 500 });
  }
}

// PUT: الحفاظ على التوافق مع الاستدعاءات الحالية
export async function PUT(request: NextRequest) {
  return PATCH(request);
}

// DELETE: حذف صفحة من Supabase
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'المعرف ID مطلوب' }, { status: 400 });
    }

    const success = await deletePage(id);
    if (!success) {
      return NextResponse.json({ error: 'لم يتم العثور على الصفحة أو تعذر حذفها' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'تم حذف الصفحة بنجاح من قاعدة البيانات' });
  } catch (error: any) {
    const message = error?.message || 'فشل حذف الصفحة';
    console.error('Sadaqa API DELETE error:', error);
    return NextResponse.json({ error: `فشل حذف الصفحة: ${message}`, message }, { status: 500 });
  }
}

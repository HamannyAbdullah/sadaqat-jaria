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
  } catch (error) {
    console.error('Sadaqa API GET error:', error);
    return NextResponse.json({ error: 'فشل جلب البيانات' }, { status: 500 });
  }
}

// POST: إنشاء صفحة صدقة جارية جديدة في جدول memorials
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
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
      return NextResponse.json({ error: 'اسم المتوفى مطلوب' }, { status: 400 });
    }

    const finalDua = (dua_text || dua_message || custom_dua || '').trim();
    const finalPhoto = image_url || imageUrl || photo_url || '';
    const finalNostalgia = Array.isArray(nostalgia_photos)
      ? nostalgia_photos
      : Array.isArray(nostalgiaPhotos)
      ? nostalgiaPhotos
      : [];

    const newPage = await createPage({
      deceased_name: finalName,
      dua_text: finalDua,
      image_url: finalPhoto,
      slug: slug || undefined,
      theme: theme || 'midnight',
      nostalgiaPhotos: finalNostalgia,
    });

    return NextResponse.json(newPage, { status: 201 });
  } catch (error) {
    console.error('Sadaqa API POST error:', error);
    return NextResponse.json({ error: 'فشل إنشاء صفحة الصدقة الجارية' }, { status: 500 });
  }
}

// PATCH: مزامنة عداد التسبيح وتحديث الحالة أو البيانات
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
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
  } catch (error) {
    console.error('Sadaqa API PATCH error:', error);
    return NextResponse.json({ error: 'فشل تحديث البيانات' }, { status: 500 });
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
      return NextResponse.json({ error: 'لم يتم العثور على الصفحة' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'تم حذف الصفحة بنجاح من قاعدة البيانات' });
  } catch (error) {
    console.error('Sadaqa API DELETE error:', error);
    return NextResponse.json({ error: 'فشل حذف الصفحة' }, { status: 500 });
  }
}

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { deceased_name, dua_text, custom_dua, image_url, imageUrl, theme, nostalgiaPhotos, nostalgia_photos } = body;

    if (!deceased_name || !deceased_name.trim()) {
      return NextResponse.json({ error: 'اسم المتوفى مطلوب' }, { status: 400 });
    }

    const newPage = await createPage({
      deceased_name: deceased_name.trim(),
      dua_text: (dua_text || custom_dua || '').trim(),
      image_url: image_url || imageUrl || '',
      theme: theme || 'emerald',
      nostalgiaPhotos: Array.isArray(nostalgiaPhotos) ? nostalgiaPhotos : (Array.isArray(nostalgia_photos) ? nostalgia_photos : []),
    });

    return NextResponse.json(newPage, { status: 201 });
  } catch (error) {
    console.error('Sadaqa API POST error:', error);
    return NextResponse.json({ error: 'فشل إنشاء صفحة الصدقة الجارية' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, slug, count, id, updates } = body;

    if (action === 'increment' && slug) {
      const newCount = await incrementTasbeeh(slug, count || 1);
      return NextResponse.json({ success: true, tasbeeh_count: newCount });
    }

    if (action === 'toggle_status' && id) {
      const updated = await togglePageStatus(id);
      return NextResponse.json({ success: true, page: updated });
    }

    if (action === 'update' && id && updates) {
      const updated = await updatePage(id, updates);
      return NextResponse.json({ success: true, page: updated });
    }

    return NextResponse.json({ error: 'طلب غير صالح' }, { status: 400 });
  } catch (error) {
    console.error('Sadaqa API PUT error:', error);
    return NextResponse.json({ error: 'فشل تحديث البيانات' }, { status: 500 });
  }
}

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

    return NextResponse.json({ success: true, message: 'تم حذف الصفحة بنجاح' });
  } catch (error) {
    console.error('Sadaqa API DELETE error:', error);
    return NextResponse.json({ error: 'فشل حذف الصفحة' }, { status: 500 });
  }
}

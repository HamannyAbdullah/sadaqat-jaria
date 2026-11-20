import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // دعم استقبال ملف واحد أو مصفوفة ملفات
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

    // تحديد المجلد الفرعي (مثل nostalgia أو uploads العام)
    const folderParam = (formData.get('folder') as string) || '';
    const safeSubfolder = folderParam
      .replace(/[^a-zA-Z0-9_\-\/]/g, '')
      .replace(/\.\./g, '')
      .replace(/^\/+/, '');

    const targetDir = path.join(process.cwd(), 'public', 'uploads', safeSubfolder);
    try {
      await fs.access(targetDir);
    } catch {
      await fs.mkdir(targetDir, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const ext = path.extname(originalName) || '.jpg';
      const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}${ext}`;
      const filePath = path.join(targetDir, uniqueFileName);

      await fs.writeFile(filePath, buffer);

      const subPath = safeSubfolder ? `${safeSubfolder}/${uniqueFileName}` : uniqueFileName;
      uploadedUrls.push(`/uploads/${subPath}`);
    }

    return NextResponse.json({
      success: true,
      url: uploadedUrls[0],
      urls: uploadedUrls,
      count: uploadedUrls.length,
    });
  } catch (error) {
    console.error('Upload API error:', error);
    return NextResponse.json({ error: 'فشل رفع الملفات' }, { status: 500 });
  }
}

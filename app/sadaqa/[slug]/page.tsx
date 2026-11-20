import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/db';
import MemorialDashboardClient from './MemorialDashboardClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPageBySlug(params.slug);
  if (!page) {
    return {
      title: 'صفحة صدقة جارية',
    };
  }

  return {
    title: `صدقة جارية عن ${page.deceased_name} — منصة صدقات جارية`,
    description: page.dua_text || `صدقة جارية إلكترونية تضم المصحف الشريف والمسبحة الرقمية لروح ${page.deceased_name}.`,
    openGraph: {
      title: `صدقة جارية عن ${page.deceased_name}`,
      description: page.dua_text || `نسألكم الدعاء وتصفح المصحف الشريف والتسبيح لروحه الطاهرة.`,
      images: page.image_url ? [page.image_url] : [],
    },
  };
}

export default async function SadaqaMemorialPage({ params }: Props) {
  const page = await getPageBySlug(params.slug);

  if (!page) {
    notFound();
  }

  return <MemorialDashboardClient page={page} />;
}

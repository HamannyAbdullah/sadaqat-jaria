'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Trash2, 
  RefreshCw, 
  Search, 
  ShieldCheck, 
  ArrowRight,
  Flame,
  AlertTriangle
} from 'lucide-react';
import type { SadaqaPageRecord } from '@/types/sadaqa';

export default function AdminDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [pages, setPages] = useState<SadaqaPageRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'pending'>('all');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/sadaqa', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setPages(data);
        }
      }
    } catch (err) {
      console.error('Failed to load admin pages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchPages();
  }, []);

  const handleToggleStatus = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch('/api/sadaqa', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle_status', id }),
      });
      if (res.ok) {
        const result = await res.json();
        if (result.page) {
          setPages(prev => prev.map(p => p.id === id ? result.page : p));
        }
      }
    } catch (err) {
      console.error('Failed to toggle status:', err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeletePage = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/sadaqa?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPages(prev => prev.filter(p => p.id !== id));
        setDeleteConfirmId(null);
      }
    } catch (err) {
      console.error('Failed to delete page:', err);
    } finally {
      setActionLoading(null);
    }
  };

  const totalPages = pages.length;
  const totalTasbeeh = pages.reduce((sum, p) => sum + (p.tasbeeh_count || 0), 0);
  const activePagesCount = pages.filter(p => p.status === 'active').length;
  const pendingPagesCount = pages.filter(p => p.status === 'pending').length;

  const filteredPages = pages.filter(p => {
    const matchesSearch = p.deceased_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || (p.status || 'active') === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getThemeBadge = (theme: string) => {
    switch (theme) {
      case 'emerald':
        return <span className="px-2.5 py-1 text-xs rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">الزمرد والذهب</span>;
      case 'midnight':
        return <span className="px-2.5 py-1 text-xs rounded-full bg-blue-950/80 text-holo-cyan border border-holo-cyan/30">سكينة الليل</span>;
      case 'parchment':
        return <span className="px-2.5 py-1 text-xs rounded-full bg-amber-950/60 text-amber-200 border border-amber-500/30">الرقوق العتيقة</span>;
      default:
        return <span className="px-2.5 py-1 text-xs rounded-full bg-gray-800 text-gray-200">افتراضي</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#060b17] text-pearl-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation & Header with Official Logo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-2xl bg-midnight-900 border border-holo-cyan/50 p-1 flex items-center justify-center text-holo-cyan shadow-[0_0_20px_rgba(56,189,248,0.3)]">
              <Image
                src="/images/official-logo.png"
                alt="شعار لوحة التحكم"
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-amiri text-pearl-100">
                لوحة تحكم المشرف — صدقات جارية
              </h1>
              <p className="text-xs sm:text-sm text-pearl-200/70 mt-1">
                إدارة صفحات الصدقات الجارية المحلية، متابعة التسبيحات، والتحكم بحالات التفعيل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchPages}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-midnight-900 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/30 transition-all text-xs sm:text-sm shadow-md"
              title="تحديث البيانات"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>تحديث</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-400 hover:from-amber-400 hover:to-gold-300 text-midnight-950 font-bold text-xs sm:text-sm transition-all shadow-md"
            >
              <span>الرئيسية</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </Link>
          </div>
        </div>

        {/* Stats Grid with Hologram Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="holo-card rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-pearl-200/70">إجمالي الصفحات</p>
                <h3 className="text-3xl font-bold font-amiri text-pearl-100 mt-1">{totalPages}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-holo-cyan/10 border border-holo-cyan/30 flex items-center justify-center text-holo-cyan">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="holo-card rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-pearl-200/70">إجمالي التسبيحات والحسنات</p>
                <h3 className="text-3xl font-bold font-amiri text-emerald-400 mt-1">{totalTasbeeh.toLocaleString('ar-EG')}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Flame className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="holo-card rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-pearl-200/70">مفعلة مدى الحياة</p>
                <h3 className="text-3xl font-bold font-amiri text-teal-300 mt-1">{activePagesCount}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="holo-card rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-pearl-200/70">معلقة للمراجعة</p>
                <h3 className="text-3xl font-bold font-amiri text-amber-300 mt-1">{pendingPagesCount}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="holo-card rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-holo-cyan/70 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم أو الرابط..."
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-midnight-950/80 border border-white/20 text-xs sm:text-sm text-pearl-100 placeholder-pearl-200/50 focus:outline-none focus:border-holo-cyan"
            />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-start">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-holo-cyan text-midnight-950 font-bold shadow-sm'
                  : 'bg-midnight-900/60 text-pearl-200/70 hover:bg-midnight-900'
              }`}
            >
              الكل ({totalPages})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                filterStatus === 'active'
                  ? 'bg-emerald-600 text-white font-bold shadow-sm'
                  : 'bg-midnight-900/60 text-pearl-200/70 hover:bg-midnight-900'
              }`}
            >
              مفعلة ({activePagesCount})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                filterStatus === 'pending'
                  ? 'bg-amber-600 text-white font-bold shadow-sm'
                  : 'bg-midnight-900/60 text-pearl-200/70 hover:bg-midnight-900'
              }`}
            >
              معلقة ({pendingPagesCount})
            </button>
          </div>
        </div>

        {/* Memorial Pages Section: Dual Responsive Views (Cards for Mobile, Table for Desktop) */}
        <div className="holo-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
          {loading ? (
            <div className="py-20 text-center">
              <RefreshCw className="w-8 h-8 text-holo-cyan animate-spin mx-auto mb-3" />
              <p className="text-sm text-pearl-200/70">جاري تحميل السجلات المحلية...</p>
            </div>
          ) : filteredPages.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-base text-pearl-200/70">لا توجد صفحات مطابقة للبحث</p>
            </div>
          ) : (
            <>
              {/* 1. Mobile Stacked Cards View (< md) */}
              <div className="block md:hidden divide-y divide-white/10 p-3 sm:p-4 space-y-4">
                {filteredPages.map((page) => (
                  <div key={page.id} className="pt-4 first:pt-0 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-holo-cyan/50 flex-shrink-0 bg-midnight-950">
                        <Image
                          src={page.image_url || '/images/memorial-quran-roses.jpg'}
                          alt={page.deceased_name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-pearl-100 font-amiri text-base truncate">
                          {page.deceased_name}
                        </h4>
                        <span className="font-mono text-[11px] text-holo-cyan truncate block">
                          /sadaqa/{page.slug}
                        </span>
                      </div>
                    </div>

                    {page.dua_text && (
                      <p className="text-xs text-pearl-200/70 line-clamp-2 bg-midnight-950/50 p-2.5 rounded-xl border border-white/5 font-amiri">
                        {page.dua_text}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 text-xs flex-wrap">
                      <div className="flex items-center gap-2">
                        {getThemeBadge(page.theme)}
                        <span className="font-mono font-bold text-pearl-100 bg-midnight-950/80 px-2.5 py-1 rounded-lg border border-white/10">
                          📿 {(page.tasbeeh_count || 0).toLocaleString('ar-EG')}
                        </span>
                      </div>

                      <button
                        onClick={() => handleToggleStatus(page.id)}
                        disabled={actionLoading === page.id}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          page.status === 'active'
                            ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                            : 'bg-amber-600/30 text-amber-300 border border-amber-500/40'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${page.status === 'active' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                        <span>{page.status === 'active' ? 'مفعل' : 'معلق'}</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-pearl-200/60">
                      <span className="font-mono">
                        {new Date(page.created_at).toLocaleDateString('ar-EG', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/sadaqa/${page.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-midnight-900 text-holo-cyan border border-holo-cyan/30 text-xs font-medium"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>معاينة</span>
                        </Link>

                        <button
                          onClick={() => setDeleteConfirmId(page.id)}
                          className="p-1.5 rounded-xl bg-red-950/60 text-red-300 border border-red-500/30 text-xs"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 2. Desktop Table View (>= md) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-midnight-950/70 text-pearl-200 font-medium">
                      <th className="py-4 px-6">المتوفى</th>
                      <th className="py-4 px-6">الرابط الفريد (Slug)</th>
                      <th className="py-4 px-6">المظهر</th>
                      <th className="py-4 px-6">عداد التسبيح</th>
                      <th className="py-4 px-6">الحالة</th>
                      <th className="py-4 px-6">تاريخ الإنشاء</th>
                      <th className="py-4 px-6 text-center">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredPages.map((page) => (
                      <tr key={page.id} className="hover:bg-white/5 transition-colors">
                        
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-holo-cyan/50 flex-shrink-0 bg-midnight-950">
                              <Image
                                src={page.image_url || '/images/memorial-quran-roses.jpg'}
                                alt={page.deceased_name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div className="max-w-[200px]">
                              <h4 className="font-bold text-pearl-100 font-amiri text-base truncate">
                                {page.deceased_name}
                              </h4>
                              <p className="text-xs text-pearl-200/60 truncate" title={page.dua_text}>
                                {page.dua_text || 'لا يوجد دعاء مخصص'}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6 font-mono text-xs text-holo-cyan">
                          /sadaqa/{page.slug}
                        </td>

                        <td className="py-4 px-6">
                          {getThemeBadge(page.theme)}
                        </td>

                        <td className="py-4 px-6">
                          <span className="font-mono font-bold text-pearl-100 bg-midnight-950/80 px-2.5 py-1 rounded-lg border border-white/10">
                            {(page.tasbeeh_count || 0).toLocaleString('ar-EG')}
                          </span>
                        </td>

                        <td className="py-4 px-6">
                          <button
                            onClick={() => handleToggleStatus(page.id)}
                            disabled={actionLoading === page.id}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${
                              page.status === 'active'
                                ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/50'
                                : 'bg-amber-600/30 text-amber-300 border border-amber-500/40 hover:bg-amber-600/50'
                            }`}
                            title="اضغط لتبديل حالة التفعيل"
                          >
                            <span className={`w-2 h-2 rounded-full ${page.status === 'active' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                            <span>{page.status === 'active' ? 'مفعل مدى الحياة' : 'معلق للمراجعة'}</span>
                          </button>
                        </td>

                        <td className="py-4 px-6 text-xs text-pearl-200/60 font-mono">
                          {new Date(page.created_at).toLocaleDateString('ar-EG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>

                        <td className="py-4 px-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Link
                              href={`/sadaqa/${page.slug}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-midnight-900/90 hover:bg-midnight-800 text-holo-cyan border border-holo-cyan/30 transition-all"
                              title="فتح ومعاينة الصفحة"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>

                            <button
                              onClick={() => setDeleteConfirmId(page.id)}
                              className="p-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-500/30 transition-all"
                              title="حذف هذا السجل"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-midnight-950 border border-red-500/40 rounded-3xl p-6 shadow-2xl text-right">
            <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-pearl-100 text-center font-amiri">
              تأكيد حذف صفحة الصدقة الجارية
            </h3>
            <p className="text-xs text-pearl-200/70 text-center mt-2">
              هل أنت متأكد من رغبتك في حذف هذا السجل بشكل نهائي من قاعدة البيانات المحلية؟
            </p>

            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={() => handleDeletePage(deleteConfirmId)}
                disabled={actionLoading === deleteConfirmId}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-all shadow-md"
              >
                {actionLoading === deleteConfirmId ? 'جاري الحذف...' : 'نعم، احذف'}
              </button>
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2.5 rounded-xl bg-midnight-900 hover:bg-midnight-800 text-pearl-100 text-sm transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

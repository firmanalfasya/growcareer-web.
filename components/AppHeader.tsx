'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Award,
  BarChart3,
  Bell,
  Briefcase,
  CheckCheck,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Search,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BottomNavKey } from '@/components/BottomNav';
import { BrandLogo } from '@/components/BrandLogo';

interface AppHeaderProps {
  title: string;
  activeNav?: BottomNavKey;
}

const NAV_LINKS: {
  key: BottomNavKey | 'rekomendasi' | 'tren' | 'hasil';
  label: string;
  href: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'beranda', label: 'Dashboard', href: '/beranda', group: 'Utama', icon: LayoutDashboard },
  { key: 'tes', label: 'Tes Keterampilan', href: '/tes-keterampilan', group: 'Utama', icon: ClipboardCheck },
  { key: 'hasil', label: 'Hasil & Analisis', href: '/hasil-tes', group: 'Utama', icon: Award },
  { key: 'lowongan', label: 'Cari Lowongan', href: '/cari-lowongan', group: 'Karier & Peluang', icon: Briefcase },
  { key: 'rekomendasi', label: 'Rekomendasi Kerja', href: '/rekomendasi-pekerjaan', group: 'Karier & Peluang', icon: Compass },
  { key: 'pelatihan', label: 'Pelatihan & Vokasi', href: '/pelatihan', group: 'Karier & Peluang', icon: GraduationCap },
  { key: 'tren', label: 'Tren Pasar Kerja', href: '/tren-pasar-kerja', group: 'Karier & Peluang', icon: BarChart3 },
  { key: 'profil', label: 'Profil & Skill', href: '/profil', group: 'Akun', icon: User },
];

function getBreadcrumb(pathname: string): { group: string; page: string } {
  if (pathname.startsWith('/detail-lowongan')) {
    return { group: 'Karier & Peluang', page: 'Detail Lowongan' };
  }
  if (pathname === '/pengerjaan-tes') {
    return { group: 'Utama', page: 'Pengerjaan Tes' };
  }
  const match = NAV_LINKS.find((item) => item.href === pathname);
  if (match) {
    return { group: match.group, page: match.label };
  }
  return { group: 'GrowCareer', page: 'Platform' };
}

export function AppHeader({ title, activeNav }: AppHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    authMode,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const breadcrumb = useMemo(() => getBreadcrumb(pathname), [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return NAV_LINKS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      router.push('/cari-lowongan');
      return;
    }
    if (q.includes('tes') || q.includes('soal') || q.includes('skill')) {
      router.push('/tes-keterampilan');
    } else if (q.includes('latih') || q.includes('vokasi') || q.includes('kursus')) {
      router.push('/pelatihan');
    } else if (q.includes('tren') || q.includes('bps')) {
      router.push('/tren-pasar-kerja');
    } else if (q.includes('hasil') || q.includes('skor')) {
      router.push('/hasil-tes');
    } else if (q.includes('profil') || q.includes('akun')) {
      router.push('/profil');
    } else {
      router.push('/cari-lowongan');
    }
    setSearchFocused(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Breadcrumb + Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="lg:hidden">
              <BrandLogo href="/" size="sm" showText={false} />
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 truncate">
                <span>{breadcrumb.group}</span>
                <span aria-hidden="true">/</span>
                <span className="text-emerald-700">{breadcrumb.page}</span>
                {authMode === 'guest' && (
                  <span className="ml-1 bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded-full text-[10px] font-semibold">
                    Mode Tamu
                  </span>
                )}
              </div>
              <h1 className="font-headline text-base md:text-lg font-bold text-slate-900 truncate leading-tight">
                {title}
              </h1>
            </div>
          </div>

          {/* Center/Right: Compact Global Search Bar */}
          <div className="hidden md:block relative flex-1 max-w-sm lg:max-w-md ml-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                placeholder="Cari lowongan, tes, atau pelatihan..."
                aria-label="Pencarian cepat GrowCareer"
                className="w-full h-9 pl-9 pr-12 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-white focus:bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all"
              />
              <kbd className="pointer-events-none absolute right-2.5 inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400">
                ⌘K
              </kbd>
            </form>

            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-11 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-40">
                {searchResults.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseDown={() => {
                        setSearchFocused(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between px-3 py-2 text-xs text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <Icon className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="text-[11px] text-slate-400">{item.group}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Notification & Help/Settings Icon Buttons (No duplicate avatar) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label={`Notifikasi (${unreadCount} belum dibaca)`}
              title="Notifikasi"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-800 hover:bg-emerald-50/40 transition-colors"
            >
              <Bell className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              aria-label="Bantuan & Panduan"
              title="Bantuan & Panduan"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-800 hover:bg-emerald-50/40 transition-colors"
            >
              <HelpCircle className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tablet Horizontal Sub-nav (md to lg) */}
        <nav
          aria-label="Navigasi Tablet"
          className="hidden md:flex lg:hidden max-w-7xl mx-auto px-6 pb-2.5 items-center gap-1.5 overflow-x-auto no-scrollbar"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (pathname.startsWith('/detail-lowongan') &&
                item.href === '/cari-lowongan') ||
              (pathname === '/pengerjaan-tes' &&
                item.href === '/tes-keterampilan') ||
              (pathname === '/' && item.key === activeNav);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1 rounded-full font-label text-xs whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-emerald-800'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi GrowCareer"
        >
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-72 max-w-[82vw] bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <BrandLogo href="/" size="sm" subtitle="Career & LMS Platform" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu"
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-emerald-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (pathname.startsWith('/detail-lowongan') &&
                    item.href === '/cari-lowongan');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-label text-label-md transition-colors ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            {authMode === 'admin' && (
              <div className="p-3 border-t border-slate-100">
                <Link
                  href="/admin-dashboard"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-label text-xs"
                >
                  <Shield className="w-4 h-4" />
                  <span>Portal Admin Internal</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notif-modal-title"
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2
                  id="notif-modal-title"
                  className="font-title text-title-md text-slate-900"
                >
                  Notifikasi
                </h2>
                <p className="font-body text-body-sm text-slate-500">
                  {unreadCount} pembaruan belum dibaca
                </p>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-emerald-700 hover:underline"
                  >
                    <CheckCheck className="w-4 h-4" />
                    Tandai dibaca
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Tutup notifikasi"
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-emerald-50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {notifications.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    markNotificationRead(item.id);
                    setNotifOpen(false);
                  }}
                  className={`block px-4 py-3 hover:bg-slate-50 transition-colors ${
                    item.unread ? 'bg-emerald-50/50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-title text-title-sm text-slate-900">
                      {item.title}
                    </p>
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="font-body text-body-sm text-slate-600 mt-1">
                    {item.body}
                  </p>
                  <span className="font-body text-xs text-slate-400 mt-1 block">
                    {item.time}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick Help Modal */}
      {helpOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-modal-title"
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 id="help-modal-title" className="font-title text-base font-bold text-slate-900">
                Pusat Bantuan GrowCareer
              </h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Tutup bantuan"
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center hover:bg-emerald-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-3 text-xs text-slate-600 leading-relaxed">
              <p>
                <strong className="text-slate-900">1. Asesmen Keterampilan:</strong>{' '}
                Pilih salah satu dari 6 kategori pada menu <em>Tes Keterampilan</em>.
                Jawaban Anda tersimpan otomatis selama pengerjaan.
              </p>
              <p>
                <strong className="text-slate-900">2. Pencocokan Karier:</strong>{' '}
                Lengkapi data pendidikan dan skill di halaman <em>Profil &amp; Skill</em>{' '}
                agar persentase kecocokan lowongan lebih akurat.
              </p>
              <p>
                <strong className="text-slate-900">3. Pencarian Cepat:</strong>{' '}
                Tekan <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono">⌘K</kbd>{' '}
                atau <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono">Ctrl+K</kbd>{' '}
                untuk langsung menuju bilah pencarian atas.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

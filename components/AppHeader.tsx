'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  BarChart3,
  Bell,
  Briefcase,
  CheckCheck,
  ClipboardCheck,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Menu,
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
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'beranda', label: 'Dashboard', href: '/beranda', icon: LayoutDashboard },
  { key: 'tes', label: 'Tes Skill', href: '/tes-keterampilan', icon: ClipboardCheck },
  { key: 'hasil', label: 'Hasil Tes', href: '/hasil-tes', icon: Award },
  { key: 'lowongan', label: 'Cari Lowongan', href: '/cari-lowongan', icon: Briefcase },
  { key: 'rekomendasi', label: 'Rekomendasi', href: '/rekomendasi-pekerjaan', icon: Compass },
  { key: 'pelatihan', label: 'Pelatihan', href: '/pelatihan', icon: GraduationCap },
  { key: 'tren', label: 'Tren BPS', href: '/tren-pasar-kerja', icon: BarChart3 },
  { key: 'profil', label: 'Profil', href: '/profil', icon: User },
];

export function AppHeader({ title, activeNav }: AppHeaderProps) {
  const pathname = usePathname();
  const {
    authMode,
    user,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const initials = authMode === 'guest' ? 'TM' : user?.initials || 'RP';

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_12px_-4px_rgba(6,78,59,0.06)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + BrandLogo (hidden on lg where SidebarNav shows) + Page Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="lg:hidden">
              <BrandLogo href="/" size="sm" showText={false} />
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="lg:hidden font-label text-xs text-slate-500">
                  GrowCareer
                </span>
                {authMode === 'guest' && (
                  <span className="font-label text-[11px] bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full">
                    Mode Tamu
                  </span>
                )}
              </div>
              <h1 className="font-headline text-lg md:text-xl font-bold text-slate-900 truncate">
                {title}
              </h1>
            </div>
          </div>

          {/* Right: Admin, Notifications & Profile */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
              aria-label="Portal Admin Internal"
              title="Portal Admin Internal"
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label={`Notifikasi (${unreadCount} belum dibaca)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-amber-500 border-2 border-white" />
              )}
            </button>

            <Link
              href={authMode === 'guest' ? '/login' : '/profil'}
              aria-label={
                authMode === 'guest'
                  ? 'Masuk ke Akun'
                  : `Menu Profil ${user?.name || 'Pengguna'}`
              }
              className="inline-flex items-center gap-2 h-10 pl-1.5 pr-3.5 rounded-full bg-emerald-700 text-white font-label text-label-md hover:bg-emerald-800 transition-colors shadow-sm"
            >
              <span className="w-7 h-7 rounded-full bg-amber-400 text-emerald-950 font-bold text-xs flex items-center justify-center">
                {initials}
              </span>
              <span className="hidden sm:inline font-label text-label-sm">
                {authMode === 'guest'
                  ? 'Masuk'
                  : (user?.name || 'Profil').split(' ')[0]}
              </span>
            </Link>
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
              <BrandLogo href="/" size="sm" subtitle="Career & LMS" />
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
            <div className="p-3 border-t border-slate-100">
              <Link
                href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-label text-xs"
              >
                <Shield className="w-4 h-4" />
                <span>Portal Admin Internal</span>
              </Link>
            </div>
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
    </>
  );
}

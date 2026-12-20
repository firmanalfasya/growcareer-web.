'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  BarChart3,
  Briefcase,
  ClipboardCheck,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  Shield,
  Sparkles,
  User,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useApp } from '@/lib/AppContext';
import { BottomNavKey } from '@/components/BottomNav';

interface SidebarNavProps {
  activeNav?: BottomNavKey;
}

const MENU_GROUPS: {
  label: string;
  items: {
    key: string;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}[] = [
  {
    label: 'Utama',
    items: [
      { key: 'beranda', label: 'Dashboard', href: '/beranda', icon: LayoutDashboard },
      { key: 'tes', label: 'Tes Keterampilan', href: '/tes-keterampilan', icon: ClipboardCheck },
      { key: 'hasil', label: 'Hasil & Analisis', href: '/hasil-tes', icon: Award },
    ],
  },
  {
    label: 'Karier & Peluang',
    items: [
      { key: 'lowongan', label: 'Cari Lowongan', href: '/cari-lowongan', icon: Briefcase },
      { key: 'rekomendasi', label: 'Rekomendasi Kerja', href: '/rekomendasi-pekerjaan', icon: Compass },
      { key: 'pelatihan', label: 'Pelatihan & Vokasi', href: '/pelatihan', icon: GraduationCap },
      { key: 'tren', label: 'Tren Pasar Kerja', href: '/tren-pasar-kerja', icon: BarChart3 },
    ],
  },
  {
    label: 'Akun',
    items: [
      { key: 'profil', label: 'Profil & Skill', href: '/profil', icon: User },
    ],
  },
];

export function SidebarNav({ activeNav }: SidebarNavProps) {
  const pathname = usePathname();
  const { authMode, user, testHistory } = useApp();

  return (
    <aside
      aria-label="Sidebar Navigasi GrowCareer"
      className="hidden lg:flex lg:w-64 xl:w-72 shrink-0 flex-col bg-white border-r border-slate-200/90 sticky top-0 h-dvh z-30"
    >
      {/* Brand Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <BrandLogo href="/" size="md" subtitle="Career & LMS Platform" />
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 flex flex-col gap-5">
        {MENU_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            <span className="px-3 font-label text-[11px] uppercase tracking-wider text-slate-400">
              {group.label}
            </span>
            {group.items.map((item) => {
              const Icon = item.icon;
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
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl font-label text-label-md transition-all duration-150 ${
                    isActive
                      ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-900/15'
                      : 'text-slate-600 hover:bg-emerald-50/80 hover:text-emerald-800'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-amber-300'
                        : 'text-slate-400 group-hover:text-emerald-700'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}

        {/* Quick Assessment Callout Card */}
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 p-4 text-white shadow-sm">
          <div className="flex items-center gap-2 text-amber-300 font-label text-label-sm mb-1.5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Asesmen Cepat</span>
          </div>
          <p className="font-body text-xs text-emerald-50/90 leading-relaxed mb-3">
            {testHistory.length > 0
              ? `${testHistory.length} riwayat tes tersimpan. Lanjutkan pemetaan skill Anda.`
              : 'Ukur kesiapan kerja Anda hanya dalam 15–20 menit.'}
          </p>
          <Link
            href="/tes-keterampilan"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 font-label text-label-sm py-2 px-3 transition-colors"
          >
            Mulai Tes Skill
          </Link>
        </div>
      </div>

      {/* Bottom User / Admin Footer */}
      <div className="p-3.5 border-t border-slate-100 bg-slate-50/60 flex flex-col gap-2">
        <Link
          href={authMode === 'guest' ? '/login' : '/profil'}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-all"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-label text-label-sm flex items-center justify-center shrink-0">
            {authMode === 'guest' ? 'TM' : user?.initials || 'RP'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-title text-title-sm text-slate-900 truncate">
              {authMode === 'guest' ? 'Mode Tamu' : user?.name || 'Pengguna'}
            </p>
            <p className="font-body text-xs text-slate-500 truncate">
              {authMode === 'guest' ? 'Masuk untuk simpan progres' : user?.educationLevel || 'Akun Aktif'}
            </p>
          </div>
          {authMode === 'guest' && <LogIn className="w-4 h-4 text-emerald-700 shrink-0" />}
        </Link>

        <Link
          href={authMode === 'admin' ? '/admin-dashboard' : '/admin-login'}
          className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-slate-500 hover:text-emerald-800 hover:bg-emerald-50 font-label text-xs transition-colors"
        >
          <Shield className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Portal Admin Internal</span>
        </Link>
      </div>
    </aside>
  );
}

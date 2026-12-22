'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  ChevronsUpDown,
  ClipboardCheck,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  PanelLeftClose,
  PanelLeftOpen,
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

const SIDEBAR_COLLAPSE_KEY = 'growcareer_sidebar_collapsed';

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
  const { authMode, user, testHistory, jobs } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_COLLAPSE_KEY);
      if (saved === 'true') setCollapsed(true);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSE_KEY, String(next));
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  };

  const isDashboard = pathname === '/beranda';
  const ctaHref = isDashboard ? '/hasil-tes' : '/tes-keterampilan';
  const ctaLabel = isDashboard ? 'Lihat Hasil Terakhir' : 'Mulai Tes Skill';

  const activeJobsCount = jobs.filter((j) => j.isActive && !j.isHiddenByReport).length;

  const avatarInitials =
    authMode === 'guest'
      ? 'TM'
      : authMode === 'admin'
      ? 'AD'
      : user?.initials || 'RP';

  const displayName =
    authMode === 'guest'
      ? 'Mode Tamu'
      : authMode === 'admin'
      ? 'Admin Kurasi'
      : user?.name || 'Pengguna';

  const displaySub =
    authMode === 'guest'
      ? 'Masuk untuk simpan progres'
      : user?.educationLevel || 'Akun Aktif';

  return (
    <aside
      aria-label="Sidebar Navigasi GrowCareer"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif' }}
      className={`hidden lg:flex shrink-0 flex-col bg-white/95 backdrop-blur-sm border-r border-slate-200/80 sticky top-0 h-dvh z-30 transition-[width] duration-200 ease-out ${
        collapsed ? 'w-[78px]' : 'w-64 xl:w-[272px]'
      }`}
    >
      {/* Brand Header + Collapse Toggle */}
      <div
        className={`relative px-4 py-4 border-b border-slate-100 flex items-center ${
          collapsed ? 'justify-center' : 'justify-between gap-2'
        }`}
      >
        {collapsed ? (
          <BrandLogo href="/" size="sm" showText={false} />
        ) : (
          <BrandLogo href="/" size="md" subtitle="Career & LMS Platform" />
        )}

        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          title={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          className={`${
            collapsed
              ? 'absolute -right-3.5 top-5 w-7 h-7 rounded-full bg-white border border-slate-200 shadow-sm'
              : 'w-8 h-8 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/60'
          } inline-flex items-center justify-center text-slate-500 hover:text-emerald-800 transition-colors shrink-0`}
        >
          {collapsed ? (
            <PanelLeftOpen className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 flex flex-col gap-5 no-scrollbar">
        {MENU_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            {!collapsed ? (
              <span className="px-3 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                {group.label}
              </span>
            ) : (
              <div className="mx-auto w-5 h-px bg-slate-100 my-1" aria-hidden="true" />
            )}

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
                <div key={item.href} className="relative group/nav">
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center ${
                      collapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2'
                    } rounded-xl text-[13.5px] font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-800 to-emerald-700 text-white shadow-[0_3px_12px_-3px_rgba(6,78,59,0.35)] ring-1 ring-emerald-900/10'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-[17px] h-[17px] shrink-0 transition-colors ${
                          isActive
                            ? 'text-amber-300 stroke-[2.1]'
                            : 'text-slate-400 stroke-[1.75] group-hover/nav:text-emerald-700'
                        }`}
                        aria-hidden="true"
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>

                    {/* Subtle Badge Indicators */}
                    {!collapsed && item.key === 'lowongan' && activeJobsCount > 0 && (
                      <span
                        className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full tabular-nums ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                        }`}
                      >
                        {activeJobsCount}
                      </span>
                    )}

                    {!collapsed && item.key === 'hasil' && testHistory.length > 0 && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isActive ? 'bg-amber-300' : 'bg-amber-400'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {/* Tooltip when collapsed */}
                  {collapsed && (
                    <div
                      role="tooltip"
                      className="pointer-events-none opacity-0 group-hover/nav:opacity-100 transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium whitespace-nowrap shadow-lg z-50"
                    >
                      {item.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        {/* Upgraded Quick Assessment Callout Card */}
        {!collapsed ? (
          <div className="mt-auto relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 p-4 text-white shadow-[0_10px_25px_-10px_rgba(6,78,59,0.5)] border border-emerald-700/60">
            {/* Subtle geometric corner glow & pattern */}
            <div
              className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-amber-400/20 blur-xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-6 -left-6 w-20 h-20 rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-amber-300 px-2.5 py-0.5 rounded-full text-[11px] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                <span>Asesmen Cepat</span>
              </div>
              <p className="text-xs text-emerald-50/90 leading-relaxed mb-3.5">
                {testHistory.length > 0
                  ? `${testHistory.length} riwayat tes tersimpan. Lanjutkan pemetaan skill Anda.`
                  : 'Ukur kesiapan kerja Anda hanya dalam 15–20 menit.'}
              </p>
              <Link
                href={ctaHref}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-semibold text-xs py-2.5 px-3 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-auto flex justify-center relative group/cta">
            <Link
              href={ctaHref}
              aria-label={ctaLabel}
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-700 text-amber-300 hover:text-amber-200 flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-all"
            >
              <Sparkles className="w-5 h-5 stroke-[2]" aria-hidden="true" />
            </Link>
            <div
              role="tooltip"
              className="pointer-events-none opacity-0 group-hover/cta:opacity-100 transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium whitespace-nowrap shadow-lg z-50"
            >
              {ctaLabel}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Footer Profile & Admin Pill */}
      <div className="p-3 border-t border-slate-100 flex flex-col gap-2">
        <Link
          href={authMode === 'guest' ? '/login' : '/profil'}
          title={collapsed ? `${displayName} (${displaySub})` : undefined}
          className={`group flex items-center ${
            collapsed ? 'justify-center p-1.5' : 'gap-2.5 p-2'
          } rounded-xl bg-slate-50/70 hover:bg-slate-100/90 border border-slate-200/70 hover:border-slate-300/80 transition-all duration-150`}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-800 to-emerald-600 text-white font-semibold text-xs flex items-center justify-center shrink-0 ring-2 ring-white shadow-xs">
            {avatarInitials}
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-slate-900 truncate leading-tight">
                  {displayName}
                </p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {displaySub}
                </p>
              </div>
              {authMode === 'guest' ? (
                <LogIn className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronsUpDown
                  className="w-4 h-4 text-slate-400 group-hover:text-slate-700 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              )}
            </>
          )}
        </Link>

        {authMode === 'admin' && (
          <Link
            href="/admin-dashboard"
            title={collapsed ? 'Portal Admin Internal' : undefined}
            className={`inline-flex items-center justify-center gap-1.5 ${
              collapsed ? 'w-10 h-8 mx-auto' : 'py-1.5 px-3 w-full'
            } rounded-full bg-slate-100/80 hover:bg-emerald-50 text-slate-600 hover:text-emerald-800 border border-slate-200/70 hover:border-emerald-200 text-[11px] font-medium transition-colors`}
          >
            <Shield className="w-3.5 h-3.5 stroke-[1.8] shrink-0" aria-hidden="true" />
            {!collapsed && <span>Portal Admin Internal</span>}
          </Link>
        )}
      </div>
    </aside>
  );
}

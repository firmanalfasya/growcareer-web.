'use client';

import React from 'react';
import Link from 'next/link';
import { Briefcase, ClipboardCheck, GraduationCap, Home, User } from 'lucide-react';

export type BottomNavKey = 'beranda' | 'lowongan' | 'tes' | 'pelatihan' | 'profil';

interface BottomNavProps {
  active: BottomNavKey;
}

const NAV_ITEMS: {
  key: BottomNavKey;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'beranda', label: 'Beranda', href: '/beranda', icon: Home },
  { key: 'lowongan', label: 'Lowongan', href: '/cari-lowongan', icon: Briefcase },
  { key: 'tes', label: 'Tes Skill', href: '/tes-keterampilan', icon: ClipboardCheck },
  { key: 'pelatihan', label: 'Pelatihan', href: '/pelatihan', icon: GraduationCap },
  { key: 'profil', label: 'Profil', href: '/profil', icon: User },
];

export function BottomNav({ active }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi Utama Mobile"
      className="md:hidden sticky bottom-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant px-gutter-sm py-gutter-xs grid grid-cols-5 shadow-[0_-4px_16px_-6px_rgba(11,28,48,0.08)]"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1.5 px-1 rounded-md transition-all duration-state-change ${
              isActive
                ? 'bg-light-primary-container text-light-primary'
                : 'text-light-outline hover:text-light-primary'
            }`}
          >
            <Icon
              className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.8]'}`}
              aria-hidden="true"
            />
            <span className="font-label text-label-sm">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import {
  Briefcase,
  ClipboardCheck,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

const QUICK_LINKS = [
  { label: 'Beranda', href: '/beranda' },
  { label: 'Cari Lowongan', href: '/cari-lowongan' },
  { label: 'Rekomendasi Kerja', href: '/rekomendasi-pekerjaan' },
  { label: 'Tes Skill', href: '/tes-keterampilan' },
  { label: 'Pelatihan & Program', href: '/pelatihan' },
  { label: 'Tren Pasar Kerja BPS', href: '/tren-pasar-kerja' },
];

const ACCOUNT_LINKS = [
  { label: 'Profil & Portofolio Skill', href: '/profil' },
  { label: 'Riwayat & Hasil Tes', href: '/hasil-tes' },
  { label: 'Portal Admin Internal', href: '/admin-login' },
];

export function LowerBar() {
  return (
    <footer
      aria-label="Lower Bar GrowCareer"
      className="bg-light-surface-container-lowest border-t border-light-outline-variant mt-gutter-xl relative overflow-hidden"
    >
      <div className="h-1 w-full bg-gradient-to-r from-emerald-700 via-emerald-500 to-amber-400" />
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <BrandLogo href="/" size="sm" />
              <span className="font-label text-label-sm bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                Siap Kerja
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant max-w-md text-pretty">
              Platform pemetaan keterampilan, rekomendasi pelatihan vokasi terverifikasi,
              dan pencocokan lowongan kerja berbasis data pasar kerja Indonesia.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs text-light-outline">
              <span className="inline-flex items-center gap-1 font-label text-label-sm">
                <ClipboardCheck className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                6 Kategori Asesmen
              </span>
              <span className="inline-flex items-center gap-1 font-label text-label-sm">
                <Briefcase className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                Lowongan Terkurasi
              </span>
              <span className="inline-flex items-center gap-1 font-label text-label-sm">
                <TrendingUp className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                Data BPS Terkini
              </span>
            </div>
          </div>

          {/* Feature Navigation */}
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-sm text-light-on-surface">
              Navigasi Fitur
            </h2>
            <ul className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-xs">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account & Official Sources */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-sm text-light-on-surface">
              Akun &amp; Rujukan Data
            </h2>
            <ul className="flex flex-col gap-gutter-xs">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="font-body text-body-sm text-light-outline pt-gutter-xs">
              Rujukan mitra: Kemnaker RI, Kominfo DTS, Kartu Prakerja &amp; BPS.
            </p>
          </div>
        </div>

        {/* Bottom Status / Copyright Strip */}
        <div className="pt-gutter-md border-t border-light-surface-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-outline">
            &copy; 2026 GrowCareer. Seluruh informasi program &amp; lowongan diverifikasi berkala.
          </p>
          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Platform Karier &amp; Vokasi Terverifikasi
          </span>
        </div>
      </div>
    </footer>
  );
}

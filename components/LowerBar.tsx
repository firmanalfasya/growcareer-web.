'use client';

import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

const PARTNER_REFS = ['Kemnaker RI', 'Kominfo DTS', 'Kartu Prakerja', 'BPS'];

export function LowerBar() {
  const [infoModal, setInfoModal] = useState<'bantuan' | 'privasi' | null>(null);

  return (
    <>
      <footer
        aria-label="Lower Bar GrowCareer"
        className="mt-12 md:mt-16 relative overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#043d2e] to-[#022c22] text-white"
      >
        {/* Top Emerald-to-Amber Accent Line */}
        <div className="h-[3px] w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 relative z-10" />

        {/* Subtle Dot-Grid & Soft Emerald Glow in Top-Right Corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(167, 243, 208, 0.25) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-emerald-400/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-7 flex flex-col gap-5">
          {/* Top Row: Balanced 3-Column Layout */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
            {/* Kiri: Logo GrowCareer (teks putih) + badge Siap Kerja */}
            <div className="flex items-center gap-2.5 shrink-0">
              <BrandLogo href="/" size="sm" inverted />
              <span className="font-label text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                Siap Kerja
              </span>
            </div>

            {/* Tengah: Tagline singkat */}
            <p className="font-body text-xs md:text-[13px] text-emerald-100/70 lg:text-center max-w-md leading-relaxed">
              Pemetaan keterampilan &amp; karier berbasis data pasar kerja Indonesia.
            </p>

            {/* Kanan: Deretan chip rujukan mitra */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {PARTNER_REFS.map((partner) => (
                <span
                  key={partner}
                  className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/15 font-label text-[11px] backdrop-blur-xs"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Row: Copyright (Left) & Links + Verified Badge (Right) */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="font-body text-xs text-emerald-100/60">
              &copy; 2026 GrowCareer Indonesia
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setInfoModal('bantuan')}
                className="font-label text-xs text-emerald-100/75 hover:text-white transition-colors"
              >
                Bantuan
              </button>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => setInfoModal('privasi')}
                className="font-label text-xs text-emerald-100/75 hover:text-white transition-colors"
              >
                Kebijakan Privasi
              </button>
              <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold bg-white/10 text-emerald-100 border border-white/15 px-3 py-1 rounded-full shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                Platform Karier &amp; Vokasi Terverifikasi
              </span>
            </div>
          </div>
        </div>
      </footer>

      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl flex flex-col gap-3 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-title text-sm font-bold text-slate-900">
                {infoModal === 'bantuan' ? 'Bantuan GrowCareer' : 'Kebijakan Privasi'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Tutup"
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-emerald-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-xs text-slate-600 leading-relaxed">
              {infoModal === 'bantuan'
                ? 'Seluruh asesmen keterampilan, lowongan terkurasi, dan pelatihan vokasi dapat diakses melalui navigasi sidebar. Gunakan ⌘K pada topbar untuk pencarian cepat.'
                : 'GrowCareer menjaga kerahasiaan data profil, riwayat tes, dan preferensi karier Anda sesuai prinsip perlindungan data pribadi (UU PDP).'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
